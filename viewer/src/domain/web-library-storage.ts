import type { BookEntry, BookFile, BinaryResult, FileResult } from './api';
import { parseBookMeta } from './book-meta';

export const WEB_LIB_ROOT_PREFIX = 'web-lib:';
const DB_NAME = 'matan_web_library_v1';
const DB_VERSION = 1;
const STORE_BOOKS = 'books';
const STATE_KEY = 'matanviewer_weblib_state_v1';
const COVER_CANDIDATES = ['cover.jpg', 'cover.jpeg', 'cover.png', 'cover.webp'];

export interface ServerLibraryBook {
  id: string;
  zipFile: string;
  zipSize: number;
  metaYaml: string;
  hasCover: boolean;
}

export interface StoredWebBookFile {
  content: string;
  encoding?: 'base64';
}

export interface StoredWebBook {
  id: string;
  name: string;
  zipSize: number;
  openedAt: number;
  metaYaml: string;
  cover: string;
  sourceKind?: 'server' | 'local-zip';
  files: Record<string, StoredWebBookFile>;
}

export function isWebLibraryRoot(root: string): boolean {
  return typeof root === 'string' && root.startsWith(WEB_LIB_ROOT_PREFIX);
}

export function webLibraryRoot(id: string): string {
  return `${WEB_LIB_ROOT_PREFIX}${id}`;
}

export function webLibraryIdFromRoot(root: string): string {
  return isWebLibraryRoot(root) ? root.slice(WEB_LIB_ROOT_PREFIX.length) : root;
}

export function localZipBookId(filename: string): string {
  const base = filename
    .split(/[\\/]/)
    .filter(Boolean)
    .pop()
    ?.replace(/\.(zip|mbk|matan)$/i, '')
    .trim() || 'book';
  const normalized = base.toLowerCase();
  const slug = normalized
    .replace(/[^\p{L}\p{N}_-]+/gu, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 36) || 'book';
  let hash = 0x811c9dc5;
  for (let i = 0; i < normalized.length; i++) {
    hash ^= normalized.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return `local-${slug}-${hash.toString(16).padStart(8, '0')}`;
}

export function isLocalZipWebRoot(root: string): boolean {
  return isWebLibraryRoot(root) && webLibraryIdFromRoot(root).startsWith('local-');
}

const memoryStore = new Map<string, StoredWebBook>();
const memoryCache = new Map<string, StoredWebBook>();
let dbPromise: Promise<IDBDatabase | null> | null = null;

export function resetWebLibraryMemoryStore(): void {
  memoryStore.clear();
  memoryCache.clear();
}

function hasIndexedDb(): boolean {
  return typeof indexedDB !== 'undefined';
}

function openDb(): Promise<IDBDatabase | null> {
  if (!hasIndexedDb()) return Promise.resolve(null);
  if (dbPromise) return dbPromise;
  dbPromise = new Promise<IDBDatabase | null>((resolve) => {
    try {
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(STORE_BOOKS)) {
          db.createObjectStore(STORE_BOOKS, { keyPath: 'id' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
  return dbPromise;
}

function normalizeRelPath(relPath: string): string {
  return relPath
    .replace(/\\/g, '/')
    .replace(/^\.\//, '')
    .replace(/^\/+/, '');
}

function resolveCoverPath(files: Record<string, StoredWebBookFile>, metaYaml: string): string {
  const effectiveYaml = files['book.yaml']?.content ?? metaYaml ?? '';
  const meta = parseBookMeta(effectiveYaml);
  if (meta.cover) {
    const pref = normalizeRelPath(meta.cover);
    if (files[pref]) return pref;
    const lowerPref = pref.toLowerCase();
    const matched = Object.keys(files).find((k) => k.toLowerCase() === lowerPref);
    if (matched) return matched;
  }
  const keys = Object.keys(files);
  for (const candidate of COVER_CANDIDATES) {
    const exact = keys.find((k) => k.toLowerCase() === candidate);
    if (exact) return exact;
  }
  return '';
}

function findFile(book: StoredWebBook, relPath: string): StoredWebBookFile | null {
  const norm = normalizeRelPath(relPath);
  if (!norm) return null;
  if (book.files[norm]) return book.files[norm];
  const lower = norm.toLowerCase();
  const key = Object.keys(book.files).find((k) => k.toLowerCase() === lower);
  return key ? book.files[key] : null;
}

export function getStoredWebLibraryCurrentRoot(): string {
  try {
    if (typeof localStorage === 'undefined') return '';
    const raw = JSON.parse(localStorage.getItem(STATE_KEY) ?? '{}') as unknown;
    if (raw && typeof raw === 'object' && typeof (raw as { currentRoot?: unknown }).currentRoot === 'string') {
      return (raw as { currentRoot: string }).currentRoot;
    }
  } catch {
    // ignore storage errors
  }
  return '';
}

export function setStoredWebLibraryCurrentRoot(root: string): void {
  try {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(STATE_KEY, JSON.stringify({ currentRoot: root }));
  } catch {
    // ignore storage errors
  }
}

export async function getWebLibraryBook(id: string): Promise<StoredWebBook | null> {
  if (!id) return null;
  const cached = memoryCache.get(id);
  if (cached) return cached;
  const db = await openDb();
  if (!db) {
    return memoryStore.get(id) ?? null;
  }
  return new Promise<StoredWebBook | null>((resolve) => {
    try {
      const tx = db.transaction(STORE_BOOKS, 'readonly');
      const store = tx.objectStore(STORE_BOOKS);
      const req = store.get(id);
      req.onsuccess = () => {
        const record = (req.result as StoredWebBook | undefined) ?? null;
        if (record) memoryCache.set(id, record);
        resolve(record);
      };
      req.onerror = () => resolve(memoryStore.get(id) ?? null);
    } catch {
      resolve(memoryStore.get(id) ?? null);
    }
  });
}

export async function getAllWebLibraryBooks(): Promise<StoredWebBook[]> {
  const db = await openDb();
  if (!db) {
    return Array.from(memoryStore.values());
  }
  return new Promise<StoredWebBook[]>((resolve) => {
    try {
      const tx = db.transaction(STORE_BOOKS, 'readonly');
      const store = tx.objectStore(STORE_BOOKS);
      const req = store.getAll();
      req.onsuccess = () => {
        const list = Array.isArray(req.result) ? (req.result as StoredWebBook[]) : [];
        for (const book of list) {
          memoryCache.set(book.id, book);
        }
        resolve(list);
      };
      req.onerror = () => resolve(Array.from(memoryStore.values()));
    } catch {
      resolve(Array.from(memoryStore.values()));
    }
  });
}

export async function putWebLibraryBook(
  id: string,
  bookFiles: BookFile[],
  options?: {
    name?: string;
    zipSize?: number;
    metaYaml?: string;
    sourceKind?: 'server' | 'local-zip';
  }
): Promise<StoredWebBook> {
  const files: Record<string, StoredWebBookFile> = {};
  for (const f of bookFiles) {
    const norm = normalizeRelPath(f.path);
    if (!norm) continue;
    files[norm] = f.encoding === 'base64' ? { content: f.content, encoding: 'base64' } : { content: f.content };
  }
  const metaYaml = options?.metaYaml ?? '';
  // Sidecar <id>.yaml holds curated library metadata; ensure book.yaml uses it if absent inside archive.
  if (metaYaml && !files['book.yaml']) {
    files['book.yaml'] = { content: metaYaml };
  }
  const cover = resolveCoverPath(files, metaYaml);
  const record: StoredWebBook = {
    id,
    name: options?.name || id,
    zipSize: options?.zipSize ?? 0,
    openedAt: Date.now(),
    metaYaml,
    cover,
    sourceKind: options?.sourceKind ?? 'server',
    files,
  };
  memoryCache.set(id, record);
  memoryStore.set(id, record);

  const db = await openDb();
  if (db) {
    await new Promise<void>((resolve) => {
      try {
        const tx = db.transaction(STORE_BOOKS, 'readwrite');
        tx.objectStore(STORE_BOOKS).put(record);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch {
        resolve();
      }
    });
  }
  return record;
}

export async function removeWebLibraryBook(id: string): Promise<void> {
  memoryCache.delete(id);
  memoryStore.delete(id);
  const db = await openDb();
  if (db) {
    await new Promise<void>((resolve) => {
      try {
        const tx = db.transaction(STORE_BOOKS, 'readwrite');
        tx.objectStore(STORE_BOOKS).delete(id);
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch {
        resolve();
      }
    });
  }
}

export async function listWebLibraryEntries(activeRoot: string): Promise<BookEntry[]> {
  const books = await getAllWebLibraryBooks();
  return books
    .map((b) => {
      const root = webLibraryRoot(b.id);
      return {
        name: b.name || b.id,
        root,
        current: root === activeRoot,
        cover: b.cover || '',
      };
    })
    .sort((a, b) => a.name.toLowerCase().localeCompare(b.name.toLowerCase()));
}

export async function readWebLibraryFile(id: string, relPath: string): Promise<FileResult> {
  const book = await getWebLibraryBook(id);
  if (!book) return { ok: false };
  const entry = findFile(book, relPath);
  if (!entry || entry.encoding === 'base64') return { ok: false };
  return {
    ok: true,
    content: entry.content,
    size: entry.content.length,
    mtimeMs: book.openedAt,
  };
}

export async function readWebLibraryBinary(id: string, relPath: string): Promise<BinaryResult> {
  const book = await getWebLibraryBook(id);
  if (!book) return { ok: false };
  const entry = findFile(book, relPath);
  if (!entry) return { ok: false };
  if (entry.encoding === 'base64') {
    return {
      ok: true,
      content: entry.content,
      size: Math.floor((entry.content.length * 3) / 4),
    };
  }
  // If a text-based image (e.g. .svg) was stored as UTF-8 text, encode cleanly to base64
  try {
    const bytes = new TextEncoder().encode(entry.content);
    let bin = '';
    for (let i = 0; i < bytes.length; i += 8192) {
      bin += String.fromCharCode(...bytes.subarray(i, i + 8192));
    }
    return {
      ok: true,
      content: btoa(bin),
      size: bytes.length,
    };
  } catch {
    return { ok: false };
  }
}

export async function listWebLibraryMarkdown(id: string): Promise<string[]> {
  const book = await getWebLibraryBook(id);
  if (!book) return [];
  return Object.keys(book.files)
    .filter((p) => /\.(md|markdown)$/i.test(p))
    .sort();
}
