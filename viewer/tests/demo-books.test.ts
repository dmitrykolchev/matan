import { describe, expect, it } from 'vitest';
import { zipSync, strToU8 } from 'fflate';
import {
  classifyDemoBook,
  parseDemoArchiveBytes,
  planDemoBookUpdates,
  tileFolderName,
} from '../src/domain/demo-books';
import { emptyMeta } from '../src/domain/book-meta';
import type { BookTile } from '../src/domain/library-tiles';

function makeTile(overrides: Partial<BookTile> = {}): BookTile {
  return {
    name: 'user-guide',
    root: '/books/user-guide',
    current: false,
    cover: '',
    title: 'Руководство пользователя',
    authors: '',
    chapters: 12,
    doneChapters: 0,
    progressPct: 0,
    lastOpenedAt: 0,
    bookKey: 'k1',
    meta: emptyMeta(),
    ...overrides,
  };
}

describe('demo-books update planning', () => {
  it('parses example books from a repository archive zip', () => {
    const zipBytes = zipSync({
      'matan-master/README.md': strToU8('# Repo readme'),
      'matan-master/examples/user-guide/book.yaml': strToU8(
        'title: "Руководство"\nversion: "1.20.1"\nupdated: "2026-12-14"\n'
      ),
      'matan-master/examples/user-guide/toc.yaml': strToU8(
        '- name: "Часть 1"\n  items:\n    - name: "Глава 1"\n      href: chapter_01.md\n'
      ),
      'matan-master/examples/user-guide/chapter_01.md': strToU8('# Глава 1'),
      'matan-master/examples/not-a-book/notes.txt': strToU8('ignored'),
    });

    const bundles = parseDemoArchiveBytes(zipBytes);
    expect(bundles).toHaveLength(1);
    expect(bundles[0].name).toBe('user-guide');
    expect(bundles[0].title).toBe('Руководство');
    expect(bundles[0].meta.version).toBe('1.20.1');
    expect(bundles[0].meta.updated).toBe('2026-12-14');
    expect(bundles[0].chaptersCount).toBe(1);
    expect(bundles[0].files).toHaveLength(3);
  });

  it('extracts normalized folder name from tiles including repo book/ subfolders', () => {
    expect(tileFolderName(makeTile({ name: 'User-Guide', root: '/tmp/user-guide' }))).toBe('user-guide');
    expect(tileFolderName(makeTile({ name: '', root: 'C:\\Books\\analysis\\' }))).toBe('analysis');
    expect(tileFolderName(makeTile({ name: '', root: '/repos/my-course/book' }))).toBe('my-course');
  });

  it('classifies missing, outdated, equal-version newer-date, and current books accurately', () => {
    const remoteMeta = { ...emptyMeta(), title: 'User Guide', version: '1.20.1', updated: '2026-12-14' };
    const bundle = {
      name: 'user-guide',
      title: 'User Guide',
      meta: remoteMeta,
      chaptersCount: 13,
      tocContent: 'toc',
      contentsContent: 'contents',
      filesCount: 20,
    };

    // Missing book -> new
    const newRes = classifyDemoBook(bundle, undefined, '/books/other');
    expect(newRes.status).toBe('new');

    // Older version -> update
    const olderVersionTile = makeTile({
      meta: { ...emptyMeta(), version: '1.18.0', updated: '2026-11-30' },
    });
    const updRes = classifyDemoBook(bundle, olderVersionTile, '/books/user-guide');
    expect(updRes.status).toBe('update');
    expect(updRes.installedVersion).toBe('1.18.0');
    expect(updRes.isCurrentOpen).toBe(true);

    // Same version, newer updated date -> update
    const olderDateTile = makeTile({
      meta: { ...emptyMeta(), version: '1.20.1', updated: '2026-12-10' },
    });
    expect(classifyDemoBook(bundle, olderDateTile, '').status).toBe('update');

    // Same version and date -> current
    const sameTile = makeTile({
      meta: { ...emptyMeta(), version: '1.20.1', updated: '2026-12-14' },
    });
    expect(classifyDemoBook(bundle, sameTile, '').status).toBe('current');

    // Local newer custom version -> current (do not downgrade)
    const newerLocalTile = makeTile({
      meta: { ...emptyMeta(), version: '2.0.0', updated: '2027-01-01' },
    });
    expect(classifyDemoBook(bundle, newerLocalTile, '').status).toBe('current');
  });

  it('orders update candidates first, then new, then current and supports fallback comparison', async () => {
    const zipBytes = zipSync({
      'repo-main/examples/alpha/contents.md': strToU8('# Alpha updated\n- [Ch1](ch1.md)'),
      'repo-main/examples/beta/book.yaml': strToU8('title: "Beta"\nversion: "1.0"\n'),
      'repo-main/examples/beta/contents.md': strToU8('# Beta'),
      'repo-main/examples/gamma/book.yaml': strToU8('title: "Gamma"\nversion: "1.0"\n'),
      'repo-main/examples/gamma/contents.md': strToU8('# Gamma'),
    });
    const bundles = parseDemoArchiveBytes(zipBytes);
    const localTiles: BookTile[] = [
      makeTile({
        name: 'alpha',
        root: '/books/alpha',
        title: 'Alpha',
        meta: emptyMeta(),
      }),
      makeTile({
        name: 'gamma',
        root: '/books/gamma',
        title: 'Gamma',
        meta: { ...emptyMeta(), version: '1.0' },
      }),
    ];

    const candidates = await planDemoBookUpdates(bundles, localTiles, '/books/gamma', async (root, file) => {
      if (root === '/books/alpha' && file === 'contents.md') {
        return { ok: true, content: '# Alpha old\n- [Ch1](ch1.md)' };
      }
      return { ok: false };
    });

    expect(candidates.map((c) => [c.name, c.status])).toEqual([
      ['alpha', 'update'],
      ['beta', 'new'],
      ['gamma', 'current'],
    ]);
  });
});
