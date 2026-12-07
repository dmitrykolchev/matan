// GitHub book downloads: reading a repository folder through the GitHub REST API
// and fetching the text files of the book. Only public repositories are used: the
// API answers 60 requests an hour without a token, which is enough for one book
// (a book is ~20 markdown files, and the raw file content is served by
// raw.githubusercontent.com outside the API limit).
//
// Both the Tauri webview and the browser dev mode can fetch these URLs: api.github.com
// and raw.githubusercontent.com send the Access-Control-Allow-Origin: * header, so
// the app origin (tauri://localhost / http://127.0.0.1:3101) is not a problem.
// The files are written to disk by the app's file API (Rust command save_book,
// /api/book in dev mode), not here.

export interface RepoTarget {
  owner: string;
  repo: string;
  ref?: string;
  folder?: string;
}

export interface RepoInfo {
  owner: string;
  repo: string;
  fullName: string;
  defaultBranch: string;
  description: string;
  stars: number;
  pushedAt: string;
}

// one book file in the repository: path relative to the book folder, raw URL,
// and whether the file is binary (an image — it travels as base64)
export interface BookFileRef {
  rel: string;
  url: string;
  binary: boolean;
}

export interface BookFolder {
  files: BookFileRef[];
  // the folder is a book when it carries the navigation marker (toc.yaml / contents.md)
  marker: boolean;
}

// the files of a book: markdown plus the yaml navigation source, and the images
// the markdown links to (the cover and the pictures in the images/ folder) — the
// whole bundle a book ships in the repository
const BOOK_EXT = /\.md$|\.markdown$|\.ya?ml$|\.txt$/i;
const IMAGE_EXT = /\.png$|\.jpg$|\.jpeg$|\.gif$|\.webp$|\.svg$|\.bmp$|\.ico$/i;

// the URL is accepted in the forms a user copies from GitHub:
// https://github.com/owner/repo[/tree/ref/path|/blob/ref/path],
// git@github.com:owner/repo.git, owner/repo
export function parseRepoTarget(input: string): RepoTarget | null {
  const raw = (input || '').trim();
  if (!raw) return null;
  const ssh = raw.match(/^git@github\.com:([^/]+)\/([^/.]+)(?:\.git)?$/i);
  if (ssh) return { owner: ssh[1], repo: ssh[2] };
  const bare = raw.match(/^([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+)$/);
  if (bare) return { owner: bare[1], repo: bare[2] };
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return null;
  }
  if (!/(^|\.)github\.com$/i.test(url.hostname)) return null;
  const parts = url.pathname.split('/').filter(Boolean);
  if (parts.length < 2) return null;
  const target: RepoTarget = { owner: parts[0], repo: parts[1].replace(/\.git$/i, '') };
  // a /tree/ref/<path> or /blob/ref/<path> link carries the branch and the folder
  const pointer = parts.indexOf('tree');
  const blob = parts.indexOf('blob');
  const at = pointer >= 0 ? pointer : blob >= 0 ? blob : -1;
  if (at > 1 && parts.length > at + 1) {
    target.ref = parts[at + 1];
    const rest = parts.slice(at + 2).join('/');
    // a blob link points at a file: the book is the folder that contains it,
    // so the file name is dropped and the folder of the book is kept
    const folder = blob >= 0 && rest ? rest.split('/').slice(0, -1).join('/') : rest;
    if (folder) target.folder = decodeURIComponent(folder);
  }
  return target;
}

function apiRoot(owner: string, repo: string): string {
  return `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`;
}

async function apiJson(url: string): Promise<any> {
  const res = await fetch(url, { headers: { Accept: 'application/vnd.github+json' } });
  if (!res.ok) {
    if (res.status === 404) throw new Error('репозиторий или путь не найдены (404)');
    if (res.status === 403 || res.status === 429) {
      throw new Error('GitHub ограничил запросы (лимит без токена: 60 в час)');
    }
    throw new Error(`GitHub API: ${res.status}`);
  }
  return res.json();
}

// a book folder is the folder in the repository that holds the book files
// (this book's folder is `book`); a book at the repository root is read with an
// empty folder, and the subdirectories are listed as well
export async function fetchRepoInfo(target: RepoTarget): Promise<RepoInfo> {
  const data = await apiJson(apiRoot(target.owner, target.repo));
  return {
    owner: data.owner?.login ?? target.owner,
    repo: data.name ?? target.repo,
    fullName: data.full_name ?? `${target.owner}/${target.repo}`,
    defaultBranch: data.default_branch ?? 'main',
    description: data.description ?? '',
    stars: data.stargazers_count ?? 0,
    pushedAt: data.pushed_at ?? '',
  };
}

export async function fetchBranches(target: RepoTarget): Promise<string[]> {
  const data = await apiJson(`${apiRoot(target.owner, target.repo)}/branches?per_page=100`);
  return Array.isArray(data) ? data.map((b) => b.name).filter(Boolean) : [];
}

// entries of one folder of the repository, recursing into subfolders; the GitHub
// Contents API answers one request per directory. The book root stays the reference
// for the relative path, so a picture inside images/ keeps its prefix (rel is the
// path the file API writes the book with, and the markdown links of the book point
// at images/pic.png)
async function listEntries(
  target: RepoTarget,
  ref: string,
  root: string,
  folder: string,
  depth: number,
  out: BookFileRef[]
): Promise<void> {
  if (depth > 3 || out.length > 400) return;
  const path = folder ? folder.split('/').map(encodeURIComponent).join('/') : '';
  const data = await apiJson(`${apiRoot(target.owner, target.repo)}/contents/${path}?ref=${encodeURIComponent(ref)}`);
  const entries = Array.isArray(data) ? data : [data];
  for (const entry of entries) {
    if (!entry || typeof entry.name !== 'string') continue;
    const entryPath = String(entry.path ?? entry.name);
    if (entry.type === 'dir') {
      await listEntries(target, ref, root, entryPath, depth + 1, out);
      continue;
    }
    if (entry.type !== 'file' || !entry.download_url) continue;
    const binary = IMAGE_EXT.test(entry.name);
    if (!binary && !BOOK_EXT.test(entry.name)) continue;
    const rel = root ? entryPath.slice(root.length + 1) : entryPath;
    if (rel) out.push({ rel, url: String(entry.download_url), binary });
  }
}

function rawUrl(target: RepoTarget, ref: string, entryPath: string): string {
  const encodedPath = entryPath.split('/').map(encodeURIComponent).join('/');
  return `https://raw.githubusercontent.com/${encodeURIComponent(target.owner)}/${encodeURIComponent(target.repo)}/${encodeURIComponent(ref)}/${encodedPath}`;
}

export async function fetchBookFolder(target: RepoTarget, ref: string, folder: string): Promise<BookFolder> {
  const files: BookFileRef[] = [];
  const root = folder.replace(/^\/+|\/+$/g, '');
  let usedTree = false;
  try {
    // Git Trees API fetches the whole folder structure in 1 API call instead of N folder calls
    const tree = await apiJson(`${apiRoot(target.owner, target.repo)}/git/trees/${encodeURIComponent(ref)}?recursive=1`);
    if (tree && !tree.truncated && Array.isArray(tree.tree)) {
      const prefix = root ? `${root}/` : '';
      for (const entry of tree.tree) {
        if (!entry || entry.type !== 'blob' || typeof entry.path !== 'string') continue;
        if (prefix && !entry.path.startsWith(prefix)) continue;
        const rel = prefix ? entry.path.slice(prefix.length) : entry.path;
        if (!rel) continue;
        const depth = rel.split('/').length - 1;
        if (depth > 3) continue;
        const fileName = rel.split('/').pop() ?? rel;
        const binary = IMAGE_EXT.test(fileName);
        if (!binary && !BOOK_EXT.test(fileName)) continue;
        files.push({ rel, url: rawUrl(target, ref, entry.path), binary });
        if (files.length > 400) break;
      }
      usedTree = true;
    }
  } catch {
    // fall back to Contents API when Trees API is unavailable or truncated
  }
  if (!usedTree) {
    files.length = 0;
    await listEntries(target, ref, root, root, 0, files);
  }
  const marker = files.some((f) => f.rel === 'toc.yaml' || f.rel === 'toc.yml' || f.rel === 'contents.md');
  files.sort((a, b) => a.rel.localeCompare(b.rel));
  return { files, marker };
}

// bytes as base64 (chunked: String.fromCharCode over a big array blows the stack)
function toBase64(bytes: Uint8Array): string {
  let text = '';
  const chunk = 8192;
  for (let i = 0; i < bytes.length; i += chunk) {
    text += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(text);
}

// fetch every book file — the markdown as text, the images as base64 — reporting
// the progress to the dialog
export async function fetchBookFiles(
  files: BookFileRef[],
  onProgress: (done: number, total: number, rel: string) => void
): Promise<{ path: string; content: string; encoding?: 'base64' }[]> {
  const out: { path: string; content: string; encoding?: 'base64' }[] = [];
  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    const res = await fetch(file.url);
    if (!res.ok) throw new Error(`не прочитан файл ${file.rel} (${res.status})`);
    if (file.binary) {
      out.push({ path: file.rel, content: toBase64(new Uint8Array(await res.arrayBuffer())), encoding: 'base64' });
    } else {
      out.push({ path: file.rel, content: await res.text() });
    }
    onProgress(i + 1, files.length, file.rel);
  }
  return out;
}
