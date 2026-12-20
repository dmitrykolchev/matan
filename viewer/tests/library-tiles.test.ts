// Start-screen library tiles: metadata presence, distinct categories (dedup +
// display order) and the search/category filter with the three sorts.

import { describe, expect, it } from 'vitest';

import { emptyMeta } from '../src/domain/book-meta';
import {
  continueReadingTile,
  countBooksWithNotes,
  filteredAndSortedTiles,
  formatRelativeOpened,
  hasBookmarksOrNotes,
  hasMeta,
  libraryCategories,
  libraryStatusCounts,
  tileStatus,
  type BookTile,
} from '../src/domain/library-tiles';

function tile(over: Partial<BookTile> = {}): BookTile {
  return {
    name: 'book',
    root: '/books/book',
    current: false,
    cover: '',
    title: '',
    authors: '',
    chapters: 0,
    doneChapters: 0,
    progressPct: 0,
    lastOpenedAt: 0,
    bookKey: 'key',
    meta: emptyMeta(),
    ...over,
  };
}

describe('hasMeta', () => {
  it('is false for an empty metadata card', () => {
    expect(hasMeta(tile())).toBe(false);
  });

  it('is true when any metadata field is filled', () => {
    expect(hasMeta(tile({ meta: { ...emptyMeta(), authors: ['a'] } }))).toBe(true);
    expect(hasMeta(tile({ meta: { ...emptyMeta(), version: '1.0' } }))).toBe(true);
  });
});

describe('libraryCategories', () => {
  it('deduplicates case-insensitively and keeps the first display form', () => {
    const tiles = [
      tile({ meta: { ...emptyMeta(), categories: ['Математика', 'анализ', '  '] } }),
      tile({ meta: { ...emptyMeta(), categories: ['математика'] } }),
    ];
    expect(libraryCategories(tiles, 'ru')).toEqual(['анализ', 'Математика']);
  });
});

describe('tileStatus and libraryStatusCounts', () => {
  it('classifies unread, in-progress, and done books accurately', () => {
    const unread = tile({ name: 'u', chapters: 5, doneChapters: 0 });
    const startedByFile = tile({ name: 'sf', chapters: 5, doneChapters: 0, lastChapterFile: 'ch1.md' });
    const startedByDone = tile({ name: 'sd', chapters: 5, doneChapters: 2 });
    const done = tile({ name: 'd', chapters: 5, doneChapters: 5, progressPct: 100 });
    expect(tileStatus(unread)).toBe('unread');
    expect(tileStatus(startedByFile)).toBe('in-progress');
    expect(tileStatus(startedByDone)).toBe('in-progress');
    expect(tileStatus(done)).toBe('done');
    expect(libraryStatusCounts([unread, startedByFile, startedByDone, done])).toEqual({
      all: 4,
      'in-progress': 2,
      unread: 1,
      done: 1,
    });
  });
});

describe('continueReadingTile', () => {
  it('returns the most recently opened unfinished book or null when none qualify', () => {
    const doneRecent = tile({ name: 'done', chapters: 3, doneChapters: 3, lastOpenedAt: 500 });
    const wipOlder = tile({ name: 'wip-old', chapters: 3, doneChapters: 1, lastOpenedAt: 100 });
    const wipNewer = tile({ name: 'wip-new', chapters: 3, doneChapters: 1, lastOpenedAt: 300 });
    const neverOpened = tile({ name: 'never', chapters: 3, doneChapters: 0, lastOpenedAt: 0 });
    expect(continueReadingTile([doneRecent, wipOlder, wipNewer, neverOpened])?.name).toBe('wip-new');
    expect(continueReadingTile([doneRecent, neverOpened])).toBeNull();
  });
});

describe('formatRelativeOpened', () => {
  it('formats today, yesterday, and empty timestamps cleanly', () => {
    const now = new Date(2026, 11, 20, 14, 0, 0).getTime();
    const today = new Date(2026, 11, 20, 9, 0, 0).getTime();
    const yesterday = new Date(2026, 11, 19, 22, 0, 0).getTime();
    const labels = { today: 'Today', yesterday: 'Yesterday' };
    expect(formatRelativeOpened(0, 'en', labels, now)).toBe('');
    expect(formatRelativeOpened(today, 'en', labels, now)).toBe('Today');
    expect(formatRelativeOpened(yesterday, 'en', labels, now)).toBe('Yesterday');
  });
});

describe('filteredAndSortedTiles', () => {
  it('filters by title, authors, tags and description', () => {
    const tiles = [
      tile({ name: 'alpha', title: 'Альфа', authors: 'Иванов' }),
      tile({ name: 'beta', title: 'Бета', meta: { ...emptyMeta(), tags: ['курс'] } }),
      tile({ name: 'gamma', meta: { ...emptyMeta(), description: 'учебник по анализу' } }),
    ];
    const names = (filter: string) =>
      filteredAndSortedTiles(tiles, { filter, category: '', sort: 'recent', lang: 'ru' }).map(
        (t) => t.name
      );
    expect(names('иванов')).toEqual(['alpha']);
    expect(names('курс')).toEqual(['beta']);
    expect(names('анализу')).toEqual(['gamma']);
  });

  it('filters by category case-insensitively', () => {
    const tiles = [
      tile({ name: 'a', meta: { ...emptyMeta(), categories: ['Математика'] } }),
      tile({ name: 'b', meta: { ...emptyMeta(), categories: ['Физика'] } }),
    ];
    const res = filteredAndSortedTiles(tiles, {
      filter: '',
      category: 'математика',
      sort: 'recent',
      lang: 'ru',
    });
    expect(res.map((t) => t.name)).toEqual(['a']);
  });

  it('filters by reading status', () => {
    const tiles = [
      tile({ name: 'u', chapters: 4, doneChapters: 0 }),
      tile({ name: 'p', chapters: 4, doneChapters: 1 }),
      tile({ name: 'd', chapters: 4, doneChapters: 4 }),
    ];
    expect(
      filteredAndSortedTiles(tiles, { filter: '', category: '', status: 'in-progress', sort: 'title', lang: 'ru' }).map(
        (t) => t.name
      )
    ).toEqual(['p']);
    expect(
      filteredAndSortedTiles(tiles, { filter: '', category: '', status: 'done', sort: 'title', lang: 'ru' }).map(
        (t) => t.name
      )
    ).toEqual(['d']);
  });

  it('counts and filters books with bookmarks or notes', () => {
    const plain = tile({ name: 'plain' });
    const withBm = tile({ name: 'bm', bookmarkCount: 2, annotationCount: 0 });
    const withNote = tile({ name: 'note', bookmarkCount: 0, annotationCount: 1 });
    expect(hasBookmarksOrNotes(plain)).toBe(false);
    expect(hasBookmarksOrNotes(withBm)).toBe(true);
    expect(hasBookmarksOrNotes(withNote)).toBe(true);
    expect(countBooksWithNotes([plain, withBm, withNote])).toBe(2);
    expect(
      filteredAndSortedTiles([plain, withBm, withNote], {
        filter: '',
        category: '',
        onlyWithNotes: true,
        sort: 'title',
        lang: 'ru',
      }).map((t) => t.name)
    ).toEqual(['bm', 'note']);
  });

  it('keeps pinned books at the top regardless of sort order', () => {
    const tiles = [
      tile({ name: 'alpha', title: 'Alpha', lastOpenedAt: 100, progressPct: 90 }),
      tile({ name: 'zeta', title: 'Zeta', lastOpenedAt: 1, progressPct: 10, pinned: true }),
      tile({ name: 'beta', title: 'Beta', lastOpenedAt: 50, progressPct: 50 }),
    ];
    for (const sort of ['recent', 'title', 'progress'] as const) {
      expect(
        filteredAndSortedTiles(tiles, { filter: '', category: '', sort, lang: 'en' })[0]?.name
      ).toBe('zeta');
    }
  });

  it('sorts by title with the locale collation', () => {
    const tiles = [tile({ name: 'b' }), tile({ name: 'a' })];
    const res = filteredAndSortedTiles(tiles, { filter: '', category: '', sort: 'title', lang: 'ru' });
    expect(res.map((t) => t.name)).toEqual(['a', 'b']);
  });

  it('sorts by progress: percent, then done count', () => {
    const tiles = [
      tile({ name: 'low', progressPct: 10 }),
      tile({ name: 'high', progressPct: 90 }),
      tile({ name: 'same-a', progressPct: 50, doneChapters: 1 }),
      tile({ name: 'same-b', progressPct: 50, doneChapters: 3 }),
    ];
    const res = filteredAndSortedTiles(tiles, {
      filter: '',
      category: '',
      sort: 'progress',
      lang: 'ru',
    });
    expect(res.map((t) => t.name)).toEqual(['high', 'same-b', 'same-a', 'low']);
  });

  it('sorts recent: last opened first, the current book breaks ties, then title', () => {
    const tiles = [
      tile({ name: 'old', lastOpenedAt: 1 }),
      tile({ name: 'new', lastOpenedAt: 9 }),
      tile({ name: 'tie-a', lastOpenedAt: 2, title: 'b' }),
      tile({ name: 'tie-b', lastOpenedAt: 2, title: 'a' }),
    ];
    const res = filteredAndSortedTiles(tiles, { filter: '', category: '', sort: 'recent', lang: 'ru' });
    expect(res.map((t) => t.name)).toEqual(['new', 'tie-b', 'tie-a', 'old']);
  });

  it('does not return the input list itself', () => {
    const tiles = [tile({ name: 'a' }), tile({ name: 'b' })];
    const res = filteredAndSortedTiles(tiles, { filter: '', category: '', sort: 'title', lang: 'ru' });
    expect(res).not.toBe(tiles);
  });
});
