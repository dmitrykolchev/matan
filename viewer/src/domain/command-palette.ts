// The command palette item list: a pure builder over a state snapshot and the
// action callbacks (the shell hands them over as a context). The translations
// arrive as the resolved TranslationType, so the module stays testable under
// vitest in the node environment.
import type { CommandPaletteItem } from '../components/common/app-command-palette/app-command-palette';
import {
  iconArrowLeft,
  iconArrowRight,
  iconArrowUp,
  iconBookOpen,
  iconBookmark,
  iconCatalog,
  iconCheckCircle,
  iconChevronsDown,
  iconChevronsUp,
  iconColumnWidth,
  iconColumns,
  iconCommand,
  iconCornerUpLeft,
  iconContrast,
  iconCopy,
  iconDownload,
  iconEdit,
  iconEye,
  iconFilePlus,
  iconFileText,
  iconFolder,
  iconFolderOpen,
  iconGitCompare,
  iconGraduationCap,
  iconGlobe,
  iconLayers,
  iconList,
  iconLogOut,
  iconMaximize,
  iconMinimize,
  iconNotebookPen,
  iconPanelLeft,
  iconPanelRight,
  iconPlus,
  iconPresentation,
  iconPrinter,
  iconCode,
  iconRefreshCw,
  iconSave,
  iconSearch,
  iconSettings,
  iconSparkles,
  iconUpload,
  iconWrapText,
  iconZoomIn,
  iconZoomOut,
} from '../components/common/icons';
import type { TranslationType } from '../i18n';
import type { ReaderWidth, SupportedLang, ThemeMode } from '../types';
import { isLibraryDocPath } from './libraries';
import type { Toc, TocChapter } from './toc';

// a navigation destination: the contents page or a TOC chapter
export type NavTarget =
  | { kind: 'contents'; label: string }
  | { kind: 'chapter'; chapter: TocChapter };

// the opened document as the palette sees it (structurally the shell's OpenDoc)
export interface PaletteDoc {
  id: string;
  label: string;
  file: string;
  external?: boolean;
  draft?: boolean;
  localOnly?: boolean;
}

export interface CommandPaletteContext {
  // state snapshot
  screen: 'start' | 'book';
  mode: 'view' | 'split' | 'edit';
  doc: PaletteDoc | null;
  missing: boolean;
  dirty: boolean;
  webLibrary: boolean;
  canEdit?: boolean;
  isExternalDoc: boolean;
  /** a book is open for reading: the book commands (search, catalog) exist */
  bookOpen: boolean;
  rootPath: string;
  toc: Toc | null;
  activeChapterId: string | null;
  completedChapters: string[];
  isCurrentBookmarked: boolean;
  adjacent: { prev: NavTarget | null; next: NavTarget | null };
  navCanBack: boolean;
  navCanForward: boolean;
  navBackLabel: string;
  navForwardLabel: string;
  docAnnotationCount: number;
  catalogOpen: boolean;
  sidebarOpen: boolean;
  outlineOpen: boolean;
  zenMode: boolean;
  scratchpadOpen: boolean;
  whiteboardOpen: boolean;
  aiOpen?: boolean;
  studyMode: boolean;
  readerScale: number;
  zoomScales: number[];
  readerWidth?: ReaderWidth;
  mdLineNumbers: 'on' | 'off';
  mdWordWrap: 'on' | 'off';
  currentLang: SupportedLang;
  theme: ThemeMode;
  isTauri: boolean;
  // actions
  setMode(mode: 'view' | 'split' | 'edit'): void;
  save(): void;
  saveAs?: () => void;
  hasAnyDirty?: boolean;
  saveAll?: () => void;
  goHistory(dir: 'back' | 'forward'): void;
  openContents(): void;
  navigateChapter(target: NavTarget): void;
  scrollToTop(): void;
  openBookSearch(): void;
  toggleCatalog(): void;
  toggleBookmark(): void;
  toggleStudyMode(): void;
  toggleScratchpad(): void;
  toggleWhiteboard(): void;
  toggleAi?: () => void;
  runAiAction?: (action: 'summarize' | 'explain') => void;
  runAiRewriteDiff?: () => void;
  openAiSettings?: () => void;
  toggleChapterCompleted(file?: string): void;
  expandAllNotes(): void;
  collapseAllNotes(): void;
  exportStudyNotes(): void;
  openBookBuilder(tab: 'toc' | 'meta'): void;
  printDocument(): void;
  toggleSidebar(): void;
  toggleOutline(): void;
  toggleZenMode(): void;
  zoomStep(delta: number): void;
  zoomTo(pct: number): void;
  setReaderWidth?: (width: ReaderWidth) => void;
  editorCommand(command: 'undo' | 'redo'): void;
  runEditorFind(): void;
  toggleEditorOption(option: 'lineNumbers' | 'wordWrap'): void;
  openEditorOptions?: () => void;
  openCreateBook(): void;
  openBookDialog(): void;
  checkDemoUpdates?: () => void;
  createNewFile?: () => void;
  openCompareWithCurrent?: () => void;
  openCompareTwoFiles?: () => void;
  pickMdFile(): void;
  pickBooksDir(): void;
  revealBookDir(): void;
  closeBook(): void;
  openReadingArea?: () => void;
  // false when the document has a single view (plain code files): the mode
  // switcher and the palette mode commands are not offered
  hasModeChoice?: boolean;
  duplicateWindow(): void;
  reloadWindow(): void;
  quitApp(): void;
  openSettings(): void;
  openShortcuts?: () => void;
  setLanguage(lang: SupportedLang): void;
  setTheme(theme: ThemeMode): void;
  openDoc(chapter: TocChapter): void;
  openPandocImport?: () => void;
  openPandocExport?: () => void;
}

export function buildCommandPaletteItems(t: TranslationType, ctx: CommandPaletteContext): CommandPaletteItem[] {
  const v = t.viewer;
  const s = t.settings;
  const items: CommandPaletteItem[] = [];
  const onBook = ctx.screen === 'book';
  const canEdit = ctx.canEdit ?? !ctx.webLibrary;
  const canMarkChapter = Boolean(onBook && ctx.doc && !ctx.doc.external && ctx.doc.id !== 'contents');
  const isCompleted = canMarkChapter && ctx.completedChapters.includes(ctx.doc!.file);
  const isBookmarked = Boolean(onBook && ctx.doc && !ctx.doc.external && ctx.isCurrentBookmarked);
  // study mode and the scratchpad are book features: disabled for library files
  const libDoc = Boolean(ctx.doc && isLibraryDocPath(ctx.doc.file));
  const { prev, next } = ctx.adjacent;

  if (onBook) {
    if (canEdit && (ctx.hasModeChoice ?? true)) {
      items.push(
        {
          id: 'mode-view',
          category: v.cmdCatMode,
          label: v.cmdModeView,
          keywords: 'view read mode просмотр чтение режим',
          icon: iconEye(15),
          active: ctx.mode === 'view',
          action: () => ctx.setMode('view'),
        },
        {
          id: 'mode-split',
          category: v.cmdCatMode,
          label: v.cmdModeSplit,
          keywords: 'split editor preview разделение сплит',
          icon: iconColumns(15),
          active: ctx.mode === 'split',
          action: () => ctx.setMode('split'),
        },
        {
          id: 'mode-edit',
          category: v.cmdCatMode,
          label: v.cmdModeEdit,
          keywords: 'edit markdown editor редактор правка',
          icon: iconEdit(15),
          active: ctx.mode === 'edit',
          action: () => ctx.setMode('edit'),
        },
      );
    }
    if (canEdit) {
      items.push(
        {
          id: 'save',
          category: v.cmdCatFile,
          label: v.save,
          shortcut: 'Ctrl+S',
          keywords: 'save write сохранить запись',
          icon: iconSave(15),
          disabled: !ctx.doc || (!ctx.dirty && !ctx.doc.draft),
          action: () => void ctx.save(),
        },
        {
          id: 'save-as',
          category: v.cmdCatFile,
          label: v.saveAs,
          shortcut: 'Ctrl+Shift+S',
          keywords: 'save as export location path сохранить как путь',
          icon: iconSave(15),
          disabled: !ctx.doc,
          action: () => void ctx.saveAs?.(),
        }
      );
    }
    if (ctx.saveAll) {
      items.push({
        id: 'save-all',
        category: v.cmdCatFile,
        label: v.saveAll,
        keywords: 'save all dirty tabs modified сохранить все изменённые',
        icon: iconSave(15),
        disabled: !ctx.hasAnyDirty,
        action: () => void ctx.saveAll?.(),
      });
    }

    items.push(
      {
        id: 'history-back',
        category: v.cmdCatNavigation,
        label: v.cmdNavBack,
        subtitle: ctx.navBackLabel || undefined,
        shortcut: 'Alt+[',
        keywords: 'history back назад история возврат',
        icon: iconArrowLeft(15),
        disabled: !ctx.navCanBack,
        action: () => ctx.goHistory('back'),
      },
      {
        id: 'history-forward',
        category: v.cmdCatNavigation,
        label: v.cmdNavForward,
        subtitle: ctx.navForwardLabel || undefined,
        shortcut: 'Alt+]',
        keywords: 'history forward вперед история',
        icon: iconArrowRight(15),
        disabled: !ctx.navCanForward,
        action: () => ctx.goHistory('forward'),
      },
      {
        id: 'contents',
        category: v.cmdCatNavigation,
        label: v.openContents,
        shortcut: 'Ctrl+O',
        keywords: 'contents toc оглавление',
        icon: iconBookOpen(15),
        action: () => ctx.openContents(),
      },
      {
        id: 'prev-chapter',
        category: v.cmdCatNavigation,
        label: v.prevChapter,
        subtitle: prev ? (prev.kind === 'contents' ? prev.label : prev.chapter.label) : undefined,
        shortcut: 'Alt+Left',
        keywords: 'previous chapter назад предыдущая глава',
        icon: iconArrowLeft(15),
        disabled: !prev,
        action: () => {
          if (prev) ctx.navigateChapter(prev);
        },
      },
      {
        id: 'next-chapter',
        category: v.cmdCatNavigation,
        label: v.nextChapter,
        subtitle: next ? (next.kind === 'contents' ? next.label : next.chapter.label) : undefined,
        shortcut: 'Alt+Right',
        keywords: 'next chapter вперед следующая глава',
        icon: iconArrowRight(15),
        disabled: !next,
        action: () => {
          if (next) ctx.navigateChapter(next);
        },
      },
      {
        id: 'top',
        category: v.cmdCatNavigation,
        label: v.backToTop,
        keywords: 'top scroll начало наверх',
        icon: iconArrowUp(15),
        disabled: ctx.mode === 'edit',
        action: () => ctx.scrollToTop(),
      }
    );

    const canBrowseBook = Boolean(ctx.bookOpen && !ctx.isExternalDoc);
    items.push(
      ...(canBrowseBook
        ? [
            {
              id: 'book-search',
              category: v.cmdCatBook,
              label: v.bookSearchTitle,
              shortcut: 'Ctrl+Shift+F',
              keywords: 'search find книга поиск',
              icon: iconSearch(15),
              action: () => void ctx.openBookSearch(),
            },
            {
              id: 'toggle-catalog',
              category: v.cmdCatBook,
              label: ctx.catalogOpen ? v.cmdCatalogHide : v.cmdCatalogShow,
              shortcut: 'Ctrl+Shift+L',
              keywords: 'catalog theorems definitions lemmas exercises problems difficulty каталог утверждения теоремы определения задачи сложность',
              icon: iconCatalog(15),
              active: ctx.catalogOpen,
              action: () => ctx.toggleCatalog(),
            },
          ]
        : []),
      {
        id: 'bookmark',
        category: v.cmdCatBook,
        label: isBookmarked ? v.bookmarkRemove.replace(/\s*\(Ctrl\+D\)/, '') : v.bookmarkAdd.replace(/\s*\(Ctrl\+D\)/, ''),
        shortcut: 'Ctrl+D',
        keywords: 'bookmark закладка',
        icon: iconBookmark(15, isBookmarked),
        active: isBookmarked,
        disabled: !ctx.doc || Boolean(ctx.doc.external),
        action: () => ctx.toggleBookmark(),
      },
      {
        id: 'study-mode',
        category: v.cmdCatBook,
        label: ctx.studyMode ? v.studyModeActive : v.studyMode,
        keywords: 'study self check proof спойлер самопроверка',
        icon: iconGraduationCap(15),
        active: ctx.studyMode,
        disabled: libDoc,
        action: () => ctx.toggleStudyMode(),
      },
      {
        id: 'toggle-scratchpad',
        category: v.cmdCatBook,
        label: ctx.scratchpadOpen ? v.cmdScratchpadHide : v.cmdScratchpadShow,
        keywords: 'scratchpad latex draw sketch notes черновик выкладки заметки эскиз',
        icon: iconNotebookPen(15),
        active: ctx.scratchpadOpen,
        disabled: !ctx.doc || ctx.missing || libDoc,
        action: () => ctx.toggleScratchpad(),
      }
    );

    if (canMarkChapter) {
      items.push({
        id: 'toggle-completed',
        category: v.cmdCatBook,
        label: isCompleted ? v.completed : v.markCompleted,
        keywords: 'complete progress изучено глава',
        icon: iconCheckCircle(15, isCompleted),
        active: isCompleted,
        action: () => ctx.toggleChapterCompleted(ctx.doc!.file),
      });
    }

    if (ctx.docAnnotationCount > 0) {
      items.push(
        {
          id: 'notes-expand',
          category: v.cmdCatBook,
          label: v.expandAllNotes,
          keywords: 'notes annotations expand развернуть заметки',
          icon: iconChevronsDown(15),
          disabled: ctx.mode === 'edit',
          action: () => ctx.expandAllNotes(),
        },
        {
          id: 'notes-collapse',
          category: v.cmdCatBook,
          label: v.collapseAllNotes,
          keywords: 'notes annotations collapse свернуть заметки',
          icon: iconChevronsUp(15),
          disabled: ctx.mode === 'edit',
          action: () => ctx.collapseAllNotes(),
        }
      );
    }

    items.push(
      {
        id: 'export-notes',
        category: v.cmdCatBook,
        label: v.exportNotes,
        keywords: 'export markdown notes конспект экспорт',
        icon: iconDownload(15),
        action: () => void ctx.exportStudyNotes(),
      },
      ...(!ctx.webLibrary && ctx.rootPath && !ctx.isExternalDoc
        ? [
            {
              id: 'book-builder',
              category: v.cmdCatBook,
              label: t.authoring.cmdEditBookStructure,
              keywords: 'toc yaml book structure metadata оглавление студия структура книга',
              icon: iconLayers(15),
              action: () => void ctx.openBookBuilder('toc'),
            },
          ]
        : []),
      {
        id: 'print',
        category: v.cmdCatBook,
        label: v.printDoc.replace(/\s*\(Ctrl\+P\)/, ''),
        shortcut: 'Ctrl+P',
        keywords: 'print pdf печать',
        icon: iconPrinter(15),
        disabled: !ctx.doc || ctx.mode === 'edit',
        action: () => void ctx.printDocument(),
      }
    );

    items.push(
      {
        id: 'toggle-sidebar',
        category: v.cmdCatView,
        label: ctx.sidebarOpen ? v.cmdSidebarHide : v.cmdSidebarShow,
        shortcut: 'Ctrl+B',
        keywords: 'sidebar toc панель оглавление',
        icon: iconPanelLeft(15),
        active: ctx.sidebarOpen,
        action: () => ctx.toggleSidebar(),
      },
      {
        id: 'toggle-outline',
        category: v.cmdCatView,
        label: ctx.outlineOpen ? v.cmdOutlineHide : v.cmdOutlineShow,
        keywords: 'outline structure структура',
        icon: iconPanelRight(15),
        active: ctx.outlineOpen,
        disabled: !ctx.doc,
        action: () => ctx.toggleOutline(),
      },
      {
        id: 'zen-mode',
        category: v.cmdCatView,
        label: ctx.zenMode ? v.exitZenMode.replace(/\s*\(Esc \/ F11\)/, '') : v.zenMode.replace(/\s*\(F11\)/, ''),
        shortcut: 'F11',
        keywords: 'zen focus fullscreen фокус',
        icon: ctx.zenMode ? iconMinimize(15) : iconMaximize(15),
        active: ctx.zenMode,
        action: () => ctx.toggleZenMode(),
      },
      {
        id: 'zoom-in',
        category: v.cmdCatView,
        label: v.zoomIn,
        shortcut: 'Ctrl+=',
        keywords: 'zoom scale увеличить шрифт',
        icon: iconZoomIn(15),
        disabled: ctx.readerScale >= ctx.zoomScales[ctx.zoomScales.length - 1],
        action: () => ctx.zoomStep(1),
      },
      {
        id: 'zoom-out',
        category: v.cmdCatView,
        label: v.zoomOut,
        shortcut: 'Ctrl+-',
        keywords: 'zoom scale уменьшить шрифт',
        icon: iconZoomOut(15),
        disabled: ctx.readerScale <= ctx.zoomScales[0],
        action: () => ctx.zoomStep(-1),
      },
      {
        id: 'zoom-reset',
        category: v.cmdCatView,
        label: v.cmdZoomReset,
        shortcut: 'Ctrl+0',
        keywords: 'zoom reset 100 масштаб',
        icon: iconList(15),
        disabled: ctx.readerScale === 100,
        action: () => ctx.zoomTo(100),
      },
      {
        id: 'width-narrow',
        category: v.cmdCatView,
        label: `${v.viewWidth}: ${s.widthNarrow}`,
        keywords: 'width column narrow 60ch ширина узкая колонка',
        icon: iconColumnWidth(15),
        active: ctx.readerWidth === 'narrow',
        action: () => ctx.setReaderWidth?.('narrow'),
      },
      {
        id: 'width-standard',
        category: v.cmdCatView,
        label: `${v.viewWidth}: ${s.widthStandard}`,
        keywords: 'width column standard 76ch ширина стандартная колонка',
        icon: iconColumnWidth(15),
        active: ctx.readerWidth === 'standard',
        action: () => ctx.setReaderWidth?.('standard'),
      },
      {
        id: 'width-wide',
        category: v.cmdCatView,
        label: `${v.viewWidth}: ${s.widthWide}`,
        keywords: 'width column wide full ширина широкая на всю',
        icon: iconColumnWidth(15),
        active: ctx.readerWidth === 'wide',
        action: () => ctx.setReaderWidth?.('wide'),
      }
    );

    if (!ctx.webLibrary && ctx.mode !== 'view') {
      items.push(
        {
          id: 'editor-undo',
          category: v.cmdCatEditor,
          label: v.cmdUndo,
          shortcut: 'Ctrl+Z',
          keywords: 'undo отменить',
          icon: iconCornerUpLeft(15),
          action: () => ctx.editorCommand('undo'),
        },
        {
          id: 'editor-redo',
          category: v.cmdCatEditor,
          label: v.cmdRedo,
          shortcut: 'Ctrl+Shift+Z',
          keywords: 'redo повторить',
          icon: iconRefreshCw(15),
          action: () => ctx.editorCommand('redo'),
        },
        {
          id: 'editor-find',
          category: v.cmdCatEditor,
          label: v.editorToolbar.search,
          shortcut: 'Ctrl+F',
          keywords: 'find editor search поиск',
          icon: iconSearch(15),
          action: () => ctx.runEditorFind(),
        },
        {
          id: 'editor-line-numbers',
          category: v.cmdCatEditor,
          label: v.editorToolbar.lineNumbers,
          keywords: 'line numbers строки',
          icon: iconList(15),
          active: ctx.mdLineNumbers === 'on',
          action: () => ctx.toggleEditorOption('lineNumbers'),
        },
        {
          id: 'editor-word-wrap',
          category: v.cmdCatEditor,
          label: v.editorToolbar.wordWrap,
          keywords: 'word wrap перенос',
          icon: iconWrapText(15),
          active: ctx.mdWordWrap === 'on',
          action: () => ctx.toggleEditorOption('wordWrap'),
        },
        {
          id: 'editor-options',
          category: v.cmdCatEditor,
          label: v.cmdEditorOptions,
          keywords: 'monaco options json настройки редактора опции unicode',
          icon: iconCode(15),
          action: () => ctx.openEditorOptions?.(),
        }
      );
    }
  }

  if (!ctx.webLibrary) {
    items.push({
      id: 'create-book',
      category: v.cmdCatFile,
      label: t.authoring.cmdCreateBook,
      keywords: 'create new book wizard author создать книгу',
      icon: iconPlus(15),
      action: () => void ctx.openCreateBook(),
    });
  }

  items.push({
    id: 'open-book',
    category: v.cmdCatFile,
    label: t.library.open,
    shortcut: 'Ctrl+Shift+G',
    keywords: 'open book library открыть книгу',
    icon: iconFolder(15),
    action: () => void ctx.openBookDialog(),
  });

  items.push({
    id: 'new-file',
    category: v.cmdCatFile,
    label: v.newFile,
    shortcut: ctx.isTauri ? 'Ctrl+N' : 'Alt+N',
    keywords: 'new create markdown note file создать новый файл заметка',
    icon: iconFilePlus(15),
    action: () => void ctx.createNewFile?.(),
  });

  items.push({
    id: 'open-file',
    category: v.cmdCatFile,
    label: v.openFile,
    shortcut: 'Ctrl+Shift+O',
    keywords: 'open markdown file открыть файл',
    icon: iconFileText(15),
    action: () => void ctx.pickMdFile(),
  });

  if (ctx.openCompareWithCurrent) {
    items.push({
      id: 'compare-with-current',
      category: v.cmdCatFile,
      label: t.fileCompare.cmdCompareWithCurrent,
      keywords: 'compare diff current file сравнить текущий различия diff',
      icon: iconGitCompare(15),
      disabled: !onBook || !ctx.doc,
      action: () => void ctx.openCompareWithCurrent?.(),
    });
  }

  if (ctx.openCompareTwoFiles) {
    items.push({
      id: 'compare-two-files',
      category: v.cmdCatFile,
      label: t.fileCompare.cmdCompareTwoFiles,
      keywords: 'compare diff two files сравнить два файла различия diff',
      icon: iconGitCompare(15),
      action: () => void ctx.openCompareTwoFiles?.(),
    });
  }

  // shelf → reading area without opening a book or file: only offered off the
  // book screen, where it is the direct way back to the reader workspace
  if (!onBook) {
    items.push({
      id: 'open-reading-area',
      category: v.cmdCatFile,
      label: v.readingArea,
      keywords: 'reading area reader workspace shelf book область чтения ридер полка',
      icon: iconBookOpen(15),
      action: () => void ctx.openReadingArea?.(),
    });
  }

  if (!ctx.webLibrary) {
    items.push(
      {
        id: 'choose-books-dir',
        category: v.cmdCatFile,
        label: t.library.chooseFolder,
        keywords: 'books folder папка книг',
        icon: iconFolderOpen(15),
        action: () => void ctx.pickBooksDir(),
      },
      {
        id: 'check-demo-updates',
        category: v.cmdCatFile,
        label: t.library.cmdUpdateDemoBooks,
        keywords: 'update starter demo guide books обновить книги руководство базовые',
        icon: iconDownload(15),
        action: () => void ctx.checkDemoUpdates?.(),
      }
    );
  }

  if (ctx.isTauri && ctx.rootPath) {
    items.push({
      id: 'reveal-book',
      category: v.cmdCatFile,
      label: v.revealBookFolder,
      keywords: 'explorer finder папка проводник',
      icon: iconFolderOpen(15),
      action: () => void ctx.revealBookDir(),
    });
  }

  if (onBook) {
    items.push({
      id: 'close-book',
      category: v.cmdCatFile,
      label: v.closeBook,
      shortcut: 'Ctrl+W',
      keywords: 'close book library start закрыть книгу',
      icon: iconLogOut(15),
      action: () => ctx.closeBook(),
    });
  }

  items.push({
    id: 'duplicate-window',
    category: v.cmdCatFile,
    label: v.duplicateWindow,
    shortcut: 'Ctrl+Shift+D',
    keywords: 'window duplicate new open окно дублировать новое',
    icon: iconCopy(15),
    action: () => ctx.duplicateWindow(),
  });

  items.push({
    id: 'reload-window',
    category: v.cmdCatFile,
    label: v.cmdReload,
    shortcut: ctx.isTauri ? 'Ctrl+R' : undefined,
    keywords: 'reload refresh обновить',
    icon: iconRefreshCw(15),
    action: () => ctx.reloadWindow(),
  });

  if (ctx.isTauri) {
    items.push({
      id: 'quit-app',
      category: v.cmdCatFile,
      label: v.cmdQuit,
      shortcut: 'Ctrl+Q',
      keywords: 'quit exit выход',
      icon: iconLogOut(15),
      action: () => void ctx.quitApp(),
    });
  }

  const themeEntries: { id: ThemeMode; label: string }[] = [
    { id: 'dark', label: s.themeDark },
    { id: 'light', label: s.themeLight },
    { id: 'high-contrast', label: s.themeHighContrast },
    { id: 'cyberpunk', label: s.themeCyberpunk },
    { id: 'matrix', label: s.themeMatrix },
    { id: 'barbie', label: s.themeBarbie },
  ];

  items.push(
    {
      id: 'toggle-ai',
      category: t.ai.cmdCategory,
      label: t.ai.cmdToggle,
      shortcut: 'Alt+A',
      keywords: 'ai assistant chat summarize explain ИИ помощник саммари пересказ',
      icon: iconSparkles(15),
      active: Boolean(ctx.aiOpen),
      action: () => ctx.toggleAi?.(),
    },
    ...(onBook
      ? [
          {
            id: 'ai-summarize',
            category: t.ai.cmdCategory,
            label: t.ai.cmdSummarize,
            keywords: 'ai summarize summary tldr ИИ саммаризация пересказ резюме',
            icon: iconSparkles(15),
            disabled: !ctx.doc || ctx.missing,
            action: () => ctx.runAiAction?.('summarize'),
          },
          {
            id: 'ai-explain',
            category: t.ai.cmdCategory,
            label: t.ai.cmdExplain,
            keywords: 'ai explain simplify clarity ИИ объяснить проще пояснить',
            icon: iconSparkles(15),
            disabled: !ctx.doc || ctx.missing,
            action: () => ctx.runAiAction?.('explain'),
          },
          ...(canEdit
            ? [
                {
                  id: 'ai-rewrite-diff',
                  category: t.ai.cmdCategory,
                  label: t.ai.cmdRewriteDiff,
                  keywords: 'ai rewrite improve diff compare latex proof ИИ улучшить переписать сравнить правка',
                  icon: iconGitCompare(15),
                  disabled: !ctx.doc || ctx.missing,
                  action: () => ctx.runAiRewriteDiff?.(),
                },
              ]
            : []),
        ]
      : []),
    {
      id: 'ai-settings',
      category: t.ai.cmdCategory,
      label: t.ai.cmdSettings,
      keywords: 'ai provider settings endpoint model openai ollama ИИ настройки модель провайдер',
      icon: iconSettings(15),
      action: () => ctx.openAiSettings?.(),
    },
    {
      id: 'toggle-whiteboard',
      category: v.cmdCatView,
      label: ctx.whiteboardOpen ? v.cmdWhiteboardHide : v.cmdWhiteboardShow,
      shortcut: 'Alt+B',
      keywords: 'whiteboard board slides latex draw geometry доска слайды рисование формулы',
      icon: iconPresentation(15),
      active: ctx.whiteboardOpen,
      action: () => ctx.toggleWhiteboard(),
    },
    {
      id: 'settings',
      category: v.cmdCatAppearance,
      label: v.settings,
      shortcut: 'Ctrl+,',
      keywords: 'settings preferences theme настройки',
      icon: iconSettings(15),
      action: () => ctx.openSettings(),
    },
    ...(!ctx.webLibrary && ctx.openPandocImport
      ? [
          {
            id: 'pandoc-import',
            category: v.cmdCatFile,
            label: t.pandoc.menuImport,
            keywords: 'pandoc import docx epub latex html odt rtf импорт конвертация',
            icon: iconUpload(15),
            action: () => ctx.openPandocImport?.(),
          },
        ]
      : []),
    ...(!ctx.webLibrary && ctx.openPandocExport
      ? [
          {
            id: 'pandoc-export',
            category: v.cmdCatFile,
            label: t.pandoc.menuExport,
            keywords: 'pandoc export docx epub latex html odt rtf экспорт конвертация',
            icon: iconDownload(15),
            disabled: !ctx.doc && !ctx.bookOpen,
            action: () => ctx.openPandocExport?.(),
          },
        ]
      : []),
    ...(ctx.openShortcuts
      ? [
          {
            id: 'shortcuts',
            category: v.cmdCatAppearance,
            label: t.shortcuts.title,
            shortcut: '?',
            keywords: 'shortcuts hotkeys keyboard help cheat sheet клавиши шорткаты справка',
            icon: iconCommand(15),
            action: () => ctx.openShortcuts?.(),
          },
        ]
      : []),
    {
      id: 'toggle-lang',
      category: v.cmdCatAppearance,
      label: v.cmdSwitchLang,
      subtitle: ctx.currentLang === 'ru' ? 'RU → EN' : 'EN → RU',
      keywords: 'language english russian язык',
      icon: iconGlobe(15),
      action: () => ctx.setLanguage(ctx.currentLang === 'ru' ? 'en' : 'ru'),
    },
    ...themeEntries.map((entry) => ({
      id: `theme-${entry.id}`,
      category: v.cmdCatAppearance,
      label: `${v.cmdThemePrefix}: ${entry.label}`,
      keywords: `theme ${entry.id} ${entry.label} тема`,
      icon: iconContrast(15),
      active: ctx.theme === entry.id,
      action: () => ctx.setTheme(entry.id),
    }))
  );

  if (onBook && ctx.toc) {
    for (const part of ctx.toc.parts) {
      for (const ch of part.chapters) {
        items.push({
          id: `chapter-${ch.id}`,
          category: v.cmdCatChapters,
          label: ch.label,
          subtitle: part.label,
          keywords: `${ch.file} ${part.label}`,
          icon: iconFileText(15),
          active: ctx.activeChapterId === ch.id,
          action: () => ctx.openDoc(ch),
        });
      }
    }
  }

  return items;
}