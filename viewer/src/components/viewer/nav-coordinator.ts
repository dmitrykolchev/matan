// The navigation coordinator: the scroll-spy history bookkeeping (the pending
// spy index and its settle timer) and the web-build mirror of the stack into
// the browser history (the push flags). The stack itself (NavHistoryStack) and
// the document opens stay in the shell; the coordinator reads the shell state
// through the narrow context below and writes back through syncNavHistoryState.
import { headingSlug } from '../../domain/toc';
import type { NavHistoryEntry, NavHistoryStack } from '../../domain/nav-history';
import { isTauri } from '../../domain/api';
import { encodeWebNavHash, webNavSnapshotFromEntry } from '../../domain/web-nav';

export interface NavDocLike {
  external?: boolean;
  file: string;
  label: string;
}

export interface NavScrollMemoryLike {
  readonly isProgrammatic: boolean;
  readonly isSuppressed: boolean;
  readonly scrolledSinceNav: boolean;
}

export interface NavCoordinatorContext {
  getNavHistory(): NavHistoryStack;
  getRootPath(): string;
  getDoc(): NavDocLike | null;
  getMode(): 'view' | 'split' | 'edit';
  getHeadingEls(): HTMLHeadingElement[];
  isRestoringHistory(): boolean;
  getScrollMemory(): NavScrollMemoryLike;
  syncNavHistoryState(): void;
}

export class NavCoordinator {
  private spyHistoryTimer: number | null = null;
  private pendingSpyIdx: number | null = null;
  // web build: the navigation stack is mirrored into the browser history, the
  // flags coordinate the startup deep link, a popstate-driven open and the
  // unsaved-changes dialog behind it
  private webNavReady = false;
  private webNavInitialNav = false;
  private webNavMutePush = false;
  private applyingWebNav = false;

  constructor(private readonly ctx: NavCoordinatorContext) {}

  /** the web build has mirrored the stack and listens for popstate */
  get isReady(): boolean {
    return this.webNavReady;
  }

  /** a popstate-driven open is running: pushes are skipped while it runs */
  get isApplying(): boolean {
    return this.applyingWebNav;
  }

  markReady(): void {
    this.webNavReady = true;
  }

  beginApply(): void {
    this.applyingWebNav = true;
  }

  endApply(): void {
    this.applyingWebNav = false;
  }

  /** the startup deep link is already a history entry: refine it in place */
  markInitialNav(): void {
    this.webNavInitialNav = true;
  }

  clearInitialNav(): void {
    this.webNavInitialNav = false;
  }

  /** a popstate-driven open that went through the unsaved dialog: skip the push */
  muteNextPush(): void {
    this.webNavMutePush = true;
  }

  /** an abandoned web open: the next push must not be muted */
  unmutePush(): void {
    this.webNavMutePush = false;
  }

  cancelPendingSpy(): void {
    if (this.spyHistoryTimer !== null) {
      window.clearTimeout(this.spyHistoryTimer);
      this.spyHistoryTimer = null;
    }
    this.pendingSpyIdx = null;
  }

  /** the scroll-spy section changed: record it after a short settle */
  schedulePendingSpy(idx: number): void {
    this.pendingSpyIdx = idx;
    if (this.spyHistoryTimer !== null) window.clearTimeout(this.spyHistoryTimer);
    this.spyHistoryTimer = window.setTimeout(() => {
      this.spyHistoryTimer = null;
      this.flushPendingSpy();
    }, 750);
  }

  buildSpyHistoryEntry(idx: number): NavHistoryEntry | null {
    const doc = this.ctx.getDoc();
    if (!doc || this.ctx.getMode() === 'edit') return null;
    const head = this.ctx.getHeadingEls()[idx];
    if (!head) return null;
    const text = (head.textContent || '').trim();
    const slug = head.getAttribute('data-slug') || (text ? headingSlug(text) : '');
    const rawLine = Number(head.getAttribute('data-line') || '0');
    const line = Number.isFinite(rawLine) && rawLine > 0 ? rawLine : undefined;
    return {
      kind: doc.external ? 'external' : 'book',
      file: doc.file,
      label: doc.label,
      anchor: slug || undefined,
      line,
      targetLabel: text || doc.label,
      source: 'scroll',
    };
  }

  flushPendingSpy(): void {
    if (this.pendingSpyIdx === null) {
      this.cancelPendingSpy();
      return;
    }
    const idx = this.pendingSpyIdx;
    this.cancelPendingSpy();
    // the web build mirrors the navigation stack into the browser history: only
    // deliberate jumps belong there, so scroll-spy sections are not recorded —
    // browser back and forward step through the jumps, like the app buttons do,
    // and the reading position comes back through resumeScrollTop
    if (!isTauri()) return;
    const memory = this.ctx.getScrollMemory();
    if (
      this.ctx.isRestoringHistory() ||
      memory.isProgrammatic ||
      memory.isSuppressed ||
      !memory.scrolledSinceNav ||
      !this.ctx.getDoc() ||
      this.ctx.getMode() === 'edit'
    ) {
      return;
    }
    const entry = this.buildSpyHistoryEntry(idx);
    if (!entry) return;
    this.ctx.getNavHistory().push(entry);
    this.ctx.syncNavHistoryState();
  }

  // web build: mirror a pushed stack entry into the browser history. The hash
  // carries the place (a deep link on reload or a shared URL), the state object
  // carries the same snapshot for popstate; pushState is skipped while a
  // popstate-driven open is running — the browser history already sits there
  syncWebNavPush(): void {
    if (isTauri() || !this.webNavReady || this.applyingWebNav) return;
    if (this.webNavMutePush) {
      // a popstate-driven open that went through the unsaved-changes dialog:
      // the target state is already the current one, nothing is added on top
      this.webNavMutePush = false;
      return;
    }
    const navHistory = this.ctx.getNavHistory();
    const cur = navHistory.current();
    if (!cur) return;
    const snapshot = webNavSnapshotFromEntry(cur, this.ctx.getRootPath());
    const url = encodeWebNavHash(snapshot);
    // the state carries the stack index next to the snapshot: popstate restores
    // that entry directly, even after its anchor was refined in place
    const state = { ...snapshot, navIndex: navHistory.getIndex() };
    if (this.webNavInitialNav) {
      // the startup deep link is already a history entry: refine it in place
      this.webNavInitialNav = false;
      history.replaceState(state, '', url);
    } else {
      history.pushState(state, '', url);
    }
  }
}