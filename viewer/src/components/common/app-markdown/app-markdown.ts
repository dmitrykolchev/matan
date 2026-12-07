import { LitElement, html, TemplateResult } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { store } from '../../../state/store';
import { getTranslation } from '../../../i18n';
import { headingSlug } from '../../../domain/toc';
import { iconCopy } from '../icons';
import {
  parseMarkdownBlocks,
  renderInlineMarkdown,
  renderMath,
  isSafeImageSrc,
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

/**
 * Canonical markdown renderer web component: headings, paragraphs, quotes,
 * bullet / numbered lists, checklists (display-only checkboxes, interactive
 * when `editable` is set — then a `checklist-toggle` event carries
 * `{ line, checked }`), GFM pipe tables, LaTeX math (KaTeX: inline `$...$` and
 * `\( ... \)`, display `$$...$$`, `\[ ... \]`, plus a line opening with
 * `\( … \)` treated as a display formula) and fenced code blocks with a copy
 * action, Markdown images — inline `![alt](src)` and a standalone image line as a
 * centered figure with the alt text as caption (sources: http(s), app routes and
 * embedded data:image URIs). The
 * markdown source is passed as the `content` property or declared directly as
 * light-DOM children; the component owns its prose styling. KaTeX layout rules
 * ship in the component stylesheet; the KaTeX @font-face declarations live in
 * the document stylesheet (index.css) — a font face inside a shadow root is not
 * used by that shadow tree, which is why integrals and large delimiters need
 * the document scope to render at their proper sizes.
 * A blockquote keeps its inner structure: the `>` prefix is stripped from every
 * consecutive quote line (the empty quote line `>` separates the inner paragraphs),
 * so a whole run of quote lines is one quote, a `$$` formula inside a quote stays a
 * display block, an empty quote line renders as a blank line (`p.empty-line`), and
 * markup nested inside `**bold**` / `*italic*` / `~~strike~~`
 * (`**Непрерывность $f$ в точке $c$**`) is rendered as math.
 */
@customElement('app-markdown')
export class AppMarkdown extends LitElement {
  @property({ type: String, attribute: false }) content = '';

  /** Checklist checkboxes are interactive and emit `checklist-toggle` when true. */
  @property({ type: Boolean }) editable = false;

  /**
   * Text zoom for the prose: a CSS zoom applied to the prose box, so every text
   * size, KaTeX glyph and inner spacing scales together (1 = canonical rendering,
   * pixel-identical). Auto width resolves against the container, so scaled text
   * re-wraps inside the same visual width instead of overflowing.
   */
  @property({ type: Number }) scale = 1;

  @state() private currentLang = store.customization.language;
  @state() private copiedBlockKey: string | null = null;
  // markdown declared as light-DOM children, captured from the slot
  @state() private slottedText = '';

  private unsubscribe?: () => void;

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
    return this.renderListLevel(nodes, block.type === 'ol', block.type === 'checklist');
  }

  private renderListLevel(nodes: ListListNode[], ordered: boolean, checklist: boolean): TemplateResult {
    const rows = nodes.map((node) => this.renderListRow(node, checklist));
    if (checklist) return html`<ul class="prose-checklist">${rows}</ul>`;
    return ordered ? html`<ol>${rows}</ol>` : html`<ul>${rows}</ul>`;
  }

  private renderListRow(node: ListListNode, checklist: boolean): TemplateResult {
    const it = node.item;
    // a nested list keeps its own marker type (bullets under numbers render as ul)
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
            <span>${renderInlineMarkdown(it.text)}</span>
          </app-checkbox>
          ${nested}
        </li>
      `;
    }
    return html`<li>${renderInlineMarkdown(it.text)}${nested}</li>`;
  }

  /** One parsed block rendered to prose markup; `key` namespaces the code-block copy state. */
  private renderBlock(block: MarkdownBlock, key: string): TemplateResult {
    const t = getTranslation(this.currentLang);
    switch (block.type) {
      case 'h1': {
        const slug = headingSlug(block.text || '');
        return html`<h1 id="${slug}" data-slug="${slug}">${renderInlineMarkdown(block.text || '')}</h1>`;
      }
      case 'h2': {
        const slug = headingSlug(block.text || '');
        return html`<h2 id="${slug}" data-slug="${slug}">${renderInlineMarkdown(block.text || '')}</h2>`;
      }
      case 'h3': {
        const slug = headingSlug(block.text || '');
        return html`<h3 id="${slug}" data-slug="${slug}">${renderInlineMarkdown(block.text || '')}</h3>`;
      }
      case 'h4': {
        const slug = headingSlug(block.text || '');
        return html`<h4 id="${slug}" data-slug="${slug}">${renderInlineMarkdown(block.text || '')}</h4>`;
      }
      case 'h5': {
        const slug = headingSlug(block.text || '');
        return html`<h5 id="${slug}" data-slug="${slug}">${renderInlineMarkdown(block.text || '')}</h5>`;
      }
      case 'h6': {
        const slug = headingSlug(block.text || '');
        return html`<h6 id="${slug}" data-slug="${slug}">${renderInlineMarkdown(block.text || '')}</h6>`;
      }
      case 'hr':
        return html`<hr class="prose-hr" />`;
      case 'quote': {
        // nested blocks (the `>` prefix stripped): paragraphs, `$$` display math,
        // lists, tables, code, images and nested quotes keep their own structure
        const inner = block.blocks?.length
          ? block.blocks.map((child, cIdx) => this.renderBlock(child, `${key}-${cIdx}`))
          : renderInlineMarkdown(block.text || '');
        return html`<div class="prose-quote">${inner}</div>`;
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
          // unsafe source keeps the alt text, no broken image icon
          return html`<div class="prose-quote">${block.alt || ''}</div>`;
        }
        return html`
          <figure class="image-figure">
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
          <div class="math-wrap">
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
          <div class="table-wrap">
            <table class="prose-table">
              <thead>
                <tr>
                  ${(block.header || []).map(
                    (cell) => html`<th class="${alignClass(cell.align)}">${renderInlineMarkdown(cell.text)}</th>`
                  )}
                </tr>
              </thead>
              <tbody>
                ${(block.rows || []).map(
                  (row) => html`
                    <tr>
                      ${row.map(
                        (cell) => html`<td class="${alignClass(cell.align)}">${renderInlineMarkdown(cell.text)}</td>`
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
          <div class="code-block-wrap">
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
      case 'p':
        // the empty quote line `>` is an empty paragraph: it renders as a blank
        // line in the output, so the quote shows the same paragraph breaks as its
        // markdown source
        return block.text
          ? html`<p>${renderInlineMarkdown(block.text)}</p>`
          : html`<p class="empty-line" aria-hidden="true"></p>`;
      default:
        return html`<p>${renderInlineMarkdown(block.text || '')}</p>`;
    }
  }

  render() {
    const source = this.content || this.slottedText;
    const blocks = parseMarkdownBlocks(source);

    if (blocks.length === 0) return html`<slot @slotchange="${(e: Event) => this.handleSlotChange(e)}"></slot>`;

    // dynamic value travels through a CSS variable (§6): .prose applies
    // zoom: var(--md-scale), so the scale change re-wraps text in place
    const scale = Number.isFinite(this.scale) ? Math.min(3, Math.max(0.5, this.scale)) : 1;

    return html`
      <slot @slotchange="${(e: Event) => this.handleSlotChange(e)}"></slot>
      <div class="prose" style="--md-scale: ${scale}" @click="${(e: MouseEvent) => this.handleProseClick(e)}">
        ${blocks.map((block, bIdx) => this.renderBlock(block, `md-${bIdx}`))}
      </div>
    `;
  }
}
