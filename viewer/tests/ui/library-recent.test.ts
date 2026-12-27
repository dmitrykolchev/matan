// @vitest-environment happy-dom
import { describe, expect, it, vi } from 'vitest';
import { AppViewer } from '../../src/components/viewer/app-viewer';
import { makeLibraryDocPath } from '../../src/domain/libraries';
import { NavHistoryStack } from '../../src/domain/nav-history';
import type { NavHistoryEntry } from '../../src/domain/nav-history';
import type { TabDocBuffer } from '../../src/domain/tab-buffers';
import type { EmptyWorkspaceRecentItem } from '../../src/components/viewer/viewer-empty-workspace/viewer-empty-workspace';

type LibraryRecentViewer = {
  doOpenLibraryFile(libraryId: string, relPath: string, name: string, size: number): Promise<void>;
  buildEmptyWorkspaceRecentItems(): EmptyWorkspaceRecentItem[];
  navHistory: NavHistoryStack;
};

describe('library documents in recent workspace items', () => {
  it('records an opened library document in navigation history', async () => {
    const viewer = new AppViewer() as unknown as LibraryRecentViewer;

    await viewer.doOpenLibraryFile('lib-1', 'docs/picture.png', 'picture.png', 0);

    const entry = viewer.navHistory.getEntries().at(-1);
    expect(entry).toMatchObject({
      kind: 'external',
      file: 'lib:lib-1::docs/picture.png',
      label: 'picture.png',
      targetLabel: 'picture.png',
      source: 'open',
    });
    expect(viewer.buildEmptyWorkspaceRecentItems()[0]).toMatchObject({
      kind: 'library',
      path: 'lib:lib-1::docs/picture.png',
      label: 'picture.png',
    });
  });
});

type HistoryViewer = {
  navHistory: NavHistoryStack;
  doc: { id: string; label: string; file: string; external?: boolean } | null;
  restoreHistoryIndex(index: number): Promise<void>;
};

function makeHistoryViewer(
  entry: NavHistoryEntry,
  buffer?: TabDocBuffer,
  toc?: unknown,
) {
  const viewer = new AppViewer() as unknown as HistoryViewer;
  Object.defineProperty(viewer, 'updateComplete', {
    value: Promise.resolve(),
    configurable: true,
  });
  const preview = vi.fn(async () => {});
  const openFiles = vi.fn(async () => []);
  const readExternal = vi.fn(async () => ({ ok: false }));
  const openLibrary = vi.fn(async () => {});

  Object.assign(viewer, {
    doc: null,
    dirty: false,
    tabBuffers: new Map<string, TabDocBuffer>(buffer ? [[entry.file, buffer]] : []),
    browserLocalFiles: new Map(),
    documentOpener: { readExternalContent: readExternal },
    doOpenLibraryFile: openLibrary,
    captureDepartureScroll: vi.fn(),
    saveScrollPos: vi.fn(),
    syncNavHistoryState: vi.fn(),
    applyHistoryScroll: vi.fn(async () => {}),
    fileContentAndPreview: preview,
    syncOpenFilesList: openFiles,
    loadDocAnnotations: vi.fn(),
    scrollMemory: {
      beginProgrammaticScroll: vi.fn(),
      endProgrammaticScroll: vi.fn(),
    },
    navCoordinator: { cancelPendingSpy: vi.fn() },
    markdownEl: vi.fn(() => null),
    lastKey: () => 'last',
    toc,
  });
  viewer.navHistory.push(entry);

  return { viewer, preview, openFiles, readExternal, openLibrary };
}

describe('history restoration of open documents', () => {
  it('restores a dirty chapter buffer instead of reading the disk copy', async () => {
    const file = 'chapter_01.md';
    const entry: NavHistoryEntry = { kind: 'book', file, label: 'Chapter 1' };
    const buffer: TabDocBuffer = {
      file,
      label: 'Chapter 1',
      content: 'unsaved chapter edits',
      savedContent: 'disk chapter',
      dirty: true,
    };
    const { viewer, preview } = makeHistoryViewer(entry, buffer, {
      title: 'Book',
      parts: [
        {
          label: 'Part',
          chapters: [{ id: 'chapter', label: 'Chapter 1', file, sections: [] }],
        },
      ],
    });

    await viewer.restoreHistoryIndex(0);

    expect(preview).toHaveBeenCalledWith('unsaved chapter edits', false, 'disk chapter');
    expect(viewer.doc?.file).toBe(file);
  });

  it('restores a dirty external-file buffer without reading the path as disk input', async () => {
    const file = 'C:\\notes.md';
    const entry: NavHistoryEntry = { kind: 'external', file, label: 'notes.md' };
    const buffer: TabDocBuffer = {
      file,
      label: 'notes.md',
      content: 'unsaved external edits',
      savedContent: 'disk external',
      dirty: true,
      external: true,
    };
    const { viewer, preview, readExternal } = makeHistoryViewer(entry, buffer);

    await viewer.restoreHistoryIndex(0);

    expect(readExternal).not.toHaveBeenCalled();
    expect(preview).toHaveBeenCalledWith('unsaved external edits', false, 'disk external');
    expect(viewer.doc?.file).toBe(file);
  });

  it('opens a virtual library path through the library route and not the opened-files list', async () => {
    const entry: NavHistoryEntry = {
      kind: 'external',
      file: 'lib:lib-1::docs/notes.md',
      label: 'notes.md',
    };
    const { viewer, readExternal, openFiles, openLibrary } = makeHistoryViewer(entry);

    await viewer.restoreHistoryIndex(0);

    expect(openLibrary).toHaveBeenCalledWith('lib-1', 'docs/notes.md', 'notes.md', 0);
    expect(readExternal).not.toHaveBeenCalled();
    expect(openFiles).not.toHaveBeenCalled();
  });
});

type LocationViewer = {
  doc: { file: string; external?: boolean } | null;
  openFiles: Array<{ path: string }>;
  browserLocalFiles: Map<string, unknown>;
  openTabs: Array<{ id: string; path: string; kind?: string; preview?: boolean }>;
  toc: { parts: Array<{ chapters: Array<{ file: string }> }> } | null;
  documentOpener: {
    openBookFile: (...args: unknown[]) => void;
    openDoc: (...args: unknown[]) => void;
    openContents: (...args: unknown[]) => void;
    openMdFile: (path: string) => void;
  };
  doJumpInCurrentFile: (...args: unknown[]) => void;
  jumpToLocation(
    file: string,
    line?: number,
    anchor?: string,
    navMeta?: unknown,
  ): void;
};

function makeLocationViewer(file: string, tabKind: string) {
  const viewer = new AppViewer() as unknown as LocationViewer;
  const openMd = vi.fn();
  const openBook = vi.fn();
  const openDoc = vi.fn();
  const jump = vi.fn();
  Object.assign(viewer, {
    doc: { file: 'chapter_01.md', external: false },
    openFiles: [],
    browserLocalFiles: new Map(),
    openTabs: [{ id: file, path: file, kind: tabKind, preview: false }],
    toc: null,
    documentOpener: {
      openBookFile: openBook,
      openDoc,
      openContents: vi.fn(),
      openMdFile: openMd,
    },
    doJumpInCurrentFile: jump,
  });
  return { viewer, openMd, openBook, openDoc, jump };
}

describe('library locations', () => {
  it('opens a project path by its path, regardless of the tab kind', () => {
    const file = 'lib:lib-1::chapter_01.md';
    const { viewer, openMd, openBook } = makeLocationViewer(file, 'chapter');

    viewer.jumpToLocation(file, undefined, 'intro', {
      source: 'bookmark',
      targetLabel: 'Chapter 1',
    });

    expect(openMd).toHaveBeenCalledWith(file);
    expect(openBook).not.toHaveBeenCalled();
  });

  it('opens a colon-terminated library id from a tab after a book chapter', () => {
    const libraryId = 'lib-mxxpi2dg-IN1E:';
    const file = `lib:${encodeURIComponent(libraryId)}::chapter_02.md`;
    const viewer = new AppViewer() as unknown as {
      doc: { file: string; external?: boolean } | null;
      openTabs: Array<{ id: string; path: string; kind?: string }>;
      markdownEl: () => null;
      openLibraryFile: (libraryId: string, relPath: string, name: string, size: number) => void;
      handleTabSelect: (id: string) => void;
    };
    const openLibrary = vi.fn();
    Object.assign(viewer, {
      doc: { file: 'chapter_01.md', external: false },
      openTabs: [{ id: file, path: file, label: 'chapter_02.md', kind: 'file' }],
      markdownEl: () => null,
      openLibraryFile: openLibrary,
      handleTabSelect: AppViewer.prototype['handleTabSelect'],
    });

    viewer.handleTabSelect(file);

    expect(openLibrary).toHaveBeenCalledWith(libraryId, 'chapter_02.md', 'chapter_02.md', 0);
  });

  it('does not treat an absolute Tauri path as a book file', () => {
    const file = 'C:\\project\\any-name.md';
    const { viewer, openMd, openBook } = makeLocationViewer(file, 'chapter');

    viewer.jumpToLocation(file);

    expect(openMd).toHaveBeenCalledWith(file);
    expect(openBook).not.toHaveBeenCalled();
  });

  it('opens a book chapter by its relative path, regardless of the tab kind', () => {
    const file = 'chapter_01.md';
    const { viewer, openMd, openBook, openDoc } = makeLocationViewer(file, 'file');
    const chapter = { id: 'chapter', label: 'Chapter 1', file };
    viewer.toc = { parts: [{ chapters: [chapter] }] };
    viewer.doc = { file: 'other.md', external: true };

    viewer.jumpToLocation(file);

    expect(openDoc).toHaveBeenCalledOnce();
    expect(openDoc.mock.calls[0][0]).toBe(chapter);
    expect(openMd).not.toHaveBeenCalled();
    expect(openBook).not.toHaveBeenCalled();
  });

  it('jumps within the current external document instead of reopening it', () => {
    const file = 'C:\\project\\any-name.md';
    const { viewer, openMd, jump } = makeLocationViewer(file, 'file');
    viewer.doc = { file, external: true };

    viewer.jumpToLocation(file, 12, 'intro');

    expect(jump).toHaveBeenCalledWith(12, 'intro', undefined);
    expect(openMd).not.toHaveBeenCalled();
  });
});

describe('topbar document location label', () => {
  it('shows the library name and relative path for a library document', () => {
    const viewer = new AppViewer() as unknown as {
      doc: { file: string } | null;
      libraries: Array<{ id: string; name: string }>;
      docLocationLabel: () => string;
    };
    Object.assign(viewer, {
      doc: { file: makeLibraryDocPath('lib-mxxpi2dg-IN1E:', 'docs/chapter_02.md') },
      libraries: [{ id: 'lib-mxxpi2dg-IN1E:', name: 'analysis' }],
      docLocationLabel: AppViewer.prototype['docLocationLabel'],
    });

    expect(viewer.docLocationLabel()).toBe('analysis/docs/chapter_02.md');
  });

  it('keeps an absolute external path unchanged', () => {
    const viewer = new AppViewer() as unknown as {
      doc: { file: string } | null;
      libraries: Array<{ id: string; name: string }>;
      docLocationLabel: () => string;
    };
    Object.assign(viewer, {
      doc: { file: 'C:\\notes\\chapter_02.md' },
      libraries: [],
      docLocationLabel: AppViewer.prototype['docLocationLabel'],
    });

    expect(viewer.docLocationLabel()).toBe('C:\\notes\\chapter_02.md');
  });
});
