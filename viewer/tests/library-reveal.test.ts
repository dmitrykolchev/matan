import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const invokeMock = vi.fn();
vi.mock('@tauri-apps/api/core', () => ({
  invoke: (...args: unknown[]) => invokeMock(...args),
}));

import { openLibraryFile } from '../src/domain/api';

beforeEach(() => {
  invokeMock.mockReset();
  vi.stubGlobal('window', { __TAURI_INTERNALS__: {} });
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('openLibraryFile', () => {
  it('uses the desktop reveal command with the full absolute file path', async () => {
    invokeMock
      .mockResolvedValueOnce({ ok: true, absPath: 'C:\\library\\docs\\chapter.md' })
      .mockResolvedValueOnce(undefined);

    expect(await openLibraryFile('lib-1', 'docs/chapter.md')).toBe(true);
    expect(invokeMock).toHaveBeenNthCalledWith(1, 'library_entry_meta', {
      id: 'lib-1',
      path: 'docs/chapter.md',
    });
    expect(invokeMock).toHaveBeenNthCalledWith(2, 'reveal_library_file', {
      id: 'lib-1',
      path: 'C:\\library\\docs\\chapter.md',
    });
  });

  it('returns false when the desktop reveal command fails', async () => {
    invokeMock
      .mockResolvedValueOnce({ ok: true, absPath: 'C:\\library\\docs\\chapter.md' })
      .mockRejectedValueOnce(new Error('file unavailable'));

    expect(await openLibraryFile('lib-1', 'docs/chapter.md')).toBe(false);
  });
});
