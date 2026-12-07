// Renderer API client. In the Tauri shell the file API is a set of Rust
// commands (get_config, read_file, write_file, choose_root); in the plain
// browser dev mode the same calls go over the local HTTP server (server.js),
// so the renderer code is identical in both modes.

import { invoke } from '@tauri-apps/api/core';

export interface BookConfig {
  root: string;
  contents: string;
  toc: string;
  booksDir: string;
}

export interface FileResult {
  ok: boolean;
  content?: string;
  size?: number;
  mtimeMs?: number;
}

// one book in the library: a folder with the book marker, and the app's current book
export interface BookEntry {
  name: string;
  root: string;
  current: boolean;
}

// one downloaded file: the path inside the book/ folder and its text
export interface BookFile {
  path: string;
  content: string;
}

export interface SaveResult {
  ok: boolean;
  root?: string;
  name?: string;
  written?: number;
  message?: string;
}

// Tauri injects __TAURI_INTERNALS__ into the webview; a plain browser has none
export function isTauri(): boolean {
  return typeof (window as any).__TAURI_INTERNALS__ !== 'undefined';
}

export async function fetchConfig(): Promise<BookConfig> {
  if (isTauri()) return invoke('get_config');
  const res = await fetch('/api/config');
  if (!res.ok) throw new Error('config unavailable');
  return res.json();
}

export async function readFile(path: string): Promise<FileResult> {
  if (isTauri()) return invoke('read_file', { path });
  const res = await fetch('/api/file?path=' + encodeURIComponent(path));
  if (!res.ok) return { ok: false };
  return res.json();
}

export async function writeFile(path: string, content: string): Promise<FileResult> {
  if (isTauri()) return invoke('write_file', { path, content });
  const res = await fetch('/api/file', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ path, content }),
  });
  if (!res.ok) return { ok: false };
  return res.json();
}

// native folder picker, resolves to the chosen book root (null on cancel)
export async function chooseBookRoot(): Promise<string | null> {
  if (!isTauri()) return null;
  return invoke('choose_root');
}

// native folder picker for the books library (null on cancel); in the browser dev
// mode the library folder is typed into the settings field instead
export async function chooseBooksDir(): Promise<string | null> {
  if (!isTauri()) return null;
  return invoke('choose_books_dir');
}

// the library folder is free-form (it is not a book) and is created on demand;
// Rust returns the folder as a plain string, the dev server returns JSON, so both
// shapes are normalized to the same result
export async function setBooksDir(path: string): Promise<SaveResult> {
  if (isTauri()) {
    try {
      const root = await invoke<string>('set_books_dir', { dir: path });
      return { ok: true, root };
    } catch (e) {
      return { ok: false, message: String(e) };
    }
  }
  const res = await fetch('/api/booksdir', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ path }),
  });
  return res.json();
}

// the library list: subfolders of the library with the book marker, plus the
// current book when it lives outside the library
export async function fetchBooks(): Promise<BookEntry[]> {
  if (isTauri()) return invoke('list_books');
  const res = await fetch('/api/books');
  if (!res.ok) return [];
  return res.json();
}

// repoint the app at a book from the library (the switcher, the downloaded book)
export async function setBookRoot(root: string): Promise<SaveResult> {
  if (isTauri()) {
    try {
      const applied = await invoke<string>('set_book_root', { root });
      return { ok: true, root: applied };
    } catch (e) {
      return { ok: false, message: String(e) };
    }
  }
  const res = await fetch('/api/bookroot', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ root }),
  });
  return res.json();
}

// write a downloaded book into the library as booksDir/<name>/book/<file>
export async function saveBook(name: string, files: BookFile[]): Promise<SaveResult> {
  if (isTauri()) return invoke('save_book', { name, files });
  const res = await fetch('/api/book', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, files }),
  });
  return res.json();
}

// menu items in the native menu bar emit "shortcut" events from Rust
export function onAppShortcut(handler: (name: string) => void): void {
  if (!isTauri()) return;
  void import('@tauri-apps/api/event').then(({ listen }) => {
    listen<string>('shortcut', (event) => handler(event.payload)).catch(() => undefined);
  });
}
