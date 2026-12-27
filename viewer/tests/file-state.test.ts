import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const invokeMock = vi.fn();
vi.mock('@tauri-apps/api/core', () => ({
  invoke: (...args: unknown[]) => invokeMock(...args),
}));

import {
  ensureFileStates,
  getFileState,
  getPreviousFileState,
  setFileState,
  setLastOpenedFile,
  type FileViewState,
} from '../src/domain/file-state';

const WEB_KEY = 'matanviewer_filestate_v1';

function makeMemoryStorage(): Storage {
  const map = new Map<string, string>();
  return {
    get length() {
      return map.size;
    },
    key: (i: number) => [...map.keys()][i] ?? null,
    getItem: (k: string) => map.get(k) ?? null,
    setItem: (k: string, v: string) => void map.set(k, String(v)),
    removeItem: (k: string) => void map.delete(k),
    clear: () => map.clear(),
  };
}

// the web shell keeps the state in window.localStorage; the desktop shell is
// detected by __TAURI_INTERNALS__ and talks to the .matan store through invoke
function stubShell(on: boolean) {
  vi.stubGlobal('window', on ? { __TAURI_INTERNALS__: {} } : { localStorage: makeMemoryStorage() });
}

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

const sampleState: FileViewState = {
  editor: { mode: 'split', lineNumbers: 'on', wordWrap: 'off' },
  viewer: { scale: 125, width: 'wide' },
  pane: { ratio: 0.6, swapped: true, scrollSync: false },
  converter: { disabledBuiltins: ['hex'], plugins: [] },
};

describe('per-file state of project files (web storage)', () => {
  beforeEach(() => {
    invokeMock.mockReset();
    stubShell(false);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('stores and reads a file state', async () => {
    setFileState('lib-w1', 'chapter_01.md', sampleState);
    // the read is consistent right away (pending store), the write is debounced
    expect(getFileState('lib-w1', 'chapter_01.md')).toEqual(sampleState);
    await wait(400);
    const raw = window.localStorage.getItem(WEB_KEY);
    expect(raw).toBeTruthy();
    const parsed = JSON.parse(raw as string) as { states: Record<string, FileViewState> };
    expect(parsed.states['chapter_01.md']).toEqual(sampleState);
  });

  it('inherits from the previously opened file', async () => {
    setFileState('lib-w2', 'a.md', sampleState);
    setLastOpenedFile('lib-w2', 'a.md');
    // a file without its own state inherits the previous file's state
    expect(getFileState('lib-w2', 'b.md')).toBeNull();
    expect(getPreviousFileState('lib-w2')).toEqual(sampleState);
    // the own state wins over the previous one
    const own: FileViewState = { viewer: { scale: 100 } };
    setFileState('lib-w2', 'b.md', own);
    expect(getFileState('lib-w2', 'b.md')).toEqual(own);
    expect(getPreviousFileState('lib-w2')).toEqual(sampleState);
  });

  it('tracks the last opened file across writes', async () => {
    setFileState('lib-w3', 'a.md', sampleState);
    setLastOpenedFile('lib-w3', 'a.md');
    setLastOpenedFile('lib-w3', 'b.md');
    expect(getPreviousFileState('lib-w3')).toBeNull(); // b.md has no saved state
    await wait(400);
    const parsed = JSON.parse(window.localStorage.getItem(WEB_KEY) as string) as {
      lastFile: string | null;
    };
    expect(parsed.lastFile).toBe('b.md');
  });

  it('keeps app defaults when storage is corrupt or empty', () => {
    expect(getFileState('lib-w4', 'a.md')).toBeNull();
    expect(getPreviousFileState('lib-w4')).toBeNull();
    window.localStorage.setItem(WEB_KEY, '{not json');
    expect(getFileState('lib-w4', 'a.md')).toBeNull();
    expect(getPreviousFileState('lib-w4')).toBeNull();
  });

  it('ignores empty library or path', () => {
    setFileState('', 'a.md', sampleState);
    setFileState('lib-w5', '', sampleState);
    setLastOpenedFile('', 'a.md');
    expect(getFileState('lib-w5', 'a.md')).toBeNull();
  });
});

describe('per-file state of project files (desktop .matan store)', () => {
  beforeEach(() => {
    invokeMock.mockReset();
    stubShell(true);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('loads file states and the last file from state.json', async () => {
    invokeMock.mockImplementation((cmd: string, args: { id: string }) => {
      if (cmd === 'read_matan_state') {
        return Promise.resolve({
          annotations: {},
          fileStates: { 'chapter_01.md': sampleState },
          lastFile: 'chapter_01.md',
        });
      }
      return Promise.resolve(null);
    });
    await ensureFileStates('lib-d1');
    expect(getFileState('lib-d1', 'chapter_01.md')).toEqual(sampleState);
    expect(getPreviousFileState('lib-d1')).toEqual(sampleState);
  });

  it('writes file states together with annotations', async () => {
    invokeMock.mockResolvedValue(null);
    await ensureFileStates('lib-d2');
    setFileState('lib-d2', 'chapter_02.md', sampleState);
    setLastOpenedFile('lib-d2', 'chapter_02.md');
    await wait(400);
    const write = invokeMock.mock.calls.find(([cmd]) => cmd === 'write_matan_state');
    expect(write).toBeTruthy();
    const state = (write as unknown[])[1] as { id: string; state: Record<string, unknown> };
    expect(state.id).toBe('lib-d2');
    expect(state.state.fileStates).toEqual({ 'chapter_02.md': sampleState });
    expect(state.state.lastFile).toBe('chapter_02.md');
    expect(state.state.annotations).toEqual({});
  });

  it('reads back what was written (round trip through the cache)', async () => {
    invokeMock.mockResolvedValue(null);
    await ensureFileStates('lib-d3');
    setFileState('lib-d3', 'a.md', sampleState);
    expect(getFileState('lib-d3', 'a.md')).toEqual(sampleState);
    setLastOpenedFile('lib-d3', 'a.md');
    expect(getPreviousFileState('lib-d3')).toEqual(sampleState);
  });
});