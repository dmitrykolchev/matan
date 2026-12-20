// Per-book reader persistence in localStorage. This module is the single
// source of truth for the storage key formats: the viewer, the bookmarks and
// the annotations modules build their keys here instead of re-deriving the
// strings, so a key format changes in exactly one place.
import { buildBookmarksKey } from './bookmarks';
import { buildAnnotationsBookPrefix } from './annotations';

const LASTFILE_KEY = 'matanviewer_lastfile';
const SCROLL_KEY_PREFIX = 'matanviewer_scroll:';
const COLLAPSED_PARTS_PREFIX = 'matanviewer_parts:';
const COLLAPSED_CHAPTERS_PREFIX = 'matanviewer_chapters:';
const COMPLETED_PREFIX = 'matanviewer_completed:';
const LAST_OPENED_KEY = 'matanviewer_lastopened_v1';
const PINNED_BOOKS_KEY = 'matanviewer_pinned_books_v1';

/** Key of the last opened chapter of a book. */
export function lastFileKey(bookKey: string): string {
  return `${LASTFILE_KEY}:${bookKey}`;
}

/** Key of the scroll position of one chapter file inside a book. */
export function scrollKey(bookKey: string, file: string): string {
  return `${SCROLL_KEY_PREFIX}${bookKey}:${file}`;
}

/** Key of the scroll position of an externally opened file (not bound to a book). */
export function externalScrollKey(file: string): string {
  return `${SCROLL_KEY_PREFIX}ext:${file}`;
}

/** Key of the collapsed TOC parts of a book. */
export function collapsedPartsKey(bookKey: string): string {
  return `${COLLAPSED_PARTS_PREFIX}${bookKey}`;
}

/** Key of the collapsed TOC chapters of a book. */
export function collapsedChaptersKey(bookKey: string): string {
  return `${COLLAPSED_CHAPTERS_PREFIX}${bookKey}`;
}

/** Key of the completed-chapters set of a book. */
export function completedKey(bookKey: string): string {
  return `${COMPLETED_PREFIX}${bookKey}`;
}

/** The recently-opened map: book key → timestamp of the last open. */
export function readLastOpenedMap(): Record<string, number> {
  try {
    const raw = JSON.parse(localStorage.getItem(LAST_OPENED_KEY) ?? '{}') as unknown;
    if (!raw || typeof raw !== 'object') return {};
    const out: Record<string, number> = {};
    for (const [k, v] of Object.entries(raw as Record<string, unknown>)) {
      if (typeof v === 'number' && Number.isFinite(v)) out[k] = v;
    }
    return out;
  } catch {
    return {};
  }
}

export function recordBookOpened(bookKey: string): void {
  if (!bookKey) return;
  const map = readLastOpenedMap();
  map[bookKey] = Date.now();
  try {
    localStorage.setItem(LAST_OPENED_KEY, JSON.stringify(map));
  } catch {
    // ignore storage errors
  }
}

/** Set of pinned book keys kept at the top of the library shelf. */
export function readPinnedBooksSet(): Set<string> {
  try {
    const raw = JSON.parse(localStorage.getItem(PINNED_BOOKS_KEY) ?? '[]') as unknown;
    if (!Array.isArray(raw)) return new Set();
    return new Set(raw.filter((item): item is string => typeof item === 'string' && item.length > 0));
  } catch {
    return new Set();
  }
}

/** Toggle pin status of a book and persist the updated set. */
export function togglePinnedBook(bookKey: string): Set<string> {
  const pinned = readPinnedBooksSet();
  if (!bookKey) return pinned;
  if (pinned.has(bookKey)) pinned.delete(bookKey);
  else pinned.add(bookKey);
  try {
    localStorage.setItem(PINNED_BOOKS_KEY, JSON.stringify([...pinned]));
  } catch {
    // ignore storage errors
  }
  return pinned;
}

/** Completed chapters of a book; the legacy path-keyed entry is a fallback. */
export function readCompletedSet(bookKey: string, rootPath: string): Set<string> {
  const keys = [completedKey(bookKey), completedKey(rootPath)];
  for (const k of keys) {
    try {
      const raw = localStorage.getItem(k);
      if (!raw) continue;
      const parsed = JSON.parse(raw) as unknown;
      if (Array.isArray(parsed)) {
        return new Set(parsed.filter((item): item is string => typeof item === 'string'));
      }
    } catch {
      // ignore corrupt storage
    }
  }
  return new Set();
}

/**
 * Move every per-book storage entry from one book key to another (the key
 * changes when the book title or the contents change). The bookmarks and
 * annotations key formats come from their own modules so they stay in one
 * place.
 */
export function migrateBookKeyStorage(oldKey: string, newKey: string): void {
  if (!oldKey || !newKey || oldKey === newKey) return;
  const exactPairs: [string, string][] = [
    [lastFileKey(oldKey), lastFileKey(newKey)],
    [completedKey(oldKey), completedKey(newKey)],
    [collapsedPartsKey(oldKey), collapsedPartsKey(newKey)],
    [collapsedChaptersKey(oldKey), collapsedChaptersKey(newKey)],
    [buildBookmarksKey(oldKey), buildBookmarksKey(newKey)],
  ];
  for (const [from, to] of exactPairs) {
    const val = localStorage.getItem(from);
    if (val !== null && localStorage.getItem(to) === null) {
      try {
        localStorage.setItem(to, val);
        localStorage.removeItem(from);
      } catch {
        // ignore storage errors
      }
    }
  }
  const prefixPairs: [string, string][] = [
    [`${SCROLL_KEY_PREFIX}${oldKey}:`, `${SCROLL_KEY_PREFIX}${newKey}:`],
    [buildAnnotationsBookPrefix(oldKey), buildAnnotationsBookPrefix(newKey)],
  ];
  for (const [oldPrefix, newPrefix] of prefixPairs) {
    const toMove: { from: string; to: string; val: string }[] = [];
    for (let i = 0; i < localStorage.length; i += 1) {
      const key = localStorage.key(i);
      if (!key || !key.startsWith(oldPrefix)) continue;
      const suffix = key.slice(oldPrefix.length);
      const target = newPrefix + suffix;
      if (localStorage.getItem(target) === null) {
        toMove.push({ from: key, to: target, val: localStorage.getItem(key) ?? '' });
      }
    }
    for (const item of toMove) {
      try {
        localStorage.setItem(item.to, item.val);
        localStorage.removeItem(item.from);
      } catch {
        // ignore storage errors
      }
    }
  }
  const opened = readLastOpenedMap();
  if (opened[oldKey] && !opened[newKey]) {
    opened[newKey] = opened[oldKey];
    delete opened[oldKey];
    try {
      localStorage.setItem(LAST_OPENED_KEY, JSON.stringify(opened));
    } catch {
      // ignore storage errors
    }
  }
  const pinned = readPinnedBooksSet();
  if (pinned.has(oldKey)) {
    pinned.delete(oldKey);
    pinned.add(newKey);
    try {
      localStorage.setItem(PINNED_BOOKS_KEY, JSON.stringify([...pinned]));
    } catch {
      // ignore storage errors
    }
  }
}

/**
 * Reader data used to be keyed by the absolute book folder path; the first
 * open of a book under its stable key copies the legacy entries forward so
 * existing notes, progress and positions are not lost.
 */
export function migrateLegacyBookKeys(ids: {
  rootPath: string;
  bookKey: string;
  lastKey: string;
  completedKey: string;
  collapsedPartsKey: string;
}): void {
  if (!ids.rootPath || !ids.bookKey) return;
  const pairs: [string, string][] = [
    [ids.lastKey, `${LASTFILE_KEY}:${ids.rootPath}`],
    [ids.completedKey, `${COMPLETED_PREFIX}${ids.rootPath}`],
    [ids.collapsedPartsKey, `${COLLAPSED_PARTS_PREFIX}${ids.rootPath}`],
  ];
  for (const [next, legacy] of pairs) {
    if (localStorage.getItem(next) !== null) continue;
    const value = localStorage.getItem(legacy);
    if (value !== null) {
      try {
        localStorage.setItem(next, value);
      } catch {
        // ignore storage errors
      }
    }
  }
  const scrollLegacy = `${SCROLL_KEY_PREFIX}${ids.rootPath}:`;
  const scrollNext = `${SCROLL_KEY_PREFIX}${ids.bookKey}:`;
  for (let i = localStorage.length - 1; i >= 0; i--) {
    const key = localStorage.key(i);
    if (!key || !key.startsWith(scrollLegacy)) continue;
    const file = key.slice(scrollLegacy.length);
    if (localStorage.getItem(scrollNext + file) !== null) continue;
    try {
      localStorage.setItem(scrollNext + file, localStorage.getItem(key) ?? '');
    } catch {
      // ignore storage errors
    }
  }
}
