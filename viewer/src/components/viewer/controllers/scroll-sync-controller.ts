import { store } from '../../../state/store';
import { externalScrollKey, scrollKey } from '../../../domain/book-storage';
import {
  computeScrollRatio,
  computeScrollTopForRatio,
  isEditorUserInputKey,
  isInteractiveScrollTarget,
  isPreviewScrollKey,
  markdownLineForSourceLine,
  shouldUseRelativeScrollSync,
  sourceLineForMarkdownLine,
  type SplitScrollSyncGuard,
} from '../../../domain/scroll-sync';
import type { ScrollMemoryController } from '../scroll-memory-controller';
import type { AppMarkdown } from '../../common/app-markdown/app-markdown';
import type { AppCodeEditor } from '../../common/app-code-editor/app-code-editor';
import type { OpenDoc } from '../document-opener';

export interface ScrollSyncControllerHost {
  getScreen(): 'start' | 'book';
  getMode(): 'view' | 'split' | 'edit';
  getPreviewPane(): HTMLElement | null;
  getSplitScrollSync(): boolean;
  setSplitScrollSync(value: boolean): void;
  getSplitSwapped(): boolean;
  setSplitSwapped(value: boolean): void;
  getWebLibrary(): boolean;
  getActiveFileKind(): string;
  getActiveConverterLineMap(): number[] | null;
  isRestoringHistory(): boolean;
  getScratchpadOpen(): boolean;
  getShowBackToTop(): boolean;
  setShowBackToTop(show: boolean): void;
  getDoc(): OpenDoc | null;
  getBookKey(): string;
  getScrollMemory(): ScrollMemoryController;
  getScrollSyncGuard(): SplitScrollSyncGuard;
  saveLayout(): void;
  persistFileViewState(): void;
  isDocScrolling(): boolean;
  clearHoverPreview(): void;
  pinActiveTab(): void;
  refreshScratchpadSuggestedLine(): void;
  markdownEl(): AppMarkdown | null;
  editorEl(): AppCodeEditor | null;
  getShadowRoot(): ShadowRoot | null;
}

/**
 * Reading-pane scroll behaviour: the reading-progress bar and back-to-top flag,
 * the preview/editor scroll listeners, the split-mode scroll synchronisation and
 * the per-document scroll position kept in localStorage. The reactive state and
 * the document opens stay in the shell; the controller owns the scroll timers,
 * the rAF handles and the progress element lookup.
 */
export class ScrollSyncController {
  private scrollSaveTimer: number | null = null;
  private scratchpadTrackRaf: number | null = null;
  private previewScrollRaf: number | null = null;
  private readProgressEl: HTMLElement | null = null;
  private lastReadProgress = -1;

  constructor(private readonly host: ScrollSyncControllerHost) {}

  dispose(): void {
    if (this.scrollSaveTimer !== null) window.clearTimeout(this.scrollSaveTimer);
    if (this.scratchpadTrackRaf !== null) cancelAnimationFrame(this.scratchpadTrackRaf);
    if (this.previewScrollRaf !== null) cancelAnimationFrame(this.previewScrollRaf);
    this.scrollSaveTimer = null;
    this.scratchpadTrackRaf = null;
    this.previewScrollRaf = null;
  }

  setReadProgress(ratio: number) {
    const clamped = Math.min(1, Math.max(0, ratio));
    if (Math.abs(clamped - this.lastReadProgress) <= 0.0005 && (clamped === this.lastReadProgress || (clamped > 0 && clamped < 1))) {
      return;
    }
    this.lastReadProgress = clamped;
    if (!this.readProgressEl || !this.readProgressEl.isConnected) {
      this.readProgressEl = (this.host.getShadowRoot()?.querySelector('.read-progress-fill') as HTMLElement | null) ?? null;
    }
    if (this.readProgressEl) {
      this.readProgressEl.style.transform = `scaleX(${clamped.toFixed(4)})`;
    }
  }

  updateReadingProgress() {
    const host = this.host;
    if (host.getScreen() !== 'book' || host.getMode() === 'edit' || !host.getPreviewPane()) {
      this.setReadProgress(0);
      if (host.getShowBackToTop()) host.setShowBackToTop(false);
      return;
    }
    const memory = host.getScrollMemory();
    const curTop = memory.getScrollTop();
    const maxScroll = memory.getScrollMax();
    const ratio = maxScroll > 0 ? curTop / maxScroll : 0;
    this.setReadProgress(ratio);
    const shouldShow = curTop > 300;
    if (shouldShow !== host.getShowBackToTop()) host.setShowBackToTop(shouldShow);
  }

  private handlePreviewUserInput = (e: Event) => {
    if (e.type === 'keydown' && !isPreviewScrollKey(e as KeyboardEvent)) return;
    if (
      (e.type === 'pointerdown' || e.type === 'mousedown') &&
      isInteractiveScrollTarget(e, this.host.getPreviewPane())
    ) {
      return;
    }
    this.host.getScrollSyncGuard().markUserInteraction('preview');
  };

  private handleEditorUserInput = (e: Event) => {
    if (e.type === 'keydown' && !isEditorUserInputKey(e as KeyboardEvent)) return;
    this.host.getScrollSyncGuard().markUserInteraction('editor');
  };

  attachPreviewScrollListeners(pane: HTMLElement) {
    pane.addEventListener('scroll', this.handlePreviewScroll, { passive: true });
    pane.addEventListener('wheel', this.handlePreviewUserInput, { capture: true, passive: true });
    pane.addEventListener('pointerdown', this.handlePreviewUserInput, { capture: true, passive: true });
    pane.addEventListener('mousedown', this.handlePreviewUserInput, { capture: true, passive: true });
    pane.addEventListener('touchstart', this.handlePreviewUserInput, { capture: true, passive: true });
    pane.addEventListener('touchmove', this.handlePreviewUserInput, { capture: true, passive: true });
    pane.addEventListener('keydown', this.handlePreviewUserInput, { capture: true, passive: true });
  }

  detachPreviewScrollListeners(pane: HTMLElement) {
    pane.removeEventListener('scroll', this.handlePreviewScroll);
    pane.removeEventListener('wheel', this.handlePreviewUserInput, { capture: true });
    pane.removeEventListener('pointerdown', this.handlePreviewUserInput, { capture: true });
    pane.removeEventListener('mousedown', this.handlePreviewUserInput, { capture: true });
    pane.removeEventListener('touchstart', this.handlePreviewUserInput, { capture: true });
    pane.removeEventListener('touchmove', this.handlePreviewUserInput, { capture: true });
    pane.removeEventListener('keydown', this.handlePreviewUserInput, { capture: true });
  }

  attachEditorScrollListeners(host: HTMLElement) {
    host.addEventListener('wheel', this.handleEditorUserInput, { capture: true, passive: true });
    host.addEventListener('pointerdown', this.handleEditorUserInput, { capture: true, passive: true });
    host.addEventListener('mousedown', this.handleEditorUserInput, { capture: true, passive: true });
    host.addEventListener('touchstart', this.handleEditorUserInput, { capture: true, passive: true });
    host.addEventListener('touchmove', this.handleEditorUserInput, { capture: true, passive: true });
    host.addEventListener('keydown', this.handleEditorUserInput, { capture: true, passive: true });
  }

  detachEditorScrollListeners(host: HTMLElement) {
    host.removeEventListener('wheel', this.handleEditorUserInput, { capture: true });
    host.removeEventListener('pointerdown', this.handleEditorUserInput, { capture: true });
    host.removeEventListener('mousedown', this.handleEditorUserInput, { capture: true });
    host.removeEventListener('touchstart', this.handleEditorUserInput, { capture: true });
    host.removeEventListener('touchmove', this.handleEditorUserInput, { capture: true });
    host.removeEventListener('keydown', this.handleEditorUserInput, { capture: true });
  }

  /** the preview scroll handler; the shell also drives it from window scroll */
  handlePreviewScroll = () => {
    const host = this.host;
    if (host.getScreen() !== 'book') return;
    host.clearHoverPreview();
    if (!host.isRestoringHistory()) {
      host.getScrollMemory().markScrolled();
      const canPin =
        host.getMode() !== 'split' || host.getScrollSyncGuard().getLeader() === 'preview';
      if (
        !host.getScrollMemory().isProgrammatic &&
        !host.getScrollMemory().isSuppressed &&
        canPin &&
        Boolean(store.customization.pinTabOnScroll)
      ) {
        host.pinActiveTab();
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
      if (host.getScreen() !== 'book') return;
      this.updateReadingProgress();
      if (host.getScratchpadOpen() && this.scratchpadTrackRaf === null) {
        this.scratchpadTrackRaf = requestAnimationFrame(() => {
          this.scratchpadTrackRaf = null;
          host.refreshScratchpadSuggestedLine();
        });
      }
      this.syncEditorFromPreviewScroll();
    });
  };

  private syncEditorFromPreviewScroll() {
    const host = this.host;
    if (host.getMode() !== 'split' || !host.getSplitScrollSync()) return;
    const memory = host.getScrollMemory();
    if (memory.isProgrammatic || memory.isSuppressed) return;
    if (!host.getScrollSyncGuard().canSyncFrom('preview')) return;
    const pane = host.getPreviewPane();
    if (!pane) return;
    host.getScrollSyncGuard().markSynced('preview');
    const lineMap = host.getActiveFileKind() === 'convertible-text' ? host.getActiveConverterLineMap() : null;
    if (lineMap) {
      // block-level sync: the block at the pane's centre is mapped back to the
      // source line it was converted from, and that line goes to the editor
      const md = host.markdownEl();
      const centerClientY = pane.getBoundingClientRect().top + pane.clientHeight / 2;
      const mdLine = md ? md.findSyncLineAtOffset(centerClientY) : 0;
      if (mdLine > 0) {
        const src = sourceLineForMarkdownLine(lineMap, mdLine);
        if (src > 0) host.editorEl()?.scrollLineToCenter(src);
      }
    } else if (shouldUseRelativeScrollSync(host.getActiveFileKind())) {
      const ratio = computeScrollRatio(pane.scrollTop, pane.scrollHeight, pane.clientHeight);
      host.editorEl()?.scrollToFraction(ratio);
    } else {
      // element-based sync: the block sitting at the pane's vertical centre drives
      // the editor, its source line goes to the editor's centre
      const md = host.markdownEl();
      const centerClientY = pane.getBoundingClientRect().top + pane.clientHeight / 2;
      const line = md ? md.findSyncLineAtOffset(centerClientY) : 0;
      if (line > 0) host.editorEl()?.scrollLineToCenter(line);
    }
  }

  handleEditorScroll(detail: { fraction: number; centerLine: number }) {
    const host = this.host;
    const canPin =
      host.getMode() !== 'split' || host.getScrollSyncGuard().getLeader() === 'editor';
    if (
      !host.isRestoringHistory() &&
      !host.getScrollMemory().isProgrammatic &&
      !host.getScrollMemory().isSuppressed &&
      canPin &&
      Boolean(store.customization.pinTabOnScroll)
    ) {
      host.pinActiveTab();
    }
    if (host.getMode() !== 'split' || !host.getSplitScrollSync()) return;
    if (!host.getScrollSyncGuard().canSyncFrom('editor')) return;
    const pane = host.getPreviewPane();
    if (!pane) return;
    host.getScrollSyncGuard().markSynced('editor');
    const lineMap = host.getActiveFileKind() === 'convertible-text' ? host.getActiveConverterLineMap() : null;
    if (lineMap) {
      // the editor's centre line maps forward to the generated markdown, and
      // the block owning that markdown line is placed at the pane's centre
      const mdLine = markdownLineForSourceLine(lineMap, detail.centerLine);
      if (mdLine > 0) host.markdownEl()?.scrollToLineForSync(mdLine, pane);
    } else if (shouldUseRelativeScrollSync(host.getActiveFileKind())) {
      pane.scrollTop = computeScrollTopForRatio(detail.fraction, pane.scrollHeight, pane.clientHeight);
    } else {
      // the block owning the editor's centre line is placed at the pane's centre
      host.markdownEl()?.scrollToLineForSync(detail.centerLine, pane);
    }
  }

  toggleSplitScrollSync() {
    const host = this.host;
    host.getScrollSyncGuard().reset();
    // the flag lives in the shell; flip it through the host setter
    host.setSplitScrollSync(!host.getSplitScrollSync());
    if (!host.getWebLibrary()) host.saveLayout();
    host.persistFileViewState();
  }

  toggleSplitSwapped() {
    const host = this.host;
    host.setSplitSwapped(!host.getSplitSwapped());
    if (!host.getWebLibrary()) host.saveLayout();
    host.persistFileViewState();
  }

  private scrollKey(doc = this.host.getDoc()): string | null {
    if (!doc?.file) return null;
    return doc.external ? externalScrollKey(doc.file) : scrollKey(this.host.getBookKey(), doc.file);
  }

  saveScrollPos() {
    const host = this.host;
    const key = this.scrollKey();
    const pane = host.getPreviewPane();
    if (!key || host.getScreen() !== 'book' || !pane || host.getMode() === 'edit') return;
    const top = Math.round(host.getScrollMemory().getScrollTop());
    try {
      if (top > 0) localStorage.setItem(key, String(top));
      else localStorage.removeItem(key);
    } catch {
      // ignore storage errors
    }
  }

  readSavedScrollPos(doc = this.host.getDoc()): number {
    const key = this.scrollKey(doc);
    if (!key) return 0;
    const val = Number(localStorage.getItem(key) || '0');
    return Number.isFinite(val) && val > 0 ? val : 0;
  }

  applySavedScroll(top: number, frames = 4): Promise<void> {
    const host = this.host;
    const pane = host.getPreviewPane();
    if (!pane) return Promise.resolve();
    if (host.isDocScrolling()) {
      window.scrollTo({ top, behavior: 'auto' });
    } else {
      pane.scrollTop = top;
    }
    if (frames <= 1) return Promise.resolve();
    return new Promise<void>((resolve) => {
      requestAnimationFrame(() => {
        if (host.getPreviewPane() !== pane) {
          resolve();
          return;
        }
        void this.applySavedScroll(top, frames - 1).then(resolve);
      });
    });
  }
}