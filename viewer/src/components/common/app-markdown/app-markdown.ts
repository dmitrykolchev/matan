import { LitElement, html, TemplateResult } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { store } from '../../../state/store';
import { getTranslation } from '../../../i18n';
import { headingSlug } from '../../../domain/toc';
import { iconBookOpen, iconCopy, iconEye, iconEyeOff } from '../icons';
import {
  parseMarkdownBlocks,
  renderInlineMarkdown,
  renderMath,
  isSafeImageSrc,
  InlineRenderOptions,
  MarkdownBlock,
  MarkdownCell,
  MarkdownListItem,
} from '../markdown';
import '../app-button/app-button';
import '../app-checkbox/app-checkbox';
import styles from './app-markdown.css';
import katexStyles from './katex.css';

/** A list item with its nested children (built from the parser's level values). */
interface ListListNode {
  item: MarkdownListItem;
  children: ListListNode[];
}

type CalloutKind = 'is-definition' | 'is-theorem' | 'is-example' | 'is-exercise' | null;
type SpoilerKind = 'proof' | 'solution' | null;

interface ParagraphMeta {
  calloutClass: CalloutKind;
  ownRefKey: string | null;
  exerciseNum: string | null;
  spoilerKind: SpoilerKind;
}

interface SpoilerRange {
  key: string;
  startLine: number;
  endLine: number;
}

const STATEMENT_KIND_TO_PREFIX: Record<string, string> = {
  'Определение': 'def',
  'Теорема': 'thm',
  'Лемма': 'lem',
  'Следствие': 'cor',
  'Утверждение': 'prop',
  'Пример': 'ex',
  'Задача': 'prob',
};

function classifyParagraph(text: string): ParagraphMeta {
  const trimmed = (text || '').trim();
  if (/^\*Доказательство\.?\*/.test(trimmed)) {
    return { calloutClass: null, ownRefKey: null, exerciseNum: null, spoilerKind: 'proof' };
  }
  if (/^\*Решение\.?\*/.test(trimmed)) {
    return { calloutClass: null, ownRefKey: null, exerciseNum: null, spoilerKind: 'solution' };
  }
  const exr = /^\*\*Упр\.\s+(\d+\.\d+)/.exec(trimmed);
  if (exr) {
    return {
      calloutClass: 'is-exercise',
      ownRefKey: `exr:${exr[1]}`,
      exerciseNum: exr[1],
      spoilerKind: null,
    };
  }
  const def = /^\*\*Определение(?:\s+(\d+\.\d+))?/.exec(trimmed);
  if (def) {
    return {
      calloutClass: 'is-definition',
      ownRefKey: def[1] ? `def:${def[1]}` : null,
      exerciseNum: null,
      spoilerKind: null,
    };
  }
  const thm = /^\*\*(Теорема|Лемма|Следствие|Утверждение|Аксиома)(?:\s+(\d+\.\d+))?/.exec(trimmed);
  if (thm) {
    const prefix = STATEMENT_KIND_TO_PREFIX[thm[1]];
    return {
      calloutClass: 'is-theorem',
      ownRefKey: prefix && thm[2] ? `${prefix}:${thm[2]}` : null,
      exerciseNum: null,
      spoilerKind: null,
    };
  }
  const ex = /^\*\*(Пример|Задача)(?:\s+(\d+\.\d+))?/.exec(trimmed);
  if (ex) {
    const prefix = STATEMENT_KIND_TO_PREFIX[ex[1]];
    return {
      calloutClass: 'is-example',
      ownRefKey: prefix && ex[2] ? `${prefix}:${ex[2]}` : null,
      exerciseNum: null,
      spoilerKind: null,
    };
  }
  return { calloutClass: null, ownRefKey: null, exerciseNum: null, spoilerKind: null };
}

function classifyQuote(block: MarkdownBlock): string {
  const firstText = (block.blocks?.[0]?.text ?? block.text ?? '').trim();
  if (/^\*\*(?:Типичная ошибка|Осторожно)/.test(firstText)) return 'is-warning';
  if (/^\*\*Историческая/.test(firstText)) return 'is-history';
  if (/^\*\*(?:Замечание|Зачем это нужно|Геометрический смысл|Физический смысл|Интуиция)/.test(firstText)) {
    return 'is-remark';
  }
  return '';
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

function isSpoilerStopBlock(block: MarkdownBlock): boolean {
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
    const meta = classifyParagraph(block.text || '');
    if (meta.calloutClass || meta.spoilerKind) return true;
    if (/^\*\*Литература\b/.test((block.text || '').trim())) return true;
  }
  return false;
}

/**
 * Canonical markdown renderer web component: headings, paragraphs, quotes,
 * bullet / numbered lists, checklists, GFM pipe tables, LaTeX math (KaTeX),
 * fenced code blocks, images, textbook callouts, Study Mode collapsible
 * proofs/solutions, clickable cross-references, and line-level scrolling.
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

  @state() private currentLang = store.customization.language;
  @state() private copiedBlockKey: string | null = null;
  @state() private slottedText = '';
  @state() private revealedSpoilers: string[] = [];

  private unsubscribe?: () => void;
  private spoilerRanges: SpoilerRange[] = [];
  private jumpTimer: number | null = null;

  static styles = [styles, katexStyles];

  connectedCallback() {
    super.connectedCallback();
    this.currentLang = store.customization.language;
    this.unsubscribe = store.subscribe(() => {
      this.currentLang = store.customization.language;
    });
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    if (this.unsubscribe) this.unsubscribe();
    if (this.jumpTimer !== null) {
      window.clearTimeout(this.jumpTimer);
      this.jumpTimer = null;
    }
  }

  protected willUpdate(changed: Map<PropertyKey, unknown>) {
    if (changed.has('content') || changed.has('studyMode')) {
      this.revealedSpoilers = [];
    }
  }

  /** Scroll the nearest rendered block at or before `lineNumber` into view and briefly highlight it. */
  public async scrollToLine(lineNumber: number): Promise<boolean> {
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
      if (l <= lineNumber && l >= bestLine) {
        best = el;
        bestLine = l;
      }
    }
    if (!best && els.length > 0) best = els[0];
    if (!best) return false;

    for (const prev of this.shadowRoot?.querySelectorAll('.is-jump-target') ?? []) {
      prev.classList.remove('is-jump-target');
    }
    best.scrollIntoView({ block: 'start', behavior: 'smooth' });
    best.classList.add('is-jump-target');
    if (this.jumpTimer !== null) window.clearTimeout(this.jumpTimer);
    this.jumpTimer = window.setTimeout(() => {
      best?.classList.remove('is-jump-target');
      this.jumpTimer = null;
    }, 1800);
    return true;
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

  private handleProseClick(e: MouseEvent) {
    const target = e.target as Element | null;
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

  private inlineOpts(skipRefKey: string | null = null): InlineRenderOptions | undefined {
    if (!this.knownRefs || this.knownRefs.size === 0) return undefined;
    return { knownRefs: this.knownRefs, skipRefKey };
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
    return ordered
      ? html`<ol data-line="${lineAttr}">${rows}</ol>`
      : html`<ul data-line="${lineAttr}">${rows}</ul>`;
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
    if (checklist) {
      return html`
        <li class="checklist-row ${it.checked ? 'is-checked' : ''}">
          <app-checkbox
            ?checked="${Boolean(it.checked)}"
            ?disabled="${!this.editable}"
            @change="${(e: CustomEvent<{ checked: boolean }>) => {
              if (it.line !== undefined) this.emitChecklistToggle(it.line, e.detail.checked);
            }}"
          >
            <span>${renderInlineMarkdown(it.text, 0, this.inlineOpts())}</span>
          </app-checkbox>
          ${nested}
        </li>
      `;
    }
    return html`<li>${renderInlineMarkdown(it.text, 0, this.inlineOpts())}${nested}</li>`;
  }

  /** One parsed block rendered to prose markup; `key` namespaces the code-block copy state. */
  private renderBlock(block: MarkdownBlock, key: string): TemplateResult {
    const t = getTranslation(this.currentLang);
    const lineAttr = block.startLine ?? '';
    switch (block.type) {
      case 'h1': {
        const slug = headingSlug(block.text || '');
        return html`<h1 id="${slug}" data-slug="${slug}" data-line="${lineAttr}">${renderInlineMarkdown(block.text || '')}</h1>`;
      }
      case 'h2': {
        const slug = headingSlug(block.text || '');
        return html`<h2 id="${slug}" data-slug="${slug}" data-line="${lineAttr}">${renderInlineMarkdown(block.text || '')}</h2>`;
      }
      case 'h3': {
        const slug = headingSlug(block.text || '');
        return html`<h3 id="${slug}" data-slug="${slug}" data-line="${lineAttr}">${renderInlineMarkdown(block.text || '')}</h3>`;
      }
      case 'h4': {
        const slug = headingSlug(block.text || '');
        return html`<h4 id="${slug}" data-slug="${slug}" data-line="${lineAttr}">${renderInlineMarkdown(block.text || '')}</h4>`;
      }
      case 'h5': {
        const slug = headingSlug(block.text || '');
        return html`<h5 id="${slug}" data-slug="${slug}" data-line="${lineAttr}">${renderInlineMarkdown(block.text || '')}</h5>`;
      }
      case 'h6': {
        const slug = headingSlug(block.text || '');
        return html`<h6 id="${slug}" data-slug="${slug}" data-line="${lineAttr}">${renderInlineMarkdown(block.text || '')}</h6>`;
      }
      case 'hr':
        return html`<hr class="prose-hr" data-line="${lineAttr}" />`;
      case 'quote': {
        const quoteMod = classifyQuote(block);
        const remMatch = /^\*\*Замечание\s+(\d+\.\d+)/.exec((block.blocks?.[0]?.text ?? block.text ?? '').trim());
        const skipRefKey = remMatch ? `rem:${remMatch[1]}` : null;
        const inner = block.blocks?.length
          ? block.blocks.map((child, cIdx) => this.renderBlockWithSkip(child, `${key}-${cIdx}`, skipRefKey))
          : renderInlineMarkdown(block.text || '', 0, this.inlineOpts(skipRefKey));
        return html`<div class="prose-quote ${quoteMod}" data-line="${lineAttr}">${inner}</div>`;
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
        return html`
          <figure class="image-figure" data-line="${lineAttr}">
            <img class="prose-img" src="${src}" alt="${block.alt || ''}" loading="lazy" />
            ${block.alt ? html`<figcaption class="image-caption">${block.alt}</figcaption>` : ''}
          </figure>
        `;
      }
      case 'math': {
        const mathKey = `math-${key}`;
        const isCopied = this.copiedBlockKey === mathKey;
        const latex = block.text || '';
        return html`
          <div class="math-wrap" data-line="${lineAttr}">
            <div class="math-block">${renderMath(latex, true)}</div>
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
                        ${renderInlineMarkdown(cell.text, 0, this.inlineOpts())}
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
                            ${renderInlineMarkdown(cell.text, 0, this.inlineOpts())}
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
      case 'code': {
        const copyKey = key;
        const isCopied = this.copiedBlockKey === copyKey;
        return html`
          <div class="code-block-wrap" data-line="${lineAttr}">
            <div class="code-block-head">
              <span>${block.lang || 'snippet'}</span>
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
        const meta = classifyParagraph(block.text);
        const hasAnswer = Boolean(meta.exerciseNum && this.knownRefs?.has(`ans:${meta.exerciseNum}`));
        const opts = this.inlineOpts(meta.ownRefKey);
        return html`
          <p class="${meta.calloutClass ? `prose-callout ${meta.calloutClass}` : ''}" data-line="${lineAttr}">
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
        return html`<p data-line="${lineAttr}">${renderInlineMarkdown(block.text || '', 0, this.inlineOpts())}</p>`;
    }
  }

  /** Overload helper to let `quote` pass `skipRefKey` into nested `p` blocks cleanly. */
  private renderBlockWithSkip(block: MarkdownBlock, key: string, skipRefKey: string | null): TemplateResult {
    if (block.type === 'p' && skipRefKey) {
      const lineAttr = block.startLine ?? '';
      if (!block.text) return html`<p class="empty-line" aria-hidden="true" data-line="${lineAttr}"></p>`;
      return html`<p data-line="${lineAttr}">${renderInlineMarkdown(block.text, 0, this.inlineOpts(skipRefKey))}</p>`;
    }
    return this.renderBlock(block, key);
  }

  private renderBlocksWithStudyMode(blocks: MarkdownBlock[]): TemplateResult[] {
    const t = getTranslation(this.currentLang);
    this.spoilerRanges = [];
    if (!this.studyMode) {
      return blocks.map((block, bIdx) => this.renderBlock(block, `md-${bIdx}`));
    }

    const out: TemplateResult[] = [];
    let i = 0;
    while (i < blocks.length) {
      const block = blocks[i];
      const meta = block.type === 'p' ? classifyParagraph(block.text || '') : null;

      if (meta?.spoilerKind) {
        const spoilerKey = `sp-${block.startLine ?? i}-${meta.spoilerKind}`;
        const group: MarkdownBlock[] = [block];
        let j = i + 1;
        if (!blockEndsWithQED(block)) {
          while (j < blocks.length) {
            const candidate = blocks[j];
            if (isSpoilerStopBlock(candidate)) break;
            group.push(candidate);
            j += 1;
            if (blockEndsWithQED(candidate)) break;
          }
        }
        const startLine = block.startLine ?? 0;
        const endLine = group[group.length - 1].startLine ?? startLine;
        this.spoilerRanges.push({ key: spoilerKey, startLine, endLine });

        const isRevealed = this.revealedSpoilers.includes(spoilerKey);
        const label =
          meta.spoilerKind === 'proof'
            ? isRevealed
              ? t.markdown.hideProof
              : t.markdown.showProof
            : isRevealed
              ? t.markdown.hideSolution
              : t.markdown.showSolution;

        out.push(html`
          <div class="study-spoiler ${isRevealed ? 'is-open' : ''}" data-line="${startLine}">
            <button
              type="button"
              class="study-spoiler-btn"
              @click="${() => this.toggleSpoiler(spoilerKey)}"
            >
              ${isRevealed ? iconEyeOff(14) : iconEye(14)}
              <span>${label}</span>
            </button>
            <div class="study-spoiler-body" ?hidden="${!isRevealed}">
              ${group.map((gb, gIdx) => this.renderBlock(gb, `${spoilerKey}-${gIdx}`))}
            </div>
          </div>
        `);
        i = j;
        continue;
      }

      out.push(this.renderBlock(block, `md-${i}`));
      i += 1;
    }
    return out;
  }

  render() {
    const source = this.content || this.slottedText;
    const blocks = parseMarkdownBlocks(source);

    if (blocks.length === 0) return html`<slot @slotchange="${(e: Event) => this.handleSlotChange(e)}"></slot>`;

    const scale = Number.isFinite(this.scale) ? Math.min(3, Math.max(0.5, this.scale)) : 1;

    return html`
      <slot @slotchange="${(e: Event) => this.handleSlotChange(e)}"></slot>
      <div class="prose" style="--md-scale: ${scale}" @click="${(e: MouseEvent) => this.handleProseClick(e)}">
        ${this.renderBlocksWithStudyMode(blocks)}
      </div>
    `;
  }
}

