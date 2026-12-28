// The document opener: the open*/doOpen* chains (book, contents, chapter,
// book-relative file, picked markdown file) and the unsaved-changes pending
// machine behind the confirm dialog. All shared state (doc, screen, rootPath,
// dirty, …) stays in the shell; the opener reads and writes it through the
// narrow context below and reaches the document core (preview, annotations,
// scroll) the same way.
import { getTranslation } from '../../i18n';
import type { SupportedLang } from '../../types';
import { clearBookImageCache } from '../../domain/book-images';
import type { NavEntrySource, NavHistoryEntry } from '../../domain/nav-history';
import {
  confirmWindowClose,
  readFile,
  readAny,
  removeBook,
  setBookRoot,
  type OpenFile,
} from '../../domain/api';
import type { TocChapter } from '../../domain/toc';
import type { WebNavSnapshot } from '../../domain/web-nav';
import type { TextAnnotation } from '../../domain/annotations';

import { isDraftPath, nextDraftEntry } from '../../domain/open-files';
import { parseLibraryDocPath } from '../../domain/libraries';
import type { TabDocBuffer } from '../../domain/tab-buffers';

// the opened document: a book file (path relative to the book root) or a file the
// reader picked outside the book (external, an absolute path) or a brand-new draft
export interface OpenDoc {
  id: string;
  label: string;
  file: string;
  external?: boolean;
  draft?: boolean;
  localOnly?: boolean;
}

// the place a navigation points at, carried through the chains
export interface NavMeta {
  source?: NavEntrySource;
  targetLabel?: string;
  scrollTop?: number;
}

// the pending switch behind the unsaved-changes dialog: a chapter, contents
// (chapter: null), a book-relative file (bookFile), a book from the library (bookRoot),
// a picked file (mdPath), closing the book (close), or closing the window (quit)
export interface OpenPending {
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
  newFile?: boolean;
  close?: boolean;
  quit?: boolean;
  // taking the current book out of the list behind the unsaved-changes dialog
  removeRoot?: string;
  // switching to another library file behind the unsaved-changes dialog
  libOpen?: { libraryId: string; relPath: string; name: string; size: number };
  // closing an open document tab (including the last tab) behind the dialog
  closeTabId?: string;
  // remaining tab IDs queued behind closeTabId for Close Others / Left / Right / All
  closeTabQueue?: string[];
  // runs once every queued tab is closed: the batch's continuation (e.g. the
  // book switch that waits for the previous book's tabs to close first)
  closeTabContinuation?: () => void;
}

export interface BrowserLocalFile {
  name: string;
  defaultName?: string;
  content: string;
  savedContent?: string;
  dirty?: boolean;
  bytes?: Uint8Array;
  blobUrl?: string;
  size?: number;
  isBinary?: boolean;
}

export interface DocumentOpenerContext {
  getCurrentLang(): SupportedLang;
  isDirty(): boolean;
  canStashActiveDoc(): boolean;
  stashActiveDoc(): void;
  openLibraryFileNow(libraryId: string, relPath: string, name: string, size: number): void;
  getDoc(): OpenDoc | null;
  setDoc(doc: OpenDoc | null): void;
  getEditorValue(): string;
  getRootPath(): string;
  setRootPath(path: string): void;
  setConfirmOpen(open: boolean): void;
  setActiveChapterId(id: string | null): void;
  setActiveHeadingIndex(index: number): void;
  setScreen(screen: 'start' | 'book'): void;
  setSidebarTab(tab: 'book' | 'libraries' | 'files'): void;
  setZenMode(on: boolean): void;
  setCatalogOpen(open: boolean): void;
  setSearchOpen(open: boolean): void;
  getMobileViewport(): boolean;
  getWebLibrary(): boolean;
  getContentsFile(): string;
  getOpenFiles(): OpenFile[];
  setOpenFiles(files: OpenFile[]): void;
  setDocAnnotations(annotations: TextAnnotation[]): void;
  getBrowserLocalFiles(): Map<string, BrowserLocalFile>;
  saveScrollPos(): void;
  showNotice(message: string): void;
  loadBook(openFirstChapter?: boolean, target?: { file: string; anchor?: string; line?: number }): Promise<void>;
  ensureLastBookLoaded?: () => Promise<void>;
  refreshBooks(): Promise<void>;
  loadDocAnnotations(): void;
  fileContentAndPreview(content: string, missing: boolean, savedContentOverride?: string): Promise<void>;
  scrollAfterLoad(anchor?: string, line?: number, scrollTop?: number): Promise<void>;
  doJumpInCurrentFile(line?: number, anchor?: string, navMeta?: NavMeta): Promise<void>;
  scrollToTop(): void;
  closeMobileOverlays(): void;
  clearHoverPreview(): void;
  captureDepartureScroll(includeResumeScroll?: boolean, flushSpy?: boolean): void;
  recordNavEntry(entry: NavHistoryEntry): void;
  syncOpenFilesList(action: 'add' | 'remove', path: string, name?: string): Promise<OpenFile[]>;
  lastKey(): string;
  save(): Promise<boolean>;
  ensureEditModeForNewFile(): void;
  ensureViewModeForReadOnly(): void;
  focusNewFileEditor(): void;
  restoreHistoryIndex(targetIndex: number): Promise<void>;
  cancelPendingSpy(): void;
  unmutePush(): void;
  beginProgrammaticScroll(): void;
  endProgrammaticScroll(tailMs?: number): void;
  onResetFileView?: () => void;
  openSpecialExternalFile?: (path: string, zen: boolean) => Promise<boolean>;
  completeTabClose?: (id: string, discardDirty?: boolean) => void;
  getTabBuffer?: (file: string) => TabDocBuffer | undefined;
  deleteTabBuffer?: (file: string) => void;
  getFirstDirtyTabId?: () => string | null;
  focusTabForClose?: (id: string) => Promise<void>;
  hasOpenTab?: (id: string) => boolean;
  isTabDirty?: (id: string) => boolean;
  /** a document finished opening: the shell may re-decode it (saved reading
   *  encoding); fires after the first render, no-op when nothing is saved */
  afterDocumentOpen?: (file: string) => void;
  /** Closes the tabs bound to the current book (chapters, contents, book
   *  files) before a book switch; dirty ones are confirmed while the old root
   *  is still active. Returns true when tabs were found and the switch is
   *  queued behind their close (`proceed` then re-enters the switch). */
  closeBookTabsBeforeSwitch?: (proceed: () => void) => boolean;
  /** the unsaved-changes dialog behind a tab-close batch was cancelled */
  onTabCloseBatchCancel?: () => void;
}

export class DocumentOpener {
  // the pending switch behind the unsaved-changes dialog (see OpenPending)
  private pendingEntry: OpenPending | null = null;

  constructor(private readonly ctx: DocumentOpenerContext) {}

  /** the pending switch the confirm dialog must resolve */
  get pending(): OpenPending | null {
    return this.pendingEntry;
  }

  /** a shell entry point queues a switch behind the unsaved-changes dialog */
  setPending(pending: OpenPending): void {
    this.pendingEntry = pending;
  }

  /** Returns true when leaving the current document requires user confirmation;
   * in-memory drafts and browser local files are stashed transparently instead. */
  private shouldPromptBeforeSwitch(): boolean {
    if (this.ctx.canStashActiveDoc()) {
      this.ctx.stashActiveDoc();
      return false;
    }
    return this.ctx.isDirty();
  }

  /** switch the app to a book of the library; unsaved changes are confirmed the
   * same way as a chapter switch */
  openBook(root: string) {
    if (this.shouldPromptBeforeSwitch()) {
      this.setPending({ chapter: null, bookRoot: root });
      this.ctx.setConfirmOpen(true);
      return;
    }
    void this.doOpenBook(root);
  }

  async doOpenBook(
    root: string,
    options?: { openFirstChapter?: boolean; target?: { file: string; anchor?: string; line?: number } }
  ) {
    // the previous book's tabs are paths relative to the old root: close them
    // first (dirty ones confirmed while the old book is still active, so their
    // edits save into the right folder); the continuation re-enters this switch
    const queued = this.ctx.closeBookTabsBeforeSwitch?.(
      () => void this.doOpenBook(root, options),
    );
    if (queued) return;
    this.ctx.saveScrollPos();
    const res = await setBookRoot(root);
    if (!res.ok) {
      // the book folder was moved or deleted: say so instead of silently staying
      // on the current screen — the tile click visibly does nothing otherwise
      const t = getTranslation(this.ctx.getCurrentLang());
      this.ctx.showNotice(res.message ? `${t.viewer.bookOpenFailed}: ${res.message}` : t.viewer.bookOpenFailed);
      return;
    }
    clearBookImageCache(this.ctx.getRootPath());
    this.ctx.setRootPath(res.root ?? root);
    clearBookImageCache(this.ctx.getRootPath());
    await this.ctx.loadBook(Boolean(options?.openFirstChapter), options?.target);
    void this.ctx.refreshBooks();
  }

  openContents(anchor?: string, line?: number, navMeta?: NavMeta) {
    if (this.ctx.getMobileViewport()) this.ctx.closeMobileOverlays();
    if (this.ctx.getDoc()?.id === 'contents') {
      if ((line && line > 0) || anchor || typeof navMeta?.scrollTop === 'number') {
        void this.ctx.doJumpInCurrentFile(line, anchor, navMeta);
      } else {
        this.ctx.scrollToTop();
      }
      return;
    }
    if (this.shouldPromptBeforeSwitch()) {
      this.setPending({
        chapter: null,
        anchor,
        line,
        scrollTop: navMeta?.scrollTop,
        navSource: navMeta?.source,
        navTargetLabel: navMeta?.targetLabel,
      });
      this.ctx.setConfirmOpen(true);
      return;
    }
    void this.doOpenContents(anchor, line, navMeta);
  }

  async doOpenContents(anchor?: string, line?: number, navMeta?: NavMeta) {
    const label = getTranslation(this.ctx.getCurrentLang()).viewer.contentsDoc;
    this.ctx.captureDepartureScroll(true, true);
    this.ctx.cancelPendingSpy();
    this.ctx.beginProgrammaticScroll();
    try {
      this.ctx.recordNavEntry({
        kind: 'book',
        file: this.ctx.getContentsFile(),
        label,
        anchor: anchor || undefined,
        line: line && line > 0 ? line : undefined,
        scrollTop: navMeta?.scrollTop,
        targetLabel: navMeta?.targetLabel || anchor || label,
        source: navMeta?.source ?? (line ? 'search' : anchor ? 'outline' : 'open'),
      });
      this.ctx.saveScrollPos();
      if (this.ctx.canStashActiveDoc()) this.ctx.stashActiveDoc();
      this.ctx.setSidebarTab('book');
      this.ctx.onResetFileView?.();
      const contentsFile = this.ctx.getContentsFile();
      const buffered = this.ctx.getTabBuffer?.(contentsFile);
      this.ctx.setDoc({ id: 'contents', label, file: contentsFile });
      this.ctx.ensureViewModeForReadOnly();
      this.ctx.setActiveChapterId('contents');
      this.ctx.loadDocAnnotations();
      if (buffered) {
        await this.ctx.fileContentAndPreview(buffered.content, false, buffered.savedContent);
      } else {
        const res = await readFile(contentsFile);
        await this.ctx.fileContentAndPreview(res.content ?? '', !res.ok);
      }
      this.ctx.setActiveHeadingIndex(0);
      await this.ctx.scrollAfterLoad(anchor, line, navMeta?.scrollTop);
      this.ctx.afterDocumentOpen?.(contentsFile);
    } finally {
      this.ctx.endProgrammaticScroll(1000);
    }
  }

  // a TOC chapter link: open the chapter file the link points to
  openDoc(
    chapter: TocChapter,
    anchor?: string,
    line?: number,
    navMeta?: NavMeta
  ) {
    if (this.ctx.getMobileViewport()) this.ctx.closeMobileOverlays();
    if (this.shouldPromptBeforeSwitch()) {
      this.setPending({
        chapter,
        anchor,
        line,
        scrollTop: navMeta?.scrollTop,
        navSource: navMeta?.source,
        navTargetLabel: navMeta?.targetLabel,
      });
      this.ctx.setConfirmOpen(true);
      return;
    }
    void this.doOpen(chapter, anchor, line, navMeta);
  }

  async doOpen(
    chapter: TocChapter,
    anchor?: string,
    line?: number,
    navMeta?: NavMeta
  ) {
    this.ctx.captureDepartureScroll(true, true);
    this.ctx.cancelPendingSpy();
    this.ctx.beginProgrammaticScroll();
    try {
      this.ctx.recordNavEntry({
        kind: 'book',
        file: chapter.file,
        label: chapter.label,
        anchor: anchor || undefined,
        line: line && line > 0 ? line : undefined,
        scrollTop: navMeta?.scrollTop,
        targetLabel: navMeta?.targetLabel || anchor || chapter.label,
        source: navMeta?.source ?? (line ? 'search' : anchor ? 'outline' : 'open'),
      });
      this.ctx.saveScrollPos();
      if (this.ctx.canStashActiveDoc()) this.ctx.stashActiveDoc();
      this.ctx.setSidebarTab('book');
      const buffered = this.ctx.getTabBuffer?.(chapter.file);
      const res = buffered ? { ok: true, content: buffered.content } : await readFile(chapter.file);
      this.ctx.onResetFileView?.();
      this.ctx.setDoc({ id: chapter.id, label: chapter.label, file: chapter.file });
      this.ctx.ensureViewModeForReadOnly();
      this.ctx.loadDocAnnotations();
      await this.ctx.fileContentAndPreview(
        res.content ?? '',
        !res.ok,
        buffered?.savedContent,
      );
      this.ctx.setActiveChapterId(chapter.id);
      localStorage.setItem(this.ctx.lastKey(), chapter.file);
      this.ctx.setActiveHeadingIndex(0);
      await this.ctx.scrollAfterLoad(anchor, line, navMeta?.scrollTop);
      this.ctx.afterDocumentOpen?.(chapter.file);
    } finally {
      this.ctx.endProgrammaticScroll(1000);
    }
  }

  // open any book-relative markdown file linked inside prose (e.g. appendix not listed in TOC)
  openBookFile(
    file: string,
    anchor?: string,
    line?: number,
    navMeta?: NavMeta
  ) {
    if (this.ctx.getMobileViewport()) this.ctx.closeMobileOverlays();
    if (this.shouldPromptBeforeSwitch()) {
      this.setPending({
        chapter: null,
        bookFile: file,
        anchor,
        line,
        scrollTop: navMeta?.scrollTop,
        navSource: navMeta?.source,
        navTargetLabel: navMeta?.targetLabel,
      });
      this.ctx.setConfirmOpen(true);
      return;
    }
    void this.doOpenBookFile(file, anchor, line, navMeta);
  }

  async doOpenBookFile(
    file: string,
    anchor?: string,
    line?: number,
    navMeta?: NavMeta
  ) {
    this.ctx.captureDepartureScroll(true, true);
    this.ctx.cancelPendingSpy();
    this.ctx.beginProgrammaticScroll();
    try {
      this.ctx.recordNavEntry({
        kind: 'book',
        file,
        label: file,
        anchor: anchor || undefined,
        line: line && line > 0 ? line : undefined,
        scrollTop: navMeta?.scrollTop,
        targetLabel: navMeta?.targetLabel || anchor || file,
        source: navMeta?.source ?? (line ? 'search' : anchor ? 'outline' : 'open'),
      });
      this.ctx.saveScrollPos();
      if (this.ctx.canStashActiveDoc()) this.ctx.stashActiveDoc();
      this.ctx.setSidebarTab('book');
      const buffered = this.ctx.getTabBuffer?.(file);
      const res = buffered ? { ok: true, content: buffered.content } : await readFile(file);
      this.ctx.onResetFileView?.();
      this.ctx.setDoc({ id: `file:${file}`, label: file, file });
      this.ctx.ensureViewModeForReadOnly();
      this.ctx.loadDocAnnotations();
      await this.ctx.fileContentAndPreview(
        res.content ?? '',
        !res.ok,
        buffered?.savedContent,
      );
      this.ctx.setActiveChapterId(`file:${file}`);
      this.ctx.setActiveHeadingIndex(0);
      await this.ctx.scrollAfterLoad(anchor, line, navMeta?.scrollTop);
      this.ctx.afterDocumentOpen?.(file);
    } finally {
      this.ctx.endProgrammaticScroll(1000);
    }
  }

  // markdown files picked in the browser (the file input and the drop): they join
  // the in-memory list and the opened-files list, the first one opens
  async openBrowserMdFiles(files: File[]) {
    if (files.length === 0) {
      this.ctx.showNotice(getTranslation(this.ctx.getCurrentLang()).viewer.dropUnsupported);
      return;
    }
    const loaded = await Promise.all(
      files.map(async (file) => {
        const key = `local-file:${file.name}`;
        const ext = (file.name.split('.').pop() || '').toLowerCase();
        const isImg = /^(png|jpe?g|gif|webp|svg|bmp|ico|avif)$/.test(ext);
        if (isImg) {
          return {
            key,
            name: file.name,
            content: '',
            blobUrl: URL.createObjectURL(file),
            size: file.size,
            isBinary: true,
          };
        }
        const buf = new Uint8Array(await file.arrayBuffer());
        const checkLen = Math.min(buf.length, 4096);
        let isBinary = false;
        for (let i = 0; i < checkLen; i++) {
          if (buf[i] === 0) {
            isBinary = true;
            break;
          }
        }
        const content = isBinary ? '' : new TextDecoder('utf-8', { fatal: false }).decode(buf);
        return {
          key,
          name: file.name,
          content,
          bytes: isBinary || /^(exe|dll|sys|ocx|cpl|scr)$/.test(ext) ? buf : undefined,
          size: file.size,
          isBinary,
        };
      }),
    );
    const localFiles = this.ctx.getBrowserLocalFiles();
    for (const item of loaded) {
      localFiles.set(item.key, {
        name: item.name,
        content: item.content,
        savedContent: item.content,
        dirty: false,
        bytes: item.bytes,
        blobUrl: item.blobUrl,
        size: item.size,
        isBinary: item.isBinary,
      });
    }
    let nextOpenFiles = this.ctx.getOpenFiles();
    for (let i = loaded.length - 1; i >= 0; i--) {
      const item = loaded[i];
      nextOpenFiles = [
        { path: item.key, name: item.name, missing: false },
        ...nextOpenFiles.filter((f) => f.path !== item.key),
      ];
    }
    this.ctx.setOpenFiles(nextOpenFiles);
    this.openMdFile(loaded[0].key);
  }

  // a file the reader picked: open it as a document. The file lives outside the
  // book, so the read goes through the absolute-path API (or the browser in-memory
  // store when picked in browser mode), and the file joins the list of opened files.
  // Files handed over by the shell (the .md association at startup and the open-file
  // events while running) open in focus mode
  openMdFile(path: string, zen = false) {
    if (this.ctx.getMobileViewport()) this.ctx.closeMobileOverlays();
    const library = parseLibraryDocPath(path);
    if (library) {
      if (this.ctx.getDoc()?.file === path && !zen) {
        this.ctx.setSidebarTab('libraries');
        return;
      }
      const name = library.relPath.split('/').pop() || path;
      if (this.shouldPromptBeforeSwitch()) {
        this.setPending({
          chapter: null,
          libOpen: {
            libraryId: library.libraryId,
            relPath: library.relPath,
            name,
            size: 0,
          },
        });
        this.ctx.setConfirmOpen(true);
        return;
      }
      this.ctx.openLibraryFileNow(library.libraryId, library.relPath, name, 0);
      return;
    }
    if (this.ctx.getWebLibrary() && !this.ctx.getBrowserLocalFiles().has(path)) return;
    if (this.ctx.getDoc()?.file === path && !zen) {
      this.ctx.setSidebarTab('files');
      if (isDraftPath(path)) {
        this.ctx.ensureEditModeForNewFile();
        this.ctx.focusNewFileEditor();
      }
      return;
    }
    if (this.shouldPromptBeforeSwitch()) {
      this.setPending({ chapter: null, mdPath: path, mdZen: zen });
      this.ctx.setConfirmOpen(true);
      return;
    }
    void this.doOpenMd(path, zen);
  }

  /** Create a brand-new untitled Markdown draft and switch straight into editing. */
  createNewFile() {
    if (this.ctx.getMobileViewport()) this.ctx.closeMobileOverlays();
    const current = this.ctx.getDoc();
    if (current?.draft && this.ctx.getEditorValue().length === 0) {
      this.ctx.setCatalogOpen(false);
      this.ctx.setSearchOpen(false);
      this.ctx.setScreen('book');
      this.ctx.setSidebarTab('files');
      this.ctx.setZenMode(false);
      this.ctx.ensureEditModeForNewFile();
      this.ctx.focusNewFileEditor();
      return;
    }
    if (this.shouldPromptBeforeSwitch()) {
      this.setPending({ chapter: null, newFile: true });
      this.ctx.setConfirmOpen(true);
      return;
    }
    void this.doCreateNewFile();
  }

  async doCreateNewFile() {
    this.ctx.captureDepartureScroll(true, true);
    this.ctx.cancelPendingSpy();
    this.ctx.beginProgrammaticScroll();
    try {
      this.ctx.saveScrollPos();
      this.ctx.setZenMode(false);
      const t = getTranslation(this.ctx.getCurrentLang());
      const existingPaths = [
        ...this.ctx.getBrowserLocalFiles().keys(),
        ...this.ctx.getOpenFiles().map((f) => f.path),
      ];
      const { path, name } = nextDraftEntry(existingPaths, t.viewer.newFileUntitled);
      this.ctx.getBrowserLocalFiles().set(path, {
        name,
        defaultName: name,
        content: '',
        savedContent: '',
        dirty: false,
      });
      const id = `md:${path}`;
      this.ctx.recordNavEntry({
        kind: 'external',
        file: path,
        label: name,
        targetLabel: name,
        source: 'open',
      });
      this.ctx.setCatalogOpen(false);
      this.ctx.setSearchOpen(false);
      this.ctx.setScreen('book');
      this.ctx.setSidebarTab('files');
      if (this.ctx.getRootPath()) void this.ctx.ensureLastBookLoaded?.();
      this.ctx.onResetFileView?.();
      this.ctx.setDoc({ id, label: name, file: path, external: true, draft: true, localOnly: true });
      this.ctx.loadDocAnnotations();
      this.ctx.ensureEditModeForNewFile();
      await this.ctx.fileContentAndPreview('', false, '');
      this.ctx.setActiveChapterId(id);
      this.ctx.setActiveHeadingIndex(0);
      this.ctx.setOpenFiles(await this.ctx.syncOpenFilesList('add', path, name));
      await this.ctx.scrollAfterLoad();
      this.ctx.focusNewFileEditor();
    } finally {
      this.ctx.endProgrammaticScroll(500);
    }
  }

  async doOpenMd(path: string, zen = false) {
    this.ctx.captureDepartureScroll(true, true);
    this.ctx.cancelPendingSpy();
    this.ctx.beginProgrammaticScroll();
    try {
      this.ctx.saveScrollPos();
      if (this.ctx.canStashActiveDoc()) this.ctx.stashActiveDoc();
      // a shell-launched file opens in focus mode: a single file, no side panels
      if (zen) this.ctx.setZenMode(true);
      const buffered = this.ctx.getTabBuffer?.(path);
      const localEntry = this.ctx.getBrowserLocalFiles().get(path);
      const label = buffered?.label ?? localEntry?.name ?? path.split(/[\\/]/).filter(Boolean).pop() ?? path;
      const id = `md:${path}`;
      const isDraft = isDraftPath(path);
      const isLocalOnly = isDraft || /^(local-file|drop):/i.test(path);
      this.ctx.recordNavEntry({
        kind: 'external',
        file: path,
        label,
        targetLabel: label,
        source: 'open',
      });
      if (!isDraft && this.ctx.openSpecialExternalFile) {
        const handled = await this.ctx.openSpecialExternalFile(path, zen);
        if (handled) return;
      }
      this.ctx.onResetFileView?.();
      const res = buffered
        ? { ok: true, content: buffered.content }
        : await this.readExternalContent(path);
      this.ctx.setCatalogOpen(false);
      this.ctx.setSearchOpen(false);
      this.ctx.setScreen('book');
      this.ctx.setSidebarTab('files');
      if (this.ctx.getRootPath()) void this.ctx.ensureLastBookLoaded?.();
      this.ctx.setDoc({ id, label, file: path, external: true, draft: isDraft, localOnly: isLocalOnly });
      if (isDraft) {
        this.ctx.ensureEditModeForNewFile();
      } else {
        this.ctx.ensureViewModeForReadOnly();
      }
      if (!res.ok) {
        // the missing file opens as an empty missing document: the topbar status chip
        // («Файл не найден») is the feedback, no sidebar line
        this.ctx.setDocAnnotations([]);
        await this.ctx.fileContentAndPreview('', true);
        this.ctx.setActiveChapterId(id);
        this.ctx.setActiveHeadingIndex(0);
        this.ctx.setOpenFiles(await this.ctx.syncOpenFilesList('add', path, label));
        return;
      }
      this.ctx.loadDocAnnotations();
      const savedBaseline = buffered
        ? buffered.savedContent
        : localEntry
          ? (localEntry.savedContent ?? localEntry.content)
          : undefined;
      await this.ctx.fileContentAndPreview(res.content ?? '', false, savedBaseline);
      this.ctx.setActiveChapterId(id);
      this.ctx.setActiveHeadingIndex(0);
      this.ctx.setOpenFiles(await this.ctx.syncOpenFilesList('add', path, label));
      await this.ctx.scrollAfterLoad();
      this.ctx.afterDocumentOpen?.(path);
      if (isDraft) this.ctx.focusNewFileEditor();
    } finally {
      this.ctx.endProgrammaticScroll(1000);
    }
  }

  async readExternalContent(path: string): Promise<{ ok: boolean; content?: string }> {
    const local = this.ctx.getBrowserLocalFiles().get(path);
    if (local) return { ok: true, content: local.content };
    if (this.ctx.getWebLibrary()) return { ok: false };
    return readAny(path);
  }

  // the unsaved-changes dialog answer: save (and re-check dirty), discard or
  // cancel, then run the queued switch (or the window close / book removal)
  async handleConfirm(action: 'save' | 'discard' | 'cancel') {
    this.ctx.setConfirmOpen(false);
    if (action === 'cancel') {
      const cancelled = this.pendingEntry;
      this.pendingEntry = null;
      // a web history open that was abandoned: the next push must not be muted
      this.ctx.unmutePush();
      // a cancelled tab-close batch must not keep its shell-side state active
      if (cancelled?.closeTabId) this.ctx.onTabCloseBatchCancel?.();
      return;
    }
    const pending = this.pendingEntry;
    this.pendingEntry = null;
    if (action === 'save') {
      const saved = await this.ctx.save();
      if (!saved && this.ctx.isDirty()) return;
    }
    // «Отменить изменения» returns the file content from disk
    if (!pending) {
      this.ctx.unmutePush();
      return;
    }
    if (pending.quit) {
      if (action === 'discard') {
        const curFile = this.ctx.getDoc()?.file;
        if (curFile) this.ctx.deleteTabBuffer?.(curFile);
      }
      const nextDirty = this.ctx.getFirstDirtyTabId?.();
      if (nextDirty && nextDirty !== this.ctx.getDoc()?.file) {
        await this.ctx.focusTabForClose?.(nextDirty);
        this.setPending({ chapter: null, quit: true });
        this.ctx.setConfirmOpen(true);
        return;
      }
      this.ctx.saveScrollPos();
      await confirmWindowClose();
      return;
    }
    if (pending.newFile) {
      void this.doCreateNewFile();
    } else if (pending.closeTabId) {
      if (action === 'discard') {
        this.ctx.deleteTabBuffer?.(pending.closeTabId);
      }
      this.ctx.completeTabClose?.(pending.closeTabId, action === 'discard');
      if (pending.closeTabQueue && pending.closeTabQueue.length > 0) {
        const remaining = [...pending.closeTabQueue];
        while (remaining.length > 0) {
          const nextId = remaining.shift()!;
          if (this.ctx.hasOpenTab && !this.ctx.hasOpenTab(nextId)) continue;
          const stillDirty = this.ctx.isTabDirty ? this.ctx.isTabDirty(nextId) : true;
          if (!stillDirty) {
            this.ctx.completeTabClose?.(nextId, false);
            continue;
          }
          await this.ctx.focusTabForClose?.(nextId);
          this.setPending({
            chapter: null,
            closeTabId: nextId,
            closeTabQueue: remaining,
            closeTabContinuation: pending.closeTabContinuation,
          });
          this.ctx.setConfirmOpen(true);
          return;
        }
      }
      // every queued tab is closed: run the batch continuation (if any)
      pending.closeTabContinuation?.();
    } else if (typeof pending.historyTargetIndex === 'number') {
      void this.ctx.restoreHistoryIndex(pending.historyTargetIndex);
    } else if (pending.close) {
      if (action === 'discard') {
        const curFile = this.ctx.getDoc()?.file;
        if (curFile) this.ctx.deleteTabBuffer?.(curFile);
      }
      const nextDirty = this.ctx.getFirstDirtyTabId?.();
      if (nextDirty && nextDirty !== this.ctx.getDoc()?.file) {
        await this.ctx.focusTabForClose?.(nextDirty);
        this.setPending({ chapter: null, close: true, removeRoot: pending.removeRoot });
        this.ctx.setConfirmOpen(true);
        return;
      }
      this.ctx.saveScrollPos();
      this.ctx.setZenMode(false);
      this.ctx.setCatalogOpen(false);
      this.ctx.clearHoverPreview();
      this.ctx.closeMobileOverlays();
      this.ctx.setScreen('start');
      // taking the book out of the list after the dialog: the shell drops the
      // entry, the files on disk stay, and the tiles are rebuilt from the list
      if (pending.removeRoot) {
        void removeBook(pending.removeRoot).then(() => this.ctx.refreshBooks());
      } else {
        void this.ctx.refreshBooks();
      }
    } else if (pending.mdPath) void this.doOpenMd(pending.mdPath, pending.mdZen === true);
    else if (pending.libOpen)
      this.ctx.openLibraryFileNow(
        pending.libOpen.libraryId,
        pending.libOpen.relPath,
        pending.libOpen.name,
        pending.libOpen.size,
      );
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
}