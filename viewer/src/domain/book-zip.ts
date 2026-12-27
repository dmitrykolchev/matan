// A book archive: a ZIP file (.mbk / .matan, legacy .zip accepted too) whose
// structure mirrors the book folder — the book files (toc.yaml, contents.md,
// chapters, book.yaml, cover) in one root folder, the pictures under images/.
// The archive bytes travel as base64 through the shell API and are unzipped in
// a dedicated worker: unzipSync on the UI thread blocks the interface for
// seconds on a large archive (a textbook with pictures). Entries under a
// single root folder are normalized: the root prefix is dropped, so the
// archive root becomes the book folder. Directories and the OS junk (macOS
// resource forks, Thumbs.db) are skipped; the backslash path separator of old
// Windows archivers is normalized to '/'.

import type { BookFile } from './api.ts';

// the book archive extensions: .mbk / .matan are the canonical ones, .zip is
// the legacy spelling of the same ZIP container
const BOOK_ARCHIVE_RE = /\.(zip|mbk|matan)$/i;

export function isBookArchiveName(name: string): boolean {
  return BOOK_ARCHIVE_RE.test(name.trim());
}

export interface ZipBook {
  files: BookFile[];
  // the archive has the book marker in its root: toc.yaml or contents.md
  marker: boolean;
}

// text formats travel as plain strings, everything else (the cover, the pictures)
// as base64
const TEXT_EXT = ['.md', '.markdown', '.txt', '.yaml', '.yml', '.json', '.html'];

function isText(path: string): boolean {
  const dot = path.lastIndexOf('.');
  return dot >= 0 && TEXT_EXT.includes(path.slice(dot).toLowerCase());
}

function isJunk(path: string): boolean {
  const segments = path.split('/').filter(Boolean);
  const name = segments[segments.length - 1] ?? '';
  return segments.includes('__MACOSX') || name === '.DS_Store' || name === 'Thumbs.db';
}

// base64 of a Uint8Array in chunks: spreading a whole file into
// String.fromCharCode overflows the call stack (the cover is ~30 kB)
function toBase64(data: Uint8Array): string {
  let bin = '';
  const CHUNK = 8192;
  for (let i = 0; i < data.length; i += CHUNK) {
    bin += String.fromCharCode(...data.subarray(i, i + CHUNK));
  }
  return btoa(bin);
}

// the pure part of the unzip: kept apart so the worker and direct callers share it
export function entriesToBook(entries: Record<string, Uint8Array>): ZipBook {
  const files: BookFile[] = [];
  const kept: { path: string; data: Uint8Array }[] = [];
  for (const [rawPath, data] of Object.entries(entries)) {
    // old Windows archivers separate the path with a backslash
    const path = rawPath.replace(/\\/g, '/');
    if (!path || path.endsWith('/')) continue; // directory entries
    if (isJunk(path)) continue;
    kept.push({ path, data });
  }

  // a single root folder (the zip of a folder keeps the folder name): drop it
  const roots = new Set(kept.map((file) => file.path.split('/')[0]));
  const single = roots.size === 1 && kept.every((file) => file.path.includes('/'));
  const root = single ? [...roots][0] : '';

  const marker = kept.some((file) => {
    const rel = root ? file.path.slice(root.length + 1) : file.path;
    const base = rel.split('/')[0];
    return (base === 'toc.yaml' || base === 'contents.md') && rel.split('/').length === 1;
  });

  for (const file of kept) {
    const rel = root ? file.path.slice(root.length + 1) : file.path;
    if (!rel) continue;
    if (isText(rel)) {
      files.push({ path: rel, content: new TextDecoder().decode(file.data) });
    } else {
      files.push({ path: rel, content: toBase64(file.data), encoding: 'base64' });
    }
  }
  return { files, marker };
}

let unzipQueue: Promise<unknown> = Promise.resolve();

// unzip entries in a worker so the UI thread stays responsive; resolves with the
// raw entry map (the demo-book importer regroups a whole repo archive by itself).
// Tasks are serialized so concurrent calls never overwrite the worker handlers.
export function unzipInWorker(bytes: Uint8Array): Promise<Record<string, Uint8Array>> {
  const run = () =>
    new Promise<Record<string, Uint8Array>>((resolve, reject) => {
      const w = zipWorker();
      const cleanup = () => {
        w.onmessage = null;
        w.onerror = null;
      };
      w.onmessage = (e: MessageEvent<{ entries?: Record<string, Uint8Array>; error?: string }>) => {
        cleanup();
        if (e.data.error) reject(new Error(e.data.error));
        else resolve(e.data.entries ?? {});
      };
      w.onerror = (e) => {
        cleanup();
        reject(new Error(e.message || 'unzip failed'));
      };
      w.postMessage(bytes, [bytes.buffer]);
    });
  const task = unzipQueue.then(run, run);
  unzipQueue = task.catch(() => {});
  return task;
}

export async function bookFromZip(bytes: Uint8Array): Promise<ZipBook> {
  if (typeof Worker === 'undefined') {
    const { unzipSync } = await import('fflate');
    return entriesToBook(unzipSync(bytes));
  }
  return entriesToBook(await unzipInWorker(bytes));
}

let worker: Worker | null = null;

function zipWorker(): Worker {
  worker ??= new Worker(new URL('./zip-worker.ts', import.meta.url), { type: 'module' });
  return worker;
}

/** the library name from the archive name: analysis.mbk → analysis */
export function zipBookName(path: string): string {
  const name = path.split(/[\\/]/).filter(Boolean).pop() ?? '';
  return name.replace(/\.(zip|mbk|matan)$/i, '');
}
