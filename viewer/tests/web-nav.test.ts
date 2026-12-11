import { describe, expect, it } from 'vitest';
import type { NavHistoryEntry } from '../src/domain/nav-history';
import {
  decodeWebNavHash,
  encodeWebNavHash,
  isWebNavSnapshot,
  webNavSnapshotFromEntry,
  webNavStateNavIndex,
} from '../src/domain/web-nav';

const sectionEntry: NavHistoryEntry = {
  kind: 'book',
  file: 'chapter_01.md',
  label: 'Chapter 1',
  anchor: '1-2-limits',
  line: 40,
  source: 'outline',
  targetLabel: '1.2. Limits',
};

describe('webNavSnapshotFromEntry', () => {
  it('keeps the book root for book entries', () => {
    expect(webNavSnapshotFromEntry(sectionEntry, 'E:\\Matan\\examples\\analysis')).toEqual({
      kind: 'book',
      file: 'chapter_01.md',
      root: 'E:\\Matan\\examples\\analysis',
      anchor: '1-2-limits',
      line: 40,
      source: 'outline',
    });
  });

  it('drops the root for external files and omits empty fields', () => {
    const external: NavHistoryEntry = {
      kind: 'external',
      file: 'C:\\notes\\plan.md',
      label: 'plan.md',
      source: 'open',
    };
    expect(webNavSnapshotFromEntry(external, 'E:\\Matan\\examples\\analysis')).toEqual({
      kind: 'external',
      file: 'C:\\notes\\plan.md',
      source: 'open',
    });
  });
});

describe('web nav hash', () => {
  it('round-trips Windows paths, cyrillic anchors and every optional field', () => {
    const snapshot = {
      kind: 'book' as const,
      file: 'E:\\Матан\\my book\\chapter_05.md',
      root: 'E:\\Матан',
      anchor: '5-1-перекрёстные-ссылки',
      line: 12,
      annId: 'ann-1',
      source: 'note' as const,
    };
    expect(decodeWebNavHash(encodeWebNavHash(snapshot))).toEqual(snapshot);
  });

  it('round-trips a minimal snapshot', () => {
    const snapshot = { kind: 'external' as const, file: 'a.md' };
    expect(decodeWebNavHash(encodeWebNavHash(snapshot))).toEqual(snapshot);
  });

  it('returns null for an empty, foreign or incomplete hash', () => {
    expect(decodeWebNavHash('')).toBeNull();
    expect(decodeWebNavHash('#')).toBeNull();
    expect(decodeWebNavHash('#51-cross-reference-links')).toBeNull();
    expect(decodeWebNavHash('#kind=book')).toBeNull();
    expect(decodeWebNavHash('#kind=ghost&file=x.md')).toBeNull();
  });
});

describe('webNavStateNavIndex', () => {
  it('reads a usable stack index from a state object', () => {
    expect(webNavStateNavIndex({ kind: 'book', file: 'a.md', navIndex: 3 })).toBe(3);
    expect(webNavStateNavIndex({ kind: 'book', file: 'a.md', navIndex: 0 })).toBe(0);
  });

  it('rejects foreign states and unusable indices', () => {
    expect(webNavStateNavIndex(null)).toBeNull();
    expect(webNavStateNavIndex({ kind: 'book', file: 'a.md' })).toBeNull();
    expect(webNavStateNavIndex({ kind: 'book', file: 'a.md', navIndex: -1 })).toBeNull();
    expect(webNavStateNavIndex({ kind: 'book', file: 'a.md', navIndex: 1.5 })).toBeNull();
    expect(webNavStateNavIndex({ kind: 'book', file: 'a.md', navIndex: '2' })).toBeNull();
  });
});

describe('isWebNavSnapshot', () => {
  it('accepts snapshots and rejects foreign state objects', () => {
    expect(isWebNavSnapshot({ kind: 'external', file: 'a.md' })).toBe(true);
    expect(isWebNavSnapshot(null)).toBe(false);
    expect(isWebNavSnapshot('text')).toBe(false);
    expect(isWebNavSnapshot({ kind: 'book' })).toBe(false);
    expect(isWebNavSnapshot({ kind: 'external', file: '' })).toBe(false);
    expect(isWebNavSnapshot({ file: 'a.md' })).toBe(false);
  });
});