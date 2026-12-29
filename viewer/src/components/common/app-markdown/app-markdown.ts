import { LitElement, html, nothing, TemplateResult } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { repeat } from 'lit/directives/repeat.js';
import { store } from '../../../state/store';
import { getTranslation } from '../../../i18n';
import { headingSlug } from '../../../domain/toc';
import { isTauri, openExternalUrl } from '../../../domain/api';
import {
  compileMarkdownBlocks,
  type CompiledMarkdownBlocks,
} from '../../../domain/markdown-blocks';
import {
  AnnotationAnchorRequest,
  AnnotationCategory,
  normalizeAnnotationCategory,
  normalizeAnnotationText,
  resolveAnnotationLine,
  stripBlockMarkdownForSnippet,
  TextAnnotation,
} from '../../../domain/annotations';
import {
  iconBookOpen,
  iconChevronUp,
  iconCopy,
  iconEdit,
  iconEye,
  iconEyeOff,
  iconGitCompare,
  iconHelpCircle,
  iconMessageSquare,
  iconPlus,
  iconSparkles,
  iconStar,
  iconTrash,
} from '../icons';
import {
  extractMarkdownBlocksSlice,
  getParsedLinkDefinitions,
  parseMarkdownBlocks,
  renderInlineMarkdown,
  renderMath,
  isSafeImageSrc,
  mediaKindForSrc,
  InlineRenderOptions,
  MarkdownBlock,
  MarkdownCell,
  MarkdownLinkDefinitions,
  MarkdownListItem,
} from '../markdown';
import {
  editableBlockKindForType,
  extractSourceLineRange,
  replaceSourceLineRange,
  type EditableBlockKind,
  type EditableBlockTarget,
} from '../../../domain/inline-block-edit';
import '../app-button/app-button';
import '../app-checkbox/app-checkbox';
import '../app-plot/app-plot';
import '../app-mermaid/app-mermaid';
import '../app-smiles/app-smiles';
import '../app-menu/app-menu';
import type { MenuItem, MenuSelectDetail } from '../app-menu/app-menu';
import '../inline-block-editor/inline-block-editor';
import type {
  InlineBlockApplyDetail,
  InlineBlockDraftChangeDetail,
} from '../inline-block-editor/inline-block-editor';
import styles from './app-markdown.css';
import katexStyles from './katex.css';

/** A list item with its nested children (built from the parser's level values). */
interface ListListNode {
  item: MarkdownListItem;
  children: ListListNode[];
}

type SpoilerKind = 'proof' | 'solution' | null;

interface ParagraphMeta {
  calloutClass: string | null;
  calloutTypeId: string | null;
  ownRefKey: string | null;
  exerciseNum: string | null;
  spoilerKind: SpoilerKind;
}

interface SpoilerRange {
  key: string;
  startLine: number;
  endLine: number;
}

interface TextRun {
  node: Text;
  start: number;
  end: number;
  inKatex: boolean;
}

interface PhraseMatch {
  ann: TextAnnotation;
  start: number;
  end: number;
}

interface SelectionBarState {
  x: number;
  y: number;
  below: boolean;
  anchor: AnnotationAnchorRequest;
  // the exact markdown source of every block the selection touches (LaTeX stays
  // as source), used by the «Ask AI» action; the rendered phrase text loses the
  // formula sources
  rawText: string;
}

interface ContextMenuState {
  x: number;
  y: number;
  plainText: string;
  markdown: string;
  blockLine: number | null;
  blockEndLine: number | null;
  editKind: EditableBlockKind | null;
  anchor: AnnotationAnchorRequest | null;
}

const PROOF_START_RE = /^\*(?:Доказательство|Proof)\.?\*/i;
const SOLUTION_START_RE = /^\*(?:Решение|Solution)\.?\*/i;
const LITERATURE_START_RE = /^\*\*Литература\b/;

type RenderUnit =
  | { kind: 'block'; block: MarkdownBlock; key: string; startLine: number; endLine: number }
  | {
      kind: 'callout';
      blocks: MarkdownBlock[];
      start: number;
      end: number;
      calloutKind: string;
      calloutTypeId: string;
      startLine: number;
      endLine: number;
    }
  | {
      kind: 'spoiler';
      group: MarkdownBlock[];
      spoilerKey: string;
      spoilerKind: 'proof' | 'solution';
      startLine: number;
      endLine: number;
    };

const CHUNK_SIZE = 24;
const INITIAL_CHUNKS = 2;
const VIRTUAL_CHUNK_THRESHOLD = 12;
const VIRTUAL_OVERSCAN_PX = 1400;
const VIRTUAL_DEFAULT_WINDOW = 6;
const CHUNK_CACHE_MAX = 120;
const CHUNK_GAP_PX = 13.6; // ~0.85rem

/**
 * Fenced `svg` blocks render as a plain image: the markup becomes a base64
 * data URL inside an <img> (an img context never runs scripts or event
 * handlers, unlike inline SVG). Returns '' when the content is not SVG so
 * the block falls back to the regular code view. When the <svg> tag has a
 * viewBox but no intrinsic size, width/height are injected so the image gets
 * a reasonable box instead of the 300x150 default.
 */
function svgBlockImageSrc(text: string): string {
  const trimmed = text.trim();
  if (!trimmed || !/<svg[\s>]/i.test(trimmed)) return '';
  let svg = trimmed;
  const tagMatch = svg.match(/<svg\b([^>]*)>/i);
  if (tagMatch) {
    const attrs = tagMatch[1];
    const vb = attrs.match(/viewBox\s*=\s*"([^"]+)"/i);
    if (vb && !/\bwidth\s*=/i.test(attrs) && !/\bheight\s*=/i.test(attrs)) {
      const parts = vb[1].trim().split(/[\s,]+/).map(Number);
      if (parts.length === 4 && parts[2] > 0 && parts[3] > 0) {
        svg = svg.replace(tagMatch[0], `<svg${attrs} width="${parts[2]}" height="${parts[3]}">`);
      }
    }
  }
  const bytes = new TextEncoder().encode(svg);
  let binary = '';
  const CHUNK = 0x8000;
  for (let i = 0; i < bytes.length; i += CHUNK) {
    binary += String.fromCharCode(...bytes.subarray(i, i + CHUNK));
  }
  return `data:image/svg+xml;base64,${btoa(binary)}`;
}

function estimateBlockHeight(block: MarkdownBlock): number {
  switch (block.type) {
    case 'h1': return 52;
    case 'h2': return 46;
    case 'h3':
    case 'h4':
    case 'h5':
    case 'h6': return 36;
    case 'hr': return 18;
    case 'math': return 72;
    case 'image': return 320;
    case 'code':
    case 'mermaid': {
      const lines = (block.text || '').split('\n').length;
      return Math.min(440, 68 + lines * 20);
    }
    case 'table': {
      const rows = (block.rows?.length ?? 0) + 1;
      return Math.min(520, 48 + rows * 34);
    }
    case 'ul':
    case 'ol':
    case 'checklist': {
      const items = block.items ?? [];
      let h = 10;
      for (const it of items) {
        h += 24 + Math.max(0, Math.ceil((it.text?.length ?? 0) / 76) - 1) * 22;
      }
      return Math.max(40, h);
    }
    case 'quote': {
      const len = (block.text || '').length;
      return Math.max(52, 34 + Math.ceil(len / 72) * 22);
    }
    case 'footnote': {
      const len = (block.text || '').length;
      return Math.max(44, 24 + Math.ceil(len / 72) * 22);
    }
    case 'p': {
      const len = (block.text || '').length;
      if (len === 0) return 14;
      return Math.max(26, Math.ceil(len / 78) * 24);
    }
    default:
      return 42;
  }
}

function estimateUnitHeight(unit: RenderUnit): number {
  if (unit.kind === 'block') return estimateBlockHeight(unit.block);
  if (unit.kind === 'spoiler') return 48;
  let sum = 24;
  for (let k = unit.start; k <= unit.end; k++) {
    sum += estimateBlockHeight(unit.blocks[k]) + 8;
  }
  return sum;
}

function classifyParagraph(text: string, compiled: CompiledMarkdownBlocks): ParagraphMeta {
  const trimmed = (text || '').trim();
  if (PROOF_START_RE.test(trimmed)) {
    return { calloutClass: null, calloutTypeId: null, ownRefKey: null, exerciseNum: null, spoilerKind: 'proof' };
  }
  if (SOLUTION_START_RE.test(trimmed)) {
    return { calloutClass: null, calloutTypeId: null, ownRefKey: null, exerciseNum: null, spoilerKind: 'solution' };
  }
  const matched = compiled.matchCallout(trimmed);
  if (matched) {
    return {
      calloutClass: matched.calloutClass,
      calloutTypeId: matched.rule.id,
      ownRefKey: matched.ownRefKey,
      exerciseNum: matched.exerciseNum,
      spoilerKind: null,
    };
  }
  return { calloutClass: null, calloutTypeId: null, ownRefKey: null, exerciseNum: null, spoilerKind: null };
}

function blockEndsWithQED(block: MarkdownBlock): boolean {
  const txt = (block.text || '').trim();
  if (txt.endsWith('∎') || txt.endsWith('\u220e') || txt.endsWith('\\square') || txt.endsWith('\\blacksquare')) {
    return true;
  }
  if (block.blocks?.length) {
    return blockEndsWithQED(block.blocks[block.blocks.length - 1]);
  }
  return false;
}

function isSpoilerStopBlock(block: MarkdownBlock, compiled: CompiledMarkdownBlocks): boolean {
  if (
    block.type === 'h1' ||
    block.type === 'h2' ||
    block.type === 'h3' ||
    block.type === 'h4' ||
    block.type === 'h5' ||
    block.type === 'h6' ||
    block.type === 'hr' ||
    block.type === 'quote'
  ) {
    return true;
  }
  if (block.type === 'p') {
    const meta = classifyParagraph(block.text || '', compiled);
    if (meta.calloutClass || meta.spoilerKind) return true;
    if (LITERATURE_START_RE.test((block.text || '').trim())) return true;
  }
  return false;
}

const SKIP_TEXT_SELECTORS =
  '.katex-mathml, .ann-block-actions, .ann-drawer, .prose-ann-inline-btn, .exercise-ans-btn, .math-copy-btn, .code-block-head, .study-spoiler-btn, script, style';

function collectProseTextRuns(root: Element): { fullText: string; runs: TextRun[] } {
  const runs: TextRun[] = [];
  let fullText = '';

  const walk = (node: Node, inKatex: boolean) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const textNode = node as Text;
      const val = textNode.nodeValue ?? '';
      if (val.length > 0) {
        const start = fullText.length;
        fullText += val.includes('\u00A0') ? val.replace(/\u00A0/g, ' ') : val;
        runs.push({ node: textNode, start, end: fullText.length, inKatex });
      }
      return;
    }
    if (node.nodeType === Node.ELEMENT_NODE) {
      const el = node as Element;
      if (el.matches(SKIP_TEXT_SELECTORS)) return;
      const nextKatex = inKatex || el.classList.contains('katex');
      for (const child of Array.from(el.childNodes)) {
        walk(child, nextKatex);
      }
    }
  };

  walk(root, false);
  return { fullText, runs };
}

function offsetFromBoundary(
  blockBody: Element,
  runs: TextRun[],
  container: Node,
  offset: number,
  fallbackEnd: boolean
): number {
  if (runs.length === 0) return 0;
  try {
    const probe = document.createRange();
    probe.setStart(blockBody, 0);
    probe.setEnd(container, offset);
    const nodeRange = document.createRange();
    let pos = 0;
    for (const run of runs) {
      nodeRange.selectNodeContents(run.node);
      if (probe.compareBoundaryPoints(Range.END_TO_END, nodeRange) >= 0) {
        pos = run.end;
        continue;
      }
      if (probe.compareBoundaryPoints(Range.END_TO_START, nodeRange) <= 0) {
        return pos;
      }
      if (container === run.node) {
        return run.start + Math.min(run.end - run.start, Math.max(0, offset));
      }
      return pos;
    }
    return pos;
  } catch {
    return fallbackEnd ? runs[runs.length - 1].end : 0;
  }
}

function findPhraseMatch(fullText: string, ann: TextAnnotation): { start: number; end: number } | null {
  const phrase = ann.phrase?.replace(/\u00A0/g, ' ');
  if (!phrase) return null;

  const candidates: number[] = [];
  let idx = fullText.indexOf(phrase);
  while (idx >= 0) {
    candidates.push(idx);
    idx = fullText.indexOf(phrase, idx + 1);
  }

  if (candidates.length === 0) {
    // Whitespace-tolerant fallback when inline formatting / line breaks differ slightly
    const escaped = phrase
      .trim()
      .split(/\s+/)
      .map((part) => part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
      .join('\\s+');
    if (!escaped) return null;
    try {
      const re = new RegExp(escaped);
      const m = re.exec(fullText);
      if (m && m.index >= 0) return { start: m.index, end: m.index + m[0].length };
    } catch {
      return null;
    }
    return null;
  }

  if (candidates.length === 1) {
    return { start: candidates[0], end: candidates[0] + phrase.length };
  }

  const prefix = (ann.phrasePrefix || '').replace(/\u00A0/g, ' ');
  const suffix = (ann.phraseSuffix || '').replace(/\u00A0/g, ' ');
  let bestIdx = candidates[0];
  let bestScore = -1;
  for (const pos of candidates) {
    let score = 0;
    if (prefix) {
      const actualPre = fullText.slice(Math.max(0, pos - prefix.length), pos);
      for (let k = 1; k <= Math.min(prefix.length, actualPre.length); k++) {
        if (prefix[prefix.length - k] === actualPre[actualPre.length - k]) score += 1;
        else break;
      }
    }
    if (suffix) {
      const actualSuf = fullText.slice(pos + phrase.length, pos + phrase.length + suffix.length);
      for (let k = 0; k < Math.min(suffix.length, actualSuf.length); k++) {
        if (suffix[k] === actualSuf[k]) score += 1;
        else break;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestIdx = pos;
    }
  }
  return { start: bestIdx, end: bestIdx + phrase.length };
}

/**
 * Canonical markdown renderer web component: headings, paragraphs, quotes,
 * bullet / numbered lists, checklists, GFM pipe tables, LaTeX math (KaTeX),
 * fenced code blocks, images, textbook callouts, Study Mode collapsible
 * proofs/solutions, clickable cross-references, phrase & paragraph Markdown
 * annotations, and line-level scrolling.
 */
@customElement('app-markdown')
export class AppMarkdown extends LitElement {
  @property({ type: String, attribute: false }) content = '';

  /** Checklist checkboxes are interactive and emit `checklist-toggle` when true. */
  @property({ type: Boolean }) editable = false;

  /** Self-check study mode: collapse proofs and solutions behind toggle buttons. */
  @property({ type: Boolean }) studyMode = false;

  /** Known cross-reference keys (e.g. `thm:1.2`, `def:1.15`, `ans:1.7`) in the active book. */
  @property({ attribute: false }) knownRefs: Set<string> | null = null;

  /** Text zoom for the prose (1 = canonical rendering). */
  @property({ type: Number }) scale = 1;

  /** Saved Markdown annotations for the current document. */
  @property({ attribute: false }) annotations: TextAnnotation[] = [];

  /** Allow selecting phrases or clicking paragraphs to add Markdown annotations. */
  @property({ type: Boolean }) annotatable = false;

  @state() private currentLang = store.customization.language;
  @state() private blocksRevision = 0;
  @state() private copiedBlockKey: string | null = null;
  @state() private slottedText = '';
  @state() private revealedSpoilers: string[] = [];
  @state() private expandedAnnIds: string[] = [];
  @state() private selectionBar: SelectionBarState | null = null;
  @state() private contextMenu: ContextMenuState | null = null;
  @state() private renderedChunks = 0;
  @state() private windowStart = 0;
  @state() private windowEnd = 0;
  @state() private editingBlock: EditableBlockTarget | null = null;
  @state() private editingError = '';
  @state() private pendingSwitchBlock: EditableBlockTarget | null = null;
  private editingDraftDirty = false;

  private unsubscribe?: () => void;
  private compiledBlocks: CompiledMarkdownBlocks = compileMarkdownBlocks(store.getMarkdownBlocksConfig());
  private blocksConfigSig = JSON.stringify(this.compiledBlocks.config);
  private spoilerRanges: SpoilerRange[] = [];
  private jumpTimer: number | null = null;
  private resolvedBlockAnns: Map<number, TextAnnotation[]> = new Map();
  private resolvedAnnLineById: Map<string, number> = new Map();
  private selectionCheckTimer: number | null = null;
  private parsedBlocks: MarkdownBlock[] = [];
  private linkDefs: MarkdownLinkDefinitions | undefined;
  private renderUnits: RenderUnit[] = [];
  private totalChunks = 0;
  private isVirtualized = false;
  private virtualFull = false;
  private chunkHeights: number[] = [];
  private chunkOffsets: number[] = [];
  private chunkMeasured: boolean[] = [];
  private chunkLineStarts: number[] = [];
  private chunkCache = new Map<number, { sig: string; tpl: TemplateResult; hasOpenAnn: boolean }>();
  private chunkFrameTimer: number | null = null;
  private virtualScrollTarget: EventTarget | null = null;
  private virtualScrollRaf: number | null = null;
  private isAligning = false;
  private pendingRenderComplete = false;
  private lastRenderStartMs = 0;
  private lastSourceText = '';
  private hasPhraseAnnotations = false;
  private hasAppliedPhraseDom = false;
  private phraseDomDirty = false;
  private scrollSeq = 0;
  private hoveredRefEl: HTMLElement | null = null;
  private lastPointerType = 'mouse';

  static styles = [styles, katexStyles];

  connectedCallback() {
    super.connectedCallback();
    this.syncFromStore();
    this.unsubscribe = store.subscribe(() => {
      this.syncFromStore();
    });
    document.addEventListener('pointerdown', this.handleDocPointerDown);
    document.addEventListener('keydown', this.handleDocKeyDown);
    document.addEventListener('selectionchange', this.handleDocSelectionChange);
    window.addEventListener('beforeprint', this.handleBeforePrint);
    window.addEventListener('resize', this.handleWindowDismissMenus);
    window.addEventListener('scroll', this.handleWindowDismissMenus, { capture: true, passive: true });
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    if (this.unsubscribe) this.unsubscribe();
    document.removeEventListener('pointerdown', this.handleDocPointerDown);
    document.removeEventListener('keydown', this.handleDocKeyDown);
    document.removeEventListener('selectionchange', this.handleDocSelectionChange);
    window.removeEventListener('beforeprint', this.handleBeforePrint);
    window.removeEventListener('resize', this.handleWindowDismissMenus);
    window.removeEventListener('scroll', this.handleWindowDismissMenus, { capture: true });
    this.cancelChunkTimer();
    this.unbindVirtualScroll();
    this.hoveredRefEl = null;
    if (this.jumpTimer !== null) {
      window.clearTimeout(this.jumpTimer);
      this.jumpTimer = null;
    }
    if (this.selectionCheckTimer !== null) {
      window.clearTimeout(this.selectionCheckTimer);
      this.selectionCheckTimer = null;
    }
  }

  private handleBeforePrint = () => {
    if (this.hasPendingRender() || this.isVirtualized) {
      this.cancelChunkTimer();
      this.virtualFull = true;
      this.isVirtualized = false;
      this.renderedChunks = this.totalChunks;
      this.windowStart = 0;
      this.windowEnd = this.totalChunks;
      if (this.isUpdatePending) {
        this.performUpdate();
      }
    }
  };

  private cancelChunkTimer() {
    if (this.chunkFrameTimer !== null) {
      window.cancelAnimationFrame(this.chunkFrameTimer);
      this.chunkFrameTimer = null;
    }
  }

  private scheduleNextChunk(prevFrameMs: number) {
    if (this.isVirtualized) return;
    this.cancelChunkTimer();
    this.pendingRenderComplete = true;
    this.chunkFrameTimer = window.requestAnimationFrame(() => {
      this.chunkFrameTimer = null;
      if (this.isVirtualized || this.renderedChunks >= this.totalChunks) return;
      const step = prevFrameMs < 8 ? 3 : prevFrameMs < 15 ? 2 : 1;
      this.renderedChunks = Math.min(this.totalChunks, this.renderedChunks + step);
    });
  }

  private initChunkGeometry(scale: number) {
    const count = this.totalChunks;
    this.chunkHeights = new Array<number>(count);
    this.chunkMeasured = new Array<boolean>(count).fill(false);
    this.chunkLineStarts = new Array<number>(count);
    const safeScale = Number.isFinite(scale) ? Math.min(3, Math.max(0.5, scale)) : 1;
    for (let c = 0; c < count; c++) {
      const start = c * CHUNK_SIZE;
      const end = Math.min(this.renderUnits.length, start + CHUNK_SIZE);
      let h = Math.max(0, end - start - 1) * CHUNK_GAP_PX;
      let firstLine = 0;
      for (let u = start; u < end; u++) {
        const unit = this.renderUnits[u];
        h += estimateUnitHeight(unit);
        if (firstLine === 0 && unit.startLine > 0) firstLine = unit.startLine;
      }
      this.chunkHeights[c] = Math.max(24, Math.round(h * safeScale));
      this.chunkLineStarts[c] = firstLine;
    }
    this.rebuildChunkOffsets();
  }

  private rebuildChunkOffsets() {
    const count = this.chunkHeights.length;
    const offsets = new Array<number>(count + 1);
    offsets[0] = 0;
    for (let c = 0; c < count; c++) {
      const gap = c > 0 ? CHUNK_GAP_PX : 0;
      offsets[c + 1] = offsets[c] + gap + this.chunkHeights[c];
    }
    this.chunkOffsets = offsets;
  }

  private findChunkAtY(y: number): number {
    const offsets = this.chunkOffsets;
    const count = this.totalChunks;
    if (count <= 0) return 0;
    if (y <= 0) return 0;
    let lo = 0;
    let hi = count - 1;
    let ans = count - 1;
    while (lo <= hi) {
      const mid = (lo + hi) >>> 1;
      if (offsets[mid + 1] >= y) {
        ans = mid;
        hi = mid - 1;
      } else {
        lo = mid + 1;
      }
    }
    return ans;
  }

  private findChunkForLine(lineNumber: number): number {
    const starts = this.chunkLineStarts;
    if (starts.length === 0) return 0;
    let lo = 0;
    let hi = starts.length - 1;
    let ans = 0;
    while (lo <= hi) {
      const mid = (lo + hi) >>> 1;
      const line = starts[mid];
      if (line === 0) {
        // Scan forward slightly to find next mapped chunk start
        let probe = mid + 1;
        while (probe <= hi && starts[probe] === 0) probe++;
        if (probe > hi) {
          hi = mid - 1;
        } else if (starts[probe] <= lineNumber) {
          ans = probe;
          lo = probe + 1;
        } else {
          hi = mid - 1;
        }
      } else if (line <= lineNumber) {
        ans = mid;
        lo = mid + 1;
      } else {
        hi = mid - 1;
      }
    }
    return ans;
  }

  private isDocScrollerEl(scroller: HTMLElement | null): boolean {
    return (
      !scroller ||
      scroller === document.scrollingElement ||
      scroller === document.documentElement ||
      scroller === document.body
    );
  }

  private bindVirtualScroll() {
    if (!this.isVirtualized) {
      this.unbindVirtualScroll();
      return;
    }
    const scroller = this.findScrollContainer();
    const target: EventTarget = this.isDocScrollerEl(scroller) ? window : scroller!;
    if (this.virtualScrollTarget === target) return;
    this.unbindVirtualScroll();
    this.virtualScrollTarget = target;
    target.addEventListener('scroll', this.handleVirtualScroll, { passive: true });
    window.addEventListener('resize', this.handleVirtualScroll, { passive: true });
  }

  private unbindVirtualScroll() {
    if (this.virtualScrollTarget) {
      this.virtualScrollTarget.removeEventListener('scroll', this.handleVirtualScroll);
      window.removeEventListener('resize', this.handleVirtualScroll);
      this.virtualScrollTarget = null;
    }
    if (this.virtualScrollRaf !== null) {
      window.cancelAnimationFrame(this.virtualScrollRaf);
      this.virtualScrollRaf = null;
    }
  }

  private handleVirtualScroll = () => {
    if (!this.isVirtualized || this.virtualScrollRaf !== null) return;
    this.virtualScrollRaf = window.requestAnimationFrame(() => {
      this.virtualScrollRaf = null;
      this.syncVirtualWindow(false);
    });
  };

  private getViewportRelativeToProse(): {
    viewTop: number;
    viewBottom: number;
    scroller: HTMLElement | null;
    isDoc: boolean;
  } {
    const scroller = this.findScrollContainer();
    const isDoc = this.isDocScrollerEl(scroller);
    const proseTop = this.getBoundingClientRect().top;
    const cTop = isDoc ? 0 : scroller!.getBoundingClientRect().top;
    const cHeight = isDoc ? window.innerHeight : scroller!.clientHeight || window.innerHeight;
    const viewTop = cTop - proseTop;
    return {
      viewTop,
      viewBottom: viewTop + Math.max(200, cHeight),
      scroller,
      isDoc,
    };
  }

  private syncVirtualWindow(force: boolean) {
    if (!this.isVirtualized || this.totalChunks === 0) return;
    const { viewTop, viewBottom } = this.getViewportRelativeToProse();
    const wantStart = Math.max(0, this.findChunkAtY(viewTop - VIRTUAL_OVERSCAN_PX));
    const wantEnd = Math.min(this.totalChunks, this.findChunkAtY(viewBottom + VIRTUAL_OVERSCAN_PX) + 1);
    const minEnd = Math.min(this.totalChunks, wantStart + 1);
    const nextEnd = Math.max(minEnd, wantEnd);

    if (!force && this.windowEnd > this.windowStart) {
      const curTop = this.chunkOffsets[this.windowStart] ?? 0;
      const curBottom = this.chunkOffsets[this.windowEnd] ?? 0;
      const margin = VIRTUAL_OVERSCAN_PX * 0.35;
      const coversViewport =
        (this.windowStart === 0 || curTop <= viewTop - margin) &&
        (this.windowEnd === this.totalChunks || curBottom >= viewBottom + margin);
      const bounded = this.windowEnd - this.windowStart <= 18;
      if (coversViewport && bounded) return;
    }

    if (wantStart !== this.windowStart || nextEnd !== this.windowEnd) {
      this.windowStart = wantStart;
      this.windowEnd = nextEnd;
    }
  }

  private updateSpacerHeights() {
    const sr = this.shadowRoot;
    if (!sr) return;
    const topEl = sr.querySelector('.prose-spacer-top') as HTMLElement | null;
    const botEl = sr.querySelector('.prose-spacer-bottom') as HTMLElement | null;
    if (!this.isVirtualized) {
      if (topEl) {
        topEl.hidden = true;
        topEl.style.height = '0px';
      }
      if (botEl) {
        botEl.hidden = true;
        botEl.style.height = '0px';
      }
      return;
    }
    const safeScale = Number.isFinite(this.scale) ? Math.min(3, Math.max(0.5, this.scale)) : 1;
    const topH = Math.max(0, Math.round(this.chunkOffsets[this.windowStart] ?? 0));
    const totalH = this.chunkOffsets[this.totalChunks] ?? 0;
    const renderedEndY = this.chunkOffsets[Math.min(this.totalChunks, this.windowEnd)] ?? totalH;
    const botH = Math.max(0, Math.round(totalH - renderedEndY));
    if (topEl) {
      topEl.hidden = topH <= 0;
      topEl.style.height = `${Math.round(topH / safeScale)}px`;
    }
    if (botEl) {
      botEl.hidden = botH <= 0;
      botEl.style.height = `${Math.round(botH / safeScale)}px`;
    }
  }

  private measureMountedChunks() {
    if (!this.isVirtualized) return;
    const sr = this.shadowRoot;
    if (!sr) return;
    const safeScale = Number.isFinite(this.scale) ? Math.min(3, Math.max(0.5, this.scale)) : 1;
    const { viewTop, viewBottom, scroller, isDoc } = this.getViewportRelativeToProse();
    const els = sr.querySelectorAll('.prose-chunk[data-chunk]') as NodeListOf<HTMLElement>;
    let changed = false;
    let anchorDelta = 0;

    for (let i = 0; i < els.length; i++) {
      const el = els[i];
      const c = Number(el.dataset.chunk);
      if (!Number.isFinite(c) || c < 0 || c >= this.totalChunks) continue;
      // .prose applies CSS `zoom: var(--md-scale, 1)`, so offsetHeight is unzoomed
      // whereas chunkHeights/chunkOffsets/viewTop/scrollTop are in zoomed viewport px.
      const rectH = el.getBoundingClientRect().height;
      const measured = Math.round(rectH > 0 ? rectH : el.offsetHeight * safeScale);
      if (measured <= 0) continue;
      const prev = this.chunkHeights[c];
      const delta = measured - prev;
      if (Math.abs(delta) > 2) {
        const chunkTop = this.chunkOffsets[c] ?? 0;
        // Skip scroll compensation for off-screen chunks while editing so typing or
        // navigating inside <inline-block-editor> can never yank the viewport.
        if (this.chunkMeasured[c] && (chunkTop + prev < viewTop || chunkTop > viewBottom)) {
          // Avoid overwriting a real measured height with a content-visibility placeholder
          // if the chunk scrolled outside the rendered band.
          continue;
        }
        if (chunkTop + prev < viewTop) {
          anchorDelta += delta;
        }
        this.chunkHeights[c] = measured;
        this.chunkMeasured[c] = true;
        changed = true;
      } else if (!this.chunkMeasured[c]) {
        this.chunkMeasured[c] = true;
      }
    }

    if (changed) {
      this.rebuildChunkOffsets();
      if (!this.isAligning && !this.editingBlock && viewTop > 2 && Math.abs(anchorDelta) > 1) {
        if (isDoc) {
          window.scrollBy(0, anchorDelta);
        } else if (scroller) {
          scroller.scrollTop += anchorDelta;
        }
      }
    }
    this.updateSpacerHeights();
  }

  protected willUpdate(changed: Map<PropertyKey, unknown>) {
    this.lastRenderStartMs = performance.now();
    const source = this.content || this.slottedText;
    const sourceChanged = source !== this.lastSourceText;
    const structureInvalidated =
      sourceChanged || changed.has('studyMode') || changed.has('blocksRevision');

    if (changed.has('content') || changed.has('studyMode')) {
      this.revealedSpoilers = [];
      this.selectionBar = null;
      this.hoveredRefEl = null;
    }
    if (changed.has('editable') && !this.editable && this.editingBlock) {
      this.closeInlineEditor();
    }
    if (changed.has('content') && this.editingBlock) {
      const currentSlice = extractSourceLineRange(
        source,
        this.editingBlock.startLine,
        this.editingBlock.endLine,
      );
      if (currentSlice !== this.editingBlock.source) {
        if (this.editingDraftDirty) {
          this.editingError = getTranslation(this.currentLang).markdown.inlineEditConflictError;
        } else {
          this.closeInlineEditor();
        }
      }
    }
    if (changed.has('annotations')) {
      const validIds = new Set(this.annotations.map((a) => a.id));
      const pruned = this.expandedAnnIds.filter((id) => validIds.has(id));
      if (pruned.length !== this.expandedAnnIds.length) {
        this.expandedAnnIds = pruned;
      }
    }

    if (structureInvalidated) {
      const prevRendered = this.renderedChunks;
      const prevSource = this.lastSourceText;
      this.lastSourceText = source;
      try {
        this.parsedBlocks = parseMarkdownBlocks(source);
      } catch {
        // a malformed construct can trip the markdown parser (micromark
        // assertion); show the raw source as a code block, never a blank pane
        this.parsedBlocks = [{ type: 'code', text: source, lang: '', startLine: 1 }];
      }
      this.linkDefs = getParsedLinkDefinitions(this.parsedBlocks);
      this.buildRenderUnits(this.parsedBlocks);
      this.chunkCache.clear();
      this.virtualFull = false;
      this.isVirtualized = this.totalChunks > VIRTUAL_CHUNK_THRESHOLD;
      this.initChunkGeometry(this.scale);

      if (this.isVirtualized) {
        this.cancelChunkTimer();
        this.pendingRenderComplete = true;
        this.windowStart = 0;
        this.windowEnd = Math.min(this.totalChunks, VIRTUAL_DEFAULT_WINDOW);
        this.renderedChunks = this.windowEnd;
      } else if (this.totalChunks <= INITIAL_CHUNKS) {
        this.cancelChunkTimer();
        this.pendingRenderComplete = false;
        this.renderedChunks = this.totalChunks;
        this.windowStart = 0;
        this.windowEnd = this.totalChunks;
      } else {
        const isIncrementalEdit =
          prevSource.length > 500 &&
          source.length > 500 &&
          Math.abs(source.length - prevSource.length) < 800 &&
          prevSource.slice(0, 80) === source.slice(0, 80);
        if (isIncrementalEdit || (!sourceChanged && (changed.has('studyMode') || changed.has('blocksRevision')))) {
          this.renderedChunks = Math.min(this.totalChunks, Math.max(INITIAL_CHUNKS, prevRendered));
        } else {
          this.cancelChunkTimer();
          this.pendingRenderComplete = true;
          this.renderedChunks = INITIAL_CHUNKS;
        }
        this.windowStart = 0;
        this.windowEnd = this.renderedChunks;
      }
    } else if (changed.has('scale') && this.totalChunks > 0) {
      this.initChunkGeometry(this.scale);
    }

    if (structureInvalidated || changed.has('annotations')) {
      this.buildResolvedAnnotationIndex(this.parsedBlocks);
      if (!structureInvalidated) {
        this.chunkCache.clear();
      }
    }

    if (
      !structureInvalidated &&
      (changed.has('knownRefs') ||
        changed.has('editable') ||
        changed.has('annotatable') ||
        changed.has('currentLang'))
    ) {
      this.chunkCache.clear();
    }

    const domKeysChanged =
      structureInvalidated ||
      changed.has('annotations') ||
      changed.has('expandedAnnIds') ||
      changed.has('revealedSpoilers') ||
      changed.has('annotatable') ||
      changed.has('editable') ||
      changed.has('knownRefs') ||
      changed.has('currentLang') ||
      changed.has('renderedChunks') ||
      changed.has('windowStart') ||
      changed.has('windowEnd');

    this.phraseDomDirty = domKeysChanged && (this.hasPhraseAnnotations || this.hasAppliedPhraseDom);
  }

  /**
   * Unwrap imperative phrase highlight DOM nodes BEFORE Lit diffs the template
   * so Lit's child-part comment markers always see the clean template structure.
   */
  protected update(changed: Map<PropertyKey, unknown>) {
    if (this.phraseDomDirty && this.hasAppliedPhraseDom) {
      this.cleanupPhraseDom();
      this.hasAppliedPhraseDom = false;
    }
    super.update(changed);
  }

  protected updated() {
    if (this.phraseDomDirty) {
      if (this.hasPhraseAnnotations) {
        this.applyPhraseDom();
        this.hasAppliedPhraseDom = true;
      }
      this.phraseDomDirty = false;
    }
    if (this.isVirtualized) {
      this.measureMountedChunks();
      this.bindVirtualScroll();
      if (this.pendingRenderComplete) {
        this.pendingRenderComplete = false;
        this.dispatchEvent(new CustomEvent('render-complete', { bubbles: true, composed: true }));
      }
      return;
    }
    this.unbindVirtualScroll();
    const frameMs = performance.now() - this.lastRenderStartMs;
    if (this.renderedChunks < this.totalChunks) {
      this.scheduleNextChunk(frameMs);
    } else if (this.pendingRenderComplete) {
      this.pendingRenderComplete = false;
      this.dispatchEvent(new CustomEvent('render-complete', { bubbles: true, composed: true }));
    }
  }

  /** Whether progressive chunk rendering still has off-screen units queued. */
  public hasPendingRender(): boolean {
    return !this.isVirtualized && this.renderedChunks < this.totalChunks;
  }

  /** Flush all remaining progressive chunks immediately and await DOM update. */
  public async ensureAllRendered(): Promise<void> {
    if (this.isVirtualized || this.renderedChunks < this.totalChunks) {
      this.cancelChunkTimer();
      this.virtualFull = true;
      this.isVirtualized = false;
      this.renderedChunks = this.totalChunks;
      this.windowStart = 0;
      this.windowEnd = this.totalChunks;
    }
    await this.updateComplete;
  }

  /** Render at least up to the block covering `lineNumber` (or jump the virtual window there). */
  public async ensureRenderedForLine(lineNumber: number): Promise<void> {
    if (this.totalChunks === 0) return;
    if (this.isVirtualized) {
      const targetChunk = this.findChunkForLine(lineNumber);
      const start = Math.max(0, targetChunk - 2);
      const end = Math.min(this.totalChunks, targetChunk + 4);
      if (targetChunk < this.windowStart || targetChunk >= this.windowEnd) {
        this.windowStart = start;
        this.windowEnd = end;
        await this.updateComplete;
      }
      return;
    }
    if (this.renderedChunks >= this.totalChunks) return;
    let targetUnitIdx = this.renderUnits.length - 1;
    for (let i = 0; i < this.renderUnits.length; i++) {
      if (this.renderUnits[i].endLine >= lineNumber) {
        targetUnitIdx = i;
        break;
      }
    }
    const neededChunks = Math.min(this.totalChunks, Math.floor(targetUnitIdx / CHUNK_SIZE) + 2);
    if (neededChunks > this.renderedChunks) {
      this.cancelChunkTimer();
      this.renderedChunks = neededChunks;
      this.windowEnd = neededChunks;
      await this.updateComplete;
    }
  }

  /** Expand a specific annotation card in place without moving scroll. */
  public expandAnnotation(id: string) {
    if (!this.expandedAnnIds.includes(id)) {
      this.expandedAnnIds = [...this.expandedAnnIds, id];
    }
  }

  /** Expand all saved annotations in the active document. */
  public expandAllAnnotations() {
    this.expandedAnnIds = this.annotations.map((a) => a.id);
  }

  /** Collapse all expanded annotations in the active document. */
  public collapseAllAnnotations() {
    if (this.expandedAnnIds.length > 0) {
      this.expandedAnnIds = [];
    }
  }

  private findScrollContainer(): HTMLElement | null {
    let node: Node | null = this;
    while (node) {
      if (node instanceof Element) {
        if (node !== this) {
          const oy = getComputedStyle(node).overflowY;
          if (
            (oy === 'auto' || oy === 'scroll' || oy === 'overlay') &&
            node.scrollHeight > node.clientHeight + 1
          ) {
            return node as HTMLElement;
          }
        }
        node = node.parentElement ?? (node.getRootNode() as ShadowRoot)?.host ?? null;
      } else if (node instanceof ShadowRoot) {
        node = node.host;
      } else {
        node = null;
      }
    }
    return (document.scrollingElement as HTMLElement | null) ?? null;
  }

  /**
   * Align `target` inside the nearest scroll container across consecutive animation
   * frames. Off-screen blocks use `content-visibility: auto; contain-intrinsic-size`,
   * so jumping once (especially with `behavior: 'smooth'`) measures stale placeholder
   * heights and lands far off-target on the first visit.
   */
  private alignElementInScrollContainer(
    target: HTMLElement,
    block: 'start' | 'center' = 'start',
    maxFrames = 16
  ): Promise<void> {
    const seq = ++this.scrollSeq;
    const scroller = this.findScrollContainer();
    if (!scroller) {
      target.scrollIntoView({ block, behavior: 'auto' });
      return Promise.resolve();
    }
    this.isAligning = true;

    const step = (remaining: number, stableCount: number): Promise<void> => {
      if (seq !== this.scrollSeq || !this.isConnected || !target.isConnected) {
        if (seq === this.scrollSeq) this.isAligning = false;
        return Promise.resolve();
      }
      const isDoc =
        scroller === document.documentElement || scroller === document.body;
      const rootScroller = isDoc
        ? ((document.scrollingElement as HTMLElement | null) ?? document.documentElement)
        : scroller;
      const stickyOffset = isDoc
        ? parseFloat(getComputedStyle(this).getPropertyValue('--reader-sticky-top') || '0') || 0
        : 0;
      const cRect = isDoc ? null : scroller.getBoundingClientRect();
      const cTop = (cRect ? cRect.top : 0) + stickyOffset;
      const cHeight = isDoc ? Math.max(80, window.innerHeight - stickyOffset) : scroller.clientHeight;
      const tRect = target.getBoundingClientRect();
      const desiredTop =
        block === 'center'
          ? cTop + Math.max(0, (cHeight - tRect.height) * 0.5)
          : cTop + Math.min(20, Math.max(8, cHeight * 0.04));
      const delta = tRect.top - desiredTop;

      let moved = false;
      if (Math.abs(delta) > 1.5) {
        const before = isDoc ? window.scrollY : rootScroller.scrollTop;
        const viewHeight = isDoc ? window.innerHeight : rootScroller.clientHeight;
        const maxScroll = Math.max(0, rootScroller.scrollHeight - viewHeight);
        const next = Math.max(0, Math.min(maxScroll, before + delta));
        if (Math.abs(next - before) > 0.5) {
          if (isDoc) {
            window.scrollTo({ top: next, behavior: 'auto' });
          } else {
            rootScroller.scrollTop = next;
          }
          moved = true;
        }
      }

      const nextStable = moved ? 0 : stableCount + 1;
      if (remaining <= 1 || nextStable >= 3) {
        if (seq === this.scrollSeq) this.isAligning = false;
        return Promise.resolve();
      }
      return new Promise<void>((resolve) => {
        requestAnimationFrame(() => {
          void step(remaining - 1, nextStable).then(resolve);
        });
      });
    };

    return step(maxFrames, 0);
  }

  /** Fast O(log C) split-mode sync lookup: inspects only the mounted chunk crossing `clientY`. */
  public findSyncLineAtOffset(clientY: number): number {
    const sr = this.shadowRoot;
    if (!sr) return 0;
    const chunks = sr.querySelectorAll('.prose-chunk[data-chunk]') as NodeListOf<HTMLElement>;
    let targetChunk: HTMLElement | null = null;
    for (let i = 0; i < chunks.length; i++) {
      const ch = chunks[i];
      const r = ch.getBoundingClientRect();
      if (r.top > clientY) break;
      targetChunk = ch;
    }
    const scope: ParentNode = targetChunk ?? sr;
    const els = scope.querySelectorAll('[data-line]') as NodeListOf<HTMLElement>;
    let line = 0;
    for (let i = 0; i < els.length; i++) {
      const el = els[i];
      const l = Number.parseInt(el.dataset.line ?? '', 10);
      if (!Number.isFinite(l) || l <= 0) continue;
      if (el.getBoundingClientRect().top > clientY) break;
      line = l;
    }
    return line;
  }

  /** Fast O(log C) split-mode editor→preview scroll: queries only the single target chunk. */
  public scrollToLineForSync(lineNumber: number, pane: HTMLElement): boolean {
    const sr = this.shadowRoot;
    if (!sr || this.totalChunks === 0) return false;
    const targetChunkIdx = this.findChunkForLine(lineNumber);
    const chunkEl = sr.querySelector(`.prose-chunk[data-chunk="${targetChunkIdx}"]`) as HTMLElement | null;
    const pr = pane.getBoundingClientRect();

    if (chunkEl) {
      const els = chunkEl.querySelectorAll('[data-line]') as NodeListOf<HTMLElement>;
      let best: HTMLElement | null = null;
      for (let i = 0; i < els.length; i++) {
        const el = els[i];
        const l = Number.parseInt(el.dataset.line ?? '', 10);
        if (!Number.isFinite(l) || l <= 0) continue;
        if (l > lineNumber) break;
        best = el;
      }
      if (best) {
        const br = best.getBoundingClientRect();
        const topInPane = br.top - pr.top + pane.scrollTop;
        pane.scrollTop = Math.max(0, topInPane + br.height / 2 - pane.clientHeight / 2);
        return true;
      }
    }

    if (this.isVirtualized) {
      const hostTop = this.getBoundingClientRect().top - pr.top + pane.scrollTop;
      const chunkTop = this.chunkOffsets[targetChunkIdx] ?? 0;
      const start = Math.max(0, targetChunkIdx - 2);
      const end = Math.min(this.totalChunks, targetChunkIdx + 4);
      this.windowStart = start;
      this.windowEnd = end;
      pane.scrollTop = Math.max(0, hostTop + chunkTop - pane.clientHeight * 0.25);
      return true;
    }
    return false;
  }

  /** Expand an annotation, reveal any enclosing Study Mode spoiler, and scroll to it. */
  public async revealAndScrollToAnnotation(id: string): Promise<boolean> {
    this.expandAnnotation(id);
    const ann = this.annotations.find((a) => a.id === id);
    const targetLine = this.resolvedAnnLineById.get(id) ?? ann?.blockLine;
    if (!targetLine || targetLine <= 0) return false;

    if (this.isVirtualized) {
      await this.ensureRenderedForLine(targetLine);
    } else {
      await this.ensureAllRendered();
    }

    if (this.studyMode && this.spoilerRanges.length > 0) {
      const toReveal = this.spoilerRanges
        .filter((r) => targetLine >= r.startLine && targetLine <= r.endLine && !this.revealedSpoilers.includes(r.key))
        .map((r) => r.key);
      if (toReveal.length > 0) {
        this.revealedSpoilers = [...this.revealedSpoilers, ...toReveal];
      }
    }

    await this.updateComplete;
    await new Promise((resolve) => requestAnimationFrame(resolve));

    const blockEl = this.shadowRoot?.querySelector(`.prose-block[data-ann-block="${targetLine}"]`) as HTMLElement | null;
    const target =
      (this.shadowRoot?.querySelector(`.ann-card[data-ann-id="${CSS.escape(id)}"]`) as HTMLElement | null) ??
      blockEl;

    if (!target) {
      return this.scrollToLine(targetLine);
    }

    for (const prev of this.shadowRoot?.querySelectorAll('.is-jump-target') ?? []) {
      prev.classList.remove('is-jump-target');
    }
    target.classList.add('is-jump-target');
    if (this.jumpTimer !== null) window.clearTimeout(this.jumpTimer);
    this.jumpTimer = window.setTimeout(() => {
      target.classList.remove('is-jump-target');
      this.jumpTimer = null;
    }, 1800);
    await this.alignElementInScrollContainer(blockEl ?? target, 'center');
    return true;
  }

  /** Scroll the nearest rendered block at or before `lineNumber` into view and briefly highlight it. */
  public async scrollToLine(lineNumber: number): Promise<boolean> {
    if (this.isVirtualized) {
      await this.ensureRenderedForLine(lineNumber);
    } else {
      await this.ensureAllRendered();
    }
    if (this.studyMode && this.spoilerRanges.length > 0) {
      const toReveal = this.spoilerRanges
        .filter((r) => lineNumber >= r.startLine && lineNumber <= r.endLine && !this.revealedSpoilers.includes(r.key))
        .map((r) => r.key);
      if (toReveal.length > 0) {
        this.revealedSpoilers = [...this.revealedSpoilers, ...toReveal];
        await this.updateComplete;
      }
    }

    const els = Array.from(this.shadowRoot?.querySelectorAll('[data-line]') ?? []) as HTMLElement[];
    let best: HTMLElement | null = null;
    let bestLine = -1;
    for (const el of els) {
      const l = Number(el.dataset.line);
      if (!Number.isFinite(l) || l <= 0) continue;
      if (l <= lineNumber && (l > bestLine || (l === bestLine && !el.classList.contains('empty-line')))) {
        best = el;
        bestLine = l;
      }
    }
    if (!best && els.length > 0) best = els[0];
    if (!best) return false;

    for (const prev of this.shadowRoot?.querySelectorAll('.is-jump-target') ?? []) {
      prev.classList.remove('is-jump-target');
    }
    best.classList.add('is-jump-target');
    if (this.jumpTimer !== null) window.clearTimeout(this.jumpTimer);
    this.jumpTimer = window.setTimeout(() => {
      best?.classList.remove('is-jump-target');
      this.jumpTimer = null;
    }, 1800);

    const callout = best.closest('.prose-callout') as HTMLElement | null;
    const firstInCallout = callout?.querySelector('[data-line]') as HTMLElement | null;
    const scrollTarget = callout && firstInCallout === best ? callout : best;
    await this.alignElementInScrollContainer(scrollTarget, 'start');
    return true;
  }

  /** In-page anchor (footnote ref / back-arrow): scroll the `#id` target inside
   * the shadow root into view and briefly highlight it. Progressive chunking may
   * not have rendered the target yet, so pending chunks are flushed before a
   * second lookup. Returns whether the target was found and scrolled to. */
  async scrollToProseAnchor(rawId: string): Promise<boolean> {
    const id = rawId.trim();
    if (!id) return false;
    const selector = `#${CSS.escape(id)}`;
    let target = this.shadowRoot?.querySelector(selector) as HTMLElement | null;
    if (!target) {
      await this.ensureAllRendered();
      target = this.shadowRoot?.querySelector(selector) as HTMLElement | null;
    }
    if (!target) return false;

    for (const prev of this.shadowRoot?.querySelectorAll('.is-jump-target') ?? []) {
      prev.classList.remove('is-jump-target');
    }
    target.classList.add('is-jump-target');
    if (this.jumpTimer !== null) window.clearTimeout(this.jumpTimer);
    this.jumpTimer = window.setTimeout(() => {
      target?.classList.remove('is-jump-target');
      this.jumpTimer = null;
    }, 1800);
    await this.alignElementInScrollContainer(target, 'center');
    return true;
  }

  private handleDocPointerDown = (e: PointerEvent) => {
    const path = e.composedPath();
    if (this.selectionBar) {
      const insideBar = path.some(
        (node) => node instanceof Element && node.classList?.contains('ann-selection-bar')
      );
      if (!insideBar) {
        this.selectionBar = null;
      }
    }
    if (this.contextMenu) {
      const insideMenu = path.some(
        (node) => node instanceof Element && node.classList?.contains('prose-context-menu')
      );
      if (!insideMenu) {
        this.contextMenu = null;
      }
    }
  };

  private handleDocKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && this.contextMenu) {
      this.contextMenu = null;
    }
  };

  private handleWindowDismissMenus = () => {
    if (this.contextMenu) {
      this.contextMenu = null;
    }
  };

  private buildAnchorFromRange(
    range: Range,
    blockEl: HTMLElement,
    blockLine: number,
  ): AnnotationAnchorRequest | null {
    const blockBody = (blockEl.querySelector('.prose-block-body') as HTMLElement | null) ?? blockEl;
    const { fullText, runs } = collectProseTextRuns(blockBody);
    const clamped = range.cloneRange();
    if (!blockBody.contains(clamped.startContainer)) {
      clamped.setStart(blockBody, 0);
    }
    if (!blockBody.contains(clamped.endContainer)) {
      clamped.setEnd(blockBody, blockBody.childNodes.length);
    }
    let phrase = '';
    let phrasePrefix = '';
    let phraseSuffix = '';
    const rawStart = offsetFromBoundary(blockBody, runs, clamped.startContainer, clamped.startOffset, false);
    const rawEnd = offsetFromBoundary(blockBody, runs, clamped.endContainer, clamped.endOffset, true);
    let trimStart = rawStart;
    let trimEnd = rawEnd;
    while (trimStart < trimEnd && /\s/.test(fullText[trimStart] ?? '')) trimStart += 1;
    while (trimEnd > trimStart && /\s/.test(fullText[trimEnd - 1] ?? '')) trimEnd -= 1;
    if (trimEnd > trimStart) {
      phrase = fullText.slice(trimStart, trimEnd);
      phrasePrefix = fullText.slice(Math.max(0, trimStart - 24), trimStart);
      phraseSuffix = fullText.slice(trimEnd, trimEnd + 24);
    }
    const blockSnippet = normalizeAnnotationText(fullText).slice(0, 90);
    if (!phrase.trim()) phrase = blockSnippet;
    if (!phrase.trim()) return null;
    return {
      targetType: 'phrase',
      blockLine,
      blockSnippet,
      phrase,
      phrasePrefix,
      phraseSuffix,
    };
  }

  private handleProseContextMenu(e: MouseEvent) {
    const path = e.composedPath();
    for (const node of path) {
      if (!(node instanceof Element)) continue;
      if (node === this || node.classList.contains('prose')) break;
      const tag = node.tagName.toLowerCase();
      if (
        tag === 'inline-block-editor' ||
        tag === 'textarea' ||
        tag === 'input' ||
        tag === 'select' ||
        tag === 'app-smiles' ||
        tag === 'app-mermaid' ||
        tag === 'app-plot'
      ) {
        return;
      }
    }

    let plainText = '';
    let markdown = '';
    let blockLine: number | null = null;
    let blockEndLine: number | null = null;
    let editKind: EditableBlockKind | null = null;
    let anchor: AnnotationAnchorRequest | null = null;

    const range = this.getSelectionRangeInProse();
    if (range) {
      plainText = range.toString().trim();
      const covered = this.topLevelProseBlocks().filter((el) => this.blockIntersectsRange(range, el));
      if (covered.length > 0) {
        const firstEl = covered[0];
        const parsedLine = this.blockLineOf(firstEl);
        if (parsedLine > 0) {
          blockLine = parsedLine;
          markdown = this.rawMarkdownForCoveredBlocks(covered).trim();
          const parsed = this.parsedBlocks.find((b) => b.startLine === parsedLine);
          if (parsed) {
            blockEndLine = parsed.endLine ?? parsedLine;
            const insideCallout = Boolean(firstEl.closest('.callout, .study-spoiler'));
            if (this.editable && !insideCallout) {
              editKind = editableBlockKindForType(parsed.type);
            }
          }
          anchor = this.buildAnchorFromRange(range, firstEl, parsedLine);
        }
      }
    } else {
      const clickedBlock =
        path.find(
          (node): node is HTMLElement =>
            node instanceof HTMLElement && node.matches('.prose-block[data-ann-block]')
        ) ??
        path.find(
          (node): node is HTMLElement =>
            node instanceof HTMLElement && node.matches('[data-line]')
        ) ??
        null;
      if (clickedBlock) {
        const parsedLine = this.blockLineOf(clickedBlock);
        if (parsedLine > 0) {
          blockLine = parsedLine;
          markdown = this.rawMarkdownForCoveredBlocks([clickedBlock]).trim();
          const bodyEl =
            (clickedBlock.querySelector('.prose-block-body') as HTMLElement | null) ?? clickedBlock;
          plainText = normalizeAnnotationText(bodyEl.textContent || '').trim();
          const parsed = this.parsedBlocks.find((b) => b.startLine === parsedLine);
          if (parsed) {
            blockEndLine = parsed.endLine ?? parsedLine;
            const insideCallout = Boolean(clickedBlock.closest('.callout, .study-spoiler'));
            if (this.editable && !insideCallout) {
              editKind = editableBlockKindForType(parsed.type);
            }
          }
          if (plainText) {
            anchor = {
              targetType: 'paragraph',
              blockLine: parsedLine,
              blockSnippet: plainText.slice(0, 90),
            };
          }
        }
      }
    }

    e.preventDefault();
    this.selectionBar = null;
    const estWidth = 240;
    const estHeight = 320;
    const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
    const vh = typeof window !== 'undefined' ? window.innerHeight : 720;
    const x = Math.max(8, Math.min(e.clientX, vw - estWidth - 8));
    const y = Math.max(8, Math.min(e.clientY, vh - estHeight - 8));

    this.contextMenu = {
      x,
      y,
      plainText,
      markdown,
      blockLine,
      blockEndLine,
      editKind,
      anchor,
    };

    requestAnimationFrame(() => {
      const menuEl = this.shadowRoot?.querySelector('.prose-context-menu') as HTMLElement | null;
      if (!menuEl || !this.contextMenu) return;
      const rect = menuEl.getBoundingClientRect();
      const nx = Math.max(8, Math.min(e.clientX, window.innerWidth - rect.width - 8));
      const ny = Math.max(8, Math.min(e.clientY, window.innerHeight - rect.height - 8));
      if (nx !== this.contextMenu.x || ny !== this.contextMenu.y) {
        this.contextMenu = { ...this.contextMenu, x: nx, y: ny };
      }
    });
  }

  private async copyText(text: string): Promise<boolean> {
    if (!text) return false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
      // fall through to execCommand fallback
    }
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      return ok;
    } catch {
      return false;
    }
  }

  private buildContextMenuItems(menu: ContextMenuState, t: ReturnType<typeof getTranslation>['markdown']): MenuItem[] {
    const hasPlain = Boolean(menu.plainText || menu.markdown);
    const hasMd = Boolean(menu.markdown || menu.plainText);
    const items: MenuItem[] = [
      { id: 'copy', label: t.ctxCopy, icon: iconCopy(14), shortcut: 'Ctrl+C', disabled: !hasPlain },
      { id: 'copy-markdown', label: t.ctxCopyMarkdown, icon: iconCopy(14), disabled: !hasMd },
      { id: 'div-ai', divider: true },
      { id: 'add-ai-context', label: t.ctxAddAiContext, icon: iconPlus(14), disabled: !hasMd },
      { id: 'ask-ai', label: t.ctxAskAi, icon: iconSparkles(14), disabled: !hasMd },
    ];
    if (this.editable) {
      items.push({
        id: 'rewrite-diff',
        label: t.ctxRewriteDiff,
        icon: iconGitCompare(14),
        disabled: !hasMd,
      });
    }
    const canNote = this.annotatable && Boolean(menu.anchor);
    const canEditBlock = Boolean(this.editable && menu.editKind && menu.blockLine && menu.blockEndLine);
    if (canNote || canEditBlock) {
      items.push({ id: 'div-doc', divider: true });
      if (canNote) {
        items.push({ id: 'add-note', label: t.ctxAddNote, icon: iconMessageSquare(14) });
      }
      if (canEditBlock) {
        items.push({ id: 'edit-block', label: t.ctxEditBlock, icon: iconEdit(14) });
      }
    }
    items.push({ id: 'div-sel', divider: true });
    items.push({ id: 'select-all', label: t.ctxSelectAll, shortcut: 'Ctrl+A' });
    return items;
  }

  private async handleContextMenuSelect(id: string) {
    const menu = this.contextMenu;
    this.contextMenu = null;
    if (!menu) return;
    const t = getTranslation(this.currentLang).markdown;
    const bestMarkdown = menu.markdown || menu.plainText;
    const bestPlain = menu.plainText || menu.markdown;

    switch (id) {
      case 'copy': {
        const ok = await this.copyText(bestPlain);
        if (ok) {
          this.dispatchEvent(
            new CustomEvent('preview-notice', {
              detail: { message: t.ctxCopied },
              bubbles: true,
              composed: true,
            })
          );
        }
        break;
      }
      case 'copy-markdown': {
        const ok = await this.copyText(bestMarkdown);
        if (ok) {
          this.dispatchEvent(
            new CustomEvent('preview-notice', {
              detail: { message: t.ctxCopiedMarkdown },
              bubbles: true,
              composed: true,
            })
          );
        }
        break;
      }
      case 'add-ai-context': {
        if (!bestMarkdown) return;
        this.clearActiveSelection();
        this.dispatchEvent(
          new CustomEvent('ai-add-context', {
            detail: { text: bestMarkdown, blockLine: menu.blockLine ?? undefined },
            bubbles: true,
            composed: true,
          })
        );
        break;
      }
      case 'ask-ai': {
        if (!bestMarkdown) return;
        this.clearActiveSelection();
        this.dispatchEvent(
          new CustomEvent('ai-ask-selection', {
            detail: { text: bestMarkdown, blockLine: menu.blockLine ?? undefined },
            bubbles: true,
            composed: true,
          })
        );
        break;
      }
      case 'rewrite-diff': {
        if (!bestMarkdown) return;
        this.clearActiveSelection();
        this.dispatchEvent(
          new CustomEvent('ai-rewrite-diff-preview', {
            detail: { text: bestMarkdown, blockLine: menu.blockLine ?? undefined },
            bubbles: true,
            composed: true,
          })
        );
        break;
      }
      case 'add-note': {
        if (menu.anchor) {
          this.requestAnnotation(menu.anchor);
        }
        break;
      }
      case 'edit-block': {
        if (menu.editKind && menu.blockLine && menu.blockEndLine) {
          this.startInlineEdit(menu.editKind, menu.blockLine, menu.blockEndLine);
        }
        break;
      }
      case 'select-all': {
        const prose = this.shadowRoot?.querySelector('.prose') as HTMLElement | null;
        const sel = window.getSelection();
        if (prose && sel) {
          const r = document.createRange();
          r.selectNodeContents(prose);
          sel.removeAllRanges();
          sel.addRange(r);
          this.scheduleSelectionCheck();
        }
        break;
      }
      default:
        break;
    }
  }

  private handleDocSelectionChange = () => {
    if (!this.annotatable || !this.selectionBar) return;
    const range = this.getSelectionRangeInProse();
    if (!range) this.selectionBar = null;
  };

  private scheduleSelectionCheck() {
    if (!this.annotatable) return;
    if (this.selectionCheckTimer !== null) window.clearTimeout(this.selectionCheckTimer);
    this.selectionCheckTimer = window.setTimeout(() => {
      this.selectionCheckTimer = null;
      this.updateSelectionBar();
    }, 30);
  }

  private handleProseKeyUp(e: KeyboardEvent) {
    if (!this.annotatable) return;
    const path = e.composedPath();
    for (const node of path) {
      if (!(node instanceof Element)) continue;
      if (node === this || node.classList.contains('prose')) break;
      const tag = node.tagName.toLowerCase();
      if (tag === 'inline-block-editor' || tag === 'textarea' || tag === 'input' || tag === 'select') {
        return;
      }
    }
    this.scheduleSelectionCheck();
  }

  private getSelectionRangeInProse(): Range | null {
    const sr = this.shadowRoot as (ShadowRoot & { getSelection?: () => Selection | null }) | null;
    if (!sr) return null;

    const trySelection = (sel: Selection | null): Range | null => {
      if (!sel || sel.isCollapsed || sel.rangeCount === 0) return null;
      const r = sel.getRangeAt(0);
      if (!sr.contains(r.commonAncestorContainer)) return null;
      return r;
    };

    const shadowSel = typeof sr.getSelection === 'function' ? sr.getSelection() : null;
    const direct = trySelection(shadowSel);
    if (direct) return direct;

    const docSel = document.getSelection();
    if (docSel) {
      const anyDocSel = docSel as Selection & {
        getComposedRanges?: (...args: unknown[]) => StaticRange[];
      };
      if (typeof anyDocSel.getComposedRanges === 'function') {
        for (const callArg of [{ shadowRoots: [sr] }, sr]) {
          try {
            const composed = anyDocSel.getComposedRanges(callArg);
            if (composed && composed.length > 0) {
              const st = composed[0];
              if (!st.collapsed && sr.contains(st.startContainer) && sr.contains(st.endContainer)) {
                const r = document.createRange();
                r.setStart(st.startContainer, st.startOffset);
                r.setEnd(st.endContainer, st.endOffset);
                return r;
              }
            }
          } catch {
            // try alternate signature / fallback below
          }
        }
      }
      const fromDoc = trySelection(docSel);
      if (fromDoc) return fromDoc;
    }

    return null;
  }

  private clearActiveSelection() {
    const sr = this.shadowRoot as (ShadowRoot & { getSelection?: () => Selection | null }) | null;
    sr?.getSelection?.()?.removeAllRanges();
    document.getSelection()?.removeAllRanges();
  }

  private updateSelectionBar() {
    if (!this.annotatable) {
      this.selectionBar = null;
      return;
    }
    const range = this.getSelectionRangeInProse();
    if (!range) {
      this.selectionBar = null;
      return;
    }

    const startEl =
      range.startContainer.nodeType === Node.ELEMENT_NODE
        ? (range.startContainer as Element)
        : range.startContainer.parentElement;
    if (
      !startEl ||
      startEl.closest('.ann-drawer, .ann-block-actions, .ann-selection-bar, .study-spoiler-btn, .code-block-head, .math-copy-btn, .exercise-ans-btn')
    ) {
      this.selectionBar = null;
      return;
    }

    // every visible annotatable block the selection actually covers, in
    // document order: a selection may span blocks (including display KaTeX),
    // and its boundaries must not pull in an adjacent untouched block at offset 0
    const covered = (Array.from(
      this.shadowRoot?.querySelectorAll('.prose-block[data-ann-block]') ?? []
    ) as HTMLElement[]).filter((el) => this.blockIntersectsRange(range, el));
    if (covered.length === 0) {
      this.selectionBar = null;
      return;
    }

    const blockEl = covered[0];
    const blockBody = (blockEl.querySelector('.prose-block-body') as HTMLElement | null) ?? blockEl;
    const blockLine = Number(blockEl.dataset.annBlock);
    if (!Number.isFinite(blockLine) || blockLine <= 0) {
      this.selectionBar = null;
      return;
    }

    // the AI gets the exact markdown source of every covered block: formulas
    // stay as $…$ / $$…$$ source, lists and quotes keep their structure
    const rawText = this.rawMarkdownForCoveredBlocks(covered);

    // phrase for the annotation composer: rendered text of the first block,
    // best effort — formula-heavy selections may not map onto rendered text
    const { fullText, runs } = collectProseTextRuns(blockBody);
    const clamped = range.cloneRange();
    if (!blockBody.contains(clamped.startContainer)) {
      clamped.setStart(blockBody, 0);
    }
    if (!blockBody.contains(clamped.endContainer)) {
      clamped.setEnd(blockBody, blockBody.childNodes.length);
    }

    let phrase = '';
    let phrasePrefix = '';
    let phraseSuffix = '';
    const rawStart = offsetFromBoundary(blockBody, runs, clamped.startContainer, clamped.startOffset, false);
    const rawEnd = offsetFromBoundary(blockBody, runs, clamped.endContainer, clamped.endOffset, true);
    let trimStart = rawStart;
    let trimEnd = rawEnd;
    while (trimStart < trimEnd && /\s/.test(fullText[trimStart] ?? '')) trimStart += 1;
    while (trimEnd > trimStart && /\s/.test(fullText[trimEnd - 1] ?? '')) trimEnd -= 1;
    if (trimEnd > trimStart) {
      phrase = fullText.slice(trimStart, trimEnd);
      phrasePrefix = fullText.slice(Math.max(0, trimStart - 24), trimStart);
      phraseSuffix = fullText.slice(trimEnd, trimEnd + 24);
    }
    const blockSnippet = normalizeAnnotationText(fullText).slice(0, 90);
    if (!phrase.trim()) phrase = blockSnippet;
    if (!phrase.trim() && !rawText.trim()) {
      this.selectionBar = null;
      return;
    }

    let rect = clamped.getBoundingClientRect();
    if (rect.width === 0 && rect.height === 0) {
      rect = range.getBoundingClientRect();
    }
    if (rect.width === 0 && rect.height === 0) {
      rect = blockEl.getBoundingClientRect();
    }
    const hostRect = this.getBoundingClientRect();
    if (rect.width === 0 && rect.height === 0) {
      this.selectionBar = null;
      return;
    }

    const rawX = rect.left + rect.width / 2 - hostRect.left;
    const x = Math.max(96, Math.min(Math.max(96, hostRect.width - 96), rawX));
    const below = rect.top < 110;
    const y = below ? rect.bottom - hostRect.top + 8 : rect.top - hostRect.top - 8;

    this.selectionBar = {
      x,
      y,
      below,
      anchor: {
        targetType: 'phrase',
        blockLine,
        blockSnippet,
        phrase,
        phrasePrefix,
        phraseSuffix,
      },
      rawText,
    };
  }

  private blockIntersectsRange(range: Range, el: HTMLElement): boolean {
    if (el.closest('[hidden]')) return false;
    try {
      if (!range.intersectsNode(el)) return false;
    } catch {
      return false;
    }
    // Exclude blocks touched only at offset 0 (e.g. triple-click ending at start of next block)
    if (el.contains(range.endContainer)) {
      try {
        const lead = document.createRange();
        lead.setStart(el, 0);
        lead.setEnd(range.endContainer, range.endOffset);
        if (lead.collapsed) return false;
        if (!lead.toString() && !lead.cloneContents().querySelector('.katex, img, svg')) {
          return false;
        }
      } catch {
        // keep intersection
      }
    }
    // Exclude blocks touched only at their trailing boundary
    if (el.contains(range.startContainer)) {
      try {
        const tail = document.createRange();
        tail.setStart(range.startContainer, range.startOffset);
        tail.setEnd(el, el.childNodes.length);
        if (tail.collapsed) return false;
        if (!tail.toString() && !tail.cloneContents().querySelector('.katex, img, svg')) {
          return false;
        }
      } catch {
        // keep intersection
      }
    }
    return true;
  }

  /** The exact markdown source of the covered blocks: source lines from the
   *  first to the last covered block (up to the start of the next parsed
   *  block), so lists, quotes, tables and KaTeX formulas reach the AI as
   *  source, not as rendered text. */
  private blockLineOf(el: HTMLElement): number {
    const raw = Number(el.dataset.annBlock || el.dataset.line);
    return Number.isFinite(raw) && raw > 0 ? raw : 0;
  }

  private topLevelProseBlocks(): HTMLElement[] {
    const els = Array.from(
      this.shadowRoot?.querySelectorAll('.prose-block[data-ann-block], [data-line]') ?? []
    ) as HTMLElement[];
    return els.filter((el) => {
      if (el.matches('.prose-block[data-ann-block]')) return true;
      return !el.closest('.prose-block[data-ann-block]');
    });
  }

  private rawMarkdownForCoveredBlocks(covered: HTMLElement[]): string {
    const lines = covered
      .map((el) => this.blockLineOf(el))
      .filter((n) => n > 0);
    return extractMarkdownBlocksSlice(this.lastSourceText, this.parsedBlocks, lines);
  }

  private cleanupPhraseDom() {
    const sr = this.shadowRoot;
    if (!sr) return;
    for (const btn of Array.from(sr.querySelectorAll('.prose-ann-inline-btn'))) {
      btn.remove();
    }
    const parentsToNormalize = new Set<Node>();
    for (const wrap of Array.from(sr.querySelectorAll('span.prose-ann-wrap'))) {
      const parent = wrap.parentNode;
      if (parent) {
        parentsToNormalize.add(parent);
        while (wrap.firstChild) {
          parent.insertBefore(wrap.firstChild, wrap);
        }
        parent.removeChild(wrap);
      }
    }
    for (const mark of Array.from(sr.querySelectorAll('mark.prose-ann-mark'))) {
      const parent = mark.parentNode;
      if (parent) {
        parentsToNormalize.add(parent);
        while (mark.firstChild) {
          parent.insertBefore(mark.firstChild, mark);
        }
        parent.removeChild(mark);
      }
    }
    for (const parent of parentsToNormalize) {
      parent.normalize();
    }
    for (const k of Array.from(sr.querySelectorAll('.katex.is-ann-highlighted'))) {
      k.classList.remove('is-ann-highlighted', 'is-cat-note', 'is-cat-important', 'is-cat-question');
    }
  }

  private applyPhraseDom() {
    const sr = this.shadowRoot;
    if (!sr || this.resolvedBlockAnns.size === 0) return;
    const t = getTranslation(this.currentLang).markdown;

    for (const blockEl of Array.from(sr.querySelectorAll('.prose-block[data-ann-block]')) as HTMLElement[]) {
      const line = Number(blockEl.dataset.annBlock);
      const blockAnns = this.resolvedBlockAnns.get(line);
      if (!blockAnns || blockAnns.length === 0) continue;

      const phraseAnns = blockAnns.filter((a) => a.targetType === 'phrase' && Boolean(a.phrase));
      if (phraseAnns.length === 0) continue;

      const blockBody = (blockEl.querySelector('.prose-block-body') as HTMLElement | null) ?? blockEl;
      const { fullText, runs } = collectProseTextRuns(blockBody);
      if (!fullText || runs.length === 0) continue;

      const matches: PhraseMatch[] = [];
      for (const ann of phraseAnns) {
        const hit = findPhraseMatch(fullText, ann);
        if (hit && hit.end > hit.start) {
          matches.push({ ann, start: hit.start, end: hit.end });
        }
      }
      if (matches.length === 0) continue;

      // Sort right-to-left so earlier text-node offsets remain valid as we split tail text.
      matches.sort((a, b) => b.end - a.end || b.start - a.start);

      for (const match of matches) {
        const isExpanded = this.expandedAnnIds.includes(match.ann.id);
        const cat = normalizeAnnotationCategory(match.ann.category);
        let anchorAfterNode: Node | null = null;

        // Iterate overlapping runs from right to left as well.
        for (let rIdx = runs.length - 1; rIdx >= 0; rIdx -= 1) {
          const run = runs[rIdx];
          if (run.end <= match.start || run.start >= match.end) continue;
          if (!run.node.isConnected) continue;

          if (run.inKatex) {
            const katexEl = run.node.parentElement?.closest('.katex');
            if (katexEl) {
              katexEl.classList.add('is-ann-highlighted', `is-cat-${cat}`);
              if (!anchorAfterNode) anchorAfterNode = katexEl;
            }
            continue;
          }

          // Skip if already wrapped by an overlapping right-side match
          if (run.node.parentElement?.closest('mark.prose-ann-mark')) {
            if (!anchorAfterNode) anchorAfterNode = run.node.parentElement.closest('mark.prose-ann-mark');
            continue;
          }

          const localStart = Math.max(0, match.start - run.start);
          const localEnd = Math.min(run.end - run.start, match.end - run.start);
          if (localEnd <= localStart || localEnd > run.node.length) continue;

          let targetTextNode = run.node;
          if (localEnd < targetTextNode.length) {
            targetTextNode.splitText(localEnd);
          }
          if (localStart > 0) {
            targetTextNode = targetTextNode.splitText(localStart);
            run.end = run.start + localStart;
          } else {
            run.end = run.start;
          }

          const mark = document.createElement('mark');
          mark.className = `prose-ann-mark is-cat-${cat} ${isExpanded ? 'is-active' : ''}`;
          mark.dataset.annId = match.ann.id;
          mark.title = isExpanded ? t.collapseNote : t.expandNote;

          const parent = targetTextNode.parentNode;
          if (parent) {
            parent.insertBefore(mark, targetTextNode);
            mark.appendChild(targetTextNode);
            if (!anchorAfterNode) anchorAfterNode = mark;
          }
        }

        if (anchorAfterNode && anchorAfterNode.parentNode) {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = `prose-ann-inline-btn is-cat-${cat} ${isExpanded ? 'is-active' : ''}`;
          btn.dataset.annId = match.ann.id;
          const catLabel = this.categoryLabel(cat, t);
          btn.title = `${catLabel} — ${isExpanded ? t.collapseNote : t.expandNote}`;
          btn.setAttribute('aria-label', `${catLabel}: ${isExpanded ? t.collapseNote : t.expandNote}`);
          btn.setAttribute('aria-expanded', isExpanded ? 'true' : 'false');
          btn.innerHTML =
            cat === 'important'
              ? '<svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>'
              : cat === 'question'
                ? '<svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>'
                : '<svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>';
          const parent = anchorAfterNode.parentNode;
          const nextNode = anchorAfterNode.nextSibling;
          const alreadyNowrap =
            anchorAfterNode instanceof Element && Boolean(anchorAfterNode.closest('.prose-nowrap'));
          const punctMatch =
            !alreadyNowrap && nextNode && nextNode.nodeType === Node.TEXT_NODE
              ? /^[.,;:!?…)\]\}»”’"'%°‰]+/.exec(nextNode.nodeValue || '')
              : null;
          if (punctMatch && nextNode) {
            const punctNode = nextNode as Text;
            if (punctMatch[0].length < punctNode.length) {
              punctNode.splitText(punctMatch[0].length);
            }
            const wrap = document.createElement('span');
            wrap.className = 'prose-nowrap prose-ann-wrap';
            parent.insertBefore(wrap, punctNode);
            wrap.appendChild(btn);
            wrap.appendChild(punctNode);
          } else {
            parent.insertBefore(btn, nextNode);
          }
        }
      }
    }
  }

  private toggleAnnotationExpanded(id: string) {
    if (this.expandedAnnIds.includes(id)) {
      this.expandedAnnIds = this.expandedAnnIds.filter((item) => item !== id);
    } else {
      this.expandedAnnIds = [...this.expandedAnnIds, id];
    }
  }

  private toggleBlockAnnotations(anns: TextAnnotation[]) {
    const ids = anns.map((a) => a.id);
    const anyOpen = ids.some((id) => this.expandedAnnIds.includes(id));
    if (anyOpen) {
      this.expandedAnnIds = this.expandedAnnIds.filter((id) => !ids.includes(id));
    } else {
      this.expandedAnnIds = [...new Set([...this.expandedAnnIds, ...ids])];
    }
  }

  private requestAnnotation(anchor: AnnotationAnchorRequest) {
    this.selectionBar = null;
    this.clearActiveSelection();
    this.dispatchEvent(
      new CustomEvent<AnnotationAnchorRequest>('annotation-request', {
        detail: anchor,
        bubbles: true,
        composed: true,
      })
    );
  }

  private requestEditAnnotation(annotation: TextAnnotation) {
    this.dispatchEvent(
      new CustomEvent<{ annotation: TextAnnotation }>('annotation-edit', {
        detail: { annotation },
        bubbles: true,
        composed: true,
      })
    );
  }

  private requestDeleteAnnotation(id: string) {
    this.dispatchEvent(
      new CustomEvent<{ id: string }>('annotation-delete', {
        detail: { id },
        bubbles: true,
        composed: true,
      })
    );
  }

  private handleSlotChange(e: Event) {
    const slot = e.target as HTMLSlotElement;
    const text = slot.assignedNodes().reduce((acc, node) => acc + (node.textContent || ''), '');
    this.slottedText = text.trim();
  }

  private async copySnippet(key: string, text: string) {
    try {
      await navigator.clipboard?.writeText(text);
      this.copiedBlockKey = key;
      setTimeout(() => {
        if (this.copiedBlockKey === key) this.copiedBlockKey = null;
      }, 1800);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  }

  private toggleSpoiler(key: string) {
    if (this.revealedSpoilers.includes(key)) {
      this.revealedSpoilers = this.revealedSpoilers.filter((k) => k !== key);
    } else {
      this.revealedSpoilers = [...this.revealedSpoilers, key];
    }
  }

  private emitChecklistToggle(line: number, checked: boolean) {
    if (!this.editable) return;
    this.dispatchEvent(
      new CustomEvent('checklist-toggle', {
        detail: { line, checked },
        bubbles: true,
        composed: true,
      })
    );
  }

  /** Close any active inline block editor and reset draft state. */
  public closeInlineEditor() {
    this.editingBlock = null;
    this.editingError = '';
    this.pendingSwitchBlock = null;
    this.editingDraftDirty = false;
  }

  /** Whether an inline block editor currently holds unsaved draft text. */
  public hasDirtyInlineEdit(): boolean {
    return Boolean(this.editingBlock && this.editingDraftDirty);
  }

  private buildEditableTarget(
    kind: EditableBlockKind,
    startLine: number,
    endLine: number,
  ): EditableBlockTarget | null {
    const source = this.content || this.slottedText;
    if (!source || startLine < 1 || endLine < startLine) return null;
    const slice = extractSourceLineRange(source, startLine, endLine);
    if (!slice) return null;
    return { kind, startLine, endLine, source: slice };
  }

  private startInlineEdit(kind: EditableBlockKind, startLine: number, endLine: number) {
    if (!this.editable) return;
    const next = this.buildEditableTarget(kind, startLine, endLine);
    if (!next) return;
    if (
      this.editingBlock &&
      this.editingBlock.kind === next.kind &&
      this.editingBlock.startLine === next.startLine &&
      this.editingBlock.endLine === next.endLine
    ) {
      return;
    }
    this.selectionBar = null;
    this.clearActiveSelection();
    if (this.editingBlock && this.editingDraftDirty) {
      this.pendingSwitchBlock = next;
      return;
    }
    this.editingBlock = next;
    this.editingError = '';
    this.pendingSwitchBlock = null;
    this.editingDraftDirty = false;
  }

  private isExcludedFromDblClickEdit(e: MouseEvent): boolean {
    const path = e.composedPath();
    for (const node of path) {
      if (!(node instanceof Element)) continue;
      if (node === this || node.classList.contains('prose')) break;
      const tag = node.tagName.toLowerCase();
      if (
        tag === 'a' ||
        tag === 'button' ||
        tag === 'app-button' ||
        tag === 'input' ||
        tag === 'textarea' ||
        tag === 'select' ||
        tag === 'app-checkbox' ||
        tag === 'inline-block-editor'
      ) {
        return true;
      }
      if (
        node.classList.contains('ann-block-actions') ||
        node.classList.contains('ann-drawer') ||
        node.classList.contains('ann-card') ||
        node.classList.contains('math-wrap') ||
        node.classList.contains('katex-display') ||
        node.classList.contains('mermaid-block-wrap') ||
        node.classList.contains('smiles-block-wrap') ||
        node.classList.contains('svg-block-wrap') ||
        node.classList.contains('plot-block-wrap') ||
        node.classList.contains('table-wrap') ||
        node.classList.contains('image-figure') ||
        node.classList.contains('exercise-ans-btn') ||
        node.classList.contains('ref-link') ||
        node.classList.contains('footnote-back') ||
        node.classList.contains('study-spoiler-btn')
      ) {
        return true;
      }
    }
    return false;
  }

  private handleBlockDblClick(
    e: MouseEvent,
    kind: EditableBlockKind,
    startLine: number,
    endLine: number,
  ) {
    if (!this.editable || this.isExcludedFromDblClickEdit(e)) return;
    e.stopPropagation();
    this.startInlineEdit(kind, startLine, endLine);
  }

  private applyInlineEdit(value: string, switchAfter?: EditableBlockTarget | null) {
    const target = this.editingBlock;
    if (!target) return;
    const source = this.content || this.slottedText;
    const t = getTranslation(this.currentLang).markdown;
    const res = replaceSourceLineRange(source, target, value);
    if (!res.ok) {
      this.editingError = t.inlineEditConflictError;
      this.pendingSwitchBlock = null;
      return;
    }

    let nextTarget: EditableBlockTarget | null = null;
    if (switchAfter) {
      const oldLen = target.endLine - target.startLine + 1;
      const trimmedNext = value.replace(/\r\n?/g, '\n').replace(/\n+$/, '');
      const newLen = trimmedNext.trim().length === 0 ? 0 : trimmedNext.split('\n').length;
      const delta = newLen - oldLen;
      let nextStart = switchAfter.startLine;
      let nextEnd = switchAfter.endLine;
      if (switchAfter.startLine > target.endLine) {
        nextStart += delta;
        nextEnd += delta;
      }
      const nextSlice = extractSourceLineRange(res.next, nextStart, nextEnd);
      if (nextSlice) {
        nextTarget = { kind: switchAfter.kind, startLine: nextStart, endLine: nextEnd, source: nextSlice };
      }
    }

    this.editingBlock = nextTarget;
    this.editingError = '';
    this.pendingSwitchBlock = null;
    this.editingDraftDirty = false;

    this.dispatchEvent(
      new CustomEvent<{ target: EditableBlockTarget; value: string; nextContent: string }>('inline-block-edit', {
        detail: { target, value, nextContent: res.next },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private renderInlineBlockEditor(target: EditableBlockTarget): TemplateResult {
    return html`
      <inline-block-editor
        .kind="${target.kind}"
        .initialValue="${target.source}"
        .startLine="${target.startLine}"
        .endLine="${target.endLine}"
        .lang="${this.currentLang}"
        .errorMessage="${this.editingError}"
        .confirmSwitch="${Boolean(this.pendingSwitchBlock)}"
        @inline-block-draft-change="${(e: CustomEvent<InlineBlockDraftChangeDetail>) => {
          this.editingDraftDirty = e.detail.dirty;
        }}"
        @inline-block-apply="${(e: CustomEvent<InlineBlockApplyDetail>) => {
          this.applyInlineEdit(e.detail.value);
        }}"
        @inline-block-cancel="${() => {
          this.closeInlineEditor();
        }}"
        @inline-block-switch-stay="${() => {
          this.pendingSwitchBlock = null;
        }}"
        @inline-block-switch-discard="${() => {
          const next = this.pendingSwitchBlock;
          this.editingBlock = next;
          this.editingError = '';
          this.pendingSwitchBlock = null;
          this.editingDraftDirty = false;
        }}"
        @inline-block-switch-apply="${(e: CustomEvent<InlineBlockApplyDetail>) => {
          this.applyInlineEdit(e.detail.value, this.pendingSwitchBlock);
        }}"
      ></inline-block-editor>
    `;
  }

  private emitRefHover(refBtn: HTMLElement, fromFocus = false) {
    const key = refBtn.getAttribute('data-ref') || '';
    if (!key) return;
    const r = refBtn.getBoundingClientRect();
    this.dispatchEvent(
      new CustomEvent('ref-hover', {
        detail: {
          key,
          fromFocus,
          rect: {
            left: r.left,
            top: r.top,
            right: r.right,
            bottom: r.bottom,
            width: r.width,
            height: r.height,
          },
        },
        bubbles: true,
        composed: true,
      })
    );
  }

  private emitRefHoverLeave(key: string) {
    this.dispatchEvent(
      new CustomEvent('ref-hover-leave', {
        detail: { key },
        bubbles: true,
        composed: true,
      })
    );
  }

  private handleProsePointerType(e: PointerEvent) {
    if (e.pointerType) {
      this.lastPointerType = e.pointerType;
    }
  }

  private handleProseMouseOver(e: MouseEvent) {
    if (this.lastPointerType === 'touch') return;
    const refBtn = (e.target as Element | null)?.closest('[data-ref]') as HTMLElement | null;
    if (!refBtn || refBtn === this.hoveredRefEl) return;
    this.hoveredRefEl = refBtn;
    this.emitRefHover(refBtn, false);
  }

  private handleProseMouseOut(e: MouseEvent) {
    if (!this.hoveredRefEl) return;
    const related = e.relatedTarget as Element | null;
    if (related && this.hoveredRefEl.contains(related)) return;
    const key = this.hoveredRefEl.getAttribute('data-ref') || '';
    this.hoveredRefEl = null;
    this.emitRefHoverLeave(key);
  }

  private handleProseFocusIn(e: FocusEvent) {
    const refBtn = (e.target as Element | null)?.closest('[data-ref]') as HTMLElement | null;
    if (!refBtn) return;
    this.hoveredRefEl = refBtn;
    this.emitRefHover(refBtn, true);
  }

  private handleProseFocusOut(e: FocusEvent) {
    if (!this.hoveredRefEl) return;
    const related = e.relatedTarget as Element | null;
    if (related && this.hoveredRefEl.contains(related)) return;
    const key = this.hoveredRefEl.getAttribute('data-ref') || '';
    this.hoveredRefEl = null;
    this.emitRefHoverLeave(key);
  }

  private handleProseClick(e: MouseEvent) {
    const target = e.target as Element | null;

    // Inline phrase mark or phrase indicator button toggles expanding that annotation
    const annInline = target?.closest('.prose-ann-inline-btn, mark.prose-ann-mark') as HTMLElement | null;
    if (annInline) {
      const activeRange = this.getSelectionRangeInProse();
      if (activeRange) return; // user was selecting text, don't toggle
      const annId = annInline.dataset.annId;
      if (annId) {
        e.preventDefault();
        e.stopPropagation();
        this.toggleAnnotationExpanded(annId);
        return;
      }
    }

    const refBtn = target?.closest('[data-ref]') as HTMLElement | null;
    if (refBtn) {
      const key = refBtn.getAttribute('data-ref') || '';
      if (key) {
        e.preventDefault();
        this.dispatchEvent(
          new CustomEvent('ref-click', {
            detail: { key },
            bubbles: true,
            composed: true,
          })
        );
      }
      return;
    }

    const img = target?.closest('img.prose-img') as HTMLImageElement | null;
    if (img) {
      this.dispatchEvent(
        new CustomEvent('image-click', {
          detail: { src: img.currentSrc || img.src, alt: img.alt || '' },
          bubbles: true,
          composed: true,
        })
      );
      return;
    }
    // in-page anchors (footnote refs `#fn-…`, back-arrows `#fnref-…`): the
    // fragment does not exist in the document outside the shadow root, so the
    // browser would ignore the click — scroll inside the shadow root instead
    const pageAnchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
    if (pageAnchor) {
      const anchorHref = pageAnchor.getAttribute('href') || '';
      if (anchorHref.length > 1) {
        e.preventDefault();
        const anchor = anchorHref.slice(1);
        // let the host (the reader) record the jump in the navigation history
        this.dispatchEvent(
          new CustomEvent('prose-anchor-click', {
            detail: { anchor },
            bubbles: true,
            composed: true,
          })
        );
        void this.scrollToProseAnchor(anchor);
        return;
      }
    }
    // external links open in the system browser: the webview cannot navigate
    // to them on its own (target="_blank" is a no-op there)
    const external = target?.closest('a[href]') as HTMLAnchorElement | null;
    if (external && isTauri()) {
      const extHref = external.getAttribute('href') || '';
      if (/^https?:\/\//i.test(extHref)) {
        e.preventDefault();
        void openExternalUrl(extHref);
        return;
      }
    }
    const anchor = target?.closest('a[data-internal-href]') as HTMLAnchorElement | null;
    if (!anchor) return;
    const href = anchor.getAttribute('data-internal-href') || '';
    if (!href) return;
    e.preventDefault();
    this.dispatchEvent(
      new CustomEvent('doc-link', {
        detail: { href },
        bubbles: true,
        composed: true,
      })
    );
  }

  private inlineOpts(
    skipRefKey: string | null = null,
    inlineNodes?: InlineRenderOptions['inlineNodes']
  ): InlineRenderOptions | undefined {
    const hasRefs = Boolean(this.knownRefs && this.knownRefs.size > 0);
    const hasDefs = Boolean(this.linkDefs && this.linkDefs.size > 0);
    const hasInline = Boolean(inlineNodes && inlineNodes.length > 0);
    if (!hasRefs && !hasDefs && !hasInline) return undefined;
    return {
      knownRefs: hasRefs ? this.knownRefs : undefined,
      skipRefKey,
      definitions: hasDefs ? this.linkDefs : undefined,
      inlineNodes: hasInline ? inlineNodes : undefined,
    };
  }

  /** Stack-based nesting from the parser levels: each item attaches to the deepest open parent. */
  private buildListTree(items: MarkdownListItem[]): ListListNode[] {
    const root: ListListNode[] = [];
    const stack: { level: number; node: ListListNode | null }[] = [{ level: -1, node: null }];
    for (const item of items) {
      const level = item.level ?? 0;
      while (stack.length > 1 && stack[stack.length - 1].level >= level) stack.pop();
      const node: ListListNode = { item, children: [] };
      const parent = stack[stack.length - 1];
      if (parent.node) parent.node.children.push(node);
      else root.push(node);
      stack.push({ level, node });
    }
    return root;
  }

  private renderListBlock(block: MarkdownBlock): TemplateResult {
    const nodes = this.buildListTree(block.items || []);
    return this.renderListLevel(nodes, block.type === 'ol', block.type === 'checklist', block.startLine);
  }

  private renderListLevel(
    nodes: ListListNode[],
    ordered: boolean,
    checklist: boolean,
    startLine?: number
  ): TemplateResult {
    const rows = nodes.map((node) => this.renderListRow(node, checklist));
    const lineAttr = startLine ?? '';
    if (checklist) return html`<ul class="prose-checklist" data-line="${lineAttr}">${rows}</ul>`;
    if (!ordered) return html`<ul data-line="${lineAttr}">${rows}</ul>`;
    // keep the source numbering: a list that starts at «3.» renders 3, 4, …
    const firstNum = nodes[0]?.item.num;
    return html`<ol data-line="${lineAttr}" start="${firstNum !== undefined && firstNum !== 1 ? firstNum : nothing}">${rows}</ol>`;
  }

  private renderListRow(node: ListListNode, checklist: boolean): TemplateResult {
    const it = node.item;
    const nested = node.children.length
      ? this.renderListLevel(
          node.children,
          node.children[0].item.ordered === true,
          node.children[0].item.checked !== undefined
        )
      : '';
    const extra = it.extraBlocks?.length
      ? it.extraBlocks.map((b, bIdx) => this.renderInnerBlock(b, `li-${it.line ?? 0}-${bIdx}`))
      : '';
    const primary = it.text || it.inline?.length ? renderInlineMarkdown(it.text, 0, this.inlineOpts(null, it.inline)) : '';
    if (checklist || it.checked !== undefined) {
      return html`
        <li class="checklist-row ${it.checked ? 'is-checked' : ''}">
          <app-checkbox
            ?checked="${Boolean(it.checked)}"
            ?disabled="${!this.editable}"
            @change="${(e: CustomEvent<{ checked: boolean }>) => {
              if (it.line !== undefined) this.emitChecklistToggle(it.line, e.detail.checked);
            }}"
          >
            <span>${primary}</span>
          </app-checkbox>
          ${extra}
          ${nested}
        </li>
      `;
    }
    return html`<li>${primary}${extra}${nested}</li>`;
  }

  private renderMathCopyBtn(block: MarkdownBlock, key: string): TemplateResult {
    const t = getTranslation(this.currentLang);
    const mathKey = `math-${key}`;
    const isCopied = this.copiedBlockKey === mathKey;
    const latex = block.text || '';
    return html`
      ${this.editable
        ? html`
            <button
              type="button"
              class="math-copy-btn math-edit-btn"
              title="${this.currentLang === 'en' ? 'Edit in formula builder' : 'Изменить в конструкторе'}"
              aria-label="${this.currentLang === 'en' ? 'Edit in formula builder' : 'Изменить в конструкторе'}"
              @click="${(e: Event) => {
                e.stopPropagation();
                this.dispatchEvent(
                  new CustomEvent('math-edit', {
                    detail: { latex, startLine: block.startLine },
                    bubbles: true,
                    composed: true,
                  }),
                );
              }}"
            >
              ${iconEdit(12)}
              <span>${this.currentLang === 'en' ? 'Edit' : 'Изменить'}</span>
            </button>
          `
        : nothing}
      <button
        type="button"
        class="math-copy-btn ${isCopied ? 'is-copied' : ''}"
        title="${isCopied ? t.markdown.copiedCode : t.markdown.copyMath}"
        aria-label="${isCopied ? t.markdown.copiedCode : t.markdown.copyMath}"
        @click="${() => this.copySnippet(mathKey, latex)}"
      >
        ${iconCopy(13)}
        <span>${isCopied ? t.markdown.copiedCode : 'LaTeX'}</span>
      </button>
    `;
  }

  private renderInnerBlock(block: MarkdownBlock, key: string, omitMathCopy = false): TemplateResult {
    const t = getTranslation(this.currentLang);
    const lineAttr = block.startLine ?? '';
    switch (block.type) {
      case 'h1': {
        const slug = headingSlug(block.text || '');
        return html`<h1 id="${slug}" data-slug="${slug}" data-line="${lineAttr}">${renderInlineMarkdown(block.text || '', 0, this.inlineOpts(null, block.inline))}</h1>`;
      }
      case 'h2': {
        const slug = headingSlug(block.text || '');
        return html`<h2 id="${slug}" data-slug="${slug}" data-line="${lineAttr}">${renderInlineMarkdown(block.text || '', 0, this.inlineOpts(null, block.inline))}</h2>`;
      }
      case 'h3': {
        const slug = headingSlug(block.text || '');
        return html`<h3 id="${slug}" data-slug="${slug}" data-line="${lineAttr}">${renderInlineMarkdown(block.text || '', 0, this.inlineOpts(null, block.inline))}</h3>`;
      }
      case 'h4': {
        const slug = headingSlug(block.text || '');
        return html`<h4 id="${slug}" data-slug="${slug}" data-line="${lineAttr}">${renderInlineMarkdown(block.text || '', 0, this.inlineOpts(null, block.inline))}</h4>`;
      }
      case 'h5': {
        const slug = headingSlug(block.text || '');
        return html`<h5 id="${slug}" data-slug="${slug}" data-line="${lineAttr}">${renderInlineMarkdown(block.text || '', 0, this.inlineOpts(null, block.inline))}</h5>`;
      }
      case 'h6': {
        const slug = headingSlug(block.text || '');
        return html`<h6 id="${slug}" data-slug="${slug}" data-line="${lineAttr}">${renderInlineMarkdown(block.text || '', 0, this.inlineOpts(null, block.inline))}</h6>`;
      }
      case 'hr':
        return html`<hr class="prose-hr" data-line="${lineAttr}" />`;
      case 'quote': {
        const firstText = (block.blocks?.[0]?.text ?? block.text ?? '').trim();
        const quoteMatch = this.compiledBlocks.matchQuote(firstText);
        const quoteMod = quoteMatch?.quoteClass ?? '';
        const quoteType = quoteMatch?.rule.id ?? '';
        const quoteStyle = quoteType ? this.compiledBlocks.quoteStyleByType(quoteType) : '';
        const skipRefKey = quoteMatch?.skipRefKey ?? null;
        const inner = block.blocks?.length
          ? block.blocks.map((child, cIdx) => this.renderBlockWithSkip(child, `${key}-${cIdx}`, skipRefKey))
          : renderInlineMarkdown(block.text || '', 0, this.inlineOpts(skipRefKey));
        return html`<div
          class="prose-quote ${quoteMod}"
          data-block-type="${quoteType || nothing}"
          style="${quoteStyle || nothing}"
          data-line="${lineAttr}"
        >${inner}</div>`;
      }
      case 'ul':
        return this.renderListBlock(block);
      case 'ol':
        return this.renderListBlock(block);
      case 'checklist':
        return this.renderListBlock(block);
      case 'image': {
        const src = (block.text || '').trim();
        if (!isSafeImageSrc(src)) {
          return html`<div class="prose-quote" data-line="${lineAttr}">${block.alt || ''}</div>`;
        }
        const kind = mediaKindForSrc(src);
        const player =
          kind === 'audio'
            ? html`<audio class="prose-media" controls preload="metadata" src="${src}"></audio>`
            : kind === 'video'
              ? html`<video class="prose-media prose-media-video" controls preload="metadata" src="${src}"></video>`
              : html`
                  <img
                    class="prose-img"
                    src="${src}"
                    alt="${block.alt || ''}"
                    title="${block.title ?? nothing}"
                    loading="lazy"
                    decoding="async"
                  />
                `;
        return html`
          <figure class="image-figure" data-line="${lineAttr}">
            ${player}
            ${block.alt ? html`<figcaption class="image-caption">${block.alt}</figcaption>` : ''}
          </figure>
        `;
      }
      case 'footnote': {
        // GitHub-style definition: rendered where it appears in the source, with
        // the label as a marker and a back-arrow to the first reference
        const label = block.label || '';
        const content = block.blocks?.length
          ? block.blocks.map((child, cIdx) => this.renderBlockWithSkip(child, `${key}-fn${cIdx}`, null))
          : renderInlineMarkdown(block.text || '', 0, this.inlineOpts());
        return html`
          <aside class="footnote-def" id="fn-${label}" data-line="${lineAttr}">
            <span class="footnote-def-mark" aria-hidden="true">${label}</span>
            <div class="footnote-def-content">${content}</div>
            <a
              class="footnote-back"
              href="#fnref-${label}"
              title="${t.markdown.footnoteBack}"
              aria-label="${t.markdown.footnoteBack}"
              >↩</a
            >
          </aside>
        `;
      }
      case 'math': {
        const latex = block.text || '';
        return html`
          <div class="math-wrap" data-line="${lineAttr}">
            <div class="math-block">${renderMath(latex, true)}</div>
            ${omitMathCopy ? '' : html`<div class="math-actions-inline">${this.renderMathCopyBtn(block, key)}</div>`}
          </div>
        `;
      }
      case 'table': {
        const alignClass = (align: MarkdownCell['align']) =>
          align === 'center' ? 'cell-center' : align === 'right' ? 'cell-right' : '';
        return html`
          <div class="table-wrap" data-line="${lineAttr}">
            <table class="prose-table">
              <thead>
                <tr>
                  ${(block.header || []).map(
                    (cell) =>
                      html`<th class="${alignClass(cell.align)}">
                        ${renderInlineMarkdown(cell.text, 0, this.inlineOpts(null, cell.inline))}
                      </th>`
                  )}
                </tr>
              </thead>
              <tbody>
                ${(block.rows || []).map(
                  (row) => html`
                    <tr>
                      ${row.map(
                        (cell) =>
                          html`<td class="${alignClass(cell.align)}">
                            ${renderInlineMarkdown(cell.text, 0, this.inlineOpts(null, cell.inline))}
                          </td>`
                      )}
                    </tr>
                  `
                )}
              </tbody>
            </table>
          </div>
        `;
      }
      case 'mermaid': {
        return html`
          <div class="mermaid-block-wrap" data-line="${lineAttr}">
            <app-mermaid .spec="${block.text || ''}" .preParsed="${block.mermaid ?? null}"></app-mermaid>
          </div>
        `;
      }
      case 'code': {
        const lang = (block.lang || '').trim().toLowerCase();
        if (lang === 'plot' || lang === 'graph') {
          return html`
            <div class="plot-block-wrap" data-line="${lineAttr}">
              <app-plot .spec="${block.text || ''}"></app-plot>
            </div>
          `;
        }
        if (lang === 'mermaid' || lang === 'mmd') {
          return html`
            <div class="mermaid-block-wrap" data-line="${lineAttr}">
              <app-mermaid .spec="${block.text || ''}"></app-mermaid>
            </div>
          `;
        }
        if (lang === 'smiles' || lang === 'smi') {
          return html`
            <div class="smiles-block-wrap" data-line="${lineAttr}">
              <app-smiles bare .spec="${block.text || ''}"></app-smiles>
            </div>
          `;
        }
        if (lang === 'molfile' || lang === 'mol' || lang === 'sdf') {
          return html`
            <div class="smiles-block-wrap" data-line="${lineAttr}">
              <app-smiles bare .spec="${block.text || ''}" format="molfile"></app-smiles>
            </div>
          `;
        }
        if (lang === 'svg') {
          const svgSrc = svgBlockImageSrc(block.text || '');
          if (svgSrc) {
            return html`
              <div class="svg-block-wrap" data-line="${lineAttr}">
                <img class="svg-block-img" src="${svgSrc}" alt="SVG" loading="lazy" decoding="async" />
              </div>
            `;
          }
        }
        const copyKey = key;
        const isCopied = this.copiedBlockKey === copyKey;
        return html`
          <div class="code-block-wrap" data-line="${lineAttr}">
            <div class="code-block-head">
              <span>${block.lang || t.markdown.codeSnippetLabel}</span>
              <app-button
                size="xs"
                variant="ghost"
                @click="${() => this.copySnippet(copyKey, block.text || '')}"
              >
                <span slot="start">${iconCopy(13)}</span>
                <span>${isCopied ? t.markdown.copiedCode : t.markdown.copyCode}</span>
              </app-button>
            </div>
            <pre class="code-block-pre">${block.text}</pre>
          </div>
        `;
      }
      case 'p': {
        if (!block.text) {
          return html`<p class="empty-line" aria-hidden="true" data-line="${lineAttr}"></p>`;
        }
        // the statement kind (definition, theorem, …) styles the surrounding
        // callout group, not the paragraph itself
        const meta = classifyParagraph(block.text, this.compiledBlocks);
        const hasAnswer = Boolean(meta.exerciseNum && this.knownRefs?.has(`ans:${meta.exerciseNum}`));
        const opts = this.inlineOpts(meta.ownRefKey, block.inline);
        return html`
          <p data-line="${lineAttr}">
            ${renderInlineMarkdown(block.text, 0, opts)}
            ${hasAnswer
              ? html`
                  <button
                    type="button"
                    class="exercise-ans-btn"
                    data-ref="ans:${meta.exerciseNum}"
                    title="${t.markdown.showAnswer}"
                  >
                    ${iconBookOpen(12)}
                    <span>${t.markdown.showAnswer}</span>
                  </button>
                `
              : ''}
          </p>
        `;
      }
      default:
        return html`<p data-line="${lineAttr}">${renderInlineMarkdown(block.text || '', 0, this.inlineOpts(null, block.inline))}</p>`;
    }
  }

  /** One parsed block wrapped with annotation indicator + inline edit trigger when applicable. */
  private renderBlock(block: MarkdownBlock, key: string, insideCallout = false): TemplateResult {
    const isEmpty = block.type === 'p' && !block.text;
    const line = block.startLine;
    if (isEmpty || block.type === 'hr' || !line) {
      return this.renderInnerBlock(block, key);
    }

    const endLine = block.endLine ?? line;
    const editKind = !insideCallout && this.editable ? editableBlockKindForType(block.type) : null;
    const blockAnns = this.resolvedBlockAnns.get(line) ?? [];
    if (!this.annotatable && blockAnns.length === 0 && !editKind) {
      return this.renderInnerBlock(block, key);
    }

    const isMath = block.type === 'math';
    const isCode = block.type === 'code' || block.type === 'mermaid';
    const isSmiles =
      block.type === 'code' && /^(smiles|smi|molfile|mol|sdf)$/i.test((block.lang || '').trim());
    const isPlot =
      block.type === 'mermaid' ||
      (block.type === 'code' && /^(plot|graph|mermaid|mmd)$/i.test((block.lang || '').trim()));
    const isHeading = block.type.length === 2 && block.type.startsWith('h');
    const isList = block.type === 'ul' || block.type === 'ol' || block.type === 'checklist';
    const inner = this.renderInnerBlock(block, key, isMath);
    const t = getTranslation(this.currentLang).markdown;
    const expanded = blockAnns.filter((a) => this.expandedAnnIds.includes(a.id));
    const hasParagraphAnn = blockAnns.some((a) => a.targetType === 'paragraph');
    const anyOpen = expanded.length > 0;
    const snippet = stripBlockMarkdownForSnippet(block);

    const hasImportant = blockAnns.some((a) => normalizeAnnotationCategory(a.category) === 'important');
    const hasQuestion = blockAnns.some((a) => normalizeAnnotationCategory(a.category) === 'question');
    const indicatorCat: AnnotationCategory = hasImportant ? 'important' : hasQuestion ? 'question' : 'note';

    return html`
      <div
        class="prose-block ${this.annotatable ? 'is-annotatable' : ''} ${editKind ? 'is-inline-editable' : ''} ${isMath ? 'is-math-block' : ''} ${isCode ? 'is-code-block' : ''} ${isPlot ? 'is-plot-block' : ''} ${isSmiles ? 'is-smiles-block' : ''} ${isHeading ? 'is-heading-block' : ''} ${isList ? 'is-list-block' : ''} ${blockAnns.length > 0 ? 'has-anns' : ''} ${hasParagraphAnn ? 'has-paragraph-ann' : ''} ${anyOpen ? 'has-open-ann' : ''}"
        data-ann-block="${line}"
        @dblclick="${editKind
          ? (e: MouseEvent) => this.handleBlockDblClick(e, editKind, line, endLine)
          : nothing}"
      >
        <div class="prose-block-body">${inner}</div>
        <div class="ann-block-actions">
          ${isMath ? this.renderMathCopyBtn(block, key) : ''}
          ${editKind
            ? html`
                <button
                  type="button"
                  class="inline-edit-btn"
                  title="${t.inlineEditBlockTitle}"
                  aria-label="${t.inlineEditBlock}"
                  @click="${(e: Event) => {
                    e.stopPropagation();
                    this.startInlineEdit(editKind, line, endLine);
                  }}"
                >
                  ${iconEdit(12)}
                </button>
              `
            : ''}
          ${this.annotatable
            ? html`
                <button
                  type="button"
                  class="ann-add-block-btn"
                  title="${t.addParagraphNote}"
                  aria-label="${t.addParagraphNote}"
                  @click="${() =>
                    this.requestAnnotation({
                      targetType: 'paragraph',
                      blockLine: line,
                      blockSnippet: snippet,
                    })}"
                >
                  ${iconPlus(12)}
                  ${blockAnns.length === 0 ? iconMessageSquare(12) : ''}
                </button>
              `
            : ''}
          ${blockAnns.length > 0
            ? html`
                <button
                  type="button"
                  class="ann-indicator-btn is-cat-${indicatorCat} ${anyOpen ? 'is-open' : ''}"
                  title="${anyOpen ? t.collapseNote : t.expandNote}"
                  aria-label="${t.notesCountLabel.replace('{n}', String(blockAnns.length))}"
                  aria-expanded="${anyOpen ? 'true' : 'false'}"
                  @click="${() => this.toggleBlockAnnotations(blockAnns)}"
                >
                  ${this.categoryIcon(indicatorCat, 13)}
                  <span class="ann-indicator-count">${blockAnns.length}</span>
                </button>
              `
            : ''}
        </div>
        ${expanded.length > 0
          ? html`
              <div class="ann-drawer">
                ${expanded.map((ann) => this.renderAnnotationCard(ann, t))}
              </div>
            `
          : ''}
      </div>
    `;
  }

  private categoryIcon(cat: AnnotationCategory, size = 12): TemplateResult {
    if (cat === 'important') return iconStar(size);
    if (cat === 'question') return iconHelpCircle(size);
    return iconMessageSquare(size);
  }

  private categoryLabel(cat: AnnotationCategory, t: ReturnType<typeof getTranslation>['markdown']): string {
    if (cat === 'important') return t.categoryImportant;
    if (cat === 'question') return t.categoryQuestion;
    return t.categoryNote;
  }

  private renderAnnotationCard(ann: TextAnnotation, t: ReturnType<typeof getTranslation>['markdown']): TemplateResult {
    const cat = normalizeAnnotationCategory(ann.category);
    const phrasePreview =
      ann.targetType === 'phrase' && ann.phrase
        ? ann.phrase.length > 72
          ? `«${ann.phrase.slice(0, 72)}…»`
          : `«${ann.phrase}»`
        : t.noteTargetParagraph;

    return html`
      <article class="ann-card is-cat-${cat}" data-ann-id="${ann.id}">
        <header class="ann-card-head">
          <div class="ann-card-meta">
            <span class="ann-card-cat is-cat-${cat}">
              ${this.categoryIcon(cat, 11)}
              <span>${this.categoryLabel(cat, t)}</span>
            </span>
            <span class="ann-card-target ${ann.targetType === 'phrase' ? 'is-phrase' : ''}" title="${ann.phrase ?? ''}">
              <span>${phrasePreview}</span>
            </span>
          </div>
          <div class="ann-card-tools">
            ${this.annotatable
              ? html`
                  <button
                    type="button"
                    class="ann-card-tool"
                    title="${t.editNote}"
                    aria-label="${t.editNote}"
                    @click="${() => this.requestEditAnnotation(ann)}"
                  >
                    ${iconEdit(12)}
                  </button>
                  <button
                    type="button"
                    class="ann-card-tool is-danger"
                    title="${t.deleteNote}"
                    aria-label="${t.deleteNote}"
                    @click="${() => this.requestDeleteAnnotation(ann.id)}"
                  >
                    ${iconTrash(12)}
                  </button>
                `
              : ''}
            <button
              type="button"
              class="ann-card-tool"
              title="${t.collapseNote}"
              aria-label="${t.collapseNote}"
              @click="${() => this.toggleAnnotationExpanded(ann.id)}"
            >
              ${iconChevronUp(13)}
            </button>
          </div>
        </header>
        <div class="ann-card-body">
          <app-markdown .content="${ann.markdown}" .knownRefs="${this.knownRefs}"></app-markdown>
        </div>
      </article>
    `;
  }

  /** Overload helper to let `quote` pass `skipRefKey` into nested `p` blocks cleanly. */
  private renderBlockWithSkip(block: MarkdownBlock, key: string, skipRefKey: string | null): TemplateResult {
    if (block.type === 'p' && skipRefKey) {
      const lineAttr = block.startLine ?? '';
      if (!block.text) return html`<p class="empty-line" aria-hidden="true" data-line="${lineAttr}"></p>`;
      return html`<p data-line="${lineAttr}">${renderInlineMarkdown(block.text, 0, this.inlineOpts(skipRefKey, block.inline))}</p>`;
    }
    return this.renderInnerBlock(block, key);
  }

  // a statement callout (definition, theorem, example, exercise) spans every
  // block up to the first blank line: the bullet list right under the statement
  // paragraph belongs to it, the prose paragraph after the blank line does not.
  // Maps the index of the opening statement block to the run end and callout kind.
  private syncFromStore() {
    this.currentLang = store.customization.language;
    const cfg = store.getMarkdownBlocksConfig();
    const nextSig = JSON.stringify(cfg);
    if (nextSig !== this.blocksConfigSig) {
      this.blocksConfigSig = nextSig;
      this.compiledBlocks = compileMarkdownBlocks(cfg);
      this.blocksRevision += 1;
    }
  }

  private calloutGroups(
    blocks: MarkdownBlock[]
  ): Map<number, { end: number; kind: string; typeId: string }> {
    const groups = new Map<number, { end: number; kind: string; typeId: string }>();
    for (let i = 0; i < blocks.length; i++) {
      const meta =
        blocks[i].type === 'p' ? classifyParagraph(blocks[i].text || '', this.compiledBlocks) : null;
      if (!meta?.calloutClass || !meta.calloutTypeId) continue;
      let end = i;
      for (let j = i + 1; j < blocks.length; j++) {
        const b = blocks[j];
        if (b.blankBefore) break;
        if (b.type.startsWith('h') || b.type === 'hr' || b.type === 'quote') break;
        if (b.type === 'p') {
          const next = classifyParagraph(b.text || '', this.compiledBlocks);
          if (next.calloutClass || next.spoilerKind) break;
        }
        end = j;
      }
      groups.set(i, { end, kind: meta.calloutClass, typeId: meta.calloutTypeId });
    }
    return groups;
  }

  // the blocks of one statement callout inside a single styled box
  private renderCalloutGroup(
    blocks: MarkdownBlock[],
    start: number,
    end: number,
    kind: string,
    typeId: string,
    startLine: number,
    endLine: number,
  ): TemplateResult {
    const styleCss = this.compiledBlocks.calloutStyleByType(typeId);
    const t = getTranslation(this.currentLang).markdown;
    const canEdit = this.editable && startLine > 0 && endLine >= startLine;
    return html`
      <div
        class="prose-callout ${kind} ${canEdit ? 'is-inline-editable' : ''}"
        data-block-type="${typeId}"
        data-callout-range="${startLine}-${endLine}"
        style="${styleCss || nothing}"
        @dblclick="${canEdit
          ? (e: MouseEvent) => this.handleBlockDblClick(e, 'callout', startLine, endLine)
          : nothing}"
      >
        ${canEdit
          ? html`
              <button
                type="button"
                class="inline-edit-btn inline-edit-callout-btn"
                title="${t.inlineEditBlockTitle}"
                aria-label="${t.inlineEditBlock}"
                @click="${(e: Event) => {
                  e.stopPropagation();
                  this.startInlineEdit('callout', startLine, endLine);
                }}"
              >
                ${iconEdit(12)}
              </button>
            `
          : ''}
        ${blocks.slice(start, end + 1).map((b, k) => this.renderBlock(b, `co-${start + k}`, true))}
      </div>
    `;
  }

  private buildRenderUnits(blocks: MarkdownBlock[]) {
    this.spoilerRanges = [];
    const units: RenderUnit[] = [];
    const calloutGroups = this.calloutGroups(blocks);

    let i = 0;
    while (i < blocks.length) {
      const block = blocks[i];
      const callout = calloutGroups.get(i);
      if (callout) {
        const startLine = blocks[i].startLine ?? 0;
        const lastBlock = blocks[callout.end];
        const endLine = lastBlock.endLine ?? lastBlock.startLine ?? startLine;
        units.push({
          kind: 'callout',
          blocks,
          start: i,
          end: callout.end,
          calloutKind: callout.kind,
          calloutTypeId: callout.typeId,
          startLine,
          endLine,
        });
        i = callout.end + 1;
        continue;
      }

      if (this.studyMode && block.type === 'p') {
        const meta = classifyParagraph(block.text || '', this.compiledBlocks);
        if (meta.spoilerKind) {
          const spoilerKey = `sp-${block.startLine ?? i}-${meta.spoilerKind}`;
          const group: MarkdownBlock[] = [block];
          let j = i + 1;
          if (!blockEndsWithQED(block)) {
            while (j < blocks.length) {
              const candidate = blocks[j];
              if (isSpoilerStopBlock(candidate, this.compiledBlocks)) break;
              group.push(candidate);
              j += 1;
              if (blockEndsWithQED(candidate)) break;
            }
          }
          const startLine = block.startLine ?? 0;
          const endLine = group[group.length - 1].startLine ?? startLine;
          this.spoilerRanges.push({ key: spoilerKey, startLine, endLine });
          units.push({
            kind: 'spoiler',
            group,
            spoilerKey,
            spoilerKind: meta.spoilerKind,
            startLine,
            endLine,
          });
          i = j;
          continue;
        }
      }

      const line = block.startLine ?? 0;
      const endLine = block.endLine ?? line;
      units.push({
        kind: 'block',
        block,
        key: `md-${i}`,
        startLine: line,
        endLine,
      });
      i += 1;
    }

    this.renderUnits = units;
    this.totalChunks = Math.ceil(units.length / CHUNK_SIZE);
  }

  private renderUnit(unit: RenderUnit, t: ReturnType<typeof getTranslation>): TemplateResult {
    if (unit.kind === 'callout') {
      if (
        this.editingBlock?.kind === 'callout' &&
        this.editingBlock.startLine === unit.startLine &&
        this.editingBlock.endLine === unit.endLine
      ) {
        return this.renderInlineBlockEditor(this.editingBlock);
      }
      return this.renderCalloutGroup(
        unit.blocks,
        unit.start,
        unit.end,
        unit.calloutKind,
        unit.calloutTypeId,
        unit.startLine,
        unit.endLine,
      );
    }
    if (unit.kind === 'spoiler') {
      const isRevealed = this.revealedSpoilers.includes(unit.spoilerKey);
      const label =
        unit.spoilerKind === 'proof'
          ? isRevealed
            ? t.markdown.hideProof
            : t.markdown.showProof
          : isRevealed
            ? t.markdown.hideSolution
            : t.markdown.showSolution;
      return html`
        <div class="study-spoiler ${isRevealed ? 'is-open' : ''}" data-line="${unit.startLine}">
          <button
            type="button"
            class="study-spoiler-btn"
            @click="${() => this.toggleSpoiler(unit.spoilerKey)}"
          >
            ${isRevealed ? iconEyeOff(14) : iconEye(14)}
            <span>${label}</span>
          </button>
          <div class="study-spoiler-body" ?hidden="${!isRevealed}">
            ${unit.group.map((gb, gIdx) => this.renderBlock(gb, `${unit.spoilerKey}-${gIdx}`))}
          </div>
        </div>
      `;
    }
    const editKind = editableBlockKindForType(unit.block.type);
    if (
      editKind &&
      this.editingBlock &&
      this.editingBlock.kind === editKind &&
      this.editingBlock.startLine === unit.startLine &&
      this.editingBlock.endLine === unit.endLine
    ) {
      return this.renderInlineBlockEditor(this.editingBlock);
    }
    return this.renderBlock(unit.block, unit.key);
  }

  private unitHasKey(unit: RenderUnit, copiedKey: string | null): boolean {
    if (!copiedKey) return false;
    if (unit.kind === 'block') {
      return copiedKey === unit.key || copiedKey === `math-${unit.key}`;
    }
    if (unit.kind === 'callout') {
      for (let k = unit.start; k <= unit.end; k++) {
        const key = `co-${k}`;
        if (copiedKey === key || copiedKey === `math-${key}`) return true;
      }
      return false;
    }
    return copiedKey.startsWith(unit.spoilerKey) || copiedKey.startsWith(`math-${unit.spoilerKey}`);
  }

  private chunkSignature(startIdx: number, endIdx: number): string {
    let minLine = Number.MAX_SAFE_INTEGER;
    let maxLine = -1;
    let copied = '';
    const spoilers: string[] = [];

    for (let idx = startIdx; idx < endIdx; idx++) {
      const u = this.renderUnits[idx];
      if (u.startLine > 0 && u.startLine < minLine) minLine = u.startLine;
      if (u.endLine > maxLine) maxLine = u.endLine;
      if (this.copiedBlockKey && !copied && this.unitHasKey(u, this.copiedBlockKey)) {
        copied = this.copiedBlockKey;
      }
      if (u.kind === 'spoiler' && this.revealedSpoilers.includes(u.spoilerKey)) {
        spoilers.push(u.spoilerKey);
      }
    }

    const expanded: string[] = [];
    if (this.expandedAnnIds.length > 0 && maxLine >= minLine) {
      for (const id of this.expandedAnnIds) {
        const line = this.resolvedAnnLineById.get(id);
        if (line !== undefined && line >= minLine && line <= maxLine) {
          expanded.push(id);
        }
      }
    }

    let editSig = '';
    if (
      this.editingBlock &&
      maxLine >= minLine &&
      this.editingBlock.startLine >= minLine &&
      this.editingBlock.endLine <= maxLine
    ) {
      editSig = `${this.editingBlock.kind}:${this.editingBlock.startLine}-${this.editingBlock.endLine}:${this.editingError}:${this.pendingSwitchBlock ? 1 : 0}`;
    }

    if (!copied && spoilers.length === 0 && expanded.length === 0 && !editSig) return '';
    return `${copied}|${spoilers.join(',')}|${expanded.join(',')}|${editSig}`;
  }

  private renderChunk(chunkIdx: number, t: ReturnType<typeof getTranslation>): TemplateResult {
    const startIdx = chunkIdx * CHUNK_SIZE;
    const endIdx = Math.min(this.renderUnits.length, startIdx + CHUNK_SIZE);
    const sig = this.chunkSignature(startIdx, endIdx);
    let cached = this.chunkCache.get(chunkIdx);
    if (!cached || cached.sig !== sig) {
      const tpl = html`${this.renderUnits.slice(startIdx, endIdx).map((u) => this.renderUnit(u, t))}`;
      let hasOpenAnn = false;
      if (this.expandedAnnIds.length > 0) {
        for (let idx = startIdx; idx < endIdx; idx++) {
          const u = this.renderUnits[idx];
          for (const id of this.expandedAnnIds) {
            const line = this.resolvedAnnLineById.get(id);
            if (line !== undefined && line >= u.startLine && line <= u.endLine) {
              hasOpenAnn = true;
              break;
            }
          }
          if (hasOpenAnn) break;
        }
      }
      if (this.chunkCache.size >= CHUNK_CACHE_MAX) {
        const oldest = this.chunkCache.keys().next().value;
        if (oldest !== undefined) this.chunkCache.delete(oldest);
      }
      cached = { sig, tpl, hasOpenAnn };
      this.chunkCache.set(chunkIdx, cached);
    }
    return html`<div class="prose-chunk ${cached.hasOpenAnn ? 'has-open-ann' : ''}" data-chunk="${chunkIdx}">${cached.tpl}</div>`;
  }

  private buildResolvedAnnotationIndex(blocks: MarkdownBlock[]) {
    this.resolvedBlockAnns = new Map();
    this.resolvedAnnLineById = new Map();
    this.hasPhraseAnnotations = false;
    if (!this.annotations || this.annotations.length === 0) return;

    const blockInfos = blocks
      .filter((b) => Boolean(b.startLine) && b.type !== 'hr' && !(b.type === 'p' && !b.text))
      .map((b) => ({ line: b.startLine!, text: stripBlockMarkdownForSnippet(b) }));

    for (const ann of this.annotations) {
      if (ann.targetType === 'phrase' && ann.phrase) {
        this.hasPhraseAnnotations = true;
      }
      const resolved = resolveAnnotationLine(blockInfos, ann) ?? ann.blockLine;
      this.resolvedAnnLineById.set(ann.id, resolved);
      const list = this.resolvedBlockAnns.get(resolved) ?? [];
      list.push(ann);
      this.resolvedBlockAnns.set(resolved, list);
    }
  }

  render() {
    if (this.renderUnits.length === 0) {
      return html`<slot @slotchange="${(e: Event) => this.handleSlotChange(e)}"></slot>`;
    }

    const scale = Number.isFinite(this.scale) ? Math.min(3, Math.max(0.5, this.scale)) : 1;
    const t = getTranslation(this.currentLang);
    const startChunk = this.isVirtualized ? Math.max(0, this.windowStart) : 0;
    const endChunk = this.isVirtualized
      ? Math.min(this.totalChunks, Math.max(startChunk, this.windowEnd))
      : Math.min(this.totalChunks, this.renderedChunks);
    const indices: number[] = [];
    for (let c = startChunk; c < endChunk; c++) {
      indices.push(c);
    }
    const remainingUnits = this.isVirtualized
      ? 0
      : Math.max(0, this.renderUnits.length - endChunk * CHUNK_SIZE);

    return html`
      <slot @slotchange="${(e: Event) => this.handleSlotChange(e)}"></slot>
      <div
        class="prose"
        style="--md-scale: ${scale}"
        @pointerdown="${(e: PointerEvent) => this.handleProsePointerType(e)}"
        @pointermove="${(e: PointerEvent) => this.handleProsePointerType(e)}"
        @mouseover="${(e: MouseEvent) => this.handleProseMouseOver(e)}"
        @mouseout="${(e: MouseEvent) => this.handleProseMouseOut(e)}"
        @focusin="${(e: FocusEvent) => this.handleProseFocusIn(e)}"
        @focusout="${(e: FocusEvent) => this.handleProseFocusOut(e)}"
        @click="${(e: MouseEvent) => this.handleProseClick(e)}"
        @mouseup="${() => this.scheduleSelectionCheck()}"
        @keyup="${(e: KeyboardEvent) => this.handleProseKeyUp(e)}"
        @contextmenu="${(e: MouseEvent) => this.handleProseContextMenu(e)}"
      >
        ${this.isVirtualized
          ? html`<div class="prose-virtual-spacer prose-spacer-top" aria-hidden="true" hidden></div>`
          : nothing}
        ${repeat(indices, (c) => c, (c) => this.renderChunk(c, t))}
        ${this.isVirtualized
          ? html`<div class="prose-virtual-spacer prose-spacer-bottom" aria-hidden="true" hidden></div>`
          : remainingUnits > 0
            ? html`<div class="prose-deferred-tail" aria-hidden="true" style="height: ${remainingUnits * 64}px"></div>`
            : nothing}
      </div>
      ${this.selectionBar
        ? html`
            <div
              class="ann-selection-bar ${this.selectionBar.below ? 'is-below' : ''}"
              style="left: ${this.selectionBar.x}px; top: ${this.selectionBar.y}px;"
            >
              <button
                type="button"
                class="ann-selection-btn"
                @mousedown="${(e: MouseEvent) => e.preventDefault()}"
                @click="${() => {
                  const anchor = this.selectionBar?.anchor;
                  if (anchor) this.requestAnnotation(anchor);
                }}"
              >
                ${iconMessageSquare(13)}
                <span>${t.markdown.addPhraseNote}</span>
              </button>
              <button
                type="button"
                class="ann-selection-btn is-ai"
                @mousedown="${(e: MouseEvent) => e.preventDefault()}"
                @click="${() => {
                  const anchor = this.selectionBar?.anchor;
                  if (!anchor) return;
                  const rawText = this.selectionBar?.rawText || '';
                  this.selectionBar = null;
                  this.clearActiveSelection();
                  this.dispatchEvent(
                    new CustomEvent('ai-ask-selection', {
                      detail: {
                        text: rawText || anchor.phrase || anchor.blockSnippet || '',
                        blockLine: anchor.blockLine,
                      },
                      bubbles: true,
                      composed: true,
                    }),
                  );
                }}"
              >
                ${iconSparkles(13)}
                <span>${t.ai.askAboutSelection}</span>
              </button>
            </div>
          `
        : ''}
      ${this.contextMenu
        ? html`
            <div
              class="prose-context-menu"
              style="left: ${this.contextMenu.x}px; top: ${this.contextMenu.y}px;"
              @contextmenu="${(e: MouseEvent) => e.preventDefault()}"
            >
              <app-menu
                .items="${this.buildContextMenuItems(this.contextMenu, t.markdown)}"
                @select="${(e: CustomEvent<MenuSelectDetail>) => void this.handleContextMenuSelect(e.detail.id)}"
              ></app-menu>
            </div>
          `
        : ''}
    `;
  }
}
