// @vitest-environment happy-dom
import { describe, expect, it, vi } from 'vitest';
import { AppViewer } from '../../src/components/viewer/app-viewer';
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
  openTabs: Array<{ id: string; path: string; kind?: string; preview?: boolean }>;
  documentOpener: {
    openBookFile: (...args: unknown[]) => void;
    openMdFile: (path: string) => void;
  };
  jumpToLocation(
    file: string,
    line?: number,
    anchor?: string,
    navMeta?: unknown,
  ): void;
};

describe('library locations', () => {
  it('opens a pinned project tab through the external-file route', () => {
    const viewer = new AppViewer() as unknown as LocationViewer;
    const openMd = vi.fn();
    const openBook = vi.fn();
    const file = 'lib:lib-1::chapter_01.md';
    Object.assign(viewer, {
      doc: { id: 'chapter', label: 'Chapter 1', file: 'chapter_01.md' },
      openTabs: [{ id: file, path: file, kind: 'file', preview: false }],
      documentOpener: { openBookFile: openBook, openMdFile: openMd },
    });

    viewer.jumpToLocation(file, undefined, 'intro', {
      source: 'bookmark',
      targetLabel: 'Chapter 1',
    });

    expect(openMd).toHaveBeenCalledWith(file);
    expect(openBook).not.toHaveBeenCalled();
  });

  it('does not treat an absolute Tauri project path as a book file', () => {
    const viewer = new AppViewer() as unknown as LocationViewer;
    const openMd = vi.fn();
    const openBook = vi.fn();
    const file = 'C:\\project\\any-name.md';
    Object.assign(viewer, {
      doc: { id: 'chapter', label: 'Chapter 1', file: 'chapter_01.md' },
      openTabs: [{ id: file, path: file, kind: 'file', preview: false }],
      documentOpener: { openBookFile: openBook, openMdFile: openMd },
    });

    viewer.jumpToLocation(file);

    expect(openMd).toHaveBeenCalledWith(file);
    expect(openBook).not.toHaveBeenCalled();
  });
});
