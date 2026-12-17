// Demo books of the repository: the folder examples/ of
// https://github.com/dmitrykolchev/matan holds one subfolder per book, each with
// the book marker (toc.yaml / contents.md) in its root. On first launch (or
// when checking for starter book updates), the app fetches the branch archive
// from codeload.github.com (one request, no GitHub API rate limit), unzips it
// once, compares versions/dates against already installed library books, and
// writes only the books the reader confirms to install or update.

import { unzipSync } from 'fflate';
import { fetchRepoInfo } from './github';
import { isTauri, saveBook } from './api';
import type { BookFile } from './api';
import { emptyMeta, parseBookMeta, type BookMeta } from './book-meta';
import type { BookTile } from './library-tiles';
import { bookTitle, parseContents } from './toc';
import { tocFromYaml } from './toc-yaml';
import { compareVersions } from './update';

export const DEMO_TARGET = { owner: 'dmitrykolchev', repo: 'matan' };
export const DEMO_FOLDER = 'examples';

export interface DemoBook {
  name: string;
  root: string;
  written: number;
}

export interface DemoBookBundle {
  name: string;
  title: string;
  meta: BookMeta;
  chaptersCount: number;
  files: BookFile[];
  tocContent: string;
  contentsContent: string;
}

export type DemoBookStatus = 'new' | 'update' | 'current';

export interface DemoBookCandidate {
  name: string;
  title: string;
  meta: BookMeta;
  chaptersCount: number;
  filesCount: number;
  status: DemoBookStatus;
  installedVersion: string;
  installedUpdated: string;
  installedRoot: string;
  isCurrentOpen: boolean;
}

// the branch archive endpoint: serves the whole repo as one .zip, no API limit
function codeloadUrl(owner: string, repo: string, ref: string): string {
  return `https://codeload.github.com/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/zip/refs/heads/${encodeURIComponent(ref)}`;
}

const TEXT_EXT = ['.md', '.markdown', '.txt', '.yaml', '.yml', '.json', '.html'];

function isText(path: string): boolean {
  const dot = path.lastIndexOf('.');
  return dot >= 0 && TEXT_EXT.includes(path.slice(dot).toLowerCase());
}

function toBase64(data: Uint8Array): string {
  let bin = '';
  const CHUNK = 8192;
  for (let i = 0; i < data.length; i += CHUNK) {
    bin += String.fromCharCode(...data.subarray(i, i + CHUNK));
  }
  return btoa(bin);
}

function normalizePath(p: string): string {
  return p.replace(/\\/g, '/').replace(/\/+$/, '').toLowerCase();
}

export function tileFolderName(tile: Pick<BookTile, 'name' | 'root'>): string {
  const trimmedName = (tile.name || '').trim();
  if (trimmedName) return trimmedName.toLowerCase();
  const norm = tile.root.replace(/\\/g, '/').replace(/\/+$/, '');
  const parts = norm.split('/').filter(Boolean);
  const last = parts[parts.length - 1] ?? '';
  if (last.toLowerCase() === 'book' && parts.length >= 2) {
    return parts[parts.length - 2].toLowerCase();
  }
  return last.toLowerCase();
}

function normalizeLineEndings(text: string): string {
  return text.replace(/\r\n/g, '\n').trim();
}

function parseBundleMeta(name: string, files: BookFile[]): DemoBookBundle {
  const byLower = new Map<string, BookFile>();
  for (const file of files) {
    if (!file.encoding) {
      byLower.set(file.path.toLowerCase(), file);
    }
  }
  const bookYaml = byLower.get('book.yaml')?.content ?? byLower.get('book.yml')?.content ?? '';
  const tocContent = byLower.get('toc.yaml')?.content ?? byLower.get('toc.yml')?.content ?? '';
  const contentsContent = byLower.get('contents.md')?.content ?? '';
  const meta = bookYaml ? parseBookMeta(bookYaml) : emptyMeta();
  const parsedToc = tocContent ? tocFromYaml(tocContent) : parseContents(contentsContent);
  const chaptersCount = parsedToc.parts.reduce((sum, part) => sum + part.chapters.length, 0);
  const title = meta.title || bookTitle(contentsContent) || parsedToc.title || name;
  return {
    name,
    title,
    meta,
    chaptersCount,
    files,
    tocContent,
    contentsContent,
  };
}

// Parse repository zip bytes into starter book bundles (pure for tests & reuse)
export function parseDemoArchiveBytes(bytes: Uint8Array): DemoBookBundle[] {
  const entries = unzipSync(bytes);
  const books = new Map<string, BookFile[]>();
  for (const [rawPath, data] of Object.entries(entries)) {
    const path = rawPath.replace(/\\/g, '/');
    if (!path || path.endsWith('/')) continue; // directory entries
    const parts = path.split('/').filter(Boolean);
    const rel = parts.slice(1).join('/');
    if (!rel.startsWith(`${DEMO_FOLDER}/`)) continue;
    const sub = rel.slice(DEMO_FOLDER.length + 1);
    const slash = sub.indexOf('/');
    if (slash <= 0) continue; // loose files at the examples/ root are not books
    const book = sub.slice(0, slash);
    const file = sub.slice(slash + 1);
    if (!file || file === '.DS_Store' || file === 'Thumbs.db') continue;
    const list = books.get(book) ?? [];
    list.push(
      isText(file)
        ? { path: file, content: new TextDecoder().decode(data) }
        : { path: file, content: toBase64(data), encoding: 'base64' }
    );
    books.set(book, list);
  }

  const out: DemoBookBundle[] = [];
  for (const [name, files] of books.entries()) {
    const hasMarker = files.some(
      (f) => f.path === 'toc.yaml' || f.path === 'toc.yml' || f.path === 'contents.md'
    );
    if (!hasMarker) continue;
    out.push(parseBundleMeta(name, files));
  }
  return out;
}

export function classifyDemoBook(
  bundle: Pick<DemoBookBundle, 'name' | 'title' | 'meta' | 'chaptersCount' | 'tocContent' | 'contentsContent'> & {
    filesCount: number;
  },
  localTile: BookTile | undefined,
  currentRoot: string,
  localFallbackFiles?: { tocContent?: string; contentsContent?: string }
): DemoBookCandidate {
  const normCurrent = currentRoot ? normalizePath(currentRoot) : '';
  if (!localTile) {
    return {
      name: bundle.name,
      title: bundle.title,
      meta: bundle.meta,
      chaptersCount: bundle.chaptersCount,
      filesCount: bundle.filesCount,
      status: 'new',
      installedVersion: '',
      installedUpdated: '',
      installedRoot: '',
      isCurrentOpen: false,
    };
  }

  const installedVersion = (localTile.meta.version || '').trim();
  const installedUpdated = (localTile.meta.updated || '').trim();
  const remoteVersion = (bundle.meta.version || '').trim();
  const remoteUpdated = (bundle.meta.updated || '').trim();
  const isCurrentOpen = Boolean(
    localTile.current || (normCurrent && normalizePath(localTile.root) === normCurrent)
  );

  let status: DemoBookStatus = 'current';
  if (remoteVersion && installedVersion) {
    const cmp = compareVersions(remoteVersion, installedVersion);
    if (cmp > 0) status = 'update';
    else if (cmp < 0) status = 'current';
    else if (remoteUpdated && installedUpdated && remoteUpdated > installedUpdated) status = 'update';
    else if (remoteUpdated && !installedUpdated) status = 'update';
  } else if (remoteVersion && !installedVersion) {
    status = 'update';
  } else if (remoteUpdated && installedUpdated) {
    status = remoteUpdated > installedUpdated ? 'update' : 'current';
  } else if (remoteUpdated && !installedUpdated) {
    status = 'update';
  } else if (localFallbackFiles) {
    const tocDiff =
      localFallbackFiles.tocContent !== undefined &&
      normalizeLineEndings(bundle.tocContent) !== normalizeLineEndings(localFallbackFiles.tocContent);
    const contentsDiff =
      localFallbackFiles.contentsContent !== undefined &&
      normalizeLineEndings(bundle.contentsContent) !== normalizeLineEndings(localFallbackFiles.contentsContent);
    if (tocDiff || contentsDiff) status = 'update';
  }

  return {
    name: bundle.name,
    title: bundle.title || localTile.title || bundle.name,
    meta: bundle.meta,
    chaptersCount: bundle.chaptersCount,
    filesCount: bundle.filesCount,
    status,
    installedVersion,
    installedUpdated,
    installedRoot: localTile.root,
    isCurrentOpen,
  };
}

const STATUS_RANK: Record<DemoBookStatus, number> = {
  update: 0,
  new: 1,
  current: 2,
};

export async function planDemoBookUpdates(
  bundles: DemoBookBundle[],
  localTiles: BookTile[],
  currentRoot: string,
  readLocalFile?: (root: string, path: string) => Promise<{ ok: boolean; content?: string }>
): Promise<DemoBookCandidate[]> {
  const tileByFolder = new Map<string, BookTile>();
  for (const tile of localTiles) {
    const folder = tileFolderName(tile);
    if (folder && !tileByFolder.has(folder)) {
      tileByFolder.set(folder, tile);
    }
  }

  const out: DemoBookCandidate[] = [];
  for (const bundle of bundles) {
    const localTile = tileByFolder.get(bundle.name.toLowerCase());
    let fallback: { tocContent?: string; contentsContent?: string } | undefined;
    if (
      localTile &&
      !bundle.meta.version &&
      !bundle.meta.updated &&
      !localTile.meta.version &&
      !localTile.meta.updated &&
      readLocalFile
    ) {
      const [tocRes, contentsRes] = await Promise.all([
        bundle.tocContent ? readLocalFile(localTile.root, 'toc.yaml').catch(() => ({ ok: false, content: undefined })) : Promise.resolve({ ok: false, content: undefined }),
        bundle.contentsContent ? readLocalFile(localTile.root, 'contents.md').catch(() => ({ ok: false, content: undefined })) : Promise.resolve({ ok: false, content: undefined }),
      ]);
      fallback = {
        tocContent: tocRes.ok ? tocRes.content ?? '' : undefined,
        contentsContent: contentsRes.ok ? contentsRes.content ?? '' : undefined,
      };
    }
    out.push(
      classifyDemoBook(
        {
          name: bundle.name,
          title: bundle.title,
          meta: bundle.meta,
          chaptersCount: bundle.chaptersCount,
          tocContent: bundle.tocContent,
          contentsContent: bundle.contentsContent,
          filesCount: bundle.files.length,
        },
        localTile,
        currentRoot,
        fallback
      )
    );
  }

  out.sort(
    (a, b) =>
      STATUS_RANK[a.status] - STATUS_RANK[b.status] ||
      a.title.localeCompare(b.title)
  );
  return out;
}

// the archive bytes: the webview cannot fetch codeload.github.com (the host sends no
// Access-Control-Allow-Origin for the app origin), so the download goes through the
// shell — the Tauri HTTP plugin, whose capability allows the GitHub hosts only, and
// in the browser dev mode the proxy endpoint of the local server
async function fetchArchiveBytes(url: string): Promise<Uint8Array> {
  if (isTauri()) {
    const { fetch: tauriFetch } = await import('@tauri-apps/plugin-http');
    const res = await tauriFetch(url);
    if (!res.ok) throw new Error(`архив репозитория не загружен (HTTP ${res.status})`);
    return new Uint8Array(await res.arrayBuffer());
  }
  const res = await fetch('/api/zip?url=' + encodeURIComponent(url));
  if (!res.ok) {
    const body = await res.json().catch(() => null);
    throw new Error(body?.message ?? `архив репозитория не загружен (HTTP ${res.status})`);
  }
  return new Uint8Array(await res.arrayBuffer());
}

export async function inspectDemoArchive(): Promise<DemoBookBundle[]> {
  let refs: string[];
  try {
    refs = [(await fetchRepoInfo(DEMO_TARGET)).defaultBranch];
  } catch {
    refs = ['main', 'master'];
  }
  let bytes: Uint8Array | null = null;
  for (const ref of refs) {
    try {
      bytes = await fetchArchiveBytes(codeloadUrl(DEMO_TARGET.owner, DEMO_TARGET.repo, ref));
      break;
    } catch {
      bytes = null;
    }
  }
  if (!bytes) throw new Error('архив репозитория не загружен');
  // the archive is unpacked on the main thread: in the dev mode vite serves the
  // module worker with its HMR client injected, and the worker never loads, so the
  // worker path cannot be used here.
  return parseDemoArchiveBytes(bytes);
}

export async function installDemoBooks(
  bundles: DemoBookBundle[],
  selectedNames: string[],
  onProgress: (done: number, total: number, rel: string) => void
): Promise<DemoBook[]> {
  const selectedSet = new Set(selectedNames.map((n) => n.toLowerCase()));
  const chosen = bundles.filter((b) => selectedSet.has(b.name.toLowerCase()));
  if (chosen.length === 0) return [];
  const total = chosen.reduce((sum, b) => sum + b.files.length, 0);
  const out: DemoBook[] = [];
  let done = 0;
  for (const bundle of chosen) {
    done += bundle.files.length;
    onProgress(done, total, bundle.name);
    const res = await saveBook(bundle.name, bundle.files);
    if (!res.ok) throw new Error(`книга «${bundle.name}» не записана (${res.message ?? 'save failed'})`);
    out.push({ name: res.name ?? bundle.name, root: res.root ?? '', written: res.written ?? bundle.files.length });
  }
  return out;
}

export async function loadDemoBooks(
  onProgress: (done: number, total: number, rel: string) => void
): Promise<DemoBook[]> {
  const bundles = await inspectDemoArchive();
  return installDemoBooks(
    bundles,
    bundles.map((b) => b.name),
    onProgress
  );
}
