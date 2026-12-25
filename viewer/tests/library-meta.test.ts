// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const invokeMock = vi.fn();
vi.mock('@tauri-apps/api/core', () => ({
  invoke: (...args: unknown[]) => invokeMock(...args),
}));

import { fetchLibraryEntryMeta } from '../src/domain/api';
import type { LibraryEntryMeta } from '../src/domain/libraries';

const meta: LibraryEntryMeta = {
  ok: true,
  name: 'chapter.md',
  path: 'docs/chapter.md',
  absPath: 'C:\\library\\docs\\chapter.md',
  kind: 'file',
  size: 14,
  mtimeMs: 123,
  readonly: false,
  ext: '.md',
  mime: 'text/markdown',
  isBinary: false,
  encoding: 'ASCII',
  lines: 2,
  words: 3,
  chars: 14,
};

beforeEach(() => {
  invokeMock.mockReset();
  vi.stubGlobal('window', { __TAURI_INTERNALS__: {} });
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('fetchLibraryEntryMeta', () => {
  it('uses the Tauri metadata command instead of the web endpoint', async () => {
    invokeMock.mockResolvedValue(meta);

    const result = await fetchLibraryEntryMeta('lib-1', 'docs/chapter.md');

    expect(result).toEqual(meta);
    expect(invokeMock).toHaveBeenCalledWith('library_entry_meta', {
      id: 'lib-1',
      path: 'docs/chapter.md',
    });
  });

  it('returns null when the Tauri metadata command fails', async () => {
    invokeMock.mockRejectedValue(new Error('metadata unavailable'));

    expect(await fetchLibraryEntryMeta('lib-1', 'docs/chapter.md')).toBeNull();
  });

  it('keeps the existing web endpoint in browser mode', async () => {
    vi.stubGlobal('window', {});
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => meta,
    });
    vi.stubGlobal('fetch', fetchMock);

    expect(await fetchLibraryEntryMeta('lib-1', 'docs/chapter.md')).toEqual(meta);
    expect(fetchMock).toHaveBeenCalledWith(
      '/api/lib/meta?id=lib-1&path=docs%2Fchapter.md',
    );
  });
});
