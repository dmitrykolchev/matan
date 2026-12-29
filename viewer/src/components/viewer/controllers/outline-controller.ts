import { headingSlug, plainHeadingText } from '../../../domain/toc';
import { parseMarkdownBlocks, type MarkdownBlock } from '../../common/markdown';
import type { OutlineItem } from '../viewer-rail';
import type { NavCoordinator } from '../nav-coordinator';
import type { ScrollMemoryController } from '../scroll-memory-controller';
import type { AppMarkdown } from '../../common/app-markdown/app-markdown';
import type { AppCodeEditor } from '../../common/app-code-editor/app-code-editor';
import type { NavHistoryStack } from '../../../domain/nav-history';
import type { OpenDoc } from '../document-opener';

export interface OutlineControllerHost {
  getActiveFileKind(): string;
  getMode(): 'view' | 'split' | 'edit';
  getEditorValue(): string;
  getPreviewContent(): string;
  getPreviewPane(): HTMLElement | null;
  isDocScrolling(): boolean;
  getStickyTopOffset(): number;
  getActiveHeadingIndex(): number;
  setActiveHeadingIndex(index: number): void;
  getDoc(): OpenDoc | null;
  isRestoringHistory(): boolean;
  getScrollMemory(): ScrollMemoryController;
  getNavCoordinator(): NavCoordinator;
  getMobileViewport(): boolean;
  closeMobileOverlays(): void;
  captureDepartureScroll(includeResumeScroll?: boolean, flushSpy?: boolean): void;
  recordNavEntry(entry: Parameters<NavHistoryStack['push']>[0]): void;
  getNavHistory(): NavHistoryStack;
  syncNavHistoryState(): void;
  markdownEl(): AppMarkdown | null;
  editorEl(): AppCodeEditor | null;
  updateReadingProgress(): void;
  getShadowRoot(): ShadowRoot | null;
}

/**
 * Document outline and heading scroll-spy: the markdown heading list (cached by
 * source), the IntersectionObserver spy that tracks the active heading, and the
 * scroll-to-heading / align-to-top helpers. The reactive activeHeadingIndex and
 * the navigation bookkeeping stay in the shell; the controller owns the outline
 * cache and the observer.
 */
export class OutlineController {
  private cachedOutlineSource = '';
  private cachedOutline: OutlineItem[] = [];
  private headingObserver: IntersectionObserver | null = null;
  private headingEls: HTMLHeadingElement[] = [];

  constructor(private readonly host: OutlineControllerHost) {}

  dispose(): void {
    this.headingObserver?.disconnect();
    this.headingObserver = null;
  }

  getHeadingEls(): HTMLHeadingElement[] {
    return this.headingEls;
  }

  outlineItems(source: string): OutlineItem[] {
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
  outlineSourceText(): string {
    if (this.host.getActiveFileKind() !== 'markdown') return '';
    return this.host.getMode() === 'edit' ? this.host.getEditorValue() : this.host.getPreviewContent();
  }

  articleHeadings(): NodeListOf<HTMLHeadingElement> | null {
    const root = this.host.getShadowRoot();
    const md = root?.querySelector('app-markdown') ?? null;
    return md?.shadowRoot?.querySelectorAll('h1,h2,h3,h4,h5,h6') ?? null;
  }

  // scroll-spy without a scroll listener: a scroll event listener on the pane
  // makes the pane a main-thread scroller, so every wheel movement after the
  // renderer goes idle has to wake the main thread — the freeze on the first
  // scroll move. IntersectionObserver keeps the pane composited: the compositor
  // scrolls alone, and the spy runs only when a heading crosses the spy line
  spyHeadings(): void {
    const host = this.host;
    const pane = host.getPreviewPane();
    if (!pane || this.headingEls.length === 0) return;
    const top = host.isDocScrolling()
      ? host.getStickyTopOffset()
      : pane.getBoundingClientRect().top;
    let idx = 0;
    for (let i = 0; i < this.headingEls.length; i++) {
      if (this.headingEls[i].getBoundingClientRect().top - top <= 96) idx = i;
    }
    if (idx === host.getActiveHeadingIndex()) return;
    host.setActiveHeadingIndex(idx);

    if (!host.getDoc() || host.getMode() === 'edit') return;

    if (
      host.isRestoringHistory() ||
      host.getScrollMemory().isProgrammatic ||
      host.getScrollMemory().isSuppressed ||
      !host.getScrollMemory().scrolledSinceNav
    ) {
      return;
    }

    host.getNavCoordinator().schedulePendingSpy(idx);
  }

  observeHeadings(): void {
    const host = this.host;
    const pane = host.getPreviewPane();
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
    const spyBase = host.isDocScrolling()
      ? host.getStickyTopOffset()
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
  async watchHeadings(): Promise<void> {
    const md = this.host.getShadowRoot()?.querySelector('app-markdown') as
      | (HTMLElement & { updateComplete?: Promise<unknown> })
      | null;
    await (md?.updateComplete ?? Promise.resolve());
    this.observeHeadings();
  }

  async scrollToHeading(index: number, recordHistory = false) {
    const host = this.host;
    if (host.getMobileViewport()) host.closeMobileOverlays();
    if (recordHistory && host.getDoc()) {
      const doc = host.getDoc()!;
      const outlineSource = this.outlineSourceText();
      const item = this.outlineItems(outlineSource)[index];
      const head = this.articleHeadings()?.[index];
      const targetLabel = item?.label || (head?.textContent || '').trim() || doc.label;
      const slug = head?.getAttribute('data-slug') || (targetLabel ? headingSlug(targetLabel) : '');
      host.captureDepartureScroll(true, true);
      host.getNavCoordinator().cancelPendingSpy();
      host.getScrollMemory().beginProgrammaticScroll();
      host.recordNavEntry({
        kind: doc.external ? 'external' : 'book',
        file: doc.file,
        label: doc.label,
        anchor: slug || undefined,
        line: item?.line,
        targetLabel,
        source: 'outline',
      });
    } else {
      host.getScrollMemory().beginProgrammaticScroll();
    }
    try {
      host.setActiveHeadingIndex(index);
      if (host.getMode() !== 'edit') {
        let target = this.articleHeadings()?.[index];
        if (!target) {
          const md = host.markdownEl();
          if (md?.hasPendingRender()) {
            await md.ensureAllRendered();
            target = this.articleHeadings()?.[index];
          }
        }
        if (target) {
          const doc = host.getDoc();
          if (recordHistory && doc && !host.isRestoringHistory()) {
            const headText = (target.textContent || '').trim();
            const resolvedSlug = target.getAttribute('data-slug') || (headText ? headingSlug(headText) : '');
            const rawLine = Number(target.getAttribute('data-line') || '0');
            const resolvedLine = Number.isFinite(rawLine) && rawLine > 0 ? rawLine : undefined;
            if (resolvedSlug) {
              host.getNavHistory().refineCurrent({
                anchor: resolvedSlug,
                ...(resolvedLine ? { line: resolvedLine } : {}),
              });
              host.syncNavHistoryState();
            }
          }
          await this.alignToTop(target);
        }
        this.spyHeadings();
        host.updateReadingProgress();
      }
      if (host.getMode() !== 'view') {
        const outlineSource = this.outlineSourceText();
        const item = this.outlineItems(outlineSource)[index];
        if (item?.line) host.editorEl()?.revealLine(item.line);
      }
    } finally {
      host.getScrollMemory().endProgrammaticScroll(900);
    }
  }

  // content-visibility skips off-screen blocks, so a block that is about to be
  // reached is measured by its intrinsic size until it renders: scrolling to a
  // heading lands imprecisely on the first visit and the layout grows under the
  // scroll. Re-align on the following frames until the heading sits at the top.
  alignToTop(target: Element, frames = 10): Promise<void> {
    const host = this.host;
    const pane = host.getPreviewPane();
    if (!pane) return Promise.resolve();
    if (host.isDocScrolling()) {
      const topOffset = host.getStickyTopOffset();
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
        if (host.getPreviewPane() !== pane) {
          resolve();
          return;
        }
        void this.alignToTop(target, frames - 1).then(resolve);
      });
    });
  }
}