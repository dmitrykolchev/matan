import { describe, expect, it } from 'vitest';
import {
  buildCompareCandidates,
  buildDiskCompareRef,
  buildLibraryCompareRef,
  computeCompareStats,
  detectCompareLanguage,
  isLikelyBinaryText,
  MAX_STATS_CHARS,
  swapComparePair,
} from '../src/domain/file-compare';
import type { OpenDocTab } from '../src/domain/open-tabs';
import { makeLibraryDocPath, parseLibraryDocPath } from '../src/domain/libraries';
import type { TabDocBuffer } from '../src/domain/tab-buffers';
import type { Toc } from '../src/domain/toc';

describe('file-compare domain helpers', () => {
  it('detects Monaco languages for book, library, and plain paths', () => {
    expect(detectCompareLanguage('chapter_01.md')).toBe('markdown');
    expect(detectCompareLanguage('lib:demo::src/app.ts')).toBe('typescript');
    expect(detectCompareLanguage('config.yaml')).toBe('yaml');
    expect(detectCompareLanguage('')).toBe('plaintext');
  });

  it('detects likely binary text by NUL density', () => {
    expect(isLikelyBinaryText('hello world\nline 2')).toBe(false);
    expect(isLikelyBinaryText('\0'.repeat(40) + 'header')).toBe(true);
    expect(isLikelyBinaryText('\0'.repeat(5) + 'text')).toBe(false);
  });

  it('computes diff statistics and handles ignoreTrimWhitespace', () => {
    const identical = computeCompareStats('a\r\nb', 'a\nb');
    expect(identical.identical).toBe(true);
    expect(identical.added).toBe(0);
    expect(identical.removed).toBe(0);

    const wsDiff = computeCompareStats('  alpha  \nbeta', 'alpha\nbeta', false);
    expect(wsDiff.identical).toBe(false);
    expect(wsDiff.changed).toBe(true);

    const wsIgnored = computeCompareStats('  alpha  \nbeta', 'alpha\nbeta', true);
    expect(wsIgnored.identical).toBe(true);
    expect(wsIgnored.added).toBe(0);
    expect(wsIgnored.removed).toBe(0);

    const changed = computeCompareStats('one\ntwo\nthree', 'one\ntwo updated\nthree\nfour');
    expect(changed.identical).toBe(false);
    expect(changed.added).toBeGreaterThanOrEqual(2);
    expect(changed.removed).toBeGreaterThanOrEqual(1);
  });

  it('skips LCS stats computation for very large non-identical files', () => {
    const bigA = 'a'.repeat(MAX_STATS_CHARS);
    const bigB = 'b' + 'a'.repeat(MAX_STATS_CHARS);
    const stats = computeCompareStats(bigA, bigB);
    expect(stats.skipped).toBe(true);
    expect(stats.changed).toBe(true);
    expect(stats.identical).toBe(false);
  });

  it('swaps compare pairs cleanly', () => {
    expect(swapComparePair('left', 'right')).toEqual(['right', 'left']);
  });

  it('prioritizes active doc, deduplicates, and carries unsaved tab buffers', () => {
    const tabs: OpenDocTab[] = [
      { id: 'chapter_01.md', label: 'Ch 1', path: 'chapter_01.md', dirty: true },
      { id: 'chapter_02.md', label: 'Ch 2', path: 'chapter_02.md', dirty: true },
      { id: '/abs/notes.md', label: 'notes.md', path: '/abs/notes.md', kind: 'file' },
    ];
    const buffers = new Map<string, TabDocBuffer>([
      [
        'chapter_02.md',
        {
          content: 'unsaved buffer content',
          savedContent: 'disk content',
          dirty: true,
        } as TabDocBuffer,
      ],
    ]);
    const toc: Toc = {
      title: 'Book',
      parts: [
        {
          label: 'Part 1',
          chapters: [
            { id: 'ch-1', label: 'Глава 1', file: 'chapter_01.md', sections: [] },
            { id: 'ch-3', label: 'Глава 3', file: 'chapter_03.md', sections: [] },
          ],
        },
      ],
    };

    const list = buildCompareCandidates({
      activeDoc: {
        file: 'chapter_01.md',
        label: 'Глава 1 (активная)',
        content: 'live editor text',
        dirty: true,
      },
      openTabs: tabs,
      tabBuffers: buffers,
      toc,
      contentsFile: 'contents.md',
    });

    expect(list.map((x) => x.id)).toEqual([
      'chapter_01.md',
      'chapter_02.md',
      '/abs/notes.md',
      'contents.md',
      'chapter_03.md',
    ]);
    expect(list[0].kind).toBe('active');
    expect(list[0].content).toBe('live editor text');
    expect(list[1].dirty).toBe(true);
    expect(list[1].content).toBe('unsaved buffer content');
    expect(list[2].kind).toBe('external');
    expect(list[4].label).toBe('Глава 3');
  });

  it('builds library and disk compare refs with buffer fallback', () => {
    const token = 'lib:my-lib::docs/a.ts';
    const buffers = new Map<string, TabDocBuffer>([
      [
        token,
        {
          content: 'export const x = 2;',
          savedContent: 'export const x = 1;',
          dirty: true,
        } as TabDocBuffer,
      ],
    ]);
    const libRef = buildLibraryCompareRef('my-lib', 'docs/a.ts', 'a.ts', buffers);
    expect(libRef.id).toBe(token);
    expect(libRef.dirty).toBe(true);
    expect(libRef.language).toBe('typescript');
    expect(libRef.content).toBe('export const x = 2;');

    const diskRef = buildDiskCompareRef('/tmp/foo.py', 'foo.py');
    expect(diskRef.kind).toBe('external');
    expect(diskRef.language).toBe('python');
  });

  it('keeps library compare tokens in the encoded docKey format', () => {
    // regression: the tree marks a file selected for compare by comparing the
    // anchor token with makeLibraryDocPath(id, rel); a raw token never matched
    // once ids started being percent-encoded
    const id = 'my:lib';
    const rel = 'docs/a.ts';
    const ref = buildLibraryCompareRef(id, rel, 'a.ts');
    expect(ref.path).toBe(makeLibraryDocPath(id, rel));
    expect(ref.id).toBe(makeLibraryDocPath(id, rel));
    expect(parseLibraryDocPath(ref.path)).toEqual({ libraryId: id, relPath: rel });
    // backslash separators and leading slashes normalize like the tree keys
    expect(buildLibraryCompareRef(id, '\\docs\\a.ts', 'a.ts').path).toBe(ref.path);
  });
});
