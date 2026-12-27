// Renderer API client. In the Tauri shell the file API is a set of Rust
// commands (get_config, read_file, write_file, choose_root); in the plain
// browser dev mode the same calls go over the local HTTP server (server.js),
// so the renderer code is identical in both modes.

import { invoke } from '@tauri-apps/api/core';
import { emptyMeta, parseBookMeta } from './book-meta';
import type { BookMeta } from './book-meta';
import { bookFromZip, zipBookName } from './book-zip';
import {
  AI_MAX_TOKENS_MAX,
  AI_MAX_TOKENS_MIN,
  ThinkingTagStreamParser,
  isLocalAiEndpoint,
  normalizeAiBaseUrl,
  parseAiStreamPayload,
  splitThinkingTags,
} from './ai';
import type { AiReasoningEffort } from '../types';
import { bookTitle } from './toc';
import type { FileManagerPlatform } from './libraries';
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

// a second app window: Tauri creates a real window on the given place (the
// web-nav hash, empty for the start screen); the web build opens the same URL
// in a new browser tab/window, which is its own multi-window mechanism
let viewerWindowSeq = 0;
export function openViewerWindow(hash = '', onError?: (message: string) => void): void {
  if (!isTauri()) {
    window.open(`${location.pathname}${location.search}${hash}`, '_blank');
    return;
  }
  viewerWindowSeq += 1;
  const seq = viewerWindowSeq;
  const fail = (e: unknown) => {
    console.error('window create failed', e);
    onError?.(typeof e === 'string' ? e : 'window create failed');
  };
  void import('@tauri-apps/api/webviewWindow')
    .then(({ WebviewWindow }) => {
      const win = new WebviewWindow(`window-${Date.now()}-${seq}`, {
        url: `index.html${hash}`,
        title: 'Matan Viewer',
        width: 1400,
        height: 900,
        minWidth: 1000,
        minHeight: 640,
        center: true,
      });
      win.once('tauri://error', (e) => fail(e));
    })
    .catch(fail);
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

// the advanced Monaco options config: a JSON-with-comments file next to
// settings.json in the app config directory on Tauri (survives reinstalls),
// the same JSON text in localStorage in the browser; text is null when the
// file has never been written, the renderer seeds the commented template
const EDITOR_OPTIONS_KEY = 'matanviewer_editor_options_v1';

export interface EditorOptionsFileResult {
  path: string;
  text: string | null;
}

export async function getEditorOptions(): Promise<EditorOptionsFileResult> {
  if (isTauri()) {
    return invoke<EditorOptionsFileResult>('get_editor_options');
  }
  const text = localStorage.getItem(EDITOR_OPTIONS_KEY);
  return { path: 'localStorage:' + EDITOR_OPTIONS_KEY, text };
}

export async function saveEditorOptions(text: string): Promise<boolean> {
  if (isTauri()) {
    try {
      await invoke('save_editor_options', { text });
      return true;
    } catch {
      return false;
    }
  }
  localStorage.setItem(EDITOR_OPTIONS_KEY, text);
  return true;
}

export async function revealEditorOptions(): Promise<boolean> {
  if (!isTauri()) return false;
  try {
    await invoke('reveal_editor_options');
    return true;
  } catch {
    return false;
  }
}

// external links open in the system browser: the webview cannot navigate to
// them on its own (target="_blank" is a no-op there), so on Tauri the URL goes
// to the OS opener, in the browser it opens a new tab
export async function openExternalUrl(url: string): Promise<boolean> {
  const trimmed = url.trim();
  if (!isTauri()) {
    window.open(trimmed, '_blank', 'noopener,noreferrer');
    return true;
  }
  try {
    await invoke('open_external', { url: trimmed });
    return true;
  } catch {
    return false;
  }
}

export async function saveBookImage(
  filename: string,
  base64: string,
  // library files get their images saved next to the file: the folder holding
  // the file plus its images/ subfolder (the book root otherwise)
  target?: { libraryId: string; dir: string },
): Promise<{ ok: boolean; path?: string; message?: string }> {
  if (isTauri()) {
    try {
      const res = await invoke<SaveResult>('save_book_image', {
        filename,
        dataBase64: base64,
        libraryId: target?.libraryId ?? null,
        dir: target?.dir ?? null,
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
    body: JSON.stringify({
      filename,
      content: base64,
      libraryId: target?.libraryId ?? '',
      dir: target?.dir ?? '',
    }),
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

// export files on the desktop: WebView2 never opens a dialog for the webview's
// blob downloads, so the shell asks for the target file itself; returns the
// chosen path, or null when the user cancels
export async function saveFileDialog(
  defaultName: string,
  content: string | Uint8Array,
  extension: string,
): Promise<string | null> {
  if (isTauri()) {
    const bytes = typeof content === 'string' ? new TextEncoder().encode(content) : content;
    let binary = '';
    for (let i = 0; i < bytes.length; i += 0x8000) {
      binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
    }
    try {
      return await invoke<string | null>('save_file_dialog', {
        defaultName,
        content: btoa(binary),
        extension,
      });
    } catch {
      return null;
    }
  }
  const blob = new Blob([content as BlobPart], { type: 'application/octet-stream' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = defaultName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  return defaultName;
}

// the AI assistant on the desktop: the same provider contract as the web
// proxy, over the Tauri HTTP plugin. The key comes from the app environment
// (get_ai_env_config reads MATAN_AI_API_KEY / OPENAI_API_KEY, MATAN_AI_BASE_URL,
// MATAN_AI_MODEL) and is attached only as the Bearer token of the provider the
// user configured; http:// is allowed for loopback hosts only, like the proxy
interface AiEnvConfig {
  apiKey: string;
  keySource: 'settings' | 'env' | 'none';
  defaultBaseUrl: string;
  defaultModel: string;
}

interface DesktopAiUrlCheck {
  ok: boolean;
  baseUrl?: string;
  isLocal?: boolean;
  code?: string;
  message?: string;
}

function validateDesktopAiBaseUrl(rawUrl: string): DesktopAiUrlCheck {
  const normalized = normalizeAiBaseUrl(rawUrl);
  if (!normalized) {
    return { ok: false, code: 'missing_url', message: 'Base URL is not configured' };
  }
  let parsed: URL;
  try {
    parsed = new URL(normalized);
  } catch {
    return { ok: false, code: 'invalid_url', message: 'Invalid URL format' };
  }
  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    return { ok: false, code: 'invalid_url', message: 'Only http:// and https:// URLs are allowed' };
  }
  if (parsed.username || parsed.password) {
    return { ok: false, code: 'invalid_url', message: 'Credentials embedded in URL are not allowed' };
  }
  const hostname = parsed.hostname.toLowerCase().replace(/^\[|\]$/g, '');
  if (!hostname) {
    return { ok: false, code: 'invalid_url', message: 'Hostname is missing' };
  }
  if (
    hostname === 'metadata.google.internal' ||
    hostname === 'metadata.goog' ||
    hostname === '169.254.169.254' ||
    hostname === '0.0.0.0' ||
    hostname === '::'
  ) {
    return { ok: false, code: 'invalid_url', message: 'Disallowed upstream host' };
  }
  const isLocal = isLocalAiEndpoint(normalized);
  if (parsed.protocol === 'http:' && !isLocal) {
    return { ok: false, code: 'invalid_url', message: 'Remote AI providers must use https://' };
  }
  return { ok: true, baseUrl: normalized, isLocal };
}

function sanitizeDesktopAiErrorText(raw: unknown): string {
  return String(raw || '')
    .replace(/Bearer\s+[A-Za-z0-9._-]+/gi, 'Bearer [redacted]')
    .replace(/sk-[A-Za-z0-9_-]{8,}/g, '[redacted-key]')
    .slice(0, 320);
}

function extractDesktopAiChatContent(data: unknown): string {
  const record = data as { choices?: Array<{ message?: { content?: unknown } }> } | null;
  const content = record && Array.isArray(record.choices) ? record.choices[0]?.message?.content : null;
  if (typeof content === 'string') return content;
  if (Array.isArray(content)) {
    return content
      .map((part) => (typeof part === 'string' ? part : typeof (part as { text?: unknown })?.text === 'string' ? (part as { text: string }).text : ''))
      .join('')
      .trim();
  }
  return '';
}

async function tauriAiFetch(url: string, init: RequestInit): Promise<Response> {
  const { fetch: tauriFetch } = await import('@tauri-apps/plugin-http');
  return tauriFetch(url, init);
}

export interface AiStatusResult {
  checked: boolean;
  proxyAvailable: boolean;
  hasServerKey: boolean;
  keySource?: 'settings' | 'env' | 'none';
  canEditKey?: boolean;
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
  reasoning?: string;
  durationMs?: number;
  model?: string;
  usage?: Record<string, unknown> | null;
}

export async function fetchAiStatus(): Promise<AiStatusResult> {
  if (isTauri()) {
    try {
      const env = await invoke<AiEnvConfig>('get_ai_env_config');
      return {
        checked: true,
        proxyAvailable: true,
        hasServerKey: Boolean(env.apiKey),
        keySource: env.keySource,
        canEditKey: true,
        defaultBaseUrl: env.defaultBaseUrl || '',
        defaultModel: env.defaultModel || '',
      };
    } catch {
      return {
        checked: true,
        proxyAvailable: false,
        hasServerKey: false,
        canEditKey: true,
        defaultBaseUrl: '',
        defaultModel: '',
      };
    }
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

export async function saveAiApiKey(apiKey: string): Promise<{ ok: boolean; message?: string }> {
  if (!isTauri()) return { ok: false, message: 'API key is editable only in desktop settings' };
  try {
    await invoke('set_ai_api_key', { apiKey });
    return { ok: true };
  } catch (e) {
    return { ok: false, message: String(e) };
  }
}

export async function clearAiApiKey(): Promise<{ ok: boolean; message?: string }> {
  if (!isTauri()) return { ok: false, message: 'API key is editable only in desktop settings' };
  try {
    await invoke('clear_ai_api_key');
    return { ok: true };
  } catch (e) {
    return { ok: false, message: String(e) };
  }
}

export async function testAiConnection(params: {
  baseUrl: string;
  model: string;
}): Promise<AiTestResult> {
  if (isTauri()) {
    const check = validateDesktopAiBaseUrl(params.baseUrl);
    if (!check.ok) {
      return { ok: false, code: check.code, message: check.message };
    }
    try {
      const env = await invoke<AiEnvConfig>('get_ai_env_config');
      const headers: Record<string, string> = { Accept: 'application/json' };
      if (env.apiKey && (check.baseUrl!.startsWith('https:') || check.isLocal)) {
        headers.Authorization = `Bearer ${env.apiKey}`;
      }
      const startedAt = Date.now();
      const res = await tauriAiFetch(`${check.baseUrl}/models`, {
        method: 'GET',
        headers,
        signal: AbortSignal.timeout(10000),
      });
      const latencyMs = Date.now() - startedAt;
      const meta = { latencyMs, hasServerKey: Boolean(env.apiKey), isLocal: check.isLocal };
      if (res.status === 401 || res.status === 403) {
        return { ok: false, code: 'auth_error', message: `Provider rejected credentials (HTTP ${res.status})`, ...meta };
      }
      if (!res.ok) {
        return { ok: false, code: 'upstream_error', message: `Provider responded with HTTP ${res.status}`, ...meta };
      }
      const contentType = String(res.headers.get('content-type') || '');
      if (!contentType.includes('json')) {
        return {
          ok: false,
          code: 'invalid_response',
          message: 'Provider did not return JSON (check the /v1 path in Base URL)',
          ...meta,
        };
      }
      const data = (await res.json().catch(() => null)) as {
        data?: unknown;
        models?: unknown;
      } | null;
      const rawList = Array.isArray(data?.data) ? data.data : Array.isArray(data?.models) ? data.models : [];
      const models = (rawList as unknown[])
        .map((m) => {
          const entry = m as { id?: unknown; name?: unknown };
          return typeof entry?.id === 'string' ? entry.id : typeof entry?.name === 'string' ? entry.name : '';
        })
        .filter(Boolean)
        .slice(0, 80) as string[];
      const modelFound = !params.model || models.length === 0 || models.includes(params.model);
      return { ok: true, modelsCount: rawList.length, models, modelFound, ...meta };
    } catch (err) {
      const isTimeout = (err as Error)?.name === 'TimeoutError' || (err as Error)?.name === 'AbortError';
      return {
        ok: false,
        code: isTimeout ? 'timeout' : 'unreachable',
        message: isTimeout ? 'AI provider request timed out' : 'Could not reach AI provider',
      };
    }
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
  reasoningEffort?: AiReasoningEffort;
  messages: Array<{ role: 'system' | 'user' | 'assistant'; content: AiMessageContent }>;
}): Promise<AiChatResult> {
  if (isTauri()) {
    const check = validateDesktopAiBaseUrl(params.baseUrl);
    if (!check.ok) {
      return { ok: false, code: check.code, message: check.message };
    }
    const model = String(params.model || '').trim();
    if (!model) {
      return { ok: false, code: 'missing_model', message: 'Model name is not configured' };
    }
    try {
      const env = await invoke<AiEnvConfig>('get_ai_env_config');
      if (!check.isLocal && !env.apiKey) {
        return { ok: false, code: 'missing_key', message: 'API key is not configured' };
      }
      const messages = (Array.isArray(params.messages) ? params.messages : [])
        .slice(-40)
        .filter(
          (m) =>
            m &&
            (m.role === 'system' || m.role === 'user' || m.role === 'assistant') &&
            (typeof m.content === 'string'
              ? m.content.trim().length > 0
              : Array.isArray(m.content) && m.content.length > 0)
        )
        .map((m) => ({
          role: m.role,
          content:
            typeof m.content === 'string' ? m.content.slice(0, 140000) : m.content,
        }));
      if (!messages.length) {
        return { ok: false, code: 'invalid_request', message: 'Messages array is empty' };
      }
      const rawTemp = Number(params.temperature);
      const temperature = Number.isFinite(rawTemp) ? Math.max(0, Math.min(1.5, rawTemp)) : 0.3;
      const rawMaxTokens = Number(params.maxTokens);
      const omitMaxTokens = rawMaxTokens === 0;
      const maxTokens = Number.isFinite(rawMaxTokens)
        ? Math.max(AI_MAX_TOKENS_MIN, Math.min(AI_MAX_TOKENS_MAX, Math.round(rawMaxTokens)))
        : 8192;
      const effort =
        params.reasoningEffort === 'low' || params.reasoningEffort === 'medium' || params.reasoningEffort === 'high'
          ? params.reasoningEffort
          : undefined;
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      };
      if (env.apiKey && (check.baseUrl!.startsWith('https:') || check.isLocal)) {
        headers.Authorization = `Bearer ${env.apiKey}`;
      }
      const res = await tauriAiFetch(`${check.baseUrl}/chat/completions`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          model,
          messages,
          temperature,
          ...(omitMaxTokens ? {} : { max_tokens: maxTokens }),
          ...(effort ? { reasoning_effort: effort } : {}),
        }),
        signal: AbortSignal.timeout(120000),
      });
      const contentType = String(res.headers.get('content-type') || '');
      if (res.status === 401 || res.status === 403) {
        return { ok: false, code: 'auth_error', message: `Provider rejected credentials (HTTP ${res.status})` };
      }
      if (res.status === 429) {
        return { ok: false, code: 'rate_limited', message: 'Provider rate limit exceeded' };
      }
      if (!res.ok) {
        let detail = `HTTP ${res.status}`;
        if (contentType.includes('json')) {
          const errData = (await res.json().catch(() => null)) as {
            error?: { message?: unknown };
            message?: unknown;
          } | null;
          const msg = errData?.error?.message || errData?.message;
          if (typeof msg === 'string' && msg.trim()) detail = sanitizeDesktopAiErrorText(msg);
        }
        return { ok: false, code: res.status === 404 ? 'not_found' : 'upstream_error', message: detail };
      }
      if (!contentType.includes('json')) {
        return { ok: false, code: 'invalid_response', message: 'Provider returned non-JSON response (check Base URL)' };
      }
      const data = (await res.json().catch(() => null)) as {
        model?: unknown;
        usage?: Record<string, unknown> | null;
      } | null;
      const split = splitThinkingTags(extractDesktopAiChatContent(data));
      const content = split.content || split.reasoning;
      if (!content) {
        return { ok: false, code: 'empty_response', message: 'Provider returned an empty response' };
      }
      return {
        ok: true,
        content,
        ...(split.content && split.reasoning ? { reasoning: split.reasoning } : {}),
        model: typeof data?.model === 'string' && data.model ? data.model : model,
        usage: data?.usage ?? null,
      };
    } catch (err) {
      const isTimeout = (err as Error)?.name === 'TimeoutError' || (err as Error)?.name === 'AbortError';
      return {
        ok: false,
        code: isTimeout ? 'timeout' : 'unreachable',
        message: isTimeout ? 'AI provider request timed out' : sanitizeDesktopAiErrorText((err as Error)?.message),
      };
    }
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

// a running streaming chat: `result` settles when the answer is complete (or
// failed / canceled), `cancel()` stops the generation and keeps whatever text
// has already arrived
export interface AiChatStream {
  readonly result: Promise<AiChatResult>;
  cancel(): void;
}

// a message payload: plain text, or OpenAI-style parts (text + image_url) when
// the user attached images to the assistant's context
export type AiMessageContent =
  | string
  | Array<
      | { type: 'text'; text: string }
      | { type: 'image_url'; image_url: { url: string } }
    >;

interface AiChatStreamParams {
  baseUrl: string;
  model: string;
  temperature: number;
  maxTokens?: number;
  reasoningEffort?: AiReasoningEffort;
  messages: Array<{ role: 'system' | 'user' | 'assistant'; content: AiMessageContent }>;
  onDelta: (text: string) => void;
  onReasoning?: (text: string) => void;
}

// streaming chat in both modes: the desktop shell reads the provider SSE with
// a direct reqwest client and forwards the tokens as Tauri events, the web
// mode reads the SSE the local proxy pipes through from the provider
export function streamAiChat(params: AiChatStreamParams): AiChatStream {
  if (isTauri()) {
    return tauriAiChatStream(params);
  }
  return webAiChatStream(params);
}

function tauriAiChatStream(params: AiChatStreamParams): AiChatStream {
  const requestId = `ai-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const startedAt = Date.now();
  const thinkParser = new ThinkingTagStreamParser();
  let content = '';
  let reasoning = '';
  let settled = false;
  let resolveResult!: (r: AiChatResult) => void;
  const result = new Promise<AiChatResult>((resolve) => {
    resolveResult = resolve;
  });
  const cleanups: Array<() => void> = [];
  const finish = (r: AiChatResult) => {
    if (settled) return;
    settled = true;
    for (const off of cleanups) off();
    resolveResult(r);
  };

  void (async () => {
    const { listen } = await import('@tauri-apps/api/event');
    const offReasoning = await listen<{ requestId: string; reasoning: string }>(
      'ai-stream-reasoning',
      (e) => {
        if (!settled && e.payload.requestId === requestId && e.payload.reasoning) {
          reasoning += e.payload.reasoning;
          params.onReasoning?.(e.payload.reasoning);
        }
      }
    );
    const offDelta = await listen<{ requestId: string; delta: string }>('ai-stream-delta', (e) => {
      if (!settled && e.payload.requestId === requestId && e.payload.delta) {
        const split = thinkParser.push(e.payload.delta);
        if (split.reasoning) {
          reasoning += split.reasoning;
          params.onReasoning?.(split.reasoning);
        }
        if (split.content) {
          content += split.content;
          params.onDelta(split.content);
        }
      }
    });
    const offDone = await listen<{
      requestId: string;
      model?: string;
      content?: string;
      reasoning?: string;
    }>('ai-stream-done', (e) => {
      if (e.payload.requestId !== requestId) return;
      const tail = thinkParser.flush();
      if (tail.reasoning) {
        reasoning += tail.reasoning;
        params.onReasoning?.(tail.reasoning);
      }
      if (tail.content) {
        content += tail.content;
        params.onDelta(tail.content);
      }
      if (!reasoning && e.payload.reasoning) {
        reasoning = e.payload.reasoning;
      }
      if (!content && e.payload.content) {
        const fallback = splitThinkingTags(e.payload.content);
        if (fallback.reasoning && !reasoning) {
          reasoning = fallback.reasoning;
        }
        content = fallback.content || e.payload.content;
      }
      finish(
        content
          ? {
              ok: true,
              content,
              ...(reasoning.trim() ? { reasoning: reasoning.trim() } : {}),
              durationMs: Date.now() - startedAt,
              model: e.payload.model,
            }
          : { ok: false, code: 'empty_response', message: 'Provider returned an empty response' }
      );
    });
    const offError = await listen<{ requestId: string; code?: string; message?: string }>(
      'ai-stream-error',
      (e) => {
        if (e.payload.requestId !== requestId) return;
        finish({ ok: false, code: e.payload.code || 'upstream_error', message: e.payload.message });
      }
    );
    cleanups.push(offReasoning, offDelta, offDone, offError);
    try {
      await invoke('ai_chat_stream', {
        request: {
          requestId,
          baseUrl: params.baseUrl,
          model: params.model,
          temperature: params.temperature,
          maxTokens: params.maxTokens,
          reasoningEffort: params.reasoningEffort,
          messages: params.messages,
        },
      });
    } catch (err) {
      const code = String((err as Error)?.message || '').trim();
      const known = ['missing_url', 'invalid_url', 'missing_model', 'missing_key', 'invalid_request'];
      finish(
        known.includes(code)
          ? { ok: false, code, message: code }
          : { ok: false, code: 'unreachable', message: code || 'Stream failed to start' }
      );
    }
  })();

  return {
    result,
    cancel: () => {
      void invoke('ai_chat_stop', { requestId });
      finish({ ok: false, code: 'canceled', message: 'Cancelled' });
    },
  };
}

function webAiChatStream(params: AiChatStreamParams): AiChatStream {
  const ac = new AbortController();
  const startedAt = Date.now();
  let settled = false;
  let resolveResult!: (r: AiChatResult) => void;
  const result = new Promise<AiChatResult>((resolve) => {
    resolveResult = resolve;
  });
  const finish = (r: AiChatResult) => {
    if (settled) return;
    settled = true;
    resolveResult(r);
  };

  void (async () => {
    const { onDelta, onReasoning, ...rest } = params;
    let res: Response;
    try {
      res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...rest, stream: true }),
        signal: ac.signal,
      });
    } catch {
      finish(
        ac.signal.aborted
          ? { ok: false, code: 'canceled', message: 'Cancelled' }
          : { ok: false, code: 'proxy_unavailable', message: 'Could not reach AI proxy' }
      );
      return;
    }
    if (!res.ok) {
      const body = (await res.json().catch(() => null)) as AiChatResult | null;
      finish(
        body && typeof body === 'object'
          ? body
          : { ok: false, code: 'upstream_error', message: `HTTP ${res.status}` }
      );
      return;
    }
    const contentType = String(res.headers.get('content-type') || '');
    if (contentType.includes('json')) {
      // the provider ignored the stream flag: the proxy answered with plain JSON
      const body = (await res.json().catch(() => null)) as AiChatResult | null;
      if (body && typeof body === 'object' && body.ok && body.content) {
        const split = splitThinkingTags(body.content);
        const mergedReasoning = body.reasoning || split.reasoning;
        finish({
          ...body,
          content: split.content || body.content,
          ...(mergedReasoning ? { reasoning: mergedReasoning } : {}),
          durationMs: Date.now() - startedAt,
        });
        return;
      }
      finish(
        body && typeof body === 'object'
          ? body
          : { ok: false, code: 'invalid_response', message: 'Provider did not return JSON' }
      );
      return;
    }
    if (!res.body) {
      finish({ ok: false, code: 'invalid_response', message: 'Empty stream' });
      return;
    }
    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    const thinkParser = new ThinkingTagStreamParser();
    let buffer = '';
    let content = '';
    let reasoning = '';
    let model = '';
    try {
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        let nl: number;
        while ((nl = buffer.indexOf('\n')) >= 0) {
          const line = buffer.slice(0, nl).replace(/\r$/, '');
          buffer = buffer.slice(nl + 1);
          if (!line.startsWith('data:')) continue;
          const payload = line.slice(5).trim();
          if (!payload || payload === '[DONE]') continue;
          const chunk = parseAiStreamPayload(payload);
          if (!chunk) continue;
          if (chunk.model) model = chunk.model;
          if (chunk.reasoning) {
            reasoning += chunk.reasoning;
            onReasoning?.(chunk.reasoning);
          }
          if (chunk.delta) {
            const split = thinkParser.push(chunk.delta);
            if (split.reasoning) {
              reasoning += split.reasoning;
              onReasoning?.(split.reasoning);
            }
            if (split.content) {
              content += split.content;
              onDelta(split.content);
            }
          }
        }
      }
      const tail = thinkParser.flush();
      if (tail.reasoning) {
        reasoning += tail.reasoning;
        onReasoning?.(tail.reasoning);
      }
      if (tail.content) {
        content += tail.content;
        onDelta(tail.content);
      }
    } catch {
      if (ac.signal.aborted) {
        finish({ ok: false, code: 'canceled', message: 'Cancelled' });
        return;
      }
      // a broken stream keeps the partial answer instead of losing it
    }
    if (!content.trim() && reasoning.trim()) {
      content = reasoning;
      onDelta(reasoning);
    }
    finish(
      content
        ? {
            ok: true,
            content,
            ...(reasoning.trim() ? { reasoning: reasoning.trim() } : {}),
            durationMs: Date.now() - startedAt,
            model: model || params.model,
          }
        : { ok: false, code: 'empty_response', message: 'Provider returned an empty response' }
    );
  })();

  return {
    result,
    cancel: () => ac.abort(),
  };
}

// ---- Multi-library directory workspace API ----
import type { FileLibrary, LibraryEntryMeta, LibrarySearchResult, LibraryTreeResult } from './libraries';

export interface LibrarySaveResult {
  ok: boolean;
  library?: FileLibrary;
  libraries?: FileLibrary[];
  duplicate?: boolean;
  message?: string;
}

export async function fetchLibraries(): Promise<FileLibrary[]> {
  if (isTauri()) {
    try {
      return await invoke<FileLibrary[]>('list_libraries');
    } catch {
      return [];
    }
  }
  if (isWebLibraryMode()) return [];
  const res = await fetch('/api/libraries');
  if (!res.ok) return [];
  const body = (await res.json().catch(() => [])) as unknown;
  return Array.isArray(body) ? (body as FileLibrary[]) : [];
}

export async function addLibrary(path: string, name?: string): Promise<LibrarySaveResult> {
  if (isTauri()) {
    try {
      return await invoke<LibrarySaveResult>('add_library', { path, name: name ?? null });
    } catch (e) {
      return { ok: false, message: String(e) };
    }
  }
  if (isWebLibraryMode()) return { ok: false, message: 'disabled in web library mode' };
  const res = await fetch('/api/libraries', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ path, name }),
  });
  return (await res.json().catch(() => ({ ok: false }))) as LibrarySaveResult;
}

export async function updateLibrary(
  id: string,
  patch: { name?: string; path?: string },
): Promise<LibrarySaveResult> {
  if (isTauri()) {
    try {
      return await invoke<LibrarySaveResult>('update_library', {
        id,
        name: patch.name ?? null,
        path: patch.path ?? null,
      });
    } catch (e) {
      return { ok: false, message: String(e) };
    }
  }
  if (isWebLibraryMode()) return { ok: false, message: 'disabled in web library mode' };
  const res = await fetch('/api/libraries', {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id, ...patch }),
  });
  return (await res.json().catch(() => ({ ok: false }))) as LibrarySaveResult;
}

export async function removeLibrary(id: string): Promise<FileLibrary[]> {
  if (isTauri()) {
    try {
      return await invoke<FileLibrary[]>('remove_library', { id });
    } catch {
      return [];
    }
  }
  if (isWebLibraryMode()) return [];
  const res = await fetch('/api/libraries?id=' + encodeURIComponent(id), { method: 'DELETE' });
  const body = (await res.json().catch(() => ({ libraries: [] }))) as { libraries?: FileLibrary[] };
  return Array.isArray(body.libraries) ? body.libraries : [];
}

// one folder of the lazy library tree: the root is dir='' and every expansion
// asks for exactly that folder, never the whole library
export async function fetchLibraryDir(id: string, dir: string): Promise<LibraryTreeResult> {
  const empty: LibraryTreeResult = { ok: false, nodes: [], truncated: false, totalFiles: 0 };
  if (!id) return empty;
  if (isTauri()) {
    try {
      return await invoke<LibraryTreeResult>('list_library_dir', { id, dir });
    } catch {
      return empty;
    }
  }
  if (isWebLibraryMode()) return empty;
  const res = await fetch(
    '/api/lib/tree?id=' + encodeURIComponent(id) + '&dir=' + encodeURIComponent(dir),
  );
  if (!res.ok) return empty;
  return (await res.json().catch(() => empty)) as LibraryTreeResult;
}

export async function searchLibraryFiles(id: string, query: string): Promise<LibrarySearchResult> {
  const empty: LibrarySearchResult = { ok: false, matches: [], total: 0, truncated: false };
  if (!id) return empty;
  if (isTauri()) {
    try {
      return await invoke<LibrarySearchResult>('search_library', { id, query });
    } catch {
      return empty;
    }
  }
  if (isWebLibraryMode()) return empty;
  const res = await fetch(
    '/api/lib/search?id=' + encodeURIComponent(id) + '&q=' + encodeURIComponent(query),
  );
  if (!res.ok) return empty;
  return (await res.json().catch(() => empty)) as LibrarySearchResult;
}

export async function readLibraryFile(id: string, relPath: string): Promise<FileResult> {
  if (isTauri()) {
    try {
      return await invoke<FileResult>('read_library_file', { id, path: relPath });
    } catch {
      return { ok: false };
    }
  }
  if (isWebLibraryMode()) return { ok: false };
  const res = await fetch(
    '/api/lib/file?id=' + encodeURIComponent(id) + '&path=' + encodeURIComponent(relPath),
  );
  if (!res.ok) return { ok: false };
  return res.json();
}

export async function writeLibraryFile(
  id: string,
  relPath: string,
  content: string,
  createOnly = false,
): Promise<FileResult> {
  if (isTauri()) {
    try {
      return await invoke<FileResult>('write_library_file', {
        id,
        path: relPath,
        content,
        createOnly,
      });
    } catch {
      return { ok: false };
    }
  }
  if (isWebLibraryMode()) return { ok: false };
  const res = await fetch('/api/lib/file', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id, path: relPath, content, createOnly }),
  });
  if (!res.ok) return { ok: false };
  return res.json();
}

// create a folder inside a library (the «new folder» action of the library
// tree): the parent must exist and the name must be free, nothing is overwritten
export async function createLibraryDir(id: string, relDir: string): Promise<{ ok: boolean }> {
  if (!id || !relDir) return { ok: false };
  if (isTauri()) {
    try {
      await invoke('create_library_dir', { id, dir: relDir });
      return { ok: true };
    } catch {
      return { ok: false };
    }
  }
  if (isWebLibraryMode()) return { ok: false };
  try {
    const res = await fetch('/api/lib/mkdir', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, dir: relDir }),
    });
    return { ok: res.ok };
  } catch {
    return { ok: false };
  }
}

// rename a library entry (file or folder): the new name lives in the same
// folder, the target name must be free, nothing is overwritten
export async function renameLibraryEntry(
  id: string,
  from: string,
  name: string,
): Promise<{ ok: boolean }> {
  if (!id || !from || !name) return { ok: false };
  if (isTauri()) {
    try {
      await invoke('rename_library_entry', { id, from, name });
      return { ok: true };
    } catch {
      return { ok: false };
    }
  }
  if (isWebLibraryMode()) return { ok: false };
  try {
    const res = await fetch('/api/lib/rename', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, from, name }),
    });
    return { ok: res.ok };
  } catch {
    return { ok: false };
  }
}

// move a library entry (file or folder) into another folder ('' = library root)
export async function moveLibraryEntry(id: string, from: string, dir: string): Promise<{ ok: boolean }> {
  if (!id || !from) return { ok: false };
  if (isTauri()) {
    try {
      await invoke('move_library_entry', { id, from, dir });
      return { ok: true };
    } catch {
      return { ok: false };
    }
  }
  if (isWebLibraryMode()) return { ok: false };
  try {
    const res = await fetch('/api/lib/move', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, from, dir }),
    });
    return { ok: res.ok };
  } catch {
    return { ok: false };
  }
}

// Delete a library file after confirmation. Del moves it to the OS Trash;
// Shift+Del permanently removes it. Folders are not deletable through this API.
export async function deleteLibraryEntry(
  id: string,
  from: string,
  permanent = false,
): Promise<{ ok: boolean }> {
  if (!id || !from) return { ok: false };
  if (isTauri()) {
    try {
      await invoke('delete_library_entry', { id, from, permanent });
      return { ok: true };
    } catch {
      return { ok: false };
    }
  }
  if (isWebLibraryMode()) return { ok: false };
  try {
    const res = await fetch('/api/lib/delete', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, from, permanent }),
    });
    return { ok: res.ok };
  } catch {
    return { ok: false };
  }
}

// open a library folder in the system file manager (Explorer / Finder)
export async function openLibraryDir(id: string, dir: string): Promise<boolean> {
  if (!id) return false;
  if (isTauri()) {
    try {
      await invoke('open_library_dir', { id, dir });
      return true;
    } catch {
      return false;
    }
  }
  if (isWebLibraryMode()) return false;
  try {
    const res = await fetch(
      '/api/lib/open?id=' + encodeURIComponent(id) + '&dir=' + encodeURIComponent(dir),
    );
    return res.ok;
  } catch {
    return false;
  }
}

// reveal a library file in the system file manager (Explorer / Finder)
export async function openLibraryFile(id: string, relPath: string): Promise<boolean> {
  if (!id || !relPath) return false;
  if (isTauri()) {
    try {
      const meta = await fetchLibraryEntryMeta(id, relPath);
      if (!meta?.absPath) return false;
      await invoke('reveal_library_file', { id, path: meta.absPath });
      return true;
    } catch {
      return false;
    }
  }
  if (isWebLibraryMode()) return false;
  try {
    const res = await fetch(
      '/api/lib/open?id=' + encodeURIComponent(id) + '&file=' + encodeURIComponent(relPath),
    );
    return res.ok;
  } catch {
    return false;
  }
}

// fetch filesystem attributes and lightweight metadata for a library entry
export async function fetchLibraryEntryMeta(
  id: string,
  relPath: string,
): Promise<LibraryEntryMeta | null> {
  if (!id || isWebLibraryMode()) return null;
  if (isTauri()) {
    try {
      const data = await invoke<LibraryEntryMeta>('library_entry_meta', { id, path: relPath });
      return data && data.ok ? data : null;
    } catch {
      return null;
    }
  }
  try {
    const res = await fetch(
      '/api/lib/meta?id=' + encodeURIComponent(id) + '&path=' + encodeURIComponent(relPath),
    );
    if (!res.ok) return null;
    const data = (await res.json()) as LibraryEntryMeta;
    return data && data.ok ? data : null;
  } catch {
    return null;
  }
}

// subscribe to live filesystem change notifications for a library directory
export function subscribeLibraryWatch(
  id: string,
  onChange: (dirs: string[]) => void,
): () => void {
  if (!id || isTauri() || isWebLibraryMode() || typeof EventSource === 'undefined') {
    return () => {};
  }
  const source = new EventSource('/api/lib/watch?id=' + encodeURIComponent(id));
  const handler = (event: MessageEvent) => {
    try {
      const payload = JSON.parse(String(event.data || '{}')) as { dirs?: unknown };
      const dirs = Array.isArray(payload.dirs)
        ? payload.dirs.filter((d): d is string => typeof d === 'string')
        : ['*'];
      onChange(dirs.length > 0 ? dirs : ['*']);
    } catch {
      onChange(['*']);
    }
  };
  source.addEventListener('change', handler as EventListener);
  return () => {
    source.removeEventListener('change', handler as EventListener);
    source.close();
  };
}

export async function readLibraryBinarySlice(
  id: string,
  relPath: string,
  offset: number,
  length: number,
): Promise<BinaryResult> {
  if (isTauri()) {
    try {
      return await invoke<BinaryResult>('read_library_binary_slice', { id, path: relPath, offset, length });
    } catch {
      return { ok: false };
    }
  }
  if (isWebLibraryMode()) return { ok: false };
  const res = await fetch(
    '/api/lib/binary?id=' +
      encodeURIComponent(id) +
      '&path=' +
      encodeURIComponent(relPath) +
      '&offset=' +
      encodeURIComponent(String(Math.max(0, Math.floor(offset)))) +
      '&length=' +
      encodeURIComponent(String(Math.max(1, Math.floor(length)))),
  );
  if (!res.ok) return { ok: false };
  return res.json();
}

export async function readAnyBinarySlice(
  absPath: string,
  offset: number,
  length: number,
): Promise<BinaryResult> {
  if (isTauri()) {
    try {
      return await invoke<BinaryResult>('read_any_binary_slice', { path: absPath, offset, length });
    } catch {
      return { ok: false };
    }
  }
  if (isWebLibraryMode()) return { ok: false };
  const res = await fetch(
    '/api/anybinary?path=' +
      encodeURIComponent(absPath) +
      '&offset=' +
      encodeURIComponent(String(Math.max(0, Math.floor(offset)))) +
      '&length=' +
      encodeURIComponent(String(Math.max(1, Math.floor(length)))),
  );
  if (!res.ok) return { ok: false };
  return res.json();
}

export function libraryRawImageUrl(id: string, relPath: string): string {
  return '/api/lib/raw?id=' + encodeURIComponent(id) + '&path=' + encodeURIComponent(relPath);
}

export interface LibraryImageResult {
  ok: boolean;
  content?: string;
  mime?: string;
  size?: number;
}

// the desktop has no /api/lib/raw server: an image travels as base64 and the
// app turns it into a data: URL
export async function readLibraryImage(id: string, relPath: string): Promise<LibraryImageResult> {
  if (!isTauri()) return { ok: false };
  try {
    return await invoke<LibraryImageResult>('read_library_image', { id, path: relPath });
  } catch {
    return { ok: false };
  }
}

export function anyRawImageUrl(absPath: string): string {
  return '/api/anyraw?path=' + encodeURIComponent(absPath);
}

// ---- Library Git & GitHub integration API ----
import type {
  LibraryGitActionResult,
  LibraryGitCloneResult,
  LibraryGitConfigStatus,
  LibraryGitDiff,
  LibraryGitStatus,
} from './library-git';

const DISABLED_GIT_STATUS: LibraryGitStatus = {
  ok: false,
  isRepo: false,
  ahead: 0,
  behind: 0,
  files: [],
  hasChanges: false,
  dirtyCount: 0,
  conflictCount: 0,
  errorCode: 'disabled',
  message: 'Git is disabled in web library mode',
};

export async function fetchLibraryGitStatus(
  id: string,
  opts?: { fetchRemote?: boolean },
): Promise<LibraryGitStatus> {
  if (!id) return { ...DISABLED_GIT_STATUS, errorCode: 'invalid_path', message: 'Missing library id' };
  const fetchRemote = Boolean(opts?.fetchRemote);
  if (isTauri()) {
    try {
      return await invoke<LibraryGitStatus>('lib_git_status', { id, fetchRemote });
    } catch (e) {
      return { ...DISABLED_GIT_STATUS, errorCode: 'failed', message: String(e) };
    }
  }
  if (isWebLibraryMode()) return DISABLED_GIT_STATUS;
  try {
    const res = await fetch(
      '/api/lib/git/status?id=' +
        encodeURIComponent(id) +
        (fetchRemote ? '&fetch=1' : '&fetch=0'),
    );
    const body = (await res.json().catch(() => null)) as LibraryGitStatus | null;
    if (body && typeof body === 'object') return body;
    return { ...DISABLED_GIT_STATUS, errorCode: 'failed', message: `HTTP ${res.status}` };
  } catch (e) {
    return { ...DISABLED_GIT_STATUS, errorCode: 'network', message: String(e) };
  }
}

export async function fetchLibraryGitDiff(id: string, relPath: string): Promise<LibraryGitDiff> {
  if (isTauri()) {
    try {
      return await invoke<LibraryGitDiff>('lib_git_diff', { id, path: relPath });
    } catch (e) {
      return { ok: false, path: relPath, original: '', modified: '', errorCode: 'failed', message: String(e) };
    }
  }
  if (isWebLibraryMode()) {
    return { ok: false, path: relPath, original: '', modified: '', errorCode: 'disabled', message: 'disabled' };
  }
  try {
    const res = await fetch(
      '/api/lib/git/diff?id=' + encodeURIComponent(id) + '&path=' + encodeURIComponent(relPath),
    );
    const body = (await res.json().catch(() => null)) as LibraryGitDiff | null;
    if (body && typeof body === 'object') return body;
    return { ok: false, path: relPath, original: '', modified: '', errorCode: 'failed', message: `HTTP ${res.status}` };
  } catch (e) {
    return { ok: false, path: relPath, original: '', modified: '', errorCode: 'network', message: String(e) };
  }
}

export async function commitLibraryGit(
  id: string,
  message: string,
  paths: string[],
): Promise<LibraryGitActionResult> {
  if (isTauri()) {
    try {
      return await invoke<LibraryGitActionResult>('lib_git_commit', { id, message, paths });
    } catch (e) {
      return { ok: false, errorCode: 'failed', message: String(e) };
    }
  }
  if (isWebLibraryMode()) return { ok: false, errorCode: 'disabled', message: 'disabled' };
  try {
    const res = await fetch('/api/lib/git/commit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, message, paths }),
    });
    return (await res.json().catch(() => ({ ok: false, errorCode: 'failed' }))) as LibraryGitActionResult;
  } catch (e) {
    return { ok: false, errorCode: 'network', message: String(e) };
  }
}

export async function pullLibraryGit(id: string): Promise<LibraryGitActionResult> {
  if (isTauri()) {
    try {
      return await invoke<LibraryGitActionResult>('lib_git_pull', { id });
    } catch (e) {
      return { ok: false, errorCode: 'failed', message: String(e) };
    }
  }
  if (isWebLibraryMode()) return { ok: false, errorCode: 'disabled', message: 'disabled' };
  try {
    const res = await fetch('/api/lib/git/pull', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    });
    return (await res.json().catch(() => ({ ok: false, errorCode: 'failed' }))) as LibraryGitActionResult;
  } catch (e) {
    return { ok: false, errorCode: 'network', message: String(e) };
  }
}

export async function pushLibraryGit(id: string): Promise<LibraryGitActionResult> {
  if (isTauri()) {
    try {
      return await invoke<LibraryGitActionResult>('lib_git_push', { id });
    } catch (e) {
      return { ok: false, errorCode: 'failed', message: String(e) };
    }
  }
  if (isWebLibraryMode()) return { ok: false, errorCode: 'disabled', message: 'disabled' };
  try {
    const res = await fetch('/api/lib/git/push', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    });
    return (await res.json().catch(() => ({ ok: false, errorCode: 'failed' }))) as LibraryGitActionResult;
  } catch (e) {
    return { ok: false, errorCode: 'network', message: String(e) };
  }
}

export async function cloneLibraryFromGitHub(params: {
  url: string;
  targetDir: string;
  name?: string;
  branch?: string;
}): Promise<LibraryGitCloneResult> {
  if (isTauri()) {
    try {
      return await invoke<LibraryGitCloneResult>('lib_git_clone', {
        url: params.url,
        targetDir: params.targetDir,
        name: params.name ?? null,
        branch: params.branch ?? null,
      });
    } catch (e) {
      return { ok: false, errorCode: 'failed', message: String(e) };
    }
  }
  if (isWebLibraryMode()) return { ok: false, errorCode: 'disabled', message: 'disabled' };
  try {
    const res = await fetch('/api/lib/git/clone', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });
    return (await res.json().catch(() => ({ ok: false, errorCode: 'failed' }))) as LibraryGitCloneResult;
  } catch (e) {
    return { ok: false, errorCode: 'network', message: String(e) };
  }
}

export async function fetchGitTokenStatus(): Promise<LibraryGitConfigStatus> {
  if (isTauri()) {
    try {
      return await invoke<LibraryGitConfigStatus>('get_git_token_status');
    } catch {
      return { hasToken: false, source: 'none', canEdit: true };
    }
  }
  if (isWebLibraryMode()) return { hasToken: false, source: 'none', canEdit: false };
  try {
    const res = await fetch('/api/lib/git/config');
    if (!res.ok) return { hasToken: false, source: 'none', canEdit: false };
    return (await res.json().catch(() => ({ hasToken: false, source: 'none', canEdit: false }))) as LibraryGitConfigStatus;
  } catch {
    return { hasToken: false, source: 'none', canEdit: false };
  }
}

export async function saveGitToken(token: string): Promise<{ ok: boolean; hasToken: boolean; message?: string }> {
  if (!isTauri()) return { ok: false, hasToken: false, message: 'Server-managed via MATAN_GITHUB_TOKEN' };
  try {
    return await invoke<{ ok: boolean; hasToken: boolean; message?: string }>('set_git_token', { token });
  } catch (e) {
    return { ok: false, hasToken: false, message: String(e) };
  }
}

export async function clearGitToken(): Promise<{ ok: boolean; hasToken: boolean }> {
  if (!isTauri()) return { ok: false, hasToken: false };
  try {
    return await invoke<{ ok: boolean; hasToken: boolean }>('clear_git_token');
  } catch {
    return { ok: false, hasToken: false };
  }
}
