// Demo books of the repository: the folder examples/ of
// https://github.com/dmitrykolchev/matan holds one subfolder per book, each with
// the book marker (toc.yaml / contents.md) in its root. The app asks the reader on
// first launch to import them. The download fetches the ready branch archive from
// codeload.github.com (one request, not rate-limited like the GitHub API), unzips
// it in a worker and writes every examples/<book>/ folder as a book — instead of
// walking the Trees API and fetching each file separately (dozens of requests that
// exhaust the 60-requests/hour anonymous API limit on repeated checks).

import { fetchRepoInfo } from './github';
import { unzipInWorker } from './book-zip';
import type { BookFile } from './api';
import { saveBook } from './api';

export const DEMO_TARGET = { owner: 'dmitrykolchev', repo: 'matan' };
export const DEMO_FOLDER = 'examples';

export interface DemoBook {
  name: string;
  root: string;
  written: number;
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

// download every demo book of the repository folder into the library; progress is
// reported once per book over all books
export async function loadDemoBooks(
  onProgress: (done: number, total: number, rel: string) => void
): Promise<DemoBook[]> {
  let refs: string[];
  try {
    refs = [(await fetchRepoInfo(DEMO_TARGET)).defaultBranch];
  } catch {
    refs = ['main', 'master'];
  }
  let res: Response | null = null;
  for (const ref of refs) {
    const attempt = await fetch(codeloadUrl(DEMO_TARGET.owner, DEMO_TARGET.repo, ref));
    if (attempt.ok) {
      res = attempt;
      break;
    }
    res = attempt;
  }
  if (!res || !res.ok) throw new Error(`архив репозитория не загружен (HTTP ${res?.status ?? 0})`);
  const bytes = new Uint8Array(await res.arrayBuffer());
  // entries look like `${repo}-${ref}/examples/<book>/<file>`: the archive root
  // folder is dropped, the rest is grouped per book
  const entries = await unzipInWorker(bytes);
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

  const marked = [...books.entries()].filter(([, files]) =>
    files.some((f) => f.path === 'toc.yaml' || f.path === 'toc.yml' || f.path === 'contents.md')
  );
  const total = marked.reduce((sum, [, files]) => sum + files.length, 0);
  const out: DemoBook[] = [];
  let done = 0;
  for (const [name, files] of marked) {
    done += files.length;
    onProgress(done, total, name);
    const res = await saveBook(name, files);
    if (!res.ok) throw new Error(`книга «${name}» не записана (${res.message ?? 'save failed'})`);
    out.push({ name: res.name ?? name, root: res.root ?? '', written: res.written ?? files.length });
  }
  return out;
}
