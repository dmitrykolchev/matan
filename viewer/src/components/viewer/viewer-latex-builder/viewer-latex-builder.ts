import { LitElement, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';
import { createRef, ref, type Ref } from 'lit/directives/ref.js';
import { renderToString } from 'katex';
import { getTranslation } from '../../../i18n';
import type { SupportedLang } from '../../../types';
import { iconCopy, iconRotateCcw, iconRotateCw, iconSigma, iconTrash } from '../../common/icons';
import '../../common/app-modal/app-modal';
import '../../common/app-button/app-button';
import katexStyles from '../../common/app-markdown/katex.css';
import {
  LATEX_SYMBOL_GROUPS,
  LATEX_TEMPLATE_CATEGORIES,
  LATEX_TEMPLATES,
  findNextBracePlaceholder,
  insertLatexSnippet,
  localizedLabel,
  type LatexPaletteTabId,
  type LatexSymbolItem,
  type LatexTemplateItem,
} from './latex-catalog';
import styles from './viewer-latex-builder.css';

export interface LatexInsertDetail {
  latex: string;
  displayMode: boolean;
}

const MAX_HISTORY = 60;
const symbolHtmlCache = new Map<string, string>();

function renderKatexCached(latex: string, displayMode = false): string {
  const key = `${displayMode ? 'D' : 'I'}:${latex}`;
  const hit = symbolHtmlCache.get(key);
  if (hit !== undefined) return hit;
  const out = renderToString(latex, {
    displayMode,
    throwOnError: false,
    output: 'html',
  });
  symbolHtmlCache.set(key, out);
  return out;
}

const TAB_ORDER: LatexPaletteTabId[] = [
  'templates',
  'structures',
  'calculus',
  'matrices',
  'greek',
  'relations',
  'arrows',
];

@customElement('viewer-latex-builder')
export class ViewerLatexBuilder extends LitElement {
  @property() lang: SupportedLang = 'ru';
  @property({ type: Boolean }) open = false;
  @property() initialLatex = '';
  @property({ type: Boolean }) initialDisplayMode = true;

  @state() private latex = '';
  @state() private displayMode = true;
  @state() private activeTab: LatexPaletteTabId = 'templates';
  @state() private search = '';
  @state() private templateInsertMode: 'replace' | 'cursor' = 'replace';
  @state() private copied = false;
  @state() private undoStack: string[] = [];
  @state() private redoStack: string[] = [];
  @state() private visibleError = '';

  private lastValidHtml = '';
  private hasLiveError = false;
  private textareaRef: Ref<HTMLTextAreaElement> = createRef();
  private copyTimer: number | null = null;
  private errorTimer: number | null = null;

  static styles = [katexStyles, styles];

  protected willUpdate(changed: Map<PropertyKey, unknown>) {
    if (changed.has('open') && this.open) {
      this.latex = this.initialLatex;
      this.displayMode = this.initialDisplayMode;
      this.search = '';
      this.undoStack = [];
      this.redoStack = [];
      this.copied = false;
      this.lastValidHtml = '';
      this.clearErrorTimer();
      this.visibleError = '';
      this.hasLiveError = false;
      this.syncPreview();
      return;
    }
    if (changed.has('latex') || changed.has('displayMode')) {
      this.syncPreview();
    }
  }

  protected updated(changed: Map<PropertyKey, unknown>) {
    if (changed.has('open') && this.open) {
      requestAnimationFrame(() => {
        const el = this.textareaRef.value;
        if (el) {
          el.focus();
          el.setSelectionRange(el.value.length, el.value.length);
        }
      });
    }
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    if (this.copyTimer !== null) {
      window.clearTimeout(this.copyTimer);
      this.copyTimer = null;
    }
    this.clearErrorTimer();
  }

  private clearErrorTimer() {
    if (this.errorTimer !== null) {
      window.clearTimeout(this.errorTimer);
      this.errorTimer = null;
    }
  }

  private syncPreview() {
    const trimmed = this.latex.trim();
    if (!trimmed) {
      this.clearErrorTimer();
      this.lastValidHtml = '';
      this.hasLiveError = false;
      this.visibleError = '';
      return;
    }
    try {
      const rendered = renderToString(trimmed, {
        displayMode: this.displayMode,
        throwOnError: true,
        output: 'html',
      });
      this.clearErrorTimer();
      this.lastValidHtml = rendered;
      this.hasLiveError = false;
      this.visibleError = '';
    } catch (err) {
      const message = err instanceof Error ? err.message.replace(/^KaTeX parse error:\s*/i, '') : String(err);
      this.hasLiveError = true;
      this.clearErrorTimer();
      this.errorTimer = window.setTimeout(() => {
        this.errorTimer = null;
        if (this.hasLiveError) {
          this.visibleError = message;
        }
      }, 260);
    }
  }

  private pushUndo(prev: string) {
    if (this.undoStack[this.undoStack.length - 1] === prev) return;
    const next = [...this.undoStack, prev];
    this.undoStack = next.length > MAX_HISTORY ? next.slice(next.length - MAX_HISTORY) : next;
    this.redoStack = [];
  }

  private setLatexValue(next: string, selStart?: number, selEnd?: number) {
    if (next !== this.latex) {
      this.pushUndo(this.latex);
      this.latex = next;
    }
    requestAnimationFrame(() => {
      const el = this.textareaRef.value;
      if (!el) return;
      el.focus();
      if (typeof selStart === 'number' && typeof selEnd === 'number') {
        el.setSelectionRange(selStart, selEnd);
      }
    });
  }

  private handleInsertSnippet(snippet: string) {
    const el = this.textareaRef.value;
    const start = el ? el.selectionStart : this.latex.length;
    const end = el ? el.selectionEnd : this.latex.length;
    const res = insertLatexSnippet(this.latex, start, end, snippet);
    this.setLatexValue(res.value, res.selectionStart, res.selectionEnd);
  }

  private handlePickTemplate(tpl: LatexTemplateItem) {
    if (!this.latex.trim() || this.templateInsertMode === 'replace') {
      this.setLatexValue(tpl.latex, tpl.latex.length, tpl.latex.length);
    } else {
      this.handleInsertSnippet(tpl.latex);
    }
  }

  private handleUndo() {
    if (this.undoStack.length === 0) return;
    const prev = this.undoStack[this.undoStack.length - 1];
    this.undoStack = this.undoStack.slice(0, -1);
    this.redoStack = [...this.redoStack, this.latex];
    this.latex = prev;
    requestAnimationFrame(() => this.textareaRef.value?.focus());
  }

  private handleRedo() {
    if (this.redoStack.length === 0) return;
    const next = this.redoStack[this.redoStack.length - 1];
    this.redoStack = this.redoStack.slice(0, -1);
    this.undoStack = [...this.undoStack, this.latex];
    this.latex = next;
    requestAnimationFrame(() => this.textareaRef.value?.focus());
  }

  private handleClear() {
    if (!this.latex) return;
    this.setLatexValue('', 0, 0);
  }

  private handleJumpPlaceholder() {
    const el = this.textareaRef.value;
    const from = el ? el.selectionEnd : 0;
    const pos = findNextBracePlaceholder(this.latex, from);
    if (pos !== null && el) {
      el.focus();
      el.setSelectionRange(pos, pos);
    }
  }

  private async handleCopy() {
    const trimmed = this.latex.trim();
    if (!trimmed) return;
    try {
      await navigator.clipboard.writeText(trimmed);
      this.copied = true;
      if (this.copyTimer !== null) window.clearTimeout(this.copyTimer);
      this.copyTimer = window.setTimeout(() => {
        this.copied = false;
        this.copyTimer = null;
      }, 1500);
    } catch {
      // ignore clipboard errors
    }
  }

  private handleKeydown(e: KeyboardEvent) {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      this.confirmInsert();
      return;
    }
    if (e.key === 'Tab' && !e.shiftKey) {
      const el = this.textareaRef.value;
      const from = el ? el.selectionEnd : 0;
      const pos = findNextBracePlaceholder(this.latex, from);
      if (pos !== null && el) {
        e.preventDefault();
        el.setSelectionRange(pos, pos);
      }
    }
  }

  private handleInput(e: Event) {
    const el = e.target as HTMLTextAreaElement;
    this.pushUndo(this.latex);
    this.latex = el.value;
  }

  private confirmInsert() {
    const trimmed = this.latex.trim();
    if (!trimmed) return;
    this.dispatchEvent(
      new CustomEvent<LatexInsertDetail>('latex-insert', {
        detail: { latex: trimmed, displayMode: this.displayMode },
        bubbles: true,
        composed: true,
      }),
    );
    this.close();
  }

  private close() {
    this.dispatchEvent(new CustomEvent('latex-close', { bubbles: true, composed: true }));
  }

  private matchesQuery(q: string, parts: Array<string | undefined>): boolean {
    if (!q) return true;
    return parts.some((p) => p && p.toLowerCase().includes(q));
  }

  private renderSymbolButton(item: LatexSymbolItem) {
    const label = localizedLabel(item, this.lang);
    const title = `${label} — ${item.snippet.replace(/\$sel|\$0/g, '')}`;
    return html`
      <button
        type="button"
        class="lb-sym-btn"
        title="${title}"
        aria-label="${title}"
        @click="${() => this.handleInsertSnippet(item.snippet)}"
      >
        ${unsafeHTML(renderKatexCached(item.preview, false))}
      </button>
    `;
  }

  private renderTemplateCard(tpl: LatexTemplateItem) {
    const label = localizedLabel(tpl, this.lang);
    return html`
      <button
        type="button"
        class="lb-tpl-card"
        title="${tpl.latex}"
        @click="${() => this.handlePickTemplate(tpl)}"
      >
        <span class="lb-tpl-title">${label}</span>
        <span class="lb-tpl-math">${unsafeHTML(renderKatexCached(tpl.preview ?? tpl.latex, true))}</span>
      </button>
    `;
  }

  private renderSearchResults(q: string) {
    const t = getTranslation(this.lang).latexBuilder;
    const matchedTemplates = LATEX_TEMPLATES.filter((tpl) =>
      this.matchesQuery(q, [tpl.ru, tpl.en, tpl.latex, tpl.keywords, tpl.category]),
    );
    const matchedSymbols: LatexSymbolItem[] = [];
    for (const tab of Object.values(LATEX_SYMBOL_GROUPS)) {
      for (const group of tab) {
        for (const item of group.items) {
          if (this.matchesQuery(q, [item.ru, item.en, item.snippet, item.preview, item.keywords])) {
            matchedSymbols.push(item);
          }
        }
      }
    }
    if (matchedTemplates.length === 0 && matchedSymbols.length === 0) {
      return html`<div class="lb-empty">${t.noResults}: «${this.search}»</div>`;
    }
    return html`
      ${matchedSymbols.length > 0
        ? html`
            <div class="lb-group">
              <div class="lb-group-title">${t.tabs.structures} / ${t.tabs.arrows}</div>
              <div class="lb-symbol-grid is-wide">${matchedSymbols.map((s) => this.renderSymbolButton(s))}</div>
            </div>
          `
        : nothing}
      ${matchedTemplates.length > 0
        ? html`
            <div class="lb-group">
              <div class="lb-group-title">${t.tabs.templates}</div>
              <div class="lb-tpl-grid">${matchedTemplates.map((tpl) => this.renderTemplateCard(tpl))}</div>
            </div>
          `
        : nothing}
    `;
  }

  private renderActiveTabContent() {
    const q = this.search.trim().toLowerCase();
    if (q) return this.renderSearchResults(q);

    const t = getTranslation(this.lang).latexBuilder;
    if (this.activeTab === 'templates') {
      return html`
        <div class="lb-group-head">
          <span class="lb-group-title">${t.tabs.templates}</span>
          <div class="lb-mode-toggle" role="group">
            <button
              type="button"
              class="lb-mode-btn ${this.templateInsertMode === 'replace' ? 'is-active' : ''}"
              @click="${() => {
                this.templateInsertMode = 'replace';
              }}"
            >
              ${t.insertModeReplace}
            </button>
            <button
              type="button"
              class="lb-mode-btn ${this.templateInsertMode === 'cursor' ? 'is-active' : ''}"
              @click="${() => {
                this.templateInsertMode = 'cursor';
              }}"
            >
              ${t.insertModeCursor}
            </button>
          </div>
        </div>
        ${LATEX_TEMPLATE_CATEGORIES.map((cat) => {
          const items = LATEX_TEMPLATES.filter((tpl) => tpl.category === cat.id);
          return html`
            <div class="lb-group">
              <div class="lb-group-title">${localizedLabel(cat, this.lang)}</div>
              <div class="lb-tpl-grid">${items.map((tpl) => this.renderTemplateCard(tpl))}</div>
            </div>
          `;
        })}
      `;
    }

    const groups = LATEX_SYMBOL_GROUPS[this.activeTab];
    // calculus and matrices carry wide previews (lim/sum with scripts, matrix
    // environments): their grids get wider columns so nothing clips
    const gridClass =
      this.activeTab === 'calculus' || this.activeTab === 'matrices'
        ? 'lb-symbol-grid is-wide'
        : 'lb-symbol-grid';
    return html`
      ${groups.map(
        (group) => html`
          <div class="lb-group">
            <div class="lb-group-title">${localizedLabel(group, this.lang)}</div>
            <div class="${gridClass}">${group.items.map((item) => this.renderSymbolButton(item))}</div>
          </div>
        `,
      )}
    `;
  }

  render() {
    const t = getTranslation(this.lang).latexBuilder;
    const hasEmptyBrace = this.latex.includes('{}');
    const canInsert = Boolean(this.latex.trim());
    const showError = Boolean(this.visibleError);

    return html`
      <app-modal
        .open="${this.open}"
        caption="${t.title}"
        .headerIcon="${iconSigma(18)}"
        size="xl"
        @close="${() => this.close()}"
      >
        <div class="lb-shell">
          <div class="lb-top">
            <div class="lb-bar">
              <span class="lb-label">${t.previewLabel}</span>
              <div class="lb-mode-toggle" role="group">
                <button
                  type="button"
                  class="lb-mode-btn ${this.displayMode ? 'is-active' : ''}"
                  aria-pressed="${this.displayMode ? 'true' : 'false'}"
                  @click="${() => {
                    this.displayMode = true;
                  }}"
                >
                  ${t.displayMode}
                </button>
                <button
                  type="button"
                  class="lb-mode-btn ${!this.displayMode ? 'is-active' : ''}"
                  aria-pressed="${!this.displayMode ? 'true' : 'false'}"
                  @click="${() => {
                    this.displayMode = false;
                  }}"
                >
                  ${t.inlineMode}
                </button>
              </div>
            </div>

            <div class="lb-preview-wrap">
              <div class="lb-preview ${showError ? 'is-stale' : ''}">
                ${this.lastValidHtml
                  ? html`<div class="lb-preview-content">${unsafeHTML(this.lastValidHtml)}</div>`
                  : html`<span class="lb-preview-empty">${t.emptyPreview}</span>`}
              </div>

              <!-- status overlays the bottom of the preview: the space it used
                   to occupy as a separate row goes to the editor -->
              <div
                class="lb-status ${showError ? 'is-error' : ''}"
                role="status"
                aria-live="polite"
                title="${showError ? `${t.syntaxError}: ${this.visibleError}` : ''}"
              >
                ${showError
                  ? html`<strong>${t.syntaxError}:</strong><span class="lb-status-text">${this.visibleError}</span>`
                  : nothing}
              </div>
            </div>

            <div class="lb-editor-wrap">
              <div class="lb-bar">
                <label class="lb-label" for="lb-latex-input">${t.editorLabel}</label>
                <div class="lb-editor-actions">
                  <button
                    type="button"
                    class="lb-mini-btn"
                    ?disabled="${!hasEmptyBrace}"
                    title="${t.nextPlaceholder}"
                    @click="${() => this.handleJumpPlaceholder()}"
                  >
                    {…}
                  </button>
                  <button
                    type="button"
                    class="lb-mini-btn"
                    ?disabled="${this.undoStack.length === 0}"
                    title="${t.undo}"
                    aria-label="${t.undo}"
                    @click="${() => this.handleUndo()}"
                  >
                    ${iconRotateCcw(13)}
                  </button>
                  <button
                    type="button"
                    class="lb-mini-btn"
                    ?disabled="${this.redoStack.length === 0}"
                    title="${t.redo}"
                    aria-label="${t.redo}"
                    @click="${() => this.handleRedo()}"
                  >
                    ${iconRotateCw(13)}
                  </button>
                  <button
                    type="button"
                    class="lb-mini-btn lb-copy-btn"
                    ?disabled="${!canInsert}"
                    title="${t.copy}"
                    @click="${() => void this.handleCopy()}"
                  >
                    ${iconCopy(13)}
                    <span>${this.copied ? t.copied : t.copy}</span>
                  </button>
                  <button
                    type="button"
                    class="lb-mini-btn"
                    ?disabled="${!this.latex}"
                    title="${t.clear}"
                    aria-label="${t.clear}"
                    @click="${() => this.handleClear()}"
                  >
                    ${iconTrash(13)}
                  </button>
                </div>
              </div>
              <textarea
                id="lb-latex-input"
                ${ref(this.textareaRef)}
                class="lb-textarea"
                spellcheck="false"
                placeholder="${t.editorPlaceholder}"
                .value="${this.latex}"
                @input="${(e: Event) => this.handleInput(e)}"
                @keydown="${(e: KeyboardEvent) => this.handleKeydown(e)}"
              ></textarea>
            </div>
          </div>

          <div class="lb-tabs-row">
            <div class="lb-tabs" role="tablist">
              ${TAB_ORDER.map(
                (tabId) => html`
                  <button
                    type="button"
                    role="tab"
                    class="lb-tab ${this.activeTab === tabId && !this.search.trim() ? 'is-active' : ''}"
                    aria-selected="${this.activeTab === tabId && !this.search.trim() ? 'true' : 'false'}"
                    @click="${() => {
                      this.search = '';
                      this.activeTab = tabId;
                    }}"
                  >
                    ${t.tabs[tabId]}
                  </button>
                `,
              )}
            </div>
            <input
              type="search"
              class="lb-search"
              placeholder="${t.searchPlaceholder}"
              .value="${this.search}"
              @input="${(e: Event) => {
                this.search = (e.target as HTMLInputElement).value;
              }}"
            />
          </div>

          <div class="lb-body">${this.renderActiveTabContent()}</div>
        </div>

        <div slot="footer" class="lb-footer">
          <span class="lb-hint">${t.shortcutHint}</span>
          <div class="lb-footer-btns">
            <app-button variant="secondary" size="sm" @click="${() => this.close()}">${t.cancelBtn}</app-button>
            <app-button
              variant="primary"
              size="sm"
              ?disabled="${!canInsert}"
              @click="${() => this.confirmInsert()}"
            >
              ${t.insertBtn}
            </app-button>
          </div>
        </div>
      </app-modal>
    `;
  }
}
