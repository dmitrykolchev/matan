// @vitest-environment happy-dom
import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  LibraryController,
  type LibraryControllerHost,
  type RemoveFileRequestState,
} from '../src/components/viewer/controllers/library-controller';
import { deleteLibraryEntry, fetchLibraryDir, writeLibraryFile } from '../src/domain/api';
import {
  buildLazyLibraryRows,
  type FileLibrary,
  type LibraryEntryMeta,
  type LibrarySearchResult,
  type LibraryTreeNode,
} from '../src/domain/libraries';

vi.mock('../src/domain/api', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../src/domain/api')>();
  return {
    ...actual,
    deleteLibraryEntry: vi.fn(),
    fetchLibraryDir: vi.fn(),
    writeLibraryFile: vi.fn(),
  };
});

const LIBS: FileLibrary[] = [
  { id: 'lib-1', name: 'Analysis', path: '/tmp/analysis', exists: true, addedAt: 0 },
];

interface ControllerTestState {
  dialog: { libraryId: string; dir: string; kind: 'file' | 'folder' } | null;
  newFileError: string;
  nodes: LibraryTreeNode[];
  loadedDirs: Set<string>;
  loadingDirs: Set<string>;
  truncatedDirs: Set<string>;
  collapsedDirs: string[];
  selectedPath: string | null;
  selectedMeta: LibraryEntryMeta | null;
  removeFileRequest: RemoveFileRequestState | null;
  filter: string;
  search: LibrarySearchResult | null;
}

function makeHost(dialog: ControllerTestState['dialog'], filter = '') {
  const state: ControllerTestState = {
    dialog,
    newFileError: '',
    nodes: [{ path: 'docs', name: 'docs', kind: 'dir', size: 0, mtimeMs: 0, ext: '' }],
    loadedDirs: new Set(['']),
    loadingDirs: new Set(),
    truncatedDirs: new Set(),
    collapsedDirs: ['docs'],
    selectedPath: null,
    selectedMeta: null,
    removeFileRequest: null,
    filter,
    search: filter
      ? { ok: true, matches: [], total: 0, truncated: false }
      : null,
  };
  const onFileCreated = vi.fn();
  const host = {
    isWebLibrary: () => false,
    getCurrentLang: () => 'en',
    getLibraries: () => LIBS,
    getActiveLibraryId: () => 'lib-1',
    getLibraryNodes: () => state.nodes,
    setLibraryNodes: (nodes: LibraryTreeNode[]) => { state.nodes = nodes; },
    getLibraryCollapsedDirs: () => state.collapsedDirs,
    setLibraryCollapsedDirs: (dirs: string[]) => { state.collapsedDirs = dirs; },
    getLibraryLoadedDirs: () => state.loadedDirs,
    setLibraryLoadedDirs: (dirs: Set<string>) => { state.loadedDirs = dirs; },
    getLibraryLoadingDirs: () => state.loadingDirs,
    setLibraryLoadingDirs: (dirs: Set<string>) => { state.loadingDirs = dirs; },
    getLibraryTruncatedDirs: () => state.truncatedDirs,
    setLibraryTruncatedDirs: (dirs: Set<string>) => { state.truncatedDirs = dirs; },
    getLibraryNewFileDialog: () => state.dialog,
    setLibraryNewFileDialog: (next: ControllerTestState['dialog']) => { state.dialog = next; },
    setLibraryNewFileError: (error: string) => { state.newFileError = error; },
    setLibraryMoveError: vi.fn(),
    getFileLibraryFilter: () => state.filter,
    setFileLibraryFilter: (value: string) => { state.filter = value; },
    getLibrarySearch: () => state.search,
    setLibrarySearch: (search: LibrarySearchResult | null) => { state.search = search; },
    getLibrarySelectedPath: () => state.selectedPath,
    setLibrarySelectedPath: (path: string | null) => { state.selectedPath = path; },
    getRemoveFileRequest: () => state.removeFileRequest,
    setRemoveFileRequest: (req: RemoveFileRequestState | null) => { state.removeFileRequest = req; },
    getLibraryInfoOpen: () => false,
    getLibrarySelectedMeta: () => state.selectedMeta,
    setLibrarySelectedMeta: (meta: LibraryEntryMeta | null) => { state.selectedMeta = meta; },
    onFileCreated,
    requestUpdate: vi.fn(),
  } as unknown as LibraryControllerHost;
  return { host, state, onFileCreated };
}

beforeEach(() => {
  window.localStorage.clear();
  vi.mocked(deleteLibraryEntry).mockReset();
  vi.mocked(writeLibraryFile).mockReset();
  vi.mocked(fetchLibraryDir).mockReset();
});

describe('LibraryController new file creation', () => {
  it('selects and reveals the created file, then requests it to be opened', async () => {
    vi.mocked(writeLibraryFile).mockResolvedValue({ ok: true });
    vi.mocked(fetchLibraryDir).mockImplementation(async (_id, dir) => ({
      ok: true,
      nodes: dir === ''
        ? [{ path: 'docs', name: 'docs', kind: 'dir', size: 0, mtimeMs: 0, ext: '' }]
        : dir === 'docs'
          ? [{ path: 'docs/nested', name: 'nested', kind: 'dir', size: 0, mtimeMs: 0, ext: '' }]
          : [{ path: 'docs/nested/new.md', name: 'new.md', kind: 'file', size: 0, mtimeMs: 123, ext: '.md' }],
      truncated: false,
      totalFiles: 1,
    }));
    const { host, state, onFileCreated } = makeHost(
      { libraryId: 'lib-1', dir: 'docs/nested', kind: 'file' },
      'new',
    );
    const controller = new LibraryController(host);

    await controller.submitNew(' new.md ');

    expect(writeLibraryFile).toHaveBeenCalledWith('lib-1', 'docs/nested/new.md', '', true);
    expect(state.dialog).toBeNull();
    expect(state.filter).toBe('');
    expect(state.search).toBeNull();
    expect(state.collapsedDirs).not.toContain('docs/nested');
    expect(state.loadedDirs.has('docs/nested')).toBe(true);
    expect(state.selectedPath).toBe('docs/nested/new.md');
    expect(onFileCreated).toHaveBeenCalledWith('lib-1', 'docs/nested/new.md', 'new.md', 0);

    const rows = buildLazyLibraryRows(state.nodes, state.loadedDirs, new Set(state.collapsedDirs)).rows;
    expect(rows.map((row) => row.path)).toContain('docs/nested/new.md');
  });

  it('does not select or open a file when creation fails', async () => {
    vi.mocked(writeLibraryFile).mockResolvedValue({ ok: false });
    const { host, state, onFileCreated } = makeHost({ libraryId: 'lib-1', dir: '', kind: 'file' });
    const controller = new LibraryController(host);

    await controller.submitNew('bad.md');

    expect(state.dialog).toEqual({ libraryId: 'lib-1', dir: '', kind: 'file' });
    expect(state.newFileError).toBeTruthy();
    expect(state.selectedPath).toBeNull();
    expect(onFileCreated).not.toHaveBeenCalled();
    expect(fetchLibraryDir).not.toHaveBeenCalled();
  });

  it('collapses all directory nodes when collapseAllDirs is called', () => {
    const { host, state } = makeHost(null);
    state.nodes = [
      { path: 'docs', name: 'docs', kind: 'dir', size: 0, mtimeMs: 0, ext: '' },
      { path: 'docs/sub', name: 'sub', kind: 'dir', size: 0, mtimeMs: 0, ext: '' },
      { path: 'docs/sub/a.md', name: 'a.md', kind: 'file', size: 10, mtimeMs: 0, ext: '.md' },
      { path: 'notes', name: 'notes', kind: 'dir', size: 0, mtimeMs: 0, ext: '' },
    ];
    state.collapsedDirs = ['existing'];
    const controller = new LibraryController(host);

    controller.collapseAllDirs('lib-1');

    expect(state.collapsedDirs).toEqual(expect.arrayContaining(['existing', 'docs', 'docs/sub', 'notes']));
    expect(state.collapsedDirs).not.toContain('docs/sub/a.md');
  });

  it('passes the permanent flag when confirming file deletion', async () => {
    vi.mocked(deleteLibraryEntry).mockResolvedValue({ ok: true });
    const { host, state } = makeHost(null);
    state.removeFileRequest = {
      libraryId: 'lib-1',
      path: 'notes.txt',
      name: 'notes.txt',
      permanent: true,
    };
    const controller = new LibraryController(host);

    await controller.confirmRemoveFile();

    expect(deleteLibraryEntry).toHaveBeenCalledWith('lib-1', 'notes.txt', true);
    expect(state.removeFileRequest).toBeNull();
  });
});
