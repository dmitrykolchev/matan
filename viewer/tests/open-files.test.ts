import { describe, expect, it } from 'vitest';
import {
  buildQuickSaveDirs,
  ensureMarkdownExtension,
  formatParentDir,
  isDraftPath,
  joinSavePath,
  nextDraftEntry,
  pickNextAfterClose,
  sidebarHeaderKind,
  splitSaveTarget,
  suggestMarkdownFileName,
} from '../src/domain/open-files';

describe('formatParentDir', () => {
  it('returns empty string for bare file names and browser local-file keys', () => {
    expect(formatParentDir('lecture_01.md')).toBe('');
    expect(formatParentDir('local-file:notes.md')).toBe('');
    expect(formatParentDir('drop:draft.md')).toBe('');
    expect(formatParentDir('draft:untitled.md')).toBe('');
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

describe('draft and save path helpers', () => {
  it('detects draft paths case-insensitively', () => {
    expect(isDraftPath('draft:untitled.md')).toBe(true);
    expect(isDraftPath('DRAFT:untitled-2.md')).toBe(true);
    expect(isDraftPath('/tmp/notes.md')).toBe(false);
    expect(isDraftPath('local-file:notes.md')).toBe(false);
  });

  it('normalizes markdown extensions and strips invalid filename characters', () => {
    expect(ensureMarkdownExtension('notes')).toBe('notes.md');
    expect(ensureMarkdownExtension('notes.markdown')).toBe('notes.markdown');
    expect(ensureMarkdownExtension('notes.txt')).toBe('notes.txt');
    expect(ensureMarkdownExtension('  bad/name:test? ')).toBe('badnametest.md');
    expect(ensureMarkdownExtension('   ', 'fallback.md')).toBe('fallback.md');
  });

  it('suggests file names from the first heading when available', () => {
    expect(suggestMarkdownFileName('# Lecture 1: Limits\n\nBody text')).toBe('Lecture 1 Limits.md');
    expect(suggestMarkdownFileName('No heading yet', 'draft.md')).toBe('draft.md');
  });

  it('joins and splits Unix and Windows paths cleanly', () => {
    expect(joinSavePath('/Users/alice/notes', 'intro')).toBe('/Users/alice/notes/intro.md');
    expect(joinSavePath('C:\\Users\\alice\\notes\\', 'intro.md')).toBe('C:\\Users\\alice\\notes\\intro.md');
    expect(joinSavePath('', 'intro')).toBe('intro.md');

    expect(splitSaveTarget('/Users/alice/notes/intro.md')).toEqual({
      directory: '/Users/alice/notes',
      fileName: 'intro.md',
    });
    expect(splitSaveTarget('C:\\notes\\intro.md')).toEqual({
      directory: 'C:\\notes',
      fileName: 'intro.md',
    });
    expect(splitSaveTarget('draft:untitled.md', '/Users/alice/books')).toEqual({
      directory: '/Users/alice/books',
      fileName: 'untitled.md',
    });
  });

  it('uses only the relative name of a virtual library document', () => {
    expect(splitSaveTarget('lib:library-1::chapter.md', 'C:\\Books')).toEqual({
      directory: 'C:\\Books',
      fileName: 'chapter.md',
    });
    expect(splitSaveTarget('lib:library-1::chapter/limits.md', '/books')).toEqual({
      directory: '/books',
      fileName: 'limits.md',
    });
  });

  it('generates sequential unique draft entries', () => {
    expect(nextDraftEntry([], 'Без названия')).toEqual({
      path: 'draft:untitled.md',
      name: 'Без названия.md',
    });
    expect(nextDraftEntry(['draft:untitled.md', 'draft:untitled-2.md'], 'Untitled')).toEqual({
      path: 'draft:untitled-3.md',
      name: 'Untitled 3.md',
    });
  });

  it('builds deduplicated quick save folders preserving priority order', () => {
    expect(
      buildQuickSaveDirs({
        lastSaveDir: 'C:\\Books\\Analysis\\',
        bookDir: 'c:\\books\\analysis',
        libraryDir: 'C:\\Books',
        lastLabel: 'Recent',
        bookLabel: 'Current book',
        libraryLabel: 'Library',
      })
    ).toEqual([
      { path: 'C:\\Books\\Analysis', label: 'Recent' },
      { path: 'C:\\Books', label: 'Library' },
    ]);

    expect(
      buildQuickSaveDirs({
        lastSaveDir: '',
        bookDir: '/docs/book/',
        libraryDir: '/docs',
        lastLabel: 'Recent',
        bookLabel: 'Current book',
        libraryLabel: 'Library',
      })
    ).toEqual([
      { path: '/docs/book', label: 'Current book' },
      { path: '/docs', label: 'Library' },
    ]);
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
