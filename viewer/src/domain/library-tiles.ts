// Start-screen library tiles: a tile is a book of the library with what the
// tile shows — the cover read through the file API (a data: URL), the title and
// the authors of the metadata, the number of chapters, reading progress, and
// whether the app is pointed at it. Pure helpers over the tile list (no shell
// state): the shelf and the shell pass their state in; the vitest file pins the
// filter/sort behaviour.

import type { BookMeta } from './book-meta';
import type { SupportedLang } from '../types';

export type LibrarySort = 'recent' | 'title' | 'progress';
export type LibraryStatus = 'all' | 'in-progress' | 'unread' | 'done';
export type LibraryView = 'grid' | 'list';

export interface BookTile {
  name: string;
  root: string;
  current: boolean;
  cover: string;
  title: string;
  authors: string;
  chapters: number;
  doneChapters: number;
  progressPct: number;
  lastOpenedAt: number;
  lastChapterFile?: string;
  lastChapterLabel?: string;
  bookmarkCount?: number;
  annotationCount?: number;
  pinned?: boolean;
  bookKey: string;
  meta: BookMeta;
}

export function hasBookmarksOrNotes(tile: BookTile): boolean {
  return (tile.bookmarkCount ?? 0) + (tile.annotationCount ?? 0) > 0;
}

export function countBooksWithNotes(tiles: BookTile[]): number {
  let count = 0;
  for (const tile of tiles) {
    if (hasBookmarksOrNotes(tile)) count += 1;
  }
  return count;
}

export function tileStatus(tile: BookTile): Exclude<LibraryStatus, 'all'> {
  if (tile.chapters > 0 && tile.doneChapters >= tile.chapters) return 'done';
  if (tile.doneChapters > 0 || Boolean(tile.lastChapterFile)) return 'in-progress';
  return 'unread';
}

export function libraryStatusCounts(tiles: BookTile[]): Record<LibraryStatus, number> {
  const counts: Record<LibraryStatus, number> = {
    all: tiles.length,
    'in-progress': 0,
    unread: 0,
    done: 0,
  };
  for (const tile of tiles) {
    counts[tileStatus(tile)] += 1;
  }
  return counts;
}

// picks the most recently opened unfinished book for the Continue Reading banner
export function continueReadingTile(tiles: BookTile[]): BookTile | null {
  let best: BookTile | null = null;
  for (const tile of tiles) {
    if (tile.lastOpenedAt <= 0) continue;
    if (tileStatus(tile) === 'done') continue;
    if (!best || tile.lastOpenedAt > best.lastOpenedAt) {
      best = tile;
    }
  }
  return best;
}

export function formatRelativeOpened(
  timestamp: number,
  lang: SupportedLang,
  labels: { today: string; yesterday: string },
  now = Date.now()
): string {
  if (!timestamp || timestamp <= 0 || !Number.isFinite(timestamp)) return '';
  const openedDate = new Date(timestamp);
  const nowDate = new Date(now);
  const openedDay = Date.UTC(openedDate.getFullYear(), openedDate.getMonth(), openedDate.getDate());
  const nowDay = Date.UTC(nowDate.getFullYear(), nowDate.getMonth(), nowDate.getDate());
  const diffDays = Math.max(0, Math.round((nowDay - openedDay) / 86_400_000));
  if (diffDays === 0) return labels.today;
  if (diffDays === 1) return labels.yesterday;
  if (diffDays < 30 && typeof Intl !== 'undefined' && typeof Intl.RelativeTimeFormat === 'function') {
    return new Intl.RelativeTimeFormat(lang, { numeric: 'auto' }).format(-diffDays, 'day');
  }
  const sameYear = openedDate.getFullYear() === nowDate.getFullYear();
  return new Intl.DateTimeFormat(lang, {
    day: 'numeric',
    month: 'short',
    year: sameYear ? undefined : 'numeric',
  }).format(openedDate);
}

// a tile has metadata worth showing when any field is filled
export function hasMeta(tile: BookTile): boolean {
  const m = tile.meta;
  return Boolean(
    m.title ||
      m.subtitle ||
      m.authors.length ||
      m.edition ||
      m.description ||
      m.categories.length ||
      m.tags.length ||
      m.language ||
      m.license ||
      m.version ||
      m.updated
  );
}

// the distinct categories of the library, in display form, sorted; the tiles
// filter by them case-insensitively, so «Математика» and «математика» are one
export function libraryCategories(tiles: BookTile[], lang: SupportedLang): string[] {
  const seen = new Map<string, string>();
  for (const tile of tiles) {
    for (const category of tile.meta.categories) {
      const trimmed = category.trim();
      const key = trimmed.toLowerCase();
      if (key && !seen.has(key)) seen.set(key, trimmed);
    }
  }
  return [...seen.values()].sort((a, b) => a.localeCompare(b, lang));
}

// the visible tiles: search filter (title/name/authors/subtitle/description/
// categories/tags), case-insensitive category filter, reading status filter,
// then the sort — title: collation; progress: percent desc, then done count desc;
// recent: lastOpenedAt desc, current book first, then title
export function filteredAndSortedTiles(
  tiles: BookTile[],
  opts: {
    filter: string;
    category: string;
    status?: LibraryStatus;
    onlyWithNotes?: boolean;
    sort: LibrarySort;
    lang: SupportedLang;
  }
): BookTile[] {
  const q = opts.filter.trim().toLowerCase();
  const category = opts.category.trim().toLowerCase();
  const status = opts.status ?? 'all';
  const filtered = q
    ? tiles.filter(
        (tile) =>
          (tile.title || tile.name).toLowerCase().includes(q) ||
          tile.name.toLowerCase().includes(q) ||
          tile.authors.toLowerCase().includes(q) ||
          tile.meta.subtitle.toLowerCase().includes(q) ||
          tile.meta.description.toLowerCase().includes(q) ||
          tile.meta.categories.join(',').toLowerCase().includes(q) ||
          tile.meta.tags.join(',').toLowerCase().includes(q)
      )
    : [...tiles];
  const byCategory = category
    ? filtered.filter((tile) =>
        tile.meta.categories.some((c) => c.trim().toLowerCase() === category)
      )
    : filtered;
  const byStatus =
    status === 'all' ? byCategory : byCategory.filter((tile) => tileStatus(tile) === status);
  const byNotes = opts.onlyWithNotes ? byStatus.filter(hasBookmarksOrNotes) : byStatus;

  const pinDelta = (a: BookTile, b: BookTile) => (b.pinned ? 1 : 0) - (a.pinned ? 1 : 0);

  if (opts.sort === 'title') {
    return byNotes.sort(
      (a, b) => pinDelta(a, b) || (a.title || a.name).localeCompare(b.title || b.name, opts.lang)
    );
  }
  if (opts.sort === 'progress') {
    return byNotes.sort(
      (a, b) =>
        pinDelta(a, b) ||
        b.progressPct - a.progressPct ||
        b.doneChapters - a.doneChapters ||
        (a.title || a.name).localeCompare(b.title || b.name, opts.lang)
    );
  }
  return byNotes.sort(
    (a, b) =>
      pinDelta(a, b) ||
      b.lastOpenedAt - a.lastOpenedAt ||
      (b.current ? 1 : 0) - (a.current ? 1 : 0) ||
      (a.title || a.name).localeCompare(b.title || b.name, opts.lang)
  );
}
