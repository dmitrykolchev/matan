// @vitest-environment happy-dom
import { beforeEach, describe, expect, it, vi } from 'vitest';

vi.mock('../../src/domain/api', () => ({
  setBookRoot: vi.fn(async (root: string) => ({ ok: true, root })),
  confirmWindowClose: vi.fn(async () => {}),
  readFile: vi.fn(async () => ({ ok: false })),
  readAny: vi.fn(async () => ({ ok: false })),
  removeBook: vi.fn(async () => {}),
}));

import { DocumentOpener, type DocumentOpenerContext } from '../../src/components/viewer/document-opener';
import { setBookRoot } from '../../src/domain/api';

const mockedSetBookRoot = vi.mocked(setBookRoot);

function makeOpener(overrides: Partial<DocumentOpenerContext> = {}) {
  const ctx: DocumentOpenerContext = {
    getCurrentLang: () => 'ru',
    isDirty: () => false,
    canStashActiveDoc: () => false,
    stashActiveDoc: vi.fn(),
    openLibraryFileNow: vi.fn(),
    getDoc: () => null,
    setDoc: vi.fn(),
    getEditorValue: () => '',
    getRootPath: () => '/old-book',
    setRootPath: vi.fn(),
    setConfirmOpen: vi.fn(),
    setActiveChapterId: vi.fn(),
    setActiveHeadingIndex: vi.fn(),
    setScreen: vi.fn(),
    setSidebarTab: vi.fn(),
    setZenMode: vi.fn(),
    setCatalogOpen: vi.fn(),
    setSearchOpen: vi.fn(),
    getMobileViewport: () => false,
    getWebLibrary: () => false,
    getContentsFile: () => 'contents.md',
    getOpenFiles: () => [],
    setOpenFiles: vi.fn(),
    setDocAnnotations: vi.fn(),
    getBrowserLocalFiles: () => new Map(),
    saveScrollPos: vi.fn(),
    showNotice: vi.fn(),
    loadBook: vi.fn(async () => {}),
    refreshBooks: vi.fn(async () => {}),
    loadDocAnnotations: vi.fn(),
    fileContentAndPreview: vi.fn(async () => {}),
    scrollAfterLoad: vi.fn(async () => {}),
    doJumpInCurrentFile: vi.fn(async () => {}),
    scrollToTop: vi.fn(),
    closeMobileOverlays: vi.fn(),
    clearHoverPreview: vi.fn(),
    captureDepartureScroll: vi.fn(),
    recordNavEntry: vi.fn(),
    syncOpenFilesList: vi.fn(async () => []),
    lastKey: () => 'k',
    save: vi.fn(async () => true),
    ensureEditModeForNewFile: vi.fn(),
    ensureViewModeForReadOnly: vi.fn(),
    focusNewFileEditor: vi.fn(),
    restoreHistoryIndex: vi.fn(async () => {}),
    cancelPendingSpy: vi.fn(),
    unmutePush: vi.fn(),
    beginProgrammaticScroll: vi.fn(),
    endProgrammaticScroll: vi.fn(),
    completeTabClose: vi.fn(),
    deleteTabBuffer: vi.fn(),
    ...overrides,
  };
  return { opener: new DocumentOpener(ctx), ctx };
}

describe('DocumentOpener book switch closes the previous book tabs', () => {
  beforeEach(() => {
    mockedSetBookRoot.mockClear();
  });

  it('queues the switch behind the book-tab close and re-enters on proceed', async () => {
    let proceed: (() => void) | null = null;
    let queuedOnce = false;
    const { opener, ctx } = makeOpener({
      // the shell queues the first pass (book tabs found); the re-entry after
      // the batch finds nothing left and switches directly
      closeBookTabsBeforeSwitch: vi.fn((p: () => void) => {
        if (queuedOnce) return false;
        queuedOnce = true;
        proceed = p;
        return true;
      }),
    });

    await opener.doOpenBook('/new-book');
    expect(mockedSetBookRoot).not.toHaveBeenCalled();
    expect(ctx.loadBook).not.toHaveBeenCalled();

    proceed!();
    await vi.waitFor(() => expect(mockedSetBookRoot).toHaveBeenCalledWith('/new-book'));
    expect(ctx.setRootPath).toHaveBeenCalledWith('/new-book');
    expect(ctx.loadBook).toHaveBeenCalled();
  });

  it('switches directly when there are no book-bound tabs', async () => {
    const { opener, ctx } = makeOpener({
      closeBookTabsBeforeSwitch: vi.fn(() => false),
    });

    await opener.doOpenBook('/new-book');
    expect(mockedSetBookRoot).toHaveBeenCalledTimes(1);
    expect(ctx.loadBook).toHaveBeenCalledWith(false, undefined);
  });

  it('runs the batch continuation once every queued tab is closed', async () => {
    const continuation = vi.fn();
    const { opener, ctx } = makeOpener({
      hasOpenTab: (id) => id === 'b.md',
      isTabDirty: (id) => id === 'b.md',
      focusTabForClose: vi.fn(async () => {}),
    });

    opener.setPending({
      chapter: null,
      closeTabId: 'a.md',
      closeTabQueue: ['b.md'],
      closeTabContinuation: continuation,
    });
    await opener.handleConfirm('save');

    // first dirty tab resolved; the second one is re-queued with the continuation
    expect(ctx.completeTabClose).toHaveBeenCalledWith('a.md', false);
    expect(opener.pending?.closeTabId).toBe('b.md');
    expect(opener.pending?.closeTabContinuation).toBe(continuation);
    expect(continuation).not.toHaveBeenCalled();

    await opener.handleConfirm('discard');
    expect(ctx.deleteTabBuffer).toHaveBeenCalledWith('b.md');
    expect(ctx.completeTabClose).toHaveBeenCalledWith('b.md', true);
    expect(continuation).toHaveBeenCalledTimes(1);
  });

  it('reports cancellation of a queued tab-close batch', async () => {
    const onCancel = vi.fn();
    const { opener } = makeOpener({ onTabCloseBatchCancel: onCancel });

    opener.setPending({ chapter: null, closeTabId: 'a.md' });
    await opener.handleConfirm('cancel');

    expect(onCancel).toHaveBeenCalledTimes(1);
    expect(opener.pending).toBeNull();
  });

  it('does not report cancellation for a non-batch pending', async () => {
    const onCancel = vi.fn();
    const { opener } = makeOpener({ onTabCloseBatchCancel: onCancel });

    opener.setPending({ chapter: null, close: true });
    await opener.handleConfirm('cancel');

    expect(onCancel).not.toHaveBeenCalled();
  });
});
