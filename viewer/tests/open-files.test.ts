import { describe, expect, it } from 'vitest';
import { formatParentDir, pickNextAfterClose, sidebarHeaderKind } from '../src/domain/open-files';

describe('formatParentDir', () => {
  it('returns empty string for bare file names and browser local-file keys', () => {
    expect(formatParentDir('lecture_01.md')).toBe('');
    expect(formatParentDir('local-file:notes.md')).toBe('');
    expect(formatParentDir('drop:draft.md')).toBe('');
  });

  it('keeps short Unix paths readable', () => {
    expect(formatParentDir('/Users/notes.md')).toBe('/Users');
    expect(formatParentDir('/docs/math/chapter.md')).toBe('/docs/math');
  });

  it('abbreviates deep Unix and Windows paths to trailing segments', () => {
    expect(formatParentDir('/Users/alice/Documents/Matan/lecture_01.md')).toBe('…/Documents/Matan');
    expect(formatParentDir('C:\\Users\\alice\\Documents\\notes\\draft.md')).toBe('…/Documents/notes');
  });

  it('handles short Windows paths', () => {
    expect(formatParentDir('D:\\notes\\readme.md')).toBe('D:/notes');
  });
});

describe('sidebarHeaderKind', () => {
  it('returns open-files for external standalone files and book-contents for books', () => {
    expect(sidebarHeaderKind(true)).toBe('open-files');
    expect(sidebarHeaderKind(false)).toBe('book-contents');
  });
});

describe('pickNextAfterClose', () => {
  it('keeps current document when removing an inactive file', () => {
    expect(
      pickNextAfterClose({
        removedPath: '/tmp/a.md',
        activeFile: '/tmp/b.md',
        remaining: [{ path: '/tmp/b.md', name: 'b.md', missing: false }],
        hasActiveBook: false,
      })
    ).toEqual({ kind: 'keep' });
  });

  it('opens the next readable file when removing the active file', () => {
    expect(
      pickNextAfterClose({
        removedPath: '/tmp/a.md',
        activeFile: '/tmp/a.md',
        remaining: [
          { path: '/tmp/gone.md', name: 'gone.md', missing: true },
          { path: '/tmp/b.md', name: 'b.md', missing: false },
        ],
        hasActiveBook: true,
      })
    ).toEqual({ kind: 'open-file', path: '/tmp/b.md' });
  });

  it('returns to the active book when no readable files remain', () => {
    expect(
      pickNextAfterClose({
        removedPath: '/tmp/a.md',
        activeFile: '/tmp/a.md',
        remaining: [],
        hasActiveBook: true,
      })
    ).toEqual({ kind: 'return-to-book' });
  });

  it('returns to the start screen when no files or active book remain', () => {
    expect(
      pickNextAfterClose({
        removedPath: '/tmp/a.md',
        activeFile: '/tmp/a.md',
        remaining: [{ path: '/tmp/gone.md', name: 'gone.md', missing: true }],
        hasActiveBook: false,
      })
    ).toEqual({ kind: 'start-screen' });
  });
});
