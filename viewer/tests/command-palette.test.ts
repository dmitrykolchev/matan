import { describe, expect, it, vi } from 'vitest';
import { getTranslation } from '../src/i18n';
import {
  buildCommandPaletteItems,
  type CommandPaletteContext,
} from '../src/domain/command-palette';
import type { CommandPaletteItem } from '../src/components/common/app-command-palette/app-command-palette';
import type { Toc } from '../src/domain/toc';

const TOC: Toc = {
  title: 'Test book',
  parts: [
    {
      label: 'Part 1',
      chapters: [
        { id: 'ch-1', label: 'Chapter 1', file: 'chapter_01.md', sections: [] },
        { id: 'ch-2', label: 'Chapter 2', file: 'chapter_02.md', sections: [] },
      ],
    },
  ],
};

function makeCtx(overrides: Partial<CommandPaletteContext> = {}): CommandPaletteContext {
  const base: CommandPaletteContext = {
    screen: 'book',
    mode: 'view',
    doc: { id: 'ch-1', label: 'Chapter 1', file: 'chapter_01.md' },
    missing: false,
    dirty: false,
    webLibrary: false,
    isExternalDoc: false,
    bookOpen: true,
    rootPath: 'books/test',
    toc: TOC,
    activeChapterId: 'ch-1',
    completedChapters: [],
    isCurrentBookmarked: false,
    adjacent: { prev: null, next: { kind: 'chapter', chapter: TOC.parts[0].chapters[1] } },
    navCanBack: false,
    navCanForward: true,
    navBackLabel: '',
    navForwardLabel: 'Chapter 2',
    docAnnotationCount: 0,
    catalogOpen: false,
    sidebarOpen: true,
    outlineOpen: true,
    zenMode: false,
    scratchpadOpen: false,
    whiteboardOpen: false,
    aiOpen: false,
    studyMode: false,
    readerScale: 100,
    readerWidth: 'standard',
    zoomScales: [50, 100, 150],
    mdLineNumbers: 'off',
    mdWordWrap: 'on',
    currentLang: 'en',
    theme: 'dark',
    isTauri: false,
    setMode: vi.fn(),
    setReaderWidth: vi.fn(),
    save: vi.fn(),
    saveAs: vi.fn(),
    goHistory: vi.fn(),
    openContents: vi.fn(),
    navigateChapter: vi.fn(),
    scrollToTop: vi.fn(),
    openBookSearch: vi.fn(),
    toggleCatalog: vi.fn(),
    toggleBookmark: vi.fn(),
    toggleStudyMode: vi.fn(),
    toggleScratchpad: vi.fn(),
    toggleWhiteboard: vi.fn(),
    toggleAi: vi.fn(),
    runAiAction: vi.fn(),
    openAiSettings: vi.fn(),
    toggleChapterCompleted: vi.fn(),
    expandAllNotes: vi.fn(),
    collapseAllNotes: vi.fn(),
    exportStudyNotes: vi.fn(),
    openBookBuilder: vi.fn(),
    printDocument: vi.fn(),
    toggleSidebar: vi.fn(),
    toggleOutline: vi.fn(),
    toggleZenMode: vi.fn(),
    zoomStep: vi.fn(),
    zoomTo: vi.fn(),
    editorCommand: vi.fn(),
    runEditorFind: vi.fn(),
    toggleEditorOption: vi.fn(),
    openCreateBook: vi.fn(),
    openBookDialog: vi.fn(),
    createNewFile: vi.fn(),
    pickMdFile: vi.fn(),
    pickBooksDir: vi.fn(),
    revealBookDir: vi.fn(),
    closeBook: vi.fn(),
    duplicateWindow: vi.fn(),
    reloadWindow: vi.fn(),
    quitApp: vi.fn(),
    openSettings: vi.fn(),
    setLanguage: vi.fn(),
    setTheme: vi.fn(),
    openDoc: vi.fn(),
  };
  return { ...base, ...overrides };
}

function build(overrides: Partial<CommandPaletteContext> = {}) {
  const ctx = makeCtx(overrides);
  const items = buildCommandPaletteItems(getTranslation('en'), ctx);
  return { ctx, items };
}

function byId(items: CommandPaletteItem[], id: string): CommandPaletteItem | undefined {
  return items.find((item) => item.id === id);
}

describe('buildCommandPaletteItems', () => {
  it('lists the core groups on the book screen', () => {
    const { items } = build();
    for (const id of [
      'mode-view',
      'mode-split',
      'mode-edit',
      'save',
      'save-as',
      'history-back',
      'history-forward',
      'contents',
      'prev-chapter',
      'next-chapter',
      'top',
      'book-search',
      'toggle-catalog',
      'bookmark',
      'study-mode',
      'toggle-scratchpad',
      'export-notes',
      'book-builder',
      'print',
      'toggle-sidebar',
      'toggle-outline',
      'zen-mode',
      'zoom-in',
      'zoom-out',
      'zoom-reset',
      'width-narrow',
      'width-standard',
      'width-wide',
      'create-book',
      'open-book',
      'new-file',
      'open-file',
      'choose-books-dir',
      'close-book',
      'reload-window',
      'settings',
      'toggle-lang',
      'theme-dark',
      'chapter-ch-1',
      'chapter-ch-2',
    ]) {
      expect(byId(items, id), id).toBeDefined();
    }
    // not in the shell mode: no window reveal and no quit
    expect(byId(items, 'reveal-book')).toBeUndefined();
    expect(byId(items, 'quit-app')).toBeUndefined();
  });

  it('drops the book items on the start screen', () => {
    const { items } = build({ screen: 'start', doc: null });
    for (const id of ['mode-view', 'history-back', 'contents', 'bookmark', 'close-book', 'print', 'save-as']) {
      expect(byId(items, id), id).toBeUndefined();
    }
    for (const id of ['create-book', 'open-book', 'new-file', 'open-file', 'toggle-whiteboard', 'reload-window', 'settings', 'theme-dark']) {
      expect(byId(items, id), id).toBeDefined();
    }
  });

  it('hides the desktop-only items in the web library', () => {
    const { items } = build({ webLibrary: true });
    for (const id of ['mode-view', 'save', 'save-as', 'create-book', 'choose-books-dir', 'book-builder']) {
      expect(byId(items, id), id).toBeUndefined();
    }
    expect(byId(items, 'open-book')).toBeDefined();
    expect(byId(items, 'new-file')).toBeDefined();
    expect(byId(items, 'open-file')).toBeDefined();
  });

  it('keeps editor and save actions available for drafts even in web library mode', () => {
    const { items } = build({
      webLibrary: true,
      canEdit: true,
      mode: 'split',
      doc: { id: 'md:draft:untitled.md', label: 'Untitled.md', file: 'draft:untitled.md', external: true, draft: true, localOnly: true },
      isExternalDoc: true,
    });
    expect(byId(items, 'mode-split')).toBeDefined();
    expect(byId(items, 'save')?.disabled).toBe(false);
    expect(byId(items, 'save-as')?.disabled).toBe(false);
  });

  it('adds reveal and quit in the Tauri shell', () => {
    const { items } = build({ isTauri: true });
    expect(byId(items, 'reveal-book')).toBeDefined();
    expect(byId(items, 'quit-app')).toBeDefined();
    expect(byId(items, 'reload-window')?.shortcut).toBe('Ctrl+R');
    const noRoot = build({ isTauri: true, rootPath: '' });
    expect(byId(noRoot.items, 'reveal-book')).toBeUndefined();
    expect(byId(noRoot.items, 'reload-window')?.shortcut).toBe('Ctrl+R');
  });

  it('runs the actions through the context callbacks', () => {
    const { ctx, items } = build();
    byId(items, 'settings')?.action();
    expect(ctx.openSettings).toHaveBeenCalledTimes(1);
    // the shell language is English, so the switch points at Russian
    byId(items, 'toggle-lang')?.action();
    expect(ctx.setLanguage).toHaveBeenCalledWith('ru');
    byId(items, 'theme-light')?.action();
    expect(ctx.setTheme).toHaveBeenCalledWith('light');
    const chapterItem = byId(items, 'chapter-ch-2');
    chapterItem?.action();
    expect(ctx.openDoc).toHaveBeenCalledWith(TOC.parts[0].chapters[1]);
    byId(items, 'toggle-whiteboard')?.action();
    expect(ctx.toggleWhiteboard).toHaveBeenCalledTimes(1);
    byId(items, 'toggle-ai')?.action();
    expect(ctx.toggleAi).toHaveBeenCalledTimes(1);
    byId(items, 'ai-summarize')?.action();
    expect(ctx.runAiAction).toHaveBeenCalledWith('summarize');
    byId(items, 'ai-explain')?.action();
    expect(ctx.runAiAction).toHaveBeenCalledWith('explain');
    byId(items, 'ai-settings')?.action();
    expect(ctx.openAiSettings).toHaveBeenCalledTimes(1);
    byId(items, 'next-chapter')?.action();
    expect(ctx.navigateChapter).toHaveBeenCalledWith(ctx.adjacent.next);
    byId(items, 'new-file')?.action();
    expect(ctx.createNewFile).toHaveBeenCalledTimes(1);
    byId(items, 'duplicate-window')?.action();
    expect(ctx.duplicateWindow).toHaveBeenCalledTimes(1);
    expect(byId(items, 'duplicate-window')?.shortcut).toBe('Ctrl+Shift+D');
    byId(items, 'save-as')?.action();
    expect(ctx.saveAs).toHaveBeenCalledTimes(1);
    expect(byId(items, 'width-standard')?.active).toBe(true);
    expect(byId(items, 'width-wide')?.active).toBe(false);
    byId(items, 'width-wide')?.action();
    expect(ctx.setReaderWidth).toHaveBeenCalledWith('wide');
  });

  it('shows the editor items only outside the view mode', () => {
    const view = build({ mode: 'view' });
    for (const id of ['editor-undo', 'editor-redo', 'editor-find', 'editor-line-numbers', 'editor-word-wrap']) {
      expect(byId(view.items, id), id).toBeUndefined();
    }
    const edit = build({ mode: 'edit' });
    for (const id of ['editor-undo', 'editor-redo', 'editor-find', 'editor-line-numbers', 'editor-word-wrap']) {
      expect(byId(edit.items, id), id).toBeDefined();
    }
    byId(edit.items, 'editor-line-numbers')?.action();
    expect(edit.ctx.toggleEditorOption).toHaveBeenCalledWith('lineNumbers');
  });

  it('carries the flags, active states and disabled reasons', () => {
    const { items } = build();
    expect(byId(items, 'save')?.disabled).toBe(true); // clean document
    expect(byId(items, 'mode-split')?.active).toBe(false);
    expect(byId(items, 'theme-dark')?.active).toBe(true);
    expect(byId(items, 'chapter-ch-1')?.active).toBe(true);
    expect(byId(items, 'history-back')?.disabled).toBe(true);
    expect(byId(items, 'history-forward')?.disabled).toBe(false);
    expect(byId(items, 'notes-expand')).toBeUndefined();

    const dirty = build({ dirty: true, mode: 'split', theme: 'light', activeChapterId: 'ch-2', docAnnotationCount: 3, catalogOpen: true, completedChapters: ['chapter_01.md'] });
    expect(byId(dirty.items, 'save')?.disabled).toBe(false);
    expect(byId(dirty.items, 'mode-split')?.active).toBe(true);
    expect(byId(dirty.items, 'theme-light')?.active).toBe(true);
    expect(byId(dirty.items, 'chapter-ch-2')?.active).toBe(true);
    expect(byId(dirty.items, 'toggle-catalog')?.active).toBe(true);
    expect(byId(dirty.items, 'notes-expand')).toBeDefined();
    expect(byId(dirty.items, 'notes-collapse')).toBeDefined();
    expect(byId(dirty.items, 'toggle-completed')?.active).toBe(true);

    const zoomed = build({ readerScale: 50 });
    expect(byId(zoomed.items, 'zoom-out')?.disabled).toBe(true);
    expect(byId(zoomed.items, 'zoom-in')?.disabled).toBe(false);
    const maxed = build({ readerScale: 150 });
    expect(byId(maxed.items, 'zoom-in')?.disabled).toBe(true);

    const external = build({ doc: { id: 'md:x', label: 'x.md', file: 'x.md', external: true }, isExternalDoc: true });
    expect(byId(external.items, 'bookmark')?.disabled).toBe(true);
    expect(byId(external.items, 'toggle-completed')).toBeUndefined();
    expect(byId(external.items, 'book-search')).toBeUndefined();
  });

  it('disables study mode and the scratchpad for library files', () => {
    const lib = build({ doc: { id: 'lib:x', label: 'note.md', file: 'lib:lib-1::notes/note.md' } });
    expect(byId(lib.items, 'study-mode')?.disabled).toBe(true);
    expect(byId(lib.items, 'toggle-scratchpad')?.disabled).toBe(true);
    const { items } = build();
    expect(byId(items, 'study-mode')?.disabled).toBe(false);
    expect(byId(items, 'toggle-scratchpad')?.disabled).toBe(false);
  });
});