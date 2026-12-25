// @vitest-environment happy-dom
import { describe, expect, it } from 'vitest';
import { AppViewer } from '../../src/components/viewer/app-viewer';
import { makeLibraryDocPath } from '../../src/domain/libraries';
import type { OpenDocTab } from '../../src/domain/open-tabs';
import type { TabDocBuffer } from '../../src/domain/tab-buffers';

type ViewerTestHost = {
  openTabs: OpenDocTab[];
  doc: { id: string; label: string; file: string; external?: boolean } | null;
  screen: 'start' | 'book';
  dirty: boolean;
  editorValue: string;
  savedContent: string;
  tabBuffers: Map<string, TabDocBuffer>;
  handleLibraryEntryDeleted(libraryId: string, relPath: string): void;
};

function makeViewer(overrides: Partial<ViewerTestHost>): ViewerTestHost {
  const viewer = new AppViewer() as unknown as ViewerTestHost;
  Object.assign(viewer, {
    openTabs: [],
    doc: null,
    screen: 'book',
    dirty: false,
    editorValue: '',
    savedContent: '',
    tabBuffers: new Map<string, TabDocBuffer>(),
    ...overrides,
  });
  return viewer;
}

describe('library file deletion', () => {
  it('closes a background tab and drops its unsaved buffer without changing the active document', () => {
    const deletedPath = makeLibraryDocPath('lib-1', 'notes.txt');
    const activePath = 'chapter_01.md';
    const viewer = makeViewer({
      openTabs: [
        { id: deletedPath, label: 'notes.txt', path: deletedPath, dirty: true },
        { id: activePath, label: 'Chapter 1', path: activePath, kind: 'chapter' },
      ],
      doc: { id: activePath, label: 'Chapter 1', file: activePath },
      tabBuffers: new Map([
        [
          deletedPath,
          {
            file: deletedPath,
            label: 'notes.txt',
            content: 'unsaved edits',
            savedContent: 'original',
            dirty: true,
          },
        ],
      ]),
    });

    viewer.handleLibraryEntryDeleted('lib-1', 'notes.txt');

    expect(viewer.openTabs.map((tab) => tab.id)).toEqual([activePath]);
    expect(viewer.tabBuffers.has(deletedPath)).toBe(false);
    expect(viewer.doc?.file).toBe(activePath);
    expect(viewer.dirty).toBe(false);
  });

  it('clears the viewer when the deleted file is the active last tab', () => {
    const deletedPath = makeLibraryDocPath('lib-1', 'notes.txt');
    const viewer = makeViewer({
      openTabs: [{ id: deletedPath, label: 'notes.txt', path: deletedPath, dirty: true }],
      doc: { id: 'lib:lib-1:notes.txt', label: 'notes.txt', file: deletedPath, external: true },
      dirty: true,
      editorValue: 'unsaved edits',
      savedContent: 'original',
      tabBuffers: new Map([
        [
          deletedPath,
          {
            file: deletedPath,
            label: 'notes.txt',
            content: 'unsaved edits',
            savedContent: 'original',
            dirty: true,
          },
        ],
      ]),
    });

    viewer.handleLibraryEntryDeleted('lib-1', 'notes.txt');

    expect(viewer.openTabs).toEqual([]);
    expect(viewer.doc).toBeNull();
    expect(viewer.tabBuffers.size).toBe(0);
    expect(viewer.dirty).toBe(false);
    expect(viewer.editorValue).toBe('');
    expect(viewer.savedContent).toBe('');
  });
});
