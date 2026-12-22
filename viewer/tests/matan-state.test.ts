import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const invokeMock = vi.fn();
vi.mock('@tauri-apps/api/core', () => ({
  invoke: (...args: unknown[]) => invokeMock(...args),
}));

import {
  buildMatanScratchpadKey,
  ensureMatanState,
  getMatanAnnotations,
  getMatanScratchpad,
  matanDocContext,
  matanStateAvailable,
  parseMatanScratchpadKey,
  setMatanAnnotations,
  setMatanScratchpad,
} from '../src/domain/matan-state';
import {
  buildScratchpadDraftKey,
  loadScratchpadDraft,
  saveScratchpadDraft,
} from '../src/domain/scratchpad';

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

function stubTauri(on: boolean) {
  vi.stubGlobal('window', on ? { __TAURI_INTERNALS__: {} } : {});
}

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

describe('matan library state (desktop .matan folder)', () => {
  beforeEach(() => {
    invokeMock.mockReset();
    vi.stubGlobal('localStorage', makeMemoryStorage());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('detects the shell and parses library doc contexts', () => {
    stubTauri(true);
    expect(matanStateAvailable()).toBe(true);
    stubTauri(false);
    expect(matanStateAvailable()).toBe(false);
    expect(matanDocContext('lib:lib-1::sub/a.md')).toEqual({ libraryId: 'lib-1', relPath: 'sub/a.md' });
    expect(matanDocContext('books/x.md')).toBeNull();
  });

  it('round-trips the scratchpad document key', () => {
    const key = buildMatanScratchpadKey('lib-1', 'sub/a.md');
    expect(parseMatanScratchpadKey(key)).toEqual({ libraryId: 'lib-1', relPath: 'sub/a.md' });
    expect(parseMatanScratchpadKey('matanviewer_scratchpad:x')).toBeNull();
  });

  it('loads disk annotations and schedules the merged state write', async () => {
    stubTauri(true);
    invokeMock.mockResolvedValue({ annotations: { 'a.md': [{ id: '1', targetType: 'paragraph', blockLine: 1, blockSnippet: 's', markdown: 'm', createdAt: 1, updatedAt: 2 }] } });
    await ensureMatanState('lib-a');
    expect(invokeMock).toHaveBeenCalledWith('read_matan_state', { id: 'lib-a' });
    expect(getMatanAnnotations('lib-a', 'a.md')).toHaveLength(1);

    setMatanAnnotations('lib-a', 'b.md', []);
    setMatanAnnotations('lib-a', 'a.md', []);
    await wait(400);
    const writes = invokeMock.mock.calls.filter((c) => c[0] === 'write_matan_state');
    expect(writes.length).toBeGreaterThan(0);
    const state = (writes[writes.length - 1][1] as { state: { annotations: Record<string, unknown[]> } }).state;
    expect(state.annotations['a.md']).toBeUndefined();
  });

  it('migrates legacy localStorage entries of the library onto the disk', async () => {
    stubTauri(true);
    invokeMock.mockResolvedValue({});
    localStorage.setItem(
      'matanviewer_annotations:oldbook:lib:lib-m::a.md',
      JSON.stringify([{ id: 'x', targetType: 'paragraph', blockLine: 2, blockSnippet: 'sn', markdown: 'md', createdAt: 1, updatedAt: 1 }])
    );
    localStorage.setItem(
      'matanviewer_scratchpad:oldbook:lib:lib-m::sub/b.md',
      JSON.stringify({ text: 'draft body', updatedAt: 1 })
    );
    localStorage.setItem('matanviewer_scratchpad:other:lib:lib-other::c.md', JSON.stringify({ text: 'nope', updatedAt: 1 }));

    await ensureMatanState('lib-m');
    expect(getMatanAnnotations('lib-m', 'a.md')).toHaveLength(1);
    expect(getMatanScratchpad('lib-m', 'sub/b.md')).toBe('draft body');
    expect(localStorage.getItem('matanviewer_annotations:oldbook:lib:lib-m::a.md')).toBeNull();
    expect(localStorage.getItem('matanviewer_scratchpad:oldbook:lib:lib-m::sub/b.md')).toBeNull();
    // the other library's entry stays untouched
    expect(localStorage.getItem('matanviewer_scratchpad:other:lib:lib-other::c.md')).not.toBeNull();
    await wait(400);
    expect(invokeMock.mock.calls.some((c) => c[0] === 'write_matan_scratchpad' && (c[1] as { rel: string }).rel === 'sub/b.md')).toBe(true);
    expect(invokeMock.mock.calls.some((c) => c[0] === 'write_matan_state')).toBe(true);
  });

  it('keeps the localStorage behaviour outside the desktop shell', async () => {
    stubTauri(false);
    await ensureMatanState('lib-b');
    expect(invokeMock).not.toHaveBeenCalled();
    expect(getMatanAnnotations('lib-b', 'a.md')).toEqual([]);
    // the scratchpad key stays the old localStorage one
    const key = buildScratchpadDraftKey('book', { file: 'lib:lib-b::a.md' });
    expect(key).toBe('matanviewer_scratchpad:book:lib:lib-b::a.md');
    saveScratchpadDraft(key, 'browser draft');
    expect(loadScratchpadDraft(key)).toBe('browser draft');
  });

  it('routes library scratchpads through the .matan store on the desktop shell', async () => {
    stubTauri(true);
    invokeMock.mockResolvedValue({});
    await ensureMatanState('lib-r');
    const key = buildScratchpadDraftKey('book', { file: 'lib:lib-r::a.md' });
    expect(key).toBe('matan:lib-r::a.md');
    saveScratchpadDraft(key, 'desktop draft');
    expect(loadScratchpadDraft(key)).toBe('desktop draft');
    await wait(400);
    const w = invokeMock.mock.calls.find((c) => c[0] === 'write_matan_scratchpad');
    expect(w).toBeDefined();
    expect((w![1] as { id: string; rel: string; text: string })).toMatchObject({ id: 'lib-r', rel: 'a.md', text: 'desktop draft' });
    // clearing the draft deletes the file
    saveScratchpadDraft(key, '   ');
    await wait(400);
    const clears = invokeMock.mock.calls.filter((c) => c[0] === 'write_matan_scratchpad');
    expect((clears[clears.length - 1][1] as { text: string }).text).toBe('   ');
    expect(setMatanScratchpad('lib-r', 'a.md', 'x')).toBeUndefined();
  });
});
