import { store } from '../../../state/store';
import { setDirtyState } from '../../../domain/api';
import type { OpenFile } from '../../../domain/api';
import { fileBaseName } from '../../../domain/file-types';
import { isDraftPath, isExternalDocumentPath } from '../../../domain/open-files';
import {
  collectBookBoundTabIds,
  pinDocTab,
  reorderDocTabs,
  upsertActiveDocTab,
} from '../../../domain/open-tabs';
import {
  deleteTabBuffer,
  findFirstDirtyTabId,
  hasAnyDirtyTabBuffer,
  isTabFileDirty,
  setTabBuffer,
  type TabDocBuffer,
} from '../../../domain/tab-buffers';
import {
  isLibraryDocPath,
  makeLibraryDocPath,
  parseLibraryDocPath,
  type FileLibrary,
} from '../../../domain/libraries';
import type { NavHistoryStack } from '../../../domain/nav-history';
import type { Toc, TocChapter } from '../../../domain/toc';
import type { CompareFileRef } from '../../../domain/file-compare';
import type { AppMarkdown } from '../../common/app-markdown/app-markdown';
import type { BrowserLocalFile, DocumentOpener, OpenDoc } from '../document-opener';
import type { OpenDocTab, TabReorderDetail } from '../viewer-tabs-bar/viewer-tabs-bar';
import type { EmptyWorkspaceRecentItem } from '../viewer-empty-workspace/viewer-empty-workspace';

// options for a batch tab close (viewer-tabs-bar context menu and the
// book-bound close that precedes a book switch or close)
export interface TabCloseBatchOptions {
  // runs once every tab of the batch is closed (immediately when all clean)
  continuation?: () => void;
  // do not focus a fallback document when the active tab is part of the batch
  suppressActiveFallback?: boolean;
}

export interface TabsControllerHost {
  getOpenTabs(): OpenDocTab[];
  setOpenTabs(tabs: OpenDocTab[]): void;
  getTabBuffers(): Map<string, TabDocBuffer>;
  getDoc(): OpenDoc | null;
  getDirty(): boolean;
  setDirtyFlag(dirty: boolean): void;
  getEditorValue(): string;
  setEditorValue(value: string): void;
  getSavedContent(): string;
  canEditDoc(): boolean;
  getBrowserLocalFiles(): Map<string, BrowserLocalFile>;
  getDiscardStashFile(): string | null;
  setDiscardStashFile(file: string | null): void;
  getJustSaved(): boolean;
  setJustSaved(saved: boolean): void;
  setConfirmOpen(open: boolean): void;
  getDocumentOpener(): DocumentOpener;
  getOpenFiles(): OpenFile[];
  getContentsFile(): string;
  getLibraries(): FileLibrary[];
  getNavHistory(): NavHistoryStack;
  getToc(): Toc | null;
  getCompareAnchorRef(): CompareFileRef | null;
  setCompareAnchorRef(ref: CompareFileRef | null): void;
  openLibraryFile(libraryId: string, relPath: string, label: string, size: number): Promise<void>;
  handleSidebarOpenChapter(chapter: TocChapter): void;
  clearActiveDocumentState(): void;
  markdownEl(): AppMarkdown | null;
}

/**
 * Open-document tabs and the dirty state behind them: tab select/close/reorder/
 * pin, the per-file buffers that keep unsaved edits across tab switches, and the
 * recent-items list of the empty workspace. The component keeps the reactive
 * state; the controller owns the tab bookkeeping (closingTabId, lastActiveDocFile,
 * suppressTabFallbackFocus) and the just-saved flash timer.
 */
export class TabsController {
  private closingTabId: string | null = null;
  private lastActiveDocFile = '';
  private suppressTabFallbackFocus = false;
  private justSavedTimer: number | null = null;

  constructor(private readonly host: TabsControllerHost) {}

  dispose(): void {
    if (this.justSavedTimer !== null) {
      window.clearTimeout(this.justSavedTimer);
      this.justSavedTimer = null;
    }
  }

  /** clears the per-close tracking when the active document state is reset */
  resetTabTracking(): void {
    this.lastActiveDocFile = '';
    this.closingTabId = null;
  }

  /** true while the given file is the tab being closed through the unsaved dialog */
  isClosingTab(file: string): boolean {
    return Boolean(this.closingTabId && file === this.closingTabId);
  }

  setLastActiveDocFile(file: string): void {
    this.lastActiveDocFile = file;
  }

  /** a batch close was cancelled: the fallback focus is allowed again */
  onTabCloseBatchCancel(): void {
    this.suppressTabFallbackFocus = false;
  }

  hasAnyDirtyTab(): boolean {
    return hasAnyDirtyTabBuffer(this.host.getTabBuffers(), this.host.getDirty());
  }

  firstDirtyTabId(): string | null {
    return findFirstDirtyTabId(
      this.host.getOpenTabs(),
      this.host.getTabBuffers(),
      this.host.getDoc()?.file,
      this.host.getDirty(),
    );
  }

  syncTabDirtyIndicators() {
    const buffers = this.host.getTabBuffers();
    const activeFile = this.host.getDoc()?.file;
    const dirty = this.host.getDirty();
    let changed = false;
    const nextTabs = this.host.getOpenTabs().map((tab) => {
      const tabDirty = isTabFileDirty(buffers, tab.id, activeFile, dirty);
      const nextPreview = tabDirty ? false : tab.preview;
      if (Boolean(tab.dirty) === tabDirty && tab.preview === nextPreview) return tab;
      changed = true;
      return { ...tab, dirty: tabDirty, preview: nextPreview };
    });
    if (changed) {
      this.host.setOpenTabs(nextTabs);
    }
  }

  deleteDocTabBuffer(file: string) {
    deleteTabBuffer(this.host.getTabBuffers(), file);
    const browserLocalFiles = this.host.getBrowserLocalFiles();
    if (isDraftPath(file)) {
      browserLocalFiles.delete(file);
    } else {
      const local = browserLocalFiles.get(file);
      if (local) {
        const base = local.savedContent ?? local.content;
        browserLocalFiles.set(file, { ...local, content: base, savedContent: base, dirty: false });
      }
    }
    if (this.host.getDoc()?.file === file) {
      this.host.setDiscardStashFile(file);
      this.host.setEditorValue(this.host.getSavedContent());
      if (this.host.getDirty()) {
        this.host.setDirtyFlag(false);
      }
    }
    this.syncTabDirtyIndicators();
    setDirtyState(this.hasAnyDirtyTab());
  }

  setDirty(dirty: boolean) {
    const doc = this.host.getDoc();
    if (dirty && doc?.file && this.host.getDiscardStashFile() === doc.file) {
      this.host.setDiscardStashFile(null);
    }
    if (dirty && this.host.getJustSaved()) {
      this.host.setJustSaved(false);
      if (this.justSavedTimer !== null) {
        window.clearTimeout(this.justSavedTimer);
        this.justSavedTimer = null;
      }
    }
    if (doc && this.host.canEditDoc()) {
      setTabBuffer(this.host.getTabBuffers(), {
        file: doc.file,
        label: doc.label,
        content: this.host.getEditorValue(),
        savedContent: this.host.getSavedContent(),
        dirty,
        external: doc.external,
        draft: doc.draft,
        localOnly: doc.localOnly,
      });
    }
    const prevDirty = this.host.getDirty();
    this.host.setDirtyFlag(dirty);
    if (prevDirty !== dirty) {
      this.syncTabDirtyIndicators();
    }
    setDirtyState(this.hasAnyDirtyTab());
  }

  flashJustSaved() {
    this.host.setJustSaved(true);
    if (this.justSavedTimer !== null) window.clearTimeout(this.justSavedTimer);
    this.justSavedTimer = window.setTimeout(() => {
      this.host.setJustSaved(false);
      this.justSavedTimer = null;
    }, 2200);
  }

  /** cancels the just-saved flash without scheduling a new one (document load) */
  clearJustSaved() {
    this.host.setJustSaved(false);
    if (this.justSavedTimer !== null) {
      window.clearTimeout(this.justSavedTimer);
      this.justSavedTimer = null;
    }
  }

  syncActiveDocTab() {
    const doc = this.host.getDoc();
    if (!doc) return;
    if (this.closingTabId && doc.file === this.closingTabId) return;
    this.closingTabId = null;
    const discardStashFile = this.host.getDiscardStashFile();
    if (discardStashFile && doc.file !== discardStashFile) {
      this.host.setDiscardStashFile(null);
    }
    const prevActiveId = this.lastActiveDocFile;
    this.host.setOpenTabs(
      upsertActiveDocTab(
        this.host.getOpenTabs(),
        {
          id: doc.file,
          label: doc.label || fileBaseName(doc.file),
          path: doc.file,
          kind: doc.external ? 'file' : 'chapter',
          dirty: this.host.getDirty(),
          draft: Boolean(doc.draft),
        },
        prevActiveId,
        { openChapterInNewTab: Boolean(store.customization.openChapterInNewTab) },
      ),
    );
    this.lastActiveDocFile = doc.file;
  }

  pinTab(id: string) {
    if (!id) return;
    const next = pinDocTab(this.host.getOpenTabs(), id);
    if (next !== this.host.getOpenTabs()) {
      this.host.setOpenTabs(next);
    }
  }

  pinActiveTab() {
    const file = this.host.getDoc()?.file;
    if (file) {
      this.pinTab(file);
    }
  }

  isExternalLocation(file: string): boolean {
    return (
      isExternalDocumentPath(file) ||
      this.host.getOpenFiles().some((entry) => entry.path === file) ||
      this.host.getBrowserLocalFiles().has(file)
    );
  }

  handleTabSelect(id: string) {
    if (this.host.getDoc()?.file === id) return;
    this.host.markdownEl()?.closeInlineEditor();
    const tab = this.host.getOpenTabs().find((t) => t.id === id);
    if (!tab) return;
    const parsed = parseLibraryDocPath(tab.path);
    if (parsed) {
      void this.host.openLibraryFile(parsed.libraryId, parsed.relPath, tab.label, 0);
      return;
    }
    if (this.isExternalLocation(tab.path)) {
      void this.host.getDocumentOpener().openMdFile(tab.path);
      return;
    }
    if (tab.path === this.host.getContentsFile()) {
      this.host.getDocumentOpener().openContents();
      return;
    }
    const ch = this.findChapterByFile(tab.path);
    if (ch) {
      this.host.handleSidebarOpenChapter(ch);
    } else {
      this.host.getDocumentOpener().openBookFile(tab.path);
    }
  }

  async focusTabForClose(id: string): Promise<void> {
    if (this.host.getDoc()?.file === id) return;
    const tab = this.host.getOpenTabs().find((t) => t.id === id);
    if (!tab) return;
    if (this.isExternalLocation(tab.path)) {
      const parsed = parseLibraryDocPath(tab.path);
      if (parsed) {
        await this.host.openLibraryFile(parsed.libraryId, parsed.relPath, tab.label, 0);
      } else {
        await this.host.getDocumentOpener().doOpenMd(tab.path);
      }
      return;
    }
    if (tab.path === this.host.getContentsFile()) {
      await this.host.getDocumentOpener().doOpenContents();
      return;
    }
    const ch = this.findChapterByFile(tab.path);
    if (ch) {
      await this.host.getDocumentOpener().doOpen(ch);
    } else {
      await this.host.getDocumentOpener().doOpenBookFile(tab.path);
    }
  }

  handleTabReorder(detail: TabReorderDetail) {
    const next = reorderDocTabs(this.host.getOpenTabs(), detail.fromId, detail.toId, detail.position);
    if (next !== this.host.getOpenTabs()) {
      this.host.setOpenTabs(next);
    }
  }

  /** Closes every tab bound to the currently open book (chapters, contents and
   *  book files — paths relative to the book root) before the book switch or
   *  close. Dirty tabs go through the unsaved-changes dialog while the book is
   *  still active, so their edits save into the right folder; the buffers are
   *  dropped afterwards because their paths are book-relative and the next book
   *  may reuse them. `proceed` runs once all book tabs are closed, or right away
   *  when there are none; the boolean variant reports whether it queued. */
  closeBookTabs(proceed: () => void): boolean {
    const ids = collectBookBoundTabIds(this.host.getOpenTabs(), (p) => this.isExternalLocation(p));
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

  handleTabCloseBatch(ids: string[], opts: TabCloseBatchOptions = {}) {
    const { continuation, suppressActiveFallback = false } = opts;
    const finish = () => {
      if (suppressActiveFallback) this.suppressTabFallbackFocus = false;
      continuation?.();
    };
    const targetSet = new Set(ids);
    const orderedIds = this.host.getOpenTabs().filter((t) => targetSet.has(t.id)).map((t) => t.id);
    if (orderedIds.length === 0) {
      finish();
      return;
    }

    const buffers = this.host.getTabBuffers();
    const activeFile = this.host.getDoc()?.file ?? '';
    const dirty = this.host.getDirty();
    const dirtyIds: string[] = [];
    const cleanIds: string[] = [];
    for (const id of orderedIds) {
      if (isTabFileDirty(buffers, id, activeFile, dirty)) {
        dirtyIds.push(id);
      } else {
        cleanIds.push(id);
      }
    }

    if (dirtyIds.length === 0) {
      const cleanSet = new Set(cleanIds);
      const activeClosed = Boolean(activeFile && cleanSet.has(activeFile));
      const nextTabs = this.host.getOpenTabs().filter((t) => !cleanSet.has(t.id));
      const firstClosedIdx = this.host.getOpenTabs().findIndex((t) => cleanSet.has(t.id));
      this.host.setOpenTabs(nextTabs);
      if (activeClosed) {
        const fallback = nextTabs[Math.min(Math.max(0, firstClosedIdx), nextTabs.length - 1)];
        if (fallback && !suppressActiveFallback) {
          this.closingTabId = activeFile;
          this.handleTabSelect(fallback.id);
        } else {
          this.host.clearActiveDocumentState();
        }
      }
      finish();
      return;
    }

    if (cleanIds.length > 0) {
      const cleanSet = new Set(cleanIds);
      if (activeFile && cleanSet.has(activeFile)) {
        this.closingTabId = activeFile;
      }
      this.host.setOpenTabs(this.host.getOpenTabs().filter((t) => !cleanSet.has(t.id)));
    }

    this.suppressTabFallbackFocus = suppressActiveFallback;
    const [firstDirty, ...restDirty] = dirtyIds;
    void (async () => {
      if (this.host.getDoc()?.file !== firstDirty) {
        await this.focusTabForClose(firstDirty);
      }
      this.host.getDocumentOpener().setPending({
        chapter: null,
        closeTabId: firstDirty,
        closeTabQueue: restDirty,
        closeTabContinuation: finish,
      });
      this.host.setConfirmOpen(true);
    })();
  }

  handleTabClose(id: string) {
    const idx = this.host.getOpenTabs().findIndex((t) => t.id === id);
    if (idx < 0) return;
    if (isTabFileDirty(this.host.getTabBuffers(), id, this.host.getDoc()?.file, this.host.getDirty())) {
      void (async () => {
        if (this.host.getDoc()?.file !== id) {
          await this.focusTabForClose(id);
        }
        this.host.getDocumentOpener().setPending({ chapter: null, closeTabId: id });
        this.host.setConfirmOpen(true);
      })();
      return;
    }
    this.completeTabClose(id, false);
  }

  completeTabClose(id: string, discardDirty = false) {
    const idx = this.host.getOpenTabs().findIndex((t) => t.id === id);
    if (idx < 0) return;
    const wasActive = this.host.getDoc()?.file === id;
    const nextTabs = this.host.getOpenTabs().filter((t) => t.id !== id);
    this.host.setOpenTabs(nextTabs);
    if (!wasActive) return;
    if (discardDirty) {
      this.host.setDiscardStashFile(id);
      this.host.setEditorValue(this.host.getSavedContent());
      this.host.setDirtyFlag(false);
    }
    const fallback = nextTabs[Math.min(idx, nextTabs.length - 1)];
    if (fallback && !this.suppressTabFallbackFocus) {
      this.closingTabId = id;
      this.handleTabSelect(fallback.id);
    } else {
      this.host.clearActiveDocumentState();
    }
  }

  handleLibraryEntryDeleted(libraryId: string, relPath: string) {
    const anchor = this.host.getCompareAnchorRef();
    if (
      anchor &&
      anchor.libraryId === libraryId &&
      anchor.relPath &&
      (anchor.relPath === relPath || anchor.relPath.startsWith(relPath + '/'))
    ) {
      this.host.setCompareAnchorRef(null);
    }

    const docPath = makeLibraryDocPath(libraryId, relPath);
    // The file has already been deleted. Discard its in-memory buffer with the
    // tab so the deleted document cannot remain open or reappear from a stale
    // buffer when the tab is opened again.
    this.deleteDocTabBuffer(docPath);
    if (this.host.getOpenTabs().some((tab) => tab.id === docPath)) {
      this.completeTabClose(docPath, false);
    } else if (this.host.getDoc()?.file === docPath) {
      this.host.clearActiveDocumentState();
    }
  }

  buildEmptyWorkspaceRecentItems(): EmptyWorkspaceRecentItem[] {
    const items: EmptyWorkspaceRecentItem[] = [];
    const seen = new Set<string>();
    const MAX_ITEMS = 6;
    const pushItem = (item: EmptyWorkspaceRecentItem) => {
      if (items.length >= MAX_ITEMS || !item.path || seen.has(item.path)) return;
      seen.add(item.path);
      items.push(item);
    };

    const toc = this.host.getToc();
    const bookTitle = toc?.title || '';
    const libraries = this.host.getLibraries();

    for (const f of this.host.getOpenFiles()) {
      if (f.missing || isDraftPath(f.path)) continue;
      if (isLibraryDocPath(f.path)) {
        const parsed = parseLibraryDocPath(f.path);
        const lib = parsed ? libraries.find((l) => l.id === parsed.libraryId) : undefined;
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

    const history = this.host.getNavHistory().getEntries();
    for (let i = history.length - 1; i >= 0 && items.length < MAX_ITEMS; i--) {
      const entry = history[i];
      if (!entry.file || isDraftPath(entry.file)) continue;
      if (isLibraryDocPath(entry.file)) {
        const parsed = parseLibraryDocPath(entry.file);
        const lib = parsed ? libraries.find((l) => l.id === parsed.libraryId) : undefined;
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

    if (items.length < MAX_ITEMS && toc?.parts) {
      for (const part of toc.parts) {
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

  handleEmptyWorkspaceOpenRecent(item: EmptyWorkspaceRecentItem) {
    const parsed = parseLibraryDocPath(item.path);
    if (parsed) {
      void this.host.openLibraryFile(parsed.libraryId, parsed.relPath, item.label, 0);
      return;
    }
    if (this.isExternalLocation(item.path)) {
      void this.host.getDocumentOpener().openMdFile(item.path);
      return;
    }
    if (item.path === this.host.getContentsFile()) {
      this.host.getDocumentOpener().openContents();
      return;
    }
    const ch = this.findChapterByFile(item.path);
    if (ch) {
      this.host.handleSidebarOpenChapter(ch);
    } else {
      this.host.getDocumentOpener().openBookFile(item.path);
    }
  }

  findChapterByFile(file: string): TocChapter | null {
    for (const part of this.host.getToc()?.parts ?? []) {
      for (const ch of part.chapters) {
        if (ch.file === file) return ch;
      }
    }
    return null;
  }
}