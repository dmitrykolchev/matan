import { LitElement, html, nothing, type TemplateResult } from 'lit';
import { customElement, state } from 'lit/decorators.js';
import { createRef, ref } from 'lit/directives/ref.js';
import { store } from '../../state/store';
import { getTranslation } from '../../i18n';
import type { TranslationType } from '../../i18n';
import { bookTitle, headingSlug, parseContents, plainHeadingText, stableBookKey, tocSectionKey, Toc, TocChapter } from '../../domain/toc';
import { tocFromYaml } from '../../domain/toc-yaml';
import {
  countChapterAnnotations,
  createAnnotationId,
  type AnnotationAnchorRequest,
  type AnnotationCategory,
  type TextAnnotation,
} from '../../domain/annotations';
import {
  buildStudyNotesMarkdown,
  loadBookmarks,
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
  readPinnedBooksSet,
  recordBookOpened,
  scrollKey,
  togglePinnedBook,
} from '../../domain/book-storage';
import { parseMarkdownBlocks, MarkdownBlock } from '../common/markdown';
import {
  replaceSourceLineRange,
  type EditableBlockTarget,
} from '../../domain/inline-block-edit';
import {
  addLibrary,
  anyRawImageUrl,
  changeOpenFile,
  chooseBookRoot,
  chooseBooksDir,
  chooseMdFile,
  confirmWindowClose,
  createLibraryDir,
  fetchAppVersion,
  fetchAiStatus,
  fetchBooks,
  fetchConfig,
  fetchDemoAsked,
  fetchLibraries,
  fetchLibraryDir,
  fetchOpenFiles,
  fetchUpdateCheck,
  getEditorOptions,
  importLocalZipBook,
  inspectDroppedPath,
  isTauri,
  libraryRawImageUrl,
  openLibraryDir,
  openReleases,
  openViewerWindow,
  quitApp,
  readAny,
  readAnyBinary,
  readAnyBinarySlice,
  readBookBinary,
  readBookFile,
  readBookMeta,
  listBookMarkdown,
  readFile,
  readLibraryBinarySlice,
  readLibraryFile,
  readLibraryImage,
  deleteLibraryEntry,
  removeBook,
  renameLibraryEntry,
  moveLibraryEntry,
  removeLibrary,
  revealBookDir,
  revealEditorOptions,
  saveBookImage,
  saveEditorOptions,
  saveFileDialog,
  saveMdFileAs,
  saveTextFile,
  saveWithBrowserPicker,
  setBooksDir,
  setDemoAsked,
  setDirtyState,
  setUpdateCheck,
  searchLibraryFiles,
  startupFile,
  supportsBrowserSavePicker,
  updateLibrary,
  writeAny,
  writeBookFile,
  writeBrowserHandle,
  writeFile,
  writeLibraryFile,
} from '../../domain/api';
import {
  buildGitStatusMaps,
  type LibraryGitDiff,
  type LibraryGitErrorCode,
  type LibraryGitStatus,
} from '../../domain/library-git';
import type { BookEntry, BrowserFileHandleLike, OpenFile } from '../../domain/api';
import { clearBookImageCache, coverUrl, resolveImages, resolveLibraryImages } from '../../domain/book-images';
import { emptyMeta, parseBookMeta, serializeBookMeta } from '../../domain/book-meta';
import type { BookMeta } from '../../domain/book-meta';
import {
  continueReadingTile as computeContinueReadingTile,
  countBooksWithNotes as computeBooksWithNotesCount,
  filteredAndSortedTiles as computeFilteredAndSortedTiles,
  hasMeta as computeHasMeta,
  libraryCategories as computeLibraryCategories,
  libraryStatusCounts as computeLibraryStatusCounts,
  type BookTile,
  type LibrarySort,
  type LibraryStatus,
  type LibraryView,
} from '../../domain/library-tiles';
import {
  analyzeMarkdownDocument,
  buildBookCatalog,
  buildBookRefIndex,
  buildRefBacklinks,
  type BookRefBacklink,
  searchBookFiles,
  type BookCatalogEntry,
  type BookFileContent,
  type BookRefEntry,
  type BookSearchMatch,
  type DocumentStats,
} from '../../domain/book-tools';
import {
  inspectDemoArchive,
  installDemoBooks,
  loadDemoBooks,
  planDemoBookUpdates,
  tileFolderName,
  type DemoBookBundle,
  type DemoBookCandidate,
} from '../../domain/demo-books';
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
import { isWebLibraryRoot } from '../../domain/web-library-storage';
import {
  buildQuickSaveDirs,
  ensureMarkdownExtension,
  isDraftPath,
  joinSavePath,
  pickNextAfterClose,
  splitSaveTarget,
  suggestMarkdownFileName,
} from '../../domain/open-files';
import {
  buildScratchpadDraftKey,
  extractDocumentTargets,
  pickNearestTargetLine,
  type ScratchpadTarget,
} from '../../domain/scratchpad';
import { ensureMatanState } from '../../domain/matan-state';
import {
  EMPTY_AI_SERVER_STATUS,
  appendAiContextFragment,
  formatAiContextFragments,
  getAiReadiness,
  removeAiContextFragment,
  type AiContextFragment,
  type AiQuickActionId,
  type AiRewriteGoal,
  type AiServerStatus,
} from '../../domain/ai';
import type { BookImportDetail, BookOpenDetail } from './viewer-open-book-dialog';
import type { BookCreatedDetail, CreateBookStateDetail } from './viewer-create-book-dialog/viewer-create-book-dialog';
import type {
  BookBuilderStateDetail,
  BookBuilderTab,
  BookStructureSavedDetail,
} from './viewer-book-builder-dialog/viewer-book-builder-dialog';
import {
  emptyBookPlan,
  loadBookPlan,
  migrateBookPlanStorage,
  saveBookPlan,
  type BookPlan,
} from '../../domain/book-plan';
import {
  iconArrowLeft,
  iconArrowRight,
  iconArrowUp,
  iconBookmark,
  iconBookOpen,
  iconCatalog,
  iconCheckCircle,
  iconChevronsDown,
  iconChevronsUp,
  iconClock,
  iconColumns,
  iconContrast,
  iconCornerUpLeft,
  iconDownload,
  iconEdit,
  iconEye,
  iconFileText,
  iconFolder,
  iconFolderOpen,
  iconGlobe,
  iconGraduationCap,
  iconLayers,
  iconList,
  iconLogOut,
  iconMaximize,
  iconMinimize,
  iconMoreHorizontal,
  iconNotebookPen,
  iconPanelLeft,
  iconPanelRight,
  iconPlus,
  iconPrinter,
  iconRefreshCw,
  iconSave,
  iconSearch,
  iconSettings,
  iconWrapText,
  iconZoomIn,
  iconZoomOut,
} from '../common/icons';
import '../common/app-markdown/app-markdown';
import type { AppMarkdown } from '../common/app-markdown/app-markdown';
import '../common/app-code-editor/app-code-editor';
import type {
  AppCodeEditor,
  CodeEditorAskAiDetail,
  CodeEditorImagePasteDetail,
  CodeEditorRewriteTarget,
  CodeEditorSelectionDetail,
} from '../common/app-code-editor/app-code-editor';
import type { ReaderWidth } from '../../types';
import '../common/app-button/app-button';
import '../common/app-command-palette/app-command-palette';
import type { CommandPaletteItem } from '../common/app-command-palette/app-command-palette';
import { buildCommandPaletteItems as buildPaletteItems, type NavTarget } from '../../domain/command-palette';
import { editorOptionsTemplate, parseEditorOptionsText } from '../../domain/monaco-options';
import './viewer-settings-modal';
import type { ViewerSettingsModal } from './viewer-settings-modal';
import './viewer-editor-options-modal';
import './viewer-open-book-modal';
import type { ViewerOpenBookModal } from './viewer-open-book-modal';
import './viewer-create-book-modal';
import type { ViewerCreateBookModal } from './viewer-create-book-modal';
import './viewer-book-builder-modal';
import type { ViewerBookBuilderModal } from './viewer-book-builder-modal';
import './viewer-book-catalog/viewer-book-catalog';
import type {
  CatalogJumpDetail,
  CatalogOpenRefDetail,
  ViewerBookCatalog,
} from './viewer-book-catalog/viewer-book-catalog';
import './viewer-unsaved-modal';
import type { UnsavedAction } from './viewer-unsaved-modal';
import './viewer-path-modal';
import './viewer-save-modal';
import './viewer-remove-modal';
import './viewer-remove-library-modal';
import './viewer-remove-file-modal';
import './viewer-demo-modal';
import './viewer-update-modal';
import './viewer-about-modal/viewer-about-modal';
import './viewer-lightbox';
import './viewer-shell-overlays';
import './viewer-image-preview/viewer-image-preview';
import './viewer-library-dialog/viewer-library-dialog';
import type { ViewerLibraryDialog } from './viewer-library-dialog/viewer-library-dialog';
import './viewer-git-modal/viewer-git-modal';
import { resolveGitErrorText } from './viewer-git-modal/viewer-git-modal';
import './viewer-pandoc-modal/viewer-pandoc-modal';
import type { PandocQuickDir } from './viewer-pandoc-modal/viewer-pandoc-modal';
import {
  PandocController,
  type PandocModalMode,
  type PandocPendingAction,
} from './controllers/pandoc-controller';
import {
  EMPTY_PANDOC_STATUS,
  getPathBaseName,
  getPathDirName,
  joinPlatformPath,
  normalizePlatformPath,
  type PandocExportRequest,
  type PandocExportResult,
  type PandocImportRequest,
  type PandocImportResult,
  type PandocInstallProgress,
  type PandocStatus,
} from '../../domain/pandoc';
import './viewer-storybook-modal/viewer-storybook-modal';
import './viewer-latex-builder/viewer-latex-builder';
import type { LatexInsertDetail } from './viewer-latex-builder/viewer-latex-builder';
import './viewer-chemistry-builder/viewer-chemistry-builder';
import type { ChemistryInsertDetail } from './viewer-chemistry-builder/viewer-chemistry-builder';
import { stripMathDelimiters } from './viewer-latex-builder/latex-catalog';
import './viewer-csv-editor/viewer-csv-editor';
import type { CsvSaveDetail } from './viewer-csv-editor/viewer-csv-editor';
import {
  collectBookBoundTabIds,
  pinDocTab,
  replaceActiveDocTab,
  reorderDocTabs,
  upsertActiveDocTab,
} from '../../domain/open-tabs';
import {
  clearReplacedTabBuffers,
  deleteTabBuffer,
  findFirstDirtyTabId,
  getTabBuffer,
  hasAnyDirtyTabBuffer,
  isTabFileDirty,
  listDirtyTabBuffers,
  setTabBuffer,
  type TabDocBuffer,
} from '../../domain/tab-buffers';
import './viewer-tabs-bar/viewer-tabs-bar';
import type {
  OpenDocTab,
  TabCloseBatchDetail,
  TabReorderDetail,
} from './viewer-tabs-bar/viewer-tabs-bar';
import './viewer-empty-workspace/viewer-empty-workspace';
import type { EmptyWorkspaceRecentItem } from './viewer-empty-workspace/viewer-empty-workspace';
import './viewer-slides-overlay/viewer-slides-overlay';
import type { JumpIssueDetail } from './viewer-problems-panel/viewer-problems-panel';
import {
  exportBookToHtml,
  exportBookToZip,
  exportDocumentToHtml,
  exportMarkdownToLatex,
} from '../../domain/book-export';
import { isBookArchiveName } from '../../domain/book-zip';
import type { BookLintIssue } from '../../domain/book-lint';
import {
  SplitScrollSyncGuard,
  computeScrollRatio,
  computeScrollTopForRatio,
  isEditorUserInputKey,
  isInteractiveScrollTarget,
  isPreviewScrollKey,
  markdownLineForSourceLine,
  shouldUseRelativeScrollSync,
  sourceLineForMarkdownLine,
} from '../../domain/scroll-sync';
import { getAllKatexMacros, getCombinedPreamble } from '../../domain/user-snippets';
import {
  classifyFileKind,
  fileBadgeLabel,
  fileBaseName,
  fileExtension,
  formatFileSize,
  monacoLanguageForFile,
  type FileViewKind,
} from '../../domain/file-types';
import {
  decodeWithEncoding,
  DEFAULT_ENCODING_NAME,
  encodingLabelFor,
  getFileEncoding,
  setFileEncoding,
  TEXT_ENCODINGS,
} from '../../domain/file-encoding';
import {
  buildLazyLibraryRows,
  buildSearchLibraryRows,
  initialCollapsedDirs,
  isLibraryDocPath,
  libraryDocLocationLabel,
  loadActiveLibraryId,
  loadLibraryInfoOpen,
  makeLibraryDocPath,
  parseLibraryDocPath,
  saveActiveLibraryId,
  saveCollapsedDirs,
  type FileLibrary,
  type FileManagerPlatform,
  type LibraryEntryMeta,
  type LibrarySearchResult,
  type LibraryTreeNode,
} from '../../domain/libraries';
import {
  ensureFileStates,
  getFileState,
  getPreviousFileState,
  setFileState,
  setLastOpenedFile,
  type FileViewState,
} from '../../domain/file-state';
import {
  base64ToBytes,
  convertZipToMarkdown,
  findMatchingBuiltIn,
  findMatchingCustomPlugin,
  getActiveCustomPluginExtensions,
  HEX_PAGE_SIZE,
  loadConverterConfig,
  MEDIA_PREVIEW_MAX_BYTES,
  parseZipEocd,
  PE_HEADER_READ_SIZE,
  runBuiltInConverter,
  ZIP_CD_MAX_BYTES,
  ZIP_TAIL_READ_SIZE,
  type ConverterConfigState,
} from '../../domain/converters';
import { runCustomConverterPlugin } from '../../domain/plugin-runner';
import { ScrollMemoryController } from './scroll-memory-controller';
import { NavCoordinator } from './nav-coordinator';
import { ShellBindings } from './shell-bindings';
import { DocumentOpener, type BrowserLocalFile, type NavMeta, type OpenDoc } from './document-opener';
import { LibraryController, type RemoveFileRequestState } from './controllers/library-controller';
import { ConverterController, type ActiveBinaryRef } from './controllers/converter-controller';
import { LatexController } from './controllers/latex-controller';
import { PrintExportController } from './controllers/print-export-controller';
import { GitController } from './controllers/git-controller';
import { LintController } from './controllers/lint-controller';
import { AnnotationsController } from './controllers/annotations-controller';
import { BookmarksController } from './controllers/bookmarks-controller';
import { AiWorkflowController, type RewriteDiffState } from './controllers/ai-workflow-controller';
import './viewer-web-welcome/viewer-web-welcome';
import type { WelcomeBookTile } from './viewer-web-welcome/viewer-web-welcome';
import './viewer-scratchpad/viewer-scratchpad';
import type { ScratchpadSaveDetail, ViewerScratchpad } from './viewer-scratchpad/viewer-scratchpad';
import './viewer-ai-drawer/viewer-ai-drawer';
import type {
  AiSaveToNotesDetail,
  AiTextTransferDetail,
  ViewerAiDrawer,
} from './viewer-ai-drawer/viewer-ai-drawer';
import './viewer-rewrite-diff/viewer-rewrite-diff';
import type { RewriteDiffAcceptDetail } from './viewer-rewrite-diff/viewer-rewrite-diff';
import './viewer-file-diff-modal/viewer-file-diff-modal';
import type { CompareLoadResult } from './viewer-file-diff-modal/viewer-file-diff-modal';
import {
  buildCompareCandidates,
  buildDiskCompareRef,
  buildLibraryCompareRef,
  detectCompareLanguage,
  isLikelyBinaryText,
  MAX_COMPARE_BYTES,
  type CompareFileRef,
} from '../../domain/file-compare';
import './viewer-whiteboard/viewer-whiteboard';
import './viewer-diagram-modal/viewer-diagram-modal';
import type { MermaidExpandDetail } from '../common/app-mermaid/app-mermaid';
import type { SmilesExpandDetail } from '../common/app-smiles/app-smiles';
import { buildTheoremDependencyGraph } from '../../domain/theorem-graph';
import './viewer-sidebar';
import './viewer-mobile-sheet';
import './viewer-rail';
import type { BookmarkReorderDetail, OutlineItem } from './viewer-rail';
import './viewer-editor-toolbar';
import type { EditorSnippetDetail } from './viewer-editor-toolbar';
import './viewer-preview-toolbar';
import './viewer-editor-statusbar';
import type { EditorDiagClickDetail } from './viewer-editor-statusbar';
import './viewer-ref-popover';
import type { RefPopoverEntryDetail } from './viewer-ref-popover';
import './viewer-library-shelf';
import './viewer-meta-modal';
import './viewer-shortcuts-modal/viewer-shortcuts-modal';
import type { MetaFieldChangeDetail, MetaListChangeDetail } from './viewer-meta-modal';
import './viewer-search-modal';
import type { SearchJumpDetail } from './viewer-search-modal';
import './viewer-ref-modal';
import type { RefJumpDetail } from './viewer-ref-modal';
import './viewer-annotation-modal';
import type { AnnotationModalState, ViewerAnnotationModal } from './viewer-annotation-modal';
import baseStyles from '../../styles/page-host.css';
import styles from './app-viewer.css';
// the named import also registers the viewer-topbar element (module side effect)
import { ZOOM_SCALES } from './viewer-topbar';

// text-zoom step is the canonical reader value from BusinessUI app-blog; the
// preset scale set lives in viewer-topbar (the zoom menu) and is imported below
const ZOOM_STEP = 5;

const ZOOM_KEY = 'matanviewer_zoom';
// per-file-kind view params: { kind: { scale, width } } — every file kind keeps
// its own zoom and reading width; kinds without an entry fall back to the
// legacy global zoom (ZOOM_KEY) and the global width setting
const VIEW_PARAMS_KEY = 'matanviewer_viewparams_v1';
const LAYOUT_KEY = 'matanviewer_layout_v1';
const STUDY_MODE_KEY = 'matanviewer_studymode';
const LIBRARY_SORT_KEY = 'matanviewer_library_sort_v1';
const LIBRARY_VIEW_KEY = 'matanviewer_library_view_v1';
// editor view options (line numbers / word wrap) toggle from the editor toolbar
// settings menu; they persist like the reader zoom
const MDOPTS_KEY = 'matanviewer_mdopts';
const LAST_SAVE_DIR_KEY = 'matanviewer_last_save_dir_v1';
const DEMO_CHECK_AT_KEY = 'matanviewer_demo_check_at_v1';
const DEMO_APP_VERSION_KEY = 'matanviewer_demo_app_version_v1';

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

// Opening is determined by the document path, not by the tab's display kind:
// book paths are relative to the current book, while library, absolute and
// browser-local paths have their own external representation.
function isExternalDocumentPath(file: string): boolean {
  return (
    isLibraryDocPath(file) ||
    isDraftPath(file) ||
    /^(local-file|drop):/i.test(file) ||
    file.startsWith('/') ||
    /^[A-Za-z]:[\\/]/.test(file) ||
    /^\\\\/.test(file)
  );
}

// options for a batch tab close (viewer-tabs-bar context menu and the
// book-bound close that precedes a book switch or close)
interface TabCloseBatchOptions {
  // runs once every tab of the batch is closed (immediately when all clean)
  continuation?: () => void;
  // do not focus a fallback document when the active tab is part of the batch
  suppressActiveFallback?: boolean;
}

/**
 * Viewer shell: sidebar with the parsed book TOC (part labels and chapter
 * links — headings below chapter level belong to the document outline rail),
 * preview rendered by app-markdown, editing through app-code-editor (Monaco,
 * markdown) with the canonical BusinessUI markdown toolbar, zoom controls
 * identical to the BusinessUI blog reader, and the full BusinessUI theme system
 * (all six themes, accents, presets, density).
 */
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
  @state() private splitScrollSync = true;
  @state() private splitSwapped = false;
  @state() private resizingKind: 'sidebar' | 'outline' | 'split' | null = null;
  @state() private readerScale = 100;
  // reading-width override for the current file kind (null = the global setting)
  @state() private viewWidth: ReaderWidth | null = null;
  // legacy global zoom: the fallback for file kinds without stored params
  private legacyZoom = 100;
  @state() private settingsOpen = false;
  @state() private confirmOpen = false;
  @state() private activeChapterId: string | null = null;
  // editor view options, toggled from the editor toolbar settings menu
  @state() private mdLineNumbers: 'on' | 'off' = 'off';
  @state() private mdWordWrap: 'on' | 'off' = 'on';
  // advanced Monaco options (JSON config): the raw text for the options modal
  // and the sanitized options applied to every editor instance
  @state() private editorOptionsModalOpen = false;
  @state() private editorOptionsText = '';
  @state() private editorOptions: Record<string, unknown> = {};
  @state() private activeHeadingIndex = 0;
  @state() private rootFound = true;
  @state() private rootPath = '';
  // the books library: the folder the library lives in and the books in it,
  // plus the GitHub import dialog
  @state() private booksDir = '';
  @state() private books: BookEntry[] = [];
  // the metadata of the open book (book.yaml of its folder), for the topbar title
  @state() private bookMeta: BookMeta = emptyMeta();
  // book writing plan, style guide, glossary, entities and chapter summaries (book-plan.json)
  @state() private bookPlan: BookPlan = emptyBookPlan();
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
  // the folder library whose detach from the list the reader is asked to confirm
  @state() private removeLibraryId: string | null = null;
  // the library file whose deletion the reader is asked to confirm; Del uses
  // the OS Trash, while Shift+Del requests permanent removal
  @state() private removeFileRequest: RemoveFileRequestState | null = null;
  // a dirty file first goes through the standard unsaved-changes dialog; the
  // deletion request stays pending until that dialog is answered
  @state() private removeFileUnsavedRequest: RemoveFileRequestState | null = null;
  // first launch & starter books updates: the app asks once whether to import
  // the demo books of the repository (folder examples/), and later checks for
  // updates to installed starter books on startup or when requested
  @state() private demoOpen = false;
  @state() private demoMode: 'first-launch' | 'manage' = 'first-launch';
  @state() private demoChecking = false;
  @state() private demoBusy = false;
  @state() private demoDone = 0;
  @state() private demoTotal = 0;
  @state() private demoStatus = '';
  @state() private demoKind: 'info' | 'ok' | 'error' = 'info';
  @state() private demoCandidates: DemoBookCandidate[] = [];
  @state() private demoSelected: string[] = [];
  @state() private demoUpdatesCount = 0;
  private demoArchiveBundles: DemoBookBundle[] = [];
  // release updates: the version of the running app, the latest release of the
  // repository, the time of the last check (unix ms), and what that check found;
  // GitHub is asked at startup only when a day has passed since the last check
  @state() private appVersion = '0.0.0';
  @state() private latestVersion = '';
  @state() private updateCheckedAt = 0;
  @state() private updateState: 'idle' | 'latest' | 'new' | 'fail' = 'idle';
  @state() private updateChecking = false;
  @state() private updateOpen = false;
  @state() private aboutOpen = false;
  // the app is on the start screen (the library tiles) or reading a book
  @state() private screen: 'start' | 'book' = 'start';
  private bootRevealed = false;
  // the tiles of the start screen: the library books with the cover, the title and
  // the chapter count read from the book folder
  @state() private tiles: BookTile[] = [];
  @state() private libraryFilter = '';
  @state() private librarySort: LibrarySort = 'recent';
  @state() private libraryView: LibraryView = 'grid';
  // the category the library is filtered by ('' shows every book); the choice is
  // not persisted — the set of categories belongs to the current library
  @state() private libraryCategory = '';
  @state() private libraryStatus: LibraryStatus = 'all';
  @state() private libraryOnlyNotes = false;
  @state() private shortcutsOpen = false;
  @state() private fileDiffOpen = false;
  @state() private fileDiffLeft: CompareFileRef | null = null;
  @state() private fileDiffRight: CompareFileRef | null = null;
  @state() private compareAnchorRef: CompareFileRef | null = null;
  // the last book switch result, shown under the switcher for a few seconds

  // the «Открыть книгу» dialog (GitHub URL, book folder path, or Web Library catalog)
  @state() private bookOpen = false;
  @state() private webLibrary = false;
  @state() private platform: FileManagerPlatform = 'unknown';
  // authoring mode dialogs: create new book wizard & TOC/metadata studio
  @state() private createBookOpen = false;
  @state() private createBookCanSubmit = false;
  @state() private createBookBusy = false;
  @state() private bookBuilderOpen = false;
  @state() private bookBuilderTab: BookBuilderTab = 'toc';
  @state() private bookBuilderCanSave = false;
  @state() private bookBuilderBusy = false;
  // the files the reader opened with the dialog (absolute paths), kept by the shell
  @state() private openFiles: OpenFile[] = [];
  @state() private filesCollapsed = false;
  @state() private sidebarTab: 'book' | 'libraries' | 'files' | 'problems' = 'book';
  @state() private lintIssues: BookLintIssue[] = [];
  @state() private lintScanning = false;
  @state() private lintScopeLabel = '';
  @state() private openTabs: OpenDocTab[] = [];
  private lastActiveDocFile = '';
  private closingTabId: string | null = null;
  private discardStashFile: string | null = null;
  // while a book-bound tab batch closes, the active tab is not refocused into a
  // fallback document: the book switch / close that follows resets the state
  private suppressTabFallbackFocus = false;
  @state() private slidesOpen = false;
  @state() private libraries: FileLibrary[] = [];
  @state() private activeLibraryId = loadActiveLibraryId();
  @state() private libraryNodes: LibraryTreeNode[] = [];
  @state() private libraryCollapsedDirs: string[] = [];
  @state() private fileLibraryFilter = '';
  @state() private libraryLoading = false;
  @state() private libraryTotalFiles = 0;
  // lazy tree: folders whose contents are in the cache, folders loading right
  // now, folders over the per-folder cap, and the latest name search results
  @state() private libraryLoadedDirs: Set<string> = new Set();
  @state() private libraryLoadingDirs: Set<string> = new Set();
  @state() private libraryTruncatedDirs: Set<string> = new Set();
  @state() private librarySearch: LibrarySearchResult | null = null;
  @state() private libraryDialogOpen = false;
  @state() private libraryDialogEditing: FileLibrary | null = null;
  @state() private libraryDialogError = '';
  @state() private libraryCloning = false;
  @state() private gitStatus: LibraryGitStatus | null = null;
  @state() private gitLoading = false;
  @state() private gitModalOpen = false;
  @state() private gitSelectedFile = '';
  @state() private gitDiff: LibraryGitDiff | null = null;
  @state() private gitDiffLoading = false;
  @state() private gitBusyAction: '' | 'commit' | 'pull' | 'push' | 'refresh' | 'init' = '';
  @state() private gitNoticeText = '';
  @state() private gitNoticeKind: '' | 'ok' | 'error' = '';
  @state() private pandocStatus: PandocStatus = { ...EMPTY_PANDOC_STATUS };
  @state() private pandocModalMode: PandocModalMode = null;
  @state() private pandocPendingAction: PandocPendingAction = null;
  @state() private pandocInstallProgress: PandocInstallProgress | null = null;
  @state() private pandocBusy = false;
  @state() private pandocError = '';
  @state() private pandocLastImportResult: PandocImportResult | null = null;
  @state() private pandocLastExportResult: PandocExportResult | null = null;
  // the «new file» prompt of the library tree: one folder at a time
  @state() private libraryNewFileDialog: { libraryId: string; dir: string; kind: 'file' | 'folder' } | null = null;
  @state() private libraryNewFileError = '';
  // rename prompt for one library entry (file or folder), opened from the tree
  @state() private libraryRenameDialog: {
    libraryId: string;
    path: string;
    name: string;
    kind: 'file' | 'dir';
  } | null = null;
  @state() private libraryRenameError = '';
  @state() private libraryMoveError = '';
  // bumped on every failed move so the tree re-shows the dismissed status bar
  @state() private libraryMoveErrorSeq = 0;
  @state() private libraryInfoOpen = loadLibraryInfoOpen();
  @state() private librarySelectedPath: string | null = null;
  @state() private librarySelectedMeta: LibraryEntryMeta | null = null;
  @state() private librarySelectedMetaLoading = false;
  @state() private storybookOpen = false;
  @state() private latexBuilderOpen = false;
  @state() private chemistryBuilderOpen = false;
  @state() private latexBuilderInitial = '';
  @state() private latexBuilderDisplayMode = true;
  @state() private converterConfig: ConverterConfigState = loadConverterConfig();
  @state() private activeFileKind: FileViewKind = 'markdown';
  @state() private activeCodeLanguage = 'markdown';
  @state() private activeImageSrc = '';
  @state() private activeFileSize = 0;
  // image zoom state: the toolbar owns the controls, the statusbar the readout,
  // the stage only renders (shared preview shell geometry)
  @state() private imageZoom = 1;
  @state() private imageFit = true;
  @state() private imageNaturalW = 0;
  @state() private imageNaturalH = 0;
  @state() private activeConverterViewMode: 'converted' | 'raw' | 'hex' = 'converted';
  @state() private activeConverterLabel = '';
  @state() private activeConverterSummary = '';
  @state() private activeConverterWarnings: string[] = [];
  @state() private activeConverterError = '';
  @state() private activeHexOffset = 0;
  @state() private activeHexTotalSize = 0;
  @state() private activePdfUrl = '';
  private activeBinaryRef: ActiveBinaryRef | null = null;
  // the converter's source-line map for the active converted document (null
  // when it records none): split-mode sync translates editor lines onto the
  // converted blocks with it
  private activeConverterLineMap: number[] | null = null;
  // the path dialog of the browser dev mode: there is no system file picker
  @state() private pathOpen = false;
  @state() private pathValue = '';
  // the reading area was entered from the shelf with nothing open: the pane
  // shows the «open a book or file» hint instead of an empty reader
  @state() private readingAreaHint = false;
  // a book was opened explicitly for reading this session (shelf tile, folder
  // picker or a shared link); the auto-restored startup book does not set it
  @state() private bookOpenForReading = false;
  // Save As modal for browser environments when creating or renaming external files
  @state() private saveModalOpen = false;
  @state() private saveModalFileName = '';
  @state() private saveModalDirectory = '';
  @state() private saveModalBusy = false;
  private saveModalResolve: ((saved: boolean) => void) | null = null;
  private lastSaveDirectory = '';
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
  @state() private lightbox: { src: string; alt: string; cover?: boolean } | null = null;
  @state() private expandedDiagram:
    | ({ kind: 'mermaid' } & MermaidExpandDetail)
    | ({ kind: 'smiles'; preParsed: null } & SmilesExpandDetail)
    | null = null;
  @state() private studyMode = false;
  @state() private searchOpen = false;
  @state() private searchQuery = '';
  @state() private searchResults: BookSearchMatch[] = [];
  @state() private searchingBook = false;
  @state() private catalogOpen = false;
  @state() private catalogLoading = false;
  @state() private bookCatalog: BookCatalogEntry[] = [];
  @state() private refEntry: BookRefEntry | null = null;
  @state() private refBacklinks: BookRefBacklink[] = [];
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
  @state() private aiOpen = false;
  @state() private aiDock: 'side' | 'bottom' = 'side';
  @state() private aiServerStatus: AiServerStatus = { ...EMPTY_AI_SERVER_STATUS };
  @state() private aiSelectedExcerpt = '';
  @state() private aiSelectedLine: number | null = null;
  @state() private aiContextFragments: AiContextFragment[] = [];
  @state() private aiPendingAction: AiQuickActionId | '' = '';
  @state() private editorHasSelection = false;
  @state() private rewriteDiff: RewriteDiffState | null = null;
  @state() private whiteboardOpen = false;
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
  @state() private annotationModal: AnnotationModalState | null = null;
  private annModalRef = createRef<ViewerAnnotationModal>();
  private scratchpadRef = createRef<ViewerScratchpad>();
  private aiDrawerRef = createRef<ViewerAiDrawer>();
  private settingsModalRef = createRef<ViewerSettingsModal>();
  private imageInputRef = createRef<HTMLInputElement>();
  private mdFileInputRef = createRef<HTMLInputElement>();
  private openModalRef = createRef<ViewerOpenBookModal>();
  private createBookModalRef = createRef<ViewerCreateBookModal>();
  private builderModalRef = createRef<ViewerBookBuilderModal>();
  private libraryDialogRef = createRef<ViewerLibraryDialog>();
  private catalogRef = createRef<ViewerBookCatalog>();
  private browserLocalFiles = new Map<string, BrowserLocalFile>();
  private tabBuffers = new Map<string, TabDocBuffer>();
  private browserSaveHandles = new Map<string, BrowserFileHandleLike>();

  private currentLang = store.customization.language;
  private contentsFile = 'contents.md';
  private tocFile = 'toc.yaml';
  private bookFilesCache: BookFileContent[] | null = null;
  private bookFilesRoot = '';
  private bookRefIndex: Map<string, BookRefEntry[]> = new Map();
  private navHistory = new NavHistoryStack();
  private isRestoringHistory = false;
  // scroll memory: positions, the programmatic/smooth-tail and the suppress
  // window (see scroll-memory-controller.ts); the shell reads its accessors
  // and calls its methods around its own jumps
  private scrollMemory = new ScrollMemoryController({
    isDocScrolling: () => this.isDocScrolling(),
    getPreviewPane: () => this.previewPane,
    getMode: () => this.mode,
    spyHeadings: () => this.spyHeadings(),
  });
  // nav coordination: the scroll-spy history bookkeeping and the web-build
  // mirror of the stack into the browser history (see nav-coordinator.ts)
  private navCoordinator = new NavCoordinator({
    getNavHistory: () => this.navHistory,
    getRootPath: () => this.rootPath,
    getDoc: () => this.doc,
    getMode: () => this.mode,
    getHeadingEls: () => this.headingEls,
    isRestoringHistory: () => this.isRestoringHistory,
    getScrollMemory: () => this.scrollMemory,
    syncNavHistoryState: () => this.syncNavHistoryState(),
  });
  // shell wiring: window/host listeners, the store subscription, the OS events
  // and the shortcut de-dup (see shell-bindings.ts); added as a Lit controller
  private shellBindings = new ShellBindings({
    onKey: (e) => this.handleKey(e),
    onMouseNav: (e) => this.handleMouseNav(e),
    onWindowScroll: () => this.handleWindowScroll(),
    onWindowResize: () => this.handleWindowResize(),
    onPopState: (e) => this.handlePopState(e),
    onShortcut: (name) => this.handleShortcut(name),
    onDroppedPaths: (paths) => this.handleDroppedPaths(paths),
    onOpenMdFile: (path) => this.documentOpener.openMdFile(path, true),
    onCloseRequested: () => this.handleCloseRequested(),
    onStoreChange: () => {
      this.currentLang = store.customization.language;
      this.requestUpdate();
    },
    recordOpenMdListenerReady: (p) => {
      this.openMdListenerReady = p;
    },
    markWebNavReady: () => this.navCoordinator.markReady(),
    isDirty: () => this.dirty,
    saveScrollPos: () => this.saveScrollPos(),
    getDragOver: () => this.dragOver,
    setDragOver: (value) => {
      this.dragOver = value;
    },
    openBrowserMdFiles: (files) => void this.documentOpener.openBrowserMdFiles(files),
    handleBrowserDropFile: (file) => void this.handleBrowserDropFile(file),
  });
  // document opens: the open*/doOpen* chains and the pending machine behind
  // the unsaved-changes dialog (see document-opener.ts)
  private documentOpener = new DocumentOpener({
    getCurrentLang: () => this.currentLang,
    isDirty: () => this.dirty,
    canStashActiveDoc: () => this.canStashActiveDoc(),
    stashActiveDoc: () => this.stashActiveDoc(),
    openLibraryFileNow: (libraryId, relPath, name, size) => {
      void this.doOpenLibraryFile(libraryId, relPath, name, size);
    },
    getDoc: () => this.doc,
    setDoc: (doc) => {
      this.doc = doc;
    },
    getEditorValue: () => this.editorValue,
    getRootPath: () => this.rootPath,
    setRootPath: (path) => {
      this.rootPath = path;
    },
    setConfirmOpen: (open) => {
      this.confirmOpen = open;
    },
    setActiveChapterId: (id) => {
      this.activeChapterId = id;
    },
    setActiveHeadingIndex: (index) => {
      this.activeHeadingIndex = index;
    },
    setScreen: (screen) => {
      this.screen = screen;
    },
    setZenMode: (on) => {
      this.zenMode = on;
    },
    setCatalogOpen: (open) => {
      this.catalogOpen = open;
    },
    setSearchOpen: (open) => {
      this.searchOpen = open;
    },
    getMobileViewport: () => this.mobileViewport,
    getWebLibrary: () => this.webLibrary,
    getContentsFile: () => this.contentsFile,
    getOpenFiles: () => this.openFiles,
    setOpenFiles: (files) => {
      this.openFiles = files;
    },
    setDocAnnotations: (annotations) => {
      this.docAnnotations = annotations;
    },
    getBrowserLocalFiles: () => this.browserLocalFiles,
    saveScrollPos: () => this.saveScrollPos(),
    showNotice: (message) => this.showNotice(message),
    loadBook: (openFirstChapter, target) => this.loadBook(openFirstChapter, target),
    refreshBooks: () => this.refreshBooks(),
    loadDocAnnotations: () => this.loadDocAnnotations(),
    fileContentAndPreview: (content, missing, savedContentOverride) =>
      this.fileContentAndPreview(content, missing, savedContentOverride),
    scrollAfterLoad: (anchor, line, scrollTop) => this.scrollAfterLoad(anchor, line, scrollTop),
    doJumpInCurrentFile: (line, anchor, navMeta) => this.doJumpInCurrentFile(line, anchor, navMeta),
    scrollToTop: () => this.scrollToTop(),
    closeMobileOverlays: () => this.closeMobileOverlays(),
    clearHoverPreview: () => this.clearHoverPreview(),
    captureDepartureScroll: (includeResumeScroll, flushSpy) =>
      this.captureDepartureScroll(includeResumeScroll, flushSpy),
    recordNavEntry: (entry) => this.recordNavEntry(entry),
    syncOpenFilesList: (action, path, name) => this.syncOpenFilesList(action, path, name),
    lastKey: () => this.lastKey(),
    save: () => this.save(),
    ensureEditModeForNewFile: () => {
      if (this.mode === 'view') {
        this.mode = this.mobileViewport ? 'edit' : 'split';
        if (!this.webLibrary) this.saveLayout();
      }
    },
    ensureViewModeForReadOnly: () => {
      if (!this.canEditDoc && this.mode !== 'view') {
        this.mode = 'view';
      }
    },
    focusNewFileEditor: () => this.focusNewFileEditor(),
    setSidebarTab: (tab) => this.setSidebarTab(tab),
    ensureLastBookLoaded: () => this.ensureLastBookLoaded(),
    restoreHistoryIndex: (targetIndex) => this.restoreHistoryIndex(targetIndex),
    cancelPendingSpy: () => this.navCoordinator.cancelPendingSpy(),
    unmutePush: () => this.navCoordinator.unmutePush(),
    beginProgrammaticScroll: () => this.scrollMemory.beginProgrammaticScroll(),
    endProgrammaticScroll: (tailMs) => this.scrollMemory.endProgrammaticScroll(tailMs),
    onResetFileView: () => this.resetFileViewState(),
    openSpecialExternalFile: (path, zen) => this.openSpecialExternalFile(path, zen),
    completeTabClose: (id, discardDirty) => this.completeTabClose(id, discardDirty),
    getTabBuffer: (file) => getTabBuffer(this.tabBuffers, file),
    deleteTabBuffer: (file) => this.deleteDocTabBuffer(file),
    getFirstDirtyTabId: () => this.firstDirtyTabId(),
    focusTabForClose: (id) => this.focusTabForClose(id),
    hasOpenTab: (id) => this.openTabs.some((t) => t.id === id),
    isTabDirty: (id) => isTabFileDirty(this.tabBuffers, id, this.doc?.file, this.dirty),
    closeBookTabsBeforeSwitch: (proceed) => this.closeBookTabs(proceed),
    onTabCloseBatchCancel: () => {
      this.suppressTabFallbackFocus = false;
    },
    afterDocumentOpen: (file) => void this.applySavedFileEncoding(file),
  });
  private converterController = new ConverterController({
    getCurrentLang: () => this.currentLang,
    getConverterConfig: () => this.converterConfig,
    getBrowserLocalFile: (key) => this.browserLocalFiles.get(key),
    getActiveBinaryRef: () => this.activeBinaryRef,
    setActiveBinaryRef: (refObj) => { this.activeBinaryRef = refObj; },
    getActiveHexOffset: () => this.activeHexOffset,
    setActiveHexOffset: (offset) => { this.activeHexOffset = offset; },
    setActiveHexTotalSize: (size) => { this.activeHexTotalSize = size; },
    setActiveConverterViewMode: (mode) => { this.activeConverterViewMode = mode; },
    setActiveConverterLabel: (label) => { this.activeConverterLabel = label; },
    setActiveConverterSummary: (summary) => { this.activeConverterSummary = summary; },
    setActiveConverterWarnings: (warnings) => { this.activeConverterWarnings = warnings; },
    setActiveConverterError: (error) => { this.activeConverterError = error; },
    setPreviewContent: (markdown) => { this.previewContent = markdown; },
    setActivePdfUrl: (url) => { this.replaceActivePdfUrl(url); },
    setActiveConverterLineMap: (map) => { this.activeConverterLineMap = map; },
  });
  private lintController = new LintController({
    isScanning: () => this.lintScanning,
    setScanning: (scanning) => { this.lintScanning = scanning; },
    setIssues: (issues) => { this.lintIssues = issues; },
    setScopeLabel: (label) => { this.lintScopeLabel = label; },
    getRootPath: () => this.rootPath,
    getBookTitle: () => this.toc?.title || 'Книга',
    getActiveDoc: () => this.doc,
    getActiveDocContent: () => this.editorValue || this.previewContent,
    replaceActiveDocContent: (next) => {
      this.editorValue = next;
      this.setDirty(next !== this.savedContent);
      this.syncDraftMetadata(next);
      void this.setPreview(next);
      const monaco = this.editorEl()?.getEditor();
      if (monaco && typeof (monaco as { setValue?: (v: string) => void }).setValue === 'function') {
        (monaco as { setValue: (v: string) => void }).setValue(next);
      }
    },
    showNotice: (message) => this.showNotice(message),
  });
  private annotationsController = new AnnotationsController({
    getToc: () => this.toc,
    getBookKey: () => this.bookKey,
    getRootPath: () => this.rootPath,
    getActiveDoc: () => this.doc,
    getDocAnnotations: () => this.docAnnotations,
    setDocAnnotations: (next) => { this.docAnnotations = next; },
    getChapterAnnCounts: () => this.chapterAnnCounts,
    setChapterAnnCounts: (counts) => { this.chapterAnnCounts = counts; },
    getModal: () => this.annotationModal,
    setModal: (modal) => { this.annotationModal = modal; },
    waitUpdate: () => this.updateComplete,
    focusComposer: (moveToEnd) => { this.annModalRef.value?.focusComposer(moveToEnd); },
    insertComposerSnippetInView: (prefix, suffix, placeholder) => {
      const comp = this.annModalRef.value;
      if (!comp) return false;
      comp.insertSnippet(prefix, suffix, placeholder);
      return true;
    },
    expandAnnotationInView: (id) => { this.markdownEl()?.expandAnnotation(id); },
    expandAllAnnotationsInView: () => { this.markdownEl()?.expandAllAnnotations(); },
    collapseAllAnnotationsInView: () => { this.markdownEl()?.collapseAllAnnotations(); },
  });
  private bookmarksController = new BookmarksController({
    getBookKey: () => this.bookKey,
    getActiveDoc: () => this.doc,
    getActiveHeading: () => {
      const head = this.articleHeadings()?.[this.activeHeadingIndex];
      if (!head) return null;
      return { text: head.textContent || '', slug: head.getAttribute('data-slug') };
    },
    getScrollTop: () => this.scrollMemory.getScrollTop(),
    getBookmarks: () => this.bookmarks,
    setBookmarks: (next) => { this.bookmarks = next; },
    getLabels: () => {
      const v = getTranslation(this.currentLang).viewer;
      return { added: v.bookmarkAdded, removed: v.bookmarkRemoved };
    },
    showNotice: (text) => this.showNotice(text),
  });
  private aiWorkflowController = new AiWorkflowController({
    canEditDoc: () => this.canEditDoc,
    hasOpenDoc: () => Boolean(this.doc),
    isMissing: () => this.missing,
    getDocLabel: () => this.doc?.label ?? '',
    getMode: () => this.mode,
    setMode: (mode) => this.setMode(mode),
    getCurrentLang: () => this.currentLang,
    getEditorValue: () => this.editorValue,
    applyEditorContent: (next, opts) => {
      this.editorValue = next;
      this.setDirty(next !== this.savedContent);
      if (opts?.syncMeta) this.syncDraftMetadata(next);
      void this.setPreview(next);
    },
    getEditor: () => this.editorEl() ?? null,
    getSelectedExcerpt: () => this.aiSelectedExcerpt,
    getSuggestedLine: () => this.scratchpadSuggestedLine,
    getFirstScratchpadLine: () => this.scratchpadTargets[0]?.blockLine ?? null,
    persistAddedAnnotation: (created) => {
      this.annotationsController.persistDoc([...this.docAnnotations, created]);
    },
    expandAnnotation: (id) => { this.markdownEl()?.expandAnnotation(id); },
    openScratchpadAndAppend: async (text) => {
      if (this.zenMode) this.zenMode = false;
      if (this.mobileViewport) this.aiOpen = false;
      this.scratchpadOpen = true;
      await this.updateComplete;
      this.refreshScratchpadSuggestedLine();
      this.scratchpadRef.value?.appendLatexText(text);
      if (!this.mobileViewport) this.saveLayout();
    },
    refreshAiStatus: () => { void this.refreshAiStatus(); },
    setRewriteDiff: (state) => { this.rewriteDiff = state; },
    showNotice: (text) => this.showNotice(text),
    waitUpdate: () => this.updateComplete,
    nextFrame: () => new Promise((r) => { window.requestAnimationFrame(() => r()); }),
  });
  private gitController = new GitController({
    isWebLibrary: () => this.webLibrary,
    getCurrentLang: () => this.currentLang,
    getActiveLibraryId: () => this.activeLibraryId,
    getStatus: () => this.gitStatus,
    setStatus: (status) => { this.gitStatus = status; },
    setLoading: (loading) => { this.gitLoading = loading; },
    isModalOpen: () => this.gitModalOpen,
    setModalOpen: (open) => { this.gitModalOpen = open; },
    getSelectedFile: () => this.gitSelectedFile,
    setSelectedFile: (file) => { this.gitSelectedFile = file; },
    getDiff: () => this.gitDiff,
    setDiff: (diff) => { this.gitDiff = diff; },
    setDiffLoading: (loading) => { this.gitDiffLoading = loading; },
    getBusyAction: () => this.gitBusyAction,
    setBusyAction: (action) => { this.gitBusyAction = action; },
    setNotice: (text, kind) => {
      this.gitNoticeText = text;
      this.gitNoticeKind = kind;
    },
    refreshLibrary: (id) => this.libraryController.refreshLibrary(id),
  });
  private pandocController = new PandocController({
    isWebLibrary: () => this.webLibrary,
    getCurrentLang: () => this.currentLang,
    getStatus: () => this.pandocStatus,
    setStatus: (status) => { this.pandocStatus = status; },
    getModalMode: () => this.pandocModalMode,
    setModalMode: (mode) => { this.pandocModalMode = mode; },
    getPendingAction: () => this.pandocPendingAction,
    setPendingAction: (action) => { this.pandocPendingAction = action; },
    setInstallProgress: (progress) => { this.pandocInstallProgress = progress; },
    setBusy: (busy) => { this.pandocBusy = busy; },
    setError: (error) => { this.pandocError = error; },
    setLastImportResult: (result) => { this.pandocLastImportResult = result; },
    setLastExportResult: (result) => { this.pandocLastExportResult = result; },
    showNotice: (text) => this.showNotice(text),
  });
  private libraryController = new LibraryController({
    isWebLibrary: () => this.webLibrary,
    getCurrentLang: () => this.currentLang,
    getLibraries: () => this.libraries,
    setLibraries: (list) => { this.libraries = list; },
    getActiveLibraryId: () => this.activeLibraryId,
    setActiveLibraryId: (id) => { this.activeLibraryId = id; },
    getLibraryNodes: () => this.libraryNodes,
    setLibraryNodes: (nodes) => { this.libraryNodes = nodes; },
    getLibraryCollapsedDirs: () => this.libraryCollapsedDirs,
    setLibraryCollapsedDirs: (dirs) => { this.libraryCollapsedDirs = dirs; },
    getLibraryLoadedDirs: () => this.libraryLoadedDirs,
    setLibraryLoadedDirs: (dirs) => { this.libraryLoadedDirs = dirs; },
    getLibraryLoadingDirs: () => this.libraryLoadingDirs,
    setLibraryLoadingDirs: (dirs) => { this.libraryLoadingDirs = dirs; },
    getLibraryTruncatedDirs: () => this.libraryTruncatedDirs,
    setLibraryTruncatedDirs: (dirs) => { this.libraryTruncatedDirs = dirs; },
    setLibraryLoading: (loading) => { this.libraryLoading = loading; },
    getLibrarySearch: () => this.librarySearch,
    setLibrarySearch: (search) => { this.librarySearch = search; },
    setLibraryTotalFiles: (total) => { this.libraryTotalFiles = total; },
    getFileLibraryFilter: () => this.fileLibraryFilter,
    setFileLibraryFilter: (value) => { this.fileLibraryFilter = value; },
    getLibraryNewFileDialog: () => this.libraryNewFileDialog,
    setLibraryNewFileDialog: (dialog) => { this.libraryNewFileDialog = dialog; },
    setLibraryNewFileError: (error) => { this.libraryNewFileError = error; },
    getLibraryRenameDialog: () => this.libraryRenameDialog,
    setLibraryRenameDialog: (dialog) => { this.libraryRenameDialog = dialog; },
    setLibraryRenameError: (error) => { this.libraryRenameError = error; },
    setLibraryMoveError: (error) => {
      this.libraryMoveError = error;
      // a fresh failure re-shows the status bar even when the message repeats
      if (error) this.libraryMoveErrorSeq++;
    },
    setLibraryDialogError: (error) => { this.libraryDialogError = error; },
    setLibraryDialogOpen: (open) => { this.libraryDialogOpen = open; },
    setLibraryDialogEditing: (editing) => { this.libraryDialogEditing = editing; },
    setLibraryDialogPath: (path) => { this.libraryDialogRef.value?.setPath(path); },
    setSidebarTab: (tab) => { this.sidebarTab = tab; },
    getRemoveLibraryId: () => this.removeLibraryId,
    setRemoveLibraryId: (id) => { this.removeLibraryId = id; },
    getRemoveFileRequest: () => this.removeFileRequest,
    setRemoveFileRequest: (req) => { this.removeFileRequest = req; },
    getDoc: () => this.doc,
    setDoc: (doc) => { this.doc = doc; },
    setActiveChapterId: (id) => { this.activeChapterId = id; },
    getActiveFileKind: () => this.activeFileKind,
    setActiveImageSrc: (src) => { this.activeImageSrc = src; },
    getActiveBinaryRef: () => this.activeBinaryRef,
    getActiveConverterViewMode: () => (this.activeConverterViewMode === 'hex' ? 'hex' : 'converted'),
    getActiveHexOffset: () => this.activeHexOffset,
    renderBinaryView: (refObj, mode, offset) => this.renderBinaryView(refObj, mode, offset),
    requestUpdate: () => this.requestUpdate(),
    onEntryRelocated: (libraryId, fromRel, toRel, baseName) => {
      const anchor = this.compareAnchorRef;
      if (!anchor || anchor.libraryId !== libraryId || !anchor.relPath) return;
      const nextRel =
        anchor.relPath === fromRel
          ? toRel
          : anchor.relPath.startsWith(fromRel + '/')
            ? toRel + anchor.relPath.slice(fromRel.length)
            : anchor.relPath;
      if (nextRel !== anchor.relPath) {
        const nextLabel = nextRel === toRel ? baseName : anchor.label;
        this.compareAnchorRef = buildLibraryCompareRef(libraryId, nextRel, nextLabel, this.tabBuffers);
      }
    },
    onEntryDeleted: (libraryId, relPath) => this.handleLibraryEntryDeleted(libraryId, relPath),
    onFileCreated: (libraryId, relPath, name, size) => {
      void this.openLibraryFile(libraryId, relPath, name, size);
    },
    getLibraryInfoOpen: () => this.libraryInfoOpen,
    setLibraryInfoOpen: (open) => { this.libraryInfoOpen = open; },
    getLibrarySelectedPath: () => this.librarySelectedPath,
    setLibrarySelectedPath: (path) => { this.librarySelectedPath = path; },
    getLibrarySelectedMeta: () => this.librarySelectedMeta,
    setLibrarySelectedMeta: (meta) => { this.librarySelectedMeta = meta; },
    setLibrarySelectedMetaLoading: (loading) => { this.librarySelectedMetaLoading = loading; },
    onGitStatusNeeded: (libraryId) => { this.scheduleGitStatusRefresh(libraryId); },
  });
  private latexController = new LatexController({
    getEditor: () => this.editorEl()?.getEditor(),
    getSourceText: () => this.editorValue,
    replaceSourceText: (next) => {
      this.editorValue = next;
      this.setDirty(next !== this.savedContent);
      void this.setPreview(next);
      const monaco = this.editorEl()?.getEditor();
      if (monaco && typeof (monaco as { setValue?: (v: string) => void }).setValue === 'function') {
        (monaco as { setValue: (v: string) => void }).setValue(next);
      }
    },
    setBuilderState: ({ open, initialLatex, displayMode }) => {
      this.latexBuilderInitial = initialLatex;
      this.latexBuilderDisplayMode = displayMode;
      this.latexBuilderOpen = open;
    },
  });
  private printExportController = new PrintExportController({
    getCurrentLang: () => this.currentLang,
    getScreen: () => this.screen,
    getMode: () => this.mode,
    getDoc: () => this.doc,
    getBookKey: () => this.bookKey,
    getContentsFile: () => this.contentsFile,
    getToc: () => this.toc,
    getBookMetaTitle: () => this.bookMeta.title,
    getBookmarks: () => this.bookmarks,
    getActiveFileKind: () => this.activeFileKind,
    getEditorValue: () => this.editorValue,
    getPreviewContent: () => this.previewContent,
    getMarkdownEl: () => this.markdownEl(),
    showNotice: (text) => this.showNotice(text),
  });
  private bookPreloadPromise: Promise<void> | null = null;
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
  private previewScrollRaf: number | null = null;
  private readProgressEl: HTMLElement | null = null;
  private lastReadProgress = -1;
  private scrollSyncGuard = new SplitScrollSyncGuard();
  private resizeCleanup: (() => void) | null = null;
  private mobileMediaQuery: MediaQueryList | null = null;
  // the preview pane is the outline scroll-spy scroller
  private previewPane: HTMLElement | null = null;
  private editorHostEl: HTMLElement | null = null;
  private cachedOutlineSource = '';
  private cachedOutline: OutlineItem[] = [];
  private cachedStatsRaw = '';
  private cachedStatsStripped = '';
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
    const topbar = this.shadowRoot?.querySelector('viewer-topbar') as HTMLElement | null;
    const h = topbar ? Math.round(topbar.getBoundingClientRect().height) : 52;
    return h > 0 ? h : 52;
  }

  private syncDocScrollClasses() {
    const useDoc = this.useDocScrollRoot();
    document.documentElement.classList.toggle('is-doc-scroll', useDoc);
    this.classList.toggle('is-doc-scroll', useDoc);
    this.classList.toggle('is-zen', this.zenMode && this.screen === 'book');
    this.classList.toggle('is-mobile-zen', this.mobileViewport && this.zenMode && this.screen === 'book');
    // the topbar component carries its own scroll-mode classes: its sticky and
    // hidden rules are host-scoped inside the component shadow root
    const topbarEl = this.shadowRoot?.querySelector('viewer-topbar');
    topbarEl?.classList.toggle('is-doc-scroll', useDoc);
    topbarEl?.classList.toggle('is-mobile-zen', this.mobileViewport && this.zenMode && this.screen === 'book');
    const hasMobileDrawer =
      this.mobileViewport &&
      (this.mobileMenuOpen ||
        this.aiOpen ||
        (this.screen === 'book' &&
          !this.zenMode &&
          (this.sidebarOpen || this.outlineOpen || this.catalogOpen || this.scratchpadOpen)));
    document.documentElement.classList.toggle('has-mobile-drawer', hasMobileDrawer);

    const stickyTop = this.isDocScrolling() && !this.zenMode ? `${this.getStickyTopOffset()}px` : '0px';
    this.style.setProperty('--reader-sticky-top', stickyTop);
    document.documentElement.style.setProperty('--reader-sticky-top', stickyTop);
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
    const prevTop = this.screen === 'book' && this.mode === 'view' ? this.scrollMemory.getScrollTop() : 0;
    this.mobileViewport = nextMobile;
    if (nextMobile) {
      this.sidebarOpen = false;
      this.outlineOpen = false;
      this.catalogOpen = false;
      this.scratchpadOpen = false;
      this.aiOpen = false;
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
          aiDock?: string;
        };
        this.sidebarOpen = typeof layout.sidebarOpen === 'boolean' ? layout.sidebarOpen : true;
        this.outlineOpen = typeof layout.outlineOpen === 'boolean' ? layout.outlineOpen : true;
        this.scratchpadOpen = typeof layout.scratchpadOpen === 'boolean' ? layout.scratchpadOpen : false;
        if (layout.scratchpadDock === 'side' || layout.scratchpadDock === 'bottom') {
          this.scratchpadDock = layout.scratchpadDock;
        }
        if (layout.aiDock === 'side' || layout.aiDock === 'bottom') {
          this.aiDock = layout.aiDock;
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
        requestAnimationFrame(() => this.scrollMemory.setScrollTop(prevTop));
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
    this.aiOpen = false;
    this.mobileMenuOpen = false;
  }

  private toggleMobileMenu() {
    const next = !this.mobileMenuOpen;
    if (next && this.mobileViewport) {
      this.sidebarOpen = false;
      this.outlineOpen = false;
      this.catalogOpen = false;
      this.scratchpadOpen = false;
      this.aiOpen = false;
    }
    this.mobileMenuOpen = next;
  }

  private hasAnyDirtyTab(): boolean {
    return hasAnyDirtyTabBuffer(this.tabBuffers, this.dirty);
  }

  private firstDirtyTabId(): string | null {
    return findFirstDirtyTabId(this.openTabs, this.tabBuffers, this.doc?.file, this.dirty);
  }

  private syncTabDirtyIndicators() {
    let changed = false;
    const nextTabs = this.openTabs.map((tab) => {
      const tabDirty = isTabFileDirty(this.tabBuffers, tab.id, this.doc?.file, this.dirty);
      const nextPreview = tabDirty ? false : tab.preview;
      if (Boolean(tab.dirty) === tabDirty && tab.preview === nextPreview) return tab;
      changed = true;
      return { ...tab, dirty: tabDirty, preview: nextPreview };
    });
    if (changed) {
      this.openTabs = nextTabs;
    }
  }

  private deleteDocTabBuffer(file: string) {
    deleteTabBuffer(this.tabBuffers, file);
    if (isDraftPath(file)) {
      this.browserLocalFiles.delete(file);
    } else {
      const local = this.browserLocalFiles.get(file);
      if (local) {
        const base = local.savedContent ?? local.content;
        this.browserLocalFiles.set(file, { ...local, content: base, savedContent: base, dirty: false });
      }
    }
    if (this.doc?.file === file) {
      this.discardStashFile = file;
      this.editorValue = this.savedContent;
      if (this.dirty) {
        this.dirty = false;
      }
    }
    this.syncTabDirtyIndicators();
    setDirtyState(this.hasAnyDirtyTab());
  }

  private setDirty(dirty: boolean) {
    if (dirty && this.doc?.file && this.discardStashFile === this.doc.file) {
      this.discardStashFile = null;
    }
    if (dirty && this.justSaved) {
      this.justSaved = false;
      if (this.justSavedTimer !== null) {
        window.clearTimeout(this.justSavedTimer);
        this.justSavedTimer = null;
      }
    }
    if (this.doc && this.canEditDoc) {
      setTabBuffer(this.tabBuffers, {
        file: this.doc.file,
        label: this.doc.label,
        content: this.editorValue,
        savedContent: this.savedContent,
        dirty,
        external: this.doc.external,
        draft: this.doc.draft,
        localOnly: this.doc.localOnly,
      });
    }
    const prevDirty = this.dirty;
    this.dirty = dirty;
    if (prevDirty !== dirty) {
      this.syncTabDirtyIndicators();
    }
    setDirtyState(this.hasAnyDirtyTab());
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
    if (changed.has('activeFileKind')) {
      this.applyViewParamsForKind();
    }
    if (changed.has('doc') || changed.has('screen')) {
      if (this.doc) this.readingAreaHint = false;
      this.clearHoverPreview();
      this.scratchpadSuggestedLine = null;
      this.aiSelectedExcerpt = '';
      this.aiSelectedLine = null;
      this.aiContextFragments = [];
      this.aiPendingAction = '';
      this.editorHasSelection = false;
    }
    if (changed.has('mode') && this.mode === 'view') {
      this.editorHasSelection = false;
    }
    // syncActiveDocTab assigns the reactive openTabs array; run it in willUpdate
    // so the change joins the current update instead of scheduling a second one
    // after it completed (Lit change-in-update warning)
    if (changed.has('doc') || changed.has('dirty')) {
      this.syncActiveDocTab();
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
    if (changed.has('doc') || changed.has('screen') || changed.has('mode')) {
      this.scrollSyncGuard.reset();
    }
    const root = this.shadowRoot as ShadowRoot | null;
    const pane = (root?.querySelector('.preview-pane') as HTMLElement | null) ?? null;
    const paneChanged = pane !== this.previewPane;
    if (paneChanged) {
      this.scrollMemory.clearSmoothScrollTail();
      if (this.previewPane) {
        this.detachPreviewScrollListeners(this.previewPane);
      }
    }
    this.previewPane = pane;
    if (paneChanged && pane) {
      this.attachPreviewScrollListeners(pane);
    }
    const editorHost = (root?.querySelector('app-code-editor') as HTMLElement | null) ?? null;
    if (editorHost !== this.editorHostEl) {
      if (this.editorHostEl) {
        this.detachEditorScrollListeners(this.editorHostEl);
      }
      this.editorHostEl = editorHost;
      if (editorHost) {
        this.attachEditorScrollListeners(editorHost);
      }
    }
    if (paneChanged || changed.has('previewContent') || changed.has('mobileViewport') || changed.has('zenMode')) {
      void this.watchHeadings();
      // updateReadingProgress may flip the reactive showBackToTop state; a
      // microtask keeps the assignment out of the completed-update window
      // (Lit change-in-update warning)
      queueMicrotask(() => this.updateReadingProgress());
    }
    if (changed.has('activeHeadingIndex') || paneChanged) {
      const activeOutline = root?.querySelector('.outline-item.is-active') as HTMLElement | null;
      activeOutline?.scrollIntoView({ block: 'nearest' });
    }
  }

  constructor() {
    super();
    // Lit 3 does not assign the host to a controller; the drag listeners bind
    // to the host element, and the controller fires on connect/disconnect
    this.shellBindings.host = this;
    this.addController(this.shellBindings);
  }

  connectedCallback() {
    super.connectedCallback();
    const storedZoom = Number(localStorage.getItem(ZOOM_KEY));
    this.legacyZoom = ZOOM_SCALES.includes(storedZoom) ? storedZoom : 100;
    this.readerScale = this.legacyZoom;
    this.studyMode = localStorage.getItem(STUDY_MODE_KEY) === '1';
    const storedSort = localStorage.getItem(LIBRARY_SORT_KEY);
    if (storedSort === 'recent' || storedSort === 'title' || storedSort === 'progress') {
      this.librarySort = storedSort;
    }
    const storedView = localStorage.getItem(LIBRARY_VIEW_KEY);
    if (storedView === 'grid' || storedView === 'list') {
      this.libraryView = storedView;
    }
    try {
      this.lastSaveDirectory = localStorage.getItem(LAST_SAVE_DIR_KEY) ?? '';
    } catch {
      this.lastSaveDirectory = '';
    }
    try {
      const layout = JSON.parse(localStorage.getItem(LAYOUT_KEY) ?? '{}') as {
        sidebarOpen?: boolean;
        outlineOpen?: boolean;
        filesCollapsed?: boolean;
        sidebarWidth?: number;
        outlineWidth?: number;
        splitRatio?: number;
        splitScrollSync?: boolean;
        splitSwapped?: boolean;
        mode?: string;
        scratchpadOpen?: boolean;
        scratchpadDock?: string;
        aiDock?: string;
      };
      if (typeof layout.sidebarOpen === 'boolean') this.sidebarOpen = layout.sidebarOpen;
      if (typeof layout.outlineOpen === 'boolean') this.outlineOpen = layout.outlineOpen;
      if (typeof layout.filesCollapsed === 'boolean') this.filesCollapsed = layout.filesCollapsed;
      if (typeof layout.splitScrollSync === 'boolean') this.splitScrollSync = layout.splitScrollSync;
      if (typeof layout.splitSwapped === 'boolean') this.splitSwapped = layout.splitSwapped;
      if (typeof layout.scratchpadOpen === 'boolean') this.scratchpadOpen = layout.scratchpadOpen;
      if (layout.scratchpadDock === 'side' || layout.scratchpadDock === 'bottom') {
        this.scratchpadDock = layout.scratchpadDock;
      }
      if (layout.aiDock === 'side' || layout.aiDock === 'bottom') {
        this.aiDock = layout.aiDock;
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
      this.aiOpen = false;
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
    // the advanced Monaco options come from the JSON config (a file next to
    // settings.json on Tauri, localStorage in the browser); a missing config is
    // seeded with the commented template
    if (!this.bootRevealed) {
      this.classList.add('is-booting');
    }
    void this.loadEditorOptions();
    this.syncDocScrollClasses();
    void this.init();
    // prewarm the Pandoc status probe in the background: the first settings
    // open would otherwise launch the ~150 MB binary (a slow cold start) just
    // to learn the status; the probe result is cached per binary state, so by
    // the time settings open the status is already known. In web-library mode
    // the fetch short-circuits to the disabled status without any subprocess.
    void this.pandocController.refreshStatus();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.mobileMediaQuery?.removeEventListener('change', this.handleMobileMediaChange);
    this.mobileMediaQuery = null;
    document.documentElement.classList.remove('is-doc-scroll', 'has-mobile-drawer');
    document.documentElement.style.removeProperty('--reader-sticky-top');
    if (this.previewPane) {
      this.detachPreviewScrollListeners(this.previewPane);
      this.previewPane = null;
    }
    if (this.editorHostEl) {
      this.detachEditorScrollListeners(this.editorHostEl);
      this.editorHostEl = null;
    }
    if (this.previewTimer !== null) window.clearTimeout(this.previewTimer);
    if (this.justSavedTimer !== null) window.clearTimeout(this.justSavedTimer);
    if (this.scrollSaveTimer !== null) window.clearTimeout(this.scrollSaveTimer);
    if (this.hoverShowTimer !== null) window.clearTimeout(this.hoverShowTimer);
    if (this.hoverHideTimer !== null) window.clearTimeout(this.hoverHideTimer);
    if (this.scratchpadTrackRaf !== null) cancelAnimationFrame(this.scratchpadTrackRaf);
    if (this.previewScrollRaf !== null) cancelAnimationFrame(this.previewScrollRaf);
    this.navCoordinator.cancelPendingSpy();
    this.gitController.dispose();
    this.pandocController.dispose();
    this.scrollMemory.clearSmoothScrollTail();
    this.scrollSyncGuard.reset();
    this.libraryController.dispose();
    this.resizeCleanup?.();
    this.resizeCleanup = null;
    this.headingObserver?.disconnect();
    this.headingObserver = null;
    this.replaceActivePdfUrl('');
    if (this.saveModalResolve) this.resolveSaveModal(false);
  }

  private replaceActivePdfUrl(nextUrl: string) {
    if (this.activePdfUrl && this.activePdfUrl !== nextUrl && this.activePdfUrl.startsWith('blob:')) {
      try {
        URL.revokeObjectURL(this.activePdfUrl);
      } catch {
        // ignore revoke failures
      }
    }
    this.activePdfUrl = nextUrl;
  }

  private async handleCsvSave(detail: CsvSaveDetail) {
    this.editorValue = detail.content;
    this.setDirty(detail.content !== this.savedContent);
    const monaco = this.editorEl()?.getEditor();
    if (monaco && typeof monaco.setValue === 'function') {
      monaco.setValue(detail.content);
    }
    if (this.canEditDoc) {
      await this.save();
    }
    if (this.doc) {
      void this.runTextConverter(this.doc.label, detail.content, detail.content.length);
    }
  }

  // native menu items: save, contents, zoom, settings, folder picker, textbook tools
  private handleShortcut = (name: string) => {
    if (name === 'save') {
      if (this.canEditDoc) void this.save();
    } else if (name === 'save-as') {
      if (this.canEditDoc) void this.saveAs();
    } else if (name === 'new-file') {
      this.documentOpener.createNewFile();
    } else if (name === 'zoom-in') this.zoomStep(1);
    else if (name === 'zoom-out') this.zoomStep(-1);
    else if (name === 'zoom-reset') this.zoomTo(100);
    else if (name === 'contents') this.documentOpener.openContents();
    else if (name === 'open-file') void this.pickMdFile(); else if (name === 'close-book') this.closeBook();
    else if (name === 'settings') this.settingsOpen = true;
    // the folder picker of the book is inside the «Открыть книгу» dialog, so the
    // menu has one entry for opening a book from a repository or from a folder
    else if (name === 'open-book') void this.openBookDialog();
    else if (name === 'choose-books-dir') {
      if (!this.webLibrary) void this.pickBooksDir();
    } else if (name === 'undo') {
      if (this.canEditDoc) this.editorCommand('undo');
    } else if (name === 'redo') {
      if (this.canEditDoc) this.editorCommand('redo');
    } else if (name === 'book-search') {
      if (this.screen === 'book' && !this.shellBindings.dedupeShortcut('book-search')) void this.openBookSearch();
    } else if (name === 'toggle-bookmark') {
      if (this.screen === 'book' && !this.shellBindings.dedupeShortcut('toggle-bookmark')) this.toggleBookmark();
    } else if (name === 'export-notes') {
      if (this.screen === 'book') void this.exportStudyNotes();
    } else if (name === 'zen') {
      if (this.screen === 'book' && !this.shellBindings.dedupeShortcut('zen')) this.toggleZenMode();
    } else if (name === 'toggle-sidebar') {
      if (this.screen === 'book' && !this.shellBindings.dedupeShortcut('toggle-sidebar')) this.toggleSidebar();
    } else if (name === 'study-mode') {
      if (this.screen === 'book' && !this.isLibraryDoc) this.toggleStudyMode();
    } else if (name === 'toggle-completed') {
      if (this.screen === 'book' && this.doc && !this.doc.external && this.doc.id !== 'contents') {
        this.toggleChapterCompleted(this.doc.file);
      }
    } else if (name === 'prev-chapter' || name === 'next-chapter') {
      if (this.screen === 'book' && !this.shellBindings.dedupeShortcut(name)) {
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

  // Tauri close guard prompts when any open tab has unsaved edits
  private handleCloseRequested() {
    const dirtyId = this.firstDirtyTabId();
    if (dirtyId) {
      void (async () => {
        if (this.doc?.file !== dirtyId) {
          await this.focusTabForClose(dirtyId);
        }
        this.documentOpener.setPending({ chapter: null, quit: true });
        this.confirmOpen = true;
      })();
    } else {
      this.saveScrollPos();
      void confirmWindowClose();
    }
  }

  private get isExternalDoc(): boolean {
    return Boolean(this.doc?.external);
  }

  // Human-readable source for the topbar: library documents show the library
  // name and their relative path, not the internal virtual lib: token.
  private docLocationLabel(): string {
    return libraryDocLocationLabel(this.doc?.file ?? '', this.libraries);
  }

  private get canEditDoc(): boolean {
    if (!this.doc) return false;
    if (
      this.activeFileKind === 'image' ||
      this.activeFileKind === 'binary' ||
      this.activeFileKind === 'convertible-binary'
    ) {
      return false;
    }
    return !this.webLibrary || Boolean(this.doc.draft || this.doc.localOnly);
  }

  private get customPluginExtSet(): Set<string> {
    return getActiveCustomPluginExtensions(this.converterConfig);
  }

  private get customPluginExtList(): string[] {
    return [...this.customPluginExtSet];
  }

  // a convertible-text file whose converters are all unavailable (disabled
  // built-ins, no matching plugin) has nothing to preview: the converted view
  // would just duplicate the source, so it opens as a plain code file
  private effectiveFileKind(name: string, kind: FileViewKind): FileViewKind {
    if (kind !== 'convertible-text') return kind;
    if (findMatchingCustomPlugin(name, this.converterConfig)) return kind;
    if (findMatchingBuiltIn(name, this.converterConfig, false)) return kind;
    return 'code';
  }

  // the mode switcher is only meaningful when the document has more than one
  // view: markdown and converted text have preview/split/edit, plain code has
  // only the editor
  private get hasModeChoice(): boolean {
    return this.activeFileKind === 'markdown' || this.activeFileKind === 'convertible-text';
  }

  private get hasActiveBook(): boolean {
    return Boolean(this.toc && this.rootPath);
  }

  // the book section of the reading area: shown only while a book is open for
  // reading — opened explicitly from the shelf (bookOpenForReading) or with a
  // book document on screen; a book restored at startup without an explicit
  // open stays out of the section until the reader opens one
  private get bookSectionOpen(): boolean {
    if (!this.hasActiveBook) return false;
    return this.bookOpenForReading || Boolean(this.doc && !this.doc.external);
  }

  private toggleFilesCollapsed() {
    this.filesCollapsed = !this.filesCollapsed;
    this.saveLayout();
  }

  private setSidebarTab(tab: 'book' | 'libraries' | 'files' | 'problems') {
    if (this.sidebarTab !== tab) {
      this.sidebarTab = tab;
    }
    if (tab === 'book' && this.rootPath && !this.toc) {
      void this.ensureLastBookLoaded();
    } else if (tab === 'libraries' && !this.webLibrary) {
      void this.refreshLibraries(this.activeLibraryId || undefined);
    } else if (tab === 'problems') {
      void this.runBookLint();
    }
  }

  private syncActiveDocTab() {
    const doc = this.doc;
    if (!doc) return;
    if (this.closingTabId && doc.file === this.closingTabId) return;
    this.closingTabId = null;
    if (this.discardStashFile && doc.file !== this.discardStashFile) {
      this.discardStashFile = null;
    }
    const prevActiveId = this.lastActiveDocFile;
    this.openTabs = upsertActiveDocTab(
      this.openTabs,
      {
        id: doc.file,
        label: doc.label || fileBaseName(doc.file),
        path: doc.file,
        kind: doc.external ? 'file' : 'chapter',
        dirty: this.dirty,
        draft: Boolean(doc.draft),
      },
      prevActiveId,
      { openChapterInNewTab: Boolean(store.customization.openChapterInNewTab) },
    );
    this.lastActiveDocFile = doc.file;
  }

  private pinTab(id: string) {
    if (!id) return;
    const next = pinDocTab(this.openTabs, id);
    if (next !== this.openTabs) {
      this.openTabs = next;
    }
  }

  private pinActiveTab() {
    if (this.doc?.file) {
      this.pinTab(this.doc.file);
    }
  }

  private isExternalLocation(file: string): boolean {
    return (
      isExternalDocumentPath(file) ||
      this.openFiles.some((entry) => entry.path === file) ||
      this.browserLocalFiles.has(file)
    );
  }

  private handleTabSelect(id: string) {
    if (this.doc?.file === id) return;
    this.markdownEl()?.closeInlineEditor();
    const tab = this.openTabs.find((t) => t.id === id);
    if (!tab) return;
    const parsed = parseLibraryDocPath(tab.path);
    if (parsed) {
      void this.openLibraryFile(parsed.libraryId, parsed.relPath, tab.label, 0);
      return;
    }
    if (this.isExternalLocation(tab.path)) {
      void this.documentOpener.openMdFile(tab.path);
      return;
    }
    if (tab.path === this.contentsFile) {
      this.documentOpener.openContents();
      return;
    }
    const ch = this.findChapterByFile(tab.path);
    if (ch) {
      this.handleSidebarOpenChapter(ch);
    } else {
      this.documentOpener.openBookFile(tab.path);
    }
  }

  private async focusTabForClose(id: string): Promise<void> {
    if (this.doc?.file === id) return;
    const tab = this.openTabs.find((t) => t.id === id);
    if (!tab) return;
    if (this.isExternalLocation(tab.path)) {
      const parsed = parseLibraryDocPath(tab.path);
      if (parsed) {
        await this.openLibraryFile(parsed.libraryId, parsed.relPath, tab.label, 0);
      } else {
        await this.documentOpener.doOpenMd(tab.path);
      }
      return;
    }
    if (tab.path === this.contentsFile) {
      await this.documentOpener.doOpenContents();
      return;
    }
    const ch = this.findChapterByFile(tab.path);
    if (ch) {
      await this.documentOpener.doOpen(ch);
    } else {
      await this.documentOpener.doOpenBookFile(tab.path);
    }
  }

  private handleTabReorder(detail: TabReorderDetail) {
    const next = reorderDocTabs(this.openTabs, detail.fromId, detail.toId, detail.position);
    if (next !== this.openTabs) {
      this.openTabs = next;
    }
  }

  /** Closes every tab bound to the currently open book (chapters, contents and
   *  book files — paths relative to the book root) before the book switch or
   *  close. Dirty tabs go through the unsaved-changes dialog while the book is
   *  still active, so their edits save into the right folder; the buffers are
   *  dropped afterwards because their paths are book-relative and the next book
   *  may reuse them. `proceed` runs once all book tabs are closed, or right away
   *  when there are none; the boolean variant reports whether it queued. */
  private closeBookTabs(proceed: () => void): boolean {
    const ids = collectBookBoundTabIds(this.openTabs, (p) => this.isExternalLocation(p));
    if (ids.length === 0) return false;
    this.handleTabCloseBatch(ids, {
      suppressActiveFallback: true,
      continuation: () => {
        for (const id of ids) this.deleteDocTabBuffer(id);
        proceed();
      },
    });
    return true;
  }

  private handleTabCloseBatch(ids: string[], opts: TabCloseBatchOptions = {}) {
    const { continuation, suppressActiveFallback = false } = opts;
    const finish = () => {
      if (suppressActiveFallback) this.suppressTabFallbackFocus = false;
      continuation?.();
    };
    const targetSet = new Set(ids);
    const orderedIds = this.openTabs.filter((t) => targetSet.has(t.id)).map((t) => t.id);
    if (orderedIds.length === 0) {
      finish();
      return;
    }

    const dirtyIds: string[] = [];
    const cleanIds: string[] = [];
    for (const id of orderedIds) {
      if (isTabFileDirty(this.tabBuffers, id, this.doc?.file, this.dirty)) {
        dirtyIds.push(id);
      } else {
        cleanIds.push(id);
      }
    }

    if (dirtyIds.length === 0) {
      const cleanSet = new Set(cleanIds);
      const activeFile = this.doc?.file ?? '';
      const activeClosed = Boolean(activeFile && cleanSet.has(activeFile));
      const nextTabs = this.openTabs.filter((t) => !cleanSet.has(t.id));
      const firstClosedIdx = this.openTabs.findIndex((t) => cleanSet.has(t.id));
      this.openTabs = nextTabs;
      if (activeClosed) {
        const fallback = nextTabs[Math.min(Math.max(0, firstClosedIdx), nextTabs.length - 1)];
        if (fallback && !suppressActiveFallback) {
          this.closingTabId = activeFile;
          this.handleTabSelect(fallback.id);
        } else {
          this.clearActiveDocumentState();
        }
      }
      finish();
      return;
    }

    if (cleanIds.length > 0) {
      const cleanSet = new Set(cleanIds);
      const activeFile = this.doc?.file ?? '';
      if (activeFile && cleanSet.has(activeFile)) {
        this.closingTabId = activeFile;
      }
      this.openTabs = this.openTabs.filter((t) => !cleanSet.has(t.id));
    }

    this.suppressTabFallbackFocus = suppressActiveFallback;
    const [firstDirty, ...restDirty] = dirtyIds;
    void (async () => {
      if (this.doc?.file !== firstDirty) {
        await this.focusTabForClose(firstDirty);
      }
      this.documentOpener.setPending({
        chapter: null,
        closeTabId: firstDirty,
        closeTabQueue: restDirty,
        closeTabContinuation: finish,
      });
      this.confirmOpen = true;
    })();
  }

  private handleTabClose(id: string) {
    const idx = this.openTabs.findIndex((t) => t.id === id);
    if (idx < 0) return;
    if (isTabFileDirty(this.tabBuffers, id, this.doc?.file, this.dirty)) {
      void (async () => {
        if (this.doc?.file !== id) {
          await this.focusTabForClose(id);
        }
        this.documentOpener.setPending({ chapter: null, closeTabId: id });
        this.confirmOpen = true;
      })();
      return;
    }
    this.completeTabClose(id, false);
  }

  private completeTabClose(id: string, discardDirty = false) {
    const idx = this.openTabs.findIndex((t) => t.id === id);
    if (idx < 0) return;
    const wasActive = this.doc?.file === id;
    const nextTabs = this.openTabs.filter((t) => t.id !== id);
    this.openTabs = nextTabs;
    if (!wasActive) return;
    if (discardDirty) {
      this.discardStashFile = id;
      this.editorValue = this.savedContent;
      this.dirty = false;
    }
    const fallback = nextTabs[Math.min(idx, nextTabs.length - 1)];
    if (fallback && !this.suppressTabFallbackFocus) {
      this.closingTabId = id;
      this.handleTabSelect(fallback.id);
    } else {
      this.clearActiveDocumentState();
    }
  }

  private handleLibraryEntryDeleted(libraryId: string, relPath: string) {
    const anchor = this.compareAnchorRef;
    if (
      anchor &&
      anchor.libraryId === libraryId &&
      anchor.relPath &&
      (anchor.relPath === relPath || anchor.relPath.startsWith(relPath + '/'))
    ) {
      this.compareAnchorRef = null;
    }

    const docPath = makeLibraryDocPath(libraryId, relPath);
    // The file has already been deleted. Discard its in-memory buffer with the
    // tab so the deleted document cannot remain open or reappear from a stale
    // buffer when the tab is opened again.
    this.deleteDocTabBuffer(docPath);
    if (this.openTabs.some((tab) => tab.id === docPath)) {
      this.completeTabClose(docPath, false);
    } else if (this.doc?.file === docPath) {
      this.clearActiveDocumentState();
    }
  }

  private clearActiveDocumentState() {
    this.saveScrollPos();
    this.doc = null;
    this.lastActiveDocFile = '';
    this.closingTabId = null;
    this.discardStashFile = null;
    this.activeChapterId = null;
    this.activeHeadingIndex = 0;
    this.editorValue = '';
    this.savedContent = '';
    this.previewContent = '';
    this.docAnnotations = [];
    this.dirty = false;
    this.readingAreaHint = true;
    this.catalogOpen = false;
    this.rewriteDiff = null;
    this.clearHoverPreview();
    this.resetFileViewState();
  }

  private buildEmptyWorkspaceRecentItems(): EmptyWorkspaceRecentItem[] {
    const items: EmptyWorkspaceRecentItem[] = [];
    const seen = new Set<string>();
    const MAX_ITEMS = 6;
    const pushItem = (item: EmptyWorkspaceRecentItem) => {
      if (items.length >= MAX_ITEMS || !item.path || seen.has(item.path)) return;
      seen.add(item.path);
      items.push(item);
    };

    const bookTitle = this.toc?.title || '';

    for (const f of this.openFiles) {
      if (f.missing || isDraftPath(f.path)) continue;
      if (isLibraryDocPath(f.path)) {
        const parsed = parseLibraryDocPath(f.path);
        const lib = parsed ? this.libraries.find((l) => l.id === parsed.libraryId) : undefined;
        pushItem({
          id: f.path,
          label: f.name || fileBaseName(f.path),
          subtitle: lib?.name || parsed?.relPath || '',
          path: f.path,
          kind: 'library',
        });
      } else {
        pushItem({
          id: f.path,
          label: f.name || fileBaseName(f.path),
          subtitle: f.path,
          path: f.path,
          kind: 'file',
        });
      }
    }

    const history = this.navHistory.getEntries();
    for (let i = history.length - 1; i >= 0 && items.length < MAX_ITEMS; i--) {
      const entry = history[i];
      if (!entry.file || isDraftPath(entry.file)) continue;
      if (isLibraryDocPath(entry.file)) {
        const parsed = parseLibraryDocPath(entry.file);
        const lib = parsed ? this.libraries.find((l) => l.id === parsed.libraryId) : undefined;
        pushItem({
          id: entry.file,
          label: entry.label || fileBaseName(entry.file),
          subtitle: lib?.name || parsed?.relPath || '',
          path: entry.file,
          kind: 'library',
        });
      } else if (entry.kind === 'external') {
        pushItem({
          id: entry.file,
          label: entry.label || fileBaseName(entry.file),
          subtitle: entry.file,
          path: entry.file,
          kind: 'file',
        });
      } else {
        pushItem({
          id: entry.file,
          label: entry.label || fileBaseName(entry.file),
          subtitle: bookTitle || entry.file,
          path: entry.file,
          kind: 'chapter',
        });
      }
    }

    if (items.length < MAX_ITEMS && this.toc?.parts) {
      for (const part of this.toc.parts) {
        for (const ch of part.chapters) {
          pushItem({
            id: ch.file,
            label: ch.label || fileBaseName(ch.file),
            subtitle: bookTitle || part.label || '',
            path: ch.file,
            kind: 'chapter',
          });
          if (items.length >= MAX_ITEMS) break;
        }
        if (items.length >= MAX_ITEMS) break;
      }
    }

    return items;
  }

  private handleEmptyWorkspaceOpenRecent(item: EmptyWorkspaceRecentItem) {
    const parsed = parseLibraryDocPath(item.path);
    if (parsed) {
      void this.openLibraryFile(parsed.libraryId, parsed.relPath, item.label, 0);
      return;
    }
    if (this.isExternalLocation(item.path)) {
      void this.documentOpener.openMdFile(item.path);
      return;
    }
    if (item.path === this.contentsFile) {
      this.documentOpener.openContents();
      return;
    }
    const ch = this.findChapterByFile(item.path);
    if (ch) {
      this.handleSidebarOpenChapter(ch);
    } else {
      this.documentOpener.openBookFile(item.path);
    }
  }

  private findChapterByFile(file: string): TocChapter | null {
    for (const part of this.toc?.parts ?? []) {
      for (const ch of part.chapters) {
        if (ch.file === file) return ch;
      }
    }
    return null;
  }

  private async runBookLint() {
    return this.lintController.run();
  }

  private async openTheoremGraph(filterFile = '') {
    await this.ensureBookCorpus();
    const graph = buildTheoremDependencyGraph(this.bookFilesCache ?? [], {
      filterFile: filterFile || undefined,
    });
    const cat = getTranslation(this.currentLang).catalog;
    if (graph.nodes.length === 0) {
      this.showNotice(cat.graphEmpty);
      return;
    }
    this.expandedDiagram = {
      kind: 'mermaid',
      spec: graph.mermaidSpec,
      preParsed: null,
      title: filterFile ? `${cat.graphTitle} — ${fileBaseName(filterFile)}` : cat.graphTitle,
    };
  }

  private async handleJumpIssue(detail: JumpIssueDetail) {
    if (!detail.file) return;
    if (this.doc?.file !== detail.file) {
      const ch = this.findChapterByFile(detail.file);
      if (ch) {
        this.handleSidebarOpenChapter(ch);
      } else if (this.rootPath) {
        const label = fileBaseName(detail.file);
        this.doc = { id: detail.file, label, file: detail.file };
        const res = await readBookFile(this.rootPath, detail.file);
        if (res.ok && res.content !== undefined) {
          this.editorValue = res.content;
          void this.setPreview(res.content);
        }
      }
    }
    if (this.mode === 'view' && this.canEditDoc) {
      this.setMode('split');
    }
    window.setTimeout(() => {
      const ed = this.editorEl()?.getEditor();
      if (ed && detail.line > 0) {
        ed.revealLineInCenter(detail.line);
        ed.setPosition({ lineNumber: detail.line, column: 1 });
        ed.focus();
      }
    }, 120);
  }

  private async handleExportHtml() {
    const macros = getAllKatexMacros();
    const isDark = store.customization.theme !== 'light' && store.customization.theme !== 'barbie';
    const title = this.toc?.title || this.doc?.label || 'document';
    if (this.rootPath && this.toc && !this.doc?.external) {
      const chapters: Array<{ path: string; title: string; markdown: string }> = [];
      for (const part of this.toc.parts) {
        for (const ch of part.chapters) {
          const res = await readBookFile(this.rootPath, ch.file);
          if (res.ok && res.content !== undefined) {
            chapters.push({ path: ch.file, title: ch.label, markdown: res.content });
          }
        }
      }
      const htmlDoc = exportBookToHtml(chapters, {
        title,
        language: this.currentLang,
        macros,
        theme: isDark ? 'dark' : 'light',
      });
      const saved = await saveFileDialog(`${fileBaseName(title)}.html`, htmlDoc, 'html');
      if (saved) this.showNotice(`Экспортировано в HTML (${chapters.length} глав)`);
      return;
    }
    if (this.doc) {
      const htmlDoc = exportDocumentToHtml(this.editorValue || this.previewContent, {
        title: this.doc.label,
        language: this.currentLang,
        macros,
        theme: isDark ? 'dark' : 'light',
      });
      const base = fileBaseName(this.doc.file).replace(/\.[^.]+$/, '') || 'document';
      const saved = await saveFileDialog(`${base}.html`, htmlDoc, 'html');
      if (saved) this.showNotice('Документ экспортирован в HTML');
    }
  }

  private async handleExportLatex() {
    if (!this.doc) return;
    const tex = exportMarkdownToLatex(this.editorValue || this.previewContent, {
      title: this.doc.label,
      language: this.currentLang,
      preambleMacros: getCombinedPreamble(),
    });
    const base = fileBaseName(this.doc.file).replace(/\.[^.]+$/, '') || 'document';
    const saved = await saveFileDialog(`${base}.tex`, tex, 'tex');
    if (saved) this.showNotice('Документ экспортирован в LaTeX (.tex)');
  }

  private async handleExportZip() {
    if (!this.rootPath) return;
    const title = this.toc?.title || fileBaseName(this.rootPath) || 'book';
    const mdPaths = await listBookMarkdown();
    const candidates = new Set<string>(['toc.yaml', 'book.yaml', 'contents.md', ...mdPaths]);
    const files: Array<{ path: string; content: string; encoding?: 'base64' }> = [];
    for (const rel of candidates) {
      const res = await readBookFile(this.rootPath, rel);
      if (res.ok && res.content !== undefined) {
        files.push({ path: rel, content: res.content });
      }
    }
    if (files.length === 0) {
      this.showNotice('Нет файлов для экспорта в архив книги');
      return;
    }
    const zipBytes = exportBookToZip(title, files);
    const slug = title.toLowerCase().replace(/[^\p{L}\p{N}_-]+/gu, '-').replace(/^-+|-+$/g, '') || 'book';
    const saved = await saveFileDialog(`${slug}.mbk`, zipBytes, 'mbk');
    if (saved) this.showNotice(`Книга экспортирована в ${slug}.mbk (${files.length} ф.)`);
  }

  private resetFileViewState() {
    this.activeFileKind = 'markdown';
    this.activeCodeLanguage = 'markdown';
    this.activeImageSrc = '';
    this.activeFileSize = 0;
    this.imageZoom = 1;
    this.imageFit = true;
    this.imageNaturalW = 0;
    this.imageNaturalH = 0;
    this.activeConverterViewMode = 'converted';
    this.activeConverterLabel = '';
    this.activeConverterSummary = '';
    this.activeConverterWarnings = [];
    this.activeConverterError = '';
    this.activeHexOffset = 0;
    this.activeHexTotalSize = 0;
    this.activeBinaryRef = null;
  }

  private async refreshLibraries(preferId?: string) {
    await this.libraryController.refreshLibraries(preferId);
    if (this.activeLibraryId && !this.webLibrary) {
      this.scheduleGitStatusRefresh(this.activeLibraryId, 120);
    }
  }

  private scheduleGitStatusRefresh(libraryId: string, delayMs = 250) {
    this.gitController.scheduleRefresh(libraryId, delayMs);
  }

  private async refreshGitStatus(libraryId: string, fetchRemote = false) {
    return this.gitController.refreshStatus(libraryId, fetchRemote);
  }

  private async openGitModal(libraryId?: string) {
    return this.gitController.openModal(libraryId);
  }

  private async openGitDiffForFile(libraryId: string, relPath: string) {
    return this.gitController.openDiffForFile(libraryId, relPath);
  }

  private async loadGitDiff(libraryId: string, relPath: string) {
    return this.gitController.loadDiff(libraryId, relPath);
  }

  private async handleGitCommit(detail: { message: string; paths: string[] }) {
    return this.gitController.commit(detail);
  }

  private async handleGitPull() {
    return this.gitController.pull();
  }

  private async handleGitPush() {
    return this.gitController.push();
  }

  private async handleLibraryDialogClone(detail: {
    url: string;
    targetDir: string;
    name: string;
    branch: string;
  }) {
    if (this.libraryCloning) return;
    this.libraryCloning = true;
    this.libraryDialogError = '';
    try {
      const res = await this.libraryController.cloneGitHubLibrary(detail);
      if (!res.ok) {
        this.libraryDialogError = resolveGitErrorText(
          this.currentLang,
          res.errorCode as LibraryGitErrorCode | undefined,
          res.message,
        );
      } else {
        this.showNotice(getTranslation(this.currentLang).libraryGit.cloneSuccess);
      }
    } finally {
      this.libraryCloning = false;
    }
  }

  private resetLibraryTreeState() {
    this.libraryController.resetTreeState();
  }

  private async loadLibraryRoot(id: string) {
    return this.libraryController.loadRoot(id);
  }

  private async ensureLibraryDirLoaded(id: string, dir: string, force = false) {
    return this.libraryController.ensureDirLoaded(id, dir, force);
  }

  private async refreshLibrary(id: string) {
    return this.libraryController.refreshLibrary(id);
  }

  private async handleSelectLibrary(id: string) {
    return this.libraryController.selectLibrary(id);
  }

  private handleToggleLibraryDir(libraryId: string, dirPath: string) {
    this.libraryController.toggleDir(libraryId, dirPath);
  }

  private async handleLibraryDirOpen(libraryId: string, dir: string) {
    return this.libraryController.openDir(libraryId, dir);
  }

  private async handleLibraryFileReveal(libraryId: string, relPath: string) {
    return this.libraryController.revealFile(libraryId, relPath);
  }

  private libraryNewEntryDir(): string {
    const selected = this.librarySelectedPath;
    if (!selected) return '';
    const node =
      this.libraryNodes.find((entry) => entry.path === selected) ??
      this.librarySearch?.matches.find((entry) => entry.path === selected);
    const kind = node?.kind ?? this.librarySelectedMeta?.kind;
    if (kind !== 'file') return selected;
    const slash = selected.lastIndexOf('/');
    return slash >= 0 ? selected.slice(0, slash) : '';
  }

  private handleLibraryNewOpen(libraryId: string, dir: string, kind: 'file' | 'folder') {
    this.libraryController.openNewDialog(libraryId, dir, kind);
  }

  private handleLibraryNewFileCancel() {
    this.libraryController.cancelNewDialog();
  }

  private async handleLibraryNewFileSubmit(name: string) {
    return this.libraryController.submitNew(name);
  }

  private handleLibraryRenameOpen(libraryId: string, path: string, name: string, kind: 'file' | 'dir') {
    this.libraryController.openRenameDialog(libraryId, path, name, kind);
  }

  private handleLibraryRenameCancel() {
    this.libraryController.cancelRenameDialog();
  }

  private async handleLibraryRenameSubmit(name: string) {
    return this.libraryController.submitRename(name);
  }

  private async handleLibraryMove(libraryId: string, from: string, dir: string) {
    return this.libraryController.moveEntry(libraryId, from, dir);
  }

  private handleLibraryFilter(value: string) {
    this.libraryController.filter(value);
  }

  private async handleLibraryDialogBrowse() {
    return this.libraryController.browseDialog();
  }

  private async handleLibraryDialogSave(detail: { id: string; name: string; path: string }) {
    return this.libraryController.saveDialog(detail);
  }

  private requestRemoveLibrary(id: string) {
    this.libraryController.requestRemoveLibrary(id);
  }

  private cancelRemoveLibrary() {
    this.libraryController.cancelRemoveLibrary();
  }

  private async confirmRemoveLibrary() {
    return this.libraryController.confirmRemoveLibrary();
  }

  private requestRemoveFile(libraryId: string, path: string, name: string, permanent = false) {
    const req: RemoveFileRequestState = { libraryId, path, name, permanent };
    const docPath = makeLibraryDocPath(libraryId, path);
    if (isTabFileDirty(this.tabBuffers, docPath, this.doc?.file, this.dirty)) {
      this.removeFileUnsavedRequest = req;
      this.confirmOpen = true;
      return;
    }
    this.libraryController.requestRemoveFile(libraryId, path, name, permanent);
  }

  private cancelRemoveFile() {
    this.removeFileUnsavedRequest = null;
    this.libraryController.cancelRemoveFile();
  }

  private async confirmRemoveFile() {
    this.removeFileUnsavedRequest = null;
    return this.libraryController.confirmRemoveFile();
  }

  private handleUnsavedConfirm(action: UnsavedAction) {
    if (this.removeFileUnsavedRequest) {
      void this.handleRemoveFileUnsavedConfirm(action);
      return;
    }
    void this.documentOpener.handleConfirm(action);
  }

  private async handleRemoveFileUnsavedConfirm(action: UnsavedAction): Promise<void> {
    const req = this.removeFileUnsavedRequest;
    if (!req) return;
    if (action === 'cancel') {
      this.removeFileUnsavedRequest = null;
      this.confirmOpen = false;
      return;
    }

    const docPath = makeLibraryDocPath(req.libraryId, req.path);
    if (action === 'save') {
      let saved = false;
      if (this.doc?.file === docPath) {
        saved = await this.save();
      } else {
        // Save a background tab without switching documents. A failed write
        // leaves both the buffer and the deletion request untouched.
        const buffer = getTabBuffer(this.tabBuffers, docPath);
        if (!buffer?.dirty) {
          saved = true;
        } else {
          const res = await writeLibraryFile(req.libraryId, req.path, buffer.content);
          if (res.ok) {
            deleteTabBuffer(this.tabBuffers, docPath);
            this.syncTabDirtyIndicators();
            setDirtyState(this.hasAnyDirtyTab());
            saved = true;
          } else {
            this.showNotice(getTranslation(this.currentLang).viewer.saveFailed);
          }
        }
      }
      if (!saved || isTabFileDirty(this.tabBuffers, docPath, this.doc?.file, this.dirty)) {
        this.confirmOpen = true;
        return;
      }
    }

    // On «discard», the buffer is discarded only when the subsequent deletion
    // is confirmed. Cancelling that second dialog therefore cannot lose edits.
    this.removeFileUnsavedRequest = null;
    this.confirmOpen = false;
    this.libraryController.requestRemoveFile(req.libraryId, req.path, req.name, req.permanent);
  }

  private async runTextConverter(fileName: string, content: string, size: number) {
    return this.converterController.runTextConverter(fileName, content, size);
  }

  private async renderBinaryView(
    refObj: ActiveBinaryRef,
    viewMode: 'converted' | 'hex',
    offset = 0,
  ) {
    return this.converterController.renderBinaryView(refObj, viewMode, offset);
  }

  private async handleConverterMode(mode: 'converted' | 'raw' | 'hex') {
    return this.converterController.handleMode(mode);
  }

  private async handleConverterPage(offset: number) {
    return this.converterController.handlePage(offset);
  }

  private async handleCopyMarkdown() {
    return this.printExportController.copyMarkdown();
  }

  // image zoom intents from the shared preview toolbar: fit/actual are absolute,
  // out/in step by 1.25 from the current scale (fit starts from 100%)
  private handleImageZoom(action: 'out' | 'in' | 'actual' | 'fit') {
    if (action === 'fit') {
      this.imageFit = true;
      this.imageZoom = 1;
      return;
    }
    if (action === 'actual') {
      this.imageFit = false;
      this.imageZoom = 1;
      return;
    }
    const base = this.imageFit ? 1 : this.imageZoom;
    const next = action === 'in' ? base * 1.25 : base / 1.25;
    this.imageFit = false;
    this.imageZoom = Math.max(0.1, Math.min(8, Number(next.toFixed(2))));
  }

  private async openLibraryFile(libraryId: string, relPath: string, name: string, size: number) {
    if (this.canStashActiveDoc()) this.stashActiveDoc();
    await this.doOpenLibraryFile(libraryId, relPath, name, size);
  }

  private async doOpenLibraryFile(libraryId: string, relPath: string, name: string, size: number) {
    // the converter map belongs to the previously open document only
    this.activeConverterLineMap = null;
    // the library's .matan state (annotations, scratchpad drafts) is loaded
    // before the document renders: on the desktop shell it lives next to the
    // files, the browser keeps it in localStorage
    await ensureMatanState(libraryId);
    if (this.mobileViewport) this.closeMobileOverlays();
    const docPath = makeLibraryDocPath(libraryId, relPath);
    const id = `lib:${libraryId}:${relPath}`;
    const extSet = this.customPluginExtSet;
    let kind = this.effectiveFileKind(name, classifyFileKind(name, extSet));

    this.captureDepartureScroll(true, true);
    this.navCoordinator.cancelPendingSpy();
    this.scrollMemory.beginProgrammaticScroll();
    try {
      this.saveScrollPos();
      this.recordNavEntry({
        kind: 'external',
        file: docPath,
        label: name,
        targetLabel: name,
        source: 'open',
      });
      this.resetFileViewState();
      this.catalogOpen = false;
      this.searchOpen = false;
      this.screen = 'book';
      this.sidebarTab = 'libraries';
      this.doc = { id, label: name, file: docPath, external: true };
      this.activeChapterId = id;
      this.activeHeadingIndex = 0;
      this.activeFileSize = size;

      if (kind === 'image') {
        this.activeFileKind = 'image';
        if (isTauri()) {
          const img = await readLibraryImage(libraryId, relPath);
          this.activeImageSrc =
            img.ok && img.content && img.mime ? `data:${img.mime};base64,${img.content}` : '';
        } else {
          this.activeImageSrc = libraryRawImageUrl(libraryId, relPath);
        }
        this.missing = false;
        this.setDirty(false);
        this.mode = 'view';
        return;
      }

      if (kind === 'convertible-binary' || kind === 'binary') {
        this.activeFileKind = kind;
        this.missing = false;
        this.setDirty(false);
        this.mode = 'view';
        this.editorValue = '';
        this.savedContent = '';
        await this.renderBinaryView({ source: 'library', libraryId, relPath, fileName: name, size }, 'converted', 0);
        return;
      }

      const buffered = getTabBuffer(this.tabBuffers, docPath);
      const res = buffered ? { ok: true, isBinary: false, content: buffered.content } : await readLibraryFile(libraryId, relPath);
      if (!res.ok) {
        this.activeFileKind = kind;
        this.missing = true;
        this.setDirty(false);
        this.editorValue = '';
        this.savedContent = '';
        this.previewContent = '';
        return;
      }

      if (res.isBinary) {
        this.activeFileKind = 'binary';
        this.missing = false;
        this.setDirty(false);
        this.mode = 'view';
        await this.renderBinaryView({ source: 'library', libraryId, relPath, fileName: name, size }, 'hex', 0);
        return;
      }

      const content = res.content ?? '';
      this.activeFileKind = kind;
      this.activeCodeLanguage = monacoLanguageForFile(name);
      this.missing = false;
      this.savedContent = buffered ? buffered.savedContent : content;
      this.editorValue = content;
      this.setDirty(content !== this.savedContent);

      if (kind === 'markdown') {
        this.loadDocAnnotations();
        await this.applyStoredFileViewState();
        await this.fileContentAndPreview(content, false, this.savedContent);
        await this.scrollAfterLoad();
      } else if (kind === 'code') {
        this.mode = 'edit';
        this.docAnnotations = [];
        this.previewContent = '';
        await this.applyStoredFileViewState();
      } else {
        this.activeConverterViewMode = 'converted';
        this.mode = 'view';
        this.docAnnotations = [];
        await this.applyStoredFileViewState();
        await this.runTextConverter(name, content, size || content.length);
      }
      void this.applySavedFileEncoding(docPath);
    } finally {
      this.scrollMemory.endProgrammaticScroll(1000);
    }
  }

  private async openSpecialExternalFile(absPath: string, zen: boolean): Promise<boolean> {
    // the converter map belongs to the previously open document only
    this.activeConverterLineMap = null;
    const localEntry = this.browserLocalFiles.get(absPath);
    const name = localEntry?.name ?? fileBaseName(absPath);
    const extSet = this.customPluginExtSet;
    const kind = this.effectiveFileKind(name, classifyFileKind(name, extSet, localEntry?.isBinary));

    if (kind === 'markdown' && !localEntry?.isBinary) {
      return false;
    }

    const id = `md:${absPath}`;
    const isLocalOnly = /^(local-file|drop):/i.test(absPath);
    if (zen) this.zenMode = true;
    this.resetFileViewState();
    this.catalogOpen = false;
    this.searchOpen = false;
    this.screen = 'book';
    this.sidebarTab = 'files';
    if (this.rootPath) void this.ensureLastBookLoaded?.();
    this.doc = { id, label: name, file: absPath, external: true, localOnly: isLocalOnly };
    this.activeChapterId = id;
    this.activeHeadingIndex = 0;
    this.activeFileSize = localEntry?.size ?? 0;

    if (kind === 'image') {
      this.activeFileKind = 'image';
      this.activeImageSrc = localEntry?.blobUrl ?? (this.webLibrary ? '' : anyRawImageUrl(absPath));
      this.missing = false;
      this.setDirty(false);
      this.mode = 'view';
      this.openFiles = await this.syncOpenFilesList('add', absPath, name);
      return true;
    }

    if (kind === 'convertible-binary' || kind === 'binary') {
      this.activeFileKind = kind;
      this.missing = false;
      this.setDirty(false);
      this.mode = 'view';
      this.editorValue = '';
      this.savedContent = '';
      const refObj = localEntry
        ? { source: 'local' as const, localKey: absPath, fileName: name, size: localEntry.size ?? localEntry.bytes?.length ?? 0 }
        : { source: 'external' as const, absPath, fileName: name, size: 0 };
      await this.renderBinaryView(refObj, 'converted', 0);
      this.openFiles = await this.syncOpenFilesList('add', absPath, name);
      return true;
    }

    const buffered = getTabBuffer(this.tabBuffers, absPath);
    const res = buffered
      ? { ok: true, content: buffered.content, isBinary: false }
      : localEntry
        ? { ok: true, content: localEntry.content, isBinary: Boolean(localEntry.isBinary) }
        : this.webLibrary
          ? { ok: false, content: '', isBinary: false }
          : await readAny(absPath);

    if (!res.ok) {
      this.activeFileKind = kind;
      this.missing = true;
      this.setDirty(false);
      this.editorValue = '';
      this.savedContent = '';
      this.previewContent = '';
      this.openFiles = await this.syncOpenFilesList('add', absPath, name);
      return true;
    }

    if (res.isBinary) {
      this.activeFileKind = 'binary';
      this.missing = false;
      this.setDirty(false);
      this.mode = 'view';
      const refObj = localEntry
        ? { source: 'local' as const, localKey: absPath, fileName: name, size: localEntry.size ?? localEntry.bytes?.length ?? 0 }
        : { source: 'external' as const, absPath, fileName: name, size: 0 };
      await this.renderBinaryView(refObj, 'hex', 0);
      this.openFiles = await this.syncOpenFilesList('add', absPath, name);
      return true;
    }

    const content = res.content ?? '';
    this.activeFileKind = kind;
    this.activeCodeLanguage = monacoLanguageForFile(name);
    this.missing = false;
    this.savedContent = buffered ? buffered.savedContent : (localEntry?.savedContent ?? content);
    this.editorValue = content;
    this.setDirty(content !== this.savedContent);

    if (kind === 'code') {
      this.mode = 'edit';
      this.docAnnotations = [];
      this.previewContent = '';
    } else {
      this.activeConverterViewMode = 'converted';
      this.mode = 'view';
      this.docAnnotations = [];
      await this.runTextConverter(name, content, this.activeFileSize || content.length);
    }

    this.openFiles = await this.syncOpenFilesList('add', absPath, name);
    void this.applySavedFileEncoding(absPath);
    return true;
  }

  // statusbar metadata for the file viewers: the file size and the converter
  // summary (or the extension badge when the converter produced none)
  private fileMetaItems(): string[] {
    const items: string[] = [];
    if (this.activeFileSize > 0) items.push(formatFileSize(this.activeFileSize));
    if (this.activeConverterSummary) {
      items.push(this.activeConverterSummary);
    } else if (
      this.doc &&
      this.activeFileKind !== 'markdown' &&
      this.activeFileKind !== 'code'
    ) {
      const badge = fileBadgeLabel(this.doc.label);
      if (badge) items.push(badge);
    }
    if (this.activeFileKind === 'image') {
      if (this.imageNaturalW > 0 && this.imageNaturalH > 0) {
        items.push(`${this.imageNaturalW} × ${this.imageNaturalH} px`);
      }
      items.push(
        this.imageFit
          ? getTranslation(this.currentLang).imagePreview.fit
          : `${Math.round(this.imageZoom * 100)}%`,
      );
    }
    return items;
  }

  // the reading-encoding button: only text-viewable documents in the desktop
  // shell (the hosted library serves already-decoded text, image/binary views
  // have no text decoding to switch)
  private fileEncodingLabel(): string {
    if (!this.doc || this.webLibrary) return '';
    if (!this.isTextViewKind(this.activeFileKind)) return '';
    return encodingLabelFor(getFileEncoding(this.doc.file));
  }

  private isTextViewKind(kind: FileViewKind): boolean {
    return kind === 'markdown' || kind === 'code' || kind === 'convertible-text';
  }

  // the raw bytes of the open document, per source: browser-local store, a
  // library file (through its folder path), an absolute path, or a book file
  private async readDocumentBytes(file: string): Promise<Uint8Array | null> {
    const local = this.browserLocalFiles.get(file);
    if (local?.bytes) return local.bytes;
    const lib = parseLibraryDocPath(file);
    if (lib) {
      const rawId = lib.libraryId.replace(/:+$/, '');
      const library = this.libraries.find((l) => l.id === lib.libraryId || l.id === rawId);
      if (!library) return null;
      const abs = `${library.path.replace(/[\\/]+$/, '')}/${lib.relPath.replace(/^[/\\]+/, '')}`;
      const res = await readAnyBinary(abs);
      return res.ok && res.content ? base64ToBytes(res.content) : null;
    }
    if (/^(local-file|drop|draft):/i.test(file)) return null;
    if (file.startsWith('/') || /^[A-Za-z]:[\\/]/.test(file) || /^\\\\/.test(file)) {
      const res = await readAnyBinary(file);
      return res.ok && res.content ? base64ToBytes(res.content) : null;
    }
    if (this.rootPath) {
      const res = await readBookBinary(this.rootPath, file);
      return res.ok && res.content ? base64ToBytes(res.content) : null;
    }
    return null;
  }

  // re-decode the open document's bytes in the chosen encoding: unsaved edits
  // are kept and dirty is recomputed against the new baseline; the converted
  // view reruns its converter over the decoded text
  private async applyFileEncoding(name: string): Promise<void> {
    const doc = this.doc;
    if (!doc || !this.isTextViewKind(this.activeFileKind)) return;
    const file = doc.file;
    const bytes = await this.readDocumentBytes(file);
    if (!bytes || this.doc?.file !== file) return;
    const content = decodeWithEncoding(bytes, name);
    // unsaved edits survive the re-decode: the editor keeps its text and the
    // decoded bytes become the new saved baseline (dirty is recomputed)
    const editorText = this.dirty ? this.editorValue : content;
    this.activeFileSize = bytes.length;
    if (this.activeFileKind === 'convertible-text') {
      this.editorValue = editorText;
      this.savedContent = content;
      this.setDirty(editorText !== content);
      await this.runTextConverter(doc.label, editorText, bytes.length);
    } else if (this.activeFileKind === 'markdown') {
      this.loadDocAnnotations();
      this.saveScrollPos();
      await this.fileContentAndPreview(editorText, false, content);
      await this.scrollAfterLoad();
    } else {
      // code view: the editor shows the decoded text directly
      this.editorValue = editorText;
      this.savedContent = content;
      this.setDirty(editorText !== content);
    }
  }

  private async handleFileEncodingChange(name: string): Promise<void> {
    const doc = this.doc;
    if (!doc) return;
    setFileEncoding(doc.file, name);
    await this.applyFileEncoding(name);
  }

  // applied after a document opens: the saved reading encoding re-decodes the
  // file (a no-op for UTF-8 and non-text views)
  private async applySavedFileEncoding(file: string): Promise<void> {
    const saved = getFileEncoding(file);
    if (saved === DEFAULT_ENCODING_NAME) return;
    if (this.doc?.file !== file) return;
    if (!this.isTextViewKind(this.activeFileKind)) return;
    await this.applyFileEncoding(saved);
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
          splitScrollSync: this.splitScrollSync,
          splitSwapped: this.splitSwapped,
          mode: this.mode,
          scratchpadOpen: this.scratchpadOpen,
          scratchpadDock: this.scratchpadDock,
          aiDock: this.aiDock,
        })
      );
    } catch {
      // ignore storage errors
    }
  }

  private setMode(mode: 'view' | 'split' | 'edit') {
    const targetMode = !this.canEditDoc ? 'view' : mode;
    if (this.activeFileKind === 'convertible-text') {
      if (targetMode === 'edit') {
        this.activeConverterViewMode = 'raw';
      } else {
        this.activeConverterViewMode = 'converted';
        if (this.doc) {
          void this.runTextConverter(this.doc.label, this.editorValue, this.editorValue.length);
        }
      }
    }
    if (this.mode === targetMode) return;
    if (this.mode !== 'edit') this.saveScrollPos();
    if (targetMode === 'view') this.rewriteDiff = null;
    this.mode = targetMode;
    if (!this.webLibrary) this.saveLayout();
    this.persistFileViewState();
  }

  private toggleSidebar() {
    if (this.zenMode) this.zenMode = false;
    const next = !this.sidebarOpen;
    if (this.mobileViewport && next) {
      this.outlineOpen = false;
      this.catalogOpen = false;
      this.scratchpadOpen = false;
      this.aiOpen = false;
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
      this.aiOpen = false;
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
      this.aiOpen = false;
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

  private async refreshAiStatus() {
    try {
      this.aiServerStatus = await fetchAiStatus();
    } catch {
      this.aiServerStatus = { ...EMPTY_AI_SERVER_STATUS };
    }
  }

  private toggleAi() {
    if (this.screen === 'book' && this.zenMode) this.zenMode = false;
    const next = !this.aiOpen;
    if (this.mobileViewport && next) {
      this.sidebarOpen = false;
      this.outlineOpen = false;
      this.catalogOpen = false;
      this.scratchpadOpen = false;
      this.mobileMenuOpen = false;
    } else if (this.mobileMenuOpen) {
      this.mobileMenuOpen = false;
    }
    this.aiOpen = next;
    if (next) {
      void this.refreshAiStatus();
      void this.updateComplete.then(() => {
        if (!this.mobileViewport) this.aiDrawerRef.value?.focusInput();
      });
    }
  }

  private closeAi() {
    this.aiOpen = false;
  }

  private toggleAiDock() {
    if (this.mobileViewport || this.screen !== 'book') return;
    this.aiDock = this.aiDock === 'side' ? 'bottom' : 'side';
    this.saveLayout();
  }

  private openAiSettings() {
    this.settingsOpen = true;
    void this.updateComplete.then(() => {
      this.settingsModalRef.value?.scrollToAiSection();
    });
  }

  private syncAiSelectedExcerptFromFragments() {
    this.aiSelectedExcerpt = formatAiContextFragments(this.aiContextFragments);
    this.aiSelectedLine = this.aiContextFragments[0]?.line ?? null;
  }

  private setSingleAiContext(text: string, blockLine?: number | null) {
    const trimmed = text.trim();
    if (!trimmed) {
      this.clearAiContextFragments();
      return;
    }
    const line = typeof blockLine === 'number' && blockLine > 0 ? blockLine : null;
    this.aiContextFragments = appendAiContextFragment([], trimmed, line).fragments;
    this.syncAiSelectedExcerptFromFragments();
  }

  private clearAiContextFragments() {
    this.aiContextFragments = [];
    this.aiSelectedExcerpt = '';
    this.aiSelectedLine = null;
  }

  private removeAiContextFragmentById(id: string) {
    this.aiContextFragments = removeAiContextFragment(this.aiContextFragments, id);
    this.syncAiSelectedExcerptFromFragments();
  }

  private addAiContextFragment(detail: { text: string; blockLine?: number }) {
    const tr = getTranslation(this.currentLang);
    const trimmed = detail.text.trim();
    if (!trimmed) {
      this.showNotice(tr.ai.contextAddNoSelection);
      return;
    }
    const res = appendAiContextFragment(this.aiContextFragments, trimmed, detail.blockLine);
    this.aiContextFragments = res.fragments;
    this.syncAiSelectedExcerptFromFragments();
    if (this.screen === 'book' && this.zenMode) this.zenMode = false;
    if (this.mobileViewport) {
      this.sidebarOpen = false;
      this.outlineOpen = false;
      this.catalogOpen = false;
      this.scratchpadOpen = false;
      this.mobileMenuOpen = false;
    }
    this.aiOpen = true;
    void this.refreshAiStatus();
    void this.updateComplete.then(() => this.aiDrawerRef.value?.showChatMode());
    this.showNotice(res.added ? tr.ai.contextAddedNotice : tr.ai.contextAlreadyAddedNotice);
  }

  private addCurrentEditorSelectionToAiContext() {
    const sel = this.editorEl()?.getSelectionInfo();
    if (!sel?.hasSelection || !sel.text.trim()) {
      this.showNotice(getTranslation(this.currentLang).ai.contextAddNoSelection);
      return;
    }
    this.addAiContextFragment({ text: sel.text, blockLine: sel.startLine });
  }

  private openAiWithSelection(detail: { text: string; blockLine?: number }) {
    this.setSingleAiContext(detail.text, detail.blockLine);
    if (this.screen === 'book' && this.zenMode) this.zenMode = false;
    if (this.mobileViewport) {
      this.sidebarOpen = false;
      this.outlineOpen = false;
      this.catalogOpen = false;
      this.scratchpadOpen = false;
      this.mobileMenuOpen = false;
    }
    this.aiOpen = true;
    void this.refreshAiStatus();
    void this.updateComplete.then(() => {
      this.aiDrawerRef.value?.showChatMode();
      this.aiDrawerRef.value?.focusInput();
    });
  }

  private handleEditorAiAction(value: string) {
    if (value === 'rewrite-diff') {
      void this.launchRewriteDiff();
      return;
    }
    if (value === 'translate') {
      void this.launchTranslateDiff();
      return;
    }
    if (value === 'add-context') {
      this.addCurrentEditorSelectionToAiContext();
      return;
    }
    const sel = this.editorEl()?.getSelectionInfo();
    if (sel?.hasSelection && sel.text.trim()) {
      this.setSingleAiContext(sel.text, sel.startLine);
    }
    if (value === 'ask-selection') {
      if (sel?.hasSelection && sel.text.trim()) {
        this.openAiWithSelection({ text: sel.text, blockLine: sel.startLine });
      } else {
        this.openAiWithSelection({ text: '' });
      }
      return;
    }
    this.runAiQuickAction(value as AiQuickActionId);
  }

  private runAiQuickAction(action: AiQuickActionId) {
    if (this.screen === 'book' && this.zenMode) this.zenMode = false;
    if (this.mobileViewport) {
      this.sidebarOpen = false;
      this.outlineOpen = false;
      this.catalogOpen = false;
      this.scratchpadOpen = false;
      this.mobileMenuOpen = false;
    }
    const alreadyOpen = this.aiOpen;
    this.aiOpen = true;
    void this.refreshAiStatus();
    if (alreadyOpen && this.aiDrawerRef.value) {
      void this.aiDrawerRef.value.triggerQuickAction(action);
    } else {
      this.aiPendingAction = action;
    }
  }

  private handleAiSaveToNotes(detail: AiSaveToNotesDetail) {
    return this.aiWorkflowController.saveToNotes(detail);
  }

  private handleAiSendToScratchpad(detail: AiTextTransferDetail) {
    return this.aiWorkflowController.sendToScratchpad(detail);
  }

  private handleAiInsertIntoDoc(detail: AiTextTransferDetail) {
    return this.aiWorkflowController.insertIntoDoc(detail);
  }

  private handleAiReplaceSelectionInDoc(detail: AiTextTransferDetail) {
    return this.aiWorkflowController.replaceSelectionInDoc(detail);
  }

  private launchRewriteDiff(opts?: {
    goal?: AiRewriteGoal;
    initialProposedText?: string;
    explicitTarget?: CodeEditorRewriteTarget | null;
    excerpt?: string;
  }) {
    return this.aiWorkflowController.launchRewriteDiff(opts);
  }

  private launchTranslateDiff(opts?: { explicitTarget?: CodeEditorRewriteTarget | null }) {
    return this.aiWorkflowController.launchTranslateDiff(opts);
  }

  private handleCompareAiInDoc(detail: AiTextTransferDetail) {
    return this.aiWorkflowController.compareInDoc(detail);
  }

  private handleAiAppendToDoc(detail: AiTextTransferDetail) {
    return this.aiWorkflowController.appendToDoc(detail);
  }

  private handleAiFillEmptyDoc(detail: AiTextTransferDetail) {
    return this.aiWorkflowController.fillEmptyDoc(detail);
  }

  private handleCompareFullDoc(detail: AiTextTransferDetail) {
    return this.aiWorkflowController.compareFullDoc(detail);
  }

  private async handleSaveBookPlan(detail: { plan: BookPlan }) {
    if (!detail?.plan) return;
    this.bookPlan = detail.plan;
    const tr = getTranslation(this.currentLang);
    const res = await saveBookPlan(this.bookKey, detail.plan, this.webLibrary);
    this.showNotice(res.persistedToFile ? tr.studio.planSaved : tr.studio.planSavedLocal);
  }

  private handleOpenNextChapterFromStudio(detail: { file: string }) {
    const file = String(detail?.file || '').trim();
    if (!file) return;
    const ch = this.toc?.parts.flatMap((p) => p.chapters).find((c) => c.file === file);
    if (ch) this.documentOpener.openDoc(ch);
    else this.documentOpener.openBookFile(file);
  }

  private handleAcceptRewriteDiff(detail: RewriteDiffAcceptDetail) {
    return this.aiWorkflowController.acceptRewriteDiff(detail);
  }

  private handleRejectRewriteDiff() {
    this.aiWorkflowController.rejectRewriteDiff();
  }

  private toggleWhiteboard() {
    if (this.mobileMenuOpen) this.mobileMenuOpen = false;
    this.clearHoverPreview();
    this.whiteboardOpen = !this.whiteboardOpen;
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
    const prevTop = this.screen === 'book' && this.mode === 'view' ? this.scrollMemory.getScrollTop() : 0;
    this.zenMode = !this.zenMode;
    this.clearHoverPreview();
    if (this.mobileViewport) {
      this.mobileMenuOpen = false;
      this.sidebarOpen = false;
      this.outlineOpen = false;
      this.catalogOpen = false;
      this.scratchpadOpen = false;
      this.aiOpen = false;
    }
    if (this.screen === 'book' && this.mode === 'view' && prevTop > 0) {
      void this.updateComplete.then(() => {
        requestAnimationFrame(() => this.scrollMemory.setScrollTop(prevTop));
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
        const delta = this.splitSwapped ? -dx : dx;
        this.splitRatio = Math.min(0.75, Math.max(0.25, startRatio + delta / contentWidth));
      }
    };

    const stop = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', stop);
      window.removeEventListener('pointercancel', stop);
      this.resizingKind = null;
      this.resizeCleanup = null;
      this.saveLayout();
      this.persistFileViewState();
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', stop);
    window.addEventListener('pointercancel', stop);
    this.resizeCleanup = stop;
  }

  private setReadProgress(ratio: number) {
    const clamped = Math.min(1, Math.max(0, ratio));
    if (Math.abs(clamped - this.lastReadProgress) <= 0.0005 && (clamped === this.lastReadProgress || (clamped > 0 && clamped < 1))) {
      return;
    }
    this.lastReadProgress = clamped;
    if (!this.readProgressEl || !this.readProgressEl.isConnected) {
      this.readProgressEl = (this.shadowRoot?.querySelector('.read-progress-fill') as HTMLElement | null) ?? null;
    }
    if (this.readProgressEl) {
      this.readProgressEl.style.transform = `scaleX(${clamped.toFixed(4)})`;
    }
  }

  private updateReadingProgress() {
    if (this.screen !== 'book' || this.mode === 'edit' || !this.previewPane) {
      this.setReadProgress(0);
      if (this.showBackToTop) this.showBackToTop = false;
      return;
    }
    const curTop = this.scrollMemory.getScrollTop();
    const maxScroll = this.scrollMemory.getScrollMax();
    const ratio = maxScroll > 0 ? curTop / maxScroll : 0;
    this.setReadProgress(ratio);
    const shouldShow = curTop > 300;
    if (shouldShow !== this.showBackToTop) this.showBackToTop = shouldShow;
  }

  private handlePreviewUserInput = (e: Event) => {
    if (e.type === 'keydown' && !isPreviewScrollKey(e as KeyboardEvent)) return;
    if (
      (e.type === 'pointerdown' || e.type === 'mousedown') &&
      isInteractiveScrollTarget(e, this.previewPane)
    ) {
      return;
    }
    this.scrollSyncGuard.markUserInteraction('preview');
  };

  private handleEditorUserInput = (e: Event) => {
    if (e.type === 'keydown' && !isEditorUserInputKey(e as KeyboardEvent)) return;
    this.scrollSyncGuard.markUserInteraction('editor');
  };

  private attachPreviewScrollListeners(pane: HTMLElement) {
    pane.addEventListener('scroll', this.handlePreviewScroll, { passive: true });
    pane.addEventListener('wheel', this.handlePreviewUserInput, { capture: true, passive: true });
    pane.addEventListener('pointerdown', this.handlePreviewUserInput, { capture: true, passive: true });
    pane.addEventListener('mousedown', this.handlePreviewUserInput, { capture: true, passive: true });
    pane.addEventListener('touchstart', this.handlePreviewUserInput, { capture: true, passive: true });
    pane.addEventListener('touchmove', this.handlePreviewUserInput, { capture: true, passive: true });
    pane.addEventListener('keydown', this.handlePreviewUserInput, { capture: true, passive: true });
  }

  private detachPreviewScrollListeners(pane: HTMLElement) {
    pane.removeEventListener('scroll', this.handlePreviewScroll);
    pane.removeEventListener('wheel', this.handlePreviewUserInput, { capture: true });
    pane.removeEventListener('pointerdown', this.handlePreviewUserInput, { capture: true });
    pane.removeEventListener('mousedown', this.handlePreviewUserInput, { capture: true });
    pane.removeEventListener('touchstart', this.handlePreviewUserInput, { capture: true });
    pane.removeEventListener('touchmove', this.handlePreviewUserInput, { capture: true });
    pane.removeEventListener('keydown', this.handlePreviewUserInput, { capture: true });
  }

  private attachEditorScrollListeners(host: HTMLElement) {
    host.addEventListener('wheel', this.handleEditorUserInput, { capture: true, passive: true });
    host.addEventListener('pointerdown', this.handleEditorUserInput, { capture: true, passive: true });
    host.addEventListener('mousedown', this.handleEditorUserInput, { capture: true, passive: true });
    host.addEventListener('touchstart', this.handleEditorUserInput, { capture: true, passive: true });
    host.addEventListener('touchmove', this.handleEditorUserInput, { capture: true, passive: true });
    host.addEventListener('keydown', this.handleEditorUserInput, { capture: true, passive: true });
  }

  private detachEditorScrollListeners(host: HTMLElement) {
    host.removeEventListener('wheel', this.handleEditorUserInput, { capture: true });
    host.removeEventListener('pointerdown', this.handleEditorUserInput, { capture: true });
    host.removeEventListener('mousedown', this.handleEditorUserInput, { capture: true });
    host.removeEventListener('touchstart', this.handleEditorUserInput, { capture: true });
    host.removeEventListener('touchmove', this.handleEditorUserInput, { capture: true });
    host.removeEventListener('keydown', this.handleEditorUserInput, { capture: true });
  }

  private handlePreviewScroll = () => {
    if (this.screen !== 'book') return;
    this.clearHoverPreview();
    if (!this.isRestoringHistory) {
      this.scrollMemory.markScrolled();
      const canPin =
        this.mode !== 'split' || this.scrollSyncGuard.getLeader() === 'preview';
      if (
        !this.scrollMemory.isProgrammatic &&
        !this.scrollMemory.isSuppressed &&
        canPin &&
        Boolean(store.customization.pinTabOnScroll)
      ) {
        this.pinActiveTab();
      }
    }

    if (this.scrollSaveTimer !== null) window.clearTimeout(this.scrollSaveTimer);
    this.scrollSaveTimer = window.setTimeout(() => {
      this.scrollSaveTimer = null;
      this.saveScrollPos();
    }, 250);

    if (this.previewScrollRaf !== null) return;
    this.previewScrollRaf = requestAnimationFrame(() => {
      this.previewScrollRaf = null;
      if (this.screen !== 'book') return;
      this.updateReadingProgress();
      if (this.scratchpadOpen && this.scratchpadTrackRaf === null) {
        this.scratchpadTrackRaf = requestAnimationFrame(() => {
          this.scratchpadTrackRaf = null;
          this.refreshScratchpadSuggestedLine();
        });
      }
      this.syncEditorFromPreviewScroll();
    });
  };

  private syncEditorFromPreviewScroll() {
    if (this.mode !== 'split' || !this.splitScrollSync) return;
    if (this.scrollMemory.isProgrammatic || this.scrollMemory.isSuppressed) return;
    if (!this.scrollSyncGuard.canSyncFrom('preview')) return;
    const pane = this.previewPane;
    if (!pane) return;
    this.scrollSyncGuard.markSynced('preview');
    const lineMap = this.activeFileKind === 'convertible-text' ? this.activeConverterLineMap : null;
    if (lineMap) {
      // block-level sync: the block at the pane's centre is mapped back to the
      // source line it was converted from, and that line goes to the editor
      const md = this.markdownEl();
      const centerClientY = pane.getBoundingClientRect().top + pane.clientHeight / 2;
      const mdLine = md ? md.findSyncLineAtOffset(centerClientY) : 0;
      if (mdLine > 0) {
        const src = sourceLineForMarkdownLine(lineMap, mdLine);
        if (src > 0) this.editorEl()?.scrollLineToCenter(src);
      }
    } else if (shouldUseRelativeScrollSync(this.activeFileKind)) {
      const ratio = computeScrollRatio(pane.scrollTop, pane.scrollHeight, pane.clientHeight);
      this.editorEl()?.scrollToFraction(ratio);
    } else {
      // element-based sync: the block sitting at the pane's vertical centre drives
      // the editor, its source line goes to the editor's centre
      const md = this.markdownEl();
      const centerClientY = pane.getBoundingClientRect().top + pane.clientHeight / 2;
      const line = md ? md.findSyncLineAtOffset(centerClientY) : 0;
      if (line > 0) this.editorEl()?.scrollLineToCenter(line);
    }
  }

  private handleEditorScroll(detail: { fraction: number; centerLine: number }) {
    const canPin =
      this.mode !== 'split' || this.scrollSyncGuard.getLeader() === 'editor';
    if (
      !this.isRestoringHistory &&
      !this.scrollMemory.isProgrammatic &&
      !this.scrollMemory.isSuppressed &&
      canPin &&
      Boolean(store.customization.pinTabOnScroll)
    ) {
      this.pinActiveTab();
    }
    if (this.mode !== 'split' || !this.splitScrollSync) return;
    if (!this.scrollSyncGuard.canSyncFrom('editor')) return;
    const pane = this.previewPane;
    if (!pane) return;
    this.scrollSyncGuard.markSynced('editor');
    const lineMap = this.activeFileKind === 'convertible-text' ? this.activeConverterLineMap : null;
    if (lineMap) {
      // the editor's centre line maps forward to the generated markdown, and
      // the block owning that markdown line is placed at the pane's centre
      const mdLine = markdownLineForSourceLine(lineMap, detail.centerLine);
      if (mdLine > 0) this.markdownEl()?.scrollToLineForSync(mdLine, pane);
    } else if (shouldUseRelativeScrollSync(this.activeFileKind)) {
      pane.scrollTop = computeScrollTopForRatio(detail.fraction, pane.scrollHeight, pane.clientHeight);
    } else {
      // the block owning the editor's centre line is placed at the pane's centre
      this.markdownEl()?.scrollToLineForSync(detail.centerLine, pane);
    }
  }

  private toggleSplitScrollSync() {
    this.splitScrollSync = !this.splitScrollSync;
    this.scrollSyncGuard.reset();
    if (!this.webLibrary) this.saveLayout();
    this.persistFileViewState();
  }

  private toggleSplitSwapped() {
    this.splitSwapped = !this.splitSwapped;
    if (!this.webLibrary) this.saveLayout();
    this.persistFileViewState();
  }

  private scrollKey(doc = this.doc): string | null {
    if (!doc?.file) return null;
    return doc.external ? externalScrollKey(doc.file) : scrollKey(this.bookKey, doc.file);
  }

  private saveScrollPos() {
    const key = this.scrollKey();
    const pane = this.previewPane;
    if (!key || this.screen !== 'book' || !pane || this.mode === 'edit') return;
    const top = Math.round(this.scrollMemory.getScrollTop());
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

  private syncNavHistoryState() {
    this.navCanBack = this.navHistory.canGoBack();
    this.navCanForward = this.navHistory.canGoForward();
    const back = this.navHistory.backEntry();
    const fwd = this.navHistory.forwardEntry();
    this.navBackLabel = back ? back.targetLabel || back.label : '';
    this.navForwardLabel = fwd ? fwd.targetLabel || fwd.label : '';
  }

  private handlePopState = (event: PopStateEvent) => {
    if (isTauri() || !this.navCoordinator.isReady || this.navCoordinator.isApplying) return;
    void this.applyWebNavState(event.state);
  };

  // web build: the browser back and forward buttons move the reader through the
  // same places the stack holds. The state object (or the hash, when the state
  // is gone) describes the target; an entry still on the stack is restored the
  // regular way, a truncated one is reopened without touching the history
  private async applyWebNavState(state: unknown) {
    const snapshot = isWebNavSnapshot(state) ? state : decodeWebNavHash(location.hash);
    this.navCoordinator.beginApply();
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
          if (this.dirty && !this.canStashActiveDoc()) this.navCoordinator.muteNextPush();
          this.documentOpener.openMdFile(snapshot.file);
        }
        return;
      }
      if (snapshot.root && snapshot.root !== this.rootPath) {
        if (this.canStashActiveDoc()) {
          this.stashActiveDoc();
        } else if (this.dirty) {
          this.documentOpener.setPending({ chapter: null, bookRoot: snapshot.root, webNavTarget: snapshot });
          this.confirmOpen = true;
          return;
        }
        await this.documentOpener.doOpenBook(snapshot.root, { target: snapshot });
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
      this.navCoordinator.endApply();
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

  private captureDepartureScroll(includeResumeScroll = true, flushSpy = true) {
    if (flushSpy) {
      this.navCoordinator.flushPendingSpy();
    } else {
      this.navCoordinator.cancelPendingSpy();
    }
    if (
      includeResumeScroll &&
      this.scrollMemory.scrolledSinceNav &&
      this.previewPane &&
      this.mode !== 'edit' &&
      this.doc
    ) {
      this.navHistory.updateCurrent({ resumeScrollTop: Math.round(this.scrollMemory.getScrollTop()) });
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
    const entry = this.navCoordinator.buildSpyHistoryEntry(idx);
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
    if (pushed) this.navCoordinator.syncWebNavPush();
  }

  private scrollToTop(recordHistory = true) {
    if (this.doc && recordHistory) {
      this.captureDepartureScroll(true, true);
      this.navCoordinator.cancelPendingSpy();
      this.scrollMemory.beginProgrammaticScroll();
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
      this.scrollMemory.beginProgrammaticScroll();
    }
    try {
      if (this.mode !== 'edit') {
        this.scrollMemory.setScrollTop(0, true);
        this.activeHeadingIndex = 0;
        this.updateReadingProgress();
      }
      if (this.mode !== 'view') {
        this.editorEl()?.revealLine(1);
      }
    } finally {
      this.scrollMemory.endProgrammaticScroll(1000);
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

    if (!sameFile) {
      if (this.canStashActiveDoc()) {
        this.stashActiveDoc();
      } else if (this.dirty) {
        this.documentOpener.setPending({ chapter: null, historyTargetIndex: targetIndex });
        this.confirmOpen = true;
        return;
      }
    }

    this.captureDepartureScroll(true, false);
    this.navCoordinator.cancelPendingSpy();
    this.navHistory.moveTo(targetIndex);
    this.syncNavHistoryState();

    this.isRestoringHistory = true;
    this.scrollMemory.beginProgrammaticScroll();

    try {
      if (sameFile) {
        await this.applyHistoryScroll(entry);
        return;
      }

      this.saveScrollPos();
      this.screen = 'book';

      const buffered = getTabBuffer(this.tabBuffers, entry.file);
      const library = parseLibraryDocPath(entry.file);
      if (library) {
        // library documents use a virtual `lib:` path, not an absolute disk path.
        // Restore them through the library API and do not add them to the
        // standalone-files list.
        await this.doOpenLibraryFile(
          library.libraryId,
          library.relPath,
          entry.label || fileBaseName(library.relPath),
          0,
        );
      } else if (entry.kind === 'external') {
        const localEntry = this.browserLocalFiles.get(entry.file);
        const res = buffered
          ? { ok: true, content: buffered.content }
          : await this.documentOpener.readExternalContent(entry.file);
        const draft = isDraftPath(entry.file);
        const localOnly = draft || /^(local-file|drop):/i.test(entry.file);
        const label = localEntry?.name ?? entry.label;
        this.doc = {
          id: `md:${entry.file}`,
          label,
          file: entry.file,
          external: true,
          draft,
          localOnly,
        };
        if (draft && this.mode === 'view') {
          this.mode = this.mobileViewport ? 'edit' : 'split';
        } else if (!this.canEditDoc && this.mode !== 'view') {
          this.mode = 'view';
        }
        this.catalogOpen = false;
        this.searchOpen = false;
        this.loadDocAnnotations();
        const savedBaseline = buffered
          ? buffered.savedContent
          : localEntry
            ? (localEntry.savedContent ?? localEntry.content)
            : undefined;
        await this.fileContentAndPreview(res.content ?? '', !res.ok, savedBaseline);
        this.activeChapterId = this.doc.id;
        this.activeHeadingIndex = 0;
        this.sidebarTab = 'files';
        this.openFiles = await this.syncOpenFilesList('add', entry.file, label);
      } else if (entry.file === this.contentsFile) {
        const res = buffered
          ? { ok: true, content: buffered.content }
          : await readFile(this.contentsFile);
        this.doc = {
          id: 'contents',
          label: getTranslation(this.currentLang).viewer.contentsDoc,
          file: this.contentsFile,
        };
        this.activeChapterId = 'contents';
        this.sidebarTab = 'book';
        this.loadDocAnnotations();
        await this.fileContentAndPreview(res.content ?? '', !res.ok, buffered?.savedContent);
        this.activeHeadingIndex = 0;
      } else {
        const chapter = this.toc?.parts.flatMap((p) => p.chapters).find((c) => c.file === entry.file);
        const res = buffered
          ? { ok: true, content: buffered.content }
          : await readFile(entry.file);
        if (chapter) {
          this.doc = { id: chapter.id, label: chapter.label, file: chapter.file };
          this.loadDocAnnotations();
          await this.fileContentAndPreview(res.content ?? '', !res.ok, buffered?.savedContent);
          this.activeChapterId = chapter.id;
          localStorage.setItem(this.lastKey(), chapter.file);
        } else {
          this.doc = {
            id: `file:${entry.file}`,
            label: entry.label || entry.file,
            file: entry.file,
          };
          this.loadDocAnnotations();
          await this.fileContentAndPreview(res.content ?? '', !res.ok, buffered?.savedContent);
          this.activeChapterId = this.doc.id;
        }
        this.sidebarTab = 'book';
        this.activeHeadingIndex = 0;
      }

      await this.updateComplete;
      await (this.markdownEl()?.updateComplete ?? Promise.resolve());
      await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
      await this.applyHistoryScroll(entry);
    } finally {
      this.isRestoringHistory = false;
      this.scrollMemory.endProgrammaticScroll(1000);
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
      this.scrollMemory.setScrollTop(0, false);
      this.activeHeadingIndex = 0;
      this.updateReadingProgress();
      this.spyHeadings();
    }
    if (this.mode !== 'view') {
      this.editorEl()?.revealLine(1);
    }
  }

  private async scrollAfterLoad(anchor?: string, line?: number, scrollTop?: number) {
    this.scrollMemory.beginProgrammaticScroll();
    try {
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
        this.scrollMemory.setScrollTop(0, false);
      }
      if (this.mode !== 'edit') {
        if (this.headingEls.length === 0) this.observeHeadings();
        this.updateReadingProgress();
        this.spyHeadings();
        this.enrichCurrentOpenEntry();
      }
    } finally {
      this.scrollMemory.endProgrammaticScroll(1000);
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
    this.navCoordinator.cancelPendingSpy();
    this.scrollMemory.beginProgrammaticScroll();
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
      // in edit and split the editor follows the outline too
      if (this.mode === 'edit' || this.mode === 'split') {
        const line = this.editorLineForAnchor(anchor);
        if (line) this.editorEl()?.revealLine(line);
      }
      this.updateReadingProgress();
    } finally {
      this.scrollMemory.endProgrammaticScroll(900);
    }
  }

  // the 1-based Monaco line of the heading the anchor points at; the keys
  // mirror scrollToAnchor: the section number («2.3») or the heading slug
  private editorLineForAnchor(rawAnchor: string): number | null {
    let decoded = rawAnchor;
    try {
      decoded = decodeURIComponent(rawAnchor);
    } catch {
      decoded = rawAnchor;
    }
    const number = /^(?:\d+(?:\.\d+)+|[А-Яа-яA-Za-z]\.\d+(?:\.\d+)*)$/.test(decoded) ? decoded : null;
    const targetSlug = headingSlug(decoded) || decoded.toLowerCase().trim();
    const lines = this.editorValue.split(/\r?\n/);
    for (let i = 0; i < lines.length; i += 1) {
      const m = lines[i].match(/^#{1,6}\s+(.*)$/);
      if (!m) continue;
      if (number && plainHeadingText(m[1]).startsWith(`${number}.`)) return i + 1;
      if (headingSlug(m[1]) === targetSlug) return i + 1;
    }
    for (let i = 0; i < lines.length; i += 1) {
      const m = lines[i].match(/^#{1,6}\s+(.*)$/);
      if (!m) continue;
      const slug = headingSlug(m[1]);
      if (slug.startsWith(targetSlug) || targetSlug.startsWith(slug)) return i + 1;
    }
    return null;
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
      this.documentOpener.openContents(anchor, undefined, { source: anchor ? 'outline' : 'open', targetLabel: anchor });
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
      this.documentOpener.openDoc(chapter, anchor, undefined, { source: anchor ? 'outline' : 'open', targetLabel: anchor });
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

    this.documentOpener.openBookFile(filePart, anchor, undefined, { source: anchor ? 'outline' : 'open', targetLabel: anchor });
  }

  private handleProseAnchorClick(anchor: string) {
    if (!this.doc) return;
    if (this.mobileViewport) this.closeMobileOverlays();
    this.captureDepartureScroll(true, true);
    this.navCoordinator.cancelPendingSpy();
    this.scrollMemory.beginProgrammaticScroll();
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
    window.setTimeout(() => this.scrollMemory.endProgrammaticScroll(900), 0);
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
      if (!this.shellBindings.dedupeShortcut('command-palette')) {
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
    if (e.key === 'Escape' && this.expandedDiagram) {
      e.preventDefault();
      this.expandedDiagram = null;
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
      (this.mobileMenuOpen || this.sidebarOpen || this.outlineOpen || this.catalogOpen || this.scratchpadOpen || this.aiOpen) &&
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
      !this.expandedDiagram &&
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
      if (this.screen === 'book' && !this.shellBindings.dedupeShortcut('zen')) this.toggleZenMode();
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
      !this.refMissingKey &&
      !this.expandedDiagram
    ) {
      this.toggleZenMode();
      return;
    }
    const modalBusy =
      this.commandPaletteOpen ||
      this.shortcutsOpen ||
      this.aboutOpen ||
      this.whiteboardOpen ||
      this.settingsOpen ||
      this.bookOpen ||
      this.createBookOpen ||
      this.bookBuilderOpen ||
      this.pathOpen ||
      this.saveModalOpen ||
      this.confirmOpen ||
      this.searchOpen ||
      Boolean(this.refEntry) ||
      Boolean(this.refMissingKey) ||
      Boolean(this.lightbox) ||
      Boolean(this.expandedDiagram) ||
      Boolean(this.annotationModal);

    if (!e.ctrlKey && !e.metaKey && !e.altKey && e.key === '?' && !modalBusy) {
      const target = (e.composedPath()[0] as HTMLElement | undefined) ?? null;
      const inEditable =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable ||
        Boolean(target?.closest?.('.monaco-editor'));
      if (!inEditable) {
        e.preventDefault();
        e.stopPropagation();
        this.shortcutsOpen = true;
        return;
      }
    }

    if (
      e.altKey &&
      !e.ctrlKey &&
      !e.metaKey &&
      !e.shiftKey &&
      shortcutChar(e) === 'a' &&
      !modalBusy
    ) {
      const target = (e.composedPath()[0] as HTMLElement | undefined) ?? null;
      const inEditable =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable ||
        Boolean(target?.closest?.('.monaco-editor'));
      if (!inEditable) {
        e.preventDefault();
        e.stopPropagation();
        if (!this.shellBindings.dedupeShortcut('toggle-ai')) {
          this.toggleAi();
        }
        return;
      }
    }

    if (
      e.altKey &&
      !e.ctrlKey &&
      !e.metaKey &&
      !e.shiftKey &&
      shortcutChar(e) === 'n' &&
      !modalBusy
    ) {
      const target = (e.composedPath()[0] as HTMLElement | undefined) ?? null;
      const inEditable =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable ||
        Boolean(target?.closest?.('.monaco-editor'));
      if (!inEditable) {
        e.preventDefault();
        e.stopPropagation();
        if (!this.shellBindings.dedupeShortcut('new-file')) {
          this.documentOpener.createNewFile();
        }
        return;
      }
    }

    if (
      e.altKey &&
      !e.ctrlKey &&
      !e.metaKey &&
      !e.shiftKey &&
      shortcutChar(e) === 'b' &&
      !modalBusy
    ) {
      const target = (e.composedPath()[0] as HTMLElement | undefined) ?? null;
      const inEditable =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.isContentEditable ||
        Boolean(target?.closest?.('.monaco-editor'));
      if (!inEditable) {
        e.preventDefault();
        e.stopPropagation();
        if (!this.shellBindings.dedupeShortcut('toggle-whiteboard')) {
          this.toggleWhiteboard();
        }
        return;
      }
    }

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
        if (!this.shellBindings.dedupeShortcut(e.key)) {
          this.goHistory(e.key === 'BrowserBack' ? 'back' : 'forward');
        }
        return;
      }

      if ((e.ctrlKey || e.metaKey) && e.altKey && !e.shiftKey && !inEditable) {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          e.preventDefault();
          e.stopPropagation();
          const dir = e.key === 'ArrowLeft' ? 'back' : 'forward';
          if (!this.shellBindings.dedupeShortcut(`history-${dir}`)) this.goHistory(dir);
          return;
        }
      }

      if (e.altKey && !e.ctrlKey && !e.metaKey && !e.shiftKey && !inEditable) {
        if (e.code === 'BracketLeft' || e.code === 'BracketRight') {
          e.preventDefault();
          e.stopPropagation();
          const dir = e.code === 'BracketLeft' ? 'back' : 'forward';
          if (!this.shellBindings.dedupeShortcut(`history-${dir}`)) this.goHistory(dir);
          return;
        }
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          const { prev, next } = this.adjacentChapters();
          const dest = e.key === 'ArrowLeft' ? prev : next;
          if (dest) {
            e.preventDefault();
            const sc = e.key === 'ArrowLeft' ? 'prev-chapter' : 'next-chapter';
            if (!this.shellBindings.dedupeShortcut(sc)) this.navigateChapter(dest);
            return;
          }
        }
      }
    }
    if (!(e.ctrlKey || e.metaKey) || e.altKey) return;
    const k = shortcutChar(e);
    if (k === 'n' && this.sidebarTab === 'libraries') {
      e.preventDefault();
      e.stopPropagation();
      if (
        !this.webLibrary &&
        this.activeLibraryId &&
        !modalBusy &&
        !this.libraryDialogOpen &&
        !this.libraryNewFileDialog
      ) {
        this.handleLibraryNewOpen(
          this.activeLibraryId,
          this.libraryNewEntryDir(),
          e.shiftKey ? 'folder' : 'file',
        );
      }
      return;
    }
    if (k === 'f' && e.shiftKey) {
      if (this.screen === 'book') {
        e.preventDefault();
        e.stopPropagation();
        if (!this.shellBindings.dedupeShortcut('book-search')) void this.openBookSearch();
      }
      return;
    }
    if (k === 'l' && e.shiftKey) {
      if (this.screen === 'book') {
        e.preventDefault();
        e.stopPropagation();
        if (!this.shellBindings.dedupeShortcut('book-catalog')) this.toggleCatalog();
      }
      return;
    }
    if (k === 's' && e.shiftKey) {
      if (this.canEditDoc && !modalBusy) {
        e.preventDefault();
        e.stopPropagation();
        void this.saveAs();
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
    if (k === 'd' && e.shiftKey) {
      e.preventDefault();
      e.stopPropagation();
      if (!this.shellBindings.dedupeShortcut('duplicate-window')) this.duplicateWindow();
      return;
    }
    if (e.shiftKey) return;
    if (k === ',') {
      e.preventDefault();
      e.stopPropagation();
      this.settingsOpen = true;
    } else if (k === 'n') {
      if (!modalBusy) {
        e.preventDefault();
        e.stopPropagation();
        this.documentOpener.createNewFile();
      }
    } else if (k === 'o') {
      if (this.screen === 'book') {
        e.preventDefault();
        e.stopPropagation();
        this.documentOpener.openContents();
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
        if (!this.shellBindings.dedupeShortcut('toggle-sidebar')) this.toggleSidebar();
      }
    } else if (k === 'd') {
      if (this.screen === 'book') {
        e.preventDefault();
        e.stopPropagation();
        if (!this.shellBindings.dedupeShortcut('toggle-bookmark')) this.toggleBookmark();
      }
    } else if (k === 'p') {
      if (this.screen === 'book' && this.doc && this.mode !== 'edit') {
        e.preventDefault();
        e.stopPropagation();
        void this.printDocument();
      }
    } else if (k === 'w') {
      if (this.screen === 'book' && this.doc && this.openTabs.length > 0 && !modalBusy) {
        e.preventDefault();
        e.stopPropagation();
        this.handleTabClose(this.doc.file);
      }
    } else if (k === 's') {
      if (this.canEditDoc && !modalBusy) {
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

  // the current place in a second window: the place travels as the web-nav hash
  // (Tauri opens a real window, the web build a browser tab); unsaved edits stay
  // in the window they were made in, the new one reads the file from disk
  private duplicateWindow() {
    const cur = this.navHistory.current();
    const hash = cur ? encodeWebNavHash(webNavSnapshotFromEntry(cur, this.rootPath)) : '';
    openViewerWindow(hash, () => this.showNotice(getTranslation(this.currentLang).viewer.duplicateWindowFailed));
  }

  private zoomStep(delta: number) {
    // Zoom In / Out move by ZOOM_STEP percent, clamped at the preset bounds;
    // the dropdown menu items stay the fixed preset set (app-blog behavior)
    const min = ZOOM_SCALES[0];
    const max = ZOOM_SCALES[ZOOM_SCALES.length - 1];
    const next = Math.max(min, Math.min(max, this.readerScale + delta * ZOOM_STEP));
    if (next === this.readerScale) return;
    this.readerScale = next;
    this.saveViewParams();
    this.persistFileViewState();
  }

  private zoomTo(pct: number) {
    if (!ZOOM_SCALES.includes(pct)) return;
    this.readerScale = pct;
    this.saveViewParams();
    this.persistFileViewState();
  }

  // view params (zoom + reading width) are stored per file kind, so switching
  // between markdown, tables and binary previews keeps each kind's own settings
  private viewParamsForKind(kind: string): { scale?: number; width?: ReaderWidth } | null {
    try {
      const map = JSON.parse(localStorage.getItem(VIEW_PARAMS_KEY) ?? '{}') as Record<
        string,
        { scale?: number; width?: ReaderWidth }
      >;
      return map[kind] ?? null;
    } catch {
      return null;
    }
  }

  private saveViewParams() {
    // project files keep their view params in the per-file state, not in the
    // per-kind map (which books and previews share)
    if (this.fileStateContext()) return;
    try {
      const map = JSON.parse(localStorage.getItem(VIEW_PARAMS_KEY) ?? '{}') as Record<
        string,
        { scale?: number; width?: ReaderWidth }
      >;
      map[this.activeFileKind] = {
        scale: this.readerScale,
        width: this.viewWidth ?? store.customization.readerWidth,
      };
      localStorage.setItem(VIEW_PARAMS_KEY, JSON.stringify(map));
    } catch {
      // ignore storage quota errors
    }
  }

  // apply the stored params of the file kind that just opened: kinds without
  // an entry fall back to the legacy global zoom and the global width setting;
  // project files are governed by their per-file state instead
  private applyViewParamsForKind() {
    if (this.fileStateContext()) return;
    const params = this.viewParamsForKind(this.activeFileKind);
    const scale = params?.scale;
    this.readerScale = scale !== undefined && ZOOM_SCALES.includes(scale) ? scale : this.legacyZoom;
    const width = params?.width;
    this.viewWidth = width === 'narrow' || width === 'standard' || width === 'wide' ? width : null;
    store.applyReaderWidth(this.viewWidth ?? store.customization.readerWidth ?? 'standard');
  }

  // the reading width is a per-file-kind param: store it for the current kind
  // and apply it without moving the global default the settings panel owns
  private setViewWidth(width: ReaderWidth) {
    this.viewWidth = width;
    store.applyReaderWidth(width);
    this.saveViewParams();
    this.persistFileViewState();
  }

  // per-file state of project files: the library context of the active document
  private fileStateContext(): { libraryId: string; relPath: string } | null {
    const file = this.doc?.file;
    if (!file || !isLibraryDocPath(file)) return null;
    return parseLibraryDocPath(file);
  }

  // applies one stored per-file state: editor mode/options, viewer zoom/width,
  // split-pane position, sync scroll and the converter config
  private applyFileViewState(state: FileViewState) {
    const editor = state.editor;
    if (editor) {
      if (editor.mode === 'view' || editor.mode === 'edit' || editor.mode === 'split') {
        this.mode = editor.mode;
        if (this.activeFileKind === 'convertible-text') {
          this.activeConverterViewMode = editor.mode === 'edit' ? 'raw' : 'converted';
        }
      }
      if (editor.lineNumbers === 'on' || editor.lineNumbers === 'off') {
        this.mdLineNumbers = editor.lineNumbers;
      }
      if (editor.wordWrap === 'on' || editor.wordWrap === 'off') {
        this.mdWordWrap = editor.wordWrap;
      }
    }
    const viewer = state.viewer;
    if (viewer) {
      if (typeof viewer.scale === 'number' && ZOOM_SCALES.includes(viewer.scale)) {
        this.readerScale = viewer.scale;
      }
      if (viewer.width === 'narrow' || viewer.width === 'standard' || viewer.width === 'wide') {
        this.viewWidth = viewer.width;
        store.applyReaderWidth(viewer.width);
      }
    }
    const pane = state.pane;
    if (pane) {
      if (typeof pane.ratio === 'number' && Number.isFinite(pane.ratio)) {
        this.splitRatio = Math.min(0.75, Math.max(0.25, pane.ratio));
      }
      if (typeof pane.swapped === 'boolean') this.splitSwapped = pane.swapped;
      if (typeof pane.scrollSync === 'boolean') this.splitScrollSync = pane.scrollSync;
    }
    const converter = state.converter;
    if (converter && Array.isArray(converter.disabledBuiltins) && Array.isArray(converter.plugins)) {
      this.converterConfig = {
        disabledBuiltins: converter.disabledBuiltins as ConverterConfigState['disabledBuiltins'],
        plugins: converter.plugins as ConverterConfigState['plugins'],
      };
    }
  }

  // records the current effective settings of the active project file in the
  // project's .matan store and remembers it as the last opened file
  private persistFileViewState() {
    const ctx = this.fileStateContext();
    if (!ctx) return;
    setFileState(ctx.libraryId, ctx.relPath, {
      editor: { mode: this.mode, lineNumbers: this.mdLineNumbers, wordWrap: this.mdWordWrap },
      viewer: { scale: this.readerScale, width: this.viewWidth ?? undefined },
      pane: { ratio: this.splitRatio, swapped: this.splitSwapped, scrollSync: this.splitScrollSync },
      converter: {
        disabledBuiltins: [...this.converterConfig.disabledBuiltins],
        plugins: this.converterConfig.plugins.map((plugin) => ({ ...plugin })),
      },
    });
    setLastOpenedFile(ctx.libraryId, ctx.relPath);
  }

  // on opening a project file: the file's own saved state wins, a file without
  // one inherits the previous file's state, and without either the app defaults
  // stay in place; the resolved state is recorded for the next file
  private async applyStoredFileViewState() {
    const ctx = this.fileStateContext();
    if (!ctx) return;
    await ensureFileStates(ctx.libraryId);
    const own = getFileState(ctx.libraryId, ctx.relPath);
    const state = own ?? getPreviousFileState(ctx.libraryId);
    if (state) this.applyFileViewState(state);
    this.persistFileViewState();
  }

  // the last opened chapter is remembered per book (the key carries the stable
  // book key): switching books opens the chapter the reader left in that book,
  // and a key of one book can never open a file of another book
  private lastKey(): string {
    return lastFileKey(this.bookKey);
  }

  private revealShell(): void {
    if (this.bootRevealed) return;
    this.bootRevealed = true;
    this.classList.remove('is-booting');
    this.classList.add('is-boot-ready');
  }

  private async waitForChildUpdates(): Promise<void> {
    if (!this.shadowRoot) return;
    const stack: ShadowRoot[] = [this.shadowRoot];
    const visited = new Set<ShadowRoot>();
    while (stack.length > 0) {
      const root = stack.pop()!;
      if (visited.has(root)) continue;
      visited.add(root);
      const promises: Promise<unknown>[] = [];
      for (const el of root.querySelectorAll('*')) {
        const lit = el as HTMLElement & { updateComplete?: Promise<unknown> };
        if (lit.updateComplete && typeof lit.updateComplete.then === 'function') {
          promises.push(lit.updateComplete.catch(() => {}));
        }
        if (el.shadowRoot && !visited.has(el.shadowRoot)) {
          stack.push(el.shadowRoot);
        }
      }
      if (promises.length > 0) {
        await Promise.all(promises);
      }
    }
  }

  private async settleAndReveal(): Promise<void> {
    try {
      await this.updateComplete;
      await this.waitForChildUpdates();
      await new Promise<void>((resolve) => {
        if (typeof requestAnimationFrame === 'function') {
          requestAnimationFrame(() => resolve());
        } else {
          resolve();
        }
      });
    } finally {
      this.revealShell();
    }
  }

  // the app opens on the start screen: the config gives the books folder and the
  // book the reader was last at, the tiles list the library
  private async init() {
    try {
      try {
        const cfg = await fetchConfig();
        this.webLibrary = Boolean(!isTauri() && cfg.webLibrary);
        this.platform = cfg.platform ?? 'unknown';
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
      const booksReady = this.refreshBooks().catch(() => {});
      const libsReady = !this.webLibrary
        ? this.refreshLibraries(this.activeLibraryId || undefined).catch(() => {})
        : Promise.resolve();
      void this.refreshAiStatus();
      const versionReady = fetchAppVersion().catch(() => '0.0.0');
      const [, , appVersion] = await Promise.all([booksReady, libsReady, versionReady]);
      this.appVersion = appVersion;
      let start = '';
      if (!this.webLibrary) {
        await this.openMdListenerReady;
        // the .md file association: the file the operating system started the app with
        // opens as a document in focus mode, the same route as a file picked with the dialog
        start = (await startupFile().catch(() => null)) || '';
        const [asked, openFiles, updateCheckedAt] = await Promise.all([
          fetchDemoAsked().catch(() => true),
          fetchOpenFiles().catch(() => []),
          fetchUpdateCheck().catch(() => 0),
        ]);
        // the first launch asks once whether to import the demo books of the repository;
        // skip covering an OS-opened file with the prompt so the requested document is visible immediately
        if (!asked && !start) {
          this.demoMode = 'first-launch';
          this.demoOpen = true;
        } else if (asked) {
          void this.maybeAutoCheckDemoUpdates(booksReady, Boolean(start));
        }
        this.openFiles = openFiles;
        // release updates: the version of the running app and the time of the last
        // check come from the shell, GitHub is asked only when a day has passed since
        // that check, so the startup check never runs more than once a day
        this.updateCheckedAt = updateCheckedAt;
        if (Date.now() - this.updateCheckedAt >= DAY_MS) {
          void this.checkForUpdate();
        }
      }
      // a URL that carries a place (a shared link, a duplicated window or the
      // reload of the current one) opens that place, taking precedence over the
      // start-up file; the web build keeps the place in the browser history
      const webSnap = decodeWebNavHash(location.hash);
      if (webSnap) {
        this.navCoordinator.markInitialNav();
        const externalKnown = isTauri() || !this.webLibrary || this.browserLocalFiles.has(webSnap.file);
        if (webSnap.kind === 'external' && externalKnown) {
          await this.documentOpener.openMdFile(webSnap.file, Boolean(webSnap.zen));
        } else if (webSnap.root && (isTauri() || !this.webLibrary || isWebLibraryRoot(webSnap.root))) {
          await this.documentOpener.doOpenBook(webSnap.root, { target: webSnap });
        } else {
          this.navCoordinator.clearInitialNav();
          history.replaceState(null, '', location.pathname + location.search);
          if (this.rootPath) await this.ensureLastBookLoaded();
        }
      } else if (start) {
        await this.documentOpener.openMdFile(start, true);
      } else if (this.rootPath) {
        await this.ensureLastBookLoaded();
      }
    } finally {
      await this.settleAndReveal();
    }
  }

  // the version check: GitHub answers with the latest release of the repository.
  // The day is marked as checked whether the check succeeded or not, so a startup
  // check stays at most once a day and a failed check does not repeat itself; a
  // newer release opens the dialog that leads to the release page
  private async checkForUpdate(opts?: { openModal?: boolean }): Promise<void> {
    if (this.updateChecking) return;
    const openModal = opts?.openModal ?? true;
    this.updateChecking = true;
    try {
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
        if (openModal && !this.aboutOpen) {
          this.updateOpen = true;
        }
      } else {
        this.updateState = 'latest';
      }
    } finally {
      this.updateChecking = false;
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

  private async ensureLastBookLoaded(): Promise<void> {
    if (!this.rootPath || this.toc) return;
    if (this.bookPreloadPromise) {
      await this.bookPreloadPromise;
      return;
    }
    this.bookPreloadPromise = (async () => {
      await this.buildToc();
      const tocForKey = this.toc as Toc | null;
      if (!tocForKey) return;
      this.bookKey = stableBookKey(
        tocForKey.title,
        tocForKey.parts.flatMap((p) => p.chapters.map((c) => c.file))
      );
      migrateLegacyBookKeys({
        rootPath: this.rootPath,
        bookKey: this.bookKey,
        lastKey: this.lastKey(),
        completedKey: this.completedKey(),
        collapsedPartsKey: this.collapsedPartsKey(),
      });
      this.loadCollapsedParts();
      this.loadCollapsedChapters();
      this.loadCompletedChapters();
      this.refreshChapterAnnCounts();
      this.bookmarks = loadBookmarks(this.bookKey);
      const loadedKey = this.bookKey;
      void loadBookPlan(loadedKey, this.webLibrary).then((plan) => {
        if (this.bookKey === loadedKey) this.bookPlan = plan;
      });
    })().finally(() => {
      this.bookPreloadPromise = null;
    });
    await this.bookPreloadPromise;
  }

  // the book the app is pointed at: rebuild the outline and open the chapter the
  // reader left in this book, or its contents; a web deep link or a popstate to
  // another book passes the place to open instead
  private async loadBook(
    openFirstChapter = false,
    target?: { file: string; anchor?: string; line?: number }
  ) {
    this.sidebarTab = 'book';
    this.readingAreaHint = false;
    this.bookOpenForReading = true;
    this.toc = null;
    this.doc = null;
    this.rewriteDiff = null;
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
    this.navCoordinator.cancelPendingSpy();
    this.scrollMemory.resetScrolledSinceNav();
    this.syncNavHistoryState();
    this.setReadProgress(0);
    this.bookMeta = emptyMeta();
    this.bookPlan = emptyBookPlan();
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
    const planBookKey = this.bookKey;
    void loadBookPlan(planBookKey, this.webLibrary).then((plan) => {
      if (this.bookKey === planBookKey) this.bookPlan = plan;
    });
    // this.toc is narrowed to null by the reset above, so the outline is read through
    // a typed local after buildToc has filled it
    const toc = this.toc as Toc | null;
    if (target) {
      const targetChapter = toc?.parts.flatMap((p) => p.chapters).find((c) => c.file === target.file);
      if (targetChapter) void this.documentOpener.doOpen(targetChapter, target.anchor, target.line);
      else void this.documentOpener.doOpenBookFile(target.file, target.anchor, target.line);
    } else {
      const last = localStorage.getItem(this.lastKey());
      const chapter = last && toc ? toc.parts.flatMap((p) => p.chapters).find((c) => c.file === last) : undefined;
      const firstChapter = toc?.parts.flatMap((p) => p.chapters)[0];
      if (chapter) void this.documentOpener.doOpen(chapter);
      else if (openFirstChapter && firstChapter) void this.documentOpener.doOpen(firstChapter);
      else this.documentOpener.openContents();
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
    const pinnedSet = readPinnedBooksSet();
    for (const entry of entries) {
      const [contents, toc, meta] = await Promise.all([
        readBookFile(entry.root, 'contents.md'),
        readBookFile(entry.root, 'toc.yaml'),
        readBookMeta(entry.root),
      ]);
      const source = toc.ok ? toc.content ?? '' : contents.content ?? '';
      const parsedToc = toc.ok ? tocFromYaml(source) : parseContents(source);
      const allChapters = parsedToc.parts.flatMap((part) => part.chapters);
      const chapterFiles = allChapters.map((ch) => ch.file);
      const chapters = chapterFiles.length;
      const tileBookKey = computeBookKey(meta.title, contents.content ?? '', parsedToc, entry.root);
      const doneSet = readCompletedSet(tileBookKey, entry.root);
      const doneChapters = chapterFiles.filter((file) => doneSet.has(file)).length;
      const progressPct = chapters > 0 ? Math.round((doneChapters / chapters) * 100) : 0;
      const lastOpenedAt =
        lastOpenedMap[tileBookKey] ?? lastOpenedMap[entry.root] ?? (entry.current ? Date.now() : 0);
      let lastChapterFile = '';
      try {
        lastChapterFile =
          localStorage.getItem(lastFileKey(tileBookKey)) ??
          localStorage.getItem(lastFileKey(entry.root)) ??
          '';
      } catch {
        lastChapterFile = '';
      }
      const lastChapterLabel = lastChapterFile
        ? allChapters.find((ch) => ch.file === lastChapterFile)?.label ?? ''
        : '';
      const bookmarkCount = loadBookmarks(tileBookKey).length;
      const annotationCount = chapterFiles.reduce(
        (sum, file) => sum + countChapterAnnotations(tileBookKey, entry.root, file),
        0
      );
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
        lastChapterFile: lastChapterLabel ? lastChapterFile : '',
        lastChapterLabel,
        bookmarkCount,
        annotationCount,
        pinned: pinnedSet.has(tileBookKey) || pinnedSet.has(entry.root),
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
      await this.openModalRef.value?.refreshServerLibrary();
    }
  }

  // a book the dialog produced: a downloaded bundle (the library folder it was
  // written into) or a folder the reader pointed at. The dialog closes, the switch
  // goes through the unsaved-changes dialog like any other book switch
  private openFromDialog(root: string) {
    this.bookOpen = false;
    if (root) this.documentOpener.openBook(root);
  }

  // the open chain lives in document-opener.ts; the entry points the gates
  // drive stay as thin delegates
  private openBook(root: string) {
    this.documentOpener.openBook(root);
  }

  private async openCreateBook() {
    if (this.webLibrary) return;
    this.createBookOpen = true;
    await this.updateComplete;
    this.createBookModalRef.value?.reset();
  }

  private async handleBookCreated(detail: BookCreatedDetail) {
    this.createBookOpen = false;
    const a = getTranslation(this.currentLang).authoring;
    if (detail.openSplit) {
      this.setMode('split');
    }
    if (this.dirty) {
      this.documentOpener.setPending({
        chapter: null,
        bookRoot: detail.root,
        openFirstChapter: detail.openSplit,
      });
      this.confirmOpen = true;
      return;
    }
    await this.documentOpener.doOpenBook(detail.root, { openFirstChapter: detail.openSplit });
    this.showNotice(
      a.createBookSuccess
        .replace('{name}', detail.name)
        .replace('{n}', String(detail.written))
    );
  }

  private async openBookBuilder(tab: BookBuilderTab = 'toc') {
    if (this.webLibrary || !this.rootPath) return;
    this.bookBuilderTab = tab;
    this.bookBuilderOpen = true;
    await this.updateComplete;
    await this.builderModalRef.value?.loadFromBook();
  }

  private async handleBookStructureSaved(detail: BookStructureSavedDetail) {
    this.bookBuilderOpen = false;
    const oldKey = this.bookKey;
    clearBookImageCache(this.rootPath);
    this.bookFilesCache = null;
    this.bookCatalog = [];
    this.bookMeta = detail.meta;
    this.bookPlan = detail.plan;
    this.toc = detail.toc;
    this.rootFound = true;
    const newKey = computeBookKey(detail.meta.title, '', detail.toc, this.rootPath);
    migrateBookKeyStorage(oldKey, newKey);
    migrateBookPlanStorage(oldKey, newKey);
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
        void this.documentOpener.doOpenBookFile(this.doc.file);
      }
    }
    this.showNotice(getTranslation(this.currentLang).authoring.structureSaved);
  }

  private handleBuilderOpenChapter(file: string) {
    this.bookBuilderOpen = false;
    const ch = this.toc?.parts.flatMap((p) => p.chapters).find((c) => c.file === file);
    if (ch) this.documentOpener.openDoc(ch);
    else this.documentOpener.openBookFile(file);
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
    if (this.canStashActiveDoc()) {
      this.stashActiveDoc();
    }
    const finishClose = () => {
      const dirtyId = this.firstDirtyTabId();
      if (dirtyId) {
        void (async () => {
          if (this.doc?.file !== dirtyId) {
            await this.focusTabForClose(dirtyId);
          }
          this.documentOpener.setPending({ chapter: null, close: true });
          this.confirmOpen = true;
        })();
        return;
      }
      this.saveScrollPos();
      this.zenMode = false;
      this.rewriteDiff = null;
      this.catalogOpen = false;
      this.clearHoverPreview();
      this.closeMobileOverlays();
      this.screen = 'start';
      void this.refreshBooks();
    };
    // the book's tabs die with the book: close them (confirming dirty ones
    // while the book is still active) before falling back to the start screen
    if (this.closeBookTabs(finishClose)) return;
    finishClose();
  }

  // shelf → reading area without opening a book or a file: the workspace keeps
  // the document the reader left (saved scroll included); with nothing open the
  // pane shows the «open a book or file» hint instead of an empty reader
  private openReadingArea() {
    this.commandPaletteOpen = false;
    this.screen = 'book';
    this.readingAreaHint = !this.doc;
    if (this.doc) void this.scrollAfterLoad();
  }

  // taking a book out of the library list: the files on disk stay, the shell drops
  // the entry; the removal is confirmed in a dialog, and the current book closes
  // first (its unsaved changes go through the same dialog as «Закрыть книгу»)
  private hasMeta(tile: BookTile): boolean {
    return computeHasMeta(tile);
  }

  // the distinct categories of the library, in display form, sorted
  private libraryCategories(): string[] {
    return computeLibraryCategories(this.tiles, this.currentLang);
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

  private setLibraryView(view: LibraryView) {
    if (this.libraryView === view) return;
    this.libraryView = view;
    try {
      localStorage.setItem(LIBRARY_VIEW_KEY, view);
    } catch {
      // ignore storage errors
    }
  }

  private toggleTilePin(bookKey: string) {
    if (!bookKey) return;
    const pinned = togglePinnedBook(bookKey);
    this.tiles = this.tiles.map((tile) => ({
      ...tile,
      pinned: pinned.has(tile.bookKey) || pinned.has(tile.root),
    }));
  }

  private filteredAndSortedTiles(): BookTile[] {
    return computeFilteredAndSortedTiles(this.tiles, {
      filter: this.libraryFilter,
      category: this.libraryCategory,
      status: this.libraryStatus,
      onlyWithNotes: this.libraryOnlyNotes,
      sort: this.librarySort,
      lang: this.currentLang,
    });
  }

  private resetLibraryFilters() {
    this.libraryFilter = '';
    this.libraryCategory = '';
    this.libraryStatus = 'all';
    this.libraryOnlyNotes = false;
  }

  private continueReadingTile(): BookTile | null {
    if (
      this.libraryFilter.trim() ||
      this.libraryCategory ||
      this.libraryStatus !== 'all' ||
      this.libraryOnlyNotes
    ) {
      return null;
    }
    return computeContinueReadingTile(this.tiles);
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
      // the tile's book is going away: its tabs close with it (dirty ones are
      // confirmed while the book is still active), then the removal proceeds
      const proceed = () => {
        if (this.dirty) {
          this.documentOpener.setPending({ chapter: null, close: true, removeRoot: tile.root });
          this.confirmOpen = true;
          return;
        }
        this.saveScrollPos();
        this.screen = 'start';
      };
      if (this.closeBookTabs(proceed)) return;
      proceed();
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

  // Starter books of the repository (folder examples/ holds one book per
  // subfolder): on first launch the answer is kept in settings; on later
  // launches (or when opened from the shelf / settings / command palette) the
  // app inspects the remote archive once, compares installed versions/dates
  // against the local library, and lets the user selectively install or update.
  private readDemoCheckState(): { lastAt: number; lastAppVersion: string } {
    try {
      return {
        lastAt: Number(localStorage.getItem(DEMO_CHECK_AT_KEY) || 0),
        lastAppVersion: localStorage.getItem(DEMO_APP_VERSION_KEY) || '',
      };
    } catch {
      return { lastAt: 0, lastAppVersion: '' };
    }
  }

  private writeDemoCheckState() {
    try {
      localStorage.setItem(DEMO_CHECK_AT_KEY, String(Date.now()));
      localStorage.setItem(DEMO_APP_VERSION_KEY, this.appVersion);
    } catch {
      // ignore storage errors
    }
  }

  private defaultSelectedFromCandidates(candidates: DemoBookCandidate[]): string[] {
    const updates = candidates.filter((c) => c.status === 'update').map((c) => c.name);
    if (updates.length > 0) return updates;
    const anyInstalled = candidates.some((c) => c.status !== 'new');
    if (!anyInstalled) return candidates.map((c) => c.name);
    return [];
  }

  private async maybeAutoCheckDemoUpdates(booksReady: Promise<void>, launchedWithFile: boolean) {
    if (this.webLibrary) return;
    await booksReady;
    if (!this.booksDir || this.tiles.length === 0) return;
    const { lastAt, lastAppVersion } = this.readDemoCheckState();
    const versionChanged = Boolean(this.appVersion && lastAppVersion !== this.appVersion);
    const stale = Date.now() - lastAt >= DAY_MS;
    if (!versionChanged && !stale) return;
    await this.checkDemoBookUpdates({
      silent: true,
      openIfUpdates: !launchedWithFile,
    });
  }

  private async openDemoUpdatesManager() {
    if (this.webLibrary) return;
    this.demoMode = 'manage';
    this.demoKind = 'info';
    this.demoStatus = '';
    this.demoOpen = true;
    await this.checkDemoBookUpdates({ silent: false });
  }

  private async checkDemoBookUpdates(opts?: { silent?: boolean; openIfUpdates?: boolean }) {
    if (this.webLibrary || this.demoChecking || this.demoBusy) return;
    const t = getTranslation(this.currentLang);
    this.demoChecking = true;
    if (!opts?.silent) {
      this.demoKind = 'info';
      this.demoStatus = '';
    }
    try {
      if (this.tiles.length === 0) {
        await this.refreshBooks();
      }
      const bundles = await inspectDemoArchive();
      const candidates = await planDemoBookUpdates(
        bundles,
        this.tiles,
        this.rootPath,
        readBookFile
      );
      this.demoArchiveBundles = bundles;
      this.demoCandidates = candidates;
      this.demoSelected = this.defaultSelectedFromCandidates(candidates);
      const updatesCount = candidates.filter((c) => c.status === 'update').length;
      this.demoUpdatesCount = updatesCount;
      this.writeDemoCheckState();
      if (
        opts?.openIfUpdates &&
        updatesCount > 0 &&
        !this.updateOpen &&
        !this.demoOpen &&
        !this.dirty
      ) {
        this.demoMode = 'manage';
        this.demoKind = 'info';
        this.demoStatus = '';
        this.demoOpen = true;
      }
    } catch (e) {
      if (!opts?.silent) {
        const msg = e instanceof Error ? e.message : String(e);
        this.demoKind = 'error';
        this.demoStatus = t.library.failed.replace('{error}', msg);
      }
    } finally {
      this.demoChecking = false;
    }
  }

  private demoNo() {
    this.demoOpen = false;
    if (this.demoMode === 'first-launch') {
      void setDemoAsked(true);
    }
  }

  private demoToggleSelection(name: string, checked: boolean) {
    const lower = name.toLowerCase();
    const rest = this.demoSelected.filter((item) => item.toLowerCase() !== lower);
    this.demoSelected = checked ? [...rest, name] : rest;
  }

  private demoSelectPreset(preset: 'all' | 'updates') {
    if (preset === 'updates') {
      this.demoSelected = this.demoCandidates
        .filter((c) => c.status === 'update')
        .map((c) => c.name);
      return;
    }
    const allNames = this.demoCandidates.map((c) => c.name);
    const allSelected =
      allNames.length > 0 &&
      allNames.every((n) => this.demoSelected.some((s) => s.toLowerCase() === n.toLowerCase()));
    this.demoSelected = allSelected ? [] : allNames;
  }

  private async demoYes() {
    if (this.demoBusy || this.demoChecking) return;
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
    const wasManage = this.demoMode === 'manage';
    try {
      const progressCb = (done: number, total: number) => {
        this.demoDone = done;
        this.demoTotal = total;
        this.demoStatus = t.library.downloading
          .replace('{done}', String(done))
          .replace('{total}', String(total));
      };
      const books =
        this.demoArchiveBundles.length > 0 && this.demoCandidates.length > 0
          ? await installDemoBooks(this.demoArchiveBundles, this.demoSelected, progressCb)
          : await loadDemoBooks(progressCb);

      await setDemoAsked(true);
      this.writeDemoCheckState();

      for (const b of books) {
        if (b.root) clearBookImageCache(b.root);
      }
      await this.refreshBooks();

      if (this.demoArchiveBundles.length > 0) {
        const refreshedCandidates = await planDemoBookUpdates(
          this.demoArchiveBundles,
          this.tiles,
          this.rootPath,
          readBookFile
        );
        this.demoCandidates = refreshedCandidates;
        this.demoUpdatesCount = refreshedCandidates.filter((c) => c.status === 'update').length;
        this.demoSelected = this.defaultSelectedFromCandidates(refreshedCandidates);
      } else {
        this.demoUpdatesCount = 0;
      }

      // If the currently active book was updated on disk, refresh its caches & view safely
      const updatedFolders = new Set(books.map((b) => b.name.toLowerCase()));
      const currentFolder = this.rootPath ? tileFolderName({ name: '', root: this.rootPath }) : '';
      if (currentFolder && updatedFolders.has(currentFolder)) {
        clearBookImageCache(this.rootPath);
        this.bookFilesCache = null;
        this.bookFilesRoot = '';
        if (this.screen === 'book' && !this.dirty) {
          const target = this.doc && !this.doc.external ? { file: this.doc.file } : undefined;
          await this.loadBook(false, target);
        } else if (this.screen === 'start') {
          await this.buildToc();
        }
      }

      this.demoKind = 'ok';
      const doneMsg = (wasManage ? t.library.demoUpdatedToast : t.library.demoDone).replace(
        '{n}',
        String(books.length)
      );
      this.demoStatus = doneMsg;
      this.demoOpen = false;
      this.showNotice(doneMsg);
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      this.demoKind = 'error';
      this.demoStatus = t.library.failed.replace('{error}', msg);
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
    try {
      walk(parseMarkdownBlocks(source));
    } catch {
      // content the markdown parser rejects: an empty outline is better than
      // a render crash that leaves the whole screen stale
    }
    this.cachedOutlineSource = source;
    this.cachedOutline = items;
    return items;
  }

  // the outline is built from markdown source only: code and converted files
  // have no markdown headings to extract, and feeding their raw text to the
  // markdown parser both crashes on some content and yields nonsense
  private outlineSourceText(): string {
    if (this.activeFileKind !== 'markdown') return '';
    return this.mode === 'edit' ? this.editorValue : this.previewContent;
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
      this.scrollMemory.isProgrammatic ||
      this.scrollMemory.isSuppressed ||
      !this.scrollMemory.scrolledSinceNav
    ) {
      return;
    }

    this.navCoordinator.schedulePendingSpy(idx);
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
      const outlineSource = this.outlineSourceText();
      const item = this.outlineItems(outlineSource)[index];
      const head = this.articleHeadings()?.[index];
      const targetLabel = item?.label || (head?.textContent || '').trim() || this.doc.label;
      const slug = head?.getAttribute('data-slug') || (targetLabel ? headingSlug(targetLabel) : '');
      this.captureDepartureScroll(true, true);
      this.navCoordinator.cancelPendingSpy();
      this.scrollMemory.beginProgrammaticScroll();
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
      this.scrollMemory.beginProgrammaticScroll();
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
        const outlineSource = this.outlineSourceText();
        const item = this.outlineItems(outlineSource)[index];
        if (item?.line) this.editorEl()?.revealLine(item.line);
      }
    } finally {
      this.scrollMemory.endProgrammaticScroll(900);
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

  private canStashActiveDoc(): boolean {
    return Boolean(this.doc && this.canEditDoc);
  }

  private stashActiveDoc() {
    if (!this.doc || !this.canEditDoc) return;
    if (
      (this.closingTabId && this.doc.file === this.closingTabId) ||
      (this.discardStashFile && this.doc.file === this.discardStashFile)
    ) {
      return;
    }
    setTabBuffer(this.tabBuffers, {
      file: this.doc.file,
      label: this.doc.label,
      content: this.editorValue,
      savedContent: this.savedContent,
      dirty: this.dirty,
      external: this.doc.external,
      draft: this.doc.draft,
      localOnly: this.doc.localOnly,
    });
    if (this.doc.draft || this.doc.localOnly) {
      const prev = this.browserLocalFiles.get(this.doc.file);
      this.browserLocalFiles.set(this.doc.file, {
        name: this.doc.label,
        defaultName: prev?.defaultName ?? (this.doc.draft ? this.doc.label : undefined),
        content: this.editorValue,
        savedContent: this.savedContent,
        dirty: this.dirty,
      });
    }
    this.syncTabDirtyIndicators();
  }

  private syncDraftMetadata(content: string) {
    if (!this.doc?.draft) return;
    const existing = this.browserLocalFiles.get(this.doc.file);
    const defaultName = existing?.defaultName ?? this.doc.label;
    const suggested = suggestMarkdownFileName(content, defaultName);
    const dirty = content !== this.savedContent;
    this.browserLocalFiles.set(this.doc.file, {
      name: suggested,
      defaultName,
      content,
      savedContent: this.savedContent,
      dirty,
    });
    if (suggested === this.doc.label) return;
    const docFile = this.doc.file;
    this.doc = { ...this.doc, label: suggested };
    this.openFiles = this.openFiles.map((f) => (f.path === docFile ? { ...f, name: suggested } : f));
  }

  private applyDraftTemplate(body: string) {
    if (!this.doc) return;
    const monaco = this.editorEl()?.getEditor();
    const model = monaco?.getModel();
    if (monaco && model) {
      const range = model.getFullModelRange();
      monaco.executeEdits('draft-template', [{ range, text: body, forceMoveMarkers: true }]);
      const lastLine = model.getLineCount();
      const lastCol = model.getLineMaxColumn(lastLine);
      monaco.setPosition({ lineNumber: lastLine, column: lastCol });
      monaco.focus();
      return;
    }
    this.editorValue = body;
    this.setDirty(body !== this.savedContent);
    this.syncDraftMetadata(body);
    void this.setPreview(body);
    this.focusNewFileEditor();
  }

  private focusNewFileEditor() {
    void this.updateComplete.then(() => {
      requestAnimationFrame(() => this.editorEl()?.focusEditor());
    });
  }

  private async fileContentAndPreview(content: string, missing: boolean, savedContentOverride?: string) {
    const baseline = typeof savedContentOverride === 'string' ? savedContentOverride : content;
    this.rewriteDiff = null;
    this.savedContent = baseline;
    this.editorValue = content;
    this.missing = missing;
    this.justSaved = false;
    if (this.justSavedTimer !== null) {
      window.clearTimeout(this.justSavedTimer);
      this.justSavedTimer = null;
    }
    this.setDirty(content !== baseline);
    // the editor keeps the raw markdown, the preview gets the pictures: a
    // relative image path is read through the file API as a data: URL
    await this.setPreview(content);
  }

  // the library document the editor holds, with the folder holding its file:
  // library images are saved and resolved next to the file, not in the book
  private libraryDocInfo(): { libraryId: string; dir: string } | null {
    const parsed = this.doc ? parseLibraryDocPath(this.doc.file) : null;
    if (!parsed) return null;
    const slash = parsed.relPath.lastIndexOf('/');
    return { libraryId: parsed.libraryId, dir: slash > 0 ? parsed.relPath.slice(0, slash) : '' };
  }

  // a library image as the preview src: a data: URL read through the library
  // API in the desktop shell, the raw library URL in the browser
  private async libraryImageSrc(
    libDoc: { libraryId: string; dir: string },
    src: string,
  ): Promise<string> {
    const rel = libDoc.dir ? `${libDoc.dir}/${src}` : src;
    if (isTauri()) {
      const img = await readLibraryImage(libDoc.libraryId, rel);
      return img.ok && img.content && img.mime ? `data:${img.mime};base64,${img.content}` : '';
    }
    return libraryRawImageUrl(libDoc.libraryId, rel);
  }

  // the preview content is the markdown with every book image resolved; the read
  // is cached per file, so re-opening a chapter costs nothing. A slower image read
  // must not overwrite a preview the reader has already moved to
  private async setPreview(content: string) {
    const libDoc = this.libraryDocInfo();
    const resolved = libDoc
      ? await resolveLibraryImages(content, (src) => this.libraryImageSrc(libDoc, src))
      : await resolveImages(content, this.rootPath);
    if (this.editorValue === content) this.previewContent = resolved;
  }

  // open any book-relative markdown file linked inside prose (e.g. appendix not listed in TOC)
  private openBookFile(file: string, anchor?: string, line?: number, navMeta?: NavMeta) {
    this.documentOpener.openBookFile(file, anchor, line, navMeta);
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
    if (path) void this.documentOpener.openMdFile(path);
  }

  private async handleMdFilePick(e: Event) {
    const input = e.target as HTMLInputElement;
    const files = input.files ? Array.from(input.files) : [];
    input.value = '';
    if (files.length === 0) return;
    await this.documentOpener.openBrowserMdFiles(files);
  }

  private async syncOpenFilesList(
    action: 'add' | 'remove',
    path: string,
    name?: string
  ): Promise<OpenFile[]> {
    if (this.webLibrary || this.browserLocalFiles.has(path)) {
      if (action === 'remove') {
        this.browserLocalFiles.delete(path);
        this.browserSaveHandles.delete(path);
        return this.openFiles.filter((f) => f.path !== path);
      }
      const entryName =
        name ||
        this.browserLocalFiles.get(path)?.name ||
        path.split(/[\\/]/).filter(Boolean).pop() ||
        path;
      return [{ path, name: entryName, missing: false }, ...this.openFiles.filter((f) => f.path !== path)];
    }
    const virtualEntries = this.openFiles.filter(
      (f) => f.path !== path && this.browserLocalFiles.has(f.path)
    );
    const serverList = await changeOpenFile(path, action);
    const serverPaths = new Set(serverList.map((f) => f.path));
    return [...serverList, ...virtualEntries.filter((f) => !serverPaths.has(f.path))];
  }

  private returnToActiveBook() {
    if (!this.toc) return;
    this.sidebarTab = 'book';
    if (this.mobileViewport) this.closeMobileOverlays();
    const last = localStorage.getItem(this.lastKey());
    const chapter = last ? this.toc.parts.flatMap((p) => p.chapters).find((c) => c.file === last) : undefined;
    if (chapter) this.documentOpener.openDoc(chapter);
    else this.documentOpener.openContents();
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
      this.documentOpener.openMdFile(decision.path);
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

  private openLatexBuilder() {
    this.latexController.openBuilder();
  }

  private applyLatexBuilderResult(detail: LatexInsertDetail) {
    this.latexController.applyResult(detail);
  }

  private openChemistryBuilder() {
    this.chemistryBuilderOpen = true;
  }

  private applyChemistryBuilderResult(detail: ChemistryInsertDetail) {
    this.chemistryBuilderOpen = false;
    this.applyToolbarSnippet(detail.fencedMarkdown, '', '');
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
    this.persistFileViewState();
  }

  // the advanced Monaco options config: read it (seeding the commented template
  // when absent), sanitize through the whitelist and keep for the editors
  private async loadEditorOptions() {
    try {
      const lang = this.currentLang === 'ru' ? 'ru' : 'en';
      const { text } = await getEditorOptions();
      const raw = text ?? editorOptionsTemplate(lang);
      this.editorOptionsText = raw;
      this.editorOptions = parseEditorOptionsText(raw, lang).options;
    } catch {
      // an unreadable config keeps the app defaults
    }
  }

  // open the options modal with the freshest text (an external edit of the file
  // is picked up), the modal parses, sanitizes and applies on save
  private async openEditorOptions() {
    try {
      const lang = this.currentLang === 'ru' ? 'ru' : 'en';
      const { text } = await getEditorOptions();
      this.editorOptionsText = text ?? editorOptionsTemplate(lang);
    } catch {
      // keep the text already loaded
    }
    this.editorOptionsModalOpen = true;
  }

  private handleEditorOptionsApply(e: CustomEvent<{ text: string; options: Record<string, unknown> }>) {
    this.editorOptions = e.detail.options;
    void saveEditorOptions(e.detail.text);
  }

  private handleEditorSettings(value: string) {
    if (value === 'line-numbers') this.toggleEditorOption('lineNumbers');
    else if (value === 'word-wrap') this.toggleEditorOption('wordWrap');
    else if (value === 'split-scroll-sync') this.toggleSplitScrollSync();
    else if (value === 'split-swap') this.toggleSplitSwapped();
    else if (value === 'options') void this.openEditorOptions();
  }

  private schedulePreview() {
    if (this.previewTimer !== null) window.clearTimeout(this.previewTimer);
    // live preview re-parses markdown 250ms after the last keystroke: a 100 KB
    // chapter re-rendered on every char would drop frames
    this.previewTimer = window.setTimeout(() => {
      void this.setPreview(this.editorValue);
    }, 250);
  }

  private defaultSaveName(): string {
    if (!this.doc) return 'untitled.md';
    if (this.doc.draft) {
      return suggestMarkdownFileName(this.editorValue, 'untitled.md');
    }
    return splitSaveTarget(this.doc.file).fileName;
  }

  private defaultSaveDirectory(): string {
    const fallback = this.lastSaveDirectory || this.rootPath || this.booksDir || '';
    if (!this.doc) return fallback;
    return splitSaveTarget(this.doc.file, fallback).directory;
  }

  private async save(): Promise<boolean> {
    if (!this.canEditDoc || !this.doc) return false;
    if (!this.dirty && !this.doc.draft) return true;

    // A draft or browser-opened copy chooses target location/name via Save As unless
    // already linked to a writable File System Access API handle.
    if (this.doc.draft || this.doc.localOnly) {
      const handle = this.browserSaveHandles.get(this.doc.file);
      if (handle) {
        const ok = await writeBrowserHandle(handle, this.editorValue);
        if (ok) {
          this.browserLocalFiles.set(this.doc.file, {
            name: this.doc.label,
            content: this.editorValue,
            savedContent: this.editorValue,
            dirty: false,
          });
          await this.fileContentAndPreview(this.editorValue, false);
          this.flashJustSaved();
          this.requestUpdate();
          return true;
        }
        this.browserSaveHandles.delete(this.doc.file);
      }
      return this.saveAs();
    }

    // a book file is written through the root-restricted API, a library file
    // goes through its confined library endpoint, a picked file is written by
    // its absolute path
    const libParsed = isLibraryDocPath(this.doc.file) ? parseLibraryDocPath(this.doc.file) : null;
    const res = libParsed
      ? await writeLibraryFile(libParsed.libraryId, libParsed.relPath, this.editorValue)
      : this.doc.external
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
      if (this.activeFileKind === 'code') {
        this.savedContent = this.editorValue;
        this.setDirty(false);
      } else if (this.activeFileKind === 'convertible-text') {
        this.savedContent = this.editorValue;
        this.setDirty(false);
        await this.runTextConverter(this.doc.label, this.editorValue, this.editorValue.length);
      } else {
        await this.fileContentAndPreview(this.editorValue, false);
      }
      this.flashJustSaved();
      if (libParsed) this.scheduleGitStatusRefresh(libParsed.libraryId);
      this.requestUpdate();
      return true;
    }
    this.showNotice(getTranslation(this.currentLang).viewer.saveFailed);
    return false;
  }

  private async saveAllDirty(): Promise<void> {
    if (this.canStashActiveDoc()) this.stashActiveDoc();
    const t = getTranslation(this.currentLang).viewer;
    const dirtyList = listDirtyTabBuffers(this.tabBuffers);
    if (dirtyList.length === 0) {
      this.showNotice(t.saveAllNone);
      return;
    }

    let savedCount = 0;
    let failedCount = 0;
    let draftNeedingSaveAs: TabDocBuffer | null = null;
    let bookCacheUpdated = false;

    for (const buf of dirtyList) {
      if (buf.draft || buf.localOnly) {
        const handle = this.browserSaveHandles.get(buf.file);
        if (handle) {
          const ok = await writeBrowserHandle(handle, buf.content);
          if (ok) {
            savedCount++;
            this.browserLocalFiles.set(buf.file, {
              name: buf.label,
              content: buf.content,
              savedContent: buf.content,
              dirty: false,
            });
            deleteTabBuffer(this.tabBuffers, buf.file);
            if (this.doc?.file === buf.file) {
              this.savedContent = buf.content;
              this.dirty = false;
            }
            continue;
          }
          this.browserSaveHandles.delete(buf.file);
        }
        if (!draftNeedingSaveAs) draftNeedingSaveAs = buf;
        continue;
      }

      const libParsed = isLibraryDocPath(buf.file) ? parseLibraryDocPath(buf.file) : null;
      const res = libParsed
        ? await writeLibraryFile(libParsed.libraryId, libParsed.relPath, buf.content)
        : buf.external
          ? await writeAny(buf.file, buf.content)
          : await writeFile(buf.file, buf.content);

      if (res.ok) {
        savedCount++;
        if (!buf.external && this.bookFilesCache && this.bookFilesRoot === this.rootPath) {
          const idx = this.bookFilesCache.findIndex((f) => f.file === buf.file);
          if (idx >= 0) {
            this.bookFilesCache[idx] = { ...this.bookFilesCache[idx], content: buf.content };
          } else {
            this.bookFilesCache.push({ file: buf.file, label: buf.label, content: buf.content });
          }
          bookCacheUpdated = true;
        }
        deleteTabBuffer(this.tabBuffers, buf.file);
        if (this.doc?.file === buf.file) {
          this.savedContent = buf.content;
          this.dirty = false;
        }
      } else {
        failedCount++;
      }
    }

    if (bookCacheUpdated && this.bookFilesCache) {
      this.bookRefIndex = buildBookRefIndex(this.bookFilesCache);
      this.knownRefKeys = new Set(this.bookRefIndex.keys());
      this.bookCatalog = buildBookCatalog(this.bookFilesCache);
    }

    this.syncTabDirtyIndicators();
    setDirtyState(this.hasAnyDirtyTab());
    if (savedCount > 0) this.flashJustSaved();

    if (failedCount > 0) {
      this.showNotice(
        t.saveAllFailed.replace('{saved}', String(savedCount)).replace('{failed}', String(failedCount)),
      );
    } else if (savedCount > 0) {
      this.showNotice(t.saveAllDone.replace('{count}', String(savedCount)));
    }

    if (draftNeedingSaveAs) {
      await this.focusTabForClose(draftNeedingSaveAs.file);
      await this.saveAs();
    }
  }

  private async saveAs(): Promise<boolean> {
    if (!this.canEditDoc || !this.doc) return false;
    const t = getTranslation(this.currentLang).viewer;
    const suggestedName = this.defaultSaveName();

    if (isTauri()) {
      const chosenPath = await saveMdFileAs(suggestedName, this.editorValue);
      if (!chosenPath) return false;
      await this.promoteSavedExternalFile(chosenPath, this.editorValue);
      this.flashJustSaved();
      this.showNotice(t.fileSaved);
      this.requestUpdate();
      return true;
    }

    this.saveModalFileName = suggestedName;
    this.saveModalDirectory = this.webLibrary ? '' : this.defaultSaveDirectory();
    this.saveModalBusy = false;
    this.saveModalOpen = true;
    return new Promise<boolean>((resolve) => {
      this.saveModalResolve?.(false);
      this.saveModalResolve = resolve;
    });
  }

  private resolveSaveModal(result: boolean) {
    this.saveModalOpen = false;
    this.saveModalBusy = false;
    const resolve = this.saveModalResolve;
    this.saveModalResolve = null;
    resolve?.(result);
  }

  private promoteActiveDocTab(savedPath: string, fileName: string) {
    const oldPath = this.doc?.file ?? '';
    if (oldPath && oldPath !== savedPath) {
      // The old disk file stays intact, but its dirty memory buffer has been
      // written to the new copy and must not remain as a second dirty tab.
      // An already open destination buffer is replaced by the saved copy too.
      clearReplacedTabBuffers(this.tabBuffers, oldPath, savedPath);
      if (this.discardStashFile === oldPath) this.discardStashFile = null;
    }
    this.openTabs = replaceActiveDocTab(
      this.openTabs,
      oldPath,
      {
        id: savedPath,
        label: fileName,
        path: savedPath,
        kind: 'file',
        dirty: false,
        draft: false,
      },
    );
    this.lastActiveDocFile = savedPath;
  }

  private async promoteSavedExternalFile(savedPath: string, content: string) {
    const oldPath = this.doc?.file ?? '';
    const { fileName } = splitSaveTarget(savedPath);
    const nextId = `md:${savedPath}`;
    if (oldPath && oldPath !== savedPath && /^(local-file|drop|draft):/i.test(oldPath)) {
      this.browserLocalFiles.delete(oldPath);
      this.browserSaveHandles.delete(oldPath);
      this.openFiles = this.openFiles.filter((f) => f.path !== oldPath);
    }
    this.promoteActiveDocTab(savedPath, fileName);
    this.doc = {
      id: nextId,
      label: fileName,
      file: savedPath,
      external: true,
      draft: false,
      localOnly: false,
    };
    this.activeChapterId = nextId;
    this.loadDocAnnotations();
    await this.fileContentAndPreview(content, false);
    this.openFiles = await this.syncOpenFilesList('add', savedPath, fileName);
  }

  private async promoteSavedBrowserFile(
    fileName: string,
    content: string,
    handle?: BrowserFileHandleLike
  ) {
    const cleanName = ensureMarkdownExtension(fileName);
    const key = `local-file:${cleanName}`;
    const oldPath = this.doc?.file ?? '';
    if (oldPath && oldPath !== key && /^(local-file|drop|draft):/i.test(oldPath)) {
      this.browserLocalFiles.delete(oldPath);
      this.browserSaveHandles.delete(oldPath);
      this.openFiles = this.openFiles.filter((f) => f.path !== oldPath);
    }
    this.promoteActiveDocTab(key, cleanName);
    this.browserLocalFiles.set(key, { name: cleanName, content });
    if (handle) {
      this.browserSaveHandles.set(key, handle);
    }
    const nextId = `md:${key}`;
    this.doc = {
      id: nextId,
      label: cleanName,
      file: key,
      external: true,
      draft: false,
      localOnly: true,
    };
    this.activeChapterId = nextId;
    this.loadDocAnnotations();
    await this.fileContentAndPreview(content, false);
    this.openFiles = await this.syncOpenFilesList('add', key, cleanName);
  }

  private async handleSaveToPath(directory: string, fileName: string) {
    if (!this.doc || this.saveModalBusy) return;
    const targetPath = joinSavePath(directory, fileName);
    if (!targetPath) return;
    const t = getTranslation(this.currentLang).viewer;
    this.saveModalBusy = true;
    try {
      const res = await writeAny(targetPath, this.editorValue);
      if (!res.ok) {
        this.saveModalBusy = false;
        this.showNotice(t.saveFailed);
        return;
      }
      const { directory: savedDir } = splitSaveTarget(targetPath);
      if (savedDir) {
        this.lastSaveDirectory = savedDir;
        try {
          localStorage.setItem(LAST_SAVE_DIR_KEY, savedDir);
        } catch {
          // ignore storage errors
        }
      }
      await this.promoteSavedExternalFile(targetPath, this.editorValue);
      this.flashJustSaved();
      this.showNotice(t.fileSaved);
      this.resolveSaveModal(true);
    } catch {
      this.saveModalBusy = false;
      this.showNotice(t.saveFailed);
    }
  }

  private async handleSavePickLocation(fileName: string) {
    if (!this.doc || this.saveModalBusy) return;
    const t = getTranslation(this.currentLang).viewer;
    const cleanName = ensureMarkdownExtension(fileName);
    this.saveModalBusy = true;
    try {
      const picked = await saveWithBrowserPicker(cleanName, this.editorValue);
      if (picked.status === 'saved') {
        await this.promoteSavedBrowserFile(picked.name, this.editorValue, picked.handle);
        this.flashJustSaved();
        this.showNotice(t.fileSaved);
        this.resolveSaveModal(true);
        return;
      }
      if (picked.status === 'cancelled') {
        this.saveModalBusy = false;
        return;
      }
      this.saveModalBusy = false;
      await this.handleSaveDownload(cleanName);
    } catch {
      this.saveModalBusy = false;
      this.showNotice(t.saveFailed);
    }
  }

  private async handleSaveDownload(fileName: string) {
    if (!this.doc || this.saveModalBusy) return;
    const t = getTranslation(this.currentLang).viewer;
    const cleanName = ensureMarkdownExtension(fileName);
    this.saveModalBusy = true;
    try {
      const ok = await saveTextFile(cleanName, this.editorValue);
      if (!ok) {
        this.saveModalBusy = false;
        this.showNotice(t.saveFailed);
        return;
      }
      await this.promoteSavedBrowserFile(cleanName, this.editorValue);
      this.flashJustSaved();
      this.showNotice(t.fileSaved);
      this.resolveSaveModal(true);
    } catch {
      this.saveModalBusy = false;
      this.showNotice(t.saveFailed);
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
      this.aiOpen = false;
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
      this.refBacklinks = buildRefBacklinks(this.bookFilesCache ?? [], key, entry);
      this.refMissingKey = null;
    } else {
      this.refEntry = null;
      this.refBacklinks = [];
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
    this.navCoordinator.cancelPendingSpy();
    this.scrollMemory.beginProgrammaticScroll();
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
        this.scrollMemory.setScrollTop(navMeta.scrollTop, true);
        this.updateReadingProgress();
        this.spyHeadings();
      }
    } finally {
      this.scrollMemory.endProgrammaticScroll(1000);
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

    if (this.doc?.file === file) {
      void this.doJumpInCurrentFile(line, anchor, navMeta);
      return;
    }

    // The bookmark's kind is only presentation metadata. The path determines
    // whether the document belongs to the book or to an external source.
    if (this.isExternalLocation(file)) {
      this.documentOpener.openMdFile(file);
      return;
    }
    if (file === this.contentsFile) {
      this.documentOpener.openContents(anchor, line, navMeta);
      return;
    }
    const chapter = this.toc?.parts.flatMap((p) => p.chapters).find((c) => c.file === file);
    if (chapter) {
      this.documentOpener.openDoc(chapter, anchor, line, navMeta);
      return;
    }
    this.documentOpener.openBookFile(file, anchor, line, navMeta);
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
      case 'code':
        this.applyToolbarSnippet('`', '`', b.codePlaceholder);
        break;
      case 'code-block':
        this.applyToolbarSnippet('\n```\n', '\n```\n', b.codePlaceholder);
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

  // sidebar intents: opening a chapter row or one of its section rows
  private handleSidebarOpenChapter(chapter: TocChapter) {
    if (this.activeChapterId === chapter.id) {
      // re-clicking the active link scrolls the reader back to the top
      this.scrollToTop();
      if (this.mode === 'edit' || this.mode === 'split') this.editorEl()?.revealLine(1);
      return;
    }
    this.documentOpener.openDoc(chapter);
  }

  private handleSidebarOpenSection(detail: { chapter: TocChapter; target?: string; label: string }) {
    const { chapter, target, label } = detail;
    if (this.activeChapterId === chapter.id) {
      if (target) {
        void this.jumpToAnchorInCurrentDoc(target, label);
      }
      return;
    }
    this.documentOpener.openDoc(chapter, target, undefined, { source: 'outline', targetLabel: label });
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
    if (target.kind === 'contents') this.documentOpener.openContents();
    else this.documentOpener.openDoc(target.chapter);
  }

  private handleChecklistToggle(line: number, checked: boolean) {
    if (!this.canEditDoc || !this.doc || this.missing) return;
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

  private handleInlineBlockEdit(detail: {
    target: EditableBlockTarget;
    value: string;
    nextContent: string;
  }) {
    if (!this.canEditDoc || !this.doc || this.missing) return;
    const res = replaceSourceLineRange(this.editorValue, detail.target, detail.value);
    if (!res.ok) return;
    const next = res.next;
    this.editorValue = next;
    this.setDirty(next !== this.savedContent);
    void this.setPreview(next);
    const monaco = this.editorEl()?.getEditor() as
      | {
          getModel?: () => { getFullModelRange?: () => unknown } | null;
          executeEdits?: (source: string, edits: Array<{ range: unknown; text: string }>) => void;
          setValue?: (v: string) => void;
        }
      | null
      | undefined;
    const model = monaco?.getModel?.();
    const fullRange = model?.getFullModelRange?.();
    if (monaco?.executeEdits && fullRange) {
      monaco.executeEdits('inline-block-edit', [{ range: fullRange, text: next }]);
    } else if (monaco?.setValue) {
      monaco.setValue(next);
    }
  }

  private async printDocument() {
    return this.printExportController.printDocument();
  }

  // derived view flags shared by the render fragments (the shell state stays
  // here; the fragments only read these)
  private get showSidebar(): boolean {
    return this.sidebarOpen && !this.zenMode;
  }

  private get showOutline(): boolean {
    return Boolean(this.doc) && this.outlineOpen && !this.zenMode;
  }

  private get showScratchpad(): boolean {
    return Boolean(this.doc) && this.scratchpadOpen && !this.zenMode;
  }

  private get canBrowseBook(): boolean {
    // the book search and catalog belong to the book being read: a restored
    // startup book is not browsable until the reader opens one
    return this.bookSectionOpen && !this.isExternalDoc;
  }

  // study mode and the scratchpad belong to books: a library file carries
  // neither (no toolbar buttons, no study shortcut, palette entries disabled)
  private get isLibraryDoc(): boolean {
    return Boolean(this.doc && isLibraryDocPath(this.doc.file));
  }

  private get canMarkChapter(): boolean {
    return Boolean(this.doc && !this.doc.external && this.doc.id !== 'contents');
  }

  private get canBookmark(): boolean {
    return Boolean(this.doc && !this.doc.external && this.bookKey);
  }

  private get isBookmarked(): boolean {
    return this.canBookmark && this.isCurrentBookmarked();
  }

  private get isCurrentCompleted(): boolean {
    return this.canMarkChapter && this.completedChapters.includes(this.doc!.file);
  }

  render() {
    const t = getTranslation(this.currentLang);
    return html`
      ${this.renderTopbar()}
      ${this.renderBody(t)}
      ${this.renderMobile(t)}
      ${this.renderModals(t)}
      ${this.renderOverlays()}

      <input
        ${ref(this.mdFileInputRef)}
        type="file"
        multiple
        hidden
        @change="${(e: Event) => void this.handleMdFilePick(e)}"
      />

      <app-command-palette
        .open="${this.commandPaletteOpen}"
        .items="${this.commandPaletteOpen ? this.buildCommandPaletteItems(t) : []}"
        @close="${() => (this.commandPaletteOpen = false)}"
      ></app-command-palette>
    `;
  }

  // the topbar binding: state down, intents up (see viewer-topbar)
  private renderTopbar() {
    return html`
      <viewer-topbar
        .lang="${this.currentLang}"
        .screen="${this.screen}"
        .mobile="${this.mobileViewport}"
        .mobileMenuOpen="${this.mobileMenuOpen}"
        .showSidebar="${this.showSidebar}"
        .showOutline="${this.showOutline}"
        .whiteboardOpen="${this.whiteboardOpen}"
        .scratchpadOpen="${this.scratchpadOpen}"
        .aiOpen="${this.aiOpen}"
        .aiReady="${getAiReadiness(store.getAiConfig(), this.aiServerStatus) === 'ready'}"
        .hasDoc="${Boolean(this.doc)}"
        .zenMode="${this.zenMode}"
        .mode="${this.mode}"
        .commandPaletteOpen="${this.commandPaletteOpen}"
        .webLibrary="${this.webLibrary}"
        .canEdit="${this.canEditDoc}"
        .isDraft="${Boolean(this.doc?.draft)}"
        .booksDir="${this.booksDir}"
        .rootPath="${this.rootPath}"
        .bookTitle="${this.toc?.title ?? ''}"
        .bookOpen="${this.bookSectionOpen}"
        .externalDoc="${this.isExternalDoc}"
        .docLabel="${this.doc?.label ?? ''}"
        .docFile="${this.docLocationLabel()}"
        .missing="${this.missing}"
        .dirty="${this.dirty}"
        .justSaved="${this.justSaved}"
        .navCanBack="${this.navCanBack}"
        .navCanForward="${this.navCanForward}"
        .navBackLabel="${this.navBackLabel}"
        .navForwardLabel="${this.navForwardLabel}"
        .canBrowseBook="${this.canBrowseBook}"
        .updateAvailable="${this.updateState === 'new'}"
        @toggle-sidebar="${() => this.toggleSidebar()}"
        @toggle-outline="${() => this.toggleOutline()}"
        @toggle-zen="${() => this.toggleZenMode()}"
        @toggle-scratchpad="${() => this.toggleScratchpad()}"
        @toggle-ai="${() => this.toggleAi()}"
        @toggle-whiteboard="${() => this.toggleWhiteboard()}"
        @toggle-catalog="${() => this.toggleCatalog()}"
        @toggle-study="${() => this.toggleStudyMode()}"
        @toggle-mobile-menu="${() => this.toggleMobileMenu()}"
        @toggle-command-palette="${() => (this.commandPaletteOpen = !this.commandPaletteOpen)}"
        @open-shortcuts="${() => (this.shortcutsOpen = true)}"
        @set-reader-width="${(e: CustomEvent<{ width: ReaderWidth }>) => this.setViewWidth(e.detail.width)}"
        @save="${() => void this.save()}"
        @save-as="${() => void this.saveAs()}"
        @go-back="${() => this.goHistory('back')}"
        @go-forward="${() => this.goHistory('forward')}"
        @new-file="${() => this.documentOpener.createNewFile()}"
        @duplicate-window="${() => this.duplicateWindow()}"
        @open-file="${() => void this.pickMdFile()}"
        @open-book="${() => void this.openBookDialog()}"
        @close-book="${() => this.closeBook()}"
        @book-search="${() => void this.openBookSearch()}"

        @print="${() => void this.printDocument()}"
        @export-html="${() => void this.handleExportHtml()}"
        @export-latex="${() => this.handleExportLatex()}"
        @export-zip="${() => void this.handleExportZip()}"
        @import-pandoc="${() => void this.pandocController.openImport()}"
        @export-pandoc="${() => void this.pandocController.openExport()}"
        @start-slides="${() => { if (this.doc) this.slidesOpen = true; }}"
        @open-about="${() => (this.aboutOpen = true)}"
        @open-settings="${() => {
          this.settingsOpen = true;
          if (!this.webLibrary) void this.pandocController.refreshStatus();
        }}"
      ></viewer-topbar>
    `;
  }

  // the body: the book screen (sidebar + reader + rails + catalog) or the start
  // screen (web welcome or the local library shelf)
  private renderBody(t: TranslationType) {
    const outlineSource = this.outlineSourceText();
    const outline = this.outlineItems(outlineSource);
    const hasOutline = outline.length > 0;
    const activeRailTab: 'outline' | 'notes' | 'bookmarks' =
      this.railTab === 'bookmarks'
        ? 'bookmarks'
        : this.railTab === 'notes' || !hasOutline
          ? 'notes'
          : 'outline';
    // the scroll-spy section key of the active chapter, for the sidebar's rows
    const activeChapter =
      this.toc?.parts.flatMap((p) => p.chapters).find((ch) => ch.id === this.activeChapterId) ?? null;
    const sidebarActiveSectionKey = activeChapter ? this.activeSectionKey(activeChapter) : null;
    // the library panel is either the lazy tree (folders the reader opened) or
    // the server-side search results, depending on the name filter
    const libraryFilterActive = this.fileLibraryFilter.trim().length > 0;
    const librarySearchRows = libraryFilterActive
      ? buildSearchLibraryRows(this.librarySearch?.matches ?? [])
      : null;
    const libraryRows = librarySearchRows
      ? librarySearchRows.rows
      : buildLazyLibraryRows(this.libraryNodes, this.libraryLoadedDirs, new Set(this.libraryCollapsedDirs))
          .rows;
    const libraryMatchCount = librarySearchRows ? librarySearchRows.matchCount : 0;
    return html`
      <div class="body ${this.resizingKind ? 'is-resizing' : ''}">
        <!-- the book screen is sidebar + reader; the start screen replaces the
             whole body with the library tiles -->
        ${this.screen === 'book'
          ? html`
        ${this.showSidebar
          ? html`
        <viewer-sidebar
          .lang="${this.currentLang}"
          .externalDoc="${this.isExternalDoc}"
          .webLibrary="${this.webLibrary}"
          .platform="${this.platform}"
          .rootPath="${this.rootPath}"
          .rootFound="${this.rootFound}"
          .canChooseRoot="${this.canChooseRoot}"
          .contentsFile="${this.contentsFile}"
          .toc="${this.toc}"
          .bookTitle="${this.toc?.title ?? ''}"
          .activeChapterId="${this.activeChapterId}"
          .activeSectionKey="${sidebarActiveSectionKey}"
          .filter="${this.tocFilter}"
          .collapsedParts="${this.collapsedParts}"
          .collapsedChapters="${this.collapsedChapters}"
          .completedChapters="${this.completedChapters}"
          .chapterAnnCounts="${this.chapterAnnCounts}"
          .openFiles="${this.openFiles}"
          .filesCollapsed="${this.filesCollapsed}"
          .activeTab="${this.sidebarTab}"
          .lintIssues="${this.lintIssues}"
          .lintScanning="${this.lintScanning}"
          .lintScopeLabel="${this.lintScopeLabel}"
          .docFile="${this.docLocationLabel()}"
          .hasActiveBook="${this.hasActiveBook}"
          .bookSectionOpen="${this.bookSectionOpen}"
          .mobile="${this.mobileViewport}"
          .libraries="${this.libraries}"
          .activeLibraryId="${this.activeLibraryId}"
          .libraryRows="${libraryRows}"
          .libraryMatchCount="${libraryMatchCount}"
          .libraryFilter="${this.fileLibraryFilter}"
          .libraryLoading="${this.libraryLoading}"
          .libraryLoadingDirs="${[...this.libraryLoadingDirs]}"
          .libraryTruncatedDirs="${[...this.libraryTruncatedDirs]}"
          .librarySearchTruncated="${this.librarySearch?.truncated ?? false}"
          .libraryTotalFiles="${this.libraryTotalFiles}"
          .customPluginExts="${this.customPluginExtList}"
          .libraryNewFileDialog="${this.libraryNewFileDialog ? { dir: this.libraryNewFileDialog.dir, kind: this.libraryNewFileDialog.kind } : null}"
          .libraryNewFileError="${this.libraryNewFileError}"
          .libraryRenameDialog="${this.libraryRenameDialog}"
          .libraryRenameError="${this.libraryRenameError}"
          .libraryMoveError="${this.libraryMoveError}"
          .libraryMoveErrorSeq="${this.libraryMoveErrorSeq}"
          .hasCompareSelected="${Boolean(this.compareAnchorRef)}"
          .compareSelectedPath="${this.compareAnchorRef?.path ?? ''}"
          .libraryInfoOpen="${this.libraryInfoOpen}"
          .librarySelectedPath="${this.librarySelectedPath}"
          .librarySelectedMeta="${this.librarySelectedMeta}"
          .librarySelectedMetaLoading="${this.librarySelectedMetaLoading}"
          .gitIsRepo="${Boolean(this.gitStatus?.isRepo)}"
          .gitDirtyCount="${this.gitStatus?.dirtyCount ?? 0}"
          .gitAheadCount="${this.gitStatus?.ahead ?? 0}"
          .gitFileStatuses="${this.gitStatus?.isRepo ? buildGitStatusMaps(this.gitStatus.files).fileStatuses : null}"
          .gitDirChanges="${this.gitStatus?.isRepo ? buildGitStatusMaps(this.gitStatus.files).dirChanges : null}"
          @lib-git-open="${(e: CustomEvent<{ id?: string }>) => void this.openGitModal(e.detail?.id)}"
          @lib-git-diff="${(e: CustomEvent<{ libraryId: string; path: string }>) =>
            void this.openGitDiffForFile(e.detail.libraryId, e.detail.path)}"
          @lib-info-toggle="${() => this.libraryController.toggleInfoPanel()}"
          @lib-info-open="${() => this.libraryController.toggleInfoPanel(true)}"
          @lib-info-close="${() => this.libraryController.toggleInfoPanel(false)}"
          @lib-select-entry="${(e: CustomEvent<{ libraryId: string; path: string; name: string; kind: 'file' | 'dir' | 'root'; size: number; mtimeMs: number; ext: string }>) =>
            this.libraryController.selectEntry(e.detail)}"
          @set-sidebar-tab="${(e: CustomEvent<{ tab: 'book' | 'libraries' | 'files' | 'problems' }>) => this.setSidebarTab(e.detail.tab)}"
          @lint-refresh="${() => void this.runBookLint()}"
          @fix-numbering="${(e: CustomEvent<{ file: string }>) =>
            void this.lintController.fixNumbering(e.detail.file)}"
          @jump-issue="${(e: CustomEvent<JumpIssueDetail>) => void this.handleJumpIssue(e.detail)}"
          @new-file="${() => this.documentOpener.createNewFile()}"
          @open-file="${() => void this.pickMdFile()}"
          @open-book="${() => void this.openBookDialog()}"
          @close-mobile="${() => this.closeMobileOverlays()}"
          @toggle-files="${() => this.toggleFilesCollapsed()}"
          @open-md-file="${(e: CustomEvent<{ path: string }>) => this.documentOpener.openMdFile(e.detail.path)}"
          @remove-file="${(e: CustomEvent<{ path: string }>) => void this.removeOpenFile(e.detail.path)}"
          @return-to-book="${() => this.returnToActiveBook()}"
          @open-contents="${() => this.documentOpener.openContents()}"
          @open-builder="${() => void this.openBookBuilder('toc')}"
          @choose-root="${() => this.chooseRoot()}"
          @filter-change="${(e: CustomEvent<{ value: string }>) => (this.tocFilter = e.detail.value)}"
          @toggle-part="${(e: CustomEvent<{ label: string }>) => this.togglePart(e.detail.label)}"
          @toggle-chapter="${(e: CustomEvent<{ id: string }>) => this.toggleChapterCollapsed(e.detail.id)}"
          @open-chapter="${(e: CustomEvent<{ chapter: TocChapter }>) => this.handleSidebarOpenChapter(e.detail.chapter)}"
          @open-section="${(e: CustomEvent<{ chapter: TocChapter; target?: string; label: string }>) => this.handleSidebarOpenSection(e.detail)}"
          @lib-add="${() => {
            this.libraryDialogEditing = null;
            this.libraryDialogError = '';
            this.libraryDialogOpen = true;
          }}"
          @lib-edit="${(e: CustomEvent<{ library: FileLibrary }>) => {
            this.libraryDialogEditing = e.detail.library;
            this.libraryDialogError = '';
            this.libraryDialogOpen = true;
          }}"
          @lib-remove="${(e: CustomEvent<{ id: string }>) => this.requestRemoveLibrary(e.detail.id)}"
          @lib-select="${(e: CustomEvent<{ id: string }>) => void this.handleSelectLibrary(e.detail.id)}"
          @lib-refresh="${(e: CustomEvent<{ id: string }>) => void this.refreshLibrary(e.detail.id)}"
          @lib-collapse-all="${() => this.libraryController.collapseAllDirs(this.activeLibraryId)}"
          @lib-filter="${(e: CustomEvent<{ value: string }>) => this.handleLibraryFilter(e.detail.value)}"
          @lib-toggle-dir="${(e: CustomEvent<{ libraryId: string; path: string }>) =>
            this.handleToggleLibraryDir(e.detail.libraryId, e.detail.path)}"
          @lib-open-file="${(e: CustomEvent<{ libraryId: string; relPath: string; name: string; size: number }>) =>
            void this.openLibraryFile(e.detail.libraryId, e.detail.relPath, e.detail.name, e.detail.size)}"
          @lib-dir-refresh="${(e: CustomEvent<{ libraryId: string; path: string }>) =>
            void this.ensureLibraryDirLoaded(e.detail.libraryId, e.detail.path, true)}"
          @lib-dir-open="${(e: CustomEvent<{ libraryId: string; path: string }>) =>
            void this.handleLibraryDirOpen(e.detail.libraryId, e.detail.path)}"
          @lib-file-reveal="${(e: CustomEvent<{ libraryId: string; path: string }>) =>
            void this.handleLibraryFileReveal(e.detail.libraryId, e.detail.path)}"
          @lib-new-file-open="${(e: CustomEvent<{ libraryId: string; dir: string }>) =>
            this.handleLibraryNewOpen(e.detail.libraryId, e.detail.dir, 'file')}"
          @lib-new-folder-open="${(e: CustomEvent<{ libraryId: string; dir: string }>) =>
            this.handleLibraryNewOpen(e.detail.libraryId, e.detail.dir, 'folder')}"
          @lib-new-file-submit="${(e: CustomEvent<{ name: string }>) =>
            void this.handleLibraryNewFileSubmit(e.detail.name)}"
          @lib-new-file-cancel="${() => this.handleLibraryNewFileCancel()}"
          @lib-rename-open="${(e: CustomEvent<{ libraryId: string; path: string; name: string; kind: 'file' | 'dir' }>) =>
            this.handleLibraryRenameOpen(e.detail.libraryId, e.detail.path, e.detail.name, e.detail.kind)}"
          @lib-rename-submit="${(e: CustomEvent<{ name: string }>) =>
            void this.handleLibraryRenameSubmit(e.detail.name)}"
          @lib-rename-cancel="${() => this.handleLibraryRenameCancel()}"
          @lib-move="${(e: CustomEvent<{ libraryId: string; from: string; dir: string }>) =>
            void this.handleLibraryMove(e.detail.libraryId, e.detail.from, e.detail.dir)}"
          @lib-delete-request="${(e: CustomEvent<{ libraryId: string; path: string; name: string; permanent: boolean }>) =>
            this.requestRemoveFile(e.detail.libraryId, e.detail.path, e.detail.name, e.detail.permanent)}"
          @lib-compare-current="${(e: CustomEvent<{ libraryId: string; path: string; name: string }>) =>
            this.openCompareLibraryWithCurrent(e.detail.libraryId, e.detail.path, e.detail.name)}"
          @lib-compare-select="${(e: CustomEvent<{ libraryId: string; path: string; name: string }>) =>
            this.selectLibraryFileForCompare(e.detail.libraryId, e.detail.path, e.detail.name)}"
          @lib-compare-with-selected="${(e: CustomEvent<{ libraryId: string; path: string; name: string }>) =>
            this.openCompareLibraryWithSelected(e.detail.libraryId, e.detail.path, e.detail.name)}"
          @lib-compare-clear="${() => { this.compareAnchorRef = null; }}"
        ></viewer-sidebar>
        <div
          class="resizer is-sidebar ${this.resizingKind === 'sidebar' ? 'is-dragging' : ''}"
          role="separator"
          aria-orientation="vertical"
          @pointerdown="${(e: PointerEvent) => this.startResize('sidebar', e)}"
        ></div>
        `
          : ''}

        <main
          class="content ${this.mode === 'split' ? 'is-split' : ''} ${this.mode === 'split' && this.splitSwapped ? 'is-split-swapped' : ''} ${this.zenMode ? 'is-zen' : ''} ${this.showScratchpad
            ? `has-scratchpad is-sp-${this.mobileViewport ? 'bottom' : this.scratchpadDock}`
            : ''}"
        >
          <div class="workspace-main">
            <viewer-tabs-bar
              .tabs="${this.openTabs}"
              .activeId="${this.doc?.file ?? ''}"
              .lang="${this.currentLang}"
              .libraries="${this.libraries}"
              .hasCompareSelected="${Boolean(this.compareAnchorRef)}"
              .compareSelectedId="${this.compareAnchorRef?.id ?? ''}"
              @tab-select="${(e: CustomEvent<{ id: string }>) => this.handleTabSelect(e.detail.id)}"
              @tab-pin="${(e: CustomEvent<{ id: string }>) => this.pinTab(e.detail.id)}"
              @tab-close="${(e: CustomEvent<{ id: string }>) => this.handleTabClose(e.detail.id)}"
              @tab-close-batch="${(e: CustomEvent<TabCloseBatchDetail>) =>
                this.handleTabCloseBatch(e.detail.ids)}"
              @tab-reorder="${(e: CustomEvent<TabReorderDetail>) => this.handleTabReorder(e.detail)}"
              @tab-compare-current="${(e: CustomEvent<{ id: string }>) => this.openCompareTabWithCurrent(e.detail.id)}"
              @tab-compare-select="${(e: CustomEvent<{ id: string }>) => this.selectTabForCompare(e.detail.id)}"
              @tab-compare-clear="${() => { this.compareAnchorRef = null; }}"
              @tab-compare-with-selected="${(e: CustomEvent<{ id: string }>) => this.openCompareTabWithSelected(e.detail.id)}"
            ></viewer-tabs-bar>
            <div
              class="workspace-panes"
              @pointerdown="${() => this.pinActiveTab()}"
              @wheel="${() => {
                if (Boolean(store.customization.pinTabOnScroll)) this.pinActiveTab();
              }}"
              @touchmove="${() => {
                if (Boolean(store.customization.pinTabOnScroll)) this.pinActiveTab();
              }}"
              @focusin="${() => {
                if (!this.scrollMemory.isProgrammatic && !this.scrollMemory.isSuppressed) {
                  this.pinActiveTab();
                }
              }}"
            >
              ${!this.doc
                ? html`
                    <viewer-empty-workspace
                      .lang="${this.currentLang}"
                      .recentItems="${this.buildEmptyWorkspaceRecentItems()}"
                      @open-file="${() => void this.openBookDialog()}"
                      @new-file="${() => this.documentOpener.createNewFile()}"
                      @open-command-palette="${() => {
                        this.commandPaletteOpen = true;
                      }}"
                      @open-recent="${(e: CustomEvent<{ item: EmptyWorkspaceRecentItem }>) =>
                        this.handleEmptyWorkspaceOpenRecent(e.detail.item)}"
                    ></viewer-empty-workspace>
                  `
                : this.activeFileKind === 'image'
                ? this.renderImageShell()
                : this.activeFileKind === 'code'
                  ? html`<div class="editor-pane">${this.renderEditor()}</div>`
                  : this.activeFileKind === 'convertible-text'
                    ? html`
                        <div class="unified-file-pane">
                          ${this.activeConverterViewMode === 'raw' || this.mode === 'edit'
                            ? html`<div class="editor-pane">${this.renderEditor()}</div>`
                            : this.mode === 'split'
                              ? html`
                                  <div class="unified-file-split">
                                    <div class="editor-pane">${this.renderEditor()}</div>
                                    <div
                                      class="resizer is-split ${this.resizingKind === 'split' ? 'is-dragging' : ''}"
                                      role="separator"
                                      aria-orientation="vertical"
                                      @pointerdown="${(e: PointerEvent) => this.startResize('split', e)}"
                                    ></div>
                                    ${this.renderPreviewShell(t)}
                                  </div>
                                `
                              : ['.csv', '.tsv'].includes(fileExtension(this.doc?.label ?? this.doc?.file ?? ''))
                                ? html`
                                    <div class="csv-editor-pane">
                                      <viewer-csv-editor
                                        .content="${this.editorValue}"
                                        .extension="${fileExtension(this.doc?.label ?? this.doc?.file ?? '') || '.csv'}"
                                        .fileName="${this.doc?.label ?? 'table.csv'}"
                                        .lang="${this.currentLang}"
                                        @csv-save="${(e: CustomEvent<CsvSaveDetail>) => void this.handleCsvSave(e.detail)}"
                                      ></viewer-csv-editor>
                                    </div>
                                  `
                                : this.renderPreviewShell(t)}
                        </div>
                      `
                    : this.activeFileKind === 'convertible-binary' || this.activeFileKind === 'binary'
                      ? this.renderBinaryShell()
                      : this.mode === 'view'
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
            ${this.showScratchpad && this.scratchpadDock === 'bottom' && !this.mobileViewport
              ? this.renderScratchpadDrawer(t)
              : ''}
            ${this.aiOpen && !this.zenMode && this.aiDock === 'bottom' && !this.mobileViewport
              ? this.renderAiDrawer(t, 'bottom')
              : ''}
          </div>
          ${this.showScratchpad && (this.scratchpadDock === 'side' || this.mobileViewport)
            ? this.renderScratchpadDrawer(t)
            : ''}
          ${this.aiOpen && (!this.zenMode || this.mobileViewport) && (this.aiDock === 'side' || this.mobileViewport)
            ? this.renderAiDrawer(t, this.mobileViewport ? 'bottom' : 'side')
            : ''}
          ${this.showOutline
            ? html`
                <div
                  class="resizer is-outline ${this.resizingKind === 'outline' ? 'is-dragging' : ''}"
                  role="separator"
                  aria-orientation="vertical"
                  @pointerdown="${(e: PointerEvent) => this.startResize('outline', e)}"
                ></div>
                <viewer-rail
                  .lang="${this.currentLang}"
                  .activeTab="${activeRailTab}"
                  .hasOutline="${hasOutline}"
                  .outlineItems="${outline}"
                  .activeHeadingIndex="${this.activeHeadingIndex}"
                  .annotations="${this.docAnnotations}"
                  .notesSearch="${this.notesSearch}"
                  .notesCategoryFilter="${this.notesCategoryFilter}"
                  .bookmarks="${this.bookmarks}"
                  .readingMinutes="${this.getDocumentStats(this.statsSource()).readingMinutes}"
                  .wordCount="${this.getDocumentStats(this.statsSource()).words}"
                  @close="${() => {
                    if (this.mobileViewport) this.closeMobileOverlays();
                    else this.toggleOutline();
                  }}"
                  @set-tab="${(e: CustomEvent<{ tab: 'outline' | 'notes' | 'bookmarks' }>) => (this.railTab = e.detail.tab)}"
                  @notes-search="${(e: CustomEvent<{ value: string }>) => (this.notesSearch = e.detail.value)}"
                  @notes-clear="${() => (this.notesSearch = '')}"
                  @notes-category="${(e: CustomEvent<{ cat: 'all' | 'note' | 'important' | 'question' }>) => (this.notesCategoryFilter = e.detail.cat)}"
                  @notes-reset="${() => {
                    this.notesSearch = '';
                    this.notesCategoryFilter = 'all';
                  }}"
                  @expand-notes="${() => this.expandAllNotes()}"
                  @collapse-notes="${() => this.collapseAllNotes()}"
                  @jump-heading="${(e: CustomEvent<{ index: number }>) => void this.scrollToHeading(e.detail.index, true)}"
                  @jump-annotation="${(e: CustomEvent<{ annotation: TextAnnotation }>) => this.jumpToAnnotation(e.detail.annotation)}"
                  @edit-annotation="${(e: CustomEvent<{ annotation: TextAnnotation }>) => void this.openAnnotationEditor(e.detail.annotation)}"
                  @delete-annotation="${(e: CustomEvent<{ id: string }>) => this.deleteAnnotation(e.detail.id)}"
                  @jump-bookmark="${(e: CustomEvent<{ bookmark: BookBookmark }>) => this.jumpToBookmark(e.detail.bookmark)}"
                  @delete-bookmark="${(e: CustomEvent<{ id: string }>) => this.deleteBookmark(e.detail.id)}"
                  @reorder-bookmark="${(e: CustomEvent<BookmarkReorderDetail>) => this.handleBookmarkReorder(e.detail)}"
                  @export-notes="${() => void this.exportStudyNotes()}"
                ></viewer-rail>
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
                  @catalog-graph="${(e: CustomEvent<{ filterFile: string }>) =>
                    void this.openTheoremGraph(e.detail.filterFile)}"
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
                        .totalTileCount="${this.tiles.length}"
                        .libraryFilter="${this.libraryFilter}"
                        .librarySort="${this.librarySort}"
                        .libraryView="${this.libraryView}"
                        .libraryCategory="${this.libraryCategory}"
                        .libraryStatus="${this.libraryStatus}"
                        .libraryOnlyNotes="${this.libraryOnlyNotes}"
                        .booksWithNotesCount="${computeBooksWithNotesCount(this.tiles)}"
                        .statusCounts="${computeLibraryStatusCounts(this.tiles)}"
                        .continueTile="${this.continueReadingTile()}"
                        .categories="${this.libraryCategories()}"
                        .appVersion="${this.appVersion}"
                        @open-library="${() => void this.openBookDialog()}"
                        @new-file="${() => this.documentOpener.createNewFile()}"
                        @open-reading-area="${() => this.openReadingArea()}"
                        @upload-zip="${(e: CustomEvent<{ file: File }>) => void this.handleWebZipFile(e.detail.file)}"
                        @open-book="${(e: CustomEvent<{ root: string }>) => this.documentOpener.openBook(e.detail.root)}"
                        @remove-tile="${(e: CustomEvent<{ tile: WelcomeBookTile }>) => {
                          const match = this.tiles.find((x) => x.root === e.detail.tile.root);
                          if (match) this.removeTile(match);
                        }}"
                        @toggle-pin="${(e: CustomEvent<{ tile: WelcomeBookTile }>) => {
                          const match = this.tiles.find((x) => x.root === e.detail.tile.root);
                          if (match) this.toggleTilePin(match.bookKey || match.root);
                        }}"
                        @open-meta="${(e: CustomEvent<{ tile: WelcomeBookTile }>) => {
                          const match = this.tiles.find((x) => x.root === e.detail.tile.root);
                          if (match) this.openMeta(match);
                        }}"
                        @preview-cover="${(e: CustomEvent<{ src: string; alt: string }>) => {
                          this.lightbox = { src: e.detail.src, alt: e.detail.alt, cover: true };
                        }}"
                        @filter-change="${(e: CustomEvent<{ value: string }>) => {
                          this.libraryFilter = e.detail.value;
                        }}"
                        @sort-change="${(e: CustomEvent<{ sort: LibrarySort }>) =>
                          this.setLibrarySort(e.detail.sort)}"
                        @view-change="${(e: CustomEvent<{ view: LibraryView }>) =>
                          this.setLibraryView(e.detail.view)}"
                        @category-change="${(e: CustomEvent<{ category: string }>) => {
                          this.libraryCategory = e.detail.category;
                        }}"
                        @status-change="${(e: CustomEvent<{ status: LibraryStatus }>) => {
                          this.libraryStatus = e.detail.status;
                        }}"
                        @notes-filter-toggle="${() => {
                          this.libraryOnlyNotes = !this.libraryOnlyNotes;
                        }}"
                        @reset-filters="${() => this.resetLibraryFilters()}"
                        @open-about="${() => (this.aboutOpen = true)}"
                      ></viewer-web-welcome>
                    `
                  : html`
                      <viewer-library-shelf
                        .lang="${this.currentLang}"
                        .tiles="${this.filteredAndSortedTiles()}"
                        .tileCount="${this.tiles.length}"
                        .categories="${this.libraryCategories()}"
                        .libraryFilter="${this.libraryFilter}"
                        .librarySort="${this.librarySort}"
                        .libraryView="${this.libraryView}"
                        .libraryCategory="${this.libraryCategory}"
                        .libraryStatus="${this.libraryStatus}"
                        .libraryOnlyNotes="${this.libraryOnlyNotes}"
                        .booksWithNotesCount="${computeBooksWithNotesCount(this.tiles)}"
                        .statusCounts="${computeLibraryStatusCounts(this.tiles)}"
                        .continueTile="${this.continueReadingTile()}"
                        .demoUpdatesCount="${this.demoUpdatesCount}"
                        .demoChecking="${this.demoChecking}"
                        @filter-change="${(e: CustomEvent<{ value: string }>) => (this.libraryFilter = e.detail.value)}"
                        @filter-clear="${() => (this.libraryFilter = '')}"
                        @sort-change="${(e: CustomEvent<{ sort: LibrarySort }>) =>
                          this.setLibrarySort(e.detail.sort)}"
                        @view-change="${(e: CustomEvent<{ view: LibraryView }>) =>
                          this.setLibraryView(e.detail.view)}"
                        @category-change="${(e: CustomEvent<{ category: string }>) => {
                          this.libraryCategory = e.detail.category;
                        }}"
                        @status-change="${(e: CustomEvent<{ status: LibraryStatus }>) => {
                          this.libraryStatus = e.detail.status;
                        }}"
                        @notes-filter-toggle="${() => {
                          this.libraryOnlyNotes = !this.libraryOnlyNotes;
                        }}"
                        @reset-filters="${() => this.resetLibraryFilters()}"
                        @open-book="${(e: CustomEvent<{ root: string }>) => this.documentOpener.openBook(e.detail.root)}"
                        @remove-tile="${(e: CustomEvent<{ tile: BookTile }>) => this.removeTile(e.detail.tile)}"
                        @toggle-pin="${(e: CustomEvent<{ tile: BookTile }>) =>
                          this.toggleTilePin(e.detail.tile.bookKey || e.detail.tile.root)}"
                        @open-meta="${(e: CustomEvent<{ tile: BookTile }>) => this.openMeta(e.detail.tile)}"
                        @preview-cover="${(e: CustomEvent<{ src: string; alt: string }>) => {
                          this.lightbox = { src: e.detail.src, alt: e.detail.alt, cover: true };
                        }}"
                        @reveal-folder="${(e: CustomEvent<{ root: string }>) => void revealBookDir(e.detail.root)}"
                        @check-demo-updates="${() => void this.openDemoUpdatesManager()}"
                        @new-file="${() => this.documentOpener.createNewFile()}"
                        @pick-file="${() => void this.pickMdFile()}"
                        @open-dialog="${() => void this.openBookDialog()}"
                        @create-book="${() => void this.openCreateBook()}"
                        @open-reading-area="${() => this.openReadingArea()}"
                      ></viewer-library-shelf>
                    `}
              </div>
              ${this.aiOpen ? this.renderAiDrawer(t, this.mobileViewport ? 'bottom' : 'floating') : ''}
            `}
      </div>
    `;
  }

  // mobile overlays: the backdrop, the action sheet and the zen pill
  private renderMobile(t: TranslationType) {
    const { prev, next } = this.adjacentChapters();
    const hasMobileOverlay =
      this.mobileViewport &&
      (this.mobileMenuOpen ||
        this.aiOpen ||
        (this.screen === 'book' &&
          !this.zenMode &&
          (this.showSidebar || this.showOutline || this.catalogOpen || this.showScratchpad)));
    return html`
      ${hasMobileOverlay
        ? html`<div class="mobile-backdrop" aria-hidden="true" @click="${() => this.closeMobileOverlays()}"></div>`
        : ''}

      ${this.mobileViewport && this.mobileMenuOpen
        ? html`
            <viewer-mobile-sheet
              .lang="${this.currentLang}"
              .screen="${this.screen}"
              .hasDoc="${Boolean(this.doc)}"
              .docLabel="${this.doc?.label ?? ''}"
              .canMarkChapter="${this.canMarkChapter}"
              .canBookmark="${this.canBookmark}"
              .isBookmarked="${this.isBookmarked}"
              .isCurrentCompleted="${this.isCurrentCompleted}"
              .hasPrev="${Boolean(prev)}"
              .hasNext="${Boolean(next)}"
              .navCanBack="${this.navCanBack}"
              .navCanForward="${this.navCanForward}"
              .navBackLabel="${this.navBackLabel}"
              .navForwardLabel="${this.navForwardLabel}"
              .sidebarOpen="${this.sidebarOpen}"
              .outlineOpen="${this.outlineOpen}"
              .catalogOpen="${this.catalogOpen}"
              .scratchpadOpen="${this.scratchpadOpen}"
              .whiteboardOpen="${this.whiteboardOpen}"
              .aiOpen="${this.aiOpen}"
              .studyMode="${this.studyMode}"
              .zenMode="${this.zenMode}"
              .mode="${this.mode}"
              .readerScale="${this.readerScale}"
              .readerWidth="${this.viewWidth ?? store.customization.readerWidth}"
              .dirty="${this.dirty}"
              .externalDoc="${this.isExternalDoc}"
              .canBrowseBook="${this.canBrowseBook}"
              .isLibraryDoc="${this.isLibraryDoc}"
              .hasActiveBook="${this.hasActiveBook}"
              .webLibrary="${this.webLibrary}"
              .canEdit="${this.canEditDoc}"
              .modeSwitch="${this.canEditDoc && this.hasModeChoice}"
              .isDraft="${Boolean(this.doc?.draft)}"
              .rootPath="${this.rootPath}"
              @close="${() => (this.mobileMenuOpen = false)}"
              @go-back="${() => {
                this.mobileMenuOpen = false;
                this.goHistory('back');
              }}"
              @go-forward="${() => {
                this.mobileMenuOpen = false;
                this.goHistory('forward');
              }}"
              @toggle-sidebar="${() => this.toggleSidebar()}"
              @toggle-outline="${() => this.toggleOutline()}"
              @open-contents="${() => this.documentOpener.openContents()}"
              @open-book-search="${() => void this.openBookSearch()}"
              @open-catalog="${() => void this.openBookCatalog()}"
              @return-to-book="${() => this.returnToActiveBook()}"
              @prev-chapter="${() => {
                const { prev } = this.adjacentChapters();
                if (prev) this.navigateChapter(prev);
              }}"
              @next-chapter="${() => {
                const { next } = this.adjacentChapters();
                if (next) this.navigateChapter(next);
              }}"
              @zoom-step="${(e: CustomEvent<{ delta: number }>) => this.zoomStep(e.detail.delta)}"
              @zoom-reset="${() => this.zoomTo(100)}"
              @set-reader-width="${(e: CustomEvent<{ width: ReaderWidth }>) => this.setViewWidth(e.detail.width)}"
              @set-mode="${(e: CustomEvent<{ mode: 'view' | 'split' | 'edit' }>) => {
                this.mobileMenuOpen = false;
                this.setMode(e.detail.mode);
              }}"
              @toggle-zen="${() => this.toggleZenMode()}"
              @toggle-study="${() => this.toggleStudyMode()}"
              @mark-completed="${() => this.toggleChapterCompleted(this.doc!.file)}"
              @toggle-bookmark="${() => this.toggleBookmark()}"
              @toggle-scratchpad="${() => this.toggleScratchpad()}"
              @toggle-ai="${() => this.toggleAi()}"
              @toggle-whiteboard="${() => this.toggleWhiteboard()}"
              @export-notes="${() => {
                this.mobileMenuOpen = false;
                void this.exportStudyNotes();
              }}"
              @save="${() => {
                this.mobileMenuOpen = false;
                void this.save();
              }}"
              @save-as="${() => {
                this.mobileMenuOpen = false;
                void this.saveAs();
              }}"
              @print="${() => {
                this.mobileMenuOpen = false;
                void this.printDocument();
              }}"
              @open-book="${() => void this.openBookDialog()}"
              @create-book="${() => {
                this.mobileMenuOpen = false;
                void this.openCreateBook();
              }}"
              @open-builder="${() => {
                this.mobileMenuOpen = false;
                void this.openBookBuilder('toc');
              }}"
              @new-file="${() => {
                this.mobileMenuOpen = false;
                this.documentOpener.createNewFile();
              }}"
              @open-file="${() => {
                this.mobileMenuOpen = false;
                void this.pickMdFile();
              }}"
              @reveal-book="${() => {
                this.mobileMenuOpen = false;
                void revealBookDir();
              }}"
              @close-book="${() => this.closeBook()}"
              @open-palette="${() => {
                this.mobileMenuOpen = false;
                this.commandPaletteOpen = true;
              }}"
              @open-settings="${() => {
                this.mobileMenuOpen = false;
                this.settingsOpen = true;
              }}"
            ></viewer-mobile-sheet>
          `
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
    `;
  }

  // the modal bindings: state down, intents up (each modal is its own component)
  private renderModals(t: TranslationType) {
    return html`
      <viewer-settings-modal
        ${ref(this.settingsModalRef)}
        .lang="${this.currentLang}"
        .open="${this.settingsOpen}"
        .booksDir="${this.booksDir}"
        .webLibrary="${this.webLibrary}"
        .converterConfig="${this.converterConfig}"
        .pandocStatus="${this.pandocStatus}"
        .pandocBusy="${this.pandocBusy}"
        .appVersion="${this.appVersion}"
        .updateCheckedAt="${this.updateCheckedAt}"
        .updateState="${this.updateState}"
        .latestVersion="${this.latestVersion}"
        .demoUpdatesCount="${this.demoUpdatesCount}"
        @settings-close="${() => {
          this.settingsOpen = false;
          void this.refreshAiStatus();
        }}"
        @settings-save-dir="${(e: CustomEvent<{ value: string }>) => void this.saveBooksDir(e.detail.value)}"
        @settings-choose-dir="${() => void this.pickBooksDir()}"
        @settings-check-update="${() => void this.checkForUpdate()}"
        @settings-update-books="${() => void this.openDemoUpdatesManager()}"
        @settings-editor-options="${() => void this.openEditorOptions()}"
        @open-storybook="${() => {
          this.settingsOpen = false;
          this.storybookOpen = true;
        }}"
        @pandoc-install="${() => {
          this.settingsOpen = false;
          void this.pandocController.openInstallPrompt(null);
        }}"
        @pandoc-remove="${() => void this.pandocController.remove()}"
        @pandoc-import="${() => {
          this.settingsOpen = false;
          void this.pandocController.openImport();
        }}"
        @pandoc-export="${() => {
          this.settingsOpen = false;
          void this.pandocController.openExport();
        }}"
        @converters-change="${(e: CustomEvent<{ config: ConverterConfigState }>) => {
          this.converterConfig = e.detail.config;
          this.persistFileViewState();
        }}"
      ></viewer-settings-modal>

      <viewer-editor-options-modal
        .open="${this.editorOptionsModalOpen}"
        .lang="${this.currentLang}"
        .text="${this.editorOptionsText}"
        @options-apply="${(e: CustomEvent<{ text: string; options: Record<string, unknown> }>) =>
          this.handleEditorOptionsApply(e)}"
        @options-close="${() => {
          this.editorOptionsModalOpen = false;
        }}"
        @options-reveal="${() => void revealEditorOptions()}"
      ></viewer-editor-options-modal>

      <viewer-slides-overlay
        .open="${this.slidesOpen}"
        .docTitle="${this.doc?.label ?? ''}"
        .markdown="${this.editorValue || this.previewContent}"
        @slides-close="${() => { this.slidesOpen = false; }}"
      ></viewer-slides-overlay>

      <viewer-open-book-modal
        .lang="${this.currentLang}"
        .open="${this.bookOpen}"
        .booksDir="${this.booksDir}"
        .books="${this.books}"
        .webLibrary="${this.webLibrary}"
        ${ref(this.openModalRef)}
        @book-close="${() => (this.bookOpen = false)}"
        @book-imported="${(e: CustomEvent<BookImportDetail>) => this.openFromDialog(e.detail.root)}"
        @book-opened="${(e: CustomEvent<BookOpenDetail>) => this.openFromDialog(e.detail.root)}"
      ></viewer-open-book-modal>

      <viewer-create-book-modal
        .lang="${this.currentLang}"
        .open="${this.createBookOpen}"
        .booksDir="${this.booksDir}"
        .books="${this.books}"
        .canSubmit="${this.createBookCanSubmit}"
        .busy="${this.createBookBusy}"
        ${ref(this.createBookModalRef)}
        @create-close="${() => (this.createBookOpen = false)}"
        @state-change="${(e: CustomEvent<CreateBookStateDetail>) => {
          this.createBookCanSubmit = e.detail.canSubmit;
          this.createBookBusy = e.detail.busy;
        }}"
        @books-dir-updated="${(e: CustomEvent<{ root: string }>) => {
          this.booksDir = e.detail.root;
          void this.refreshBooks();
        }}"
        @book-created="${(e: CustomEvent<BookCreatedDetail>) => void this.handleBookCreated(e.detail)}"
      ></viewer-create-book-modal>

      <viewer-book-builder-modal
        .lang="${this.currentLang}"
        .open="${this.bookBuilderOpen}"
        .rootPath="${this.rootPath}"
        .bookKey="${this.bookKey}"
        .webLibrary="${this.webLibrary}"
        .toc="${this.toc}"
        .meta="${this.bookMeta}"
        .bookPlan="${this.bookPlan}"
        .contentsFile="${this.contentsFile}"
        .tocFile="${this.tocFile}"
        .activeTab="${this.bookBuilderTab}"
        .canSave="${this.bookBuilderCanSave}"
        .busy="${this.bookBuilderBusy}"
        ${ref(this.builderModalRef)}
        @builder-close="${() => (this.bookBuilderOpen = false)}"
        @state-change="${(e: CustomEvent<BookBuilderStateDetail>) => {
          this.bookBuilderCanSave = e.detail.canSave;
          this.bookBuilderBusy = e.detail.busy;
        }}"
        @book-structure-saved="${(e: CustomEvent<BookStructureSavedDetail>) =>
          void this.handleBookStructureSaved(e.detail)}"
        @open-chapter="${(e: CustomEvent<{ file: string }>) =>
          this.handleBuilderOpenChapter(e.detail.file)}"
        @open-ai-settings="${() => {
          this.bookBuilderOpen = false;
          this.openAiSettings();
        }}"
      ></viewer-book-builder-modal>

      <viewer-path-modal
        .lang="${this.currentLang}"
        .open="${this.pathOpen}"
        .value="${this.pathValue}"
        @path-close="${() => (this.pathOpen = false)}"
        @path-value="${(e: CustomEvent<{ value: string }>) => (this.pathValue = e.detail.value)}"
        @path-browse="${() => {
          this.pathOpen = false;
          this.mdFileInputRef.value?.click();
        }}"
        @path-open="${(e: CustomEvent<{ path: string }>) => {
          this.pathOpen = false;
          this.documentOpener.openMdFile(e.detail.path);
        }}"
      ></viewer-path-modal>

      <viewer-save-modal
        .lang="${this.currentLang}"
        .open="${this.saveModalOpen}"
        .fileName="${this.saveModalFileName}"
        .directory="${this.saveModalDirectory}"
        .quickDirs="${this.webLibrary
          ? []
          : buildQuickSaveDirs({
              lastSaveDir: this.lastSaveDirectory,
              bookDir: this.rootPath,
              libraryDir: this.booksDir,
              lastLabel: t.viewer.saveFolderRecent,
              bookLabel: t.viewer.saveFolderBook,
              libraryLabel: t.viewer.saveFolderLibrary,
            })}"
        .webLibrary="${this.webLibrary}"
        .canPickLocation="${supportsBrowserSavePicker()}"
        .busy="${this.saveModalBusy}"
        @save-close="${() => this.resolveSaveModal(false)}"
        @save-file-name="${(e: CustomEvent<{ value: string }>) => (this.saveModalFileName = e.detail.value)}"
        @save-directory="${(e: CustomEvent<{ value: string }>) => (this.saveModalDirectory = e.detail.value)}"
        @save-to-path="${(e: CustomEvent<{ directory: string; fileName: string }>) =>
          void this.handleSaveToPath(e.detail.directory, e.detail.fileName)}"
        @save-pick-location="${(e: CustomEvent<{ fileName: string }>) =>
          void this.handleSavePickLocation(e.detail.fileName)}"
        @save-download="${(e: CustomEvent<{ fileName: string }>) =>
          void this.handleSaveDownload(e.detail.fileName)}"
      ></viewer-save-modal>

      <!-- the metadata card: inspect or edit book.yaml fields and jump to folder -->
      <viewer-meta-modal
        .lang="${this.currentLang}"
        .open="${this.metaOpen}"
        .tile="${this.metaTile}"
        .editMode="${this.metaEditMode}"
        .draft="${this.metaDraft}"
        .authorsText="${this.metaAuthorsText}"
        .categoriesText="${this.metaCategoriesText}"
        .tagsText="${this.metaTagsText}"
        .saving="${this.metaSaving}"
        .webLibrary="${this.webLibrary}"
        .rootPath="${this.rootPath}"
        @meta-close="${() => {
          this.metaOpen = false;
          this.metaEditMode = false;
        }}"
        @meta-field="${(e: CustomEvent<MetaFieldChangeDetail>) => {
          this.metaDraft = { ...this.metaDraft, [e.detail.field]: e.detail.value } as BookMeta;
        }}"
        @meta-list="${(e: CustomEvent<MetaListChangeDetail>) => {
          if (e.detail.field === 'authors') this.metaAuthorsText = e.detail.value;
          else if (e.detail.field === 'categories') this.metaCategoriesText = e.detail.value;
          else this.metaTagsText = e.detail.value;
        }}"
        @meta-save="${() => void this.saveMetaModal()}"
        @meta-cancel="${() => (this.metaEditMode = false)}"
        @meta-edit="${() => {
          if (this.metaTile) this.openMeta(this.metaTile, true);
        }}"
        @meta-builder="${() => {
          this.metaOpen = false;
          void this.openBookBuilder('toc');
        }}"
        @meta-reveal="${() => {
          if (this.metaTile) void revealBookDir(this.metaTile.root);
        }}"
        @preview-cover="${(e: CustomEvent<{ src: string; alt: string }>) => {
          this.lightbox = { src: e.detail.src, alt: e.detail.alt, cover: true };
        }}"
      ></viewer-meta-modal>

      <viewer-shortcuts-modal
        .lang="${this.currentLang}"
        .open="${this.shortcutsOpen}"
        @shortcuts-close="${() => (this.shortcutsOpen = false)}"
      ></viewer-shortcuts-modal>

      <viewer-file-diff-modal
        .open="${this.fileDiffOpen}"
        .lang="${this.currentLang}"
        .theme="${store.isDarkFamily() ? 'dark' : 'light'}"
        .wordWrap="${this.mdWordWrap}"
        .fontSize="${Math.round(13 * (this.readerScale / 100))}"
        .candidates="${this.fileDiffOpen ? this.getCompareCandidates() : []}"
        .initialLeft="${this.fileDiffLeft}"
        .initialRight="${this.fileDiffRight}"
        .webLibrary="${this.webLibrary}"
        .resolveFile="${(ref: CompareFileRef) => this.resolveCompareFile(ref)}"
        .pickDiskFile="${isTauri() && !this.webLibrary ? () => this.pickCompareDiskFile() : undefined}"
        @file-diff-close="${() => {
          this.fileDiffOpen = false;
        }}"
      ></viewer-file-diff-modal>

      <!-- taking a book out of the library is confirmed the same way as an
           unsaved switch: a small app-modal with the yes/no pair -->
      <viewer-remove-modal
        .lang="${this.currentLang}"
        .open="${this.removeOpen}"
        .name="${this.removeName}"
        @remove-cancel="${() => this.cancelRemove()}"
        @remove-confirm="${() => void this.confirmRemove()}"
      ></viewer-remove-modal>

      <!-- detaching a folder library from the list is confirmed the same way;
           the files on disk stay untouched -->
      <viewer-remove-library-modal
        .lang="${this.currentLang}"
        .open="${this.removeLibraryId !== null}"
        .name="${this.libraries.find((l) => l.id === this.removeLibraryId)?.name ?? ''}"
        @lib-remove-cancel="${() => this.cancelRemoveLibrary()}"
        @lib-remove-confirm="${() => void this.confirmRemoveLibrary()}"
      ></viewer-remove-library-modal>

      <!-- Del asks to move a library file to the OS Trash; Shift+Del asks for
           permanent deletion. Both require explicit confirmation. -->
      <viewer-remove-file-modal
        .lang="${this.currentLang}"
        .open="${this.removeFileRequest !== null}"
        .name="${this.removeFileRequest?.name ?? ''}"
        .permanent="${this.removeFileRequest?.permanent ?? false}"
        @lib-file-remove-cancel="${() => this.cancelRemoveFile()}"
        @lib-file-remove-confirm="${() => void this.confirmRemoveFile()}"
      ></viewer-remove-file-modal>

      <!-- the first launch asks to import the demo books of the repository (the
           folder examples/, one book per subfolder); the answer is kept in the
           settings, so the question comes once -->
      <viewer-demo-modal
        .lang="${this.currentLang}"
        .open="${this.demoOpen}"
        .mode="${this.demoMode}"
        .checking="${this.demoChecking}"
        .busy="${this.demoBusy}"
        .done="${this.demoDone}"
        .total="${this.demoTotal}"
        .status="${this.demoStatus}"
        .kind="${this.demoKind}"
        .candidates="${this.demoCandidates}"
        .selected="${this.demoSelected}"
        .openBookDirty="${this.dirty}"
        @demo-later="${() => this.demoNo()}"
        @demo-toggle="${(e: CustomEvent<{ name: string; checked: boolean }>) =>
          this.demoToggleSelection(e.detail.name, e.detail.checked)}"
        @demo-select-preset="${(e: CustomEvent<{ preset: 'all' | 'updates' }>) =>
          this.demoSelectPreset(e.detail.preset)}"
        @demo-recheck="${() => void this.checkDemoBookUpdates({ silent: false })}"
        @demo-download="${() => void this.demoYes()}"
      ></viewer-demo-modal>

      <!-- a newer release of the app: the startup check asks GitHub at most once a
           day, and the dialog leads to the release page, where the installer of the
           platform is downloaded (the app cannot replace its own files by itself) -->
      <viewer-update-modal
        .lang="${this.currentLang}"
        .open="${this.updateOpen}"
        .latestVersion="${this.latestVersion}"
        .appVersion="${this.appVersion}"
        @update-close="${() => (this.updateOpen = false)}"
        @update-open-releases="${() => void openReleases()}"
      ></viewer-update-modal>

      <viewer-about-modal
        .lang="${this.currentLang}"
        .open="${this.aboutOpen}"
        .appVersion="${this.appVersion}"
        .latestVersion="${this.latestVersion}"
        .updateState="${this.updateState}"
        .updateChecking="${this.updateChecking}"
        .updateCheckedAt="${this.updateCheckedAt}"
        .webLibrary="${this.webLibrary}"
        @about-close="${() => (this.aboutOpen = false)}"
        @about-check-update="${() => void this.checkForUpdate({ openModal: false })}"
        @about-open-releases="${() => void openReleases()}"
      ></viewer-about-modal>

      <viewer-unsaved-modal
        .lang="${this.currentLang}"
        .open="${this.confirmOpen}"
        .quit="${!this.removeFileUnsavedRequest && Boolean(this.documentOpener.pending?.quit)}"
        @unsaved-confirm="${(e: CustomEvent<{ action: UnsavedAction }>) =>
          this.handleUnsavedConfirm(e.detail.action)}"
      ></viewer-unsaved-modal>

      <viewer-search-modal
        .lang="${this.currentLang}"
        .open="${this.searchOpen}"
        .query="${this.searchQuery}"
        .results="${this.searchResults}"
        .searching="${this.searchingBook}"
        @search-close="${() => (this.searchOpen = false)}"
        @search-query="${(e: CustomEvent<{ value: string }>) => this.updateBookSearch(e.detail.value)}"
        @search-jump="${(e: CustomEvent<SearchJumpDetail>) =>
          this.jumpToLocation(e.detail.file, e.detail.line, e.detail.headingSlug, {
            source: 'search',
            targetLabel: e.detail.targetLabel,
          })}"
      ></viewer-search-modal>

      <viewer-ref-modal
        .lang="${this.currentLang}"
        .entry="${this.refEntry}"
        .backlinks="${this.refBacklinks}"
        .missingKey="${this.refMissingKey}"
        .knownRefs="${this.knownRefKeys}"
        @ref-close="${() => {
          this.refEntry = null;
          this.refBacklinks = [];
          this.refMissingKey = null;
        }}"
        @ref-open="${(e: CustomEvent<{ key: string }>) => void this.openRefModal(e.detail.key)}"
        @ref-jump="${(e: CustomEvent<RefJumpDetail>) =>
          this.jumpToLocation(e.detail.file, e.detail.line, e.detail.headingSlug, {
            source: 'ref',
            targetLabel: e.detail.targetLabel,
          })}"
        @mermaid-expand="${(e: CustomEvent<MermaidExpandDetail>) => {
          e.preventDefault();
          this.expandedDiagram = { kind: 'mermaid', ...e.detail };
        }}"
        @smiles-expand="${(e: CustomEvent<SmilesExpandDetail>) => {
          e.preventDefault();
          this.expandedDiagram = { kind: 'smiles', preParsed: null, ...e.detail };
        }}"
      ></viewer-ref-modal>

      <viewer-annotation-modal
        .lang="${this.currentLang}"
        .modal="${this.annotationModal}"
        .knownRefs="${this.knownRefKeys}"
        ${ref(this.annModalRef)}
        @ann-close="${() => (this.annotationModal = null)}"
        @ann-category="${(e: CustomEvent<{ category: AnnotationCategory }>) => {
          if (this.annotationModal) this.annotationModal = { ...this.annotationModal, category: e.detail.category };
        }}"
        @ann-tab="${(e: CustomEvent<{ tab: 'write' | 'preview' }>) => {
          if (this.annotationModal) this.annotationModal = { ...this.annotationModal, tab: e.detail.tab };
        }}"
        @ann-markdown="${(e: CustomEvent<{ value: string }>) => {
          if (this.annotationModal) this.annotationModal = { ...this.annotationModal, markdown: e.detail.value };
        }}"
        @ann-delete="${(e: CustomEvent<{ id: string }>) => this.deleteAnnotation(e.detail.id)}"
        @ann-save="${() => void this.saveAnnotationModal()}"
      ></viewer-annotation-modal>

      <viewer-library-dialog
        ${ref(this.libraryDialogRef)}
        .lang="${this.currentLang}"
        .open="${this.libraryDialogOpen}"
        .webLibrary="${this.webLibrary}"
        .cloning="${this.libraryCloning}"
        .editing="${this.libraryDialogEditing}"
        .errorText="${this.libraryDialogError}"
        @lib-dialog-close="${() => {
          if (this.libraryCloning) return;
          this.libraryDialogOpen = false;
          this.libraryDialogEditing = null;
          this.libraryDialogError = '';
        }}"
        @lib-dialog-browse="${() => void this.handleLibraryDialogBrowse()}"
        @lib-dialog-save="${(e: CustomEvent<{ id: string; name: string; path: string }>) =>
          void this.handleLibraryDialogSave(e.detail)}"
        @lib-dialog-clone="${(e: CustomEvent<{ url: string; targetDir: string; name: string; branch: string }>) =>
          void this.handleLibraryDialogClone(e.detail)}"
      ></viewer-library-dialog>

      <viewer-git-modal
        .open="${this.gitModalOpen}"
        .lang="${this.currentLang}"
        .theme="${store.isDarkFamily() ? 'dark' : 'light'}"
        .wordWrap="${this.mdWordWrap}"
        .fontSize="${Math.round(13 * (this.readerScale / 100))}"
        .libraryName="${this.libraries.find((l) => l.id === this.activeLibraryId)?.name ?? ''}"
        .status="${this.gitStatus}"
        .loading="${this.gitLoading}"
        .diffLoading="${this.gitDiffLoading}"
        .busyAction="${this.gitBusyAction}"
        .selectedFile="${this.gitSelectedFile}"
        .diff="${this.gitDiff}"
        .noticeText="${this.gitNoticeText}"
        .noticeKind="${this.gitNoticeKind}"
        @git-close="${() => {
          this.gitModalOpen = false;
        }}"
        @git-refresh="${(e: CustomEvent<{ fetchRemote?: boolean }>) => {
          this.gitBusyAction = 'refresh';
          void this.refreshGitStatus(this.activeLibraryId, Boolean(e.detail?.fetchRemote)).finally(() => {
            this.gitBusyAction = '';
          });
        }}"
        @git-select-file="${(e: CustomEvent<{ path: string }>) =>
          void this.loadGitDiff(this.activeLibraryId, e.detail.path)}"
        @git-commit="${(e: CustomEvent<{ message: string; paths: string[] }>) =>
          void this.handleGitCommit(e.detail)}"
        @git-init="${() => void this.gitController.init()}"
        @git-pull="${() => void this.handleGitPull()}"
        @git-push="${() => void this.handleGitPush()}"
      ></viewer-git-modal>

      ${(() => {
        const ctx = this.getPandocModalContext(t);
        return html`
          <viewer-pandoc-modal
            .open="${this.pandocModalMode !== null}"
            .lang="${this.currentLang}"
            .mode="${this.pandocModalMode}"
            .status="${this.pandocStatus}"
            .installProgress="${this.pandocInstallProgress}"
            .busy="${this.pandocBusy}"
            .error="${this.pandocError}"
            .importResult="${this.pandocLastImportResult}"
            .exportResult="${this.pandocLastExportResult}"
            .defaultTargetDir="${ctx.targetDir}"
            .quickDirs="${ctx.quickDirs}"
            .defaultExportDir="${ctx.exportDir}"
            .defaultExportBaseName="${ctx.exportBaseName}"
            .defaultDocTitle="${ctx.docTitle}"
            .defaultDocPath="${ctx.docPath}"
            .defaultBookTitle="${ctx.bookTitle}"
            .defaultBookPath="${ctx.bookPath}"
            .defaultBookChapterCount="${ctx.chapterCount}"
            .hasDocument="${Boolean(this.doc)}"
            .hasBook="${Boolean(this.rootPath && this.toc)}"
            @pandoc-close="${() => this.pandocController.closeModal()}"
            @pandoc-install-confirm="${() => void this.pandocController.confirmInstall()}"
            @pandoc-install-cancel="${() => void this.pandocController.cancelInstall()}"
            @pandoc-import-submit="${(e: CustomEvent<PandocImportRequest>) => {
              void this.pandocController.runImport(e.detail);
            }}"
            @pandoc-export-submit="${(e: CustomEvent<PandocExportRequest>) => {
              const req = e.detail;
              const payload: PandocExportRequest =
                req.scope === 'book' && this.rootPath && this.toc
                  ? {
                      ...req,
                      bookRoot: this.rootPath,
                      title: req.title || this.toc.title || getPathBaseName(this.rootPath),
                      chapters: this.toc.parts.flatMap((part) =>
                        part.chapters.map((ch) => ({ path: ch.file, title: ch.label })),
                      ),
                    }
                  : {
                      ...req,
                      sourcePath: this.doc && !this.doc.external && this.rootPath ? this.doc.file : undefined,
                      bookRoot: ctx.exportDir || this.rootPath || undefined,
                      markdown: this.editorValue || this.previewContent,
                      title: req.title || this.doc?.label,
                    };
              void this.pandocController.runExport(payload);
            }}"
            @pandoc-open-result="${(e: CustomEvent<PandocImportResult>) => {
              const res = e.detail;
              this.pandocController.closeModal();
              if (res.mode === 'book' && res.outputPath) {
                this.documentOpener.openBook(res.outputPath);
              } else if (res.outputPath) {
                void this.documentOpener.openMdFile(res.outputPath);
              }
            }}"
          ></viewer-pandoc-modal>
        `;
      })()}

      <viewer-storybook-modal
        .lang="${this.currentLang}"
        .open="${this.storybookOpen}"
        @storybook-close="${() => {
          this.storybookOpen = false;
        }}"
      ></viewer-storybook-modal>

      <viewer-latex-builder
        .lang="${this.currentLang}"
        .open="${this.latexBuilderOpen}"
        .initialLatex="${this.latexBuilderInitial}"
        .initialDisplayMode="${this.latexBuilderDisplayMode}"
        @latex-insert="${(e: CustomEvent<LatexInsertDetail>) => this.applyLatexBuilderResult(e.detail)}"
        @latex-close="${() => {
          this.latexController.clearPendingTarget();
          this.latexBuilderOpen = false;
        }}"
      ></viewer-latex-builder>

      <viewer-chemistry-builder
        .lang="${this.currentLang}"
        .open="${this.chemistryBuilderOpen}"
        @chemistry-insert="${(e: CustomEvent<ChemistryInsertDetail>) => this.applyChemistryBuilderResult(e.detail)}"
        @chemistry-close="${() => {
          this.chemistryBuilderOpen = false;
        }}"
      ></viewer-chemistry-builder>
    `;
  }

  // floating UI: the image lightbox, the hover ref popover and the shell
  // overlays (the transient notice and the drag-and-drop overlay)
  private renderOverlays() {
    return html`
      <viewer-lightbox
        .lang="${this.currentLang}"
        .open="${Boolean(this.lightbox)}"
        .src="${this.lightbox?.src ?? ''}"
        .alt="${this.lightbox?.alt ?? ''}"
        .cover="${Boolean(this.lightbox?.cover)}"
        @lightbox-close="${() => (this.lightbox = null)}"
      ></viewer-lightbox>

      ${this.hoverRef && !this.mobileViewport
        ? html`
            <viewer-ref-popover
              .lang="${this.currentLang}"
              .entry="${this.hoverRef.entry}"
              .x="${this.hoverRef.x}"
              .y="${this.hoverRef.y}"
              .above="${this.hoverRef.above}"
              .maxH="${this.hoverRef.maxH}"
              .knownRefs="${this.knownRefKeys}"
              @popover-enter="${() => {
                if (this.hoverHideTimer !== null) {
                  window.clearTimeout(this.hoverHideTimer);
                  this.hoverHideTimer = null;
                }
              }}"
              @popover-leave="${() => this.handleRefHoverLeave()}"
              @open-full="${(e: CustomEvent<RefPopoverEntryDetail>) => {
                this.clearHoverPreview();
                this.refEntry = e.detail.entry;
                this.refMissingKey = null;
              }}"
              @goto-source="${(e: CustomEvent<RefPopoverEntryDetail>) =>
                void this.jumpToLocation(e.detail.entry.file, e.detail.entry.line, e.detail.entry.headingSlug, {
                  source: 'ref',
                  targetLabel: e.detail.entry.title,
                })}"
              @ref-click="${(e: CustomEvent<{ key: string }>) => void this.openRefModal(e.detail.key)}"
            ></viewer-ref-popover>`
        : nothing}

      <viewer-whiteboard
        .open="${this.whiteboardOpen}"
        .lang="${this.currentLang}"
        @close="${() => (this.whiteboardOpen = false)}"
      ></viewer-whiteboard>

      <viewer-diagram-modal
        .open="${Boolean(this.expandedDiagram)}"
        .lang="${this.currentLang}"
        .kind="${this.expandedDiagram?.kind ?? 'mermaid'}"
        .spec="${this.expandedDiagram?.spec ?? ''}"
        .smilesFormat="${this.expandedDiagram?.kind === 'smiles' ? (this.expandedDiagram.format ?? 'smiles') : 'smiles'}"
        .smilesOptions="${this.expandedDiagram?.kind === 'smiles' ? (this.expandedDiagram.drawOptions ?? null) : null}"
        .preParsed="${this.expandedDiagram?.preParsed ?? null}"
        .diagramTitle="${this.expandedDiagram?.title ?? ''}"
        @close="${() => (this.expandedDiagram = null)}"
      ></viewer-diagram-modal>

      <viewer-shell-overlays
        .lang="${this.currentLang}"
        .notice="${this.notice}"
        .dragOver="${this.dragOver}"
        .webLibrary="${this.webLibrary}"
      ></viewer-shell-overlays>
    `;
  }


  private renderDraftEmptyState(t: TranslationType) {
    const v = t.viewer;
    const templates = [
      { title: v.draftTplOutlineTitle, desc: v.draftTplOutlineDesc, body: v.draftTplOutlineBody },
      { title: v.draftTplNotesTitle, desc: v.draftTplNotesDesc, body: v.draftTplNotesBody },
      { title: v.draftTplProblemTitle, desc: v.draftTplProblemDesc, body: v.draftTplProblemBody },
    ];
    return html`
      <div class="draft-empty-state">
        <div class="draft-empty-header">
          <div class="draft-empty-icon" aria-hidden="true">${iconFileText(22)}</div>
          <div>
            <h2 class="draft-empty-title">${v.draftReadyTitle}</h2>
            <p class="draft-empty-hint">${v.draftReadyHint}</p>
          </div>
        </div>
        <div class="draft-tpl-section">
          <div class="draft-tpl-heading">${v.draftTemplatesLabel}</div>
          <div class="draft-tpl-grid">
            ${templates.map(
              (tpl) => html`
                <button
                  type="button"
                  class="draft-tpl-card"
                  @click="${() => this.applyDraftTemplate(tpl.body)}"
                >
                  <span class="draft-tpl-title">${tpl.title}</span>
                  <span class="draft-tpl-desc">${tpl.desc}</span>
                </button>
              `
            )}
          </div>
        </div>
        <div class="draft-empty-actions">
          <app-button size="sm" variant="secondary" @click="${() => void this.saveAs()}">
            ${v.saveAs}
          </app-button>
        </div>
      </div>
    `;
  }

  // the shared preview window skeleton: every file kind renders the same three
  // bands — toolbar row (app-toolbar), preview pane, statusbar row — so the
  // window geometry is identical across types
  private renderFileShell(
    opts: {
      toolbar: TemplateResult;
      pane: TemplateResult;
      statusbar: TemplateResult;
      paneFlush?: boolean;
      progress?: boolean;
      backToTop?: boolean;
    },
    t: TranslationType,
  ) {
    return html`
      <div class="preview-shell">
        ${opts.toolbar}
        ${opts.progress
          ? html`
              <div class="read-progress-track" aria-hidden="true">
                <div class="read-progress-fill"></div>
              </div>
            `
          : nothing}
        <div class="preview-pane ${opts.paneFlush ? 'is-flush' : ''}">${opts.pane}</div>
        ${opts.statusbar}
        ${opts.backToTop && this.showBackToTop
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
          : nothing}
      </div>
    `;
  }

  // image preview: same shell with the image zoom toolbar, a flush stage pane
  // and a metadata-only statusbar (no word/formula stats)
  private renderImageShell() {
    return this.renderFileShell(
      {
        toolbar: html`
          <viewer-preview-toolbar
            fileKind="image"
            .lang="${this.currentLang}"
            .imageZoom="${this.imageZoom}"
            .imageFit="${this.imageFit}"
            @image-zoom="${(e: CustomEvent<{ action: 'out' | 'in' | 'actual' | 'fit' }>) =>
              this.handleImageZoom(e.detail.action)}"
          ></viewer-preview-toolbar>
        `,
        pane: html`
          <viewer-image-preview
            .lang="${this.currentLang}"
            .src="${this.activeImageSrc}"
            .fileName="${this.doc?.label ?? ''}"
            .zoom="${this.imageZoom}"
            .fit="${this.imageFit}"
            @image-load="${(e: CustomEvent<{ width: number; height: number }>) => {
              this.imageNaturalW = e.detail.width;
              this.imageNaturalH = e.detail.height;
            }}"
            @image-error="${() => {
              this.imageNaturalW = 0;
              this.imageNaturalH = 0;
            }}"
          ></viewer-image-preview>
        `,
        statusbar: html`
          <viewer-editor-statusbar
            .lang="${this.currentLang}"
            .showStats="${false}"
            .showDiag="${false}"
            .fileMeta="${this.fileMetaItems()}"
            .fileEncodingLabel="${this.fileEncodingLabel()}"
            .encodingOptions="${TEXT_ENCODINGS}"
            @file-encoding-change="${(e: CustomEvent<{ name: string }>) =>
              void this.handleFileEncodingChange(e.detail.name)}"
          ></viewer-editor-statusbar>
        `,
        paneFlush: true,
      },
      getTranslation(this.currentLang),
    );
  }

  // binary preview: same shell with the converter toolbar (mode segment plus hex
  // paging), the markdown pane for the converter output, and a statusbar with the
  // file metadata and the converter notice (warnings/errors)
  private renderBinaryShell() {
    const stats = this.previewContent ? this.getDocumentStats(this.statsSource()) : null;
    const notice = this.activeConverterError
      ? [this.activeConverterError]
      : this.activeConverterWarnings;
    // the preview mode exists only when a real converter matches the file: the
    // hex-dump fallback has nothing to "preview", so its mode buttons would be
    // dead switches (the shell then shows the hex paging alone)
    const fileName = this.activeBinaryRef?.fileName ?? this.doc?.label ?? '';
    const plugin = findMatchingCustomPlugin(fileName, this.converterConfig);
    const builtIn = findMatchingBuiltIn(fileName, this.converterConfig, true);
    const canPreview = Boolean(plugin) || Boolean(builtIn && builtIn.id !== 'hex-dump');
    return this.renderFileShell(
      {
        toolbar: html`
          <viewer-preview-toolbar
            fileKind="binary"
            .lang="${this.currentLang}"
            .canPreview="${canPreview}"
            .viewMode="${this.activeConverterViewMode}"
            .showPaging="${this.activeConverterViewMode === 'hex'}"
            .pageOffset="${this.activeHexOffset}"
            .pageSize="${HEX_PAGE_SIZE}"
            .totalSize="${this.activeHexTotalSize}"
            .readerScale="${this.readerScale}"
            .readerWidth="${this.viewWidth ?? store.customization.readerWidth}"
            @conv-mode="${(e: CustomEvent<{ mode: 'converted' | 'raw' | 'hex' }>) =>
              void this.handleConverterMode(e.detail.mode)}"
            @conv-page="${(e: CustomEvent<{ offset: number }>) =>
              void this.handleConverterPage(e.detail.offset)}"
            @zoom-step="${(e: CustomEvent<{ delta: number }>) => this.zoomStep(e.detail.delta)}"
            @zoom-set="${(e: CustomEvent<{ pct: number }>) => this.zoomTo(e.detail.pct)}"
            @set-reader-width="${(e: CustomEvent<{ width: ReaderWidth }>) => this.setViewWidth(e.detail.width)}"
            @copy-markdown="${() => this.handleCopyMarkdown()}"
          ></viewer-preview-toolbar>
        `,
        pane: html`
          ${this.activePdfUrl && this.activeConverterViewMode === 'converted'
            ? html`
                <div class="pdf-preview-wrap">
                  <object
                    class="pdf-preview-frame"
                    data="${this.activePdfUrl}"
                    type="application/pdf"
                    aria-label="${fileName}"
                  >
                    <iframe class="pdf-preview-frame" src="${this.activePdfUrl}" title="${fileName}"></iframe>
                  </object>
                  <div class="pdf-preview-actions">
                    <a class="pdf-preview-link" href="${this.activePdfUrl}" download="${fileName || 'document.pdf'}">
                      ${this.currentLang === 'ru' ? 'Скачать PDF' : 'Download PDF'}
                    </a>
                  </div>
                </div>
              `
            : nothing}
          <app-markdown
            .content="${this.previewContent}"
            .scale="${this.readerScale / 100}"
          ></app-markdown>
        `,
        statusbar: html`
          <viewer-editor-statusbar
            .lang="${this.currentLang}"
            .stats="${stats ?? this.getDocumentStats('')}"
            .fileMeta="${this.fileMetaItems()}"
            .notice="${notice}"
            .fileEncodingLabel="${this.fileEncodingLabel()}"
            .encodingOptions="${TEXT_ENCODINGS}"
            @file-encoding-change="${(e: CustomEvent<{ name: string }>) =>
              void this.handleFileEncodingChange(e.detail.name)}"
          ></viewer-editor-statusbar>
        `,
      },
      getTranslation(this.currentLang),
    );
  }

  private renderPreviewShell(t: TranslationType) {
    const isBlankDraft = Boolean(this.doc?.draft && !this.editorValue.trim());
    const readStats = !isBlankDraft && this.previewContent ? this.getDocumentStats(this.statsSource()) : null;
    // the statusbar prop is non-null: a blank draft shows zeroed stats
    const panelStats = readStats ?? this.getDocumentStats('');
    return this.renderFileShell(
      {
        toolbar: html`
          <viewer-preview-toolbar
            .lang="${this.currentLang}"
            .readerScale="${this.readerScale}"
            .readerWidth="${this.viewWidth ?? store.customization.readerWidth}"
            .studyMode="${this.studyMode}"
            .canMarkChapter="${this.canMarkChapter}"
            .isCurrentCompleted="${this.isCurrentCompleted}"
            .canBookmark="${this.canBookmark}"
            .isBookmarked="${this.isBookmarked}"
            .canBrowseBook="${this.canBrowseBook}"
            .isLibraryDoc="${this.isLibraryDoc}"
            .catalogActive="${this.catalogOpen && !this.zenMode}"
            .modeSwitch="${this.canEditDoc && this.hasModeChoice}"
            .mode="${this.mode}"
            .splitScrollSync="${this.splitScrollSync}"
            .splitSwapped="${this.splitSwapped}"
            .showSave="${this.canEditDoc}"
            .dirty="${this.dirty}"
            .isDraft="${Boolean(this.doc?.draft)}"
            @save="${() => void this.save()}"
            @toggle-catalog="${() => this.toggleCatalog()}"
            @zoom-step="${(e: CustomEvent<{ delta: number }>) => this.zoomStep(e.detail.delta)}"
            @zoom-set="${(e: CustomEvent<{ pct: number }>) => this.zoomTo(e.detail.pct)}"
            @set-reader-width="${(e: CustomEvent<{ width: ReaderWidth }>) => this.setViewWidth(e.detail.width)}"
            @set-mode="${(e: CustomEvent<{ mode: 'view' | 'split' | 'edit' }>) => this.setMode(e.detail.mode)}"
            @toggle-scroll-sync="${() => this.toggleSplitScrollSync()}"
            @toggle-split-swap="${() => this.toggleSplitSwapped()}"
            @toggle-study="${() => this.toggleStudyMode()}"
            @mark-completed="${() => this.doc && this.toggleChapterCompleted(this.doc.file)}"
            @toggle-bookmark="${() => this.toggleBookmark()}"
            @start-slides="${() => { if (this.doc) this.slidesOpen = true; }}"
            @copy-markdown="${() => this.handleCopyMarkdown()}"
          ></viewer-preview-toolbar>
        `,
        pane: isBlankDraft
          ? this.renderDraftEmptyState(t)
          : html`
              ${readStats && readStats.readingMinutes > 0
                ? html`
                    <div class="reader-meta-bar" style="--md-scale: ${this.readerScale / 100}">
                      <span class="reader-meta-item">
                        ${iconClock(13)}
                        <span>${t.viewer.readTime.replace('{n}', String(readStats.readingMinutes))}</span>
                      </span>
                      ${readStats.words > 0
                        ? html`
                            <span class="reader-meta-sep" aria-hidden="true">·</span>
                            <span class="reader-meta-item">
                              ${t.viewer.wordsCount.replace('{n}', String(readStats.words))}
                            </span>
                          `
                        : ''}
                    </div>
                  `
                : ''}
              <app-markdown
                .content="${this.previewContent}"
                .scale="${this.readerScale / 100}"
                .editable="${Boolean(this.activeFileKind === 'markdown' && this.doc && !this.missing && this.canEditDoc)}"
                .annotatable="${Boolean(this.activeFileKind === 'markdown' && this.doc && !this.missing)}"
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
                @inline-block-edit="${(
                  e: CustomEvent<{ target: EditableBlockTarget; value: string; nextContent: string }>
                ) => this.handleInlineBlockEdit(e.detail)}"
                @image-click="${(e: CustomEvent<{ src: string; alt: string }>) => (this.lightbox = e.detail)}"
                @mermaid-expand="${(e: CustomEvent<MermaidExpandDetail>) => {
                  e.preventDefault();
                  this.expandedDiagram = { kind: 'mermaid', ...e.detail };
                }}"
                @smiles-expand="${(e: CustomEvent<SmilesExpandDetail>) => {
                  e.preventDefault();
                  this.expandedDiagram = { kind: 'smiles', preParsed: null, ...e.detail };
                }}"
                @annotation-request="${(e: CustomEvent<AnnotationAnchorRequest>) =>
                  void this.openAnnotationComposer(e.detail)}"
                @annotation-edit="${(e: CustomEvent<{ annotation: TextAnnotation }>) =>
                  void this.openAnnotationEditor(e.detail.annotation)}"
                @annotation-delete="${(e: CustomEvent<{ id: string }>) => this.deleteAnnotation(e.detail.id)}"
                @ai-ask-selection="${(e: CustomEvent<{ text: string; blockLine?: number }>) =>
                  this.openAiWithSelection(e.detail)}"
                @ai-add-context="${(e: CustomEvent<{ text: string; blockLine?: number }>) =>
                  this.addAiContextFragment(e.detail)}"
                @ai-rewrite-diff-preview="${(e: CustomEvent<{ text: string; blockLine?: number }>) => {
                  this.setSingleAiContext(e.detail.text, e.detail.blockLine);
                  void this.launchRewriteDiff({ excerpt: e.detail.text });
                }}"
                @preview-notice="${(e: CustomEvent<{ message: string }>) => this.showNotice(e.detail.message)}"
                @math-edit="${(e: CustomEvent<{ latex: string; startLine?: number }>) =>
                  this.latexController.openForBlockEdit(e.detail)}"
                @render-complete="${() => {
                  this.observeHeadings();
                  this.updateReadingProgress();
                }}"
              ></app-markdown>
              ${this.renderChapterNav(t)}
            `,
        statusbar: html`
          <viewer-editor-statusbar
            .lang="${this.currentLang}"
            .stats="${panelStats}"
            .fileMeta="${this.fileMetaItems()}"
            .diagIndex="${this.diagIndex}"
            .fileEncodingLabel="${this.fileEncodingLabel()}"
            .encodingOptions="${TEXT_ENCODINGS}"
            @file-encoding-change="${(e: CustomEvent<{ name: string }>) =>
              void this.handleFileEncodingChange(e.detail.name)}"
            @editor-diag-click="${(e: CustomEvent<EditorDiagClickDetail>) => {
              this.editorEl()?.revealLine(e.detail.line);
              if (e.detail.count > 1) {
                this.diagIndex = (e.detail.activeIdx + 1) % e.detail.count;
              }
            }}"
          ></viewer-editor-statusbar>
        `,
        progress: true,
        backToTop: true,
      },
      t,
    );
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
          ${ref(this.scratchpadRef)}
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

  private renderAiDrawer(t: TranslationType, panelMode: 'side' | 'bottom' | 'floating') {
    const drawerDock: 'side' | 'bottom' = panelMode === 'bottom' ? 'bottom' : 'side';
    const hasDoc = Boolean(this.screen === 'book' && this.doc && !this.missing);
    const docKey = hasDoc && this.doc ? buildScratchpadDraftKey(this.bookKey, this.doc) : null;
    const documentText = hasDoc ? (this.mode !== 'view' ? this.editorValue : this.previewContent) : '';
    const documentTitle = hasDoc && this.doc ? this.doc.label : '';
    const currentChapterFile =
      hasDoc && this.doc && !this.doc.external && this.doc.id !== 'contents' ? this.doc.file : '';
    const { next } = this.adjacentChapters();
    const nextChapterFile = next && next.kind === 'chapter' ? next.chapter.file : '';
    return html`
      <aside
        class="ai-panel is-${panelMode}"
        aria-label="${t.ai.title}"
      >
        <viewer-ai-drawer
          ${ref(this.aiDrawerRef)}
          .open="${this.aiOpen}"
          .dock="${drawerDock}"
          .mobile="${this.mobileViewport || this.screen === 'start'}"
          .canEdit="${this.canEditDoc && !this.missing}"
          .editing="${this.mode !== 'view'}"
          .hasEditorSelection="${this.mode !== 'view' && this.editorHasSelection}"
          .docKey="${docKey}"
          .documentTitle="${documentTitle}"
          .documentText="${documentText}"
          .selectedExcerpt="${this.aiSelectedExcerpt}"
          .selectedLine="${this.aiSelectedLine}"
          .contextFragments="${this.aiContextFragments}"
          .serverStatus="${this.aiServerStatus}"
          .pendingAction="${this.aiPendingAction}"
          .webLibrary="${this.webLibrary}"
          .bookKey="${this.bookKey}"
          .bookMeta="${this.bookMeta}"
          .toc="${this.toc}"
          .bookPlan="${this.bookPlan}"
          .currentChapterFile="${currentChapterFile}"
          .nextChapterFile="${nextChapterFile}"
          @close="${() => this.closeAi()}"
          @toggle-dock="${() => this.toggleAiDock()}"
          @open-settings="${() => this.openAiSettings()}"
          @refresh-ai-status="${() => void this.refreshAiStatus()}"
          @clear-selection="${() => this.clearAiContextFragments()}"
          @add-editor-selection="${() => this.addCurrentEditorSelectionToAiContext()}"
          @remove-context-fragment="${(e: CustomEvent<{ id: string }>) =>
            this.removeAiContextFragmentById(e.detail.id)}"
          @save-to-notes="${(e: CustomEvent<AiSaveToNotesDetail>) => void this.handleAiSaveToNotes(e.detail)}"
          @send-to-scratchpad="${(e: CustomEvent<AiTextTransferDetail>) => void this.handleAiSendToScratchpad(e.detail)}"
          @insert-into-doc="${(e: CustomEvent<AiTextTransferDetail>) => void this.handleAiInsertIntoDoc(e.detail)}"
          @append-to-doc="${(e: CustomEvent<AiTextTransferDetail>) => void this.handleAiAppendToDoc(e.detail)}"
          @fill-empty-doc="${(e: CustomEvent<AiTextTransferDetail>) => void this.handleAiFillEmptyDoc(e.detail)}"
          @replace-in-doc="${(e: CustomEvent<AiTextTransferDetail>) => void this.handleAiReplaceSelectionInDoc(e.detail)}"
          @compare-in-doc="${(e: CustomEvent<AiTextTransferDetail>) => void this.handleCompareAiInDoc(e.detail)}"
          @compare-full-doc="${(e: CustomEvent<AiTextTransferDetail>) => void this.handleCompareFullDoc(e.detail)}"
          @save-book-plan="${(e: CustomEvent<{ plan: BookPlan }>) => void this.handleSaveBookPlan(e.detail)}"
          @open-book-builder="${(e: CustomEvent<{ tab: BookBuilderTab }>) =>
            void this.openBookBuilder(e.detail?.tab ?? 'plan')}"
          @open-next-chapter="${(e: CustomEvent<{ file: string }>) =>
            this.handleOpenNextChapterFromStudio(e.detail)}"
        ></viewer-ai-drawer>
      </aside>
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
              <div class="chapter-footer-actions">
                <button
                  type="button"
                  class="chapter-complete-btn ${isDone ? 'is-done' : ''}"
                  @click="${() => this.toggleChapterCompleted(this.doc!.file)}"
                >
                  ${iconCheckCircle(15, isDone)}
                  <span>${isDone ? t.viewer.completed : t.viewer.markCompleted}</span>
                </button>
                ${!isDone && next
                  ? html`
                      <button
                        type="button"
                        class="chapter-complete-next-btn"
                        @click="${() => {
                          this.toggleChapterCompleted(this.doc!.file);
                          this.navigateChapter(next);
                        }}"
                      >
                        ${iconCheckCircle(15)}
                        <span>${t.viewer.markAndNext}</span>
                        ${iconArrowRight(14)}
                      </button>
                    `
                  : ''}
              </div>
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


  // stats read the preview, which carries the resolved data: media URLs
  // (embedded images/audio/video): those binaries must not count as words,
  // so the stats source strips them out
  private statsSource(): string {
    const raw = this.previewContent;
    if (raw === this.cachedStatsRaw) return this.cachedStatsStripped;
    this.cachedStatsRaw = raw;
    this.cachedStatsStripped = raw.replace(/\(data:[^)]*\)/g, '()');
    return this.cachedStatsStripped;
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
    const editorHasModeSwitch =
      this.canEditDoc &&
      this.hasModeChoice &&
      (this.mode === 'edit' || (this.activeFileKind === 'convertible-text' && this.activeConverterViewMode === 'raw'));
    const editorShowsSave = this.canEditDoc && (editorHasModeSwitch || !this.hasModeChoice);
    return html`
      <viewer-editor-toolbar
        .lang="${this.currentLang}"
        .mdLineNumbers="${this.mdLineNumbers}"
        .mdWordWrap="${this.mdWordWrap}"
        .splitScrollSync="${this.splitScrollSync}"
        .splitSwapped="${this.splitSwapped}"
        .dirty="${this.dirty}"
        .isDraft="${Boolean(this.doc?.draft)}"
        .showSave="${editorShowsSave}"
        .modeSwitch="${editorHasModeSwitch}"
        .mode="${this.activeFileKind === 'convertible-text' && this.activeConverterViewMode === 'raw' ? 'edit' : this.mode}"
        @save="${() => void this.save()}"
        @set-mode="${(e: CustomEvent<{ mode: 'view' | 'split' | 'edit' }>) => this.setMode(e.detail.mode)}"
        @editor-snippet="${(e: CustomEvent<EditorSnippetDetail>) =>
          this.applyToolbarSnippet(e.detail.prefix, e.detail.suffix, e.detail.placeholder)}"
        @editor-formula-builder="${() => this.openLatexBuilder()}"
        @editor-chemistry-builder="${() => this.openChemistryBuilder()}"
        @editor-textbook="${(e: CustomEvent<{ value: string }>) => this.insertTextbookSnippet(e.detail.value)}"
        @editor-more="${(e: CustomEvent<{ value: string }>) => this.insertMoreToolbarItem(e.detail.value)}"
        @editor-ai="${(e: CustomEvent<{ value: string }>) => this.handleEditorAiAction(e.detail.value)}"
        @editor-find="${() => this.openEditorFind()}"
        @editor-settings="${(e: CustomEvent<{ value: string }>) => this.handleEditorSettings(e.detail.value)}"
      ></viewer-editor-toolbar>
      <input
        ${ref(this.imageInputRef)}
        type="file"
        accept="image/png,image/jpeg,image/gif,image/webp,image/svg+xml"
        hidden
        @change="${(e: Event) => void this.handleImageFilePick(e)}"
      />
      ${this.rewriteDiff
        ? html`
            <viewer-rewrite-diff
              .open="${true}"
              .lang="${this.currentLang}"
              theme="${dark ? 'dark' : 'light'}"
              wordWrap="${this.mdWordWrap}"
              .documentTitle="${this.doc?.label ?? ''}"
              .documentContext="${this.editorValue}"
              .originalText="${this.rewriteDiff.target.text}"
              .startLine="${this.rewriteDiff.target.startLine}"
              .startColumn="${this.rewriteDiff.target.startColumn}"
              .endLine="${this.rewriteDiff.target.endLine}"
              .endColumn="${this.rewriteDiff.target.endColumn}"
              .isParagraphFallback="${this.rewriteDiff.target.isParagraphFallback}"
              .goal="${this.rewriteDiff.goal}"
              .translateTo="${this.rewriteDiff.translateTo ?? ''}"
              .requestNonce="${this.rewriteDiff.nonce}"
              .serverStatus="${this.aiServerStatus}"
              .initialProposedText="${this.rewriteDiff.initialProposedText}"
              @accept="${(e: CustomEvent<RewriteDiffAcceptDetail>) => void this.handleAcceptRewriteDiff(e.detail)}"
              @reject="${() => this.handleRejectRewriteDiff()}"
              @open-settings="${() => this.openAiSettings()}"
              @refresh-ai-status="${() => void this.refreshAiStatus()}"
            ></viewer-rewrite-diff>
          `
        : nothing}
      <app-code-editor
        ?hidden="${Boolean(this.rewriteDiff)}"
        .value="${this.editorValue}"
        language="${this.activeFileKind === 'markdown' ? 'markdown' : this.activeCodeLanguage || 'plaintext'}"
        theme="${dark ? 'dark' : 'light'}"
        line-numbers="${this.mdLineNumbers}"
        word-wrap="${this.mdWordWrap}"
        folding="off"
        font-size="${Math.round(14 * (this.readerScale / 100))}"
        .editorOptions="${this.editorOptions}"
        add-ai-context-label="${t.ai.addToContextEditor}"
        ask-ai-label="${t.ai.askAboutSelectionEditor}"
        rewrite-diff-label="${t.ai.compareDiffEditor}"
        translate-label="${t.ai.translateEditor}"
        title="${t.viewer.findInText}"
        @editor-scroll="${(e: CustomEvent<{ fraction: number; centerLine: number }>) => this.handleEditorScroll(e.detail)}"
        @editor-selection-change="${(e: CustomEvent<CodeEditorSelectionDetail>) => {
          this.editorHasSelection = e.detail.hasSelection;
          if (e.detail.hasSelection) this.pinActiveTab();
        }}"
        @ai-add-context="${(e: CustomEvent<CodeEditorAskAiDetail>) => this.addAiContextFragment(e.detail)}"
        @ai-ask-selection="${(e: CustomEvent<CodeEditorAskAiDetail>) => this.openAiWithSelection(e.detail)}"
        @ai-rewrite-diff="${(e: CustomEvent<CodeEditorRewriteTarget | null>) =>
          void this.launchRewriteDiff({ explicitTarget: e.detail })}"
        @ai-translate="${(e: CustomEvent<CodeEditorRewriteTarget | null>) =>
          void this.launchTranslateDiff({ explicitTarget: e.detail })}"
        @image-paste="${(e: CustomEvent<CodeEditorImagePasteDetail>) =>
          void this.insertImageAsset(e.detail.name, e.detail.base64)}"
        @change="${(e: CustomEvent<{ value: string }>) => {
          this.editorValue = e.detail.value;
          this.setDirty(e.detail.value !== this.savedContent);
          this.syncDraftMetadata(e.detail.value);
          if (this.activeFileKind === 'markdown') {
            this.schedulePreview();
          } else if (this.activeFileKind === 'convertible-text' && this.mode === 'split' && this.doc) {
            if (this.previewTimer !== null) window.clearTimeout(this.previewTimer);
            const label = this.doc.label;
            const nextVal = e.detail.value;
            this.previewTimer = window.setTimeout(() => {
              this.previewTimer = null;
              if (this.activeFileKind === 'convertible-text' && this.doc?.label === label) {
                void this.runTextConverter(label, nextVal, nextVal.length);
              }
            }, 180);
          }
        }}"
      ></app-code-editor>
      <viewer-editor-statusbar
        .lang="${this.currentLang}"
        .stats="${stats}"
        .fileMeta="${this.fileMetaItems()}"
        .diagIndex="${this.diagIndex}"
        .fileEncodingLabel="${this.fileEncodingLabel()}"
        .encodingOptions="${TEXT_ENCODINGS}"
        @file-encoding-change="${(e: CustomEvent<{ name: string }>) =>
          void this.handleFileEncodingChange(e.detail.name)}"
        @editor-diag-click="${(e: CustomEvent<EditorDiagClickDetail>) => {
          this.editorEl()?.revealLine(e.detail.line);
          if (e.detail.count > 1) {
            this.diagIndex = (e.detail.activeIdx + 1) % e.detail.count;
          }
        }}"
      ></viewer-editor-statusbar>
      ${this.missing
        ? html`<div class="missing-note mono">${t.viewer.createFileHint}</div>`
        : nothing}
    `;
  }

  private refreshChapterAnnCounts() {
    this.annotationsController.refreshChapterCounts();
  }

  private loadDocAnnotations(doc = this.doc) {
    this.annotationsController.loadDoc(doc);
  }

  private persistDocAnnotations(next: TextAnnotation[]) {
    this.annotationsController.persistDoc(next);
  }

  private openAnnotationComposer(anchor: AnnotationAnchorRequest) {
    return this.annotationsController.openComposer(anchor);
  }

  private openAnnotationEditor(ann: TextAnnotation) {
    return this.annotationsController.openEditor(ann);
  }

  private saveAnnotationModal() {
    return this.annotationsController.saveModal();
  }

  private deleteAnnotation(id: string) {
    this.annotationsController.delete(id);
  }

  private insertComposerSnippet(prefix: string, suffix = '', placeholder = '') {
    this.annotationsController.insertComposerSnippet(prefix, suffix, placeholder);
  }

  private expandAllNotes() {
    this.annotationsController.expandAll();
  }

  private collapseAllNotes() {
    this.annotationsController.collapseAll();
  }

  private isCurrentBookmarked(): boolean {
    return this.bookmarksController.isCurrentBookmarked();
  }

  private toggleBookmark() {
    this.bookmarksController.toggle();
  }

  private deleteBookmark(id: string) {
    this.bookmarksController.delete(id);
  }

  private handleBookmarkReorder(detail: BookmarkReorderDetail) {
    this.bookmarksController.reorder(detail);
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
    this.navCoordinator.cancelPendingSpy();
    this.scrollMemory.beginProgrammaticScroll();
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
      this.scrollMemory.endProgrammaticScroll(1000);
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
    return this.printExportController.exportStudyNotes();
  }

  private buildCommandPaletteItems(t: TranslationType): CommandPaletteItem[] {
    return buildPaletteItems(t, {
      screen: this.screen,
      mode: this.mode,
      doc: this.doc,
      missing: this.missing,
      dirty: this.dirty,
      webLibrary: this.webLibrary,
      canEdit: this.canEditDoc,
      isExternalDoc: this.isExternalDoc,
      bookOpen: this.bookSectionOpen,
      rootPath: this.rootPath,
      toc: this.toc,
      activeChapterId: this.activeChapterId,
      completedChapters: this.completedChapters,
      isCurrentBookmarked: this.isCurrentBookmarked(),
      adjacent: this.adjacentChapters(),
      navCanBack: this.navCanBack,
      navCanForward: this.navCanForward,
      navBackLabel: this.navBackLabel,
      navForwardLabel: this.navForwardLabel,
      docAnnotationCount: this.docAnnotations.length,
      catalogOpen: this.catalogOpen,
      sidebarOpen: this.sidebarOpen,
      outlineOpen: this.outlineOpen,
      zenMode: this.zenMode,
      scratchpadOpen: this.scratchpadOpen,
      whiteboardOpen: this.whiteboardOpen,
      aiOpen: this.aiOpen,
      studyMode: this.studyMode,
      readerScale: this.readerScale,
      readerWidth: store.customization.readerWidth,
      zoomScales: ZOOM_SCALES,
      mdLineNumbers: this.mdLineNumbers,
      mdWordWrap: this.mdWordWrap,
      currentLang: this.currentLang,
      theme: store.customization.theme,
      isTauri: isTauri(),
      setMode: (mode) => this.setMode(mode),
      setReaderWidth: (width) => store.setReaderWidth(width),
      save: () => void this.save(),
      saveAs: () => void this.saveAs(),
      hasAnyDirty: this.hasAnyDirtyTab(),
      saveAll: () => void this.saveAllDirty(),
      goHistory: (dir) => this.goHistory(dir),
      openContents: () => this.documentOpener.openContents(),
      navigateChapter: (target) => this.navigateChapter(target),
      scrollToTop: () => this.scrollToTop(),
      openBookSearch: () => void this.openBookSearch(),
      toggleCatalog: () => this.toggleCatalog(),
      toggleBookmark: () => this.toggleBookmark(),
      toggleStudyMode: () => this.toggleStudyMode(),
      toggleScratchpad: () => this.toggleScratchpad(),
      toggleWhiteboard: () => this.toggleWhiteboard(),
      toggleAi: () => this.toggleAi(),
      runAiAction: (action) => this.runAiQuickAction(action),
      runAiRewriteDiff: () => void this.launchRewriteDiff(),
      openAiSettings: () => this.openAiSettings(),
      toggleChapterCompleted: (file) => this.toggleChapterCompleted(file),
      expandAllNotes: () => this.expandAllNotes(),
      collapseAllNotes: () => this.collapseAllNotes(),
      exportStudyNotes: () => void this.exportStudyNotes(),
      openBookBuilder: (tab) => void this.openBookBuilder(tab),
      printDocument: () => void this.printDocument(),
      toggleSidebar: () => this.toggleSidebar(),
      toggleOutline: () => this.toggleOutline(),
      toggleZenMode: () => this.toggleZenMode(),
      zoomStep: (delta) => this.zoomStep(delta),
      zoomTo: (pct) => this.zoomTo(pct),
      editorCommand: (command) => this.editorCommand(command),
      runEditorFind: () => this.editorEl()?.getEditor()?.getAction('actions.find')?.run(),
      toggleEditorOption: (option) => this.toggleEditorOption(option),
      openEditorOptions: () => void this.openEditorOptions(),
      openCreateBook: () => void this.openCreateBook(),
      openBookDialog: () => void this.openBookDialog(),
      checkDemoUpdates: () => void this.openDemoUpdatesManager(),
      createNewFile: () => this.documentOpener.createNewFile(),
      openCompareWithCurrent: () => this.openCompareWithCurrent(),
      openCompareTwoFiles: () => this.openCompareTwoFiles(),
      pickMdFile: () => void this.pickMdFile(),
      pickBooksDir: () => void this.pickBooksDir(),
      revealBookDir: () => void revealBookDir(),
      closeBook: () => this.closeBook(),
      openReadingArea: () => this.openReadingArea(),
      hasModeChoice: this.hasModeChoice,
      duplicateWindow: () => this.duplicateWindow(),
      reloadWindow: () => this.reloadWindow(),
      quitApp: () => void quitApp(),
      openSettings: () => {
        this.settingsOpen = true;
        if (!this.webLibrary) void this.pandocController.refreshStatus();
      },
      openPandocImport: this.webLibrary ? undefined : () => void this.pandocController.openImport(),
      openPandocExport: this.webLibrary ? undefined : () => void this.pandocController.openExport(),
      openShortcuts: () => {
        this.shortcutsOpen = true;
      },
      setLanguage: (lang) => store.setLanguage(lang),
      setTheme: (theme) => store.setTheme(theme),
      openDoc: (chapter) => this.documentOpener.openDoc(chapter),
    });
  }

  private getPandocModalContext(t: TranslationType) {
    const plat = this.pandocStatus.platform || undefined;
    const activeLib = this.libraries.find((l) => l.id === this.activeLibraryId) ?? null;
    const rawProjectDir = this.rootPath || activeLib?.path || this.booksDir || '';
    const targetDir = rawProjectDir ? normalizePlatformPath(rawProjectDir, undefined, plat) : '';

    const bookPath = this.rootPath ? normalizePlatformPath(this.rootPath, undefined, plat) : '';
    const bookTitle = this.toc?.title || (this.rootPath ? getPathBaseName(this.rootPath) : '');
    const chapterCount = this.toc
      ? this.toc.parts.reduce((acc, part) => acc + part.chapters.length, 0)
      : 0;

    let docPath = '';
    let exportDir = targetDir;
    let exportBaseName = bookTitle || 'document';
    const docTitle = this.doc?.label || '';

    if (this.doc?.file) {
      if (isLibraryDocPath(this.doc.file)) {
        const parsed = parseLibraryDocPath(this.doc.file);
        const lib = parsed ? this.libraries.find((l) => l.id === parsed.libraryId) : null;
        if (parsed && lib?.path) {
          docPath = joinPlatformPath(lib.path, parsed.relPath, plat);
          exportDir = getPathDirName(docPath, plat) || normalizePlatformPath(lib.path, undefined, plat);
          exportBaseName = getPathBaseName(parsed.relPath) || docTitle;
        } else if (parsed) {
          docPath = normalizePlatformPath(parsed.relPath, undefined, plat);
          exportBaseName = getPathBaseName(parsed.relPath) || docTitle;
        }
      } else if (/^(draft|local-file|drop):/i.test(this.doc.file)) {
        docPath = '';
        exportBaseName = this.doc.file.replace(/^(draft|local-file|drop):/i, '') || docTitle || 'document';
      } else if (!this.doc.external && this.rootPath) {
        docPath = joinPlatformPath(this.rootPath, this.doc.file, plat);
        exportDir = getPathDirName(docPath, plat) || bookPath;
        exportBaseName = getPathBaseName(this.doc.file) || docTitle;
      } else {
        docPath = normalizePlatformPath(this.doc.file, undefined, plat);
        exportDir = getPathDirName(docPath, plat) || targetDir;
        exportBaseName = getPathBaseName(docPath) || docTitle;
      }
    }

    const quickDirs: PandocQuickDir[] = [];
    const pushDir = (label: string, path: string) => {
      if (!path) return;
      quickDirs.push({ label, path: normalizePlatformPath(path, undefined, plat) });
    };
    if (this.rootPath) pushDir(t.pandoc.quickProjectRoot, this.rootPath);
    if (activeLib?.path) pushDir(activeLib.name || t.pandoc.quickProjectRoot, activeLib.path);
    if (this.booksDir) pushDir(t.pandoc.quickBooksDir, this.booksDir);

    return {
      targetDir,
      quickDirs,
      exportDir,
      exportBaseName,
      docTitle,
      docPath,
      bookTitle,
      bookPath,
      chapterCount,
    };
  }

  private getActiveCompareRef(): CompareFileRef | null {
    if (!this.doc?.file) return null;
    const lib = isLibraryDocPath(this.doc.file) ? parseLibraryDocPath(this.doc.file) : null;
    return {
      id: this.doc.file,
      label: this.doc.label || this.doc.file,
      path: this.doc.file,
      kind: 'active',
      dirty: this.dirty,
      language: detectCompareLanguage(this.doc.file),
      libraryId: lib?.libraryId,
      relPath: lib?.relPath,
      content: this.editorValue,
    };
  }

  private getCompareCandidates(): CompareFileRef[] {
    return buildCompareCandidates({
      activeDoc: this.doc?.file
        ? {
            file: this.doc.file,
            label: this.doc.label || this.doc.file,
            content: this.editorValue,
            dirty: this.dirty,
            external: this.doc.external,
          }
        : null,
      openTabs: this.openTabs,
      tabBuffers: this.tabBuffers,
      toc: this.toc,
      contentsFile: this.hasActiveBook ? this.contentsFile : undefined,
    });
  }

  private tabToCompareRef(tabId: string): CompareFileRef | null {
    if (this.doc?.file === tabId) return this.getActiveCompareRef();
    const tab = this.openTabs.find((t) => t.id === tabId);
    if (!tab) return null;
    const buf = this.tabBuffers.get(tab.path) ?? this.tabBuffers.get(tab.id);
    const lib = isLibraryDocPath(tab.path) ? parseLibraryDocPath(tab.path) : null;
    return {
      id: tab.path,
      label: tab.label || tab.path,
      path: tab.path,
      kind: lib ? 'library' : tab.kind === 'file' ? 'external' : 'tab',
      dirty: Boolean(buf?.dirty || tab.dirty),
      language: detectCompareLanguage(tab.path),
      libraryId: lib?.libraryId,
      relPath: lib?.relPath,
      content: buf ? buf.content : undefined,
    };
  }

  private openFileDiffPair(left: CompareFileRef | null, right: CompareFileRef | null) {
    this.fileDiffLeft = left;
    this.fileDiffRight = right;
    this.fileDiffOpen = true;
  }

  private openCompareWithCurrent() {
    const active = this.getActiveCompareRef();
    if (!active) {
      this.openCompareTwoFiles();
      return;
    }
    const candidates = this.getCompareCandidates();
    const fallbackRight = candidates.find((c) => c.id !== active.id) ?? null;
    this.openFileDiffPair(active, fallbackRight);
  }

  private openCompareTwoFiles() {
    const candidates = this.getCompareCandidates();
    const left = this.compareAnchorRef ?? candidates[0] ?? null;
    const right = candidates.find((c) => c.id !== left?.id) ?? null;
    this.openFileDiffPair(left, right);
  }

  private openCompareTabWithCurrent(tabId: string) {
    const active = this.getActiveCompareRef();
    const target = this.tabToCompareRef(tabId);
    if (!active || !target) return;
    this.openFileDiffPair(active, target);
  }

  private selectTabForCompare(tabId: string) {
    this.compareAnchorRef = this.tabToCompareRef(tabId);
  }

  private openCompareTabWithSelected(tabId: string) {
    const anchor = this.compareAnchorRef;
    const target = this.tabToCompareRef(tabId);
    if (!anchor || !target) return;
    this.openFileDiffPair(anchor, target);
  }

  private openCompareLibraryWithCurrent(libraryId: string, relPath: string, name: string) {
    const active = this.getActiveCompareRef();
    const target = buildLibraryCompareRef(libraryId, relPath, name, this.tabBuffers);
    if (!active) {
      this.openFileDiffPair(target, null);
      return;
    }
    this.openFileDiffPair(active, target);
  }

  private selectLibraryFileForCompare(libraryId: string, relPath: string, name: string) {
    this.compareAnchorRef = buildLibraryCompareRef(libraryId, relPath, name, this.tabBuffers);
  }

  private openCompareLibraryWithSelected(libraryId: string, relPath: string, name: string) {
    const anchor = this.compareAnchorRef;
    const target = buildLibraryCompareRef(libraryId, relPath, name, this.tabBuffers);
    if (!anchor) {
      this.openFileDiffPair(target, null);
      return;
    }
    this.openFileDiffPair(anchor, target);
  }

  private async pickCompareDiskFile(): Promise<CompareFileRef | null> {
    const path = await chooseMdFile();
    if (!path) return null;
    const label = path.split(/[\\/]/).pop() || path;
    return buildDiskCompareRef(path, label);
  }

  private async resolveCompareFile(ref: CompareFileRef): Promise<CompareLoadResult> {
    const fc = getTranslation(this.currentLang).fileCompare;
    if (this.doc?.file && ref.path === this.doc.file) {
      return {
        ok: true,
        content: this.editorValue,
        language: detectCompareLanguage(ref.path),
        dirty: this.dirty,
      };
    }

    const buf = this.tabBuffers.get(ref.path) ?? this.tabBuffers.get(ref.id);
    if (buf) {
      return {
        ok: true,
        content: buf.content,
        language: detectCompareLanguage(ref.path),
        dirty: buf.dirty,
      };
    }

    const lib = ref.libraryId && ref.relPath
      ? { libraryId: ref.libraryId, relPath: ref.relPath }
      : isLibraryDocPath(ref.path)
        ? parseLibraryDocPath(ref.path)
        : null;

    let res: { ok: boolean; content?: string; isBinary?: boolean; error?: string };
    if (lib) {
      res = await readLibraryFile(lib.libraryId, lib.relPath);
    } else if (ref.kind === 'external' || /^([a-zA-Z]:[\\/]|\/)/.test(ref.path)) {
      res = await readAny(ref.path);
    } else if (this.rootPath) {
      res = await readBookFile(this.rootPath, ref.path);
    } else {
      res = await readAny(ref.path);
    }

    if (!res.ok) {
      return { ok: false, error: res.error || fc.loadError };
    }
    if (res.isBinary) {
      return { ok: false, error: fc.binaryError };
    }
    const content = res.content ?? '';
    if (new TextEncoder().encode(content).length > MAX_COMPARE_BYTES) {
      return { ok: false, error: fc.tooLargeError };
    }
    if (isLikelyBinaryText(content)) {
      return { ok: false, error: fc.binaryError };
    }
    return {
      ok: true,
      content,
      language: detectCompareLanguage(ref.path),
      dirty: false,
    };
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
    // a library file gets its image saved in the folder matching the file: the
    // images/ subfolder next to it, not the book's images folder
    const libDoc = this.libraryDocInfo();
    const res = await saveBookImage(filename, base64, libDoc ?? undefined);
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

  private async handleWebZipFile(file: File) {
    const t = getTranslation(this.currentLang);
    if (!isBookArchiveName(file.name)) {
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
      this.documentOpener.openBook(res.root);
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      this.showNotice(t.library.failed.replace('{error}', msg));
    }
  }

  private async handleBrowserDropFile(file: File) {
    if (isBookArchiveName(file.name)) {
      if (this.webLibrary) {
        await this.handleWebZipFile(file);
        return;
      }
      const buf = await file.arrayBuffer();
      this.bookOpen = true;
      await this.updateComplete;
      await this.openModalRef.value?.loadDroppedZip(file.name, new Uint8Array(buf));
      return;
    }
    await this.documentOpener.openBrowserMdFiles([file]);
  }

  private async handleDroppedPaths(paths: string[]) {
    const t = getTranslation(this.currentLang).viewer;
    for (const rawPath of paths) {
      const info = await inspectDroppedPath(rawPath);
      if (info.kind === 'book') {
        this.documentOpener.openBook(info.path);
        return;
      }
      if (info.kind === 'md') {
        this.documentOpener.openMdFile(info.path);
        return;
      }
      if (info.kind === 'zip') {
        this.bookOpen = true;
        await this.updateComplete;
        await this.openModalRef.value?.openWithZipPath(info.path);
        return;
      }
    }
    this.showNotice(t.dropUnsupported);
  }

}
