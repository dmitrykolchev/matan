// Shared API client primitives, runtime detection, and common response types.
import type { BookMeta } from '../book-meta';
import type { FileManagerPlatform } from '../libraries';

export interface BookConfig {
  root: string;
  contents: string;
  toc: string;
  booksDir: string;
  webLibrary?: boolean;
  platform?: FileManagerPlatform;
}

export interface FileResult {
  ok: boolean;
  content?: string;
  size?: number;
  mtimeMs?: number;
  isBinary?: boolean;
  truncated?: boolean;
}

// one book in the library: a folder with the book marker, and the app's current book.
// meta is filled on the app side from book.yaml of the folder (the app side reads the
// metadata, the shell side does not parse it), so it is missing in the raw list
export interface BookEntry {
  name: string;
  root: string;
  current: boolean;
  // cover.* in the book folder, as the path the file API reads ('' when no cover)
  cover: string;
  meta?: BookMeta;
}

// one downloaded file: the path inside the book folder, its text (or base64 for
// a binary file, which the app side decodes before writing)
export interface BookFile {
  path: string;
  content: string;
  encoding?: 'base64';
}

export interface BinaryResult {
  ok: boolean;
  content?: string;
  size?: number;
  offset?: number;
  length?: number;
  mtimeMs?: number;
  tooLarge?: boolean;
}

export interface SaveResult {
  ok: boolean;
  root?: string;
  name?: string;
  written?: number;
  message?: string;
}

let _webLibraryMode = false;
let _webLibraryRoot = '';

// Tauri injects __TAURI_INTERNALS__ into the webview; a plain browser has none
export function isTauri(): boolean {
  return typeof (window as any).__TAURI_INTERNALS__ !== 'undefined';
}

export function isWebLibraryMode(): boolean {
  return !isTauri() && _webLibraryMode;
}

export function setWebLibraryMode(active: boolean): void {
  _webLibraryMode = Boolean(active);
}

export function getWebLibraryRoot(): string {
  return _webLibraryRoot;
}

export function setWebLibraryRoot(root: string): void {
  _webLibraryRoot = root;
}
