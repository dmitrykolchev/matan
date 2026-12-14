import { LitElement, html, nothing } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import { createRef, ref } from 'lit/directives/ref.js';
import { store } from '../../state/store';
import { getTranslation } from '../../i18n';
import type { TranslationType } from '../../i18n';
import { bookTitle, headingSlug, parseContents, plainHeadingText, sectionDepth, stableBookKey, Toc, TocChapter, TocSection } from '../../domain/toc';
import { tocFromYaml } from '../../domain/toc-yaml';
import {
  buildAnnotationDocKey,
  countChapterAnnotations,
  createAnnotationId,
  legacyAnnotationDocKey,
  loadAnnotations,
  normalizeAnnotationCategory,
  saveAnnotations,
  type AnnotationAnchorRequest,
  type AnnotationCategory,
  type TextAnnotation,
} from '../../domain/annotations';
import {
  buildStudyNotesMarkdown,
  createBookmarkId,
  loadBookmarks,
  saveBookmarks,
  type BookBookmark,
} from '../../domain/bookmarks';
import {
  completedKey,
  collapsedChaptersKey,
  collapsedPartsKey,
  externalScrollKey,
  lastFileKey,
  migrateBookKeyStorage,
  migrateLegacyBookKeys,
  readCompletedSet,
  readLastOpenedMap,
  recordBookOpened,
  scrollKey,
} from '../../domain/book-storage';
import { parseMarkdownBlocks, MarkdownBlock } from '../common/markdown';
import {
  changeOpenFile,
  chooseBookRoot,
  chooseBooksDir,
  chooseMdFile,
  confirmWindowClose,
  fetchAppVersion,
  fetchBooks,
  fetchConfig,
  fetchDemoAsked,
  fetchOpenFiles,
  fetchUpdateCheck,
  importLocalZipBook,
  inspectDroppedPath,
  isTauri,
  onAppShortcut,
  onCloseRequested,
  onDropPaths,
  onOpenMdFile,
  openReleases,
  quitApp,
  readAny,
  readBookFile,
  readBookMeta,
  listBookMarkdown,
  readFile,
  removeBook,
  revealBookDir,
  saveBookImage,
  saveTextFile,
  setBookRoot,
  setBooksDir,
  setDemoAsked,
  setDirtyState,
  setUpdateCheck,
  startupFile,
  writeAny,
  writeBookFile,
  writeFile,
} from '../../domain/api';
import type { BookEntry, OpenFile } from '../../domain/api';
import { clearBookImageCache, coverUrl, resolveImages } from '../../domain/book-images';
import { emptyMeta, parseBookMeta, serializeBookMeta } from '../../domain/book-meta';
import type { BookMeta } from '../../domain/book-meta';
import {
  analyzeMarkdownDocument,
  buildBookCatalog,
  buildBookRefIndex,
  searchBookFiles,
  type BookCatalogEntry,
  type BookFileContent,
  type BookRefEntry,
  type BookSearchMatch,
  type DocumentStats,
} from '../../domain/book-tools';
import { loadDemoBooks } from '../../domain/demo-books';
import { compareVersions, DAY_MS, fetchLatestRelease } from '../../domain/update';
import { type NavEntrySource, type NavHistoryEntry, isSameNavLocation, NavHistoryStack } from '../../domain/nav-history';
import {
  decodeWebNavHash,
  encodeWebNavHash,
  isWebNavSnapshot,
  webNavSnapshotFromEntry,
  webNavStateNavIndex,
  type WebNavSnapshot,
} from '../../domain/web-nav';
import { isLocalZipWebRoot, isWebLibraryRoot } from '../../domain/web-library-storage';
import { formatParentDir, pickNextAfterClose, sidebarHeaderKind } from '../../domain/open-files';
import {
  buildScratchpadDraftKey,
  extractDocumentTargets,
  pickNearestTargetLine,
  type ScratchpadTarget,
} from '../../domain/scratchpad';
import type { BookImportDetail, BookOpenDetail, ViewerOpenBookDialog } from './viewer-open-book-dialog';
import type {
  BookCreatedDetail,
  CreateBookStateDetail,
  ViewerCreateBookDialog,
} from './viewer-create-book-dialog/viewer-create-book-dialog';
import type {
  BookBuilderStateDetail,
  BookStructureSavedDetail,
  ViewerBookBuilderDialog,
} from './viewer-book-builder-dialog/viewer-book-builder-dialog';
import {
  iconAlertTriangle,
  iconArrowLeft,
  iconArrowRight,
  iconArrowUp,
  iconBookmark,
  iconBookOpen,
  iconCatalog,
  iconCheck,
  iconCheckCircle,
  iconChevronDown,
  iconChevronRight,
  iconChevronsDown,
  iconChevronsUp,
  iconCode,
  iconColumns,
  iconCommand,
  iconContrast,
  iconCornerUpLeft,
  iconDownload,
  iconEdit,
  iconEye,
  iconFileCheck,
  iconFileText,
  iconFolder,
  iconFolderOpen,
  iconGlobe,
  iconGraduationCap,
  iconHelpCircle,
  iconImage,
  iconInfo,
  iconLayers,
  iconLineChart,
  iconLink,
  iconList,
  iconLogOut,
  iconMaximize,
  iconMessageSquare,
  iconMinimize,
  iconMoreHorizontal,
  iconNotebookPen,
  iconPanelLeft,
  iconPanelRight,
  iconPlus,
  iconPrinter,
  iconQuote,
  iconRefreshCw,
  iconSave,
  iconSearch,
  iconSeparator,
  iconSettings,
  iconStar,
  iconTable,
  iconTrash,
  iconWrapText,
  iconX,
  iconZoomIn,
  iconZoomOut,
} from '../common/icons';
import '../common/app-markdown/app-markdown';
import type { AppMarkdown } from '../common/app-markdown/app-markdown';
import '../common/app-code-editor/app-code-editor';
import type { AppCodeEditor, CodeEditorImagePasteDetail } from '../common/app-code-editor/app-code-editor';
import '../common/app-button/app-button';
import '../common/app-toolbar/app-toolbar';
import '../common/app-toolbar-button/app-toolbar-button';
import '../common/app-toolbar-separator/app-toolbar-separator';
import type { MenuItemSelectDetail } from '../common/app-menu-item/app-menu-item';
import '../common/app-menu/app-menu';
import '../common/app-menu-header/app-menu-header';
import '../common/app-menu-divider/app-menu-divider';
import '../common/app-menu-item/app-menu-item';
import '../common/app-modal/app-modal';
import '../common/app-command-palette/app-command-palette';
import type { CommandPaletteItem } from '../common/app-command-palette/app-command-palette';
import '../common/app-progress-bar/app-progress-bar';
import '../common/app-input/app-input';
import type { InputChangeDetail } from '../common/app-input/app-input';
import './viewer-settings-panel';
import './viewer-open-book-dialog';
import './viewer-create-book-dialog/viewer-create-book-dialog';
import './viewer-book-builder-dialog/viewer-book-builder-dialog';
import './viewer-book-catalog/viewer-book-catalog';
import type {
  CatalogJumpDetail,
  CatalogOpenRefDetail,
  ViewerBookCatalog,
} from './viewer-book-catalog/viewer-book-catalog';
import './viewer-unsaved-dialog';
import './viewer-remove-book-dialog';
import './viewer-web-welcome/viewer-web-welcome';
import type { WelcomeBookTile } from './viewer-web-welcome/viewer-web-welcome';
import './viewer-scratchpad/viewer-scratchpad';
import type { ScratchpadSaveDetail } from './viewer-scratchpad/viewer-scratchpad';
import baseStyles from '../../styles/base.css';
import styles from './app-viewer.css';

// text-zoom set and step are the canonical reader values from BusinessUI app-blog:
// Zoom In / Out step by 5% between the preset bounds, the menu lists the fixed
// preset factors as checkable items
const ZOOM_SCALES = [90, 100, 110, 125, 150, 175, 200];
const ZOOM_STEP = 5;

const ZOOM_KEY = 'matanviewer_zoom';
const LAYOUT_KEY = 'matanviewer_layout_v1';
const STUDY_MODE_KEY = 'matanviewer_studymode';
const LIBRARY_SORT_KEY = 'matanviewer_library_sort_v1';
// editor view options (line numbers / word wrap) toggle from the editor toolbar
// settings menu; they persist like the reader zoom
const MDOPTS_KEY = 'matanviewer_mdopts';

type LibrarySort = 'recent' | 'title' | 'progress';

// the opened document: a book file (path relative to the book root) or a file the
// reader picked outside the book (external, an absolute path)
interface OpenDoc {
  id: string;
  label: string;
  file: string;
  external?: boolean;
}

// topic outline entry: a heading block in document order
interface OutlineItem {
  level: number;
  label: string;
  line?: number;
}

type NavTarget =
  | { kind: 'contents'; label: string }
  | { kind: 'chapter'; chapter: TocChapter };

// one start-screen tile: a book of the library with what the tile shows — the
// cover read through the file API (a data: URL), the title and the authors of the
// metadata, the number of chapters, reading progress, and whether the app is pointed at it
interface BookTile {
  name: string;
  root: string;
  current: boolean;
  cover: string;
  title: string;
  authors: string;
  chapters: number;
  doneChapters: number;
  progressPct: number;
  lastOpenedAt: number;
  bookKey: string;
  meta: BookMeta;
}

function computeBookKey(
  metaTitle: string,
  contentsText: string,
  parsedToc: Toc | null,
  rootPath: string
): string {
  if (!parsedToc) return stableBookKey(rootPath, []);
  const title = metaTitle || bookTitle(contentsText) || parsedToc.title;
  const files = parsedToc.parts.flatMap((p) => p.chapters.map((c) => c.file));
  return stableBookKey(title, files);
}

/**
 * Viewer shell: sidebar with the parsed book TOC (part labels and chapter
 * links — headings below chapter level belong to the document outline rail),
 * preview rendered by app-markdown, editing through app-code-editor (Monaco,
 * markdown) with the canonical BusinessUI markdown toolbar, zoom controls
 * identical to the BusinessUI blog reader, and the full BusinessUI theme system
 * (all six themes, accents, presets, density).
 */
// the stable identity of a TOC section row: its number when it has one, else the
// exact title of the special item, else the row label
function tocSectionKey(sec: TocSection): string {
  return sec.number ?? sec.title ?? sec.label;
}

// map Latin and non-Latin keyboard layouts consistently via e.code
function shortcutChar(e: KeyboardEvent): string {
  if (/^Key[A-Z]$/.test(e.code)) return e.code.slice(3).toLowerCase();
  if (/^Digit[0-9]$/.test(e.code)) return e.code.slice(5);
  if (e.code === 'Comma') return ',';
  if (e.code === 'Equal' || e.code === 'NumpadAdd') return '=';
  if (e.code === 'Minus' || e.code === 'NumpadSubtract') return '-';
  if (e.code === 'Numpad0') return '0';
  return e.key.toLowerCase();
}

@customElement('app-viewer')
export class AppViewer extends LitElement {
  @state() private toc: Toc | null = null;
  @state() private doc: OpenDoc | null = null;
  @state() private previewContent = '';
  @state() private editorValue = '';
  @state() private dirty = false;
  @state() private missing = false;
  @state() private mode: 'view' | 'split' | 'edit' = 'view';
  @state() private sidebarOpen = true;
  @state() private outlineOpen = true;
  @state() private zenMode = false;
  @state() private mobileViewport = false;
  @state() private mobileMenuOpen = false;
  @state() private sidebarWidth = 300;
  @state() private outlineWidth = 250;
  @state() private splitRatio = 0.5;
  @state() private resizingKind: 'sidebar' | 'outline' | 'split' | null = null;
  @state() private readerScale = 100;
  @state() private settingsOpen = false;
  @state() private confirmOpen = false;
  @state() private activeChapterId: string | null = null;
  // editor view options, toggled from the editor toolbar settings menu
  @state() private mdLineNumbers: 'on' | 'off' = 'off';
  @state() private mdWordWrap: 'on' | 'off' = 'on';
  @state() private activeHeadingIndex = 0;
  @state() private rootFound = true;
  @state() private rootPath = '';
  // the books library: the folder the library lives in and the books in it,
  // plus the GitHub import dialog
  @state() private booksDir = '';
  @state() private books: BookEntry[] = [];
  // the metadata of the open book (book.yaml of its folder), for the topbar title
  @state() private bookMeta: BookMeta = emptyMeta();
  // the metadata card: a tile whose book.yaml the reader opened via the info control
  @state() private metaOpen = false;
  @state() private metaTile: BookTile | null = null;
  @state() private metaEditMode = false;
  @state() private metaDraft: BookMeta = emptyMeta();
  @state() private metaAuthorsText = '';
  @state() private metaCategoriesText = '';
  @state() private metaTagsText = '';
  @state() private metaSaving = false;
  // the book whose removal from the library the reader is asked to confirm
  @state() private removeOpen = false;
  @state() private removeName = '';
  @state() private removeRoot = '';
  // first launch: the app asks once whether to import the demo books of the
  // repository (folder examples/); the answer is kept in settings
  @state() private demoOpen = false;
  @state() private demoBusy = false;
  @state() private demoDone = 0;
  @state() private demoTotal = 0;
  @state() private demoStatus = '';
  @state() private demoKind: 'info' | 'ok' | 'error' = 'info';
  // release updates: the version of the running app, the latest release of the
  // repository, the time of the last check (unix ms), and what that check found;
  // GitHub is asked at startup only when a day has passed since the last check
  @state() private appVersion = '0.0.0';
  @state() private latestVersion = '';
  @state() private updateCheckedAt = 0;
  @state() private updateState: 'idle' | 'latest' | 'new' | 'fail' = 'idle';
  @state() private updateOpen = false;
  // the app is on the start screen (the library tiles) or reading a book
  @state() private screen: 'start' | 'book' = 'start';
  // the tiles of the start screen: the library books with the cover, the title and
  // the chapter count read from the book folder
  @state() private tiles: BookTile[] = [];
  @state() private libraryFilter = '';
  @state() private librarySort: LibrarySort = 'recent';
  // the category the library is filtered by ('' shows every book); the choice is
  // not persisted — the set of categories belongs to the current library
  @state() private libraryCategory = '';
  // the last book switch result, shown under the switcher for a few seconds

  // the «Открыть книгу» dialog (GitHub URL, book folder path, or Web Library catalog)
  @state() private bookOpen = false;
  @state() private webLibrary = false;
  // authoring mode dialogs: create new book wizard & TOC/metadata studio
  @state() private createBookOpen = false;
  @state() private createBookCanSubmit = false;
  @state() private createBookBusy = false;
  @state() private bookBuilderOpen = false;
  @state() private bookBuilderTab: 'toc' | 'meta' = 'toc';
  @state() private bookBuilderCanSave = false;
  @state() private bookBuilderBusy = false;
  // the files the reader opened with the dialog (absolute paths), kept by the shell
  @state() private openFiles: OpenFile[] = [];
  @state() private filesCollapsed = false;
  // the path dialog of the browser dev mode: there is no system file picker
  @state() private pathOpen = false;
  @state() private pathValue = '';
  @state() private showBackToTop = false;
  @state() private tocFilter = '';
  @state() private collapsedParts: string[] = [];
  @state() private collapsedChapters: string[] = [];
  @state() private notice = '';
  @state() private diagIndex = 0;
  private noticeTimer: number | null = null;
  // the stable per-book key (title + chapter files hash): reader data persists
  // under it, so moving the book folder does not orphan annotations and progress
  private bookKey = '';
  @state() private lightbox: { src: string; alt: string } | null = null;
  @state() private studyMode = false;
  @state() private searchOpen = false;
  @state() private searchQuery = '';
  @state() private searchResults: BookSearchMatch[] = [];
  @state() private searchingBook = false;
  @state() private catalogOpen = false;
  @state() private catalogLoading = false;
  @state() private bookCatalog: BookCatalogEntry[] = [];
  @state() private refEntry: BookRefEntry | null = null;
  @state() private refMissingKey: string | null = null;
  @state() private hoverRef: {
    entry: BookRefEntry;
    x: number;
    y: number;
    above: boolean;
    maxH: number;
    key: string;
  } | null = null;
  @state() private scratchpadOpen = false;
  @state() private scratchpadDock: 'side' | 'bottom' = 'side';
  @state() private scratchpadTargets: ScratchpadTarget[] = [];
  @state() private scratchpadSuggestedLine: number | null = null;
  @state() private completedChapters: string[] = [];
  @state() private knownRefKeys: Set<string> = new Set();
  @state() private docAnnotations: TextAnnotation[] = [];
  @state() private chapterAnnCounts: Record<string, number> = {};
  @state() private notesSearch = '';
  @state() private notesCategoryFilter: 'all' | AnnotationCategory = 'all';
  @state() private bookmarks: BookBookmark[] = [];
  @state() private railTab: 'outline' | 'notes' | 'bookmarks' = 'outline';
  @state() private dragOver = false;
  @state() private commandPaletteOpen = false;
  @state() private justSaved = false;
  @state() private navCanBack = false;
  @state() private navCanForward = false;
  @state() private navBackLabel = '';
  @state() private navForwardLabel = '';
  @state() private annotationModal: {
    editingId: string | null;
    anchor: AnnotationAnchorRequest;
    category: AnnotationCategory;
    markdown: string;
    tab: 'write' | 'preview';
  } | null = null;
  private annTextareaRef = createRef<HTMLTextAreaElement>();
  private imageInputRef = createRef<HTMLInputElement>();
  private mdFileInputRef = createRef<HTMLInputElement>();
  private openDialogRef = createRef<ViewerOpenBookDialog>();
  private createBookDialogRef = createRef<ViewerCreateBookDialog>();
  private bookBuilderDialogRef = createRef<ViewerBookBuilderDialog>();
  private catalogRef = createRef<ViewerBookCatalog>();
  private shortcutTimestamps = new Map<string, number>();
  private browserLocalFiles = new Map<string, { name: string; content: string }>();

  private currentLang = store.customization.language;
  private contentsFile = 'contents.md';
  private tocFile = 'toc.yaml';
  private bookFilesCache: BookFileContent[] | null = null;
  private bookFilesRoot = '';
  private bookRefIndex: Map<string, BookRefEntry[]> = new Map();
  // the pending switch behind the unsaved-changes dialog: a chapter, contents
  // (chapter: null), a book-relative file (bookFile), a book from the library (bookRoot),
  // a picked file (mdPath), closing the book (close), or closing the window (quit)
  private openPending: {
    chapter: TocChapter | null;
    bookFile?: string;
    anchor?: string;
    line?: number;
    scrollTop?: number;
    navSource?: NavEntrySource;
    navTargetLabel?: string;
    historyTargetIndex?: number;
    bookRoot?: string;
    openFirstChapter?: boolean;
    // the place a web history state points at, carried through the dialog when
    // the switch lands on another book
    webNavTarget?: WebNavSnapshot;
    mdPath?: string;
    // open a shell-launched file in focus mode behind the unsaved-changes dialog
    mdZen?: boolean;
    close?: boolean;
    quit?: boolean;
    // taking the current book out of the list behind the unsaved-changes dialog
    removeRoot?: string;
  } | null = null;
  private navHistory = new NavHistoryStack();
  private isRestoringHistory = false;
  private programmaticScrollDepth = 0;
  private scrollHistorySuppressUntil = 0;
  private hasScrolledSinceNav = false;
  private smoothScrollEndCleanup: (() => void) | null = null;
  private spyHistoryTimer: number | null = null;
  private pendingSpyIdx: number | null = null;
  // web build: the navigation stack is mirrored into the browser history, the
  // flags coordinate the startup deep link, a popstate-driven open and the
  // unsaved-changes dialog behind it
  private webNavReady = false;
  private webNavInitialNav = false;
  private webNavMutePush = false;
  private applyingWebNav = false;
  private openMdListenerReady: Promise<void> = Promise.resolve();
  // the content currently on disk: the editor buffer is dirty when it differs,
  // so a programmatic setValue (open, save, discard) never marks the document
  // unsaved — Monaco fires change on the load of a missing file too
  private savedContent = '';
  private previewTimer: number | null = null;
  private justSavedTimer: number | null = null;
  private scrollSaveTimer: number | null = null;
  private hoverShowTimer: number | null = null;
  private hoverHideTimer: number | null = null;
  private scratchpadTrackRaf: number | null = null;
  private syncLock: 'editor' | 'preview' | null = null;
  private syncUnlockFrame: number | null = null;
  private resizeCleanup: (() => void) | null = null;
  private mobileMediaQuery: MediaQueryList | null = null;
  private unsubscribe?: () => void;
  // the preview pane is the outline scroll-spy scroller
  private previewPane: HTMLElement | null = null;
  private cachedOutlineSource = '';
  private cachedOutline: OutlineItem[] = [];
  private cachedStatsSource = '';
  private cachedStats: DocumentStats | null = null;

  static styles = [baseStyles, styles];

  private isDocScrolling(): boolean {
    return this.screen === 'book' && this.mode === 'view' && (this.mobileViewport || this.zenMode);
  }

  private useDocScrollRoot(): boolean {
    return this.isDocScrolling() || (this.screen === 'start' && this.mobileViewport);
  }

  private getStickyTopOffset(): number {
    if (!this.isDocScrolling() || this.zenMode) return 0;
    const topbar = this.shadowRoot?.querySelector('.topbar') as HTMLElement | null;
    const h = topbar ? Math.round(topbar.getBoundingClientRect().height) : 52;
    return h > 0 ? h : 52;
  }

  private syncDocScrollClasses() {
    const useDoc = this.useDocScrollRoot();
    document.documentElement.classList.toggle('is-doc-scroll', useDoc);
    this.classList.toggle('is-doc-scroll', useDoc);
    this.classList.toggle('is-zen', this.zenMode && this.screen === 'book');
    this.classList.toggle('is-mobile-zen', this.mobileViewport && this.zenMode && this.screen === 'book');
    const hasMobileDrawer =
      this.mobileViewport &&
      (this.mobileMenuOpen ||
        (this.screen === 'book' &&
          !this.zenMode &&
          (this.sidebarOpen || this.outlineOpen || this.catalogOpen || this.scratchpadOpen)));
    document.documentElement.classList.toggle('has-mobile-drawer', hasMobileDrawer);

    const stickyTop = this.isDocScrolling() && !this.zenMode ? `${this.getStickyTopOffset()}px` : '0px';
    this.style.setProperty('--reader-sticky-top', stickyTop);
    document.documentElement.style.setProperty('--reader-sticky-top', stickyTop);
  }

  private getScrollTop(): number {
    if (this.isDocScrolling()) {
      return Math.max(0, window.scrollY || document.documentElement.scrollTop || 0);
    }
    return this.previewPane?.scrollTop ?? 0;
  }

  private getScrollMax(): number {
    if (this.isDocScrolling()) {
      const se = document.scrollingElement || document.documentElement;
      return Math.max(0, se.scrollHeight - window.innerHeight);
    }
    const pane = this.previewPane;
    return pane ? Math.max(0, pane.scrollHeight - pane.clientHeight) : 0;
  }

  private setScrollTop(top: number, smooth = false) {
    if (this.mode === 'edit') return;
    if (this.isDocScrolling()) {
      window.scrollTo({ top: Math.max(0, top), behavior: smooth ? 'smooth' : 'auto' });
      return;
    }
    this.previewPane?.scrollTo({ top: Math.max(0, top), behavior: smooth ? 'smooth' : 'auto' });
  }

  private handleWindowScroll = () => {
    if (this.isDocScrolling()) {
      this.handlePreviewScroll();
    }
  };

  private handleWindowResize = () => {
    this.syncDocScrollClasses();
    if (this.screen === 'book' && this.mode !== 'edit' && this.previewPane) {
      this.updateReadingProgress();
      this.observeHeadings();
    }
  };

  private handleMobileMediaChange = (e: MediaQueryListEvent) => {
    const nextMobile = e.matches;
    if (nextMobile === this.mobileViewport) return;
    const prevTop = this.screen === 'book' && this.mode === 'view' ? this.getScrollTop() : 0;
    this.mobileViewport = nextMobile;
    if (nextMobile) {
      this.sidebarOpen = false;
      this.outlineOpen = false;
      this.catalogOpen = false;
      this.scratchpadOpen = false;
      this.mobileMenuOpen = false;
      this.clearHoverPreview();
    } else {
      this.mobileMenuOpen = false;
      try {
        const layout = JSON.parse(localStorage.getItem(LAYOUT_KEY) ?? '{}') as {
          sidebarOpen?: boolean;
          outlineOpen?: boolean;
          scratchpadOpen?: boolean;
          scratchpadDock?: string;
        };
        this.sidebarOpen = typeof layout.sidebarOpen === 'boolean' ? layout.sidebarOpen : true;
        this.outlineOpen = typeof layout.outlineOpen === 'boolean' ? layout.outlineOpen : true;
        this.scratchpadOpen = typeof layout.scratchpadOpen === 'boolean' ? layout.scratchpadOpen : false;
        if (layout.scratchpadDock === 'side' || layout.scratchpadDock === 'bottom') {
          this.scratchpadDock = layout.scratchpadDock;
        }
      } catch {
        this.sidebarOpen = true;
        this.outlineOpen = true;
        this.scratchpadOpen = false;
      }
    }
    this.syncDocScrollClasses();
    if (this.screen === 'book' && this.mode === 'view' && prevTop > 0) {
      void this.updateComplete.then(() => {
        requestAnimationFrame(() => this.setScrollTop(prevTop));
      });
    }
  };

  private closeMobileOverlays() {
    if (!this.mobileViewport) {
      this.mobileMenuOpen = false;
      return;
    }
    this.sidebarOpen = false;
    this.outlineOpen = false;
    this.catalogOpen = false;
    this.scratchpadOpen = false;
    this.mobileMenuOpen = false;
  }

  private toggleMobileMenu() {
    const next = !this.mobileMenuOpen;
    if (next && this.mobileViewport) {
      this.sidebarOpen = false;
      this.outlineOpen = false;
      this.catalogOpen = false;
      this.scratchpadOpen = false;
    }
    this.mobileMenuOpen = next;
  }

  private setDirty(dirty: boolean) {
    if (dirty && this.justSaved) {
      this.justSaved = false;
      if (this.justSavedTimer !== null) {
        window.clearTimeout(this.justSavedTimer);
        this.justSavedTimer = null;
      }
    }
    if (this.dirty === dirty) return;
    this.dirty = dirty;
    setDirtyState(dirty);
  }

  private flashJustSaved() {
    this.justSaved = true;
    if (this.justSavedTimer !== null) window.clearTimeout(this.justSavedTimer);
    this.justSavedTimer = window.setTimeout(() => {
      this.justSaved = false;
      this.justSavedTimer = null;
    }, 2200);
  }

  protected willUpdate(changed: Map<string, unknown>) {
    if (changed.has('previewContent')) {
      this.scratchpadTargets = extractDocumentTargets(this.previewContent);
    }
    if (changed.has('doc') || changed.has('screen')) {
      this.clearHoverPreview();
      this.scratchpadSuggestedLine = null;
    }
  }

  protected updated(changed: Map<string, unknown>) {
    this.style.setProperty('--sidebar-width', `${this.sidebarWidth}px`);
    this.style.setProperty('--outline-width', `${this.outlineWidth}px`);
    this.style.setProperty('--split-ratio', `${this.splitRatio}`);
    this.syncDocScrollClasses();

    if (changed.has('screen') && this.screen === 'start' && window.scrollY > 0) {
      window.scrollTo(0, 0);
    }

    // the pane is re-created when the display mode changes (view ⇄ split ⇄ edit), and
    // app-markdown replaces its heading elements when the content changes; the
    // scroll-spy observer is rebuilt in both cases, never on a scroll event
    const root = this.shadowRoot as ShadowRoot | null;
    const pane = (root?.querySelector('.preview-pane') as HTMLElement | null) ?? null;
    const paneChanged = pane !== this.previewPane;
    if (paneChanged) {
      this.clearSmoothScrollTail();
      if (this.previewPane) {
        this.previewPane.removeEventListener('scroll', this.handlePreviewScroll);
      }
    }
    this.previewPane = pane;
    if (paneChanged && pane) {
      pane.addEventListener('scroll', this.handlePreviewScroll, { passive: true });
    }
    if (paneChanged || changed.has('previewContent') || changed.has('mobileViewport') || changed.has('zenMode')) {
      void this.watchHeadings();
      this.updateReadingProgress();
    }
    if (changed.has('activeHeadingIndex') || paneChanged) {
      const activeOutline = root?.querySelector('.outline-item.is-active') as HTMLElement | null;
      activeOutline?.scrollIntoView({ block: 'nearest' });
    }
  }

  connectedCallback() {
    super.connectedCallback();
    const storedZoom = Number(localStorage.getItem(ZOOM_KEY));
    if (ZOOM_SCALES.includes(storedZoom)) this.readerScale = storedZoom;
    this.studyMode = localStorage.getItem(STUDY_MODE_KEY) === '1';
    const storedSort = localStorage.getItem(LIBRARY_SORT_KEY);
    if (storedSort === 'recent' || storedSort === 'title' || storedSort === 'progress') {
      this.librarySort = storedSort;
    }
    try {
      const layout = JSON.parse(localStorage.getItem(LAYOUT_KEY) ?? '{}') as {
        sidebarOpen?: boolean;
        outlineOpen?: boolean;
        filesCollapsed?: boolean;
        sidebarWidth?: number;
        outlineWidth?: number;
        splitRatio?: number;
        mode?: string;
        scratchpadOpen?: boolean;
        scratchpadDock?: string;
      };
      if (typeof layout.sidebarOpen === 'boolean') this.sidebarOpen = layout.sidebarOpen;
      if (typeof layout.outlineOpen === 'boolean') this.outlineOpen = layout.outlineOpen;
      if (typeof layout.filesCollapsed === 'boolean') this.filesCollapsed = layout.filesCollapsed;
      if (typeof layout.scratchpadOpen === 'boolean') this.scratchpadOpen = layout.scratchpadOpen;
      if (layout.scratchpadDock === 'side' || layout.scratchpadDock === 'bottom') {
        this.scratchpadDock = layout.scratchpadDock;
      }
      if (typeof layout.sidebarWidth === 'number' && Number.isFinite(layout.sidebarWidth)) {
        this.sidebarWidth = Math.min(520, Math.max(220, layout.sidebarWidth));
      }
      if (typeof layout.outlineWidth === 'number' && Number.isFinite(layout.outlineWidth)) {
        this.outlineWidth = Math.min(380, Math.max(180, layout.outlineWidth));
      }
      if (typeof layout.splitRatio === 'number' && Number.isFinite(layout.splitRatio)) {
        this.splitRatio = Math.min(0.75, Math.max(0.25, layout.splitRatio));
      }
      if (layout.mode === 'view' || layout.mode === 'split' || layout.mode === 'edit') {
        this.mode = layout.mode;
      }
    } catch {
      // ignore corrupt layout config
    }
    this.mobileMediaQuery = window.matchMedia('(max-width: 900px)');
    this.mobileViewport = this.mobileMediaQuery.matches;
    if (this.mobileViewport) {
      this.sidebarOpen = false;
      this.outlineOpen = false;
      this.catalogOpen = false;
      this.scratchpadOpen = false;
      this.mobileMenuOpen = false;
    }
    this.mobileMediaQuery.addEventListener('change', this.handleMobileMediaChange);
    // the persisted editor options win over the defaults, same as the zoom
    try {
      const stored = JSON.parse(localStorage.getItem(MDOPTS_KEY) ?? '{}') as {
        lineNumbers?: string;
        wordWrap?: string;
      };
      if (stored.lineNumbers === 'on' || stored.lineNumbers === 'off') {
        this.mdLineNumbers = stored.lineNumbers;
      }
      if (stored.wordWrap === 'on' || stored.wordWrap === 'off') {
        this.mdWordWrap = stored.wordWrap;
      }
    } catch {
      // a corrupt localStorage entry keeps the defaults
    }
    this.unsubscribe = store.subscribe(() => {
      this.currentLang = store.customization.language;
      this.requestUpdate();
    });
    window.addEventListener('keydown', this.handleKey, true);
    window.addEventListener('mouseup', this.handleMouseNav, true);
    window.addEventListener('beforeunload', this.handleBeforeUnload);
    window.addEventListener('scroll', this.handleWindowScroll, { passive: true });
    window.addEventListener('resize', this.handleWindowResize, { passive: true });
    if (!isTauri()) {
      // the web build records the navigation history in the browser history:
      // back and forward move the reader, the URL keeps the current place
      window.addEventListener('popstate', this.handlePopState);
      history.scrollRestoration = 'manual';
      this.webNavReady = true;
      // a hash the app did not write (an old section anchor, a stray fragment)
      // is dropped so the URL never claims a place the app is not at
      if (location.hash && !decodeWebNavHash(location.hash)) {
        history.replaceState(null, '', location.pathname + location.search);
      }
    }
    this.addEventListener('dragover', this.handleHostDragOver);
    this.addEventListener('dragleave', this.handleHostDragLeave);
    this.addEventListener('drop', this.handleHostDrop);
    // OS drag-and-drop and external shortcut events if emitted
    onAppShortcut((name) => this.handleShortcut(name));
    // OS drag-and-drop onto the Tauri window
    onDropPaths((paths) => void this.handleDroppedPaths(paths));
    // macOS sends a double-clicked markdown file to the running app as an event:
    // a file from the shell opens in focus mode, the same as at startup
    this.openMdListenerReady = onOpenMdFile((path) => this.openMdFile(path, true));
    // Tauri close guard prompts when there are unsaved edits
    onCloseRequested(() => {
      if (this.dirty) {
        this.openPending = { chapter: null, quit: true };
        this.confirmOpen = true;
      } else {
        this.saveScrollPos();
        void confirmWindowClose();
      }
    });
    this.syncDocScrollClasses();
    void this.init();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    if (this.unsubscribe) this.unsubscribe();
    this.mobileMediaQuery?.removeEventListener('change', this.handleMobileMediaChange);
    this.mobileMediaQuery = null;
    document.documentElement.classList.remove('is-doc-scroll', 'has-mobile-drawer');
    document.documentElement.style.removeProperty('--reader-sticky-top');
    window.removeEventListener('keydown', this.handleKey, true);
    window.removeEventListener('mouseup', this.handleMouseNav, true);
    window.removeEventListener('beforeunload', this.handleBeforeUnload);
    window.removeEventListener('scroll', this.handleWindowScroll);
    window.removeEventListener('resize', this.handleWindowResize);
    window.removeEventListener('popstate', this.handlePopState);
    this.removeEventListener('dragover', this.handleHostDragOver);
    this.removeEventListener('dragleave', this.handleHostDragLeave);
    this.removeEventListener('drop', this.handleHostDrop);
    this.previewPane?.removeEventListener('scroll', this.handlePreviewScroll);
    if (this.previewTimer !== null) window.clearTimeout(this.previewTimer);
    if (this.justSavedTimer !== null) window.clearTimeout(this.justSavedTimer);
    if (this.scrollSaveTimer !== null) window.clearTimeout(this.scrollSaveTimer);
    if (this.hoverShowTimer !== null) window.clearTimeout(this.hoverShowTimer);
    if (this.hoverHideTimer !== null) window.clearTimeout(this.hoverHideTimer);
    if (this.scratchpadTrackRaf !== null) cancelAnimationFrame(this.scratchpadTrackRaf);
    this.cancelPendingSpyHistory();
    this.clearSmoothScrollTail();
    if (this.syncUnlockFrame !== null) cancelAnimationFrame(this.syncUnlockFrame);
    this.resizeCleanup?.();
    this.resizeCleanup = null;
    this.headingObserver?.disconnect();
    this.headingObserver = null;
  }

  private dedupeShortcut(name: string): boolean {
    const now = Date.now();
    const prev = this.shortcutTimestamps.get(name) ?? 0;
    if (now - prev < 180) return true;
    this.shortcutTimestamps.set(name, now);
    return false;
  }

  // native menu items: save, contents, zoom, settings, folder picker, textbook tools
  private handleShortcut = (name: string) => {
    if (name === 'save') {
      if (!this.webLibrary) void this.save();
    } else if (name === 'zoom-in') this.zoomStep(1);
    else if (name === 'zoom-out') this.zoomStep(-1);
    else if (name === 'zoom-reset') this.zoomTo(100);
    else if (name === 'contents') this.openContents();
    else if (name === 'open-file') void this.pickMdFile(); else if (name === 'close-book') this.closeBook();
    else if (name === 'settings') this.settingsOpen = true;
    // the folder picker of the book is inside the «Открыть книгу» dialog, so the
    // menu has one entry for opening a book from a repository or from a folder
    else if (name === 'open-book') void this.openBookDialog();
    else if (name === 'choose-books-dir') {
      if (!this.webLibrary) void this.pickBooksDir();
    } else if (name === 'undo') {
      if (!this.webLibrary) this.editorCommand('undo');
    } else if (name === 'redo') {
      if (!this.webLibrary) this.editorCommand('redo');
    } else if (name === 'book-search') {
      if (this.screen === 'book' && !this.dedupeShortcut('book-search')) void this.openBookSearch();
    } else if (name === 'toggle-bookmark') {
      if (this.screen === 'book' && !this.dedupeShortcut('toggle-bookmark')) this.toggleBookmark();
    } else if (name === 'export-notes') {
      if (this.screen === 'book') void this.exportStudyNotes();
    } else if (name === 'zen') {
      if (this.screen === 'book' && !this.dedupeShortcut('zen')) this.toggleZenMode();
    } else if (name === 'toggle-sidebar') {
      if (this.screen === 'book' && !this.dedupeShortcut('toggle-sidebar')) this.toggleSidebar();
    } else if (name === 'study-mode') {
      if (this.screen === 'book') this.toggleStudyMode();
    } else if (name === 'toggle-completed') {
      if (this.screen === 'book' && this.doc && !this.doc.external && this.doc.id !== 'contents') {
        this.toggleChapterCompleted(this.doc.file);
      }
    } else if (name === 'prev-chapter' || name === 'next-chapter') {
      if (this.screen === 'book' && !this.dedupeShortcut(name)) {
        const { prev, next } = this.adjacentChapters();
        const dest = name === 'prev-chapter' ? prev : next;
        if (dest) this.navigateChapter(dest);
      }
    }
  };

  // the native Правка menu routes undo/redo to the Monaco instance
  private editorCommand(command: 'undo' | 'redo') {
    const monaco = this.editorEl()?.getEditor();
    if (!monaco) return;
    monaco.getAction(command)?.run();
  }

  // the mounted editor component (null while Monaco is lazily loading)
  private editorEl(): AppCodeEditor | null {
    return (this.shadowRoot?.querySelector('app-code-editor') as AppCodeEditor | null) ?? null;
  }

  private markdownEl(): AppMarkdown | null {
    return (this.shadowRoot?.querySelector('app-markdown') as AppMarkdown | null) ?? null;
  }

  private handleBeforeUnload = (e: BeforeUnloadEvent) => {
    this.saveScrollPos();
    if (this.dirty) {
      e.preventDefault();
      e.returnValue = '';
    }
  };

  private get isExternalDoc(): boolean {
    return Boolean(this.doc?.external);
  }

  private get hasActiveBook(): boolean {
    return Boolean(this.toc && this.rootPath);
  }

  private toggleFilesCollapsed() {
    this.filesCollapsed = !this.filesCollapsed;
    this.saveLayout();
  }

  private saveLayout() {
    try {
      localStorage.setItem(
        LAYOUT_KEY,
        JSON.stringify({
          sidebarOpen: this.sidebarOpen,
          outlineOpen: this.outlineOpen,
          filesCollapsed: this.filesCollapsed,
          sidebarWidth: this.sidebarWidth,
          outlineWidth: this.outlineWidth,
          splitRatio: this.splitRatio,
          mode: this.mode,
          scratchpadOpen: this.scratchpadOpen,
          scratchpadDock: this.scratchpadDock,
        })
      );
    } catch {
      // ignore storage errors
    }
  }

  private setMode(mode: 'view' | 'split' | 'edit') {
    const targetMode = this.webLibrary ? 'view' : mode;
    if (this.mode === targetMode) return;
    if (this.mode !== 'edit') this.saveScrollPos();
    this.mode = targetMode;
    this.saveLayout();
  }

  private toggleSidebar() {
    if (this.zenMode) this.zenMode = false;
    const next = !this.sidebarOpen;
    if (this.mobileViewport && next) {
      this.outlineOpen = false;
      this.catalogOpen = false;
      this.scratchpadOpen = false;
      this.mobileMenuOpen = false;
    }
    this.sidebarOpen = next;
    if (!this.mobileViewport) this.saveLayout();
  }

  private toggleOutline() {
    if (this.zenMode) this.zenMode = false;
    const next = !this.outlineOpen;
    if (this.mobileViewport && next) {
      this.sidebarOpen = false;
      this.catalogOpen = false;
      this.scratchpadOpen = false;
      this.mobileMenuOpen = false;
    }
    this.outlineOpen = next;
    if (!this.mobileViewport) this.saveLayout();
  }

  private toggleScratchpad() {
    if (this.zenMode) this.zenMode = false;
    const next = !this.scratchpadOpen;
    if (this.mobileViewport && next) {
      this.sidebarOpen = false;
      this.outlineOpen = false;
      this.catalogOpen = false;
      this.mobileMenuOpen = false;
    }
    this.scratchpadOpen = next;
    if (next) {
      void this.updateComplete.then(() => this.refreshScratchpadSuggestedLine());
    }
    if (!this.mobileViewport) this.saveLayout();
  }

  private closeScratchpad() {
    if (!this.scratchpadOpen) return;
    this.scratchpadOpen = false;
    if (!this.mobileViewport) this.saveLayout();
  }

  private toggleScratchpadDock() {
    if (this.mobileViewport) return;
    this.scratchpadDock = this.scratchpadDock === 'side' ? 'bottom' : 'side';
    this.saveLayout();
  }

  private refreshScratchpadSuggestedLine() {
    if (!this.scratchpadOpen || this.scratchpadTargets.length === 0) return;
    const mdRoot = this.markdownEl()?.shadowRoot;
    if (!mdRoot) return;
    const blocks = Array.from(mdRoot.querySelectorAll<HTMLElement>('[data-ann-block][data-line], [data-line]'));
    if (blocks.length === 0) return;
    const targetViewportY = this.isDocScrolling()
      ? this.getStickyTopOffset() + 120
      : (this.previewPane?.getBoundingClientRect().top ?? 0) + 120;
    let bestLine: number | null = null;
    let bestDist = Infinity;
    for (const el of blocks) {
      const raw = Number(el.getAttribute('data-line'));
      if (!Number.isFinite(raw) || raw <= 0) continue;
      const rect = el.getBoundingClientRect();
      if (rect.height === 0 && rect.width === 0) continue;
      const dist =
        rect.top <= targetViewportY && rect.bottom >= targetViewportY
          ? 0
          : Math.min(Math.abs(rect.top - targetViewportY), Math.abs(rect.bottom - targetViewportY));
      if (dist < bestDist) {
        bestDist = dist;
        bestLine = raw;
      }
    }
    if (bestLine !== null) {
      const picked = pickNearestTargetLine(this.scratchpadTargets, bestLine);
      if (picked !== null && picked !== this.scratchpadSuggestedLine) {
        this.scratchpadSuggestedLine = picked;
      }
    }
  }

  private async handleScratchpadSave(detail: ScratchpadSaveDetail) {
    if (!this.doc || this.missing) return;
    const now = Date.now();
    const id = createAnnotationId();
    const created: TextAnnotation = {
      id,
      targetType: 'paragraph',
      category: detail.category,
      blockLine: detail.targetLine,
      blockSnippet: detail.targetSnippet,
      markdown: detail.markdown,
      createdAt: now,
      updatedAt: now,
    };
    this.persistDocAnnotations([...this.docAnnotations, created]);
    await this.updateComplete;
    this.markdownEl()?.expandAnnotation(id);
    this.showNotice(getTranslation(this.currentLang).viewer.scratchpadSavedToast);
  }

  private toggleZenMode() {
    const prevTop = this.screen === 'book' && this.mode === 'view' ? this.getScrollTop() : 0;
    this.zenMode = !this.zenMode;
    this.clearHoverPreview();
    if (this.mobileViewport) {
      this.mobileMenuOpen = false;
      this.sidebarOpen = false;
      this.outlineOpen = false;
      this.catalogOpen = false;
      this.scratchpadOpen = false;
    }
    if (this.screen === 'book' && this.mode === 'view' && prevTop > 0) {
      void this.updateComplete.then(() => {
        requestAnimationFrame(() => this.setScrollTop(prevTop));
      });
    }
  }

  private startResize(kind: 'sidebar' | 'outline' | 'split', e: PointerEvent) {
    e.preventDefault();
    this.resizeCleanup?.();
    const startX = e.clientX;
    const startSidebar = this.sidebarWidth;
    const startOutline = this.outlineWidth;
    const startRatio = this.splitRatio;
    const contentEl = this.shadowRoot?.querySelector('.content') as HTMLElement | null;
    const contentWidth = contentEl ? Math.max(240, contentEl.getBoundingClientRect().width) : 800;

    this.resizingKind = kind;

    const onMove = (ev: PointerEvent) => {
      const dx = ev.clientX - startX;
      if (kind === 'sidebar') {
        this.sidebarWidth = Math.round(Math.min(520, Math.max(220, startSidebar + dx)));
      } else if (kind === 'outline') {
        this.outlineWidth = Math.round(Math.min(380, Math.max(180, startOutline - dx)));
      } else {
        this.splitRatio = Math.min(0.75, Math.max(0.25, startRatio + dx / contentWidth));
      }
    };

    const stop = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', stop);
      window.removeEventListener('pointercancel', stop);
      this.resizingKind = null;
      this.resizeCleanup = null;
      this.saveLayout();
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', stop);
    window.addEventListener('pointercancel', stop);
    this.resizeCleanup = stop;
  }

  private updateReadingProgress() {
    if (this.screen !== 'book' || this.mode === 'edit' || !this.previewPane) {
      this.style.setProperty('--read-progress', '0');
      if (this.showBackToTop) this.showBackToTop = false;
      return;
    }
    const curTop = this.getScrollTop();
    const maxScroll = this.getScrollMax();
    const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, curTop / maxScroll)) : 0;
    this.style.setProperty('--read-progress', ratio.toFixed(4));
    const shouldShow = curTop > 300;
    if (shouldShow !== this.showBackToTop) this.showBackToTop = shouldShow;
  }

  private handlePreviewScroll = () => {
    if (this.screen !== 'book') return;
    this.clearHoverPreview();
    this.updateReadingProgress();
    if (this.scratchpadOpen && this.scratchpadTrackRaf === null) {
      this.scratchpadTrackRaf = requestAnimationFrame(() => {
        this.scratchpadTrackRaf = null;
        this.refreshScratchpadSuggestedLine();
      });
    }
    if (
      !this.isRestoringHistory &&
      this.programmaticScrollDepth === 0 &&
      performance.now() > this.scrollHistorySuppressUntil
    ) {
      this.hasScrolledSinceNav = true;
    }

    if (this.scrollSaveTimer !== null) window.clearTimeout(this.scrollSaveTimer);
    this.scrollSaveTimer = window.setTimeout(() => {
      this.scrollSaveTimer = null;
      this.saveScrollPos();
    }, 250);

    if (this.mode !== 'split' || this.syncLock === 'editor') return;
    const pane = this.previewPane;
    if (!pane) return;
    const maxScroll = Math.max(1, pane.scrollHeight - pane.clientHeight);
    const fraction = Math.min(1, Math.max(0, pane.scrollTop / maxScroll));
    this.syncLock = 'preview';
    this.editorEl()?.setScrollFraction(fraction);
    if (this.syncUnlockFrame !== null) cancelAnimationFrame(this.syncUnlockFrame);
    this.syncUnlockFrame = requestAnimationFrame(() => {
      this.syncLock = null;
      this.syncUnlockFrame = null;
    });
  };

  private handleEditorScroll(fraction: number) {
    if (this.mode !== 'split' || this.syncLock === 'preview') return;
    const pane = this.previewPane;
    if (!pane) return;
    const maxScroll = Math.max(0, pane.scrollHeight - pane.clientHeight);
    this.syncLock = 'editor';
    pane.scrollTop = fraction * maxScroll;
    if (this.syncUnlockFrame !== null) cancelAnimationFrame(this.syncUnlockFrame);
    this.syncUnlockFrame = requestAnimationFrame(() => {
      this.syncLock = null;
      this.syncUnlockFrame = null;
    });
  }

  private scrollKey(doc = this.doc): string | null {
    if (!doc?.file) return null;
    return doc.external ? externalScrollKey(doc.file) : scrollKey(this.bookKey, doc.file);
  }

  private saveScrollPos() {
    const key = this.scrollKey();
    const pane = this.previewPane;
    if (!key || this.screen !== 'book' || !pane || this.mode === 'edit') return;
    const top = Math.round(this.getScrollTop());
    try {
      if (top > 0) localStorage.setItem(key, String(top));
      else localStorage.removeItem(key);
    } catch {
      // ignore storage errors
    }
  }

  private readSavedScrollPos(doc = this.doc): number {
    const key = this.scrollKey(doc);
    if (!key) return 0;
    const val = Number(localStorage.getItem(key) || '0');
    return Number.isFinite(val) && val > 0 ? val : 0;
  }

  private applySavedScroll(top: number, frames = 4): Promise<void> {
    const pane = this.previewPane;
    if (!pane) return Promise.resolve();
    if (this.isDocScrolling()) {
      window.scrollTo({ top, behavior: 'auto' });
    } else {
      pane.scrollTop = top;
    }
    if (frames <= 1) return Promise.resolve();
    return new Promise<void>((resolve) => {
      requestAnimationFrame(() => {
        if (this.previewPane !== pane) {
          resolve();
          return;
        }
        void this.applySavedScroll(top, frames - 1).then(resolve);
      });
    });
  }

  private suppressScrollHistory(ms = 900) {
    this.scrollHistorySuppressUntil = Math.max(
      this.scrollHistorySuppressUntil,
      performance.now() + ms
    );
  }

  private clearSmoothScrollTail() {
    this.smoothScrollEndCleanup?.();
    this.smoothScrollEndCleanup = null;
  }

  private beginProgrammaticScroll() {
    this.clearSmoothScrollTail();
    this.programmaticScrollDepth += 1;
    this.hasScrolledSinceNav = false;
    this.suppressScrollHistory(1500);
  }

  private endProgrammaticScroll(tailMs = 1000) {
    this.programmaticScrollDepth = Math.max(0, this.programmaticScrollDepth - 1);
    if (this.programmaticScrollDepth > 0) return;
    this.hasScrolledSinceNav = false;
    if (!this.previewPane || this.mode === 'edit') {
      this.scrollHistorySuppressUntil = performance.now() + 150;
      return;
    }
    this.scrollHistorySuppressUntil = performance.now() + tailMs;
    this.armSmoothScrollTail(tailMs);
  }

  private armSmoothScrollTail(ms = 1000) {
    this.clearSmoothScrollTail();
    const useWin = this.isDocScrolling();
    const target: EventTarget | null = useWin ? window : this.previewPane;
    if (!target) return;
    let timer: number | null = null;
    const settle = (viaScrollEnd: boolean) => {
      target.removeEventListener('scrollend', onScrollEnd);
      if (timer !== null) {
        window.clearTimeout(timer);
        timer = null;
      }
      if (this.smoothScrollEndCleanup === cleanup) {
        this.smoothScrollEndCleanup = null;
      }
      if (this.programmaticScrollDepth === 0) {
        this.hasScrolledSinceNav = false;
        this.spyHeadings();
        this.hasScrolledSinceNav = false;
        this.scrollHistorySuppressUntil = performance.now() + (viaScrollEnd ? 120 : 80);
      }
    };
    const onScrollEnd = () => settle(true);
    const cleanup = () => {
      target.removeEventListener('scrollend', onScrollEnd);
      if (timer !== null) {
        window.clearTimeout(timer);
        timer = null;
      }
    };
    this.smoothScrollEndCleanup = cleanup;
    target.addEventListener('scrollend', onScrollEnd, { once: true });
    timer = window.setTimeout(() => settle(false), ms);
  }

  private syncNavHistoryState() {
    this.navCanBack = this.navHistory.canGoBack();
    this.navCanForward = this.navHistory.canGoForward();
    const back = this.navHistory.backEntry();
    const fwd = this.navHistory.forwardEntry();
    this.navBackLabel = back ? back.targetLabel || back.label : '';
    this.navForwardLabel = fwd ? fwd.targetLabel || fwd.label : '';
  }

  // web build: mirror a pushed stack entry into the browser history. The hash
  // carries the place (a deep link on reload or a shared URL), the state object
  // carries the same snapshot for popstate; pushState is skipped while a
  // popstate-driven open is running — the browser history already sits there
  private syncWebNavPush() {
    if (isTauri() || !this.webNavReady || this.applyingWebNav) return;
    if (this.webNavMutePush) {
      // a popstate-driven open that went through the unsaved-changes dialog:
      // the target state is already the current one, nothing is added on top
      this.webNavMutePush = false;
      return;
    }
    const cur = this.navHistory.current();
    if (!cur) return;
    const snapshot = webNavSnapshotFromEntry(cur, this.rootPath);
    const url = encodeWebNavHash(snapshot);
    // the state carries the stack index next to the snapshot: popstate restores
    // that entry directly, even after its anchor was refined in place
    const state = { ...snapshot, navIndex: this.navHistory.getIndex() };
    if (this.webNavInitialNav) {
      // the startup deep link is already a history entry: refine it in place
      this.webNavInitialNav = false;
      history.replaceState(state, '', url);
    } else {
      history.pushState(state, '', url);
    }
  }

  private handlePopState = (event: PopStateEvent) => {
    if (isTauri() || !this.webNavReady || this.applyingWebNav) return;
    void this.applyWebNavState(event.state);
  };

  // web build: the browser back and forward buttons move the reader through the
  // same places the stack holds. The state object (or the hash, when the state
  // is gone) describes the target; an entry still on the stack is restored the
  // regular way, a truncated one is reopened without touching the history
  private async applyWebNavState(state: unknown) {
    const snapshot = isWebNavSnapshot(state) ? state : decodeWebNavHash(location.hash);
    this.applyingWebNav = true;
    try {
      if (!snapshot) {
        // the baseline state: the start screen the app booted with
        if (this.screen !== 'start') this.closeBook();
        return;
      }
      // a closed book leaves its document behind; drop it so the restore below
      // takes the full open path instead of scrolling a hidden pane
      if (this.screen !== 'book' && this.doc) this.doc = null;
      // fast path: the state remembers the stack index it was pushed for; the
      // entry is still the right one when its kind and file survived
      const navIndex = webNavStateNavIndex(state);
      if (navIndex !== null) {
        const entry = this.navHistory.at(navIndex);
        if (entry && entry.kind === snapshot.kind && entry.file === snapshot.file) {
          await this.restoreHistoryIndex(navIndex);
          return;
        }
      }
      const targetIndex = this.findNavIndexForSnapshot(snapshot);
      if (targetIndex >= 0) {
        await this.restoreHistoryIndex(targetIndex);
        return;
      }
      // the stack no longer holds this place (its forward tail was truncated
      // after a back): open the place itself, the popstate already moved the
      // browser history to it
      if (snapshot.kind === 'external') {
        if (!this.webLibrary || this.browserLocalFiles.has(snapshot.file)) {
          if (this.dirty) this.webNavMutePush = true;
          this.openMdFile(snapshot.file);
        }
        return;
      }
      if (snapshot.root && snapshot.root !== this.rootPath) {
        if (this.dirty) {
          this.openPending = { chapter: null, bookRoot: snapshot.root, webNavTarget: snapshot };
          this.confirmOpen = true;
          return;
        }
        await this.doOpenBook(snapshot.root, { target: snapshot });
        return;
      }
      // same book, place off the stack: put it back and restore through the
      // regular path, whose dirty guard never touches the browser history
      const pseudo: NavHistoryEntry = {
        kind: snapshot.kind,
        file: snapshot.file,
        label: snapshot.file,
        anchor: snapshot.anchor,
        line: snapshot.line,
        annId: snapshot.annId,
        source: snapshot.source,
      };
      this.navHistory.push(pseudo);
      this.syncNavHistoryState();
      await this.restoreHistoryIndex(this.navHistory.getIndex());
    } finally {
      this.applyingWebNav = false;
    }
  }

  private findNavIndexForSnapshot(snapshot: WebNavSnapshot): number {
    const probe: NavHistoryEntry = {
      kind: snapshot.kind,
      file: snapshot.file,
      label: snapshot.file,
      anchor: snapshot.anchor,
      line: snapshot.line,
      annId: snapshot.annId,
      source: snapshot.source,
    };
    const entries = this.navHistory.getEntries();
    for (let i = 0; i < entries.length; i++) {
      if (isSameNavLocation(entries[i], probe)) return i;
    }
    return -1;
  }

  private cancelPendingSpyHistory() {
    if (this.spyHistoryTimer !== null) {
      window.clearTimeout(this.spyHistoryTimer);
      this.spyHistoryTimer = null;
    }
    this.pendingSpyIdx = null;
  }

  private buildSpyHistoryEntry(idx: number): NavHistoryEntry | null {
    if (!this.doc || this.mode === 'edit') return null;
    const head = this.headingEls[idx];
    if (!head) return null;
    const text = (head.textContent || '').trim();
    const slug = head.getAttribute('data-slug') || (text ? headingSlug(text) : '');
    const rawLine = Number(head.getAttribute('data-line') || '0');
    const line = Number.isFinite(rawLine) && rawLine > 0 ? rawLine : undefined;
    return {
      kind: this.doc.external ? 'external' : 'book',
      file: this.doc.file,
      label: this.doc.label,
      anchor: slug || undefined,
      line,
      targetLabel: text || this.doc.label,
      source: 'scroll',
    };
  }

  private flushPendingSpyHistory() {
    if (this.pendingSpyIdx === null) {
      this.cancelPendingSpyHistory();
      return;
    }
    const idx = this.pendingSpyIdx;
    this.cancelPendingSpyHistory();
    // the web build mirrors the navigation stack into the browser history: only
    // deliberate jumps belong there, so scroll-spy sections are not recorded —
    // browser back and forward step through the jumps, like the app buttons do,
    // and the reading position comes back through resumeScrollTop
    if (!isTauri()) return;
    if (
      this.isRestoringHistory ||
      this.programmaticScrollDepth > 0 ||
      performance.now() < this.scrollHistorySuppressUntil ||
      !this.hasScrolledSinceNav ||
      !this.doc ||
      this.mode === 'edit'
    ) {
      return;
    }
    const entry = this.buildSpyHistoryEntry(idx);
    if (!entry) return;
    this.navHistory.push(entry);
    this.syncNavHistoryState();
  }

  private captureDepartureScroll(includeResumeScroll = true, flushSpy = true) {
    if (flushSpy) {
      this.flushPendingSpyHistory();
    } else {
      this.cancelPendingSpyHistory();
    }
    if (
      includeResumeScroll &&
      this.hasScrolledSinceNav &&
      this.previewPane &&
      this.mode !== 'edit' &&
      this.doc
    ) {
      this.navHistory.updateCurrent({ resumeScrollTop: Math.round(this.getScrollTop()) });
    }
  }

  private enrichCurrentOpenEntry() {
    if (this.isRestoringHistory || !this.doc || this.mode === 'edit') return;
    const cur = this.navHistory.current();
    const docKind: 'book' | 'external' = this.doc.external ? 'external' : 'book';
    if (!cur || cur.source !== 'open' || cur.anchor || cur.kind !== docKind || cur.file !== this.doc.file) {
      return;
    }
    if (this.headingEls.length === 0) this.observeHeadings();
    this.spyHeadings();
    if (this.headingEls.length === 0) return;
    const idx = Math.max(0, Math.min(this.activeHeadingIndex, this.headingEls.length - 1));
    const entry = this.buildSpyHistoryEntry(idx);
    if (!entry) return;
    const saved = this.readSavedScrollPos();
    this.navHistory.updateCurrent({
      anchor: entry.anchor,
      line: entry.line,
      ...(idx > 0 && saved > 0 ? { targetLabel: entry.targetLabel } : {}),
    });
    this.syncNavHistoryState();
  }

  private recordNavEntry(entry: NavHistoryEntry) {
    if (this.isRestoringHistory) return;
    const pushed = this.navHistory.push(entry);
    this.syncNavHistoryState();
    // a merged entry (the same place again) does not grow the stack, so the
    // browser history keeps its current state untouched
    if (pushed) this.syncWebNavPush();
  }

  private scrollToTop(recordHistory = true) {
    if (this.doc && recordHistory) {
      this.captureDepartureScroll(true, true);
      this.cancelPendingSpyHistory();
      this.beginProgrammaticScroll();
      const firstHead = this.headingEls[0] ?? this.articleHeadings()?.[0];
      const firstText = (firstHead?.textContent || '').trim();
      const firstSlug = firstHead?.getAttribute('data-slug') || (firstText ? headingSlug(firstText) : '');
      this.recordNavEntry({
        kind: this.doc.external ? 'external' : 'book',
        file: this.doc.file,
        label: this.doc.label,
        anchor: firstSlug || '',
        targetLabel: this.doc.label,
        source: 'outline',
      });
    } else {
      this.beginProgrammaticScroll();
    }
    try {
      if (this.mode !== 'edit') {
        this.setScrollTop(0, true);
        this.activeHeadingIndex = 0;
        this.updateReadingProgress();
      }
      if (this.mode !== 'view') {
        this.editorEl()?.revealLine(1);
      }
    } finally {
      this.endProgrammaticScroll(1000);
    }
  }

  private goHistory(dir: 'back' | 'forward') {
    const curIdx = this.navHistory.getIndex();
    const targetIdx = dir === 'back' ? curIdx - 1 : curIdx + 1;
    const targetEntry = this.navHistory.at(targetIdx);
    if (!targetEntry) return;
    void this.restoreHistoryIndex(targetIdx);
  }

  private async restoreHistoryIndex(targetIndex: number) {
    const entry = this.navHistory.at(targetIndex);
    if (!entry) return;

    const curKind: 'book' | 'external' | null = this.doc
      ? this.doc.external
        ? 'external'
        : 'book'
      : null;
    const sameFile = Boolean(this.doc && curKind === entry.kind && this.doc.file === entry.file);

    if (!sameFile && this.dirty) {
      this.openPending = { chapter: null, historyTargetIndex: targetIndex };
      this.confirmOpen = true;
      return;
    }

    this.captureDepartureScroll(true, false);
    this.cancelPendingSpyHistory();
    this.navHistory.moveTo(targetIndex);
    this.syncNavHistoryState();

    this.isRestoringHistory = true;
    this.beginProgrammaticScroll();

    try {
      if (sameFile) {
        await this.applyHistoryScroll(entry);
        return;
      }

      this.saveScrollPos();
      this.screen = 'book';

      if (entry.kind === 'external') {
        const res = await this.readExternalContent(entry.file);
        this.doc = {
          id: `md:${entry.file}`,
          label: entry.label,
          file: entry.file,
          external: true,
        };
        this.catalogOpen = false;
        this.searchOpen = false;
        this.loadDocAnnotations();
        await this.fileContentAndPreview(res.content ?? '', !res.ok);
        this.activeChapterId = this.doc.id;
        this.activeHeadingIndex = 0;
        this.openFiles = await this.syncOpenFilesList('add', entry.file, entry.label);
      } else if (entry.file === this.contentsFile) {
        const res = await readFile(this.contentsFile);
        this.doc = {
          id: 'contents',
          label: getTranslation(this.currentLang).viewer.contentsDoc,
          file: this.contentsFile,
        };
        this.activeChapterId = 'contents';
        this.loadDocAnnotations();
        await this.fileContentAndPreview(res.content ?? '', !res.ok);
        this.activeHeadingIndex = 0;
      } else {
        const chapter = this.toc?.parts.flatMap((p) => p.chapters).find((c) => c.file === entry.file);
        const res = await readFile(entry.file);
        if (chapter) {
          this.doc = { id: chapter.id, label: chapter.label, file: chapter.file };
          this.loadDocAnnotations();
          await this.fileContentAndPreview(res.content ?? '', !res.ok);
          this.activeChapterId = chapter.id;
          localStorage.setItem(this.lastKey(), chapter.file);
        } else {
          this.doc = {
            id: `file:${entry.file}`,
            label: entry.label || entry.file,
            file: entry.file,
          };
          this.loadDocAnnotations();
          await this.fileContentAndPreview(res.content ?? '', !res.ok);
          this.activeChapterId = this.doc.id;
        }
        this.activeHeadingIndex = 0;
      }

      await this.updateComplete;
      await (this.markdownEl()?.updateComplete ?? Promise.resolve());
      await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
      await this.applyHistoryScroll(entry);
    } finally {
      this.isRestoringHistory = false;
      this.endProgrammaticScroll(1000);
    }
  }

  private async applyHistoryScroll(entry: NavHistoryEntry) {
    const md = this.markdownEl();
    await (md?.updateComplete ?? Promise.resolve());

    if (typeof entry.resumeScrollTop === 'number' && entry.resumeScrollTop >= 0) {
      if (this.mode !== 'edit') {
        if (md?.hasPendingRender()) await md.ensureAllRendered();
        await this.applySavedScroll(entry.resumeScrollTop, 4);
        if (this.headingEls.length === 0) this.observeHeadings();
        this.updateReadingProgress();
        this.spyHeadings();
      }
      if (this.mode !== 'view' && entry.line && entry.line > 0) {
        this.editorEl()?.revealLine(entry.line);
      }
      return;
    }

    if (entry.source === 'note' && entry.annId && this.mode !== 'edit') {
      const ok = await md?.revealAndScrollToAnnotation(entry.annId);
      if (ok) {
        this.updateReadingProgress();
        this.spyHeadings();
        if (this.mode !== 'view' && entry.line && entry.line > 0) {
          this.editorEl()?.revealLine(entry.line);
        }
        return;
      }
    }

    const preferAnchor =
      Boolean(entry.anchor) &&
      (entry.source === 'outline' || entry.source === 'scroll' || entry.source === 'bookmark');
    if (preferAnchor && entry.anchor) {
      if (this.mode !== 'edit') {
        await this.scrollToAnchor(entry.anchor);
        this.updateReadingProgress();
      }
      if (this.mode !== 'view' && entry.line && entry.line > 0) {
        this.editorEl()?.revealLine(entry.line);
      }
      return;
    }

    if (entry.line && entry.line > 0) {
      if (this.mode !== 'edit') {
        await md?.scrollToLine(entry.line);
        this.updateReadingProgress();
        this.spyHeadings();
      }
      if (this.mode !== 'view') {
        this.editorEl()?.revealLine(entry.line);
      }
      return;
    }

    if (entry.anchor) {
      if (this.mode !== 'edit') {
        await this.scrollToAnchor(entry.anchor);
        this.updateReadingProgress();
      }
      return;
    }

    if (typeof entry.scrollTop === 'number' && entry.scrollTop >= 0) {
      if (this.mode !== 'edit') {
        if (md?.hasPendingRender()) await md.ensureAllRendered();
        await this.applySavedScroll(entry.scrollTop, 4);
        if (this.headingEls.length === 0) this.observeHeadings();
        this.updateReadingProgress();
        this.spyHeadings();
      }
      return;
    }

    if (this.mode !== 'edit') {
      this.setScrollTop(0, false);
      this.activeHeadingIndex = 0;
      this.updateReadingProgress();
      this.spyHeadings();
    }
    if (this.mode !== 'view') {
      this.editorEl()?.revealLine(1);
    }
  }

  private async scrollAfterLoad(anchor?: string, line?: number, scrollTop?: number) {
    await this.updateComplete;
    const md = this.markdownEl();
    await (md?.updateComplete ?? Promise.resolve());
    await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));

    if (line && line > 0) {
      if (this.mode !== 'edit') {
        await md?.scrollToLine(line);
        this.observeHeadings();
        this.updateReadingProgress();
        this.spyHeadings();
      }
      if (this.mode !== 'view') {
        this.editorEl()?.revealLine(line);
      }
      return;
    }

    if (anchor) {
      if (this.mode !== 'edit') {
        await this.scrollToAnchor(anchor);
        this.updateReadingProgress();
      }
      return;
    }

    if (typeof scrollTop === 'number' && scrollTop >= 0) {
      if (this.mode !== 'edit') {
        if (md?.hasPendingRender()) await md.ensureAllRendered();
        await this.applySavedScroll(scrollTop, 4);
        if (this.headingEls.length === 0) this.observeHeadings();
        this.updateReadingProgress();
        this.spyHeadings();
      }
      return;
    }

    const saved = this.readSavedScrollPos();
    if (saved > 0) {
      if (!this.isRestoringHistory) {
        this.navHistory.updateCurrent({ resumeScrollTop: saved });
      }
      if (this.mode !== 'edit') {
        if (md?.hasPendingRender()) await md.ensureAllRendered();
        await this.applySavedScroll(saved, 4);
      }
    } else if (this.mode !== 'edit') {
      this.setScrollTop(0, false);
    }
    if (this.mode !== 'edit') {
      if (this.headingEls.length === 0) this.observeHeadings();
      this.updateReadingProgress();
      this.spyHeadings();
      this.enrichCurrentOpenEntry();
    }
  }

  private async scrollToAnchor(rawAnchor: string) {
    let decoded = rawAnchor;
    try {
      decoded = decodeURIComponent(rawAnchor);
    } catch {
      decoded = rawAnchor;
    }
    // section rows pass the heading number («2.3», «1.2.3», «Б.1», «B.2»): the
    // toc.yaml anchors are the slugs of the contents.md headings, which differ
    // from the chapter headings, so the number is the reliable key
    const number = /^(?:\d+(?:\.\d+)+|[А-Яа-яA-Za-z]\.\d+(?:\.\d+)*)$/.test(decoded) ? decoded : null;
    const targetSlug = headingSlug(decoded) || decoded.toLowerCase().trim();
    const findIdx = (list: HTMLHeadingElement[]): number => {
      let found = -1;
      if (number) {
        found = list.findIndex((h) => (h.textContent || '').trim().startsWith(`${number}.`));
      }
      if (found < 0) {
        found = list.findIndex((h) => (h.getAttribute('data-slug') || '') === targetSlug);
      }
      if (found < 0) {
        found = list.findIndex((h) => headingSlug(h.textContent || '') === targetSlug);
      }
      if (found < 0) {
        found = list.findIndex((h) => {
          const s = h.getAttribute('data-slug') || '';
          return s.startsWith(targetSlug) || targetSlug.startsWith(s);
        });
      }
      return found;
    };

    let heads = this.articleHeadings();
    if (!heads) return;
    let list = Array.from(heads);
    let idx = findIdx(list);
    if (idx < 0) {
      const md = this.markdownEl();
      if (md?.hasPendingRender()) {
        await md.ensureAllRendered();
        heads = this.articleHeadings();
        if (!heads) return;
        list = Array.from(heads);
        idx = findIdx(list);
      }
    }
    if (idx < 0) {
      // footnote refs and back-arrows point at ids inside the markdown shadow
      // root rather than at headings: hand such anchors to the prose component
      const md = this.markdownEl();
      if (md && (await md.scrollToProseAnchor(decoded))) {
        this.updateReadingProgress();
        this.spyHeadings();
      }
      return;
    }
    if (idx >= 0) {
      const targetEl = list[idx];
      if (!this.isRestoringHistory && this.doc) {
        const cur = this.navHistory.current();
        const docKind: 'book' | 'external' = this.doc.external ? 'external' : 'book';
        const isCurrentDocEntry = Boolean(cur && cur.kind === docKind && cur.file === this.doc.file);
        const isTargeted = Boolean(
          cur && (cur.source === 'ref' || cur.source === 'search' || cur.source === 'note')
        );
        if (isCurrentDocEntry && !isTargeted) {
          const headText = (targetEl.textContent || '').trim();
          const resolvedSlug = targetEl.getAttribute('data-slug') || (headText ? headingSlug(headText) : '');
          const rawLine = Number(targetEl.getAttribute('data-line') || '0');
          const resolvedLine = Number.isFinite(rawLine) && rawLine > 0 ? rawLine : undefined;
          if (resolvedSlug) {
            this.navHistory.refineCurrent({
              anchor: resolvedSlug,
              ...(resolvedLine ? { line: resolvedLine } : {}),
            });
            this.syncNavHistoryState();
          }
        }
      }
      this.activeHeadingIndex = idx;
      await this.alignToTop(targetEl);
      this.spyHeadings();
    }
  }

  private async jumpToAnchorInCurrentDoc(anchor: string, targetLabel?: string) {
    if (!this.doc) return;
    if (this.mobileViewport) this.closeMobileOverlays();
    this.captureDepartureScroll(true, true);
    this.cancelPendingSpyHistory();
    this.beginProgrammaticScroll();
    try {
      this.recordNavEntry({
        kind: this.doc.external ? 'external' : 'book',
        file: this.doc.file,
        label: this.doc.label,
        anchor,
        targetLabel: targetLabel || anchor,
        source: 'outline',
      });
      await this.scrollToAnchor(anchor);
      this.updateReadingProgress();
    } finally {
      this.endProgrammaticScroll(900);
    }
  }

  private handleDocLink(href: string) {
    const trimmed = href.trim();
    if (!trimmed) return;
    const hashIdx = trimmed.indexOf('#');
    const rawFile = hashIdx >= 0 ? trimmed.slice(0, hashIdx) : trimmed;
    const anchor = hashIdx >= 0 ? trimmed.slice(hashIdx + 1) : undefined;
    const filePart = rawFile.replace(/^\.\//, '');

    if (!filePart) {
      if (anchor && this.doc) {
        void this.jumpToAnchorInCurrentDoc(anchor);
      }
      return;
    }

    if (filePart === this.contentsFile) {
      if (this.doc?.id === 'contents') {
        if (anchor) {
          void this.jumpToAnchorInCurrentDoc(anchor);
        } else {
          this.scrollToTop();
        }
        return;
      }
      this.openContents(anchor, undefined, { source: anchor ? 'outline' : 'open', targetLabel: anchor });
      return;
    }

    const chapter = this.toc?.parts.flatMap((p) => p.chapters).find((c) => c.file === filePart);
    if (chapter) {
      if (this.activeChapterId === chapter.id) {
        if (anchor) {
          void this.jumpToAnchorInCurrentDoc(anchor);
        } else {
          this.scrollToTop();
        }
        return;
      }
      this.openDoc(chapter, anchor, undefined, { source: anchor ? 'outline' : 'open', targetLabel: anchor });
      return;
    }

    if (this.doc && !this.doc.external && this.doc.file === filePart) {
      if (anchor) {
        void this.jumpToAnchorInCurrentDoc(anchor);
      } else {
        this.scrollToTop();
      }
      return;
    }

    this.openBookFile(filePart, anchor, undefined, { source: anchor ? 'outline' : 'open', targetLabel: anchor });
  }

  private handleProseAnchorClick(anchor: string) {
    if (!this.doc) return;
    if (this.mobileViewport) this.closeMobileOverlays();
    this.captureDepartureScroll(true, true);
    this.cancelPendingSpyHistory();
    this.beginProgrammaticScroll();
    this.recordNavEntry({
      kind: this.doc.external ? 'external' : 'book',
      file: this.doc.file,
      label: this.doc.label,
      anchor,
      targetLabel: anchor,
      source: 'ref',
    });
    // the prose component runs the scroll right after this event; release the
    // programmatic-scroll guard once it settles so the jump is not recorded
    // as a user scroll
    window.setTimeout(() => this.endProgrammaticScroll(900), 0);
  }

  private handleMouseNav = (e: MouseEvent) => {
    if (this.screen !== 'book') return;
    if (e.button !== 3 && e.button !== 4) return;
    if (
      this.commandPaletteOpen ||
      this.settingsOpen ||
      this.bookOpen ||
      this.createBookOpen ||
      this.bookBuilderOpen ||
      this.pathOpen ||
      this.confirmOpen ||
      this.searchOpen ||
      this.refEntry ||
      this.refMissingKey ||
      this.lightbox ||
      this.annotationModal
    ) {
      return;
    }
    e.preventDefault();
    e.stopPropagation();
    if (e.button === 3) this.goHistory('back');
    else this.goHistory('forward');
  };

  private handleKey = (e: KeyboardEvent) => {
    if ((e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey && shortcutChar(e) === 'k') {
      e.preventDefault();
      e.stopPropagation();
      if (!this.dedupeShortcut('command-palette')) {
        this.commandPaletteOpen = !this.commandPaletteOpen;
      }
      return;
    }
    if (e.key === 'Escape' && this.commandPaletteOpen) {
      e.preventDefault();
      e.stopPropagation();
      this.commandPaletteOpen = false;
      return;
    }
    if (this.commandPaletteOpen) {
      return;
    }
    if (e.key === 'Escape' && this.lightbox) {
      e.preventDefault();
      this.lightbox = null;
      return;
    }
    if (e.key === 'Escape' && this.searchOpen) {
      e.preventDefault();
      this.searchOpen = false;
      return;
    }
    if (e.key === 'Escape' && (this.refEntry || this.refMissingKey)) {
      e.preventDefault();
      this.refEntry = null;
      this.refMissingKey = null;
      return;
    }
    if (e.key === 'Escape' && this.hoverRef) {
      e.preventDefault();
      this.clearHoverPreview();
      return;
    }
    if (
      e.key === 'Escape' &&
      this.mobileViewport &&
      (this.mobileMenuOpen || this.sidebarOpen || this.outlineOpen || this.catalogOpen || this.scratchpadOpen) &&
      !this.commandPaletteOpen &&
      !this.settingsOpen &&
      !this.bookOpen &&
      !this.createBookOpen &&
      !this.bookBuilderOpen &&
      !this.pathOpen &&
      !this.confirmOpen &&
      !this.searchOpen &&
      !this.refEntry &&
      !this.refMissingKey &&
      !this.lightbox &&
      !this.annotationModal
    ) {
      e.preventDefault();
      this.closeMobileOverlays();
      return;
    }
    if (
      e.key === 'Escape' &&
      this.catalogOpen &&
      !this.settingsOpen &&
      !this.bookOpen &&
      !this.createBookOpen &&
      !this.bookBuilderOpen &&
      !this.pathOpen &&
      !this.confirmOpen &&
      !this.annotationModal
    ) {
      e.preventDefault();
      this.catalogOpen = false;
      return;
    }
    if (e.key === 'F11') {
      e.preventDefault();
      if (this.screen === 'book' && !this.dedupeShortcut('zen')) this.toggleZenMode();
      return;
    }
    if (
      e.key === 'Escape' &&
      this.zenMode &&
      !this.commandPaletteOpen &&
      !this.settingsOpen &&
      !this.bookOpen &&
      !this.createBookOpen &&
      !this.bookBuilderOpen &&
      !this.pathOpen &&
      !this.confirmOpen &&
      !this.searchOpen &&
      !this.refEntry &&
      !this.refMissingKey
    ) {
      this.toggleZenMode();
      return;
    }
    const modalBusy =
      this.commandPaletteOpen ||
      this.settingsOpen ||
      this.bookOpen ||
      this.createBookOpen ||
      this.bookBuilderOpen ||
      this.pathOpen ||
      this.confirmOpen ||
      this.searchOpen ||
      Boolean(this.refEntry) ||
      Boolean(this.refMissingKey) ||
      Boolean(this.lightbox) ||
      Boolean(this.annotationModal);

    if (this.screen === 'book' && !modalBusy) {
      const target = (e.composedPath()[0] as HTMLElement | undefined) ?? null;
      const inEditable =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable ||
        Boolean(target?.closest?.('.monaco-editor'));

      if (!inEditable && (e.key === 'BrowserBack' || e.key === 'BrowserForward')) {
        e.preventDefault();
        e.stopPropagation();
        if (!this.dedupeShortcut(e.key)) {
          this.goHistory(e.key === 'BrowserBack' ? 'back' : 'forward');
        }
        return;
      }

      if ((e.ctrlKey || e.metaKey) && e.altKey && !e.shiftKey && !inEditable) {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          e.preventDefault();
          e.stopPropagation();
          const dir = e.key === 'ArrowLeft' ? 'back' : 'forward';
          if (!this.dedupeShortcut(`history-${dir}`)) this.goHistory(dir);
          return;
        }
      }

      if (e.altKey && !e.ctrlKey && !e.metaKey && !e.shiftKey && !inEditable) {
        if (e.code === 'BracketLeft' || e.code === 'BracketRight') {
          e.preventDefault();
          e.stopPropagation();
          const dir = e.code === 'BracketLeft' ? 'back' : 'forward';
          if (!this.dedupeShortcut(`history-${dir}`)) this.goHistory(dir);
          return;
        }
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          const { prev, next } = this.adjacentChapters();
          const dest = e.key === 'ArrowLeft' ? prev : next;
          if (dest) {
            e.preventDefault();
            const sc = e.key === 'ArrowLeft' ? 'prev-chapter' : 'next-chapter';
            if (!this.dedupeShortcut(sc)) this.navigateChapter(dest);
            return;
          }
        }
      }
    }
    if (!(e.ctrlKey || e.metaKey) || e.altKey) return;
    const k = shortcutChar(e);
    if (k === 'f' && e.shiftKey) {
      if (this.screen === 'book') {
        e.preventDefault();
        e.stopPropagation();
        if (!this.dedupeShortcut('book-search')) void this.openBookSearch();
      }
      return;
    }
    if (k === 'l' && e.shiftKey) {
      if (this.screen === 'book') {
        e.preventDefault();
        e.stopPropagation();
        if (!this.dedupeShortcut('book-catalog')) this.toggleCatalog();
      }
      return;
    }
    if ((k === 'o' && e.shiftKey) || (k === 'g' && e.shiftKey) || k === 'w') {
      e.preventDefault();
      e.stopPropagation();
      if (k === 'o') {
        void this.pickMdFile();
        return;
      }
      if (k === 'g') {
        void this.openBookDialog();
        return;
      }
      this.closeBook();
      return;
    }
    if (e.shiftKey) return;
    if (k === ',') {
      e.preventDefault();
      e.stopPropagation();
      this.settingsOpen = true;
    } else if (k === 'o') {
      if (this.screen === 'book') {
        e.preventDefault();
        e.stopPropagation();
        this.openContents();
      }
    } else if (k === 'q') {
      if (isTauri()) {
        e.preventDefault();
        e.stopPropagation();
        void quitApp();
      }
    } else if (k === 'r') {
      if (isTauri()) {
        e.preventDefault();
        e.stopPropagation();
        this.reloadWindow();
      }
    } else if (k === 'b') {
      if (this.screen === 'book') {
        e.preventDefault();
        e.stopPropagation();
        if (!this.dedupeShortcut('toggle-sidebar')) this.toggleSidebar();
      }
    } else if (k === 'd') {
      if (this.screen === 'book') {
        e.preventDefault();
        e.stopPropagation();
        if (!this.dedupeShortcut('toggle-bookmark')) this.toggleBookmark();
      }
    } else if (k === 'p') {
      if (this.screen === 'book' && this.doc && this.mode !== 'edit') {
        e.preventDefault();
        e.stopPropagation();
        void this.printDocument();
      }
    } else if (k === 's') {
      if (!this.webLibrary) {
        e.preventDefault();
        e.stopPropagation();
        void this.save();
      }
    } else if (k === '=' || k === '+') {
      e.preventDefault();
      e.stopPropagation();
      this.zoomStep(1);
    } else if (k === '-') {
      e.preventDefault();
      e.stopPropagation();
      this.zoomStep(-1);
    } else if (k === '0') {
      e.preventDefault();
      e.stopPropagation();
      this.zoomTo(100);
    }
  };

  private reloadWindow() {
    if (this.dirty) {
      this.showNotice(getTranslation(this.currentLang).viewer.unsaved);
      return;
    }
    window.location.reload();
  }

  private zoomStep(delta: number) {
    // Zoom In / Out move by ZOOM_STEP percent, clamped at the preset bounds;
    // the dropdown menu items stay the fixed preset set (app-blog behavior)
    const min = ZOOM_SCALES[0];
    const max = ZOOM_SCALES[ZOOM_SCALES.length - 1];
    const next = Math.max(min, Math.min(max, this.readerScale + delta * ZOOM_STEP));
    if (next === this.readerScale) return;
    this.readerScale = next;
    localStorage.setItem(ZOOM_KEY, String(next));
  }

  private zoomTo(pct: number) {
    if (!ZOOM_SCALES.includes(pct)) return;
    this.readerScale = pct;
    localStorage.setItem(ZOOM_KEY, String(pct));
  }

  // the last opened chapter is remembered per book (the key carries the stable
  // book key): switching books opens the chapter the reader left in that book,
  // and a key of one book can never open a file of another book
  private lastKey(): string {
    return lastFileKey(this.bookKey);
  }

  // the app opens on the start screen: the config gives the books folder and the
  // book the reader was last at, the tiles list the library
  private async init() {
    try {
      const cfg = await fetchConfig();
      this.webLibrary = Boolean(!isTauri() && cfg.webLibrary);
      this.contentsFile = cfg.contents;
      this.tocFile = cfg.toc;
      this.rootPath = cfg.root;
      this.booksDir = this.webLibrary ? '' : cfg.booksDir ?? '';
      if (this.webLibrary) {
        this.mode = 'view';
      }
    } catch {
      // server unavailable: the start screen stays empty
    }
    void this.refreshBooks();
    this.appVersion = await fetchAppVersion().catch(() => '0.0.0');
    if (!this.webLibrary) {
      await this.openMdListenerReady;
    }
    // the .md file association: the file the operating system started the app with
    // opens as a document in focus mode, the same route as a file picked with the dialog
    const start = this.webLibrary ? '' : await startupFile();
    if (!this.webLibrary) {
      // the first launch asks once whether to import the demo books of the repository;
      // skip covering an OS-opened file with the prompt so the requested document is visible immediately
      const asked = await fetchDemoAsked().catch(() => true);
      if (!asked && !start) {
        this.demoOpen = true;
      }
      this.openFiles = await fetchOpenFiles();
      // release updates: the version of the running app and the time of the last
      // check come from the shell, GitHub is asked only when a day has passed since
      // that check, so the startup check never runs more than once a day
      this.updateCheckedAt = await fetchUpdateCheck().catch(() => 0);
      if (Date.now() - this.updateCheckedAt >= DAY_MS) {
        void this.checkForUpdate();
      }
    }
    // the web build keeps its place in the browser history: a URL that carries a
    // place (a shared link or the reload of the current one) opens that place,
    // taking precedence over the start-up file
    const webSnap = isTauri() ? null : decodeWebNavHash(location.hash);
    if (webSnap) {
      this.webNavInitialNav = true;
      if (webSnap.kind === 'external' && (!this.webLibrary || this.browserLocalFiles.has(webSnap.file))) void this.openMdFile(webSnap.file);
      else if (webSnap.root && (!this.webLibrary || isWebLibraryRoot(webSnap.root))) {
        void this.doOpenBook(webSnap.root, { target: webSnap });
      } else {
        this.webNavInitialNav = false;
        history.replaceState(null, '', location.pathname + location.search);
      }
    } else if (start) void this.openMdFile(start, true);
  }

  // the version check: GitHub answers with the latest release of the repository.
  // The day is marked as checked whether the check succeeded or not, so a startup
  // check stays at most once a day and a failed check does not repeat itself; a
  // newer release opens the dialog that leads to the release page
  private async checkForUpdate(): Promise<void> {
    const now = Date.now();
    this.updateCheckedAt = now;
    void setUpdateCheck(now).catch(() => {});
    const latest = await fetchLatestRelease();
    if (!latest) {
      this.updateState = 'fail';
      return;
    }
    this.latestVersion = latest.version;
    if (compareVersions(latest.version, this.appVersion) > 0) {
      this.updateState = 'new';
      this.updateOpen = true;
    } else {
      this.updateState = 'latest';
    }
  }

  // the metadata and the TOC of the book the app is pointed at (toc.yaml when the
  // book folder has one, DocFX-style parts → chapters → sections; contents.md is the
  // fallback and the marker). Reading the outline is kept apart from opening a
  // document, so a file opened from the OS shows the book outline without stealing
  // the document the reader is looking at
  private async buildToc() {
    try {
      const tocRes = await readFile(this.tocFile);
      const contentsRes = await readFile(this.contentsFile);
      const metaRes = await readFile('book.yaml');
      this.bookMeta = metaRes.ok ? parseBookMeta(metaRes.content ?? '') : emptyMeta();
      this.rootFound = tocRes.ok || contentsRes.ok;
      if (tocRes.ok) {
        this.toc = tocFromYaml(tocRes.content ?? '');
        this.toc.title = this.bookMeta.title || bookTitle(contentsRes.content ?? '');
      } else {
        this.toc = parseContents(contentsRes.content ?? '');
        this.toc.title = this.bookMeta.title || this.toc.title;
      }
    } catch {
      // the book folder is not readable: the sidebar shows the folder prompt
    }
  }

  // the book the app is pointed at: rebuild the outline and open the chapter the
  // reader left in this book, or its contents; a web deep link or a popstate to
  // another book passes the place to open instead
  private async loadBook(
    openFirstChapter = false,
    target?: { file: string; anchor?: string; line?: number }
  ) {
    this.toc = null;
    this.doc = null;
    this.editorValue = '';
    this.previewContent = '';
    this.setDirty(false);
    this.missing = false;
    this.activeChapterId = null;
    this.activeHeadingIndex = 0;
    this.tocFilter = '';
    this.showBackToTop = false;
    this.searchOpen = false;
    this.searchQuery = '';
    this.searchResults = [];
    this.catalogOpen = false;
    this.catalogLoading = false;
    this.bookCatalog = [];
    this.refEntry = null;
    this.refMissingKey = null;
    this.clearHoverPreview();
    this.bookFilesCache = null;
    this.bookFilesRoot = '';
    this.bookRefIndex = new Map();
    this.knownRefKeys = new Set();
    this.docAnnotations = [];
    this.chapterAnnCounts = {};
    this.notesSearch = '';
    this.notesCategoryFilter = 'all';
    this.bookmarks = [];
    this.annotationModal = null;
    this.navHistory.clear();
    this.cancelPendingSpyHistory();
    this.hasScrolledSinceNav = false;
    this.syncNavHistoryState();
    this.style.setProperty('--read-progress', '0');
    this.bookMeta = emptyMeta();
    // the editor is cleared along with the document, so its change event must not
    // read the previous file as an unsaved edit against the old savedContent
    this.savedContent = '';
    await this.buildToc();
    // the stable book key is derived from the book identity, not the folder path:
    // annotations, progress and UI state survive renaming or moving the book
    const tocForKey = this.toc as Toc | null;
    this.bookKey = tocForKey
      ? stableBookKey(tocForKey.title, tocForKey.parts.flatMap((p) => p.chapters.map((c) => c.file)))
      : stableBookKey(this.rootPath, []);
    migrateLegacyBookKeys({
      rootPath: this.rootPath,
      bookKey: this.bookKey,
      lastKey: this.lastKey(),
      completedKey: this.completedKey(),
      collapsedPartsKey: this.collapsedPartsKey(),
    });
    if (this.rootPath) recordBookOpened(this.bookKey);
    this.loadCollapsedParts();
    this.loadCollapsedChapters();
    this.loadCompletedChapters();
    this.refreshChapterAnnCounts();
    this.bookmarks = loadBookmarks(this.bookKey);
    // this.toc is narrowed to null by the reset above, so the outline is read through
    // a typed local after buildToc has filled it
    const toc = this.toc as Toc | null;
    if (target) {
      const targetChapter = toc?.parts.flatMap((p) => p.chapters).find((c) => c.file === target.file);
      if (targetChapter) void this.doOpen(targetChapter, target.anchor, target.line);
      else void this.doOpenBookFile(target.file, target.anchor, target.line);
    } else {
      const last = localStorage.getItem(this.lastKey());
      const chapter = last && toc ? toc.parts.flatMap((p) => p.chapters).find((c) => c.file === last) : undefined;
      const firstChapter = toc?.parts.flatMap((p) => p.chapters)[0];
      if (chapter) void this.doOpen(chapter);
      else if (openFirstChapter && firstChapter) void this.doOpen(firstChapter);
      else this.openContents();
    }
    this.screen = 'book';
    void this.ensureBookCorpus();
  }

  // the folder picker is only available in the Tauri shell
  private get canChooseRoot(): boolean {
    return isTauri();
  }

  // the Rust side shows a native folder picker, stores the choice and returns
  // the new root; open the book it points at
  private async chooseRoot() {
    const root = await chooseBookRoot();
    if (!root) return;
    this.rootPath = root;
    void this.loadBook();
    void this.refreshBooks();
  }

  // the library list is scanned on the app side (subfolders of the books folder
  // with the book marker), the current book is kept in the list when it lives
  // outside the library; the metadata (book.yaml), the title of contents.md and the
  // chapter count + reading progress are read per book
  private async refreshBooks() {
    const entries = await fetchBooks();
    const tiles: BookTile[] = [];
    const withMeta: BookEntry[] = [];
    const lastOpenedMap = readLastOpenedMap();
    for (const entry of entries) {
      const [contents, toc, meta] = await Promise.all([
        readBookFile(entry.root, 'contents.md'),
        readBookFile(entry.root, 'toc.yaml'),
        readBookMeta(entry.root),
      ]);
      const source = toc.ok ? toc.content ?? '' : contents.content ?? '';
      const parsedToc = toc.ok ? tocFromYaml(source) : parseContents(source);
      const chapterFiles = parsedToc.parts.flatMap((part) => part.chapters.map((ch) => ch.file));
      const chapters = chapterFiles.length;
      const tileBookKey = computeBookKey(meta.title, contents.content ?? '', parsedToc, entry.root);
      const doneSet = readCompletedSet(tileBookKey, entry.root);
      const doneChapters = chapterFiles.filter((file) => doneSet.has(file)).length;
      const progressPct = chapters > 0 ? Math.round((doneChapters / chapters) * 100) : 0;
      const lastOpenedAt =
        lastOpenedMap[tileBookKey] ?? lastOpenedMap[entry.root] ?? (entry.current ? Date.now() : 0);
      // the metadata wins over the name of the folder and the heading of contents.md;
      // the cover the metadata names wins over the cover.* file found in the folder
      const title = meta.title || bookTitle(contents.content ?? '');
      const cover = meta.cover || entry.cover;
      withMeta.push({ ...entry, meta, cover });
      tiles.push({
        name: entry.name,
        root: entry.root,
        current: entry.current,
        cover: cover ? await coverUrl(entry.root, cover) : '',
        title,
        authors: meta.authors.join(', '),
        chapters,
        doneChapters,
        progressPct,
        lastOpenedAt,
        bookKey: tileBookKey,
        meta,
      });
    }
    this.books = withMeta;
    this.tiles = tiles;
    // the selected category can disappear with the library change: fall back to «all»
    if (this.libraryCategory && !this.libraryCategories().includes(this.libraryCategory)) {
      this.libraryCategory = '';
    }
  }

  // the books folder is picked in the app and typed in the browser dev mode;
  // both persist it, and the library is re-scanned
  private async saveBooksDir(path: string) {
    if (this.webLibrary) return;
    const res = await setBooksDir(path);
    if (res.ok && res.root) this.booksDir = res.root;
    void this.refreshBooks();
  }

  private async pickBooksDir() {
    if (this.webLibrary) return;
    const dir = await chooseBooksDir();
    if (!dir) return;
    this.booksDir = dir;
    void this.refreshBooks();
  }

  private async openBookDialog() {
    if (this.mobileViewport) this.closeMobileOverlays();
    this.bookOpen = true;
    if (this.webLibrary) {
      await this.updateComplete;
      await this.openDialogRef.value?.refreshServerLibrary();
    }
  }

  // a book the dialog produced: a downloaded bundle (the library folder it was
  // written into) or a folder the reader pointed at. The dialog closes, the switch
  // goes through the unsaved-changes dialog like any other book switch
  private openFromDialog(root: string) {
    this.bookOpen = false;
    if (root) this.openBook(root);
  }

  // switch the app to a book of the library; unsaved changes are confirmed the
  // same way as a chapter switch
  private openBook(root: string) {
    if (this.dirty) {
      this.openPending = { chapter: null, bookRoot: root };
      this.confirmOpen = true;
      return;
    }
    void this.doOpenBook(root);
  }

  private async doOpenBook(
    root: string,
    options?: { openFirstChapter?: boolean; target?: { file: string; anchor?: string; line?: number } }
  ) {
    this.saveScrollPos();
    const res = await setBookRoot(root);
    if (!res.ok) {
      // the book folder was moved or deleted: say so instead of silently staying
      // on the current screen — the tile click visibly does nothing otherwise
      const t = getTranslation(this.currentLang);
      this.showNotice(res.message ? `${t.viewer.bookOpenFailed}: ${res.message}` : t.viewer.bookOpenFailed);
      return;
    }
    clearBookImageCache(this.rootPath);
    this.rootPath = res.root ?? root;
    clearBookImageCache(this.rootPath);
    await this.loadBook(Boolean(options?.openFirstChapter), options?.target);
    void this.refreshBooks();
  }

  private async openCreateBook() {
    if (this.webLibrary) return;
    this.createBookOpen = true;
    await this.updateComplete;
    this.createBookDialogRef.value?.reset();
  }

  private async handleBookCreated(detail: BookCreatedDetail) {
    this.createBookOpen = false;
    const a = getTranslation(this.currentLang).authoring;
    if (detail.openSplit) {
      this.setMode('split');
    }
    if (this.dirty) {
      this.openPending = {
        chapter: null,
        bookRoot: detail.root,
        openFirstChapter: detail.openSplit,
      };
      this.confirmOpen = true;
      return;
    }
    await this.doOpenBook(detail.root, { openFirstChapter: detail.openSplit });
    this.showNotice(
      a.createBookSuccess
        .replace('{name}', detail.name)
        .replace('{n}', String(detail.written))
    );
  }

  private async openBookBuilder(tab: 'toc' | 'meta' = 'toc') {
    if (this.webLibrary || !this.rootPath) return;
    this.bookBuilderTab = tab;
    this.bookBuilderOpen = true;
    await this.updateComplete;
    await this.bookBuilderDialogRef.value?.loadFromBook();
  }

  private async handleBookStructureSaved(detail: BookStructureSavedDetail) {
    this.bookBuilderOpen = false;
    const oldKey = this.bookKey;
    clearBookImageCache(this.rootPath);
    this.bookFilesCache = null;
    this.bookCatalog = [];
    this.bookMeta = detail.meta;
    this.toc = detail.toc;
    this.rootFound = true;
    const newKey = computeBookKey(detail.meta.title, '', detail.toc, this.rootPath);
    migrateBookKeyStorage(oldKey, newKey);
    this.bookKey = newKey;
    await this.buildToc();
    this.loadCollapsedParts();
    this.loadCollapsedChapters();
    this.loadCompletedChapters();
    this.bookmarks = loadBookmarks(this.bookKey);
    this.refreshChapterAnnCounts();
    void this.ensureBookCorpus();
    void this.refreshBooks();

    if (this.doc && !this.doc.external) {
      if (this.doc.id === 'contents' && detail.contentsUpdated && !this.dirty) {
        const contentsRes = await readFile(this.contentsFile);
        await this.fileContentAndPreview(contentsRes.content ?? '', !contentsRes.ok);
      } else if (this.missing && detail.createdFiles.includes(this.doc.file)) {
        void this.doOpenBookFile(this.doc.file);
      }
    }
    this.showNotice(getTranslation(this.currentLang).authoring.structureSaved);
  }

  private handleBuilderOpenChapter(file: string) {
    this.bookBuilderOpen = false;
    const ch = this.toc?.parts.flatMap((p) => p.chapters).find((c) => c.file === file);
    if (ch) this.openDoc(ch);
    else this.openBookFile(file);
  }

  // a transient notification: book-open failures and similar one-off events that
  // have no other status surface
  private showNotice(text: string) {
    this.notice = text;
    if (this.noticeTimer !== null) window.clearTimeout(this.noticeTimer);
    this.noticeTimer = window.setTimeout(() => {
      this.notice = '';
      this.noticeTimer = null;
    }, 6000);
  }

  // closing a book returns to the start screen; the book folder stays the app root,
  // so the tile list marks the book the reader left and the switcher keeps it
  private closeBook() {
    if (this.screen === 'start') return;
    if (this.dirty) {
      this.openPending = { chapter: null, close: true };
      this.confirmOpen = true;
      return;
    }
    this.saveScrollPos();
    this.zenMode = false;
    this.catalogOpen = false;
    this.clearHoverPreview();
    this.closeMobileOverlays();
    this.screen = 'start';
    void this.refreshBooks();
  }

  // taking a book out of the library list: the files on disk stay, the shell drops
  // the entry; the removal is confirmed in a dialog, and the current book closes
  // first (its unsaved changes go through the same dialog as «Закрыть книгу»)
  private hasMeta(tile: BookTile): boolean {
    const m = tile.meta;
    return Boolean(m.title || m.subtitle || m.authors.length || m.edition || m.description || m.categories.length || m.tags.length || m.language || m.license || m.version || m.updated);
  }

  // the distinct categories of the library, in display form, sorted; the tiles
  // filter by them case-insensitively, so «Математика» and «математика» are one
  private libraryCategories(): string[] {
    const seen = new Map<string, string>();
    for (const tile of this.tiles) {
      for (const category of tile.meta.categories) {
        const trimmed = category.trim();
        const key = trimmed.toLowerCase();
        if (key && !seen.has(key)) seen.set(key, trimmed);
      }
    }
    return [...seen.values()].sort((a, b) => a.localeCompare(b, this.currentLang));
  }

  private setLibrarySort(sort: LibrarySort) {
    if (this.librarySort === sort) return;
    this.librarySort = sort;
    try {
      localStorage.setItem(LIBRARY_SORT_KEY, sort);
    } catch {
      // ignore storage errors
    }
  }

  private filteredAndSortedTiles(): BookTile[] {
    const q = this.libraryFilter.trim().toLowerCase();
    const category = this.libraryCategory.trim().toLowerCase();
    const filtered = q
      ? this.tiles.filter(
          (tile) =>
            (tile.title || tile.name).toLowerCase().includes(q) ||
            tile.name.toLowerCase().includes(q) ||
            tile.authors.toLowerCase().includes(q) ||
            tile.meta.subtitle.toLowerCase().includes(q) ||
            tile.meta.description.toLowerCase().includes(q) ||
            tile.meta.categories.join(',').toLowerCase().includes(q) ||
            tile.meta.tags.join(',').toLowerCase().includes(q)
        )
      : [...this.tiles];
    const byCategory = category
      ? filtered.filter((tile) =>
          tile.meta.categories.some((c) => c.trim().toLowerCase() === category)
        )
      : filtered;

    if (this.librarySort === 'title') {
      return byCategory.sort((a, b) =>
        (a.title || a.name).localeCompare(b.title || b.name, this.currentLang)
      );
    }
    if (this.librarySort === 'progress') {
      return byCategory.sort(
        (a, b) =>
          b.progressPct - a.progressPct ||
          b.doneChapters - a.doneChapters ||
          (a.title || a.name).localeCompare(b.title || b.name, this.currentLang)
      );
    }
    return byCategory.sort(
      (a, b) =>
        b.lastOpenedAt - a.lastOpenedAt ||
        (b.current ? 1 : 0) - (a.current ? 1 : 0) ||
        (a.title || a.name).localeCompare(b.title || b.name, this.currentLang)
    );
  }

  private openMeta(tile: BookTile, editMode = false) {
    this.metaTile = tile;
    this.metaDraft = {
      ...tile.meta,
      title: tile.meta.title || tile.title || tile.name,
      authors: [...tile.meta.authors],
      categories: [...tile.meta.categories],
      tags: [...tile.meta.tags],
    };
    this.metaAuthorsText = tile.meta.authors.join(', ');
    this.metaCategoriesText = tile.meta.categories.join(', ');
    this.metaTagsText = tile.meta.tags.join(', ');
    this.metaEditMode = this.webLibrary ? false : editMode;
    this.metaSaving = false;
    this.metaOpen = true;
  }

  private async saveMetaModal() {
    const tile = this.metaTile;
    if (!tile || this.metaSaving) return;
    const t = getTranslation(this.currentLang);
    this.metaSaving = true;
    try {
      const authors = this.metaAuthorsText
        .split(',')
        .map((a) => a.trim())
        .filter(Boolean);
      const categories = this.metaCategoriesText
        .split(',')
        .map((c) => c.trim())
        .filter(Boolean);
      const tags = this.metaTagsText
        .split(',')
        .map((x) => x.trim())
        .filter(Boolean);
      const nextMeta: BookMeta = {
        ...this.metaDraft,
        title: this.metaDraft.title.trim(),
        subtitle: this.metaDraft.subtitle.trim(),
        authors,
        categories,
        tags,
        edition: this.metaDraft.edition.trim(),
        description: this.metaDraft.description.trim(),
        language: this.metaDraft.language.trim(),
        license: this.metaDraft.license.trim(),
        version: this.metaDraft.version.trim(),
        updated: new Date().toISOString().slice(0, 10),
      };
      const yaml = serializeBookMeta(nextMeta);
      const res = await writeBookFile(tile.root, 'book.yaml', yaml);
      if (!res.ok) {
        this.showNotice(t.library.metaSaveFailed);
        return;
      }

      const [contentsRes, tocRes] = await Promise.all([
        readBookFile(tile.root, this.contentsFile),
        readBookFile(tile.root, this.tocFile),
      ]);
      const source = tocRes.ok ? tocRes.content ?? '' : contentsRes.content ?? '';
      const parsedToc = tocRes.ok ? tocFromYaml(source) : parseContents(source);
      const newKey = computeBookKey(nextMeta.title, contentsRes.content ?? '', parsedToc, tile.root);
      migrateBookKeyStorage(tile.bookKey, newKey);

      if (tile.current || tile.root === this.rootPath) {
        this.bookMeta = nextMeta;
        if (this.toc) {
          const fallbackTitle = bookTitle(contentsRes.content ?? '') || parsedToc.title;
          this.toc = { ...this.toc, title: nextMeta.title || fallbackTitle };
        }
        this.bookKey = newKey;
        this.loadCollapsedParts();
        this.loadCollapsedChapters();
        this.loadCompletedChapters();
        this.bookmarks = loadBookmarks(this.bookKey);
        this.refreshChapterAnnCounts();
        this.loadDocAnnotations();
      }

      await this.refreshBooks();
      const updatedTile = this.tiles.find((item) => item.root === tile.root) ?? {
        ...tile,
        title: nextMeta.title || tile.title,
        authors: nextMeta.authors.join(', '),
        bookKey: newKey,
        meta: nextMeta,
      };
      this.metaTile = updatedTile;
      this.metaEditMode = false;
      this.showNotice(t.library.metaSaved);
    } catch {
      this.showNotice(t.library.metaSaveFailed);
    } finally {
      this.metaSaving = false;
    }
  }

  private removeTile(tile: BookTile) {
    if (tile.current) {
      if (this.dirty) {
        this.openPending = { chapter: null, close: true, removeRoot: tile.root };
        this.confirmOpen = true;
        return;
      }
      this.saveScrollPos();
      this.screen = 'start';
    }
    this.removeRoot = tile.root;
    this.removeName = tile.title || tile.name;
    this.removeOpen = true;
  }

  private cancelRemove() {
    this.removeOpen = false;
    this.removeRoot = '';
    this.removeName = '';
  }

  private confirmRemove() {
    const root = this.removeRoot;
    this.removeOpen = false;
    this.removeRoot = '';
    this.removeName = '';
    if (root) void removeBook(root).then(() => this.refreshBooks());
  }

  // the demo books of the repository (the folder examples/ holds one book per
  // subfolder): asked on first launch, the answer goes to settings, so the question
  // comes once. On accept the library folder is secured (the native picker when it
  // is not set) and every book folder of examples/ is downloaded through GitHub
  private demoNo() {
    this.demoOpen = false;
    void setDemoAsked(true);
  }

  private async demoYes() {
    if (this.demoBusy) return;
    const t = getTranslation(this.currentLang);
    if (!this.booksDir) {
      const picked = await chooseBooksDir();
      if (picked) {
        const res = await setBooksDir(picked);
        if (res.ok && res.root) this.booksDir = res.root;
      }
      if (!this.booksDir) {
        this.demoKind = 'error';
        this.demoStatus = t.library.demoNeedDir;
        return;
      }
    }
    this.demoBusy = true;
    this.demoDone = 0;
    this.demoTotal = 0;
    this.demoStatus = '';
    try {
      const books = await loadDemoBooks((done, total) => {
        this.demoDone = done;
        this.demoTotal = total;
        this.demoStatus = t.library.downloading
          .replace('{done}', String(done))
          .replace('{total}', String(total));
      });
      await setDemoAsked(true);
      this.demoKind = 'ok';
      this.demoStatus = t.library.demoDone.replace('{n}', String(books.length));
      this.demoOpen = false;
      void this.refreshBooks();
    } catch (e) {
      this.demoKind = 'error';
      this.demoStatus = t.library.failed.replace('{error}', String(e));
    } finally {
      this.demoBusy = false;
    }
  }

  // topic outline entries: heading blocks in document order, label stripped of
  // inline markdown markup, carrying 1-based source line for editor navigation
  private outlineItems(source: string): OutlineItem[] {
    if (source === this.cachedOutlineSource) {
      return this.cachedOutline;
    }
    const items: OutlineItem[] = [];
    const walk = (blocks: MarkdownBlock[]) => {
      for (const block of blocks) {
        if (/^h[1-6]$/.test(block.type)) {
          items.push({
            level: Number(block.type.slice(1)),
            label: plainHeadingText(block.text || ''),
            line: block.startLine,
          });
        } else if (block.type === 'quote' && block.blocks) {
          walk(block.blocks);
        }
      }
    };
    walk(parseMarkdownBlocks(source));
    this.cachedOutlineSource = source;
    this.cachedOutline = items;
    return items;
  }

  private articleHeadings(): NodeListOf<HTMLHeadingElement> | null {
    const root = this.shadowRoot as ShadowRoot | null;
    const md = root?.querySelector('app-markdown') ?? null;
    return md?.shadowRoot?.querySelectorAll('h1,h2,h3,h4,h5,h6') ?? null;
  }

  // scroll-spy without a scroll listener: a scroll event listener on the pane
  // makes the pane a main-thread scroller, so every wheel movement after the
  // renderer goes idle has to wake the main thread — the freeze on the first
  // scroll move. IntersectionObserver keeps the pane composited: the compositor
  // scrolls alone, and the spy runs only when a heading crosses the spy line
  private headingObserver: IntersectionObserver | null = null;
  private headingEls: HTMLHeadingElement[] = [];

  private spyHeadings(): void {
    const pane = this.previewPane;
    if (!pane || this.headingEls.length === 0) return;
    const top = this.isDocScrolling()
      ? this.getStickyTopOffset()
      : pane.getBoundingClientRect().top;
    let idx = 0;
    for (let i = 0; i < this.headingEls.length; i++) {
      if (this.headingEls[i].getBoundingClientRect().top - top <= 96) idx = i;
    }
    if (idx === this.activeHeadingIndex) return;
    this.activeHeadingIndex = idx;

    if (!this.doc || this.mode === 'edit') return;

    if (
      this.isRestoringHistory ||
      this.programmaticScrollDepth > 0 ||
      performance.now() < this.scrollHistorySuppressUntil ||
      !this.hasScrolledSinceNav
    ) {
      return;
    }

    this.pendingSpyIdx = idx;
    if (this.spyHistoryTimer !== null) window.clearTimeout(this.spyHistoryTimer);
    this.spyHistoryTimer = window.setTimeout(() => {
      this.spyHistoryTimer = null;
      this.flushPendingSpyHistory();
    }, 750);
  }

  private observeHeadings(): void {
    const pane = this.previewPane;
    const heads = this.articleHeadings();
    this.headingObserver?.disconnect();
    this.headingObserver = null;
    this.headingEls = heads ? Array.from(heads) : [];
    if (!pane || this.headingEls.length === 0) return;
    // the observer root is the viewport (null): the headings live in the
    // app-markdown shadow tree, and IntersectionObserver ignores a root from a
    // different tree, so a pane-rooted observer never fires. The viewport band is
    // shrunk to the spy line — pane top (or sticky header height in doc scroll)
    // + 96px — so a crossing fires the spy, which reads the exact positions
    const spyBase = this.isDocScrolling()
      ? this.getStickyTopOffset()
      : Math.round(pane.getBoundingClientRect().top);
    const spyLine = Math.max(0, spyBase + 96);
    const observer = new IntersectionObserver(() => this.spyHeadings(), {
      root: null,
      rootMargin: `-${spyLine}px 0px 0px 0px`,
      threshold: 0,
    });
    for (const head of this.headingEls) observer.observe(head);
    this.headingObserver = observer;
    this.spyHeadings();
  }

  // the markdown component re-renders on content change, and the heading
  // elements exist only after its update, so the observer is rebuilt on that
  // update (content, language, zoom, pane re-created by the mode switch)
  private async watchHeadings(): Promise<void> {
    const md = this.shadowRoot?.querySelector('app-markdown') as
      | (HTMLElement & { updateComplete?: Promise<unknown> })
      | null;
    await (md?.updateComplete ?? Promise.resolve());
    this.observeHeadings();
  }

  private async scrollToHeading(index: number, recordHistory = false) {
    if (this.mobileViewport) this.closeMobileOverlays();
    if (recordHistory && this.doc) {
      const outlineSource = this.mode === 'edit' ? this.editorValue : this.previewContent;
      const item = this.outlineItems(outlineSource)[index];
      const head = this.articleHeadings()?.[index];
      const targetLabel = item?.label || (head?.textContent || '').trim() || this.doc.label;
      const slug = head?.getAttribute('data-slug') || (targetLabel ? headingSlug(targetLabel) : '');
      this.captureDepartureScroll(true, true);
      this.cancelPendingSpyHistory();
      this.beginProgrammaticScroll();
      this.recordNavEntry({
        kind: this.doc.external ? 'external' : 'book',
        file: this.doc.file,
        label: this.doc.label,
        anchor: slug || undefined,
        line: item?.line,
        targetLabel,
        source: 'outline',
      });
    } else {
      this.beginProgrammaticScroll();
    }
    try {
      this.activeHeadingIndex = index;
      if (this.mode !== 'edit') {
        let target = this.articleHeadings()?.[index];
        if (!target) {
          const md = this.markdownEl();
          if (md?.hasPendingRender()) {
            await md.ensureAllRendered();
            target = this.articleHeadings()?.[index];
          }
        }
        if (target) {
          if (recordHistory && this.doc && !this.isRestoringHistory) {
            const headText = (target.textContent || '').trim();
            const resolvedSlug = target.getAttribute('data-slug') || (headText ? headingSlug(headText) : '');
            const rawLine = Number(target.getAttribute('data-line') || '0');
            const resolvedLine = Number.isFinite(rawLine) && rawLine > 0 ? rawLine : undefined;
            if (resolvedSlug) {
              this.navHistory.refineCurrent({
                anchor: resolvedSlug,
                ...(resolvedLine ? { line: resolvedLine } : {}),
              });
              this.syncNavHistoryState();
            }
          }
          await this.alignToTop(target);
        }
        this.spyHeadings();
        this.updateReadingProgress();
      }
      if (this.mode !== 'view') {
        const outlineSource = this.mode === 'edit' ? this.editorValue : this.previewContent;
        const item = this.outlineItems(outlineSource)[index];
        if (item?.line) this.editorEl()?.revealLine(item.line);
      }
    } finally {
      this.endProgrammaticScroll(900);
    }
  }

  // content-visibility skips off-screen blocks, so a block that is about to be
  // reached is measured by its intrinsic size until it renders: scrolling to a
  // heading lands imprecisely on the first visit and the layout grows under the
  // scroll. Re-align on the following frames until the heading sits at the top.
  private alignToTop(target: Element, frames = 10): Promise<void> {
    const pane = this.previewPane;
    if (!pane) return Promise.resolve();
    if (this.isDocScrolling()) {
      const topOffset = this.getStickyTopOffset();
      const delta = target.getBoundingClientRect().top - topOffset;
      if (delta > 1 || delta < -1) {
        window.scrollBy({ top: delta, behavior: 'auto' });
      }
    } else {
      const delta = target.getBoundingClientRect().top - pane.getBoundingClientRect().top;
      if (delta > 1 || delta < -1) pane.scrollTop += delta;
    }
    if (frames <= 1) return Promise.resolve();
    return new Promise<void>((resolve) => {
      requestAnimationFrame(() => {
        if (this.previewPane !== pane) {
          resolve();
          return;
        }
        void this.alignToTop(target, frames - 1).then(resolve);
      });
    });
  }

  private openContents(
    anchor?: string,
    line?: number,
    navMeta?: { source?: NavEntrySource; targetLabel?: string; scrollTop?: number }
  ) {
    if (this.mobileViewport) this.closeMobileOverlays();
    if (this.doc?.id === 'contents') {
      if ((line && line > 0) || anchor || typeof navMeta?.scrollTop === 'number') {
        void this.doJumpInCurrentFile(line, anchor, navMeta);
      } else {
        this.scrollToTop();
      }
      return;
    }
    if (this.dirty) {
      this.openPending = {
        chapter: null,
        anchor,
        line,
        scrollTop: navMeta?.scrollTop,
        navSource: navMeta?.source,
        navTargetLabel: navMeta?.targetLabel,
      };
      this.confirmOpen = true;
      return;
    }
    void this.doOpenContents(anchor, line, navMeta);
  }

  private async doOpenContents(
    anchor?: string,
    line?: number,
    navMeta?: { source?: NavEntrySource; targetLabel?: string; scrollTop?: number }
  ) {
    const label = getTranslation(this.currentLang).viewer.contentsDoc;
    this.captureDepartureScroll(true, true);
    this.cancelPendingSpyHistory();
    this.beginProgrammaticScroll();
    try {
      this.recordNavEntry({
        kind: 'book',
        file: this.contentsFile,
        label,
        anchor: anchor || undefined,
        line: line && line > 0 ? line : undefined,
        scrollTop: navMeta?.scrollTop,
        targetLabel: navMeta?.targetLabel || anchor || label,
        source: navMeta?.source ?? (line ? 'search' : anchor ? 'outline' : 'open'),
      });
      this.saveScrollPos();
      this.doc = { id: 'contents', label, file: this.contentsFile };
      this.activeChapterId = 'contents';
      this.loadDocAnnotations();
      const res = await readFile(this.contentsFile);
      await this.fileContentAndPreview(res.content ?? '', !res.ok);
      this.activeHeadingIndex = 0;
      await this.scrollAfterLoad(anchor, line, navMeta?.scrollTop);
    } finally {
      this.endProgrammaticScroll(1000);
    }
  }

  private async fileContentAndPreview(content: string, missing: boolean) {
    this.savedContent = content;
    this.editorValue = content;
    this.missing = missing;
    this.justSaved = false;
    if (this.justSavedTimer !== null) {
      window.clearTimeout(this.justSavedTimer);
      this.justSavedTimer = null;
    }
    this.setDirty(false);
    // the editor keeps the raw markdown, the preview gets the pictures: a
    // relative image path is read through the file API as a data: URL
    await this.setPreview(content);
  }

  // the preview content is the markdown with every book image resolved; the read
  // is cached per file, so re-opening a chapter costs nothing. A slower image read
  // must not overwrite a preview the reader has already moved to
  private async setPreview(content: string) {
    const resolved = await resolveImages(content, this.rootPath);
    if (this.editorValue === content) this.previewContent = resolved;
  }

  // a TOC chapter link: open the chapter file the link points to
  private openDoc(
    chapter: TocChapter,
    anchor?: string,
    line?: number,
    navMeta?: { source?: NavEntrySource; targetLabel?: string; scrollTop?: number }
  ) {
    if (this.mobileViewport) this.closeMobileOverlays();
    if (this.dirty) {
      this.openPending = {
        chapter,
        anchor,
        line,
        scrollTop: navMeta?.scrollTop,
        navSource: navMeta?.source,
        navTargetLabel: navMeta?.targetLabel,
      };
      this.confirmOpen = true;
      return;
    }
    void this.doOpen(chapter, anchor, line, navMeta);
  }

  private async doOpen(
    chapter: TocChapter,
    anchor?: string,
    line?: number,
    navMeta?: { source?: NavEntrySource; targetLabel?: string; scrollTop?: number }
  ) {
    this.captureDepartureScroll(true, true);
    this.cancelPendingSpyHistory();
    this.beginProgrammaticScroll();
    try {
      this.recordNavEntry({
        kind: 'book',
        file: chapter.file,
        label: chapter.label,
        anchor: anchor || undefined,
        line: line && line > 0 ? line : undefined,
        scrollTop: navMeta?.scrollTop,
        targetLabel: navMeta?.targetLabel || anchor || chapter.label,
        source: navMeta?.source ?? (line ? 'search' : anchor ? 'outline' : 'open'),
      });
      this.saveScrollPos();
      const res = await readFile(chapter.file);
      this.doc = { id: chapter.id, label: chapter.label, file: chapter.file };
      this.loadDocAnnotations();
      await this.fileContentAndPreview(res.content ?? '', !res.ok);
      this.activeChapterId = chapter.id;
      localStorage.setItem(this.lastKey(), chapter.file);
      this.activeHeadingIndex = 0;
      await this.scrollAfterLoad(anchor, line, navMeta?.scrollTop);
    } finally {
      this.endProgrammaticScroll(1000);
    }
  }

  // open any book-relative markdown file linked inside prose (e.g. appendix not listed in TOC)
  private openBookFile(
    file: string,
    anchor?: string,
    line?: number,
    navMeta?: { source?: NavEntrySource; targetLabel?: string; scrollTop?: number }
  ) {
    if (this.mobileViewport) this.closeMobileOverlays();
    if (this.dirty) {
      this.openPending = {
        chapter: null,
        bookFile: file,
        anchor,
        line,
        scrollTop: navMeta?.scrollTop,
        navSource: navMeta?.source,
        navTargetLabel: navMeta?.targetLabel,
      };
      this.confirmOpen = true;
      return;
    }
    void this.doOpenBookFile(file, anchor, line, navMeta);
  }

  private async doOpenBookFile(
    file: string,
    anchor?: string,
    line?: number,
    navMeta?: { source?: NavEntrySource; targetLabel?: string; scrollTop?: number }
  ) {
    this.captureDepartureScroll(true, true);
    this.cancelPendingSpyHistory();
    this.beginProgrammaticScroll();
    try {
      this.recordNavEntry({
        kind: 'book',
        file,
        label: file,
        anchor: anchor || undefined,
        line: line && line > 0 ? line : undefined,
        scrollTop: navMeta?.scrollTop,
        targetLabel: navMeta?.targetLabel || anchor || file,
        source: navMeta?.source ?? (line ? 'search' : anchor ? 'outline' : 'open'),
      });
      this.saveScrollPos();
      const res = await readFile(file);
      this.doc = { id: `file:${file}`, label: file, file };
      this.loadDocAnnotations();
      await this.fileContentAndPreview(res.content ?? '', !res.ok);
      this.activeChapterId = this.doc.id;
      this.activeHeadingIndex = 0;
      await this.scrollAfterLoad(anchor, line, navMeta?.scrollTop);
    } finally {
      this.endProgrammaticScroll(1000);
    }
  }

  // «Открыть файл…»: in the Tauri shell the system dialog picks a markdown file
  // (the picked file joins the list), in Web Library mode a browser file input picks
  // local markdown files, and in local browser dev mode the path dialog opens (with
  // a computer file-picker fallback button inside it)
  private async pickMdFile() {
    if (this.webLibrary) {
      this.mdFileInputRef.value?.click();
      return;
    }
    if (!this.canChooseRoot) {
      this.pathOpen = true;
      return;
    }
    const path = await chooseMdFile();
    if (path) void this.openMdFile(path);
  }

  private async handleMdFilePick(e: Event) {
    const input = e.target as HTMLInputElement;
    const files = input.files ? Array.from(input.files) : [];
    input.value = '';
    if (files.length === 0) return;
    await this.openBrowserMdFiles(files);
  }

  private async openBrowserMdFiles(files: File[]) {
    const mdFiles = files.filter((f) => /\.(md|markdown|txt)$/i.test(f.name));
    if (mdFiles.length === 0) {
      this.showNotice(getTranslation(this.currentLang).viewer.dropUnsupported);
      return;
    }
    const loaded = await Promise.all(
      mdFiles.map(async (file) => ({
        key: `local-file:${file.name}`,
        name: file.name,
        content: await file.text(),
      }))
    );
    for (const item of loaded) {
      this.browserLocalFiles.set(item.key, { name: item.name, content: item.content });
    }
    let nextOpenFiles = this.openFiles;
    for (let i = loaded.length - 1; i >= 0; i--) {
      const item = loaded[i];
      nextOpenFiles = [
        { path: item.key, name: item.name, missing: false },
        ...nextOpenFiles.filter((f) => f.path !== item.key),
      ];
    }
    this.openFiles = nextOpenFiles;
    this.openMdFile(loaded[0].key);
  }

  private async readExternalContent(path: string): Promise<{ ok: boolean; content?: string }> {
    const local = this.browserLocalFiles.get(path);
    if (local) return { ok: true, content: local.content };
    if (this.webLibrary) return { ok: false };
    return readAny(path);
  }

  private async syncOpenFilesList(
    action: 'add' | 'remove',
    path: string,
    name?: string
  ): Promise<OpenFile[]> {
    if (this.webLibrary || this.browserLocalFiles.has(path)) {
      if (action === 'remove') {
        this.browserLocalFiles.delete(path);
        return this.openFiles.filter((f) => f.path !== path);
      }
      const entryName =
        name ||
        this.browserLocalFiles.get(path)?.name ||
        path.split(/[\\/]/).filter(Boolean).pop() ||
        path;
      return [{ path, name: entryName, missing: false }, ...this.openFiles.filter((f) => f.path !== path)];
    }
    return changeOpenFile(path, action);
  }

  // a file the reader picked: open it as a document. The file lives outside the
  // book, so the read goes through the absolute-path API (or the browser in-memory
  // store when picked in browser mode), and the file joins the list of opened files.
  // Files handed over by the shell (the .md association at startup and the open-file
  // events while running) open in focus mode
  private openMdFile(path: string, zen = false) {
    if (this.webLibrary && !this.browserLocalFiles.has(path)) return;
    if (this.mobileViewport) this.closeMobileOverlays();
    if (this.dirty) {
      this.openPending = { chapter: null, mdPath: path, mdZen: zen };
      this.confirmOpen = true;
      return;
    }
    void this.doOpenMd(path, zen);
  }

  private async doOpenMd(path: string, zen = false) {
    this.captureDepartureScroll(true, true);
    this.cancelPendingSpyHistory();
    this.beginProgrammaticScroll();
    try {
      this.saveScrollPos();
      // a shell-launched file opens in focus mode: a single file, no side panels
      if (zen) this.zenMode = true;
      const localEntry = this.browserLocalFiles.get(path);
      const label = localEntry?.name ?? path.split(/[\\/]/).filter(Boolean).pop() ?? path;
      this.recordNavEntry({
        kind: 'external',
        file: path,
        label,
        targetLabel: label,
        source: 'open',
      });
      const res = await this.readExternalContent(path);
      this.catalogOpen = false;
      this.searchOpen = false;
      if (!res.ok) {
        // the missing file opens as an empty missing document: the topbar status chip
        // («Файл не найден») is the feedback, no sidebar line
        this.screen = 'book';
        this.doc = {
          id: `md:${path}`,
          label,
          file: path,
          external: true,
        };
        this.docAnnotations = [];
        await this.fileContentAndPreview('', true);
        this.activeChapterId = this.doc.id;
        this.activeHeadingIndex = 0;
        this.openFiles = await this.syncOpenFilesList('add', path, label);
        return;
      }
      this.screen = 'book';
      this.doc = {
        id: `md:${path}`,
        label,
        file: path,
        external: true,
      };
      this.loadDocAnnotations();
      await this.fileContentAndPreview(res.content ?? '', false);
      this.activeChapterId = this.doc.id;
      this.activeHeadingIndex = 0;
      this.openFiles = await this.syncOpenFilesList('add', path, label);
      await this.scrollAfterLoad();
    } finally {
      this.endProgrammaticScroll(1000);
    }
  }

  private returnToActiveBook() {
    if (!this.toc) return;
    if (this.mobileViewport) this.closeMobileOverlays();
    const last = localStorage.getItem(this.lastKey());
    const chapter = last ? this.toc.parts.flatMap((p) => p.chapters).find((c) => c.file === last) : undefined;
    if (chapter) this.openDoc(chapter);
    else this.openContents();
  }

  // a row of the opened-files list: open the file again, drop it from the list
  private async removeOpenFile(path: string) {
    this.openFiles = await this.syncOpenFilesList('remove', path);
    const decision = pickNextAfterClose({
      removedPath: path,
      activeFile: this.doc?.file ?? null,
      remaining: this.openFiles,
      hasActiveBook: this.hasActiveBook,
    });
    if (decision.kind === 'open-file') {
      this.openMdFile(decision.path);
    } else if (decision.kind === 'return-to-book') {
      this.returnToActiveBook();
    } else if (decision.kind === 'start-screen') {
      this.doc = null;
      this.activeChapterId = null;
      this.docAnnotations = [];
      this.missing = false;
      this.previewContent = '';
      this.editorValue = '';
      this.savedContent = '';
      this.setDirty(false);
      this.closeBook();
    }
  }

  // markdown toolbar action, canonical BusinessUI app-blog semantics: replace the
  // current selection with prefix+body+suffix (body = the selected text, or the
  // placeholder when nothing is selected), then re-select the inserted body so
  // typing replaces the placeholder. Monaco's executeEdits fires the change event,
  // so the live preview and the dirty flag update through the normal channel.
  private applyToolbarSnippet(prefix: string, suffix = '', placeholder = '') {
    const monaco = this.editorEl()?.getEditor();
    const model = monaco?.getModel();
    if (!monaco || !model) return;
    const sel = monaco.getSelection();
    const start = sel
      ? model.getOffsetAt({ lineNumber: sel.startLineNumber, column: sel.startColumn })
      : model.getValueLength();
    const end = sel
      ? model.getOffsetAt({ lineNumber: sel.endLineNumber, column: sel.endColumn })
      : model.getValueLength();
    const selected = model.getValue().substring(start, end) || placeholder;
    const inserted = `${prefix}${selected}${suffix}`;
    const pos = model.getPositionAt(end);
    monaco.executeEdits('toolbar', [
      {
        range: {
          startLineNumber: sel ? sel.startLineNumber : pos.lineNumber,
          startColumn: sel ? sel.startColumn : pos.column,
          endLineNumber: sel ? sel.endLineNumber : pos.lineNumber,
          endColumn: sel ? sel.endColumn : pos.column,
        },
        text: inserted,
        forceMoveMarkers: true,
      },
    ]);
    if (selected.length > 0) {
      const bodyStart = model.getPositionAt(start + prefix.length);
      const bodyEnd = model.getPositionAt(start + prefix.length + selected.length);
      monaco.setSelection({
        startLineNumber: bodyStart.lineNumber,
        startColumn: bodyStart.column,
        endLineNumber: bodyEnd.lineNumber,
        endColumn: bodyEnd.column,
      });
    }
    monaco.focus();
  }

  // find in the markdown text: Monaco's built-in find widget, opened through the
  // component API (Ctrl+F in the focused editor does the same)
  private openEditorFind() {
    this.editorEl()?.openFind();
  }

  // the editor settings menu toggles the code editor hooks and persists the choice
  private toggleEditorOption(option: 'lineNumbers' | 'wordWrap') {
    if (option === 'lineNumbers') {
      this.mdLineNumbers = this.mdLineNumbers === 'on' ? 'off' : 'on';
    } else {
      this.mdWordWrap = this.mdWordWrap === 'on' ? 'off' : 'on';
    }
    localStorage.setItem(
      MDOPTS_KEY,
      JSON.stringify({ lineNumbers: this.mdLineNumbers, wordWrap: this.mdWordWrap })
    );
  }

  private handleEditorSettings(e: CustomEvent<MenuItemSelectDetail>) {
    const value = e.detail.value;
    if (value === 'line-numbers') this.toggleEditorOption('lineNumbers');
    else if (value === 'word-wrap') this.toggleEditorOption('wordWrap');
  }

  private schedulePreview() {
    if (this.previewTimer !== null) window.clearTimeout(this.previewTimer);
    // live preview re-parses markdown 250ms after the last keystroke: a 100 KB
    // chapter re-rendered on every char would drop frames
    this.previewTimer = window.setTimeout(() => {
      void this.setPreview(this.editorValue);
    }, 250);
  }

  private async save() {
    if (this.webLibrary || !this.doc || !this.dirty) return;
    // a browser-dropped file has only a basename and no disk path: download it instead
    const isDropOnly = Boolean(this.doc.external && this.doc.id.startsWith('drop:'));
    if (isDropOnly) {
      const saved = await saveTextFile(this.doc.file, this.editorValue);
      if (saved) {
        await this.fileContentAndPreview(this.editorValue, false);
        this.flashJustSaved();
        this.requestUpdate();
      }
      return;
    }
    // a book file is written through the root-restricted API, a picked file is
    // written by its absolute path
    const res = this.doc.external
      ? await writeAny(this.doc.file, this.editorValue)
      : await writeFile(this.doc.file, this.editorValue);
    if (res.ok) {
      if (!this.doc.external && this.bookFilesCache && this.bookFilesRoot === this.rootPath) {
        const idx = this.bookFilesCache.findIndex((f) => f.file === this.doc!.file);
        if (idx >= 0) {
          this.bookFilesCache[idx] = { ...this.bookFilesCache[idx], content: this.editorValue };
        } else {
          this.bookFilesCache.push({ file: this.doc.file, label: this.doc.label, content: this.editorValue });
        }
        this.bookRefIndex = buildBookRefIndex(this.bookFilesCache);
        this.knownRefKeys = new Set(this.bookRefIndex.keys());
        this.bookCatalog = buildBookCatalog(this.bookFilesCache);
      } else if (!this.rootPath && this.catalogOpen) {
        this.bookCatalog = buildBookCatalog([
          { file: this.doc.file, label: this.doc.label, content: this.editorValue },
        ]);
      }
      await this.fileContentAndPreview(this.editorValue, false);
      this.flashJustSaved();
      this.requestUpdate();
    } else {
      this.showNotice(getTranslation(this.currentLang).viewer.saveFailed);
    }
  }

  private toggleStudyMode() {
    this.studyMode = !this.studyMode;
    try {
      localStorage.setItem(STUDY_MODE_KEY, this.studyMode ? '1' : '0');
    } catch {
      // ignore storage errors
    }
  }

  private completedKey(): string {
    return completedKey(this.bookKey);
  }

  private loadCompletedChapters() {
    if (!this.rootPath) {
      this.completedChapters = [];
      return;
    }
    try {
      const parsed = JSON.parse(localStorage.getItem(this.completedKey()) ?? '[]') as unknown;
      this.completedChapters = Array.isArray(parsed)
        ? parsed.filter((item): item is string => typeof item === 'string')
        : [];
    } catch {
      this.completedChapters = [];
    }
  }

  private toggleChapterCompleted(file?: string) {
    if (!file || !this.rootPath) return;
    const next = this.completedChapters.includes(file)
      ? this.completedChapters.filter((f) => f !== file)
      : [...this.completedChapters, file];
    this.completedChapters = next;
    try {
      localStorage.setItem(this.completedKey(), JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  }

  private async ensureBookCorpus(force = false): Promise<BookFileContent[]> {
    const rootAtStart = this.rootPath;
    if (!rootAtStart) return [];
    if (!force && this.bookFilesCache && this.bookFilesRoot === rootAtStart) {
      return this.bookFilesCache;
    }

    const candidates: { file: string; label: string }[] = [
      { file: this.contentsFile, label: getTranslation(this.currentLang).viewer.contentsDoc },
    ];
    const seen = new Set<string>([this.contentsFile]);
    for (const part of this.toc?.parts ?? []) {
      for (const ch of part.chapters) {
        if (!seen.has(ch.file)) {
          seen.add(ch.file);
          candidates.push({ file: ch.file, label: ch.label });
        }
      }
    }
    // every other markdown file of the book folder (appendix_A.md, glossary.md, …)
    // joins the corpus for the book-wide search and the cross-reference index
    for (const file of await listBookMarkdown()) {
      if (!seen.has(file)) {
        seen.add(file);
        candidates.push({ file, label: file });
      }
    }

    const loaded = await Promise.all(
      candidates.map(async (entry) => {
        const res = await readFile(entry.file);
        if (!res.ok) return null;
        return { file: entry.file, label: entry.label, content: res.content ?? '' };
      })
    );
    if (this.rootPath !== rootAtStart) return [];

    const files = loaded.filter((f): f is BookFileContent => f !== null);
    this.bookFilesCache = files;
    this.bookFilesRoot = rootAtStart;
    this.bookRefIndex = buildBookRefIndex(files);
    this.knownRefKeys = new Set(this.bookRefIndex.keys());
    this.bookCatalog = buildBookCatalog(files);
    return files;
  }

  private async openBookCatalog() {
    if (!this.toc || this.isExternalDoc) return;
    if (this.zenMode) this.zenMode = false;
    if (this.mobileViewport) {
      this.sidebarOpen = false;
      this.outlineOpen = false;
      this.scratchpadOpen = false;
      this.mobileMenuOpen = false;
    }
    this.catalogOpen = true;
    await this.updateComplete;
    if (!this.mobileViewport) {
      void this.catalogRef.value?.focusSearch();
    }
    if (!this.rootPath) {
      this.bookCatalog = this.doc
        ? buildBookCatalog([{ file: this.doc.file, label: this.doc.label, content: this.editorValue }])
        : [];
      return;
    }
    if (!this.bookFilesCache || this.bookFilesRoot !== this.rootPath || this.bookCatalog.length === 0) {
      this.catalogLoading = true;
      await this.ensureBookCorpus();
      this.catalogLoading = false;
    }
  }

  private toggleCatalog() {
    if (this.catalogOpen) {
      this.catalogOpen = false;
      return;
    }
    if (!this.toc || this.isExternalDoc) return;
    void this.openBookCatalog();
  }

  private handleCatalogJump(detail: CatalogJumpDetail) {
    const { entry } = detail;
    this.jumpToLocation(entry.file, entry.line, entry.headingSlug, {
      source: 'ref',
      targetLabel: entry.title,
    });
    if (this.mobileViewport || window.matchMedia('(max-width: 1120px)').matches) {
      this.catalogOpen = false;
    }
  }

  private async openBookSearch() {
    if (!this.toc || this.isExternalDoc) return;
    if (this.mobileViewport) this.closeMobileOverlays();
    this.searchOpen = true;
    await this.updateComplete;
    const input = this.shadowRoot?.querySelector('.search-modal-input') as HTMLInputElement | null;
    input?.focus();
    input?.select();
    this.searchingBook = true;
    const files = await this.ensureBookCorpus();
    this.searchingBook = false;
    this.updateBookSearch(this.searchQuery, files);
  }

  private updateBookSearch(query: string, files?: BookFileContent[]) {
    this.searchQuery = query;
    const corpus = files ?? this.bookFilesCache ?? [];
    if (query.trim().length < 2) {
      this.searchResults = [];
      return;
    }
    this.searchResults = searchBookFiles(corpus, query, 120);
  }

  private resolveRefEntrySync(key: string): BookRefEntry | null {
    if (this.bookFilesCache === null && this.toc && !this.isExternalDoc) {
      void this.ensureBookCorpus();
    }
    const entries = this.bookRefIndex.get(key);
    return entries?.find((e) => e.file === this.doc?.file) ?? entries?.[0] ?? null;
  }

  private clearHoverPreview() {
    if (this.hoverShowTimer !== null) {
      window.clearTimeout(this.hoverShowTimer);
      this.hoverShowTimer = null;
    }
    if (this.hoverHideTimer !== null) {
      window.clearTimeout(this.hoverHideTimer);
      this.hoverHideTimer = null;
    }
    if (this.hoverRef !== null) {
      this.hoverRef = null;
    }
  }

  private handleRefHover(detail: {
    key: string;
    fromFocus: boolean;
    rect: { left: number; top: number; right: number; bottom: number };
  }) {
    if (this.mobileViewport) return;
    if (this.hoverHideTimer !== null) {
      window.clearTimeout(this.hoverHideTimer);
      this.hoverHideTimer = null;
    }
    const entry = this.resolveRefEntrySync(detail.key);
    if (!entry) return;
    if (this.hoverShowTimer !== null) {
      window.clearTimeout(this.hoverShowTimer);
      this.hoverShowTimer = null;
    }
    const apply = () => {
      this.hoverShowTimer = null;
      const width = Math.min(440, window.innerWidth - 24);
      const x = Math.max(12, Math.min(detail.rect.left, window.innerWidth - width - 12));
      const spaceBelow = window.innerHeight - detail.rect.bottom;
      const spaceAbove = detail.rect.top;
      const above = spaceBelow < 220 && spaceAbove > spaceBelow;
      const y = above ? Math.max(12, detail.rect.top - 8) : Math.min(window.innerHeight - 12, detail.rect.bottom + 8);
      const availH = above ? Math.max(180, y - 12) : Math.max(180, window.innerHeight - y - 12);
      this.hoverRef = {
        entry,
        x,
        y,
        above,
        maxH: Math.min(360, availH),
        key: detail.key,
      };
    };
    if (detail.fromFocus) {
      apply();
    } else {
      this.hoverShowTimer = window.setTimeout(apply, 150);
    }
  }

  private handleRefHoverLeave() {
    if (this.hoverShowTimer !== null) {
      window.clearTimeout(this.hoverShowTimer);
      this.hoverShowTimer = null;
    }
    if (this.hoverHideTimer !== null) {
      window.clearTimeout(this.hoverHideTimer);
    }
    this.hoverHideTimer = window.setTimeout(() => {
      this.hoverHideTimer = null;
      this.hoverRef = null;
    }, 180);
  }

  private async openRefModal(key: string) {
    this.clearHoverPreview();
    await this.ensureBookCorpus();
    const entries = this.bookRefIndex.get(key);
    // a key can index several statements (numbering restarted between parts):
    // the one in the document the reader is looking at wins
    const entry =
      entries?.find((e) => e.file === this.doc?.file) ?? entries?.[0] ?? null;
    if (entry) {
      this.refEntry = entry;
      this.refMissingKey = null;
    } else {
      this.refEntry = null;
      this.refMissingKey = key;
    }
  }

  private async doJumpInCurrentFile(
    line?: number,
    anchor?: string,
    navMeta?: { source?: NavEntrySource; targetLabel?: string; scrollTop?: number }
  ) {
    if (!this.doc) return;
    this.captureDepartureScroll(true, true);
    this.cancelPendingSpyHistory();
    this.beginProgrammaticScroll();
    try {
      this.recordNavEntry({
        kind: this.doc.external ? 'external' : 'book',
        file: this.doc.file,
        label: this.doc.label,
        anchor: anchor || undefined,
        line: line && line > 0 ? line : undefined,
        scrollTop: navMeta?.scrollTop,
        targetLabel: navMeta?.targetLabel || anchor || this.doc.label,
        source: navMeta?.source ?? (line ? 'search' : 'outline'),
      });
      if (line && line > 0) {
        if (this.mode !== 'edit') {
          await this.markdownEl()?.scrollToLine(line);
          this.observeHeadings();
          this.updateReadingProgress();
          this.spyHeadings();
        }
        if (this.mode !== 'view') this.editorEl()?.revealLine(line);
      } else if (anchor) {
        if (this.mode !== 'edit') {
          await this.scrollToAnchor(anchor);
          this.updateReadingProgress();
        }
      } else if (typeof navMeta?.scrollTop === 'number' && this.mode !== 'edit') {
        this.setScrollTop(navMeta.scrollTop, true);
        this.updateReadingProgress();
        this.spyHeadings();
      }
    } finally {
      this.endProgrammaticScroll(1000);
    }
  }

  private jumpToLocation(
    file: string,
    line?: number,
    anchor?: string,
    navMeta?: { source?: NavEntrySource; targetLabel?: string; scrollTop?: number }
  ) {
    this.searchOpen = false;
    this.refEntry = null;
    this.refMissingKey = null;
    this.clearHoverPreview();

    if (this.doc && !this.doc.external && this.doc.file === file) {
      void this.doJumpInCurrentFile(line, anchor, navMeta);
      return;
    }

    if (file === this.contentsFile) {
      this.openContents(anchor, line, navMeta);
      return;
    }
    const chapter = this.toc?.parts.flatMap((p) => p.chapters).find((c) => c.file === file);
    if (chapter) {
      this.openDoc(chapter, anchor, line, navMeta);
      return;
    }
    this.openBookFile(file, anchor, line, navMeta);
  }

  private insertMoreToolbarItem(key: string) {
    const b = getTranslation(this.currentLang).viewer.editorToolbar;
    const table = `\n| ${b.tableColumn} 1 | ${b.tableColumn} 2 |\n| :--- | ---: |\n| A | 100 |\n`;
    switch (key) {
      case 'quote':
        this.applyToolbarSnippet('\n> ', '\n', b.quote);
        break;
      case 'list':
        this.applyToolbarSnippet('\n- ', '\n', b.list);
        break;
      case 'checklist':
        this.applyToolbarSnippet('\n- [ ] ', '\n', b.checklist);
        break;
      case 'link':
        this.applyToolbarSnippet('[', '](https://example.com)', b.link);
        break;
      case 'image':
        this.imageInputRef.value?.click();
        break;
      case 'table':
        this.applyToolbarSnippet(table, '', '');
        break;
      case 'hr':
        this.applyToolbarSnippet('\n---\n', '', '');
        break;
    }
  }

  private insertTextbookSnippet(key: string) {
    const sn = getTranslation(this.currentLang).viewer.editorToolbar.snippets;
    switch (key) {
      case 'definition':
        this.applyToolbarSnippet(`\n${sn.definitionPrefix}`, '.\n', sn.definitionBody);
        break;
      case 'theorem':
        this.applyToolbarSnippet(`\n${sn.theoremPrefix}`, '.\n', sn.theoremBody);
        break;
      case 'proof':
        this.applyToolbarSnippet(`\n${sn.proofPrefix}`, ' $\\square$ ∎\n', sn.proofBody);
        break;
      case 'remark':
        this.applyToolbarSnippet(`\n${sn.remarkPrefix}`, '\n', sn.remarkBody);
        break;
      case 'example':
        this.applyToolbarSnippet(
          `\n${sn.examplePrefix}`,
          `.\n\n${sn.exampleSolution}\n`,
          sn.exampleBody
        );
        break;
      case 'exercise':
        this.applyToolbarSnippet(`\n${sn.exercisePrefix}`, '\n', sn.exerciseBody);
        break;
      case 'plot':
        this.applyToolbarSnippet('\n```plot\n', '```\n', sn.plotBody);
        break;
      case 'realSet':
        this.applyToolbarSnippet('$', '$', '\\mathbb{R}');
        break;
      case 'quantifiers':
        this.applyToolbarSnippet('$', '$', '\\forall \\varepsilon > 0 \\; \\exists \\delta > 0');
        break;
      case 'limit':
        this.applyToolbarSnippet('$', '$', '\\lim_{x \\to x_0} f(x) = L');
        break;
      case 'sum':
        this.applyToolbarSnippet('$', '$', '\\sum_{n=1}^{\\infty} a_n');
        break;
      case 'integral':
        this.applyToolbarSnippet('$$\n', '\n$$', '\\int_{a}^{b} f(x)\\,dx');
        break;
      case 'fraction':
        this.applyToolbarSnippet('$', '$', '\\frac{a}{b}');
        break;
      case 'cases':
        this.applyToolbarSnippet(
          '$$\nf(x) = \\begin{cases}\n  ',
          ', & x \\ge 0, \\\\\n  0, & x < 0\n\\end{cases}\n$$',
          'x^2'
        );
        break;
    }
  }

  private collapsedPartsKey(): string {
    return collapsedPartsKey(this.bookKey);
  }

  private loadCollapsedParts() {
    if (!this.rootPath) {
      this.collapsedParts = [];
      return;
    }
    try {
      const parsed = JSON.parse(localStorage.getItem(this.collapsedPartsKey()) ?? '[]') as unknown;
      this.collapsedParts = Array.isArray(parsed)
        ? parsed.filter((item): item is string => typeof item === 'string')
        : [];
    } catch {
      this.collapsedParts = [];
    }
  }

  private togglePart(label: string) {
    const next = this.collapsedParts.includes(label)
      ? this.collapsedParts.filter((item) => item !== label)
      : [...this.collapsedParts, label];
    this.collapsedParts = next;
    try {
      localStorage.setItem(this.collapsedPartsKey(), JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  }

  private collapsedChaptersKey(): string {
    return collapsedChaptersKey(this.bookKey);
  }

  private loadCollapsedChapters() {
    if (!this.bookKey) {
      this.collapsedChapters = [];
      return;
    }
    try {
      const parsed = JSON.parse(localStorage.getItem(this.collapsedChaptersKey()) ?? '[]') as unknown;
      this.collapsedChapters = Array.isArray(parsed)
        ? parsed.filter((item): item is string => typeof item === 'string')
        : [];
    } catch {
      this.collapsedChapters = [];
    }
  }

  private toggleChapterCollapsed(id: string) {
    const next = this.collapsedChapters.includes(id)
      ? this.collapsedChapters.filter((item) => item !== id)
      : [...this.collapsedChapters, id];
    this.collapsedChapters = next;
    try {
      localStorage.setItem(this.collapsedChaptersKey(), JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  }

  private adjacentChapters(): { prev: NavTarget | null; next: NavTarget | null } {
    if (!this.toc || !this.doc || this.doc.external) return { prev: null, next: null };
    const chapters = this.toc.parts.flatMap((p) => p.chapters);
    if (chapters.length === 0) return { prev: null, next: null };
    if (this.doc.id === 'contents') {
      return { prev: null, next: { kind: 'chapter', chapter: chapters[0] } };
    }
    const idx = chapters.findIndex((c) => c.id === this.activeChapterId || c.file === this.doc?.file);
    if (idx < 0) return { prev: null, next: null };
    const prev: NavTarget =
      idx === 0
        ? { kind: 'contents', label: getTranslation(this.currentLang).viewer.tocTitle }
        : { kind: 'chapter', chapter: chapters[idx - 1] };
    const next: NavTarget | null =
      idx + 1 < chapters.length ? { kind: 'chapter', chapter: chapters[idx + 1] } : null;
    return { prev, next };
  }

  private navigateChapter(target: NavTarget) {
    if (target.kind === 'contents') this.openContents();
    else this.openDoc(target.chapter);
  }

  private handleChecklistToggle(line: number, checked: boolean) {
    if (this.webLibrary || !this.doc || this.missing) return;
    const eol = this.editorValue.includes('\r\n') ? '\r\n' : '\n';
    const lines = this.editorValue.split(/\r?\n/);
    const current = lines[line];
    if (current === undefined) return;
    const updated = current.replace(/^(\s*(?:[-*+]|\d+\.)\s+)\[[ xX]\]/, `$1[${checked ? 'x' : ' '}]`);
    if (updated === current) return;
    lines[line] = updated;
    const next = lines.join(eol);
    this.editorValue = next;
    this.setDirty(next !== this.savedContent);
    void this.setPreview(next);
  }

  private async printDocument() {
    if (this.screen === 'book' && this.doc && this.mode !== 'edit') {
      const md = this.markdownEl();
      if (md) {
        if (md.hasPendingRender()) {
          await md.ensureAllRendered();
        } else {
          await md.updateComplete;
        }
        await new Promise<void>((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
        );
      }
      window.print();
    }
  }

  private async handleConfirm(action: 'save' | 'discard' | 'cancel') {
    this.confirmOpen = false;
    if (action === 'cancel') {
      this.openPending = null;
      // a web history open that was abandoned: the next push must not be muted
      this.webNavMutePush = false;
      return;
    }
    const pending = this.openPending;
    this.openPending = null;
    if (action === 'save') {
      await this.save();
      if (this.dirty && pending?.quit) return;
    }
    // «Отменить изменения» returns the file content from disk
    if (!pending) {
      this.webNavMutePush = false;
      return;
    }
    if (pending.quit) {
      this.saveScrollPos();
      await confirmWindowClose();
      return;
    }
    if (typeof pending.historyTargetIndex === 'number') {
      void this.restoreHistoryIndex(pending.historyTargetIndex);
    } else if (pending.close) {
      this.saveScrollPos();
      this.zenMode = false;
      this.catalogOpen = false;
      this.clearHoverPreview();
      this.closeMobileOverlays();
      this.screen = 'start';
      // taking the book out of the list after the dialog: the shell drops the
      // entry, the files on disk stay, and the tiles are rebuilt from the list
      if (pending.removeRoot) {
        void removeBook(pending.removeRoot).then(() => this.refreshBooks());
      } else {
        void this.refreshBooks();
      }
    } else if (pending.mdPath) void this.doOpenMd(pending.mdPath, pending.mdZen === true);
    else if (pending.bookFile)
      void this.doOpenBookFile(pending.bookFile, pending.anchor, pending.line, {
        source: pending.navSource,
        targetLabel: pending.navTargetLabel,
        scrollTop: pending.scrollTop,
      });
    else if (pending.bookRoot)
      void this.doOpenBook(pending.bookRoot, {
        openFirstChapter: pending.openFirstChapter,
        target: pending.webNavTarget,
      });
    else if (pending.chapter)
      void this.doOpen(pending.chapter, pending.anchor, pending.line, {
        source: pending.navSource,
        targetLabel: pending.navTargetLabel,
        scrollTop: pending.scrollTop,
      });
    else
      void this.openContents(pending.anchor, pending.line, {
        source: pending.navSource,
        targetLabel: pending.navTargetLabel,
        scrollTop: pending.scrollTop,
      });
  }

  render() {
    const t = getTranslation(this.currentLang);
    const outlineSource = this.mode === 'edit' ? this.editorValue : this.previewContent;
    const outline = this.outlineItems(outlineSource);
    const hasOutline = outline.length > 0;
    const canShowRightRail = Boolean(this.doc);
    const showSidebar = this.sidebarOpen && !this.zenMode;
    const showOutline = canShowRightRail && this.outlineOpen && !this.zenMode;
    const showScratchpad = canShowRightRail && this.scratchpadOpen && !this.zenMode;
    const activeRailTab: 'outline' | 'notes' | 'bookmarks' =
      this.railTab === 'bookmarks'
        ? 'bookmarks'
        : this.railTab === 'notes' || !hasOutline
          ? 'notes'
          : 'outline';
    const isQuitConfirm = Boolean(this.openPending?.quit);
    const canMarkChapter = Boolean(this.doc && !this.doc.external && this.doc.id !== 'contents');
    const canBookmark = Boolean(this.doc && !this.doc.external && this.bookKey);
    const canBrowseBook = Boolean(this.toc && !this.isExternalDoc);
    const isBookmarked = canBookmark && this.isCurrentBookmarked();
    const isCurrentCompleted = canMarkChapter && this.completedChapters.includes(this.doc!.file);
    // the brand subtitle is the book being read, opened files for standalone docs, or the library mode on the start screen
    const brandSub =
      this.screen === 'book'
        ? this.isExternalDoc
          ? t.viewer.openFiles
          : this.toc
            ? this.toc.title
            : ''
        : this.webLibrary
          ? t.webLibrary.modeBadge
          : t.library.title;
    const backTooltip = this.navBackLabel
      ? t.viewer.navBackHint.replace('{target}', this.navBackLabel)
      : t.viewer.navBack;
    const forwardTooltip = this.navForwardLabel
      ? t.viewer.navForwardHint.replace('{target}', this.navForwardLabel)
      : t.viewer.navForward;

    const hasMobileOverlay =
      this.mobileViewport &&
      (this.mobileMenuOpen ||
        (this.screen === 'book' &&
          !this.zenMode &&
          (showSidebar || showOutline || this.catalogOpen || showScratchpad)));

    return html`
      <header class="topbar ${this.mobileViewport ? 'is-mobile' : ''}">
        ${this.mobileViewport
          ? this.screen === 'book'
            ? html`
                <div class="mobile-nav-cluster">
                  <button
                    type="button"
                    class="mobile-icon-btn ${showSidebar ? 'is-active' : ''}"
                    aria-label="${t.viewer.toggleSidebar}"
                    title="${t.viewer.toggleSidebar}"
                    @click="${() => this.toggleSidebar()}"
                  >
                    ${iconPanelLeft(18)}
                  </button>
                  <button
                    type="button"
                    class="mobile-icon-btn"
                    aria-label="${backTooltip}"
                    title="${backTooltip}"
                    ?disabled="${!this.navCanBack}"
                    @click="${() => this.goHistory('back')}"
                  >
                    ${iconArrowLeft(18)}
                  </button>
                </div>
                ${this.doc
                  ? html`
                      <div class="doc-info is-mobile">
                        <span class="doc-title" title="${this.doc.label}">${this.doc.label}</span>
                        ${this.missing
                          ? html`
                              <span
                                class="save-indicator is-missing is-compact"
                                role="status"
                                title="${t.viewer.createFileHint}"
                                aria-label="${t.viewer.fileMissing}"
                              >
                                ${iconAlertTriangle(14)}
                              </span>
                            `
                          : this.dirty
                            ? html`
                                <button
                                  type="button"
                                  class="save-indicator is-dirty is-compact"
                                  title="${t.viewer.save}"
                                  aria-label="${t.viewer.unsaved}"
                                  @click="${() => void this.save()}"
                                >
                                  <span class="save-dot" aria-hidden="true"></span>
                                </button>
                              `
                            : ''}
                      </div>
                    `
                  : html`<div class="doc-info is-mobile"><span class="doc-placeholder">${t.viewer.noDocument}</span></div>`}
                <div class="actions is-mobile">
                  ${canShowRightRail
                    ? html`
                        <button
                          type="button"
                          class="mobile-icon-btn ${showOutline ? 'is-active' : ''}"
                          aria-label="${t.viewer.toggleOutline}"
                          title="${t.viewer.toggleOutline}"
                          @click="${() => this.toggleOutline()}"
                        >
                          ${iconPanelRight(18)}
                        </button>
                      `
                    : ''}
                  <button
                    type="button"
                    class="mobile-icon-btn ${this.mobileMenuOpen ? 'is-active' : ''}"
                    aria-label="${t.viewer.mobileMenu}"
                    title="${t.viewer.mobileMenu}"
                    aria-expanded="${this.mobileMenuOpen ? 'true' : 'false'}"
                    @click="${() => this.toggleMobileMenu()}"
                  >
                    ${iconMoreHorizontal(18)}
                  </button>
                </div>
              `
            : html`
                <div class="brand" @click="${() => this.closeBook()}">
                  <span class="brand-name">Матан</span>
                  <span class="book-title">${brandSub}</span>
                </div>
                <div class="doc-info is-mobile"></div>
                <div class="actions is-mobile">
                  <button
                    type="button"
                    class="mobile-icon-btn"
                    aria-label="${t.viewer.openFile}"
                    title="${t.viewer.openFile}"
                    @click="${() => void this.pickMdFile()}"
                  >
                    ${iconFileText(18)}
                  </button>
                  <button
                    type="button"
                    class="mobile-icon-btn"
                    aria-label="${t.library.open}"
                    title="${t.library.open}"
                    @click="${() => void this.openBookDialog()}"
                  >
                    ${iconFolder(18)}
                  </button>
                  <button
                    type="button"
                    class="mobile-icon-btn"
                    aria-label="${t.viewer.settings}"
                    title="${t.viewer.settings}"
                    @click="${() => (this.settingsOpen = true)}"
                  >
                    ${iconSettings(18)}
                  </button>
                  <button
                    type="button"
                    class="mobile-icon-btn ${this.mobileMenuOpen ? 'is-active' : ''}"
                    aria-label="${t.viewer.mobileMenu}"
                    title="${t.viewer.mobileMenu}"
                    aria-expanded="${this.mobileMenuOpen ? 'true' : 'false'}"
                    @click="${() => this.toggleMobileMenu()}"
                  >
                    ${iconMoreHorizontal(18)}
                  </button>
                </div>
              `
          : html`
              <!-- clicking the brand returns to the start screen, like «Закрыть книгу» -->
              <div class="brand" @click="${() => this.closeBook()}">
                <span class="brand-name">Матан</span>
                <span class="book-title">${brandSub}</span>
              </div>
              ${this.screen === 'book'
                ? html`
                    <div class="nav-history-controls">
                      <app-button
                        size="sm"
                        variant="icon"
                        aria-label="${backTooltip}"
                        title="${backTooltip}"
                        ?disabled="${!this.navCanBack}"
                        @click="${() => this.goHistory('back')}"
                      >
                        <span slot="start">${iconArrowLeft(15)}</span>
                      </app-button>
                      <app-button
                        size="sm"
                        variant="icon"
                        aria-label="${forwardTooltip}"
                        title="${forwardTooltip}"
                        ?disabled="${!this.navCanForward}"
                        @click="${() => this.goHistory('forward')}"
                      >
                        <span slot="start">${iconArrowRight(15)}</span>
                      </app-button>
                    </div>
                  `
                : ''}
              <!-- the start screen has no document: its info line is the books folder -->
              ${this.screen === 'book'
                ? this.doc
                  ? html`
                      <div class="doc-info">
                        <span class="doc-title" title="${this.doc.label}">${this.doc.label}</span>
                        <span class="file-path mono">${this.doc.file}</span>
                        ${this.missing
                          ? html`
                              <span
                                class="save-indicator is-missing"
                                role="status"
                                title="${t.viewer.createFileHint}"
                                aria-label="${t.viewer.fileMissing}"
                              >
                                ${iconAlertTriangle(14)}
                                <span>${t.viewer.fileMissing}</span>
                              </span>
                            `
                          : this.dirty
                            ? html`
                                <button
                                  type="button"
                                  class="save-indicator is-dirty"
                                  title="${t.viewer.save} (Ctrl+S)"
                                  aria-label="${t.viewer.unsaved}"
                                  @click="${() => void this.save()}"
                                >
                                  <span class="save-dot" aria-hidden="true"></span>
                                  <span>${t.viewer.notSaved}</span>
                                </button>
                              `
                            : this.justSaved
                              ? html`
                                  <span
                                    class="save-indicator is-just-saved"
                                    role="status"
                                    title="${t.viewer.savedHint}"
                                    aria-label="${t.viewer.savedHint}"
                                  >
                                    ${iconFileCheck(15)}
                                    <span>${t.viewer.saved}</span>
                                  </span>
                                `
                              : html`
                                  <span
                                    class="save-indicator is-saved"
                                    title="${t.viewer.savedHint}"
                                    aria-label="${t.viewer.savedHint}"
                                  >
                                    ${iconFileCheck(15)}
                                  </span>
                                `}
                      </div>
                    `
                  : html`<div class="doc-info"><span class="doc-placeholder">${t.viewer.noDocument}</span></div>`
                : html`
                    <div class="doc-info">
                      ${this.webLibrary
                        ? ''
                        : html`<span class="file-path mono" title="${this.booksDir}">${this.booksDir}</span>`}
                    </div>
                  `}
              <div class="actions">
                <!-- the reading controls belong to the book screen: the start screen has
                     no document, no mode, no zoom and no chapter to save -->
                ${this.screen === 'book'
                  ? html`
                <div class="panel-controls">
                  <app-button
                    class="mode-btn ${showSidebar ? 'is-active' : ''}"
                    size="sm"
                    variant="icon"
                    aria-label="${t.viewer.toggleSidebar}"
                    title="${t.viewer.toggleSidebar}"
                    @click="${() => this.toggleSidebar()}"
                  >
                    <span slot="start">${iconPanelLeft(15)}</span>
                  </app-button>
                  ${canShowRightRail
                    ? html`
                        <app-button
                          class="mode-btn ${showOutline ? 'is-active' : ''}"
                          size="sm"
                          variant="icon"
                          aria-label="${t.viewer.toggleOutline}"
                          title="${t.viewer.toggleOutline}"
                          @click="${() => this.toggleOutline()}"
                        >
                          <span slot="start">${iconPanelRight(15)}</span>
                        </app-button>
                      `
                    : ''}
                  <app-button
                    class="mode-btn ${this.zenMode ? 'is-active' : ''}"
                    size="sm"
                    variant="icon"
                    aria-label="${this.zenMode ? t.viewer.exitZenMode : t.viewer.zenMode}"
                    title="${this.zenMode ? t.viewer.exitZenMode : t.viewer.zenMode}"
                    @click="${() => this.toggleZenMode()}"
                  >
                    <span slot="start">${this.zenMode ? iconMinimize(15) : iconMaximize(15)}</span>
                  </app-button>
                  ${canBrowseBook
                    ? html`
                        <app-button
                          size="sm"
                          variant="icon"
                          aria-label="${t.viewer.bookSearch}"
                          title="${t.viewer.bookSearch}"
                          @click="${() => void this.openBookSearch()}"
                        >
                          <span slot="start">${iconSearch(15)}</span>
                        </app-button>
                        <app-button
                          class="mode-btn ${this.catalogOpen && !this.zenMode ? 'is-active' : ''}"
                          size="sm"
                          variant="icon"
                          aria-label="${t.catalog.openTooltip}"
                          title="${t.catalog.openTooltip} (Ctrl+Shift+L)"
                          @click="${() => this.toggleCatalog()}"
                        >
                          <span slot="start">${iconCatalog(15)}</span>
                        </app-button>
                      `
                    : ''}
                  <app-button
                    class="mode-btn ${this.studyMode ? 'is-active' : ''}"
                    size="sm"
                    variant="icon"
                    aria-label="${this.studyMode ? t.viewer.studyModeActive : t.viewer.studyMode}"
                    title="${this.studyMode ? t.viewer.studyModeActive : t.viewer.studyMode}"
                    @click="${() => this.toggleStudyMode()}"
                  >
                    <span slot="start">${iconGraduationCap(15)}</span>
                  </app-button>
                  ${canMarkChapter
                    ? html`
                        <app-button
                          class="mode-btn ${isCurrentCompleted ? 'is-completed-btn' : ''}"
                          size="sm"
                          variant="icon"
                          aria-label="${isCurrentCompleted ? t.viewer.completed : t.viewer.markCompleted}"
                          title="${isCurrentCompleted ? t.viewer.completed : t.viewer.markCompleted}"
                          @click="${() => this.toggleChapterCompleted(this.doc!.file)}"
                        >
                          <span slot="start">${iconCheckCircle(15, isCurrentCompleted)}</span>
                        </app-button>
                      `
                    : ''}
                  ${canBookmark
                    ? html`
                        <app-button
                          class="mode-btn ${isBookmarked ? 'is-active' : ''}"
                          size="sm"
                          variant="icon"
                          aria-label="${isBookmarked ? t.viewer.bookmarkRemove : t.viewer.bookmarkAdd}"
                          title="${isBookmarked ? t.viewer.bookmarkRemove : t.viewer.bookmarkAdd}"
                          @click="${() => this.toggleBookmark()}"
                        >
                          <span slot="start">${iconBookmark(15, isBookmarked)}</span>
                        </app-button>
                      `
                    : ''}
                  ${canShowRightRail
                    ? html`
                        <app-button
                          class="mode-btn ${showScratchpad ? 'is-active' : ''}"
                          size="sm"
                          variant="icon"
                          aria-label="${t.viewer.toggleScratchpad}"
                          title="${t.viewer.toggleScratchpad}"
                          @click="${() => this.toggleScratchpad()}"
                        >
                          <span slot="start">${iconNotebookPen(15)}</span>
                        </app-button>
                      `
                    : ''}
                </div>
                ${this.webLibrary
                  ? ''
                  : html`
                      <div class="mode-switch">
                        <!-- icon-only mode buttons in the canonical icon-button style, the same
                             geometry as the settings control; the active mode is marked through
                             the canonical --icon-btn-* custom properties -->
                        <app-button
                          class="mode-btn ${this.mode === 'view' ? 'is-active' : ''}"
                          size="sm"
                          variant="icon"
                          aria-label="${t.viewer.viewMode}"
                          title="${t.viewer.viewMode}"
                          @click="${() => this.setMode('view')}"
                        >
                          <span slot="start">${iconEye(15)}</span>
                        </app-button>
                        <app-button
                          class="mode-btn ${this.mode === 'split' ? 'is-active' : ''}"
                          size="sm"
                          variant="icon"
                          aria-label="${t.viewer.splitMode}"
                          title="${t.viewer.splitMode}"
                          @click="${() => this.setMode('split')}"
                        >
                          <span slot="start">${iconColumns(15)}</span>
                        </app-button>
                        <app-button
                          class="mode-btn ${this.mode === 'edit' ? 'is-active' : ''}"
                          size="sm"
                          variant="icon"
                          aria-label="${t.viewer.editMode}"
                          title="${t.viewer.editMode}"
                          @click="${() => this.setMode('edit')}"
                        >
                          <span slot="start">${iconEdit(15)}</span>
                        </app-button>
                      </div>
                      <app-button
                        size="sm"
                        variant="icon"
                        aria-label="${t.viewer.save}"
                        title="${t.viewer.save}"
                        ?disabled="${!this.dirty}"
                        @click="${() => void this.save()}"
                      >
                        <span slot="start">${iconSave(15)}</span>
                      </app-button>
                    `}
                <!-- text zoom for the prose only: icon-only step buttons moving the
                     scale by 5% plus a menu of the fixed preset factors, as in the
                     BusinessUI blog reader -->
                <app-toolbar size="sm" appearance="bare" class="reader-zoom">
                  <app-toolbar-button
                    aria-label="${t.viewer.zoomOut}"
                    title="${t.viewer.zoomOut}"
                    ?disabled="${this.readerScale <= ZOOM_SCALES[0]}"
                    @click="${() => this.zoomStep(-1)}"
                  >
                    <span slot="start">${iconZoomOut(15)}</span>
                  </app-toolbar-button>
                  <app-toolbar-button
                    aria-label="${t.viewer.textSize}"
                    title="${t.viewer.textSize}"
                    @select="${(e: CustomEvent<{ value: string }>) => {
                      const pct = Number(e.detail.value);
                      if (ZOOM_SCALES.includes(pct)) this.zoomTo(pct);
                    }}"
                  >
                    <span>${this.readerScale}%</span>
                    <app-menu-header label="${t.viewer.textSize}"></app-menu-header>
                    ${ZOOM_SCALES.map(
                      (pct) => html`
                        <app-menu-item
                          value="${pct}"
                          checkable
                          .checked="${this.readerScale === pct}"
                          label="${pct}%"
                        ></app-menu-item>
                      `
                    )}
                  </app-toolbar-button>
                  <app-toolbar-button
                    aria-label="${t.viewer.zoomIn}"
                    title="${t.viewer.zoomIn}"
                    ?disabled="${this.readerScale >= ZOOM_SCALES[ZOOM_SCALES.length - 1]}"
                    @click="${() => this.zoomStep(1)}"
                  >
                    <span slot="start">${iconZoomIn(15)}</span>
                  </app-toolbar-button>
                </app-toolbar>
                <app-button
                  size="sm"
                  variant="icon"
                  aria-label="${t.viewer.printDoc}"
                  title="${t.viewer.printDoc}"
                  ?disabled="${!this.doc || this.mode === 'edit'}"
                  @click="${() => void this.printDocument()}"
                >
                  <span slot="start">${iconPrinter(15)}</span>
                </app-button>
                `
                  : ''}
                <!-- opening a book or an independent file lives on the topbar of both
                     screens so the reader can switch or open standalone notes from anywhere -->
                <app-button
                  size="sm"
                  variant="icon"
                  aria-label="${t.viewer.openFile}"
                  title="${t.viewer.openFile} (Ctrl+Shift+O)"
                  @click="${() => void this.pickMdFile()}"
                >
                  <span slot="start">${iconFileText(15)}</span>
                </app-button>
                <app-button
                  size="sm"
                  variant="icon"
                  aria-label="${t.library.open}"
                  title="${t.library.open}"
                  @click="${() => void this.openBookDialog()}"
                >
                  <span slot="start">${iconFolder(15)}</span>
                </app-button>
                ${isTauri() && this.rootPath
                  ? html`
                      <app-button
                        size="sm"
                        variant="icon"
                        aria-label="${t.viewer.revealBookFolder}"
                        title="${t.viewer.revealBookFolder}"
                        @click="${() => void revealBookDir()}"
                      >
                        <span slot="start">${iconFolderOpen(15)}</span>
                      </app-button>
                    `
                  : ''}
                <!-- closing the book returns to the start screen (the menu item and
                     Ctrl+W do the same), so it lives only on the book screen -->
                ${this.screen === 'book'
                  ? html`
                      <app-button
                        size="sm"
                        variant="icon"
                        aria-label="${t.viewer.closeBook}"
                        title="${t.viewer.closeBook}"
                        @click="${() => this.closeBook()}"
                      >
                        <span slot="start">${iconLogOut(15)}</span>
                      </app-button>
                    `
                  : ''}
                <app-button
                  class="mode-btn ${this.commandPaletteOpen ? 'is-active' : ''}"
                  size="sm"
                  variant="icon"
                  aria-label="${t.viewer.commandPalette}"
                  title="${t.viewer.commandPalette}"
                  @click="${() => (this.commandPaletteOpen = !this.commandPaletteOpen)}"
                >
                  <span slot="start">${iconCommand(15)}</span>
                </app-button>
                <app-button
                  size="sm"
                  variant="icon"
                  aria-label="${t.viewer.settings}"
                  title="${t.viewer.settings}"
                  @click="${() => (this.settingsOpen = true)}"
                >
                  <span slot="start">${iconSettings(15)}</span>
                </app-button>
              </div>
            `}
      </header>

      <div class="body ${this.resizingKind ? 'is-resizing' : ''}">
        <!-- the book screen is sidebar + reader; the start screen replaces the
             whole body with the library tiles -->
        ${this.screen === 'book'
          ? html`
        ${showSidebar
          ? html`
        <aside class="sidebar ${this.isExternalDoc ? 'is-external-mode' : ''}">
          ${(() => {
            const headerMode = sidebarHeaderKind(this.isExternalDoc);
            const showFilesPanel = !this.webLibrary || this.isExternalDoc || this.openFiles.length > 0;
            const showHeaderAddBtn = this.isExternalDoc || !showFilesPanel;
            const headerTitle =
              headerMode === 'open-files' ? t.viewer.sidebarOpenFiles : t.viewer.sidebarBookContents;
            const headerSubtitle =
              headerMode === 'book-contents' && this.toc?.title ? this.toc.title : '';
            return html`
              <div class="sidebar-header">
                <div class="sidebar-heading">
                  <div class="sidebar-title-row">
                    ${headerMode === 'open-files' ? iconFileText(15) : iconBookOpen(15)}
                    <span class="sidebar-title">${headerTitle}</span>
                  </div>
                  ${headerSubtitle
                    ? html`<p class="sidebar-subtitle" title="${headerSubtitle}">${headerSubtitle}</p>`
                    : ''}
                </div>
                <div class="sidebar-header-actions">
                  ${showHeaderAddBtn
                    ? html`
                        <app-button
                          size="xs"
                          variant="icon"
                          aria-label="${t.viewer.openFile}"
                          title="${t.viewer.openFile}"
                          @click="${() => void this.pickMdFile()}"
                        >
                          <span slot="start">${iconPlus(14)}</span>
                        </app-button>
                      `
                    : ''}
                  ${this.mobileViewport
                    ? html`
                        <button
                          type="button"
                          class="outline-close-btn"
                          aria-label="${t.common.close}"
                          title="${t.common.close}"
                          @click="${() => this.closeMobileOverlays()}"
                        >
                          ${iconX(16)}
                        </button>
                      `
                    : ''}
                </div>
              </div>
              <!-- opened files: distinct panel visually separated from the book TOC -->
              ${showFilesPanel
                ? html`
                    <section
                      class="files-panel ${this.isExternalDoc ? 'is-standalone' : 'is-docked'} ${!this.isExternalDoc && this.filesCollapsed ? 'is-collapsed' : ''}"
                      aria-label="${t.viewer.openFiles}"
                    >
                      ${!this.isExternalDoc
                        ? html`
                            <div class="files-head">
                              <button
                                type="button"
                                class="files-toggle"
                                aria-expanded="${this.filesCollapsed ? 'false' : 'true'}"
                                aria-label="${this.filesCollapsed ? t.viewer.expandFiles : t.viewer.collapseFiles}"
                                title="${this.filesCollapsed ? t.viewer.expandFiles : t.viewer.collapseFiles}"
                                @click="${() => this.toggleFilesCollapsed()}"
                              >
                                <span class="files-chevron">
                                  ${this.filesCollapsed ? iconChevronRight(13) : iconChevronDown(13)}
                                </span>
                                ${iconFileText(14)}
                                <span class="files-title-label">${t.viewer.openFiles}</span>
                                ${this.openFiles.length > 0
                                  ? html`<span class="files-count">${this.openFiles.length}</span>`
                                  : ''}
                              </button>
                              <app-button
                                size="xs"
                                variant="icon"
                                aria-label="${t.viewer.openFile}"
                                title="${t.viewer.openFile}"
                                @click="${() => void this.pickMdFile()}"
                              >
                                <span slot="start">${iconPlus(14)}</span>
                              </app-button>
                            </div>
                          `
                        : ''}
                      ${this.isExternalDoc || !this.filesCollapsed
                        ? this.openFiles.length
                          ? html`
                              <div class="files-list">
                                ${this.openFiles.map((file) => {
                                  const parentDir = formatParentDir(file.path);
                                  const isActive = this.doc?.file === file.path;
                                  return html`
                                    <div class="file-row ${isActive ? 'is-active' : ''} ${file.missing ? 'is-missing' : ''}">
                                      <a
                                        class="file-link ${file.missing ? 'is-missing' : ''}"
                                        href="${file.path}"
                                        title="${file.path}"
                                        @click="${(e: MouseEvent) => {
                                          e.preventDefault();
                                          if (!file.missing) this.openMdFile(file.path);
                                        }}"
                                      >
                                        <span class="file-icon">
                                          ${file.missing ? iconAlertTriangle(13) : iconFileText(13)}
                                        </span>
                                        <span class="file-meta">
                                          <span class="file-name">${file.name}</span>
                                          ${parentDir ? html`<span class="file-dir">${parentDir}</span>` : ''}
                                        </span>
                                      </a>
                                      <app-button
                                        class="file-remove-btn"
                                        size="xs"
                                        variant="ghost"
                                        aria-label="${t.viewer.removeFile}"
                                        title="${t.viewer.removeFile}"
                                        @click="${() => void this.removeOpenFile(file.path)}"
                                      >
                                        <span slot="start">${iconX(13)}</span>
                                      </app-button>
                                    </div>
                                  `;
                                })}
                              </div>
                            `
                          : html`
                              <div class="files-empty">
                                <span>${t.viewer.noOpenFiles}</span>
                                ${this.isExternalDoc
                                  ? html`
                                      <button
                                        type="button"
                                        class="files-empty-btn"
                                        @click="${() => void this.pickMdFile()}"
                                      >
                                        ${t.viewer.openFile}
                                      </button>
                                    `
                                  : ''}
                              </div>
                            `
                        : ''}
                    </section>
                  `
                : ''}
              ${this.isExternalDoc
                ? this.hasActiveBook
                  ? html`
                      <div class="sidebar-book-return">
                        <button
                          type="button"
                          class="book-return-btn"
                          title="${this.toc!.title}"
                          @click="${() => this.returnToActiveBook()}"
                        >
                          <span class="book-return-icon">${iconBookOpen(15)}</span>
                          <span class="book-return-meta">
                            <span class="book-return-kicker">${t.viewer.returnToBook}</span>
                            <span class="book-return-title">${this.toc!.title}</span>
                          </span>
                          <span class="book-return-arrow">${iconChevronRight(14)}</span>
                        </button>
                      </div>
                    `
                  : ''
                : html`
                    <div class="sidebar-book-section ${!showFilesPanel ? 'is-primary-only' : ''}">
                      ${showFilesPanel
                        ? html`
                            <div class="sidebar-book-head">
                              ${iconBookOpen(13)}
                              <span class="sidebar-book-head-title">${t.viewer.bookSectionLabel}</span>
                            </div>
                          `
                        : ''}
                      ${this.toc ? this.renderBookProgress(t) : ''}
                  ${this.toc
                    ? html`
                        <div class="toc-search">
                          <span class="toc-search-icon">${iconSearch(14)}</span>
                          <input
                            type="search"
                            class="toc-search-input"
                            .value="${this.tocFilter}"
                            placeholder="${t.viewer.tocFilterPlaceholder}"
                            aria-label="${t.viewer.tocFilterPlaceholder}"
                            @input="${(e: InputEvent) => {
                              this.tocFilter = (e.target as HTMLInputElement).value;
                            }}"
                          />
                          ${this.tocFilter
                            ? html`
                                <button
                                  type="button"
                                  class="toc-search-clear"
                                  aria-label="${t.common.close}"
                                  @click="${() => (this.tocFilter = '')}"
                                >
                                  ${iconX(13)}
                                </button>
                              `
                            : ''}
                        </div>
                      `
                    : ''}
                  <!-- real links: every TOC row points at the book file it opens, so the
                       sidebar is inspectable and the row carries its target. Clicks are
                       intercepted (preventDefault) because the webview serves the app,
                       not the book files; the link target is the chapter path -->
                  <div class="toc-contents-row">
                    <a
                      class="toc-contents ${this.activeChapterId === 'contents' ? 'is-active' : ''}"
                      href="${this.contentsFile}"
                      title="${this.contentsFile}"
                      @click="${(e: MouseEvent) => {
                        e.preventDefault();
                        this.openContents();
                      }}"
                    >
                      ${t.viewer.tocTitle}
                    </a>
                    ${this.rootPath && !this.webLibrary
                      ? html`
                          <app-button
                            class="toc-edit-btn"
                            size="xs"
                            variant="ghost"
                            aria-label="${t.authoring.builderShortTitle}"
                            title="${t.authoring.builderTooltip}"
                            @click="${() => void this.openBookBuilder('toc')}"
                          >
                            <span slot="start">${iconLayers(14)}</span>
                          </app-button>
                        `
                      : ''}
                  </div>
                  ${this.toc
                    ? this.renderTocParts(t)
                    : this.rootFound
                      ? html`<div class="sidebar-loading">…</div>`
                      : html`
                          <div class="sidebar-root-missing">
                            <span class="root-prompt">
                              ${this.rootPath
                                ? t.viewer.rootPrompt.replace('{root}', this.rootPath)
                                : t.viewer.rootNotSet}
                            </span>
                            ${this.rootPath && !this.webLibrary
                              ? html`
                                  <button
                                    type="button"
                                    class="root-choose"
                                    @click="${() => void this.openBookBuilder('toc')}"
                                  >
                                    ${t.authoring.emptyRootCreateToc}
                                  </button>
                                `
                              : ''}
                            ${this.canChooseRoot
                              ? html`
                                  <button
                                    type="button"
                                    class="root-choose"
                                    @click="${() => this.chooseRoot()}"
                                  >
                                    ${t.viewer.chooseRoot}
                                  </button>
                                `
                              : ''}
                          </div>
                        `}
                </div>
              `}
            `;
          })()}
        </aside>
        <div
          class="resizer is-sidebar ${this.resizingKind === 'sidebar' ? 'is-dragging' : ''}"
          role="separator"
          aria-orientation="vertical"
          @pointerdown="${(e: PointerEvent) => this.startResize('sidebar', e)}"
        ></div>
        `
          : ''}

        <main
          class="content ${this.mode === 'split' ? 'is-split' : ''} ${this.zenMode ? 'is-zen' : ''} ${showScratchpad
            ? `has-scratchpad is-sp-${this.mobileViewport ? 'bottom' : this.scratchpadDock}`
            : ''}"
        >
          <div class="workspace-main">
            <div class="workspace-panes">
              ${this.mode === 'view'
                ? this.renderPreviewShell(t)
                : this.mode === 'split'
                  ? html`
                      <div class="editor-pane">${this.renderEditor()}</div>
                      <div
                        class="resizer is-split ${this.resizingKind === 'split' ? 'is-dragging' : ''}"
                        role="separator"
                        aria-orientation="vertical"
                        @pointerdown="${(e: PointerEvent) => this.startResize('split', e)}"
                      ></div>
                      ${this.renderPreviewShell(t)}
                    `
                  : html`<div class="editor-pane">${this.renderEditor()}</div>`}
            </div>
            ${showScratchpad && this.scratchpadDock === 'bottom' && !this.mobileViewport
              ? this.renderScratchpadDrawer(t)
              : ''}
          </div>
          ${showScratchpad && (this.scratchpadDock === 'side' || this.mobileViewport)
            ? this.renderScratchpadDrawer(t)
            : ''}
          ${showOutline
            ? html`
                <div
                  class="resizer is-outline ${this.resizingKind === 'outline' ? 'is-dragging' : ''}"
                  role="separator"
                  aria-orientation="vertical"
                  @pointerdown="${(e: PointerEvent) => this.startResize('outline', e)}"
                ></div>
                <aside class="reader-outline" aria-label="${t.viewer.outlineTitle}">
                  <div class="outline-header">
                    <div class="outline-heading">
                      <div class="outline-title-row">
                        ${iconList(16)}
                        <span>${t.viewer.outlineTitle}</span>
                      </div>
                      <p class="outline-subtitle">${t.viewer.outlineSubtitle}</p>
                    </div>
                    <button
                      type="button"
                      class="outline-close-btn"
                      aria-label="${t.common.close}"
                      title="${t.common.close}"
                      @click="${() => {
                        if (this.mobileViewport) this.closeMobileOverlays();
                        else this.toggleOutline();
                      }}"
                    >
                      ${iconX(15)}
                    </button>
                  </div>
                  <div class="outline-controls">
                    <div class="outline-tabs" role="tablist">
                      ${hasOutline
                        ? html`
                            <button
                              type="button"
                              role="tab"
                              class="outline-tab-btn ${activeRailTab === 'outline' ? 'is-active' : ''}"
                              aria-selected="${activeRailTab === 'outline' ? 'true' : 'false'}"
                              @click="${() => (this.railTab = 'outline')}"
                            >
                              ${iconList(13)}
                              <span>${t.viewer.outlineTab}</span>
                            </button>
                          `
                        : ''}
                      <button
                        type="button"
                        role="tab"
                        class="outline-tab-btn ${activeRailTab === 'notes' ? 'is-active' : ''}"
                        aria-selected="${activeRailTab === 'notes' ? 'true' : 'false'}"
                        @click="${() => (this.railTab = 'notes')}"
                      >
                        ${iconMessageSquare(13)}
                        <span>${t.viewer.annotationsTab}</span>
                        ${this.docAnnotations.length > 0
                          ? html`<span class="outline-tab-count">${this.docAnnotations.length}</span>`
                          : ''}
                      </button>
                      <button
                        type="button"
                        role="tab"
                        class="outline-tab-btn ${activeRailTab === 'bookmarks' ? 'is-active' : ''}"
                        aria-selected="${activeRailTab === 'bookmarks' ? 'true' : 'false'}"
                        @click="${() => (this.railTab = 'bookmarks')}"
                      >
                        ${iconBookmark(13, false)}
                        <span>${t.viewer.bookmarksTab}</span>
                        ${this.bookmarks.length > 0
                          ? html`<span class="outline-tab-count">${this.bookmarks.length}</span>`
                          : ''}
                      </button>
                    </div>
                    ${activeRailTab === 'notes' && this.docAnnotations.length > 0
                      ? this.renderNotesControls(t)
                      : ''}
                  </div>
                  <div class="outline-body">
                    ${activeRailTab === 'outline'
                      ? html`
                          <nav class="outline-list">
                            ${outline.map(
                              (item, idx) => html`
                                <button
                                  type="button"
                                  class="outline-item lvl-${item.level} ${idx === this.activeHeadingIndex ? 'is-active' : ''}"
                                  title="${item.label}"
                                  @click="${() => void this.scrollToHeading(idx, true)}"
                                >
                                  <span>${item.label}</span>
                                </button>
                              `
                            )}
                          </nav>
                        `
                      : activeRailTab === 'notes'
                        ? this.renderNotesRail(t)
                        : this.renderBookmarksRail(t)}
                  </div>
                  ${activeRailTab === 'notes' || activeRailTab === 'bookmarks'
                    ? html`
                        <div class="outline-footer">
                          <button
                            type="button"
                            class="rail-export-btn"
                            @click="${() => void this.exportStudyNotes()}"
                          >
                            ${iconDownload(13)}
                            <span>${t.viewer.exportNotes}</span>
                          </button>
                        </div>
                      `
                    : ''}
                </aside>
              `
            : ''}
        </main>
        ${this.catalogOpen && !this.zenMode && !this.isExternalDoc && Boolean(this.toc)
          ? html`
              <aside class="catalog-panel" aria-label="${t.catalog.title}">
                <viewer-book-catalog
                  ${ref(this.catalogRef)}
                  .entries="${this.bookCatalog}"
                  .loading="${this.catalogLoading}"
                  .activeFile="${this.doc?.file ?? ''}"
                  .knownRefs="${this.knownRefKeys}"
                  @close="${() => (this.catalogOpen = false)}"
                  @catalog-jump="${(e: CustomEvent<CatalogJumpDetail>) => this.handleCatalogJump(e.detail)}"
                  @catalog-open-ref="${(e: CustomEvent<CatalogOpenRefDetail>) =>
                    void this.openRefModal(e.detail.key)}"
                ></viewer-book-catalog>
              </aside>
            `
          : ''}
        `
          : html`
              <!-- start screen: Web Library welcome screen OR local library shelf -->
              <div class="start-screen ${this.webLibrary ? 'is-web-library' : ''}">
                ${this.webLibrary
                  ? html`
                      <viewer-web-welcome
                        .tiles="${this.filteredAndSortedTiles()}"
                        .libraryFilter="${this.libraryFilter}"
                        .librarySort="${this.librarySort}"
                        .libraryCategory="${this.libraryCategory}"
                        .categories="${this.libraryCategories()}"
                        .appVersion="${this.appVersion}"
                        @open-library="${() => void this.openBookDialog()}"
                        @upload-zip="${(e: CustomEvent<{ file: File }>) => void this.handleWebZipFile(e.detail.file)}"
                        @open-book="${(e: CustomEvent<{ root: string }>) => this.openBook(e.detail.root)}"
                        @remove-tile="${(e: CustomEvent<{ tile: WelcomeBookTile }>) => {
                          const match = this.tiles.find((x) => x.root === e.detail.tile.root);
                          if (match) this.removeTile(match);
                        }}"
                        @open-meta="${(e: CustomEvent<{ tile: WelcomeBookTile }>) => {
                          const match = this.tiles.find((x) => x.root === e.detail.tile.root);
                          if (match) this.openMeta(match);
                        }}"
                        @filter-change="${(e: CustomEvent<{ value: string }>) => {
                          this.libraryFilter = e.detail.value;
                        }}"
                        @sort-change="${(e: CustomEvent<{ sort: LibrarySort }>) =>
                          this.setLibrarySort(e.detail.sort)}"
                        @category-change="${(e: CustomEvent<{ category: string }>) => {
                          this.libraryCategory = e.detail.category;
                        }}"
                      ></viewer-web-welcome>
                    `
                  : html`
                ${this.tiles.length > 0
                  ? html`
                      <div class="library-toolbar">
                        <div class="library-search">
                          <span class="toc-search-icon">${iconSearch(14)}</span>
                          <input
                            type="search"
                            class="toc-search-input library-search-input"
                            .value="${this.libraryFilter}"
                            placeholder="${t.library.searchPlaceholder}"
                            aria-label="${t.library.searchPlaceholder}"
                            @input="${(e: InputEvent) => {
                              this.libraryFilter = (e.target as HTMLInputElement).value;
                            }}"
                          />
                          ${this.libraryFilter
                            ? html`
                                <button
                                  type="button"
                                  class="toc-search-clear"
                                  aria-label="${t.common.close}"
                                  @click="${() => (this.libraryFilter = '')}"
                                >
                                  ${iconX(13)}
                                </button>
                              `
                            : ''}
                        </div>
                        <div class="library-sort" role="group" aria-label="${t.library.sortLabel}">
                          <span class="library-sort-label">${t.library.sortLabel}:</span>
                          ${(['recent', 'title', 'progress'] as const).map((sortKey) => {
                            const label =
                              sortKey === 'recent'
                                ? t.library.sortRecent
                                : sortKey === 'title'
                                  ? t.library.sortTitle
                                  : t.library.sortProgress;
                            return html`
                              <button
                                type="button"
                                class="library-sort-btn ${this.librarySort === sortKey ? 'is-active' : ''}"
                                @click="${() => this.setLibrarySort(sortKey)}"
                              >
                                ${label}
                              </button>
                            `;
                          })}
                        </div>
                        <app-button
                          size="sm"
                          variant="secondary"
                          @click="${() => void this.pickMdFile()}"
                        >
                          <span slot="start">${iconFileText(14)}</span>
                          <span>${t.viewer.openFile}</span>
                        </app-button>
                        <app-button
                          size="sm"
                          variant="primary"
                          @click="${() => void this.openCreateBook()}"
                        >
                          <span slot="start">${iconPlus(14)}</span>
                          <span>${t.authoring.createBook}</span>
                        </app-button>
                      </div>
                      ${this.libraryCategories().length >= 2
                        ? html`
                            <div
                              class="library-categories"
                              role="group"
                              aria-label="${t.library.categoriesLabel}"
                            >
                              <span class="library-sort-label">${t.library.categoriesLabel}:</span>
                              <button
                                type="button"
                                class="library-cat-btn ${this.libraryCategory === '' ? 'is-active' : ''}"
                                @click="${() => (this.libraryCategory = '')}"
                              >
                                ${t.library.allCategories}
                              </button>
                              ${this.libraryCategories().map(
                                (category) => html`
                                  <button
                                    type="button"
                                    class="library-cat-btn ${this.libraryCategory === category ? 'is-active' : ''}"
                                    @click="${() => (this.libraryCategory = category)}"
                                  >
                                    ${category}
                                  </button>
                                `
                              )}
                            </div>
                          `
                        : ''}
                    `
                  : ''}
                ${(() => {
                  const visibleTiles = this.filteredAndSortedTiles();
                  return html`
                    <div class="tiles">
                      ${visibleTiles.map(
                        (tile) => html`
                          <div class="tile" title="${tile.name}">
                            <button
                              type="button"
                              class="tile-open"
                              @click="${() => this.openBook(tile.root)}"
                            >
                              <span
                                class="tile-cover ${tile.cover ? 'has-image' : ''}"
                                style="${tile.cover ? `background-image: url(${tile.cover})` : ''}"
                                >${tile.cover ? '' : tile.name.slice(0, 1).toUpperCase()}</span
                              >
                              <span class="tile-title">${tile.title || tile.name}</span>
                              ${tile.authors ? html`<span class="tile-authors">${tile.authors}</span>` : ''}
                              <span class="tile-meta">
                                ${t.library.chapters.replace('{n}', String(tile.chapters))}
                              </span>
                              ${tile.chapters > 0
                                ? html`
                                    <span class="tile-progress">
                                      <span class="tile-progress-row">
                                        <span>${t.library.tileProgress
                                          .replace('{done}', String(tile.doneChapters))
                                          .replace('{total}', String(tile.chapters))}</span>
                                        <span class="mono">${tile.progressPct}%</span>
                                      </span>
                                      <span class="tile-progress-track">
                                        <span class="tile-progress-fill" style="width: ${tile.progressPct}%"></span>
                                      </span>
                                    </span>
                                  `
                                : ''}
                            </button>
                            <app-button
                              class="tile-remove"
                              size="xs"
                              variant="ghost"
                              aria-label="${t.library.remove}"
                              title="${t.library.remove}"
                              @click="${() => this.removeTile(tile)}"
                            >
                              <span slot="start">${iconX(14)}</span>
                            </app-button>
                            <div class="tile-footer">
                              <span class="tile-footer-left">
                                ${tile.current ? html`<span class="tile-current">${t.library.current}</span>` : ''}
                              </span>
                              <div class="tile-footer-actions">
                                ${isTauri()
                                  ? html`
                                      <app-button
                                        class="tile-footer-btn"
                                        size="xs"
                                        variant="ghost"
                                        aria-label="${t.library.revealFolder}"
                                        title="${t.library.revealFolder}"
                                        @click="${() => void revealBookDir(tile.root)}"
                                      >
                                        <span slot="start">${iconFolderOpen(14)}</span>
                                      </app-button>
                                    `
                                  : ''}
                                <app-button
                                  class="tile-footer-btn"
                                  size="xs"
                                  variant="ghost"
                                  aria-label="${t.library.info}"
                                  title="${t.library.info}"
                                  @click="${() => this.openMeta(tile)}"
                                >
                                  <span slot="start">${this.hasMeta(tile) ? iconInfo(14) : iconEdit(14)}</span>
                                </app-button>
                              </div>
                            </div>
                          </div>
                        `
                      )}
                      <button
                        type="button"
                        class="tile tile-action"
                        @click="${() => void this.openBookDialog()}"
                      >
                        <span class="tile-cover">${iconFolder(28)}</span>
                        <span class="tile-title">${t.library.open}</span>
                        <span class="tile-meta">${t.library.openHint}</span>
                      </button>
                      <button
                        type="button"
                        class="tile tile-action"
                        @click="${() => void this.pickMdFile()}"
                      >
                        <span class="tile-cover">${iconFileText(28)}</span>
                        <span class="tile-title">${t.viewer.openFile}</span>
                        <span class="tile-meta">${t.viewer.openFileHint}</span>
                      </button>
                    </div>
                    ${this.tiles.length === 0
                      ? html`<div class="start-empty">${t.library.noBooks}</div>`
                      : visibleTiles.length === 0
                        ? html`<div class="start-empty">${this.libraryCategory ? t.library.categoryEmpty : t.library.searchEmpty}</div>`
                        : ''}
                  `;
                })()}
              `}
              </div>
            `}
      </div>

      ${hasMobileOverlay
        ? html`<div class="mobile-backdrop" aria-hidden="true" @click="${() => this.closeMobileOverlays()}"></div>`
        : ''}

      ${this.mobileViewport && this.mobileMenuOpen
        ? this.renderMobileSheet(t)
        : ''}

      ${this.mobileViewport && this.screen === 'book' && this.zenMode
        ? html`
            <div class="mobile-zen-pill">
              <button
                type="button"
                class="mobile-zen-btn"
                aria-label="${t.viewer.exitZenMode}"
                title="${t.viewer.exitZenMode}"
                @click="${() => this.toggleZenMode()}"
              >
                ${iconMinimize(16)}
                <span>${t.viewer.exitZenMode.replace(/\s*\([^)]*\)$/, '')}</span>
              </button>
              <button
                type="button"
                class="mobile-zen-btn is-icon"
                aria-label="${t.viewer.mobileMenu}"
                title="${t.viewer.mobileMenu}"
                @click="${() => this.toggleMobileMenu()}"
              >
                ${iconMoreHorizontal(16)}
              </button>
            </div>
          `
        : ''}

      <app-modal
        .open="${this.settingsOpen}"
        .caption="${t.settings.title}"
        size="lg"
        @close="${() => (this.settingsOpen = false)}"
      >
        <viewer-settings-panel
          .booksDir="${this.booksDir}"
          .webLibrary="${this.webLibrary}"
          @save-books-dir="${(e: CustomEvent<{ value: string }>) => void this.saveBooksDir(e.detail.value)}"
          @choose-books-dir="${() => void this.pickBooksDir()}"
        ></viewer-settings-panel>
        <!-- updates: GitHub is asked for the latest release at startup, at most once
             a day; hidden in Web Library mode -->
        ${this.webLibrary
          ? ''
          : html`
              <div class="updates-row">
                <div class="updates-info">
                  <div class="updates-title">${t.library.updatesTitle}</div>
                  <div class="updates-current">
                    ${t.library.updatesCurrent.replace('{v}', this.appVersion)}
                  </div>
                  <div class="updates-last">
                    ${t.library.updatesLast.replace(
                      '{d}',
                      this.updateCheckedAt
                        ? new Date(this.updateCheckedAt).toLocaleDateString(this.currentLang === 'ru' ? 'ru-RU' : 'en-GB')
                        : '—',
                    )}
                  </div>
                  ${this.updateState === 'new'
                    ? html`<div class="updates-new">${t.library.updatesNew.replace('{v}', this.latestVersion)}</div>`
                    : ''}
                  ${this.updateState === 'latest'
                    ? html`<div class="updates-latest">${t.library.updatesLatest}</div>`
                    : ''}
                  ${this.updateState === 'fail'
                    ? html`<div class="updates-fail">${t.library.updateCheckFail}</div>`
                    : ''}
                </div>
                <app-button
                  size="sm"
                  variant="secondary"
                  @click="${() => void this.checkForUpdate()}"
                >
                  ${t.library.updatesCheck}
                </app-button>
              </div>
            `}
        <!-- modal footer lives in app-modal's footer slot: the app-button is a
             self-styled component, it keeps its look after the modal is moved
             into the document portal -->
        <app-button
          slot="footer"
          size="sm"
          variant="primary"
          @click="${() => (this.settingsOpen = false)}"
        >
          ${t.common.close}
        </app-button>
      </app-modal>

      <app-modal
        .open="${this.bookOpen}"
        .caption="${t.library.openTitle}"
        size="md"
        @close="${() => (this.bookOpen = false)}"
      >
        <!-- one dialog for both sources of a book: in desktop mode a GitHub URL
             or local folder/zip; in Web Library mode the server library catalog -->
        <viewer-open-book-dialog
          ${ref(this.openDialogRef)}
          .booksDir="${this.booksDir}"
          .books="${this.books}"
          .webLibrary="${this.webLibrary}"
          @book-imported="${(e: CustomEvent<BookImportDetail>) => this.openFromDialog(e.detail.root)}"
          @book-opened="${(e: CustomEvent<BookOpenDetail>) => this.openFromDialog(e.detail.root)}"
        ></viewer-open-book-dialog>
        <app-button
          slot="footer"
          size="sm"
          variant="primary"
          @click="${() => (this.bookOpen = false)}"
        >
          ${t.common.close}
        </app-button>
      </app-modal>

      <app-modal
        .open="${this.createBookOpen}"
        .caption="${t.authoring.createBookTitle}"
        size="lg"
        @close="${() => (this.createBookOpen = false)}"
      >
        <viewer-create-book-dialog
          ${ref(this.createBookDialogRef)}
          .booksDir="${this.booksDir}"
          .books="${this.books}"
          @state-change="${(e: CustomEvent<CreateBookStateDetail>) => {
            this.createBookCanSubmit = e.detail.canSubmit;
            this.createBookBusy = e.detail.busy;
          }}"
          @books-dir-updated="${(e: CustomEvent<{ root: string }>) => {
            this.booksDir = e.detail.root;
            void this.refreshBooks();
          }}"
          @book-created="${(e: CustomEvent<BookCreatedDetail>) => void this.handleBookCreated(e.detail)}"
        ></viewer-create-book-dialog>
        <app-button
          slot="footer"
          size="sm"
          variant="secondary"
          @click="${() => (this.createBookOpen = false)}"
        >
          ${t.viewer.cancel}
        </app-button>
        <app-button
          slot="footer"
          size="sm"
          variant="primary"
          ?disabled="${!this.createBookCanSubmit || this.createBookBusy}"
          @click="${() => void this.createBookDialogRef.value?.submit()}"
        >
          <span slot="start">${iconPlus(14)}</span>
          <span>${t.authoring.createBookSubmit}</span>
        </app-button>
      </app-modal>

      <app-modal
        .open="${this.bookBuilderOpen}"
        .caption="${t.authoring.builderTitle}"
        size="xl"
        @close="${() => (this.bookBuilderOpen = false)}"
      >
        <viewer-book-builder-dialog
          ${ref(this.bookBuilderDialogRef)}
          .rootPath="${this.rootPath}"
          .toc="${this.toc}"
          .meta="${this.bookMeta}"
          .contentsFile="${this.contentsFile}"
          .tocFile="${this.tocFile}"
          .activeTab="${this.bookBuilderTab}"
          @state-change="${(e: CustomEvent<BookBuilderStateDetail>) => {
            this.bookBuilderCanSave = e.detail.canSave;
            this.bookBuilderBusy = e.detail.busy;
          }}"
          @book-structure-saved="${(e: CustomEvent<BookStructureSavedDetail>) =>
            void this.handleBookStructureSaved(e.detail)}"
          @open-chapter="${(e: CustomEvent<{ file: string }>) =>
            this.handleBuilderOpenChapter(e.detail.file)}"
        ></viewer-book-builder-dialog>
        <app-button
          slot="footer"
          size="sm"
          variant="secondary"
          @click="${() => (this.bookBuilderOpen = false)}"
        >
          ${t.viewer.cancel}
        </app-button>
        <app-button
          slot="footer"
          size="sm"
          variant="primary"
          ?disabled="${!this.bookBuilderCanSave || this.bookBuilderBusy}"
          @click="${() => void this.bookBuilderDialogRef.value?.saveAll()}"
        >
          <span slot="start">${iconCheck(14)}</span>
          <span>${t.authoring.saveStructure}</span>
        </app-button>
      </app-modal>

      <app-modal
        .open="${this.pathOpen}"
        .caption="${t.viewer.openFile}"
        size="sm"
        @close="${() => (this.pathOpen = false)}"
      >
        <!-- the browser has no system file dialog: the path of the markdown file is
             typed here, the app opens it and adds it to the list of opened files -->
        <app-input
          label="${t.viewer.filePath}"
          .value="${this.pathValue}"
          placeholder="${t.viewer.pathPlaceholder}"
          @change="${(e: CustomEvent<InputChangeDetail>) => (this.pathValue = e.detail.value)}"
        ></app-input>
        <app-button
          slot="footer"
          size="sm"
          variant="secondary"
          @click="${() => {
            this.pathOpen = false;
            this.mdFileInputRef.value?.click();
          }}"
        >
          ${t.viewer.browseFile}
        </app-button>
        <app-button
          slot="footer"
          size="sm"
          variant="secondary"
          @click="${() => (this.pathOpen = false)}"
        >
          ${t.viewer.cancel}
        </app-button>
        <app-button
          slot="footer"
          size="sm"
          variant="primary"
          ?disabled="${!this.pathValue.trim()}"
          @click="${() => {
            const path = this.pathValue.trim();
            this.pathOpen = false;
            this.openMdFile(path);
          }}"
        >
          ${t.viewer.openFile}
        </app-button>
      </app-modal>

      <!-- the metadata card: inspect or edit book.yaml fields and jump to folder -->
      <app-modal
        .open="${this.metaOpen}"
        .caption="${t.library.metaTitle}"
        size="md"
        @close="${() => {
          this.metaOpen = false;
          this.metaEditMode = false;
        }}"
      >
        ${this.metaTile
          ? this.metaEditMode
            ? html`
                <div class="meta-edit-form">
                  <app-input
                    label="${t.library.metaTitleLabel}"
                    .value="${this.metaDraft.title}"
                    @change="${(e: CustomEvent<InputChangeDetail>) => {
                      this.metaDraft = { ...this.metaDraft, title: e.detail.value };
                    }}"
                  ></app-input>
                  <app-input
                    label="${t.library.metaSubtitle}"
                    .value="${this.metaDraft.subtitle}"
                    @change="${(e: CustomEvent<InputChangeDetail>) => {
                      this.metaDraft = { ...this.metaDraft, subtitle: e.detail.value };
                    }}"
                  ></app-input>
                  <app-input
                    label="${t.library.metaAuthors}"
                    .value="${this.metaAuthorsText}"
                    placeholder="${t.library.metaAuthorsHint}"
                    @change="${(e: CustomEvent<InputChangeDetail>) => {
                      this.metaAuthorsText = e.detail.value;
                    }}"
                  ></app-input>
                  <div class="meta-edit-row">
                    <app-input
                      label="${t.library.metaCategories}"
                      .value="${this.metaCategoriesText}"
                      placeholder="${t.library.metaListHint}"
                      @change="${(e: CustomEvent<InputChangeDetail>) => {
                        this.metaCategoriesText = e.detail.value;
                      }}"
                    ></app-input>
                    <app-input
                      label="${t.library.metaTags}"
                      .value="${this.metaTagsText}"
                      placeholder="${t.library.metaListHint}"
                      @change="${(e: CustomEvent<InputChangeDetail>) => {
                        this.metaTagsText = e.detail.value;
                      }}"
                    ></app-input>
                  </div>
                  <div class="meta-edit-row">
                    <app-input
                      label="${t.library.metaEdition}"
                      .value="${this.metaDraft.edition}"
                      @change="${(e: CustomEvent<InputChangeDetail>) => {
                        this.metaDraft = { ...this.metaDraft, edition: e.detail.value };
                      }}"
                    ></app-input>
                    <app-input
                      label="${t.library.metaLanguage}"
                      .value="${this.metaDraft.language}"
                      placeholder="ru / en"
                      @change="${(e: CustomEvent<InputChangeDetail>) => {
                        this.metaDraft = { ...this.metaDraft, language: e.detail.value };
                      }}"
                    ></app-input>
                  </div>
                  <div class="meta-edit-row">
                    <app-input
                      label="${t.library.metaVersion}"
                      .value="${this.metaDraft.version}"
                      @change="${(e: CustomEvent<InputChangeDetail>) => {
                        this.metaDraft = { ...this.metaDraft, version: e.detail.value };
                      }}"
                    ></app-input>
                    <app-input
                      label="${t.library.metaLicense}"
                      .value="${this.metaDraft.license}"
                      @change="${(e: CustomEvent<InputChangeDetail>) => {
                        this.metaDraft = { ...this.metaDraft, license: e.detail.value };
                      }}"
                    ></app-input>
                  </div>
                  <label class="meta-field-label">
                    <span>${t.library.metaDescription}</span>
                    <textarea
                      class="meta-textarea"
                      rows="3"
                      .value="${this.metaDraft.description}"
                      @input="${(e: InputEvent) => {
                        this.metaDraft = {
                          ...this.metaDraft,
                          description: (e.target as HTMLTextAreaElement).value,
                        };
                      }}"
                    ></textarea>
                  </label>
                </div>
              `
            : html`
                <div class="meta-card">
                  ${this.metaTile.cover
                    ? html`<div class="meta-cover" style="background-image: url(${this.metaTile.cover})"></div>`
                    : ''}
                  <div class="meta-body">
                    ${this.hasMeta(this.metaTile)
                      ? ''
                      : html`<div class="meta-missing-hint">${t.library.noMeta}</div>`}
                    <dl class="meta-list">
                      <dt>${t.library.metaTitleLabel}</dt>
                      <dd>${this.metaTile.meta.title || this.metaTile.title || this.metaTile.name}</dd>
                      ${this.metaTile.meta.subtitle
                        ? html`<dt>${t.library.metaSubtitle}</dt><dd>${this.metaTile.meta.subtitle}</dd>`
                        : ''}
                      ${this.metaTile.meta.authors.length
                        ? html`<dt>${t.library.metaAuthors}</dt><dd>${this.metaTile.meta.authors.join(', ')}</dd>`
                        : ''}
                      ${this.metaTile.meta.edition
                        ? html`<dt>${t.library.metaEdition}</dt><dd>${this.metaTile.meta.edition}</dd>`
                        : ''}
                      ${this.metaTile.meta.description
                        ? html`<dt>${t.library.metaDescription}</dt><dd>${this.metaTile.meta.description}</dd>`
                        : ''}
                      ${this.metaTile.meta.categories.length
                        ? html`<dt>${t.library.metaCategories}</dt><dd>${this.metaTile.meta.categories.join(', ')}</dd>`
                        : ''}
                      ${this.metaTile.meta.tags.length
                        ? html`<dt>${t.library.metaTags}</dt><dd>${this.metaTile.meta.tags.join(', ')}</dd>`
                        : ''}
                      ${this.metaTile.meta.language
                        ? html`<dt>${t.library.metaLanguage}</dt><dd>${this.metaTile.meta.language}</dd>`
                        : ''}
                      ${this.metaTile.meta.license
                        ? html`<dt>${t.library.metaLicense}</dt><dd>${this.metaTile.meta.license}</dd>`
                        : ''}
                      ${this.metaTile.meta.version
                        ? html`<dt>${t.library.metaVersion}</dt><dd>${this.metaTile.meta.version}</dd>`
                        : ''}
                      ${this.metaTile.meta.updated
                        ? html`<dt>${t.library.metaUpdated}</dt><dd>${this.metaTile.meta.updated}</dd>`
                        : ''}
                      <dt>${t.library.metaChapters}</dt>
                      <dd>${this.metaTile.chapters}</dd>
                      ${this.metaTile.meta.cover
                        ? html`<dt>${t.library.metaCover}</dt><dd>${this.metaTile.meta.cover}</dd>`
                        : ''}
                      <dt>${t.library.metaFolder}</dt>
                      <dd>${this.webLibrary ? (isLocalZipWebRoot(this.metaTile.root) ? t.webLibrary.metaSourceLocalZip : t.webLibrary.metaSourceServer) : this.metaTile.root}</dd>
                    </dl>
                  </div>
                </div>
              `
          : ''}
        ${isTauri() && this.metaTile
          ? html`
              <app-button
                slot="footer"
                size="sm"
                variant="secondary"
                @click="${() => {
                  if (this.metaTile) void revealBookDir(this.metaTile.root);
                }}"
              >
                <span slot="start">${iconFolderOpen(14)}</span>
                <span>${t.library.revealFolder}</span>
              </app-button>
            `
          : ''}
        ${this.metaEditMode && !this.webLibrary
          ? html`
              <app-button
                slot="footer"
                size="sm"
                variant="secondary"
                @click="${() => (this.metaEditMode = false)}"
              >
                ${t.library.metaCancel}
              </app-button>
              <app-button
                slot="footer"
                size="sm"
                variant="primary"
                ?disabled="${this.metaSaving}"
                @click="${() => void this.saveMetaModal()}"
              >
                <span slot="start">${iconCheck(14)}</span>
                <span>${t.library.metaSave}</span>
              </app-button>
            `
          : html`
              ${!this.webLibrary && this.metaTile && (this.metaTile.current || this.metaTile.root === this.rootPath)
                ? html`
                    <app-button
                      slot="footer"
                      size="sm"
                      variant="secondary"
                      @click="${() => {
                        this.metaOpen = false;
                        void this.openBookBuilder('toc');
                      }}"
                    >
                      <span slot="start">${iconLayers(14)}</span>
                      <span>${t.authoring.builderShortTitle}</span>
                    </app-button>
                  `
                : ''}
              ${this.webLibrary
                ? ''
                : html`
                    <app-button
                      slot="footer"
                      size="sm"
                      variant="secondary"
                      @click="${() => {
                        if (this.metaTile) this.openMeta(this.metaTile, true);
                      }}"
                    >
                      <span slot="start">${iconEdit(14)}</span>
                      <span>${t.library.metaEdit}</span>
                    </app-button>
                  `}
              <app-button
                slot="footer"
                size="sm"
                variant="primary"
                @click="${() => {
                  this.metaOpen = false;
                  this.metaEditMode = false;
                }}"
              >
                ${t.common.close}
              </app-button>
            `}
      </app-modal>

      <!-- taking a book out of the library is confirmed the same way as an
           unsaved switch: a small app-modal with the yes/no pair -->
      <app-modal
        .open="${this.removeOpen}"
        .caption="${t.library.removeTitle}"
        size="sm"
        hideclose
      >
        <viewer-remove-book-dialog .name="${this.removeName}"></viewer-remove-book-dialog>
        <app-button slot="footer" size="sm" variant="secondary" @click="${() => this.cancelRemove()}">
          ${t.viewer.cancel}
        </app-button>
        <app-button slot="footer" size="sm" variant="danger" @click="${() => void this.confirmRemove()}">
          ${t.library.remove}
        </app-button>
      </app-modal>

      <!-- the first launch asks to import the demo books of the repository (the
           folder examples/, one book per subfolder); the answer is kept in the
           settings, so the question comes once -->
      <app-modal
        .open="${this.demoOpen}"
        .caption="${t.library.demoTitle}"
        size="md"
        @close="${() => this.demoNo()}"
      >
        <div class="demo-body">
          <p class="demo-text">${t.library.demoText}</p>
          ${this.demoBusy
            ? html`<app-progress-bar
                size="sm"
                show-label
                .value="${this.demoTotal > 0 ? Math.round((this.demoDone / this.demoTotal) * 100) : 0}"
              ></app-progress-bar>`
            : ''}
          ${this.demoStatus
            ? html`<p class="demo-status ${this.demoKind}">${this.demoStatus}</p>`
            : ''}
        </div>
        <app-button
          slot="footer"
          size="sm"
          variant="secondary"
          @click="${() => this.demoNo()}"
        >
          ${t.library.demoLater}
        </app-button>
        <app-button
          slot="footer"
          size="sm"
          variant="primary"
          ?disabled="${this.demoBusy}"
          @click="${() => void this.demoYes()}"
        >
          ${t.library.demoDownload}
        </app-button>
      </app-modal>

      <!-- a newer release of the app: the startup check asks GitHub at most once a
           day, and the dialog leads to the release page, where the installer of the
           platform is downloaded (the app cannot replace its own files by itself) -->
      <app-modal
        .open="${this.updateOpen}"
        .caption="${t.library.updateTitle}"
        size="md"
        @close="${() => (this.updateOpen = false)}"
      >
        <div class="demo-body">
          <p class="demo-text">
            ${t.library.updateText.replace('{v}', this.latestVersion).replace('{cur}', this.appVersion)}
          </p>
        </div>
        <app-button
          slot="footer"
          size="sm"
          variant="secondary"
          @click="${() => (this.updateOpen = false)}"
        >
          ${t.library.updateLater}
        </app-button>
        <app-button
          slot="footer"
          size="sm"
          variant="primary"
          @click="${() => void openReleases()}"
        >
          ${t.library.updateOpen}
        </app-button>
      </app-modal>

      <app-modal
        .open="${this.confirmOpen}"
        .caption="${t.viewer.unsavedTitle}"
        size="sm"
        hideclose
      >
        <viewer-unsaved-dialog .quit="${isQuitConfirm}"></viewer-unsaved-dialog>
        <app-button slot="footer" size="sm" variant="secondary" @click="${() => void this.handleConfirm('cancel')}">
          ${t.viewer.cancel}
        </app-button>
        <app-button slot="footer" size="sm" variant="danger" @click="${() => void this.handleConfirm('discard')}">
          ${isQuitConfirm ? t.viewer.discardAndQuit : t.viewer.discard}
        </app-button>
        <app-button slot="footer" size="sm" variant="primary" @click="${() => void this.handleConfirm('save')}">
          ${isQuitConfirm ? t.viewer.saveAndQuit : t.viewer.saveAndOpen}
        </app-button>
      </app-modal>

      <app-modal
        .open="${this.searchOpen}"
        .caption="${t.viewer.bookSearchTitle}"
        size="lg"
        @close="${() => (this.searchOpen = false)}"
      >
        <div class="search-modal">
          <div class="search-modal-bar">
            <span class="search-modal-icon">${iconSearch(15)}</span>
            <input
              type="search"
              class="search-modal-input"
              .value="${this.searchQuery}"
              placeholder="${t.viewer.bookSearchPlaceholder}"
              aria-label="${t.viewer.bookSearchPlaceholder}"
              @input="${(e: InputEvent) => this.updateBookSearch((e.target as HTMLInputElement).value)}"
            />
          </div>
          ${this.renderBookSearchResults(t)}
        </div>
        <app-button slot="footer" size="sm" variant="secondary" @click="${() => (this.searchOpen = false)}">
          ${t.common.close}
        </app-button>
      </app-modal>

      <app-modal
        .open="${Boolean(this.refEntry || this.refMissingKey)}"
        .caption="${this.refEntry?.title ?? t.viewer.refModalTitle}"
        size="md"
        @close="${() => {
          this.refEntry = null;
          this.refMissingKey = null;
        }}"
      >
        ${this.refEntry
          ? html`
              <div class="ref-meta">
                <span>${this.refEntry.chapterLabel}</span>
                <span class="mono">${this.refEntry.file}:${this.refEntry.line}</span>
              </div>
              <app-markdown
                .content="${this.refEntry.markdown}"
                .knownRefs="${this.knownRefKeys}"
                @ref-click="${(e: CustomEvent<{ key: string }>) => void this.openRefModal(e.detail.key)}"
              ></app-markdown>
            `
          : html`<div class="search-empty">${t.viewer.refNotFound}</div>`}
        <app-button
          slot="footer"
          size="sm"
          variant="secondary"
          @click="${() => {
            this.refEntry = null;
            this.refMissingKey = null;
          }}"
        >
          ${t.common.close}
        </app-button>
        ${this.refEntry
          ? html`
              <app-button
                slot="footer"
                size="sm"
                variant="primary"
                @click="${() => {
                  const entry = this.refEntry;
                  if (entry) {
                    this.jumpToLocation(entry.file, entry.line, entry.headingSlug, {
                      source: 'ref',
                      targetLabel: entry.title,
                    });
                  }
                }}"
              >
                <span slot="start">${iconBookOpen(14)}</span>
                <span>${t.viewer.refGoToSource}</span>
              </app-button>
            `
          : ''}
      </app-modal>

      <app-modal
        .open="${Boolean(this.annotationModal)}"
        .caption="${this.annotationModal?.editingId ? t.viewer.annotationModalEdit : t.viewer.annotationModalCreate}"
        size="md"
        @close="${() => (this.annotationModal = null)}"
      >
        ${this.renderAnnotationModalBody(t)}
        ${this.annotationModal?.editingId
          ? html`
              <app-button
                slot="footer"
                size="sm"
                variant="danger"
                @click="${() => {
                  const id = this.annotationModal?.editingId;
                  if (id) this.deleteAnnotation(id);
                }}"
              >
                <span slot="start">${iconTrash(14)}</span>
                <span>${t.viewer.annotationDelete}</span>
              </app-button>
            `
          : ''}
        <app-button
          slot="footer"
          size="sm"
          variant="secondary"
          @click="${() => (this.annotationModal = null)}"
        >
          ${t.viewer.cancel}
        </app-button>
        <app-button
          slot="footer"
          size="sm"
          variant="primary"
          ?disabled="${!this.annotationModal?.markdown.trim()}"
          @click="${() => void this.saveAnnotationModal()}"
        >
          <span slot="start">${iconCheck(14)}</span>
          <span>${t.viewer.annotationSave}</span>
        </app-button>
      </app-modal>

      ${this.lightbox
        ? html`
            <div
              class="lightbox-backdrop"
              role="dialog"
              aria-modal="true"
              aria-label="${this.lightbox.alt || t.viewer.closeImage}"
              @click="${(e: MouseEvent) => {
                if (e.target === e.currentTarget) this.lightbox = null;
              }}"
            >
              <button
                type="button"
                class="lightbox-close"
                aria-label="${t.viewer.closeImage}"
                title="${t.viewer.closeImage}"
                @click="${() => (this.lightbox = null)}"
              >
                ${iconX(18)}
              </button>
              <figure class="lightbox-figure">
                <img class="lightbox-img" src="${this.lightbox.src}" alt="${this.lightbox.alt}" />
                ${this.lightbox.alt ? html`<figcaption class="lightbox-caption">${this.lightbox.alt}</figcaption>` : ''}
              </figure>
            </div>
          `
        : ''}

      ${this.renderHoverPopover(t)}

      <input
        ${ref(this.mdFileInputRef)}
        type="file"
        accept=".md,.markdown,.txt,text/markdown,text/plain"
        multiple
        hidden
        @change="${(e: Event) => void this.handleMdFilePick(e)}"
      />

      <app-command-palette
        .open="${this.commandPaletteOpen}"
        .items="${this.commandPaletteOpen ? this.buildCommandPaletteItems(t) : []}"
        @close="${() => (this.commandPaletteOpen = false)}"
      ></app-command-palette>

      ${this.dragOver
        ? html`<div class="drop-overlay" aria-hidden="true">${this.webLibrary ? t.webLibrary.localZipDropOverlay : t.viewer.dropUnsupported}</div>`
        : ''}

      ${this.notice
        ? html`<div class="app-notice" role="status">${this.notice}</div>`
        : ''}
    `;
  }

  private renderTocParts(t: TranslationType) {
    if (!this.toc) return nothing;
    const query = this.tocFilter.trim().toLowerCase();
    const visibleParts = this.toc.parts
      .map((part) => {
        const chapters = query
          ? part.chapters.filter(
              (ch) =>
                ch.label.toLowerCase().includes(query) ||
                ch.file.toLowerCase().includes(query) ||
                ch.sections.some((sec) => sec.label.toLowerCase().includes(query))
            )
          : part.chapters;
        return { part, chapters };
      })
      .filter((entry) => !query || entry.chapters.length > 0);

    if (query && visibleParts.length === 0) {
      return html`<div class="toc-empty">${t.viewer.tocNoMatches}</div>`;
    }

    return html`
      ${visibleParts.map(({ part, chapters }) => {
        const collapsed = !query && this.collapsedParts.includes(part.label);
        return html`
          <button
            type="button"
            class="toc-part ${collapsed ? 'is-collapsed' : ''}"
            aria-expanded="${collapsed ? 'false' : 'true'}"
            @click="${() => this.togglePart(part.label)}"
          >
            <span class="toc-part-chevron">${collapsed ? iconChevronRight(13) : iconChevronDown(13)}</span>
            <span>${part.label}</span>
          </button>
          ${collapsed ? '' : chapters.map((ch) => this.renderChapter(ch))}
        `;
      })}
    `;
  }

  private renderBookProgress(t: TranslationType) {
    if (!this.toc) return nothing;
    const allChapters = this.toc.parts.flatMap((p) => p.chapters);
    if (allChapters.length === 0) return nothing;
    const done = allChapters.filter((ch) => this.completedChapters.includes(ch.file)).length;
    const pct = Math.round((done / allChapters.length) * 100);
    return html`
      <div class="book-progress">
        <div class="book-progress-row">
          <span>${t.viewer.readingProgress.replace('{done}', String(done)).replace('{total}', String(allChapters.length))}</span>
          <span class="mono">${pct}%</span>
        </div>
        <div class="book-progress-track">
          <div class="book-progress-fill" style="width: ${pct}%"></div>
        </div>
      </div>
    `;
  }

  private renderBookSearchResults(t: TranslationType) {
    if (this.searchingBook) {
      return html`<div class="search-empty">…</div>`;
    }
    if (this.searchQuery.trim().length < 2) {
      return html`<div class="search-empty">${t.viewer.bookSearchPrompt}</div>`;
    }
    if (this.searchResults.length === 0) {
      return html`<div class="search-empty">${t.viewer.bookSearchEmpty}</div>`;
    }
    const fileCount = new Set(this.searchResults.map((r) => r.file)).size;
    return html`
      <div class="search-count">
        ${t.viewer.bookSearchMatches.replace('{n}', String(this.searchResults.length)).replace('{f}', String(fileCount))}
      </div>
      <div class="search-results">
        ${this.searchResults.map(
          (m) => html`
            <button
              type="button"
              class="search-result-row"
              @click="${() =>
                this.jumpToLocation(m.file, m.line, m.headingSlug, {
                  source: 'search',
                  targetLabel: m.headingLabel || m.chapterLabel,
                })}"
            >
              <div class="search-result-head">
                <span class="search-result-chapter">${m.chapterLabel}</span>
                <span class="search-result-loc mono">${m.file}:${m.line}</span>
              </div>
              <div class="search-result-heading">${m.headingLabel}</div>
              <div class="search-result-excerpt">${m.excerpt}</div>
            </button>
          `
        )}
      </div>
    `;
  }

  private renderPreviewShell(t: TranslationType) {
    return html`
      <div class="preview-shell">
        <div class="read-progress-track" aria-hidden="true">
          <div class="read-progress-fill"></div>
        </div>
        <div class="preview-pane">
          <app-markdown
            .content="${this.previewContent}"
            .scale="${this.readerScale / 100}"
            .editable="${Boolean(this.doc && !this.missing && !this.webLibrary)}"
            .annotatable="${Boolean(this.doc && !this.missing)}"
            .annotations="${this.docAnnotations}"
            .studyMode="${this.studyMode}"
            .knownRefs="${this.knownRefKeys}"
            @doc-link="${(e: CustomEvent<{ href: string }>) => this.handleDocLink(e.detail.href)}"
            @prose-anchor-click="${(e: CustomEvent<{ anchor: string }>) =>
              this.handleProseAnchorClick(e.detail.anchor)}"
            @ref-click="${(e: CustomEvent<{ key: string }>) => void this.openRefModal(e.detail.key)}"
            @ref-hover="${(
              e: CustomEvent<{
                key: string;
                fromFocus: boolean;
                rect: { left: number; top: number; right: number; bottom: number };
              }>
            ) => this.handleRefHover(e.detail)}"
            @ref-hover-leave="${() => this.handleRefHoverLeave()}"
            @checklist-toggle="${(e: CustomEvent<{ line: number; checked: boolean }>) =>
              this.handleChecklistToggle(e.detail.line, e.detail.checked)}"
            @image-click="${(e: CustomEvent<{ src: string; alt: string }>) => (this.lightbox = e.detail)}"
            @annotation-request="${(e: CustomEvent<AnnotationAnchorRequest>) =>
              void this.openAnnotationComposer(e.detail)}"
            @annotation-edit="${(e: CustomEvent<{ annotation: TextAnnotation }>) =>
              void this.openAnnotationEditor(e.detail.annotation)}"
            @annotation-delete="${(e: CustomEvent<{ id: string }>) => this.deleteAnnotation(e.detail.id)}"
            @render-complete="${() => {
              this.observeHeadings();
              this.updateReadingProgress();
            }}"
          ></app-markdown>
          ${this.renderChapterNav(t)}
        </div>
        ${this.showBackToTop
          ? html`
              <button
                type="button"
                class="back-to-top"
                aria-label="${t.viewer.backToTop}"
                title="${t.viewer.backToTop}"
                @click="${() => this.scrollToTop()}"
              >
                ${iconArrowUp(14)}
                <span>${t.viewer.backToTop}</span>
              </button>
            `
          : ''}
      </div>
    `;
  }

  private renderScratchpadDrawer(t: TranslationType) {
    const dock = this.mobileViewport ? 'bottom' : this.scratchpadDock;
    const docKey = this.doc && !this.missing ? buildScratchpadDraftKey(this.bookKey, this.doc) : null;
    return html`
      <aside
        class="scratchpad-panel is-${dock}"
        aria-label="${t.scratchpad.title}"
      >
        <viewer-scratchpad
          .docKey="${docKey}"
          .targets="${this.scratchpadTargets}"
          .suggestedLine="${this.scratchpadSuggestedLine}"
          .dock="${dock}"
          .mobile="${this.mobileViewport}"
          .disabled="${!this.doc || this.missing}"
          @close="${() => this.closeScratchpad()}"
          @toggle-dock="${() => this.toggleScratchpadDock()}"
          @save-to-notes="${(e: CustomEvent<ScratchpadSaveDetail>) => void this.handleScratchpadSave(e.detail)}"
        ></viewer-scratchpad>
      </aside>
    `;
  }

  private renderHoverPopover(t: TranslationType) {
    const hr = this.hoverRef;
    if (!hr || this.mobileViewport) return nothing;
    const entry = hr.entry;
    return html`
      <div
        class="ref-hover-popover ${hr.above ? 'is-above' : ''}"
        role="dialog"
        aria-label="${entry.title}"
        style="left:${hr.x}px;top:${hr.y}px;--hover-max-h:${hr.maxH}px;"
        @pointerenter="${() => {
          if (this.hoverHideTimer !== null) {
            window.clearTimeout(this.hoverHideTimer);
            this.hoverHideTimer = null;
          }
        }}"
        @pointerleave="${() => this.handleRefHoverLeave()}"
      >
        <div class="ref-hover-header">
          <div class="ref-hover-heading">
            <span class="ref-hover-title">${entry.title}</span>
            <span class="ref-hover-meta">
              <span>${entry.chapterLabel}</span>
              <span class="mono">${entry.file}:${entry.line}</span>
            </span>
          </div>
          <div class="ref-hover-actions">
            <button
              type="button"
              class="ref-hover-btn"
              title="${t.viewer.hoverOpenFull}"
              aria-label="${t.viewer.hoverOpenFull}"
              @click="${() => {
                this.clearHoverPreview();
                this.refEntry = entry;
                this.refMissingKey = null;
              }}"
            >
              ${iconMaximize(13)}
            </button>
            <button
              type="button"
              class="ref-hover-btn is-primary"
              title="${t.viewer.refGoToSource}"
              aria-label="${t.viewer.refGoToSource}"
              @click="${() =>
                this.jumpToLocation(entry.file, entry.line, entry.headingSlug, {
                  source: 'ref',
                  targetLabel: entry.title,
                })}"
            >
              ${iconBookOpen(13)}
            </button>
          </div>
        </div>
        <div class="ref-hover-body">
          <app-markdown
            .content="${entry.markdown}"
            .knownRefs="${this.knownRefKeys}"
            @ref-click="${(e: CustomEvent<{ key: string }>) => void this.openRefModal(e.detail.key)}"
          ></app-markdown>
        </div>
      </div>
    `;
  }

  private renderChapterNav(t: TranslationType) {
    const { prev, next } = this.adjacentChapters();
    const canMark = Boolean(this.doc && !this.doc.external && this.doc.id !== 'contents');
    const isDone = canMark && this.completedChapters.includes(this.doc!.file);
    if (!prev && !next && !canMark) return nothing;
    return html`
      <div class="chapter-footer">
        ${canMark
          ? html`
              <button
                type="button"
                class="chapter-complete-btn ${isDone ? 'is-done' : ''}"
                @click="${() => this.toggleChapterCompleted(this.doc!.file)}"
              >
                ${iconCheckCircle(15, isDone)}
                <span>${isDone ? t.viewer.completed : t.viewer.markCompleted}</span>
              </button>
            `
          : ''}
        ${prev || next
          ? html`
              <nav class="chapter-nav" aria-label="${t.viewer.tocTitle}">
                ${prev
                  ? html`
                      <button
                        type="button"
                        class="chapter-nav-btn is-prev"
                        @click="${() => this.navigateChapter(prev)}"
                      >
                        <span class="chapter-nav-dir">${iconArrowLeft(14)}<span>${t.viewer.prevChapter}</span></span>
                        <span class="chapter-nav-title">${prev.kind === 'contents' ? prev.label : prev.chapter.label}</span>
                      </button>
                    `
                  : ''}
                ${next
                  ? html`
                      <button
                        type="button"
                        class="chapter-nav-btn is-next"
                        @click="${() => this.navigateChapter(next)}"
                      >
                        <span class="chapter-nav-dir"><span>${t.viewer.nextChapter}</span>${iconArrowRight(14)}</span>
                        <span class="chapter-nav-title">${next.kind === 'contents' ? next.label : next.chapter.label}</span>
                      </button>
                    `
                  : ''}
              </nav>
            `
          : ''}
      </div>
    `;
  }

  // a TOC chapter row: the chapter link plus its sections (the toc.yaml items
  // grandchildren; contents.md fallback builds the same section list). Clicking a
  // section opens the chapter and scrolls to the heading — by the href anchor, or
  // by the section number, which is the reliable key. The chevron collapses the
  // chapter's sections (persisted per book).
  private renderChapter(ch: TocChapter) {
    const t = getTranslation(this.currentLang);
    const active = this.activeChapterId === ch.id;
    const completed = this.completedChapters.includes(ch.file);
    const noteCount = this.chapterAnnCounts[ch.file] ?? 0;
    const collapsed = !this.tocFilter && this.collapsedChapters.includes(ch.id);
    const activeKey = this.activeSectionKey(ch);
    const query = this.tocFilter.trim().toLowerCase();
    const sections = query ? ch.sections.filter((sec) => sec.label.toLowerCase().includes(query)) : ch.sections;
    return html`
      <div class="toc-chapter-wrap ${collapsed ? 'is-collapsed' : ''}">
        <div class="toc-chapter-row">
          <button
            type="button"
            class="toc-chapter-chevron"
            aria-expanded="${collapsed ? 'false' : 'true'}"
            title="${collapsed ? t.viewer.expandSections : t.viewer.collapseSections}"
            @click="${() => this.toggleChapterCollapsed(ch.id)}"
          >
            ${collapsed ? iconChevronRight(12) : iconChevronDown(12)}
          </button>
          <a
            class="toc-chapter ${active ? 'is-active' : ''} ${completed ? 'is-completed' : ''}"
            href="${ch.file}"
            title="${ch.file}"
            aria-current="${active ? 'true' : 'false'}"
            @click="${(e: MouseEvent) => {
              e.preventDefault();
              if (active) {
                // re-clicking the active link scrolls the reader back to the top
                this.scrollToTop();
                return;
              }
              this.openDoc(ch);
            }}"
          >
            <span class="toc-label">${ch.label}</span>
            <span class="toc-chapter-badges">
              ${noteCount > 0
                ? html`
                    <span
                      class="toc-chapter-notes"
                      title="${t.markdown.notesCountLabel.replace('{n}', String(noteCount))}"
                    >
                      ${iconMessageSquare(11)}
                      <span>${noteCount}</span>
                    </span>
                  `
                : ''}
              ${completed ? html`<span class="toc-chapter-done" title="${t.viewer.completed}">${iconCheck(13)}</span>` : ''}
            </span>
          </a>
        </div>
        ${collapsed
          ? ''
          : html`
              <div class="toc-sections">
                ${sections.map((sec, idx) => {
                  const origIdx = ch.sections.indexOf(sec);
                  const depth = sectionDepth(sec, origIdx >= 0 ? origIdx : idx, ch.sections);
                  return this.renderTocSection(ch, sec, tocSectionKey(sec) === activeKey, depth);
                })}
              </div>
            `}
      </div>
    `;
  }

  private renderTocSection(ch: TocChapter, sec: TocSection, isActive: boolean, depth: 1 | 2 = 1) {
    const target = sec.anchor || sec.number || sec.title || undefined;
    return html`
      <a
        class="toc-section ${depth >= 2 ? 'is-sub' : ''} ${isActive ? 'is-active' : ''}"
        href="${ch.file}${sec.anchor ? `#${sec.anchor}` : ''}"
        title="${sec.label}"
        @click="${(e: MouseEvent) => {
          e.preventDefault();
          if (this.activeChapterId === ch.id) {
            if (target) {
              void this.jumpToAnchorInCurrentDoc(target, sec.label);
            }
            return;
          }
          this.openDoc(ch, target, undefined, { source: 'outline', targetLabel: sec.label });
        }}"
      >
        <span class="toc-section-label">${sec.label}</span>
      </a>
    `;
  }

  // the section of the active chapter the reader is currently in (scroll-spy):
  // the current heading text starts with the section number, matches its title,
  // or carries the href anchor as its slug
  private activeSectionKey(ch: TocChapter): string | null {
    if (this.activeChapterId !== ch.id || ch.sections.length === 0) return null;
    const head = this.articleHeadings()?.[this.activeHeadingIndex];
    if (!head) return null;
    const text = (head.textContent || '').trim();
    const slug = head.getAttribute('data-slug') || '';
    for (const sec of ch.sections) {
      if (sec.anchor && slug === sec.anchor) return tocSectionKey(sec);
      if (sec.number && text.startsWith(`${sec.number}.`)) return tocSectionKey(sec);
      if (sec.title && text.includes(sec.title)) return tocSectionKey(sec);
    }
    return null;
  }

  // the canonical BusinessUI blog-editor markdown toolbar: one app-toolbar row at
  // size sm with app-toolbar-button and app-toolbar-separator children, plus
  // the Textbook («Учебник») authoring snippets palette
  private renderMarkdownToolbar(v: TranslationType['viewer']) {
    const b = v.editorToolbar;
    const tips = b.tips;
    const sn = b.snippets;
    return html`
      <app-toolbar class="editor-toolbar" size="sm">
        <app-toolbar-button
          aria-label="${tips.h2}"
          @click="${() => this.applyToolbarSnippet('\n## ', '\n', b.h2)}"
        >${b.h2}</app-toolbar-button>
        <app-toolbar-button
          aria-label="${tips.h3}"
          @click="${() => this.applyToolbarSnippet('\n### ', '\n', b.h3)}"
        >${b.h3}</app-toolbar-button>
        <app-toolbar-button
          aria-label="${tips.h4}"
          @click="${() => this.applyToolbarSnippet('\n#### ', '\n', b.h4)}"
        >${b.h4}</app-toolbar-button>
        <app-toolbar-separator></app-toolbar-separator>
        <app-toolbar-button
          aria-label="${tips.bold}"
          @click="${() => this.applyToolbarSnippet('**', '**', b.bold)}"
        >${b.bold}</app-toolbar-button>
        <app-toolbar-button
          aria-label="${tips.italic}"
          @click="${() => this.applyToolbarSnippet('*', '*', b.italic)}"
        ><em>${b.italic}</em></app-toolbar-button>
        <app-toolbar-button
          aria-label="${tips.code}"
          @click="${() => this.applyToolbarSnippet('`', '`', b.codePlaceholder)}"
        >
          <span slot="start">${iconCode(13)}</span>
          <span>${b.code}</span>
        </app-toolbar-button>
        <app-toolbar-button
          aria-label="${tips.codeBlock}"
          @click="${() => this.applyToolbarSnippet('\n```\n', '\n```\n', b.codePlaceholder)}"
        >
          <span>${b.codeBlock}</span>
        </app-toolbar-button>
        <app-toolbar-separator></app-toolbar-separator>
        <app-toolbar-button
          aria-label="${tips.formula}"
          @click="${() => this.applyToolbarSnippet('$', '$', 'x^2')}"
        >${b.formula}</app-toolbar-button>
        <app-toolbar-button
          aria-label="${tips.formulaBlock}"
          @click="${() => this.applyToolbarSnippet('\n$$\n', '\n$$\n', 'a^2 + b^2 = c^2')}"
        >${b.formulaBlock}</app-toolbar-button>
        <app-toolbar-separator></app-toolbar-separator>
        <app-toolbar-button
          aria-label="${tips.matan}"
          title="${tips.matan}"
          @select="${(e: CustomEvent<MenuItemSelectDetail>) => this.insertTextbookSnippet(e.detail.value)}"
        >
          <span slot="start">${iconGraduationCap(13)}</span>
          <span>${b.matan}</span>
          <app-menu-header label="${sn.headerBlocks}"></app-menu-header>
          <app-menu-item value="definition" label="${sn.definition}"></app-menu-item>
          <app-menu-item value="theorem" label="${sn.theorem}"></app-menu-item>
          <app-menu-item value="proof" label="${sn.proof}"></app-menu-item>
          <app-menu-item value="remark" label="${sn.remark}"></app-menu-item>
          <app-menu-item value="example" label="${sn.example}"></app-menu-item>
          <app-menu-item value="exercise" label="${sn.exercise}"></app-menu-item>
          <app-menu-item value="plot" .icon="${iconLineChart(14)}" label="${sn.plot}"></app-menu-item>
          <app-menu-divider></app-menu-divider>
          <app-menu-header label="${sn.headerSets}"></app-menu-header>
          <app-menu-item value="realSet" label="${sn.realSet}"></app-menu-item>
          <app-menu-item value="quantifiers" label="${sn.quantifiers}"></app-menu-item>
          <app-menu-divider></app-menu-divider>
          <app-menu-header label="${sn.headerCalculus}"></app-menu-header>
          <app-menu-item value="limit" label="${sn.limit}"></app-menu-item>
          <app-menu-item value="sum" label="${sn.sum}"></app-menu-item>
          <app-menu-item value="integral" label="${sn.integral}"></app-menu-item>
          <app-menu-item value="fraction" label="${sn.fraction}"></app-menu-item>
          <app-menu-item value="cases" label="${sn.cases}"></app-menu-item>
        </app-toolbar-button>
        <app-toolbar-button
          aria-label="${tips.more}"
          title="${tips.more}"
          @select="${(e: CustomEvent<MenuItemSelectDetail>) => this.insertMoreToolbarItem(e.detail.value)}"
        >
          <span slot="start">${iconMoreHorizontal(13)}</span>
          <span>${b.more}</span>
          <app-menu-item value="quote" .icon="${iconQuote(14)}" label="${b.quote}"></app-menu-item>
          <app-menu-item value="list" .icon="${iconList(14)}" label="${b.list}"></app-menu-item>
          <app-menu-item value="checklist" .icon="${iconCheck(14)}" label="${b.checklist}"></app-menu-item>
          <app-menu-divider></app-menu-divider>
          <app-menu-item value="link" .icon="${iconLink(14)}" label="${b.link}"></app-menu-item>
          <app-menu-item value="image" .icon="${iconImage(14)}" label="${b.image}"></app-menu-item>
          <app-menu-item value="table" .icon="${iconTable(14)}" label="${b.table}"></app-menu-item>
          <app-menu-item value="hr" .icon="${iconSeparator(14)}" label="${b.hr}"></app-menu-item>
        </app-toolbar-button>
        <app-toolbar-separator></app-toolbar-separator>
        <app-toolbar-button
          aria-label="${tips.search}"
          @click="${() => this.openEditorFind()}"
        >
          <span slot="start">${iconSearch(13)}</span>
        </app-toolbar-button>
        <app-toolbar-separator></app-toolbar-separator>
        <!-- editor view settings: checkable menu items toggle the code editor hooks -->
        <app-toolbar-button
          aria-label="${tips.settings}"
          title="${tips.settings}"
          @select="${(e: CustomEvent<MenuItemSelectDetail>) => this.handleEditorSettings(e)}"
        >
          <span slot="start">${iconSettings(13)}</span>
          <app-menu-item
            value="line-numbers"
            checkable
            .checked="${this.mdLineNumbers === 'on'}"
            label="${b.lineNumbers}"
          ></app-menu-item>
          <app-menu-item
            value="word-wrap"
            checkable
            .checked="${this.mdWordWrap === 'on'}"
            label="${b.wordWrap}"
          ></app-menu-item>
        </app-toolbar-button>
      </app-toolbar>
    `;
  }

  private getDocumentStats(source: string): DocumentStats {
    if (this.cachedStats && this.cachedStatsSource === source) {
      return this.cachedStats;
    }
    const stats = analyzeMarkdownDocument(source);
    this.cachedStatsSource = source;
    this.cachedStats = stats;
    return stats;
  }

  private renderEditor() {
    const t = getTranslation(this.currentLang);
    const dark = store.isDarkFamily();
    const stats = this.getDocumentStats(this.editorValue);
    const activeDiagIdx = stats.issues.length > 0 ? this.diagIndex % stats.issues.length : 0;
    const issue = stats.issues[activeDiagIdx];
    const issueMsg =
      issue?.kind === 'dollar'
        ? t.viewer.mathUnclosedDollar
        : issue?.kind === 'block'
          ? t.viewer.mathUnclosedBlock
          : t.viewer.mathUnmatchedBrace;
    return html`
      ${this.renderMarkdownToolbar(t.viewer)}
      <input
        ${ref(this.imageInputRef)}
        type="file"
        accept="image/png,image/jpeg,image/gif,image/webp,image/svg+xml"
        hidden
        @change="${(e: Event) => void this.handleImageFilePick(e)}"
      />
      <app-code-editor
        .value="${this.editorValue}"
        language="markdown"
        theme="${dark ? 'dark' : 'light'}"
        line-numbers="${this.mdLineNumbers}"
        word-wrap="${this.mdWordWrap}"
        folding="off"
        font-size="${Math.round(14 * (this.readerScale / 100))}"
        title="${t.viewer.findInText}"
        @editor-scroll="${(e: CustomEvent<{ fraction: number }>) => this.handleEditorScroll(e.detail.fraction)}"
        @image-paste="${(e: CustomEvent<CodeEditorImagePasteDetail>) =>
          void this.insertImageAsset(e.detail.name, e.detail.base64)}"
        @change="${(e: CustomEvent<{ value: string }>) => {
          this.editorValue = e.detail.value;
          this.setDirty(e.detail.value !== this.savedContent);
          this.schedulePreview();
        }}"
      ></app-code-editor>
      <div class="editor-statusbar">
        <div class="editor-stats">
          <span>${t.viewer.wordsCount.replace('{n}', String(stats.words))}</span>
          <span>${t.viewer.readTime.replace('{n}', String(stats.readingMinutes))}</span>
          <span>${t.viewer.formulasCount.replace('{n}', String(stats.formulas))}</span>
        </div>
        ${issue
          ? html`
              <button
                type="button"
                class="editor-diag is-warn"
                @click="${() => {
                  this.editorEl()?.revealLine(issue.line);
                  if (stats.issues.length > 1) {
                    this.diagIndex = (activeDiagIdx + 1) % stats.issues.length;
                  }
                }}"
              >
                ${iconAlertTriangle(13)}
                <span>
                  ${t.viewer.mathWarning.replace('{line}', String(issue.line)).replace('{msg}', issueMsg)}
                  ${stats.issues.length > 1
                    ? ` (${activeDiagIdx + 1}/${stats.issues.length} · ${t.viewer.mathMoreIssues.replace('{n}', String(stats.issues.length - 1))})`
                    : ''}
                </span>
              </button>
            `
          : html`
              <span class="editor-diag is-ok">
                ${iconCheck(13)}
                <span>${t.viewer.mathOk}</span>
              </span>
            `}
      </div>
      ${this.missing
        ? html`<div class="missing-note mono">${t.viewer.createFileHint}</div>`
        : nothing}
    `;
  }

  private refreshChapterAnnCounts() {
    if (!this.toc || !this.bookKey) {
      this.chapterAnnCounts = {};
      return;
    }
    const counts: Record<string, number> = {};
    for (const part of this.toc.parts) {
      for (const ch of part.chapters) {
        if (counts[ch.file] !== undefined) continue;
        counts[ch.file] = countChapterAnnotations(this.bookKey, this.rootPath, ch.file);
      }
    }
    this.chapterAnnCounts = counts;
  }

  private loadDocAnnotations(doc = this.doc) {
    const key = buildAnnotationDocKey(this.bookKey, doc);
    // one-time migration from the absolute-path key the notes used to live under
    if (key && !doc?.external) {
      const legacy = legacyAnnotationDocKey(this.rootPath, doc);
      if (legacy && localStorage.getItem(key) === null && localStorage.getItem(legacy) !== null) {
        try {
          localStorage.setItem(key, localStorage.getItem(legacy) ?? '');
        } catch {
          // ignore storage errors
        }
      }
    }
    this.docAnnotations = loadAnnotations(key);
    if (doc?.file && !doc.external) {
      this.chapterAnnCounts = { ...this.chapterAnnCounts, [doc.file]: this.docAnnotations.length };
    }
  }

  private persistDocAnnotations(next: TextAnnotation[]) {
    this.docAnnotations = next;
    saveAnnotations(buildAnnotationDocKey(this.bookKey, this.doc), next);
    if (this.doc?.file && !this.doc.external) {
      this.chapterAnnCounts = { ...this.chapterAnnCounts, [this.doc.file]: next.length };
    }
  }

  private async openAnnotationComposer(anchor: AnnotationAnchorRequest) {
    this.annotationModal = {
      editingId: null,
      anchor,
      category: anchor.category ?? 'note',
      markdown: '',
      tab: 'write',
    };
    await this.updateComplete;
    requestAnimationFrame(() => this.annTextareaRef.value?.focus());
  }

  private async openAnnotationEditor(ann: TextAnnotation) {
    this.annotationModal = {
      editingId: ann.id,
      anchor: {
        targetType: ann.targetType,
        category: normalizeAnnotationCategory(ann.category),
        blockLine: ann.blockLine,
        blockSnippet: ann.blockSnippet,
        phrase: ann.phrase,
        phrasePrefix: ann.phrasePrefix,
        phraseSuffix: ann.phraseSuffix,
      },
      category: normalizeAnnotationCategory(ann.category),
      markdown: ann.markdown,
      tab: 'write',
    };
    await this.updateComplete;
    requestAnimationFrame(() => {
      const ta = this.annTextareaRef.value;
      if (ta) {
        ta.focus();
        ta.setSelectionRange(ta.value.length, ta.value.length);
      }
    });
  }

  private async saveAnnotationModal() {
    const modal = this.annotationModal;
    if (!modal) return;
    const body = modal.markdown.trim();
    if (!body) return;

    const now = Date.now();
    let targetId = modal.editingId;
    if (targetId) {
      const next = this.docAnnotations.map((a) =>
        a.id === targetId ? { ...a, category: modal.category, markdown: body, updatedAt: now } : a
      );
      this.persistDocAnnotations(next);
    } else {
      targetId = createAnnotationId();
      const created: TextAnnotation = {
        id: targetId,
        targetType: modal.anchor.targetType,
        category: modal.category,
        blockLine: modal.anchor.blockLine,
        blockSnippet: modal.anchor.blockSnippet,
        phrase: modal.anchor.phrase,
        phrasePrefix: modal.anchor.phrasePrefix,
        phraseSuffix: modal.anchor.phraseSuffix,
        markdown: body,
        createdAt: now,
        updatedAt: now,
      };
      this.persistDocAnnotations([...this.docAnnotations, created]);
    }

    this.annotationModal = null;
    await this.updateComplete;
    if (targetId) {
      this.markdownEl()?.expandAnnotation(targetId);
    }
  }

  private deleteAnnotation(id: string) {
    this.persistDocAnnotations(this.docAnnotations.filter((a) => a.id !== id));
    if (this.annotationModal?.editingId === id) {
      this.annotationModal = null;
    }
  }

  private insertComposerSnippet(prefix: string, suffix = '', placeholder = '') {
    const modal = this.annotationModal;
    if (!modal) return;
    const ta = this.annTextareaRef.value;
    if (!ta) {
      this.annotationModal = { ...modal, markdown: `${modal.markdown}${prefix}${placeholder}${suffix}` };
      return;
    }
    const start = ta.selectionStart ?? ta.value.length;
    const end = ta.selectionEnd ?? ta.value.length;
    const selected = ta.value.slice(start, end) || placeholder;
    const nextValue = `${ta.value.slice(0, start)}${prefix}${selected}${suffix}${ta.value.slice(end)}`;
    this.annotationModal = { ...modal, markdown: nextValue };
    requestAnimationFrame(() => {
      ta.focus();
      const selStart = start + prefix.length;
      ta.setSelectionRange(selStart, selStart + selected.length);
    });
  }

  private categoryIcon(cat: AnnotationCategory, size = 12) {
    if (cat === 'important') return iconStar(size);
    if (cat === 'question') return iconHelpCircle(size);
    return iconMessageSquare(size);
  }

  private categoryLabel(cat: AnnotationCategory, t: TranslationType): string {
    if (cat === 'important') return t.markdown.categoryImportant;
    if (cat === 'question') return t.markdown.categoryQuestion;
    return t.markdown.categoryNote;
  }

  private expandAllNotes() {
    void this.updateComplete.then(() => this.markdownEl()?.expandAllAnnotations());
  }

  private collapseAllNotes() {
    this.markdownEl()?.collapseAllAnnotations();
  }

  private renderNotesControls(t: TranslationType) {
    const catCounts: Record<AnnotationCategory, number> = { note: 0, important: 0, question: 0 };
    for (const ann of this.docAnnotations) {
      catCounts[normalizeAnnotationCategory(ann.category)] += 1;
    }
    return html`
      <div class="notes-rail-controls">
        <div class="toc-search notes-rail-search">
          <span class="toc-search-icon">${iconSearch(13)}</span>
          <input
            type="search"
            class="toc-search-input"
            .value="${this.notesSearch}"
            placeholder="${t.viewer.notesSearchPlaceholder}"
            aria-label="${t.viewer.notesSearchPlaceholder}"
            @input="${(e: InputEvent) => {
              this.notesSearch = (e.target as HTMLInputElement).value;
            }}"
          />
          ${this.notesSearch
            ? html`
                <button
                  type="button"
                  class="toc-search-clear"
                  aria-label="${t.common.close}"
                  @click="${() => (this.notesSearch = '')}"
                >
                  ${iconX(12)}
                </button>
              `
            : ''}
        </div>
        <div class="notes-filter-row" role="group" aria-label="${t.viewer.annotationCategoryLabel}">
          <button
            type="button"
            class="notes-filter-btn ${this.notesCategoryFilter === 'all' ? 'is-active' : ''}"
            @click="${() => (this.notesCategoryFilter = 'all')}"
          >
            <span>${t.viewer.notesFilterAll}</span>
            <span class="mono">${this.docAnnotations.length}</span>
          </button>
          ${(['note', 'important', 'question'] as const).map(
            (cat) => html`
              <button
                type="button"
                class="notes-filter-btn is-cat-${cat} ${this.notesCategoryFilter === cat ? 'is-active' : ''}"
                @click="${() => (this.notesCategoryFilter = cat)}"
              >
                ${this.categoryIcon(cat, 11)}
                <span>${this.categoryLabel(cat, t)}</span>
                <span class="mono">${catCounts[cat]}</span>
              </button>
            `
          )}
        </div>
        <div class="notes-bulk-row">
          <button type="button" class="notes-bulk-btn" @click="${() => this.expandAllNotes()}">
            ${iconChevronsDown(12)}
            <span>${t.viewer.expandAllNotes}</span>
          </button>
          <button type="button" class="notes-bulk-btn" @click="${() => this.collapseAllNotes()}">
            ${iconChevronsUp(12)}
            <span>${t.viewer.collapseAllNotes}</span>
          </button>
        </div>
      </div>
    `;
  }

  private renderNotesRail(t: TranslationType) {
    if (this.docAnnotations.length === 0) {
      return html`<div class="notes-rail-empty">${t.viewer.annotationsEmpty}</div>`;
    }

    const q = this.notesSearch.trim().toLowerCase();
    const filtered = this.docAnnotations
      .filter((ann) => {
        const cat = normalizeAnnotationCategory(ann.category);
        if (this.notesCategoryFilter !== 'all' && cat !== this.notesCategoryFilter) return false;
        if (!q) return true;
        return (
          ann.markdown.toLowerCase().includes(q) ||
          (ann.phrase ?? '').toLowerCase().includes(q) ||
          ann.blockSnippet.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => a.blockLine - b.blockLine || a.createdAt - b.createdAt);

    if (filtered.length === 0) {
      return html`
        <div class="notes-rail-empty">
          <div>${t.viewer.notesFilterEmpty}</div>
          <button
            type="button"
            class="notes-reset-btn"
            @click="${() => {
              this.notesSearch = '';
              this.notesCategoryFilter = 'all';
            }}"
          >
            ${t.viewer.notesResetFilter}
          </button>
        </div>
      `;
    }

    return html`
      <div class="notes-rail-list">
        ${filtered.map((ann) => {
          const cat = normalizeAnnotationCategory(ann.category);
          const anchorLabel =
            ann.targetType === 'phrase' && ann.phrase
              ? `«${ann.phrase}»`
              : ann.blockSnippet || t.viewer.annotationTargetParagraph;
          const previewText = ann.markdown.replace(/\s+/g, ' ').trim();
          return html`
            <div class="notes-rail-item is-cat-${cat}">
              <button
                type="button"
                class="notes-rail-jump"
                title="${t.viewer.annotationJump}"
                @click="${() => this.jumpToAnnotation(ann)}"
              >
                <div class="notes-rail-meta">
                  <span class="notes-rail-cat is-cat-${cat}">
                    ${this.categoryIcon(cat, 11)}
                    <span>${this.categoryLabel(cat, t)}</span>
                  </span>
                  <span class="notes-rail-kind">
                    ${ann.targetType === 'phrase' ? t.viewer.annotationTargetPhrase : t.viewer.annotationTargetParagraph}
                    · ${t.viewer.lineShort}${ann.blockLine}
                  </span>
                </div>
                <div class="notes-rail-anchor ${ann.targetType === 'phrase' ? 'is-phrase' : ''}">${anchorLabel}</div>
                <div class="notes-rail-excerpt">${previewText}</div>
              </button>
              <div class="notes-rail-actions">
                <button
                  type="button"
                  class="notes-rail-tool"
                  title="${t.markdown.editNote}"
                  aria-label="${t.markdown.editNote}"
                  @click="${() => void this.openAnnotationEditor(ann)}"
                >
                  ${iconEdit(12)}
                </button>
                <button
                  type="button"
                  class="notes-rail-tool is-danger"
                  title="${t.markdown.deleteNote}"
                  aria-label="${t.markdown.deleteNote}"
                  @click="${() => this.deleteAnnotation(ann.id)}"
                >
                  ${iconTrash(12)}
                </button>
              </div>
            </div>
          `;
        })}
      </div>
    `;
  }

  private renderBookmarksRail(t: TranslationType) {
    if (this.bookmarks.length === 0) {
      return html`<div class="notes-rail-empty">${t.viewer.bookmarksEmpty}</div>`;
    }
    return html`
      <div class="notes-rail-list">
        ${this.bookmarks.map(
          (bm) => html`
            <div class="notes-rail-item">
              <button
                type="button"
                class="notes-rail-jump"
                @click="${() => this.jumpToBookmark(bm)}"
              >
                <div class="notes-rail-meta">
                  <span class="notes-rail-kind">${bm.chapterLabel}</span>
                </div>
                <div class="notes-rail-anchor">${bm.headingLabel || bm.file}</div>
              </button>
              <div class="notes-rail-actions">
                <button
                  type="button"
                  class="notes-rail-tool is-danger"
                  title="${t.viewer.bookmarkDelete}"
                  aria-label="${t.viewer.bookmarkDelete}"
                  @click="${() => this.deleteBookmark(bm.id)}"
                >
                  ${iconTrash(12)}
                </button>
              </div>
            </div>
          `
        )}
      </div>
    `;
  }

  private renderMobileSheet(t: TranslationType) {
    const canShowRightRail = Boolean(this.doc);
    const canMarkChapter = Boolean(this.doc && !this.doc.external && this.doc.id !== 'contents');
    const canBookmark = Boolean(this.doc && !this.doc.external && this.bookKey);
    const isBookmarked = canBookmark && this.isCurrentBookmarked();
    const isCurrentCompleted = canMarkChapter && this.completedChapters.includes(this.doc!.file);
    const { prev, next } = this.adjacentChapters();
    const cleanLabel = (label: string) => label.replace(/\s*\([^)]*\)$/, '');

    return html`
      <aside class="mobile-sheet" role="dialog" aria-modal="true" aria-label="${t.viewer.mobileToolsTitle}">
        <div class="mobile-sheet-handle" aria-hidden="true"></div>
        <div class="mobile-sheet-header">
          <div class="mobile-sheet-title-wrap">
            <span class="mobile-sheet-title">${t.viewer.mobileToolsTitle}</span>
            ${this.screen === 'book' && this.doc
              ? html`<span class="mobile-sheet-sub">${this.doc.label}</span>`
              : ''}
          </div>
          <button
            type="button"
            class="outline-close-btn"
            aria-label="${t.common.close}"
            title="${t.common.close}"
            @click="${() => (this.mobileMenuOpen = false)}"
          >
            ${iconX(16)}
          </button>
        </div>
        <div class="mobile-sheet-body">
          ${this.screen === 'book'
            ? html`
                <div class="mobile-sheet-section">
                  <div class="mobile-sheet-section-title">${t.viewer.mobileNavGroup}</div>
                  <div class="mobile-sheet-grid">
                    <button
                      type="button"
                      class="mobile-sheet-btn"
                      ?disabled="${!this.navCanBack}"
                      @click="${() => {
                        this.mobileMenuOpen = false;
                        this.goHistory('back');
                      }}"
                    >
                      ${iconArrowLeft(16)}
                      <span>${this.navBackLabel || cleanLabel(t.viewer.navBack)}</span>
                    </button>
                    <button
                      type="button"
                      class="mobile-sheet-btn"
                      ?disabled="${!this.navCanForward}"
                      @click="${() => {
                        this.mobileMenuOpen = false;
                        this.goHistory('forward');
                      }}"
                    >
                      ${iconArrowRight(16)}
                      <span>${this.navForwardLabel || cleanLabel(t.viewer.navForward)}</span>
                    </button>
                    <button
                      type="button"
                      class="mobile-sheet-btn ${this.sidebarOpen && !this.zenMode ? 'is-active' : ''}"
                      @click="${() => this.toggleSidebar()}"
                    >
                      ${iconPanelLeft(16)}
                      <span>${this.isExternalDoc ? t.viewer.openFiles : t.viewer.tocTitle}</span>
                    </button>
                    ${canShowRightRail
                      ? html`
                          <button
                            type="button"
                            class="mobile-sheet-btn ${this.outlineOpen && !this.zenMode ? 'is-active' : ''}"
                            @click="${() => this.toggleOutline()}"
                          >
                            ${iconPanelRight(16)}
                            <span>${t.viewer.outlineTitle}</span>
                          </button>
                        `
                      : ''}
                    ${this.toc && !this.isExternalDoc
                      ? html`
                          <button
                            type="button"
                            class="mobile-sheet-btn"
                            @click="${() => this.openContents()}"
                          >
                            ${iconBookOpen(16)}
                            <span>${t.viewer.openContents}</span>
                          </button>
                          <button
                            type="button"
                            class="mobile-sheet-btn"
                            @click="${() => void this.openBookSearch()}"
                          >
                            ${iconSearch(16)}
                            <span>${cleanLabel(t.viewer.bookSearch)}</span>
                          </button>
                          <button
                            type="button"
                            class="mobile-sheet-btn ${this.catalogOpen && !this.zenMode ? 'is-active' : ''}"
                            @click="${() => void this.openBookCatalog()}"
                          >
                            ${iconCatalog(16)}
                            <span>${t.catalog.title}</span>
                          </button>
                        `
                      : this.isExternalDoc && this.hasActiveBook
                        ? html`
                            <button
                              type="button"
                              class="mobile-sheet-btn"
                              @click="${() => this.returnToActiveBook()}"
                            >
                              ${iconBookOpen(16)}
                              <span>${t.viewer.returnToBook}</span>
                            </button>
                          `
                        : ''}
                    ${prev
                      ? html`
                          <button
                            type="button"
                            class="mobile-sheet-btn"
                            @click="${() => this.navigateChapter(prev)}"
                          >
                            ${iconCornerUpLeft(16)}
                            <span>${t.viewer.prevChapter}</span>
                          </button>
                        `
                      : ''}
                    ${next
                      ? html`
                          <button
                            type="button"
                            class="mobile-sheet-btn"
                            @click="${() => this.navigateChapter(next)}"
                          >
                            ${iconArrowRight(16)}
                            <span>${t.viewer.nextChapter}</span>
                          </button>
                        `
                      : ''}
                  </div>
                </div>

                <div class="mobile-sheet-section">
                  <div class="mobile-sheet-section-title">${t.viewer.mobileViewGroup}</div>
                  <div class="mobile-sheet-row">
                    <span class="mobile-sheet-row-label">${t.viewer.textSize}</span>
                    <div class="mobile-zoom-group">
                      <button
                        type="button"
                        class="mobile-step-btn"
                        aria-label="${t.viewer.zoomOut}"
                        ?disabled="${this.readerScale <= ZOOM_SCALES[0]}"
                        @click="${() => this.zoomStep(-1)}"
                      >
                        ${iconZoomOut(16)}
                      </button>
                      <button
                        type="button"
                        class="mobile-zoom-val"
                        title="${t.viewer.cmdZoomReset}"
                        @click="${() => this.zoomTo(100)}"
                      >
                        ${this.readerScale}%
                      </button>
                      <button
                        type="button"
                        class="mobile-step-btn"
                        aria-label="${t.viewer.zoomIn}"
                        ?disabled="${this.readerScale >= ZOOM_SCALES[ZOOM_SCALES.length - 1]}"
                        @click="${() => this.zoomStep(1)}"
                      >
                        ${iconZoomIn(16)}
                      </button>
                    </div>
                  </div>
                  ${this.webLibrary
                    ? ''
                    : html`
                        <div class="mobile-mode-group" role="group" aria-label="${t.viewer.viewMode}">
                          <button
                            type="button"
                            class="mobile-mode-btn ${this.mode === 'view' ? 'is-active' : ''}"
                            @click="${() => {
                              this.mobileMenuOpen = false;
                              this.setMode('view');
                            }}"
                          >
                            ${iconEye(15)}
                            <span>${t.viewer.viewMode}</span>
                          </button>
                          <button
                            type="button"
                            class="mobile-mode-btn ${this.mode === 'split' ? 'is-active' : ''}"
                            @click="${() => {
                              this.mobileMenuOpen = false;
                              this.setMode('split');
                            }}"
                          >
                            ${iconColumns(15)}
                            <span>${t.viewer.cmdModeSplit.replace(/\s*\([^)]*\)$/, '')}</span>
                          </button>
                          <button
                            type="button"
                            class="mobile-mode-btn ${this.mode === 'edit' ? 'is-active' : ''}"
                            @click="${() => {
                              this.mobileMenuOpen = false;
                              this.setMode('edit');
                            }}"
                          >
                            ${iconEdit(15)}
                            <span>${t.viewer.editMode}</span>
                          </button>
                        </div>
                      `}
                  <div class="mobile-sheet-grid">
                    <button
                      type="button"
                      class="mobile-sheet-btn ${this.zenMode ? 'is-active' : ''}"
                      @click="${() => this.toggleZenMode()}"
                    >
                      ${this.zenMode ? iconMinimize(16) : iconMaximize(16)}
                      <span>${this.zenMode ? cleanLabel(t.viewer.exitZenMode) : cleanLabel(t.viewer.zenMode)}</span>
                    </button>
                  </div>
                </div>

                <div class="mobile-sheet-section">
                  <div class="mobile-sheet-section-title">${t.viewer.mobileStudyGroup}</div>
                  <div class="mobile-sheet-grid">
                    <button
                      type="button"
                      class="mobile-sheet-btn ${this.studyMode ? 'is-active' : ''}"
                      @click="${() => this.toggleStudyMode()}"
                    >
                      ${iconGraduationCap(16)}
                      <span>${this.studyMode ? t.viewer.studyModeActive : cleanLabel(t.viewer.studyMode)}</span>
                    </button>
                    ${canMarkChapter
                      ? html`
                          <button
                            type="button"
                            class="mobile-sheet-btn ${isCurrentCompleted ? 'is-completed' : ''}"
                            @click="${() => this.toggleChapterCompleted(this.doc!.file)}"
                          >
                            ${iconCheckCircle(16, isCurrentCompleted)}
                            <span>${isCurrentCompleted ? t.viewer.completed : t.viewer.markCompleted}</span>
                          </button>
                        `
                      : ''}
                    ${canBookmark
                      ? html`
                          <button
                            type="button"
                            class="mobile-sheet-btn ${isBookmarked ? 'is-active' : ''}"
                            @click="${() => this.toggleBookmark()}"
                          >
                            ${iconBookmark(16, isBookmarked)}
                            <span>${cleanLabel(isBookmarked ? t.viewer.bookmarkRemove : t.viewer.bookmarkAdd)}</span>
                          </button>
                        `
                      : ''}
                    <button
                      type="button"
                      class="mobile-sheet-btn ${this.scratchpadOpen ? 'is-active' : ''}"
                      @click="${() => this.toggleScratchpad()}"
                    >
                      ${iconNotebookPen(16)}
                      <span>${t.scratchpad.title}</span>
                    </button>
                    <button
                      type="button"
                      class="mobile-sheet-btn"
                      @click="${() => {
                        this.mobileMenuOpen = false;
                        void this.exportStudyNotes();
                      }}"
                    >
                      ${iconDownload(16)}
                      <span>${t.viewer.exportNotes}</span>
                    </button>
                    ${this.webLibrary
                      ? ''
                      : html`
                          <button
                            type="button"
                            class="mobile-sheet-btn"
                            ?disabled="${!this.dirty}"
                            @click="${() => {
                              this.mobileMenuOpen = false;
                              void this.save();
                            }}"
                          >
                            ${iconSave(16)}
                            <span>${t.viewer.save}</span>
                          </button>
                        `}
                    <button
                      type="button"
                      class="mobile-sheet-btn"
                      ?disabled="${!this.doc || this.mode === 'edit'}"
                      @click="${() => {
                        this.mobileMenuOpen = false;
                        void this.printDocument();
                      }}"
                    >
                      ${iconPrinter(16)}
                      <span>${cleanLabel(t.viewer.printDoc)}</span>
                    </button>
                  </div>
                </div>
              `
            : ''}

          <div class="mobile-sheet-section">
            <div class="mobile-sheet-section-title">${t.viewer.mobileAppGroup}</div>
            <div class="mobile-sheet-grid">
              <button
                type="button"
                class="mobile-sheet-btn"
                @click="${() => void this.openBookDialog()}"
              >
                ${iconFolder(16)}
                <span>${t.library.open}</span>
              </button>
              ${!this.webLibrary && this.screen === 'start'
                ? html`
                    <button
                      type="button"
                      class="mobile-sheet-btn"
                      @click="${() => {
                        this.mobileMenuOpen = false;
                        void this.openCreateBook();
                      }}"
                    >
                      ${iconPlus(16)}
                      <span>${t.authoring.createBook}</span>
                    </button>
                  `
                : ''}
              ${!this.webLibrary && this.screen === 'book' && this.rootPath && !this.isExternalDoc
                ? html`
                    <button
                      type="button"
                      class="mobile-sheet-btn"
                      @click="${() => {
                        this.mobileMenuOpen = false;
                        void this.openBookBuilder('toc');
                      }}"
                    >
                      ${iconLayers(16)}
                      <span>${t.authoring.builderShortTitle}</span>
                    </button>
                  `
                : ''}
              <button
                type="button"
                class="mobile-sheet-btn"
                @click="${() => {
                  this.mobileMenuOpen = false;
                  void this.pickMdFile();
                }}"
              >
                ${iconFileText(16)}
                <span>${t.viewer.openFile}</span>
              </button>
              ${isTauri() && this.rootPath
                ? html`
                    <button
                      type="button"
                      class="mobile-sheet-btn"
                      @click="${() => {
                        this.mobileMenuOpen = false;
                        void revealBookDir();
                      }}"
                    >
                      ${iconFolderOpen(16)}
                      <span>${t.viewer.revealBookFolder}</span>
                    </button>
                  `
                : ''}
              ${this.screen === 'book'
                ? html`
                    <button
                      type="button"
                      class="mobile-sheet-btn"
                      @click="${() => this.closeBook()}"
                    >
                      ${iconLogOut(16)}
                      <span>${cleanLabel(t.viewer.closeBook)}</span>
                    </button>
                  `
                : ''}
              <button
                type="button"
                class="mobile-sheet-btn"
                @click="${() => {
                  this.mobileMenuOpen = false;
                  this.commandPaletteOpen = true;
                }}"
              >
                ${iconCommand(16)}
                <span>${cleanLabel(t.viewer.commandPalette)}</span>
              </button>
              <button
                type="button"
                class="mobile-sheet-btn"
                @click="${() => {
                  this.mobileMenuOpen = false;
                  this.settingsOpen = true;
                }}"
              >
                ${iconSettings(16)}
                <span>${t.viewer.settings}</span>
              </button>
            </div>
          </div>
        </div>
      </aside>
    `;
  }

  private currentBookmarkTarget(): {
    file: string;
    chapterLabel: string;
    headingSlug: string;
    headingLabel: string;
    scrollTop: number;
  } | null {
    if (!this.doc || this.doc.external) return null;
    const head = this.articleHeadings()?.[this.activeHeadingIndex];
    const headingLabel = (head?.textContent || '').trim();
    const slug = head?.getAttribute('data-slug') || (headingLabel ? headingSlug(headingLabel) : '');
    return {
      file: this.doc.file,
      chapterLabel: this.doc.label,
      headingSlug: slug,
      headingLabel: headingLabel || this.doc.label,
      scrollTop: Math.round(this.getScrollTop()),
    };
  }

  private isCurrentBookmarked(): boolean {
    const cur = this.currentBookmarkTarget();
    if (!cur) return false;
    return this.bookmarks.some(
      (b) =>
        b.file === cur.file &&
        (cur.headingSlug ? b.headingSlug === cur.headingSlug : !b.headingSlug && Math.abs(b.scrollTop - cur.scrollTop) < 120)
    );
  }

  private toggleBookmark() {
    const cur = this.currentBookmarkTarget();
    if (!cur || !this.bookKey) return;
    const t = getTranslation(this.currentLang).viewer;
    const existing = this.bookmarks.find(
      (b) =>
        b.file === cur.file &&
        (cur.headingSlug ? b.headingSlug === cur.headingSlug : !b.headingSlug && Math.abs(b.scrollTop - cur.scrollTop) < 120)
    );
    if (existing) {
      this.bookmarks = this.bookmarks.filter((b) => b.id !== existing.id);
      saveBookmarks(this.bookKey, this.bookmarks);
      this.showNotice(t.bookmarkRemoved);
      return;
    }
    const created: BookBookmark = {
      id: createBookmarkId(),
      file: cur.file,
      chapterLabel: cur.chapterLabel,
      headingSlug: cur.headingSlug,
      headingLabel: cur.headingLabel,
      scrollTop: cur.scrollTop,
      createdAt: Date.now(),
    };
    this.bookmarks = [created, ...this.bookmarks];
    saveBookmarks(this.bookKey, this.bookmarks);
    this.showNotice(t.bookmarkAdded);
  }

  private deleteBookmark(id: string) {
    this.bookmarks = this.bookmarks.filter((b) => b.id !== id);
    saveBookmarks(this.bookKey, this.bookmarks);
  }

  private async jumpToAnnotation(ann: TextAnnotation) {
    if (!this.doc) return;
    if (this.mobileViewport) this.closeMobileOverlays();
    const t = getTranslation(this.currentLang);
    const anchorLabel =
      ann.targetType === 'phrase' && ann.phrase
        ? `«${ann.phrase}»`
        : ann.blockSnippet || t.viewer.annotationTargetParagraph;
    this.captureDepartureScroll(true, true);
    this.cancelPendingSpyHistory();
    this.beginProgrammaticScroll();
    try {
      this.recordNavEntry({
        kind: this.doc.external ? 'external' : 'book',
        file: this.doc.file,
        label: this.doc.label,
        line: ann.blockLine,
        targetLabel: anchorLabel,
        source: 'note',
        annId: ann.id,
      });
      if (this.mode === 'edit') {
        this.editorEl()?.revealLine(ann.blockLine);
      } else {
        await this.markdownEl()?.revealAndScrollToAnnotation(ann.id);
        this.updateReadingProgress();
        this.spyHeadings();
      }
    } finally {
      this.endProgrammaticScroll(1000);
    }
  }

  private jumpToBookmark(bm: BookBookmark) {
    const targetLabel = bm.headingLabel || bm.chapterLabel;
    if (bm.headingSlug) {
      this.jumpToLocation(bm.file, undefined, bm.headingSlug, {
        source: 'bookmark',
        targetLabel,
      });
      return;
    }
    this.jumpToLocation(bm.file, undefined, undefined, {
      source: 'bookmark',
      targetLabel,
      scrollTop: bm.scrollTop,
    });
  }

  private async exportStudyNotes() {
    const tr = getTranslation(this.currentLang);
    const t = tr.viewer;
    if (!this.bookKey) return;
    const chapters: { file: string; label: string }[] = [
      { file: this.contentsFile, label: t.contentsDoc },
    ];
    const seen = new Set<string>([this.contentsFile]);
    for (const part of this.toc?.parts ?? []) {
      for (const ch of part.chapters) {
        if (!seen.has(ch.file)) {
          seen.add(ch.file);
          chapters.push({ file: ch.file, label: ch.label });
        }
      }
    }
    const md = buildStudyNotesMarkdown({
      bookTitle: this.toc?.title || this.bookMeta.title || tr.library.title,
      bookKey: this.bookKey,
      chapters,
      bookmarks: this.bookmarks,
      labels: {
        heading: t.annotationsTab,
        bookmarksSection: t.bookmarksTab,
        notesSection: t.annotationsTab,
        phraseLabel: t.annotationTargetPhrase,
        paragraphLabel: t.annotationTargetParagraph,
        linePrefix: t.lineShort,
        empty: t.exportNotesEmpty,
        categories: {
          note: tr.markdown.categoryNote,
          important: tr.markdown.categoryImportant,
          question: tr.markdown.categoryQuestion,
        },
      },
    });
    if (md.includes(t.exportNotesEmpty) && this.bookmarks.length === 0) {
      this.showNotice(t.exportNotesEmpty);
      return;
    }
    const safeTitle = (this.toc?.title || 'study').replace(/[^a-zA-Zа-яА-ЯёЁ0-9_-]+/g, '-').replace(/^-+|-+$/g, '') || 'study';
    const ok = await saveTextFile(`${safeTitle}-notes.md`, md);
    if (ok) this.showNotice(t.exportNotesDone);
  }

  private buildCommandPaletteItems(t: TranslationType): CommandPaletteItem[] {
    const v = t.viewer;
    const s = t.settings;
    const items: CommandPaletteItem[] = [];
    const onBook = this.screen === 'book';
    const canMarkChapter = Boolean(onBook && this.doc && !this.doc.external && this.doc.id !== 'contents');
    const isCompleted = canMarkChapter && this.completedChapters.includes(this.doc!.file);
    const isBookmarked = Boolean(onBook && this.doc && !this.doc.external && this.isCurrentBookmarked());
    const { prev, next } = this.adjacentChapters();

    if (onBook) {
      if (!this.webLibrary) {
        items.push(
          {
            id: 'mode-view',
            category: v.cmdCatMode,
            label: v.cmdModeView,
            keywords: 'view read mode просмотр чтение режим',
            icon: iconEye(15),
            active: this.mode === 'view',
            action: () => this.setMode('view'),
          },
          {
            id: 'mode-split',
            category: v.cmdCatMode,
            label: v.cmdModeSplit,
            keywords: 'split editor preview разделение сплит',
            icon: iconColumns(15),
            active: this.mode === 'split',
            action: () => this.setMode('split'),
          },
          {
            id: 'mode-edit',
            category: v.cmdCatMode,
            label: v.cmdModeEdit,
            keywords: 'edit markdown editor редактор правка',
            icon: iconEdit(15),
            active: this.mode === 'edit',
            action: () => this.setMode('edit'),
          },
          {
            id: 'save',
            category: v.cmdCatFile,
            label: v.save,
            shortcut: 'Ctrl+S',
            keywords: 'save write сохранить запись',
            icon: iconSave(15),
            disabled: !this.doc || !this.dirty,
            action: () => void this.save(),
          }
        );
      }

      items.push(
        {
          id: 'history-back',
          category: v.cmdCatNavigation,
          label: v.cmdNavBack,
          subtitle: this.navBackLabel || undefined,
          shortcut: 'Alt+[',
          keywords: 'history back назад история возврат',
          icon: iconArrowLeft(15),
          disabled: !this.navCanBack,
          action: () => this.goHistory('back'),
        },
        {
          id: 'history-forward',
          category: v.cmdCatNavigation,
          label: v.cmdNavForward,
          subtitle: this.navForwardLabel || undefined,
          shortcut: 'Alt+]',
          keywords: 'history forward вперед история',
          icon: iconArrowRight(15),
          disabled: !this.navCanForward,
          action: () => this.goHistory('forward'),
        },
        {
          id: 'contents',
          category: v.cmdCatNavigation,
          label: v.openContents,
          shortcut: 'Ctrl+O',
          keywords: 'contents toc оглавление',
          icon: iconBookOpen(15),
          action: () => this.openContents(),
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
            if (prev) this.navigateChapter(prev);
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
            if (next) this.navigateChapter(next);
          },
        },
        {
          id: 'top',
          category: v.cmdCatNavigation,
          label: v.backToTop,
          keywords: 'top scroll начало наверх',
          icon: iconArrowUp(15),
          disabled: this.mode === 'edit',
          action: () => this.scrollToTop(),
        }
      );

      const canBrowseBook = Boolean(this.toc && !this.isExternalDoc);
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
                action: () => void this.openBookSearch(),
              },
              {
                id: 'toggle-catalog',
                category: v.cmdCatBook,
                label: this.catalogOpen ? v.cmdCatalogHide : v.cmdCatalogShow,
                shortcut: 'Ctrl+Shift+L',
                keywords: 'catalog theorems definitions lemmas exercises problems difficulty каталог утверждения теоремы определения задачи сложность',
                icon: iconCatalog(15),
                active: this.catalogOpen,
                action: () => this.toggleCatalog(),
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
          disabled: !this.doc || Boolean(this.doc.external),
          action: () => this.toggleBookmark(),
        },
        {
          id: 'study-mode',
          category: v.cmdCatBook,
          label: this.studyMode ? v.studyModeActive : v.studyMode,
          keywords: 'study self check proof спойлер самопроверка',
          icon: iconGraduationCap(15),
          active: this.studyMode,
          action: () => this.toggleStudyMode(),
        },
        {
          id: 'toggle-scratchpad',
          category: v.cmdCatBook,
          label: this.scratchpadOpen ? v.cmdScratchpadHide : v.cmdScratchpadShow,
          keywords: 'scratchpad latex draw sketch notes черновик выкладки заметки эскиз',
          icon: iconNotebookPen(15),
          active: this.scratchpadOpen,
          disabled: !this.doc || this.missing,
          action: () => this.toggleScratchpad(),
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
          action: () => this.toggleChapterCompleted(this.doc!.file),
        });
      }

      if (this.docAnnotations.length > 0) {
        items.push(
          {
            id: 'notes-expand',
            category: v.cmdCatBook,
            label: v.expandAllNotes,
            keywords: 'notes annotations expand развернуть заметки',
            icon: iconChevronsDown(15),
            disabled: this.mode === 'edit',
            action: () => this.expandAllNotes(),
          },
          {
            id: 'notes-collapse',
            category: v.cmdCatBook,
            label: v.collapseAllNotes,
            keywords: 'notes annotations collapse свернуть заметки',
            icon: iconChevronsUp(15),
            disabled: this.mode === 'edit',
            action: () => this.collapseAllNotes(),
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
          action: () => void this.exportStudyNotes(),
        },
        ...(!this.webLibrary && this.rootPath && !this.isExternalDoc
          ? [
              {
                id: 'book-builder',
                category: v.cmdCatBook,
                label: t.authoring.cmdEditBookStructure,
                keywords: 'toc yaml book structure metadata оглавление студия структура книга',
                icon: iconLayers(15),
                action: () => void this.openBookBuilder('toc'),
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
          disabled: !this.doc || this.mode === 'edit',
          action: () => void this.printDocument(),
        }
      );

      items.push(
        {
          id: 'toggle-sidebar',
          category: v.cmdCatView,
          label: this.sidebarOpen ? v.cmdSidebarHide : v.cmdSidebarShow,
          shortcut: 'Ctrl+B',
          keywords: 'sidebar toc панель оглавление',
          icon: iconPanelLeft(15),
          active: this.sidebarOpen,
          action: () => this.toggleSidebar(),
        },
        {
          id: 'toggle-outline',
          category: v.cmdCatView,
          label: this.outlineOpen ? v.cmdOutlineHide : v.cmdOutlineShow,
          keywords: 'outline structure структура',
          icon: iconPanelRight(15),
          active: this.outlineOpen,
          disabled: !this.doc,
          action: () => this.toggleOutline(),
        },
        {
          id: 'zen-mode',
          category: v.cmdCatView,
          label: this.zenMode ? v.exitZenMode.replace(/\s*\(Esc \/ F11\)/, '') : v.zenMode.replace(/\s*\(F11\)/, ''),
          shortcut: 'F11',
          keywords: 'zen focus fullscreen фокус',
          icon: this.zenMode ? iconMinimize(15) : iconMaximize(15),
          active: this.zenMode,
          action: () => this.toggleZenMode(),
        },
        {
          id: 'zoom-in',
          category: v.cmdCatView,
          label: v.zoomIn,
          shortcut: 'Ctrl+=',
          keywords: 'zoom scale увеличить шрифт',
          icon: iconZoomIn(15),
          disabled: this.readerScale >= ZOOM_SCALES[ZOOM_SCALES.length - 1],
          action: () => this.zoomStep(1),
        },
        {
          id: 'zoom-out',
          category: v.cmdCatView,
          label: v.zoomOut,
          shortcut: 'Ctrl+-',
          keywords: 'zoom scale уменьшить шрифт',
          icon: iconZoomOut(15),
          disabled: this.readerScale <= ZOOM_SCALES[0],
          action: () => this.zoomStep(-1),
        },
        {
          id: 'zoom-reset',
          category: v.cmdCatView,
          label: v.cmdZoomReset,
          shortcut: 'Ctrl+0',
          keywords: 'zoom reset 100 масштаб',
          icon: iconList(15),
          disabled: this.readerScale === 100,
          action: () => this.zoomTo(100),
        }
      );

      if (!this.webLibrary && this.mode !== 'view') {
        items.push(
          {
            id: 'editor-undo',
            category: v.cmdCatEditor,
            label: v.cmdUndo,
            shortcut: 'Ctrl+Z',
            keywords: 'undo отменить',
            icon: iconCornerUpLeft(15),
            action: () => this.editorCommand('undo'),
          },
          {
            id: 'editor-redo',
            category: v.cmdCatEditor,
            label: v.cmdRedo,
            shortcut: 'Ctrl+Shift+Z',
            keywords: 'redo повторить',
            icon: iconRefreshCw(15),
            action: () => this.editorCommand('redo'),
          },
          {
            id: 'editor-find',
            category: v.cmdCatEditor,
            label: v.editorToolbar.search,
            shortcut: 'Ctrl+F',
            keywords: 'find editor search поиск',
            icon: iconSearch(15),
            action: () => this.editorEl()?.getEditor()?.getAction('actions.find')?.run(),
          },
          {
            id: 'editor-line-numbers',
            category: v.cmdCatEditor,
            label: v.editorToolbar.lineNumbers,
            keywords: 'line numbers строки',
            icon: iconList(15),
            active: this.mdLineNumbers === 'on',
            action: () => this.toggleEditorOption('lineNumbers'),
          },
          {
            id: 'editor-word-wrap',
            category: v.cmdCatEditor,
            label: v.editorToolbar.wordWrap,
            keywords: 'word wrap перенос',
            icon: iconWrapText(15),
            active: this.mdWordWrap === 'on',
            action: () => this.toggleEditorOption('wordWrap'),
          }
        );
      }
    }

    if (!this.webLibrary) {
      items.push({
        id: 'create-book',
        category: v.cmdCatFile,
        label: t.authoring.cmdCreateBook,
        keywords: 'create new book wizard author создать книгу',
        icon: iconPlus(15),
        action: () => void this.openCreateBook(),
      });
    }

    items.push({
      id: 'open-book',
      category: v.cmdCatFile,
      label: t.library.open,
      shortcut: 'Ctrl+Shift+G',
      keywords: 'open book library открыть книгу',
      icon: iconFolder(15),
      action: () => void this.openBookDialog(),
    });

    items.push({
      id: 'open-file',
      category: v.cmdCatFile,
      label: v.openFile,
      shortcut: 'Ctrl+Shift+O',
      keywords: 'open markdown file открыть файл',
      icon: iconFileText(15),
      action: () => void this.pickMdFile(),
    });

    if (!this.webLibrary) {
      items.push({
        id: 'choose-books-dir',
        category: v.cmdCatFile,
        label: t.library.chooseFolder,
        keywords: 'books folder папка книг',
        icon: iconFolderOpen(15),
        action: () => void this.pickBooksDir(),
      });
    }

    if (isTauri() && this.rootPath) {
      items.push({
        id: 'reveal-book',
        category: v.cmdCatFile,
        label: v.revealBookFolder,
        keywords: 'explorer finder папка проводник',
        icon: iconFolderOpen(15),
        action: () => void revealBookDir(),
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
        action: () => this.closeBook(),
      });
    }

    items.push({
      id: 'reload-window',
      category: v.cmdCatFile,
      label: v.cmdReload,
      shortcut: isTauri() ? 'Ctrl+R' : undefined,
      keywords: 'reload refresh обновить',
      icon: iconRefreshCw(15),
      action: () => this.reloadWindow(),
    });

    if (isTauri()) {
      items.push({
        id: 'quit-app',
        category: v.cmdCatFile,
        label: v.cmdQuit,
        shortcut: 'Ctrl+Q',
        keywords: 'quit exit выход',
        icon: iconLogOut(15),
        action: () => void quitApp(),
      });
    }

    const themeEntries: { id: 'dark' | 'light' | 'high-contrast' | 'cyberpunk' | 'matrix' | 'barbie'; label: string }[] = [
      { id: 'dark', label: s.themeDark },
      { id: 'light', label: s.themeLight },
      { id: 'high-contrast', label: s.themeHighContrast },
      { id: 'cyberpunk', label: s.themeCyberpunk },
      { id: 'matrix', label: s.themeMatrix },
      { id: 'barbie', label: s.themeBarbie },
    ];

    items.push(
      {
        id: 'settings',
        category: v.cmdCatAppearance,
        label: v.settings,
        shortcut: 'Ctrl+,',
        keywords: 'settings preferences theme настройки',
        icon: iconSettings(15),
        action: () => (this.settingsOpen = true),
      },
      {
        id: 'toggle-lang',
        category: v.cmdCatAppearance,
        label: v.cmdSwitchLang,
        subtitle: this.currentLang === 'ru' ? 'RU → EN' : 'EN → RU',
        keywords: 'language english russian язык',
        icon: iconGlobe(15),
        action: () => store.setLanguage(this.currentLang === 'ru' ? 'en' : 'ru'),
      },
      ...themeEntries.map((entry) => ({
        id: `theme-${entry.id}`,
        category: v.cmdCatAppearance,
        label: `${v.cmdThemePrefix}: ${entry.label}`,
        keywords: `theme ${entry.id} ${entry.label} тема`,
        icon: iconContrast(15),
        active: store.customization.theme === entry.id,
        action: () => store.setTheme(entry.id),
      }))
    );

    if (onBook && this.toc) {
      for (const part of this.toc.parts) {
        for (const ch of part.chapters) {
          items.push({
            id: `chapter-${ch.id}`,
            category: v.cmdCatChapters,
            label: ch.label,
            subtitle: part.label,
            keywords: `${ch.file} ${part.label}`,
            icon: iconFileText(15),
            active: this.activeChapterId === ch.id,
            action: () => this.openDoc(ch),
          });
        }
      }
    }

    return items;
  }

  private async handleImageFilePick(e: Event) {
    const input = e.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';
    if (!file) return;
    const buf = await file.arrayBuffer();
    const bytes = new Uint8Array(buf);
    let binary = '';
    const chunk = 0x8000;
    for (let i = 0; i < bytes.length; i += chunk) {
      binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
    }
    await this.insertImageAsset(file.name, btoa(binary));
  }

  private async insertImageAsset(filename: string, base64: string) {
    const t = getTranslation(this.currentLang).viewer;
    const res = await saveBookImage(filename, base64);
    if (!res.ok || !res.path) {
      this.showNotice(res.message ? `${t.imageSaveFailed}: ${res.message}` : t.imageSaveFailed);
      return;
    }
    clearBookImageCache(this.rootPath);
    const alt = filename.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ').trim() || t.imageAltDefault;
    this.editorEl()?.insertText(`![${alt}](${res.path})`);
    void this.setPreview(this.editorValue);
    this.showNotice(t.imageSaved.replace('{path}', res.path));
  }

  private handleHostDragOver = (e: DragEvent) => {
    if (!e.dataTransfer?.types?.includes('Files')) return;
    e.preventDefault();
    if (!this.dragOver) this.dragOver = true;
  };

  private handleHostDragLeave = (e: DragEvent) => {
    if (e.relatedTarget === null || !this.contains(e.relatedTarget as Node)) {
      this.dragOver = false;
    }
  };

  private handleHostDrop = (e: DragEvent) => {
    this.dragOver = false;
    const files = e.dataTransfer?.files;
    if (!files || files.length === 0) return;
    e.preventDefault();
    if (isTauri()) return;
    const list = Array.from(files);
    const mdFiles = list.filter((f) => /\.(md|markdown|txt)$/i.test(f.name));
    if (mdFiles.length > 0 && !/\.zip$/i.test(list[0].name)) {
      void this.openBrowserMdFiles(mdFiles);
      return;
    }
    void this.handleBrowserDropFile(list[0]);
  };

  private async handleWebZipFile(file: File) {
    const t = getTranslation(this.currentLang);
    if (!/\.zip$/i.test(file.name)) {
      this.showNotice(t.webLibrary.localZipOnly);
      return;
    }
    this.showNotice(t.webLibrary.localZipUnpacking);
    try {
      const buf = await file.arrayBuffer();
      const res = await importLocalZipBook(file.name, new Uint8Array(buf));
      if (!res.ok || !res.root) {
        this.showNotice(
          res.message === 'MISSING_MARKER'
            ? t.webLibrary.localZipNoMarker
            : t.library.failed.replace('{error}', res.message ?? t.library.errOpenFailed)
        );
        return;
      }
      this.openBook(res.root);
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      this.showNotice(t.library.failed.replace('{error}', msg));
    }
  }

  private async handleBrowserDropFile(file: File) {
    if (/\.(md|markdown|txt)$/i.test(file.name)) {
      await this.openBrowserMdFiles([file]);
      return;
    }
    if (this.webLibrary) {
      await this.handleWebZipFile(file);
      return;
    }
    const t = getTranslation(this.currentLang).viewer;
    if (/\.zip$/i.test(file.name)) {
      const buf = await file.arrayBuffer();
      this.bookOpen = true;
      await this.updateComplete;
      await this.openDialogRef.value?.loadDroppedZip(file.name, new Uint8Array(buf));
      return;
    }
    this.showNotice(t.dropUnsupported);
  }

  private async handleDroppedPaths(paths: string[]) {
    const t = getTranslation(this.currentLang).viewer;
    for (const rawPath of paths) {
      const info = await inspectDroppedPath(rawPath);
      if (info.kind === 'book') {
        this.openBook(info.path);
        return;
      }
      if (info.kind === 'md') {
        this.openMdFile(info.path);
        return;
      }
      if (info.kind === 'zip') {
        this.bookOpen = true;
        await this.updateComplete;
        await this.openDialogRef.value?.openWithZipPath(info.path);
        return;
      }
    }
    this.showNotice(t.dropUnsupported);
  }

  private renderAnnotationModalBody(t: TranslationType) {
    const modal = this.annotationModal;
    if (!modal) return nothing;
    const isPhrase = modal.anchor.targetType === 'phrase';
    const contextText = isPhrase && modal.anchor.phrase ? `«${modal.anchor.phrase}»` : modal.anchor.blockSnippet;

    return html`
      <div class="ann-modal">
        <div class="ann-modal-context">
          <div class="ann-modal-meta">
            <span>${isPhrase ? t.viewer.annotationTargetPhrase : t.viewer.annotationTargetParagraph} · ${t.viewer.lineShort}${modal.anchor.blockLine}</span>
          </div>
          ${contextText
            ? html`<div class="ann-modal-quote ${isPhrase ? 'is-phrase' : ''}">${contextText}</div>`
            : ''}
        </div>

        <div class="ann-cat-picker" role="group" aria-label="${t.viewer.annotationCategoryLabel}">
          ${(['note', 'important', 'question'] as const).map(
            (cat) => html`
              <button
                type="button"
                class="ann-cat-btn is-cat-${cat} ${modal.category === cat ? 'is-active' : ''}"
                @click="${() => {
                  if (this.annotationModal) this.annotationModal = { ...this.annotationModal, category: cat };
                }}"
              >
                ${this.categoryIcon(cat, 13)}
                <span>${this.categoryLabel(cat, t)}</span>
              </button>
            `
          )}
        </div>

        <div class="ann-modal-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            class="ann-modal-tab ${modal.tab === 'write' ? 'is-active' : ''}"
            aria-selected="${modal.tab === 'write' ? 'true' : 'false'}"
            @click="${() => {
              if (this.annotationModal) this.annotationModal = { ...this.annotationModal, tab: 'write' };
              requestAnimationFrame(() => this.annTextareaRef.value?.focus());
            }}"
          >
            ${t.viewer.annotationTabWrite}
          </button>
          <button
            type="button"
            role="tab"
            class="ann-modal-tab ${modal.tab === 'preview' ? 'is-active' : ''}"
            aria-selected="${modal.tab === 'preview' ? 'true' : 'false'}"
            @click="${() => {
              if (this.annotationModal) this.annotationModal = { ...this.annotationModal, tab: 'preview' };
            }}"
          >
            ${t.viewer.annotationTabPreview}
          </button>
        </div>

        ${modal.tab === 'write'
          ? html`
              <div class="ann-modal-tools">
                <button
                  type="button"
                  class="ann-fmt-btn"
                  @click="${() => this.insertComposerSnippet('**', '**', t.viewer.composerBoldText)}"
                >B</button>
                <button
                  type="button"
                  class="ann-fmt-btn"
                  @click="${() => this.insertComposerSnippet('*', '*', t.viewer.composerItalicText)}"
                ><em>I</em></button>
                <button
                  type="button"
                  class="ann-fmt-btn mono"
                  @click="${() => this.insertComposerSnippet('$', '$', 'x')}"
                >$…$</button>
                <button
                  type="button"
                  class="ann-fmt-btn mono"
                  @click="${() => this.insertComposerSnippet('\n$$\n', '\n$$\n', 'f(x)')}"
                >$$…$$</button>
                <button
                  type="button"
                  class="ann-fmt-btn mono"
                  @click="${() => this.insertComposerSnippet('`', '`', t.viewer.composerCodeText)}"
                >${t.viewer.composerCodeLabel}</button>
                <button
                  type="button"
                  class="ann-fmt-btn"
                  @click="${() => this.insertComposerSnippet('\n- ', '', t.viewer.composerListText)}"
                >${t.viewer.composerListLabel}</button>
              </div>
              <textarea
                ${ref(this.annTextareaRef)}
                class="ann-composer-textarea"
                rows="6"
                .value="${modal.markdown}"
                placeholder="${t.viewer.annotationPlaceholder}"
                @input="${(e: InputEvent) => {
                  const val = (e.target as HTMLTextAreaElement).value;
                  if (this.annotationModal) this.annotationModal = { ...this.annotationModal, markdown: val };
                }}"
                @keydown="${(e: KeyboardEvent) => {
                  if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                    e.preventDefault();
                    void this.saveAnnotationModal();
                  }
                }}"
              ></textarea>
              <div class="ann-modal-hint">${t.viewer.annotationMarkdownHint}</div>
            `
          : html`
              <div class="ann-modal-preview">
                ${modal.markdown.trim()
                  ? html`<app-markdown .content="${modal.markdown}" .knownRefs="${this.knownRefKeys}"></app-markdown>`
                  : html`<div class="ann-modal-preview-empty">${t.viewer.annotationPreviewEmpty}</div>`}
              </div>
            `}
      </div>
    `;
  }
}
