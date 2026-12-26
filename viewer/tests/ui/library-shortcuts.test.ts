// @vitest-environment happy-dom
import { describe, expect, it, vi } from 'vitest';
import { AppViewer } from '../../src/components/viewer/app-viewer';
import type { LibraryTreeNode } from '../../src/domain/libraries';

type LibraryShortcutViewer = {
  sidebarTab: 'book' | 'libraries' | 'files' | 'problems';
  webLibrary: boolean;
  activeLibraryId: string;
  librarySelectedPath: string | null;
  libraryNodes: LibraryTreeNode[];
  librarySearch: { matches: LibraryTreeNode[] } | null;
  librarySelectedMeta: { kind: 'dir' | 'file' } | null;
  libraryDialogOpen: boolean;
  libraryNewFileDialog: { libraryId: string; dir: string; kind: 'file' | 'folder' } | null;
  libraryController: {
    openNewDialog(libraryId: string, dir: string, kind: 'file' | 'folder'): void;
  };
  documentOpener: { createNewFile(): void };
  handleKey(e: KeyboardEvent): void;
};

function makeViewer() {
  const viewer = new AppViewer() as unknown as LibraryShortcutViewer;
  const openNewDialog = vi.fn();
  const createNewFile = vi.fn();
  Object.assign(viewer, {
    sidebarTab: 'libraries',
    webLibrary: false,
    activeLibraryId: 'lib-1',
    librarySelectedPath: null,
    libraryNodes: [],
    librarySearch: null,
    librarySelectedMeta: null,
    libraryDialogOpen: false,
    libraryNewFileDialog: null,
    libraryController: { openNewDialog },
    documentOpener: { createNewFile },
  });
  return { viewer, openNewDialog, createNewFile };
}

function pressN(viewer: LibraryShortcutViewer, shiftKey = false) {
  viewer.handleKey(new KeyboardEvent('keydown', {
    key: 'n',
    code: 'KeyN',
    ctrlKey: true,
    shiftKey,
    bubbles: true,
    cancelable: true,
  }));
}

describe('library keyboard shortcuts', () => {
  it('opens inline file and folder creation in the library tree without a modal or draft', () => {
    const { viewer, openNewDialog, createNewFile } = makeViewer();

    pressN(viewer);
    pressN(viewer, true);

    expect(openNewDialog).toHaveBeenNthCalledWith(1, 'lib-1', '', 'file');
    expect(openNewDialog).toHaveBeenNthCalledWith(2, 'lib-1', '', 'folder');
    expect(createNewFile).not.toHaveBeenCalled();
  });

  it('does not fall back to a draft in web library mode and keeps Ctrl+N outside libraries', () => {
    const { viewer, openNewDialog, createNewFile } = makeViewer();
    viewer.webLibrary = true;
    pressN(viewer);
    expect(openNewDialog).not.toHaveBeenCalled();
    expect(createNewFile).not.toHaveBeenCalled();

    viewer.webLibrary = false;
    viewer.sidebarTab = 'book';
    pressN(viewer);
    expect(createNewFile).toHaveBeenCalledTimes(1);
    expect(openNewDialog).not.toHaveBeenCalled();
  });

  it('uses the selected folder or the parent of a selected file', () => {
    const { viewer, openNewDialog } = makeViewer();
    viewer.libraryNodes = [
      { path: 'docs', name: 'docs', kind: 'dir', size: 0, mtimeMs: 0, ext: '' },
      { path: 'docs/notes.txt', name: 'notes.txt', kind: 'file', size: 0, mtimeMs: 0, ext: '.txt' },
    ];

    viewer.librarySelectedPath = 'docs/notes.txt';
    pressN(viewer);
    viewer.librarySelectedPath = 'docs';
    pressN(viewer, true);

    expect(openNewDialog).toHaveBeenNthCalledWith(1, 'lib-1', 'docs', 'file');
    expect(openNewDialog).toHaveBeenNthCalledWith(2, 'lib-1', 'docs', 'folder');
  });

  it('uses the parent of a file selected from search results', () => {
    const { viewer, openNewDialog } = makeViewer();
    viewer.librarySearch = {
      matches: [
        { path: 'docs/notes.txt', name: 'notes.txt', kind: 'file', size: 0, mtimeMs: 0, ext: '.txt' },
      ],
    };
    viewer.librarySelectedPath = 'docs/notes.txt';

    pressN(viewer);

    expect(openNewDialog).toHaveBeenCalledWith('lib-1', 'docs', 'file');
  });
});
