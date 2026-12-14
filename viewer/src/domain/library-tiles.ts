// Start-screen library tiles: a tile is a book of the library with what the
// tile shows — the cover read through the file API (a data: URL), the title and
// the authors of the metadata, the number of chapters, reading progress, and
// whether the app is pointed at it. Pure helpers over the tile list (no shell
// state): the shelf and the shell pass their state in; the vitest file pins the
// filter/sort behaviour.

import type { BookMeta } from './book-meta';
import type { SupportedLang } from '../types';

export type LibrarySort = 'recent' | 'title' | 'progress';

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
  bookKey: string;
  meta: BookMeta;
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
// categories/tags), case-insensitive category filter, then the sort —
// title: collation; progress: percent desc, then done count desc; recent:
// lastOpenedAt desc, current book first, then title
export function filteredAndSortedTiles(
  tiles: BookTile[],
  opts: { filter: string; category: string; sort: LibrarySort; lang: SupportedLang }
): BookTile[] {
  const q = opts.filter.trim().toLowerCase();
  const category = opts.category.trim().toLowerCase();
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

  if (opts.sort === 'title') {
    return byCategory.sort((a, b) =>
      (a.title || a.name).localeCompare(b.title || b.name, opts.lang)
    );
  }
  if (opts.sort === 'progress') {
    return byCategory.sort(
      (a, b) =>
        b.progressPct - a.progressPct ||
        b.doneChapters - a.doneChapters ||
        (a.title || a.name).localeCompare(b.title || b.name, opts.lang)
    );
  }
  return byCategory.sort(
    (a, b) =>
      b.lastOpenedAt - a.lastOpenedAt ||
      (b.current ? 1 : 0) - (a.current ? 1 : 0) ||
      (a.title || a.name).localeCompare(b.title || b.name, opts.lang)
  );
}
