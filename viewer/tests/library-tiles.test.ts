// Start-screen library tiles: metadata presence, distinct categories (dedup +
// display order) and the search/category filter with the three sorts.

import { describe, expect, it } from 'vitest';

import { emptyMeta } from '../src/domain/book-meta';
import {
  filteredAndSortedTiles,
  hasMeta,
  libraryCategories,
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
