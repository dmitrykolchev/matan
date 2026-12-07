// A book archive: a .zip file whose structure mirrors the book folder — the book
// files (toc.yaml, contents.md, chapters, book.yaml, cover) in one root folder,
// the pictures under images/. The archive is read as bytes through the shell API,
// unzipped here, and the files are handed to saveBook the same way a GitHub
// download hands them. Entries under a single root folder are normalized: the
// root prefix is dropped, so the archive root becomes the book folder. Directories
// and the OS junk (macOS resource forks, Thumbs.db) are skipped.

import { unzipSync } from 'fflate';
import type { BookFile } from './api.ts';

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
  const name = path.split('/').filter(Boolean).pop() ?? '';
  return name.startsWith('__MACOSX/') || path.startsWith('__MACOSX/') || name === '.DS_Store' || name === 'Thumbs.db';
}

export function bookFromZip(bytes: Uint8Array): ZipBook {
  const entries = unzipSync(bytes);
  const files: BookFile[] = [];
  const kept: { path: string; data: Uint8Array }[] = [];
  for (const [path, data] of Object.entries(entries)) {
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
      // base64 of a Uint8Array in chunks: spreading a whole file into
      // String.fromCharCode overflows the call stack (the cover is ~30 kB)
      let bin = '';
      const CHUNK = 8192;
      for (let i = 0; i < file.data.length; i += CHUNK) {
        bin += String.fromCharCode.apply(null, Array.from(file.data.subarray(i, i + CHUNK)));
      }
      files.push({ path: rel, content: btoa(bin), encoding: 'base64' });
    }
  }
  return { files, marker };
}

/** the library name from the archive name: analysis.zip → analysis */
export function zipBookName(path: string): string {
  const name = path.split(/[\\/]/).filter(Boolean).pop() ?? '';
  return name.replace(/\.zip$/i, '');
}
