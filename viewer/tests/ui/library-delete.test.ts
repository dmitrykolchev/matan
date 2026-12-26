// @vitest-environment happy-dom
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { AppViewer } from '../../src/components/viewer/app-viewer';
import type { UnsavedAction } from '../../src/components/viewer/viewer-unsaved-modal';
import type { RemoveFileRequestState } from '../../src/components/viewer/controllers/library-controller';
import { writeLibraryFile } from '../../src/domain/api';
import { makeLibraryDocPath } from '../../src/domain/libraries';
import type { OpenDocTab } from '../../src/domain/open-tabs';
import type { TabDocBuffer } from '../../src/domain/tab-buffers';

vi.mock('../../src/domain/api', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../../src/domain/api')>();
  return { ...actual, writeLibraryFile: vi.fn() };
});

type ViewerTestHost = {
  openTabs: OpenDocTab[];
  doc: { id: string; label: string; file: string; external?: boolean } | null;
  screen: 'start' | 'book';
  dirty: boolean;
  editorValue: string;
  savedContent: string;
  tabBuffers: Map<string, TabDocBuffer>;
  removeFileRequest: RemoveFileRequestState | null;
  removeFileUnsavedRequest: RemoveFileRequestState | null;
  confirmOpen: boolean;
  save: () => Promise<boolean>;
  requestRemoveFile(libraryId: string, path: string, name: string, permanent?: boolean): void;
  handleUnsavedConfirm(action: UnsavedAction): void;
  handleRemoveFileUnsavedConfirm(action: UnsavedAction): Promise<void>;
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
    removeFileRequest: null,
    removeFileUnsavedRequest: null,
    confirmOpen: false,
    ...overrides,
  });
  return viewer;
}

beforeEach(() => {
  vi.mocked(writeLibraryFile).mockReset();
});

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

  it('saves an active dirty file before opening the deletion confirmation', async () => {
    const deletedPath = makeLibraryDocPath('lib-1', 'notes.txt');
    const req: RemoveFileRequestState = {
      libraryId: 'lib-1',
      path: 'notes.txt',
      name: 'notes.txt',
      permanent: false,
    };
    const viewer = makeViewer({
      openTabs: [{ id: deletedPath, label: 'notes.txt', path: deletedPath, dirty: true }],
      doc: { id: deletedPath, label: 'notes.txt', file: deletedPath, external: true },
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
            external: true,
          },
        ],
      ]),
    });
    const save = vi.fn(async () => {
      viewer.dirty = false;
      viewer.tabBuffers.delete(deletedPath);
      return true;
    });
    viewer.save = save;

    viewer.requestRemoveFile('lib-1', 'notes.txt', 'notes.txt');

    expect(viewer.confirmOpen).toBe(true);
    expect(viewer.removeFileUnsavedRequest).toEqual(req);
    expect(viewer.removeFileRequest).toBeNull();

    await viewer.handleRemoveFileUnsavedConfirm('save');

    expect(save).toHaveBeenCalledTimes(1);
    expect(viewer.confirmOpen).toBe(false);
    expect(viewer.removeFileUnsavedRequest).toBeNull();
    expect(viewer.removeFileRequest).toEqual(req);
  });

  it('saves a dirty background tab without switching the active document', async () => {
    const deletedPath = makeLibraryDocPath('lib-1', 'notes.txt');
    const activePath = 'chapter_01.md';
    const req: RemoveFileRequestState = {
      libraryId: 'lib-1',
      path: 'notes.txt',
      name: 'notes.txt',
      permanent: false,
    };
    const viewer = makeViewer({
      openTabs: [
        { id: deletedPath, label: 'notes.txt', path: deletedPath, dirty: true },
        { id: activePath, label: 'Chapter 1', path: activePath, kind: 'chapter' },
      ],
      doc: { id: activePath, label: 'Chapter 1', file: activePath },
      dirty: false,
      tabBuffers: new Map([
        [
          deletedPath,
          {
            file: deletedPath,
            label: 'notes.txt',
            content: 'unsaved edits',
            savedContent: 'original',
            dirty: true,
            external: true,
          },
        ],
      ]),
    });
    vi.mocked(writeLibraryFile).mockResolvedValue({ ok: true });

    viewer.requestRemoveFile('lib-1', 'notes.txt', 'notes.txt');
    await viewer.handleRemoveFileUnsavedConfirm('save');

    expect(writeLibraryFile).toHaveBeenCalledWith('lib-1', 'notes.txt', 'unsaved edits');
    expect(viewer.tabBuffers.has(deletedPath)).toBe(false);
    expect(viewer.openTabs.find((tab) => tab.id === deletedPath)?.dirty).toBe(false);
    expect(viewer.doc?.file).toBe(activePath);
    expect(viewer.removeFileRequest).toEqual(req);
    expect(viewer.confirmOpen).toBe(false);
  });

  it('keeps the dirty buffer and deletion pending when saving fails', async () => {
    const deletedPath = makeLibraryDocPath('lib-1', 'notes.txt');
    const activePath = 'chapter_01.md';
    const viewer = makeViewer({
      openTabs: [{ id: deletedPath, label: 'notes.txt', path: deletedPath, dirty: true }],
      doc: { id: activePath, label: 'Chapter 1', file: activePath },
      dirty: false,
      tabBuffers: new Map([
        [
          deletedPath,
          {
            file: deletedPath,
            label: 'notes.txt',
            content: 'unsaved edits',
            savedContent: 'original',
            dirty: true,
            external: true,
          },
        ],
      ]),
    });
    vi.mocked(writeLibraryFile).mockResolvedValue({ ok: false });

    viewer.requestRemoveFile('lib-1', 'notes.txt', 'notes.txt');
    await viewer.handleRemoveFileUnsavedConfirm('save');

    expect(viewer.confirmOpen).toBe(true);
    expect(viewer.removeFileUnsavedRequest).not.toBeNull();
    expect(viewer.removeFileRequest).toBeNull();
    expect(viewer.tabBuffers.get(deletedPath)?.dirty).toBe(true);
  });

  it('cancels deletion without discarding the dirty buffer', () => {
    const deletedPath = makeLibraryDocPath('lib-1', 'notes.txt');
    const viewer = makeViewer({
      openTabs: [{ id: deletedPath, label: 'notes.txt', path: deletedPath, dirty: true }],
      doc: { id: deletedPath, label: 'notes.txt', file: deletedPath, external: true },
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
            external: true,
          },
        ],
      ]),
    });

    viewer.requestRemoveFile('lib-1', 'notes.txt', 'notes.txt');
    viewer.handleUnsavedConfirm('cancel');

    expect(viewer.confirmOpen).toBe(false);
    expect(viewer.removeFileUnsavedRequest).toBeNull();
    expect(viewer.removeFileRequest).toBeNull();
    expect(viewer.tabBuffers.get(deletedPath)?.dirty).toBe(true);
  });

  it('asks for the deletion confirmation after discarding without saving', async () => {
    const deletedPath = makeLibraryDocPath('lib-1', 'notes.txt');
    const viewer = makeViewer({
      openTabs: [{ id: deletedPath, label: 'notes.txt', path: deletedPath, dirty: true }],
      doc: { id: deletedPath, label: 'notes.txt', file: deletedPath, external: true },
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
            external: true,
          },
        ],
      ]),
    });

    viewer.requestRemoveFile('lib-1', 'notes.txt', 'notes.txt');
    await viewer.handleRemoveFileUnsavedConfirm('discard');

    expect(writeLibraryFile).not.toHaveBeenCalled();
    expect(viewer.removeFileRequest).not.toBeNull();
    expect(viewer.removeFileUnsavedRequest).toBeNull();
    expect(viewer.confirmOpen).toBe(false);
    expect(viewer.tabBuffers.get(deletedPath)?.dirty).toBe(true);
  });
});
