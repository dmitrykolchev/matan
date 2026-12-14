// The scroll-memory part of the document core: where the reader is, whether a
// scroll is programmatic (and therefore must not feed the nav history), and the
// smooth-scroll tail that settles the spy after a programmatic jump. The state
// lives here, not in the shell; the shell reads the narrow accessors below and
// calls the programmatic/suppress methods around its own jumps.
export interface ScrollMemoryContext {
  isDocScrolling(): boolean;
  getPreviewPane(): HTMLElement | null;
  getMode(): 'view' | 'split' | 'edit';
  spyHeadings(): void;
}

export class ScrollMemoryController {
  private programmaticScrollDepth = 0;
  private scrollHistorySuppressUntil = 0;
  private hasScrolledSinceNav = false;
  private smoothScrollEndCleanup: (() => void) | null = null;

  constructor(private readonly ctx: ScrollMemoryContext) {}

  /** a scroll is running under a programmatic jump */
  get isProgrammatic(): boolean {
    return this.programmaticScrollDepth > 0;
  }

  /** the nav history is muted for now (a programmatic tail is settling) */
  get isSuppressed(): boolean {
    return performance.now() < this.scrollHistorySuppressUntil;
  }

  /** the reader scrolled by hand since the last navigation */
  get scrolledSinceNav(): boolean {
    return this.hasScrolledSinceNav;
  }

  /** record a hand scroll (the shell's scroll handler calls this) */
  markScrolled(): void {
    if (this.programmaticScrollDepth === 0 && performance.now() > this.scrollHistorySuppressUntil) {
      this.hasScrolledSinceNav = true;
    }
  }

  /** the book reset (open/close) clears the hand-scroll flag */
  resetScrolledSinceNav(): void {
    this.hasScrolledSinceNav = false;
  }

  getScrollTop(): number {
    if (this.ctx.isDocScrolling()) {
      return Math.max(0, window.scrollY || document.documentElement.scrollTop || 0);
    }
    return this.ctx.getPreviewPane()?.scrollTop ?? 0;
  }

  getScrollMax(): number {
    if (this.ctx.isDocScrolling()) {
      const se = document.scrollingElement || document.documentElement;
      return Math.max(0, se.scrollHeight - window.innerHeight);
    }
    const pane = this.ctx.getPreviewPane();
    return pane ? Math.max(0, pane.scrollHeight - pane.clientHeight) : 0;
  }

  setScrollTop(top: number, smooth = false): void {
    if (this.ctx.getMode() === 'edit') return;
    if (this.ctx.isDocScrolling()) {
      window.scrollTo({ top: Math.max(0, top), behavior: smooth ? 'smooth' : 'auto' });
      return;
    }
    this.ctx.getPreviewPane()?.scrollTo({ top: Math.max(0, top), behavior: smooth ? 'smooth' : 'auto' });
  }

  suppressScrollHistory(ms = 900): void {
    this.scrollHistorySuppressUntil = Math.max(this.scrollHistorySuppressUntil, performance.now() + ms);
  }

  /** cancel a pending smooth-scroll tail (the shell calls it on close/switch) */
  clearSmoothScrollTail(): void {
    this.smoothScrollEndCleanup?.();
    this.smoothScrollEndCleanup = null;
  }

  beginProgrammaticScroll(): void {
    this.clearSmoothScrollTail();
    this.programmaticScrollDepth += 1;
    this.hasScrolledSinceNav = false;
    this.suppressScrollHistory(1500);
  }

  endProgrammaticScroll(tailMs = 1000): void {
    this.programmaticScrollDepth = Math.max(0, this.programmaticScrollDepth - 1);
    if (this.programmaticScrollDepth > 0) return;
    this.hasScrolledSinceNav = false;
    if (!this.ctx.getPreviewPane() || this.ctx.getMode() === 'edit') {
      this.scrollHistorySuppressUntil = performance.now() + 150;
      return;
    }
    this.scrollHistorySuppressUntil = performance.now() + tailMs;
    this.armSmoothScrollTail(tailMs);
  }

  private armSmoothScrollTail(ms = 1000): void {
    this.clearSmoothScrollTail();
    const useWin = this.ctx.isDocScrolling();
    const target: EventTarget | null = useWin ? window : this.ctx.getPreviewPane();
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
        this.ctx.spyHeadings();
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
}