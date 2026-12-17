// Renderer API client. In the Tauri shell the file API is a set of Rust
// commands (get_config, read_file, write_file, choose_root); in the plain
// browser dev mode the same calls go over the local HTTP server (server.js),
// so the renderer code is identical in both modes.

import { invoke } from '@tauri-apps/api/core';
import { emptyMeta, parseBookMeta } from './book-meta';
import type { BookMeta } from './book-meta';
import { bookFromZip, zipBookName } from './book-zip';
import { bookTitle } from './toc';
import {
  getStoredWebLibraryCurrentRoot,
  getWebLibraryBook,
  isWebLibraryRoot,
  listWebLibraryEntries,
  listWebLibraryMarkdown,
  localZipBookId,
  putWebLibraryBook,
  readWebLibraryBinary,
  readWebLibraryFile,
  removeWebLibraryBook,
  setStoredWebLibraryCurrentRoot,
  webLibraryIdFromRoot,
  webLibraryRoot,
  type ServerLibraryBook,
} from './web-library-storage';

export type { ServerLibraryBook };

export interface BookConfig {
  root: string;
  contents: string;
  toc: string;
  booksDir: string;
  webLibrary?: boolean;
}

export interface FileResult {
  ok: boolean;
  content?: string;
  size?: number;
  mtimeMs?: number;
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

export function serverLibraryCoverUrl(id: string): string {
  return '/api/library/cover?id=' + encodeURIComponent(id);
}

export async function fetchServerLibrary(): Promise<ServerLibraryBook[]> {
  if (isTauri()) return [];
  const res = await fetch('/api/library');
  if (!res.ok) return [];
  const body = (await res.json().catch(() => [])) as unknown;
  return Array.isArray(body) ? (body as ServerLibraryBook[]) : [];
}

export async function openServerLibraryBook(
  id: string,
  meta?: { zipSize?: number; metaYaml?: string }
): Promise<SaveResult> {
  if (!id) return { ok: false, message: 'invalid book id' };
  const existing = await getWebLibraryBook(id);
  const vRoot = webLibraryRoot(id);
  if (existing && (!meta?.zipSize || existing.zipSize === meta.zipSize)) {
    _webLibraryRoot = vRoot;
    setStoredWebLibraryCurrentRoot(vRoot);
    return { ok: true, root: vRoot, name: existing.name };
  }
  const res = await fetch('/api/library/book?id=' + encodeURIComponent(id));
  if (!res.ok) {
    return { ok: false, message: `HTTP ${res.status}` };
  }
  const buf = await res.arrayBuffer();
  const parsed = await bookFromZip(new Uint8Array(buf));
  if (!parsed.marker) {
    return { ok: false, message: 'toc.yaml or contents.md is missing' };
  }
  let metaYaml = meta?.metaYaml ?? '';
  if (!metaYaml) {
    const library = await fetchServerLibrary().catch(() => []);
    metaYaml = library.find((b) => b.id === id)?.metaYaml ?? '';
  }
  await putWebLibraryBook(id, parsed.files, {
    name: id,
    zipSize: meta?.zipSize ?? buf.byteLength,
    metaYaml,
    sourceKind: 'server',
  });
  _webLibraryRoot = vRoot;
  setStoredWebLibraryCurrentRoot(vRoot);
  return { ok: true, root: vRoot, name: id, written: parsed.files.length };
}

export async function importLocalZipBook(
  filename: string,
  bytes: Uint8Array
): Promise<SaveResult> {
  if (!bytes || bytes.byteLength === 0) {
    return { ok: false, message: 'empty archive' };
  }
  const parsed = await bookFromZip(bytes);
  if (!parsed.marker) {
    return { ok: false, message: 'MISSING_MARKER' };
  }
  const normFile = (p: string) =>
    p.replace(/\\/g, '/').replace(/^\.\//, '').replace(/^\/+/, '').toLowerCase();
  const bookYamlFile = parsed.files.find((f) => normFile(f.path) === 'book.yaml' && !f.encoding);
  const contentsFile = parsed.files.find((f) => normFile(f.path) === 'contents.md' && !f.encoding);
  const metaTitle = bookYamlFile ? parseBookMeta(bookYamlFile.content).title : '';
  const contentsTitle = contentsFile ? bookTitle(contentsFile.content) : '';
  const displayName = metaTitle || contentsTitle || zipBookName(filename) || 'Book';

  const id = localZipBookId(filename);
  const vRoot = webLibraryRoot(id);
  await putWebLibraryBook(id, parsed.files, {
    name: displayName,
    zipSize: bytes.byteLength,
    metaYaml: bookYamlFile?.content ?? '',
    sourceKind: 'local-zip',
  });
  _webLibraryRoot = vRoot;
  setStoredWebLibraryCurrentRoot(vRoot);
  return { ok: true, root: vRoot, name: displayName, written: parsed.files.length };
}

export async function fetchConfig(): Promise<BookConfig> {
  if (isTauri()) {
    _webLibraryMode = false;
    return invoke('get_config');
  }
  const res = await fetch('/api/config');
  if (!res.ok) throw new Error('config unavailable');
  const cfg = (await res.json()) as BookConfig;
  _webLibraryMode = Boolean(cfg.webLibrary);
  if (_webLibraryMode) {
    _webLibraryRoot = getStoredWebLibraryCurrentRoot();
    return { ...cfg, root: _webLibraryRoot, booksDir: '' };
  }
  return cfg;
}

export async function readFile(path: string): Promise<FileResult> {
  if (isTauri()) return invoke('read_file', { path });
  if (isWebLibraryMode()) {
    if (!_webLibraryRoot) return { ok: false };
    return readWebLibraryFile(webLibraryIdFromRoot(_webLibraryRoot), path);
  }
  const res = await fetch('/api/file?path=' + encodeURIComponent(path));
  if (!res.ok) return { ok: false };
  return res.json();
}

// the file of a book of the library (the start screen reads the title and the
// chapter count of books that are not open), the book folder is given per call
export async function readBookFile(root: string, path: string): Promise<FileResult> {
  if (isTauri()) return invoke('read_book_file', { root, path });
  if (isWebLibraryMode() || isWebLibraryRoot(root)) {
    return readWebLibraryFile(webLibraryIdFromRoot(root), path);
  }
  const res = await fetch(
    '/api/bookfile?root=' + encodeURIComponent(root) + '&path=' + encodeURIComponent(path)
  );
  if (!res.ok) return { ok: false };
  return res.json();
}

export async function writeBookFile(
  root: string,
  path: string,
  content: string
): Promise<FileResult> {
  if (isTauri()) return invoke('write_book_file', { root, path, content });
  if (isWebLibraryMode() || isWebLibraryRoot(root)) return { ok: false };
  const res = await fetch('/api/bookfile', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ root, path, content }),
  });
  if (!res.ok) return { ok: false };
  return res.json();
}

export async function readBookBinary(root: string, path: string): Promise<BinaryResult> {
  if (isTauri()) return invoke('read_book_binary', { root, path });
  if (isWebLibraryMode() || isWebLibraryRoot(root)) {
    return readWebLibraryBinary(webLibraryIdFromRoot(root), path);
  }
  const res = await fetch(
    '/api/bookbinary?root=' + encodeURIComponent(root) + '&path=' + encodeURIComponent(path)
  );
  if (!res.ok) return { ok: false };
  return res.json();
}

// the markdown files of the opened book (book-relative paths, sorted): the
// corpus for the book-wide search and the cross-reference index includes every
// markdown file of the folder, not only the chapters listed in toc.yaml
export async function listBookMarkdown(): Promise<string[]> {
  if (isTauri()) return invoke('list_book_markdown');
  if (isWebLibraryMode()) {
    if (!_webLibraryRoot) return [];
    return listWebLibraryMarkdown(webLibraryIdFromRoot(_webLibraryRoot));
  }
  const res = await fetch('/api/bookmd');
  if (!res.ok) return [];
  const body = (await res.json().catch(() => [])) as unknown;
  return Array.isArray(body) ? body.filter((p): p is string => typeof p === 'string') : [];
}

// the metadata file of a book of the library (book.yaml in the book folder);
// a book without the file gives the empty map
export async function readBookMeta(root: string): Promise<BookMeta> {
  const res = await readBookFile(root, 'book.yaml');
  return res.ok ? parseBookMeta(res.content ?? '') : emptyMeta();
}

// the list of files the reader has opened with the dialog (absolute paths); the
// shell side stores it, so Tauri and the browser behave the same
export interface OpenFile {
  path: string;
  name: string;
  // the file is not on disk any more: the row says so and cannot open it
  missing: boolean;
}

export async function fetchOpenFiles(): Promise<OpenFile[]> {
  if (isTauri()) return invoke('list_open_files');
  if (isWebLibraryMode()) return [];
  const res = await fetch('/api/openfiles');
  if (!res.ok) return [];
  return res.json();
}

// the file joins the list at the front (action 'add'), remove drops it
export async function changeOpenFile(
  path: string,
  action: 'add' | 'remove'
): Promise<OpenFile[]> {
  if (isTauri()) return invoke(action === 'add' ? 'add_open_file' : 'remove_open_file', { path });
  if (isWebLibraryMode()) return [];
  const res = await fetch('/api/openfiles', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ path, action }),
  });
  if (!res.ok) return [];
  return res.json();
}

// the system file picker exists only in the Tauri shell; the browser types the path
export async function chooseMdFile(): Promise<string | null> {
  if (!isTauri()) return null;
  return invoke('choose_md_file');
}

// a file outside the book root (the reader picked it): reading is unrestricted,
// writing is limited to the markdown formats
export async function readAny(path: string): Promise<FileResult> {
  if (isTauri()) return invoke('read_any', { path });
  if (isWebLibraryMode()) return { ok: false };
  const res = await fetch('/api/anyfile?path=' + encodeURIComponent(path));
  if (!res.ok) return { ok: false };
  return res.json();
}

// a binary file by its absolute path (the book archive the reader pointed at):
// the bytes travel as base64, the renderer unzips them
export async function readAnyBinary(path: string): Promise<BinaryResult> {
  if (isTauri()) return invoke('read_any_binary', { path });
  if (isWebLibraryMode()) return { ok: false };
  const res = await fetch('/api/anybinary?path=' + encodeURIComponent(path));
  if (!res.ok) return { ok: false };
  return res.json();
}

export async function writeAny(path: string, content: string): Promise<FileResult> {
  if (isTauri()) return invoke('write_any', { path, content });
  if (isWebLibraryMode()) return { ok: false };
  const res = await fetch('/api/anyfile', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ path, content }),
  });
  if (!res.ok) return { ok: false };
  return res.json();
}

export async function writeFile(path: string, content: string): Promise<FileResult> {
  if (isTauri()) return invoke('write_file', { path, content });
  if (isWebLibraryMode()) return { ok: false };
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

// native file picker for a book archive (one .zip file, null on cancel)
export async function chooseZipFile(): Promise<string | null> {
  if (!isTauri()) return null;
  return invoke('choose_zip');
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
  if (isWebLibraryMode()) return { ok: false, message: 'disabled in web library mode' };
  const res = await fetch('/api/booksdir', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ path }),
  });
  return res.json();
}

// first launch: has the reader already been asked to download the demo books;
// the answer is stored in settings.json (the Rust commands get_demo_asked and
// set_demo_asked, the dev server the /api/demoasked key)
export async function fetchDemoAsked(): Promise<boolean> {
  if (isTauri()) return invoke('get_demo_asked');
  if (isWebLibraryMode()) return true;
  const res = await fetch('/api/demoasked');
  if (!res.ok) return false;
  const body = await res.json();
  return body.asked === true;
}

export async function setDemoAsked(asked: boolean): Promise<void> {
  if (isTauri()) {
    await invoke('set_demo_asked', { asked });
    return;
  }
  if (isWebLibraryMode()) return;
  await fetch('/api/demoasked', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ asked }),
  });
}

// the time of the last version check (unix ms, 0 when the app never checked); the
// single key lives in settings.json (the Rust commands get_update_check and
// set_update_check, the dev server the /api/updatecheck key)
export async function fetchUpdateCheck(): Promise<number> {
  if (isTauri()) return invoke('get_update_check');
  if (isWebLibraryMode()) return Date.now();
  const res = await fetch('/api/updatecheck');
  if (!res.ok) return 0;
  const body = await res.json();
  return Number(body.at) || 0;
}

export async function setUpdateCheck(at: number): Promise<void> {
  if (isTauri()) {
    await invoke('set_update_check', { at });
    return;
  }
  if (isWebLibraryMode()) return;
  await fetch('/api/updatecheck', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ at }),
  });
}

// the version of the running app: the package info of the Tauri shell, the
// package.json of the dev server
export async function fetchAppVersion(): Promise<string> {
  if (isTauri()) return invoke('get_app_version');
  const res = await fetch('/api/version');
  if (!res.ok) return '0.0.0';
  const body = await res.json();
  return String(body.version ?? '0.0.0');
}

// the release page of the repository: the Tauri shell opens it in a separate
// webview window, the browser dev mode opens a tab
export async function openReleases(): Promise<void> {
  if (isTauri()) {
    await invoke('open_releases');
    return;
  }
  window.open('https://github.com/dmitrykolchev/matan/releases/latest', '_blank');
}

// the library list: subfolders of the library with the book marker, plus the
// current book when it lives outside the library
export async function fetchBooks(): Promise<BookEntry[]> {
  if (isTauri()) return invoke('list_books');
  if (isWebLibraryMode()) {
    return listWebLibraryEntries(_webLibraryRoot);
  }
  const res = await fetch('/api/books');
  if (!res.ok) return [];
  return res.json();
}

// take a book out of the library list (the files on disk stay); the refreshed list
// comes back
export async function removeBook(root: string): Promise<BookEntry[]> {
  if (isTauri()) return invoke('remove_book', { root });
  if (isWebLibraryMode() || isWebLibraryRoot(root)) {
    const id = webLibraryIdFromRoot(root);
    await removeWebLibraryBook(id);
    if (_webLibraryRoot === root) {
      _webLibraryRoot = '';
      setStoredWebLibraryCurrentRoot('');
    }
    return listWebLibraryEntries(_webLibraryRoot);
  }
  const res = await fetch('/api/bookremove', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ root }),
  });
  if (!res.ok) return fetchBooks();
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
  if (isWebLibraryMode() || isWebLibraryRoot(root)) {
    const id = webLibraryIdFromRoot(root);
    const cached = await getWebLibraryBook(id);
    if (cached) {
      const vRoot = webLibraryRoot(id);
      _webLibraryRoot = vRoot;
      setStoredWebLibraryCurrentRoot(vRoot);
      return { ok: true, root: vRoot, name: cached.name };
    }
    return openServerLibraryBook(id);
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
  if (isWebLibraryMode()) return { ok: false, message: 'disabled in web library mode' };
  const res = await fetch('/api/book', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, files }),
  });
  return res.json();
}

// the file the operating system handed to the app (the .md file association): the
// renderer takes it once at start; the event carries files opened while the app runs
export async function startupFile(): Promise<string | null> {
  if (isTauri()) return invoke('startup_file');
  if (isWebLibraryMode()) return null;
  const res = await fetch('/api/startupfile');
  if (!res.ok) return null;
  const body = await res.json();
  return body.path ?? null;
}

export function onOpenMdFile(handler: (path: string) => void): Promise<void> {
  if (!isTauri()) return Promise.resolve();
  return import('@tauri-apps/api/event')
    .then(({ listen }) => listen<string>('open-md-file', (event) => handler(event.payload)))
    .then(() => undefined)
    .catch(() => undefined);
}

// menu items in the native menu bar emit "shortcut" events from Rust
export function onAppShortcut(handler: (name: string) => void): void {
  if (!isTauri()) return;
  void import('@tauri-apps/api/event').then(({ listen }) => {
    listen<string>('shortcut', (event) => handler(event.payload)).catch(() => undefined);
  });
}

// mirror unsaved state to the Tauri shell so window close prompts before losing edits
export function setDirtyState(dirty: boolean): void {
  if (!isTauri()) return;
  void invoke('set_dirty', { dirty }).catch(() => undefined);
}

export async function confirmWindowClose(): Promise<void> {
  if (!isTauri()) return;
  await invoke('confirm_close');
}

export async function quitApp(): Promise<void> {
  if (!isTauri()) return;
  await invoke('quit_app');
}

export function onCloseRequested(handler: () => void): void {
  if (!isTauri()) return;
  void import('@tauri-apps/api/event').then(({ listen }) => {
    listen('close-requested', () => handler()).catch(() => undefined);
  });
}

export interface DropTarget {
  kind: 'book' | 'md' | 'zip' | 'unknown';
  path: string;
}

export function onDropPaths(handler: (paths: string[]) => void): void {
  if (!isTauri()) return;
  void import('@tauri-apps/api/event').then(({ listen }) => {
    listen<string[]>('drop-paths', (event) => {
      if (Array.isArray(event.payload)) handler(event.payload);
    }).catch(() => undefined);
  });
}

export async function inspectDroppedPath(path: string): Promise<DropTarget> {
  if (isTauri()) return invoke('inspect_dropped_path', { path });
  if (/\.(md|markdown|txt)$/i.test(path)) return { kind: 'md', path };
  if (/\.zip$/i.test(path)) return { kind: 'zip', path };
  return { kind: 'unknown', path };
}

export async function revealBookDir(root?: string): Promise<boolean> {
  if (!isTauri()) return false;
  try {
    await invoke('reveal_book_dir', { root: root && root.trim() ? root.trim() : null });
    return true;
  } catch {
    return false;
  }
}

export async function saveBookImage(
  filename: string,
  base64: string
): Promise<{ ok: boolean; path?: string; message?: string }> {
  if (isTauri()) {
    try {
      const res = await invoke<SaveResult>('save_book_image', {
        filename,
        dataBase64: base64,
      });
      return { ok: res.ok, path: res.root, message: res.message };
    } catch (e) {
      return { ok: false, message: String(e) };
    }
  }
  if (isWebLibraryMode()) return { ok: false, message: 'disabled in web library mode' };
  const res = await fetch('/api/bookimage', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ filename, content: base64 }),
  });
  return res.json().catch(() => ({ ok: false }));
}

export async function saveMdFileAs(defaultName: string, content: string): Promise<string | null> {
  if (!isTauri()) return null;
  try {
    return await invoke<string | null>('save_md_as', { defaultName, content });
  } catch {
    return null;
  }
}

export interface BrowserFileHandleLike {
  name?: string;
  createWritable: () => Promise<{
    write: (data: string) => Promise<void>;
    close: () => Promise<void>;
  }>;
}

export function supportsBrowserSavePicker(): boolean {
  if (isTauri() || typeof window === 'undefined') return false;
  const w = window as unknown as { showSaveFilePicker?: unknown };
  if (typeof w.showSaveFilePicker !== 'function') return false;
  try {
    // Embedded cross-origin iframes reject showSaveFilePicker with SecurityError
    if (window.self !== window.top) return false;
  } catch {
    return false;
  }
  return true;
}

export async function saveWithBrowserPicker(
  defaultName: string,
  content: string
): Promise<{ status: 'saved'; name: string; handle: BrowserFileHandleLike } | { status: 'cancelled' } | { status: 'unsupported' }> {
  const w = window as unknown as {
    showSaveFilePicker?: (options?: Record<string, unknown>) => Promise<BrowserFileHandleLike>;
  };
  if (typeof w.showSaveFilePicker !== 'function') {
    return { status: 'unsupported' };
  }
  try {
    const handle = await w.showSaveFilePicker({
      suggestedName: defaultName,
      types: [
        {
          description: 'Markdown',
          accept: {
            'text/markdown': ['.md', '.markdown'],
            'text/plain': ['.txt'],
          },
        },
      ],
    });
    const writable = await handle.createWritable();
    await writable.write(content);
    await writable.close();
    return { status: 'saved', name: handle.name || defaultName, handle };
  } catch (err) {
    if (err instanceof DOMException && err.name === 'AbortError') {
      return { status: 'cancelled' };
    }
    return { status: 'unsupported' };
  }
}

export async function writeBrowserHandle(handle: BrowserFileHandleLike, content: string): Promise<boolean> {
  try {
    const writable = await handle.createWritable();
    await writable.write(content);
    await writable.close();
    return true;
  } catch {
    return false;
  }
}

export async function saveTextFile(defaultName: string, content: string): Promise<boolean> {
  if (isTauri()) {
    try {
      return await invoke<boolean>('save_text_dialog', { defaultName, content });
    } catch {
      return false;
    }
  }
  const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = defaultName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  return true;
}

export interface AiStatusResult {
  checked: boolean;
  proxyAvailable: boolean;
  hasServerKey: boolean;
  defaultBaseUrl: string;
  defaultModel: string;
}

export interface AiTestResult {
  ok: boolean;
  code?: string;
  message?: string;
  latencyMs?: number;
  modelsCount?: number;
  models?: string[];
  modelFound?: boolean;
  hasServerKey?: boolean;
  isLocal?: boolean;
}

export interface AiChatResult {
  ok: boolean;
  code?: string;
  message?: string;
  content?: string;
  model?: string;
  usage?: Record<string, unknown> | null;
}

export async function fetchAiStatus(): Promise<AiStatusResult> {
  if (isTauri()) {
    return {
      checked: true,
      proxyAvailable: false,
      hasServerKey: false,
      defaultBaseUrl: '',
      defaultModel: '',
    };
  }
  try {
    const res = await fetch('/api/ai/status');
    if (!res.ok) {
      return {
        checked: true,
        proxyAvailable: false,
        hasServerKey: false,
        defaultBaseUrl: '',
        defaultModel: '',
      };
    }
    const body = (await res.json().catch(() => null)) as Record<string, unknown> | null;
    if (!body || body.proxyAvailable !== true) {
      return {
        checked: true,
        proxyAvailable: false,
        hasServerKey: false,
        defaultBaseUrl: '',
        defaultModel: '',
      };
    }
    return {
      checked: true,
      proxyAvailable: true,
      hasServerKey: body.hasServerKey === true,
      defaultBaseUrl: typeof body.defaultBaseUrl === 'string' ? body.defaultBaseUrl : '',
      defaultModel: typeof body.defaultModel === 'string' ? body.defaultModel : '',
    };
  } catch {
    return {
      checked: true,
      proxyAvailable: false,
      hasServerKey: false,
      defaultBaseUrl: '',
      defaultModel: '',
    };
  }
}

export async function testAiConnection(params: {
  baseUrl: string;
  model: string;
}): Promise<AiTestResult> {
  if (isTauri()) {
    return { ok: false, code: 'proxy_unavailable', message: 'AI proxy is available in server/web mode' };
  }
  try {
    const res = await fetch('/api/ai/test', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });
    const body = (await res.json().catch(() => null)) as AiTestResult | null;
    if (!body || typeof body !== 'object') {
      return { ok: false, code: 'upstream_error', message: `HTTP ${res.status}` };
    }
    return body;
  } catch {
    return { ok: false, code: 'proxy_unavailable', message: 'Could not reach AI proxy' };
  }
}

export async function sendAiChat(params: {
  baseUrl: string;
  model: string;
  temperature: number;
  maxTokens?: number;
  messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }>;
}): Promise<AiChatResult> {
  if (isTauri()) {
    return { ok: false, code: 'proxy_unavailable', message: 'AI proxy is available in server/web mode' };
  }
  try {
    const res = await fetch('/api/ai/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });
    const body = (await res.json().catch(() => null)) as AiChatResult | null;
    if (!body || typeof body !== 'object') {
      return { ok: false, code: 'upstream_error', message: `HTTP ${res.status}` };
    }
    return body;
  } catch {
    return { ok: false, code: 'proxy_unavailable', message: 'Could not reach AI proxy' };
  }
}


