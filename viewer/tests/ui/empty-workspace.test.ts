// @vitest-environment happy-dom
import { afterEach, describe, expect, it, vi } from 'vitest';
import '../../src/components/viewer/viewer-empty-workspace/viewer-empty-workspace';
import type {
  EmptyWorkspaceRecentItem,
  ViewerEmptyWorkspace,
} from '../../src/components/viewer/viewer-empty-workspace/viewer-empty-workspace';
import { DocumentOpener, type DocumentOpenerContext } from '../../src/components/viewer/document-opener';

afterEach(() => {
  document.body.innerHTML = '';
});

function mountEmpty(props?: Partial<{ lang: 'ru' | 'en'; recentItems: EmptyWorkspaceRecentItem[] }>) {
  const el = document.createElement('viewer-empty-workspace') as ViewerEmptyWorkspace;
  if (props?.lang) el.lang = props.lang;
  if (props?.recentItems) el.recentItems = props.recentItems;
  document.body.appendChild(el);
  return el;
}

describe('<viewer-empty-workspace>', () => {
  it('renders localized empty state and emits quick action events', async () => {
    const el = mountEmpty({ lang: 'ru' });
    await el.updateComplete;

    const root = el.shadowRoot!;
    expect(root.querySelector('.empty-title')?.textContent?.trim()).toBe('Нет открытых документов');
    expect(root.querySelector('.recent-empty')?.textContent).toContain('История пока пуста');

    const openSpy = vi.fn();
    const newSpy = vi.fn();
    const paletteSpy = vi.fn();
    el.addEventListener('open-file', openSpy);
    el.addEventListener('new-file', newSpy);
    el.addEventListener('open-command-palette', paletteSpy);

    root.querySelector<HTMLButtonElement>('[data-action="open-file"]')?.click();
    root.querySelector<HTMLButtonElement>('[data-action="new-file"]')?.click();
    root.querySelector<HTMLButtonElement>('[data-action="open-palette"]')?.click();

    expect(openSpy).toHaveBeenCalledTimes(1);
    expect(newSpy).toHaveBeenCalledTimes(1);
    expect(paletteSpy).toHaveBeenCalledTimes(1);
  });

  it('renders recent items and emits open-recent with clicked item', async () => {
    const recentItems: EmptyWorkspaceRecentItem[] = [
      { id: 'ch-1', label: 'Chapter 1', subtitle: 'Analysis', path: 'chapter_01.md', kind: 'chapter' },
      { id: 'f-1', label: 'notes.md', subtitle: '/docs/notes.md', path: '/docs/notes.md', kind: 'file' },
    ];
    const el = mountEmpty({ lang: 'en', recentItems });
    await el.updateComplete;

    const root = el.shadowRoot!;
    expect(root.querySelector('.empty-title')?.textContent?.trim()).toBe('No open documents');
    const rows = Array.from(root.querySelectorAll<HTMLButtonElement>('.recent-row'));
    expect(rows).toHaveLength(2);
    expect(rows[0].textContent).toContain('Chapter 1');
    expect(rows[0].textContent).toContain('Chapter · Analysis');

    const recentSpy = vi.fn();
    el.addEventListener('open-recent', (e) => recentSpy((e as CustomEvent).detail));
    rows[1].click();

    expect(recentSpy).toHaveBeenCalledWith({ item: recentItems[1] });
  });
});

describe('DocumentOpener closeTabId confirmation', () => {
  function makeOpener(overrides: Partial<DocumentOpenerContext> = {}) {
    let dirty = true;
    const ctx: DocumentOpenerContext = {
      getCurrentLang: () => 'ru',
      isDirty: () => dirty,
      canStashActiveDoc: () => false,
      stashActiveDoc: vi.fn(),
      openLibraryFileNow: vi.fn(),
      getDoc: () => ({ id: 'chapter_01.md', label: 'Ch 1', file: 'chapter_01.md' }),
      setDoc: vi.fn(),
      getEditorValue: () => 'edited',
      getRootPath: () => '/book',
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
      save: vi.fn(async () => {
        dirty = false;
        return true;
      }),
      ensureEditModeForNewFile: vi.fn(),
      ensureViewModeForReadOnly: vi.fn(),
      focusNewFileEditor: vi.fn(),
      restoreHistoryIndex: vi.fn(async () => {}),
      cancelPendingSpy: vi.fn(),
      unmutePush: vi.fn(),
      beginProgrammaticScroll: vi.fn(),
      endProgrammaticScroll: vi.fn(),
      completeTabClose: vi.fn(),
      ...overrides,
    };
    return { opener: new DocumentOpener(ctx), ctx };
  }

  it('deletes buffer and closes tab with discardDirty=true when user discards edits', async () => {
    const order: string[] = [];
    const { opener, ctx } = makeOpener({
      deleteTabBuffer: vi.fn((file: string) => {
        order.push(`delete:${file}`);
      }),
      completeTabClose: vi.fn((id: string, discardDirty?: boolean) => {
        order.push(`close:${id}:${String(discardDirty)}`);
      }),
    });
    opener.setPending({ chapter: null, closeTabId: 'chapter_01.md' });
    await opener.handleConfirm('discard');

    expect(ctx.setConfirmOpen).toHaveBeenCalledWith(false);
    expect(order).toEqual(['delete:chapter_01.md', 'close:chapter_01.md:true']);
    expect(ctx.save).not.toHaveBeenCalled();
  });

  it('saves then closes tab when user saves edits', async () => {
    const { opener, ctx } = makeOpener();
    opener.setPending({ chapter: null, closeTabId: 'chapter_01.md' });
    await opener.handleConfirm('save');

    expect(ctx.save).toHaveBeenCalledTimes(1);
    expect(ctx.completeTabClose).toHaveBeenCalledWith('chapter_01.md', false);
  });

  it('keeps tab open if save fails and document stays dirty', async () => {
    const { opener, ctx } = makeOpener({
      save: vi.fn(async () => false),
    });
    opener.setPending({ chapter: null, closeTabId: 'chapter_01.md' });
    await opener.handleConfirm('save');

    expect(ctx.save).toHaveBeenCalledTimes(1);
    expect(ctx.completeTabClose).not.toHaveBeenCalled();
  });

  it('keeps tab open on cancel', async () => {
    const { opener, ctx } = makeOpener();
    opener.setPending({ chapter: null, closeTabId: 'chapter_01.md' });
    await opener.handleConfirm('cancel');

    expect(ctx.completeTabClose).not.toHaveBeenCalled();
    expect(opener.pending).toBeNull();
  });

  it('focuses next dirty tab instead of looping when discarding on quit', async () => {
    const dirtySet = new Set(['a.md', 'b.md']);
    let current = 'a.md';
    const focused: string[] = [];
    const { opener, ctx } = makeOpener({
      getDoc: () => ({ id: current, label: current, file: current }),
      deleteTabBuffer: vi.fn((file: string) => {
        dirtySet.delete(file);
      }),
      getFirstDirtyTabId: () => dirtySet.values().next().value ?? null,
      focusTabForClose: vi.fn(async (id: string) => {
        focused.push(id);
        current = id;
      }),
    });

    opener.setPending({ chapter: null, quit: true });
    await opener.handleConfirm('discard');

    expect(dirtySet.has('a.md')).toBe(false);
    expect(focused).toEqual(['b.md']);
    expect(opener.pending).toEqual({ chapter: null, quit: true });
    expect(ctx.setConfirmOpen).toHaveBeenCalledWith(true);
  });

  it('closes clean tabs and prompts next dirty tab in closeTabQueue', async () => {
    const openSet = new Set(['a.md', 'b.md', 'c.md']);
    const dirtySet = new Set(['a.md', 'c.md']);
    const closed: string[] = [];
    const focused: string[] = [];

    const { opener, ctx } = makeOpener({
      deleteTabBuffer: vi.fn((file: string) => {
        dirtySet.delete(file);
      }),
      completeTabClose: vi.fn((id: string) => {
        openSet.delete(id);
        closed.push(id);
      }),
      hasOpenTab: (id: string) => openSet.has(id),
      isTabDirty: (id: string) => dirtySet.has(id),
      focusTabForClose: vi.fn(async (id: string) => {
        focused.push(id);
      }),
    });

    opener.setPending({ chapter: null, closeTabId: 'a.md', closeTabQueue: ['b.md', 'c.md'] });
    await opener.handleConfirm('discard');

    expect(closed).toEqual(['a.md', 'b.md']);
    expect(focused).toEqual(['c.md']);
    expect(opener.pending).toEqual({ chapter: null, closeTabId: 'c.md', closeTabQueue: [] });
    expect(ctx.setConfirmOpen).toHaveBeenCalledWith(true);
  });

  it('opens a virtual library path through the library command', () => {
    const openLibraryFileNow = vi.fn();
    const { opener, ctx } = makeOpener({
      isDirty: () => false,
      canStashActiveDoc: () => false,
      getDoc: () => null,
      openLibraryFileNow,
    });

    opener.openMdFile('lib:lib-1::docs/notes.md');

    expect(openLibraryFileNow).toHaveBeenCalledWith('lib-1', 'docs/notes.md', 'notes.md', 0);
    expect(ctx.setOpenFiles).not.toHaveBeenCalled();
  });

  it('queues a virtual library path behind the unsaved-changes confirmation', async () => {
    const openLibraryFileNow = vi.fn();
    const { opener, ctx } = makeOpener({ openLibraryFileNow });

    opener.openMdFile('lib:lib-1::docs/notes.md');

    expect(opener.pending).toEqual({
      chapter: null,
      libOpen: {
        libraryId: 'lib-1',
        relPath: 'docs/notes.md',
        name: 'notes.md',
        size: 0,
      },
    });
    expect(ctx.setConfirmOpen).toHaveBeenCalledWith(true);

    await opener.handleConfirm('discard');
    expect(openLibraryFileNow).toHaveBeenCalledWith('lib-1', 'docs/notes.md', 'notes.md', 0);
  });
});


