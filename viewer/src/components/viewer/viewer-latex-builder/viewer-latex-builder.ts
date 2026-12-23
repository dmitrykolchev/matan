import { LitElement, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';
import { createRef, ref, type Ref } from 'lit/directives/ref.js';
import { renderToString } from 'katex';
import { getTranslation } from '../../../i18n';
import type { SupportedLang } from '../../../types';
import { iconCopy, iconPenTool, iconPlus, iconRotateCcw, iconRotateCw, iconSigma, iconStar, iconTrash } from '../../common/icons';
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
import {
  MATRIX_ENVIRONMENTS,
  fillDiagonalMatrix,
  fillIdentityMatrix,
  fillIndexedMatrix,
  fillZeroMatrix,
  generateMatrixLatex,
  resizeMatrixCells,
  type MatrixEnvId,
} from './latex-matrix-helper';
import {
  addFormulaToHistory,
  buildKatexMacros,
  exportMacrosAsPreamble,
  isFormulaFavorited,
  loadLatexBuilderStore,
  normalizeMacroName,
  saveLatexBuilderStore,
  toggleFormulaFavorite,
  type LatexBuilderStoreState,
  type LatexUserMacro,
  type SavedFormula,
} from './latex-storage';
import styles from './viewer-latex-builder.css';

export interface LatexInsertDetail {
  latex: string;
  displayMode: boolean;
}

type BuilderTabId = LatexPaletteTabId | 'matrix' | 'macros' | 'saved';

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

const TAB_ORDER: BuilderTabId[] = [
  'templates',
  'structures',
  'calculus',
  'matrices',
  'matrix',
  'greek',
  'relations',
  'arrows',
  'macros',
  'saved',
];

@customElement('viewer-latex-builder')
export class ViewerLatexBuilder extends LitElement {
  @property() lang: SupportedLang = 'ru';
  @property({ type: Boolean }) open = false;
  @property() initialLatex = '';
  @property({ type: Boolean }) initialDisplayMode = true;

  @state() private latex = '';
  @state() private displayMode = true;
  @state() private activeTab: BuilderTabId = 'templates';
  @state() private search = '';
  @state() private templateInsertMode: 'replace' | 'cursor' = 'replace';
  @state() private copied = false;
  @state() private undoStack: string[] = [];
  @state() private redoStack: string[] = [];
  @state() private visibleError = '';

  // Persistence: favorites, history, user macros
  @state() private storeState: LatexBuilderStoreState = loadLatexBuilderStore();
  @state() private savedFilter: 'favorites' | 'history' = 'favorites';

  // Interactive matrix builder state
  @state() private matrixEnv: MatrixEnvId = 'pmatrix';
  @state() private matrixRows = 2;
  @state() private matrixCols = 2;
  @state() private matrixCells: string[][] = fillIndexedMatrix(2, 2);

  // Macro editor draft state
  @state() private macroName = '';
  @state() private macroExpansion = '';
  @state() private macroDesc = '';
  @state() private macroStatus = '';
  @state() private macroStatusIsError = false;

  private lastValidHtml = '';
  private hasLiveError = false;
  private textareaRef: Ref<HTMLTextAreaElement> = createRef();
  private copyTimer: number | null = null;
  private errorTimer: number | null = null;

  static styles = [katexStyles, styles];

  protected willUpdate(changed: Map<PropertyKey, unknown>) {
    if (changed.has('open') && this.open) {
      this.storeState = loadLatexBuilderStore();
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
      this.macroStatus = '';
      this.macroStatusIsError = false;
      this.syncPreview();
      return;
    }
    if (changed.has('latex') || changed.has('displayMode') || changed.has('storeState')) {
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
        macros: buildKatexMacros(this.storeState.macros),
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

  private updateStore(next: LatexBuilderStoreState) {
    this.storeState = next;
    saveLatexBuilderStore(next);
  }

  private handleToggleFavorite() {
    const trimmed = this.latex.trim();
    if (!trimmed) return;
    const { state } = toggleFormulaFavorite(this.storeState, trimmed, this.displayMode);
    this.updateStore(state);
  }

  private handleRemoveSaved(kind: 'favorites' | 'history', id: string) {
    const next: LatexBuilderStoreState =
      kind === 'favorites'
        ? { ...this.storeState, favorites: this.storeState.favorites.filter((f) => f.id !== id) }
        : { ...this.storeState, history: this.storeState.history.filter((f) => f.id !== id) };
    this.updateStore(next);
  }

  private handleUseSaved(item: SavedFormula, mode: 'replace' | 'cursor') {
    this.displayMode = item.displayMode;
    if (mode === 'replace' || !this.latex.trim()) {
      this.setLatexValue(item.latex, item.latex.length, item.latex.length);
    } else {
      this.handleInsertSnippet(item.latex);
    }
  }

  private handleMatrixEnvChange(env: MatrixEnvId) {
    this.matrixEnv = env;
    if (env === 'cases') {
      this.matrixCols = 2;
    }
    this.matrixCells = resizeMatrixCells(this.matrixCells, this.matrixRows, this.matrixCols, env);
  }

  private handleMatrixSizeChange(rows: number, cols: number) {
    const safeRows = Math.max(1, Math.min(8, rows));
    const safeCols = this.matrixEnv === 'cases' ? 2 : Math.max(1, Math.min(8, cols));
    this.matrixRows = safeRows;
    this.matrixCols = safeCols;
    this.matrixCells = resizeMatrixCells(this.matrixCells, safeRows, safeCols, this.matrixEnv);
  }

  private handleMatrixCellInput(r: number, c: number, value: string) {
    const next = this.matrixCells.map((row, rIdx) =>
      rIdx === r ? row.map((cell, cIdx) => (cIdx === c ? value : cell)) : row,
    );
    this.matrixCells = next;
  }

  private handleApplyMatrix(mode: 'replace' | 'cursor') {
    const generated = generateMatrixLatex(this.matrixEnv, this.matrixRows, this.matrixCols, this.matrixCells);
    if (mode === 'replace' || !this.latex.trim()) {
      this.setLatexValue(generated, generated.length, generated.length);
    } else {
      this.handleInsertSnippet(generated);
    }
  }

  private handleAddMacro(e: Event) {
    e.preventDefault();
    const isEn = this.lang === 'en';
    const name = normalizeMacroName(this.macroName);
    const expansion = this.macroExpansion.trim();
    if (!name || !expansion) {
      this.macroStatus = isEn ? 'Enter macro name (Latin letters) and expansion' : 'Укажите имя (латинские буквы) и раскрытие макроса';
      this.macroStatusIsError = true;
      return;
    }
    const existingIdx = this.storeState.macros.findIndex((m) => normalizeMacroName(m.name) === name);
    const nextMacro: LatexUserMacro = {
      id: existingIdx >= 0 ? this.storeState.macros[existingIdx].id : `mac-${Date.now().toString(36)}`,
      name,
      expansion,
      description: this.macroDesc.trim() || undefined,
    };
    const nextMacros =
      existingIdx >= 0
        ? this.storeState.macros.map((m, i) => (i === existingIdx ? nextMacro : m))
        : [nextMacro, ...this.storeState.macros];
    this.updateStore({ ...this.storeState, macros: nextMacros });
    this.macroName = '';
    this.macroExpansion = '';
    this.macroDesc = '';
    this.macroStatus = isEn ? `Saved \\${name}` : `Сохранено \\${name}`;
    this.macroStatusIsError = false;
  }

  private handleDeleteMacro(id: string) {
    this.updateStore({
      ...this.storeState,
      macros: this.storeState.macros.filter((m) => m.id !== id),
    });
  }

  private async handleCopyMacroPreamble() {
    const preamble = exportMacrosAsPreamble(this.storeState.macros);
    if (!preamble) return;
    try {
      await navigator.clipboard.writeText(preamble);
      this.macroStatus = this.lang === 'en' ? 'Copied \\newcommand preamble' : 'Преамбула \\newcommand скопирована';
      this.macroStatusIsError = false;
    } catch {
      this.macroStatus = this.lang === 'en' ? 'Clipboard unavailable' : 'Буфер обмена недоступен';
      this.macroStatusIsError = true;
    }
  }

  private confirmInsert() {
    const trimmed = this.latex.trim();
    if (!trimmed) return;
    this.updateStore(addFormulaToHistory(this.storeState, trimmed, this.displayMode));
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

  private renderSavedTab() {
    const isEn = this.lang === 'en';
    const items = this.savedFilter === 'favorites' ? this.storeState.favorites : this.storeState.history;
    const macros = buildKatexMacros(this.storeState.macros);

    return html`
      <div class="lb-group-head">
        <div class="lb-mode-toggle" role="group">
          <button
            type="button"
            class="lb-mode-btn ${this.savedFilter === 'favorites' ? 'is-active' : ''}"
            @click="${() => { this.savedFilter = 'favorites'; }}"
          >
            ${isEn ? 'Favorites' : 'Избранное'} (${this.storeState.favorites.length})
          </button>
          <button
            type="button"
            class="lb-mode-btn ${this.savedFilter === 'history' ? 'is-active' : ''}"
            @click="${() => { this.savedFilter = 'history'; }}"
          >
            ${isEn ? 'History' : 'История'} (${this.storeState.history.length})
          </button>
        </div>
        ${this.savedFilter === 'history' && this.storeState.history.length > 0
          ? html`
              <button
                type="button"
                class="lb-mini-btn"
                @click="${() => this.updateStore({ ...this.storeState, history: [] })}"
              >
                ${isEn ? 'Clear history' : 'Очистить историю'}
              </button>
            `
          : nothing}
      </div>

      ${items.length === 0
        ? html`
            <div class="lb-empty">
              ${this.savedFilter === 'favorites'
                ? isEn
                  ? 'Click the star button above the editor to save a formula to favorites.'
                  : 'Нажмите ★ над редактором, чтобы сохранить формулу в избранное.'
                : isEn
                  ? 'Inserted formulas will appear here automatically.'
                  : 'Вставленные формулы будут сохраняться здесь автоматически.'}
            </div>
          `
        : html`
            <div class="lb-tpl-grid">
              ${items.map((item) => {
                const isFav = isFormulaFavorited(this.storeState, item.latex);
                let rendered = '';
                try {
                  rendered = renderToString(item.latex, {
                    displayMode: item.displayMode,
                    throwOnError: false,
                    output: 'html',
                    macros,
                  });
                } catch {
                  rendered = '';
                }
                return html`
                  <div class="lb-saved-card">
                    <button
                      type="button"
                      class="lb-saved-preview"
                      title="${item.latex}"
                      @click="${() => this.handleUseSaved(item, this.templateInsertMode)}"
                    >
                      <span class="lb-tpl-math">${unsafeHTML(rendered)}</span>
                    </button>
                    <div class="lb-saved-meta">
                      <span class="lb-saved-code" title="${item.latex}">${item.latex}</span>
                      <div class="lb-saved-actions">
                        <button
                          type="button"
                          class="lb-mini-btn ${isFav ? 'is-fav' : ''}"
                          title="${isEn ? 'Toggle favorite' : 'Избранное'}"
                          @click="${() => {
                            const { state } = toggleFormulaFavorite(this.storeState, item.latex, item.displayMode);
                            this.updateStore(state);
                          }}"
                        >
                          ${iconStar(12)}
                        </button>
                        <button
                          type="button"
                          class="lb-mini-btn"
                          title="${isEn ? 'Insert at cursor' : 'Вставить в курсор'}"
                          @click="${() => this.handleUseSaved(item, 'cursor')}"
                        >
                          ${iconPlus(12)}
                        </button>
                        <button
                          type="button"
                          class="lb-mini-btn"
                          title="${isEn ? 'Remove' : 'Удалить'}"
                          @click="${() => this.handleRemoveSaved(this.savedFilter, item.id)}"
                        >
                          ${iconTrash(12)}
                        </button>
                      </div>
                    </div>
                  </div>
                `;
              })}
            </div>
          `}
    `;
  }

  private renderMatrixTab() {
    const isEn = this.lang === 'en';
    const isCases = this.matrixEnv === 'cases';
    const previewLatex = generateMatrixLatex(this.matrixEnv, this.matrixRows, this.matrixCols, this.matrixCells);
    const previewHtml = renderKatexCached(previewLatex, true);

    return html`
      <div class="lb-matrix-wrap">
        <div class="lb-matrix-controls">
          <div class="lb-matrix-envs" role="group">
            ${MATRIX_ENVIRONMENTS.map(
              (env) => html`
                <button
                  type="button"
                  class="lb-mode-btn ${this.matrixEnv === env.id ? 'is-active' : ''}"
                  @click="${() => this.handleMatrixEnvChange(env.id)}"
                >
                  ${env.label}
                </button>
              `,
            )}
          </div>
          <div class="lb-matrix-dims">
            <label class="lb-dim-label">
              ${isEn ? 'Rows' : 'Строки'}
              <input
                type="number"
                class="lb-dim-input"
                min="1"
                max="8"
                .value="${String(this.matrixRows)}"
                @change="${(e: Event) =>
                  this.handleMatrixSizeChange(Number((e.target as HTMLInputElement).value) || 2, this.matrixCols)}"
              />
            </label>
            ${!isCases
              ? html`
                  <label class="lb-dim-label">
                    ${isEn ? 'Cols' : 'Столбцы'}
                    <input
                      type="number"
                      class="lb-dim-input"
                      min="1"
                      max="8"
                      .value="${String(this.matrixCols)}"
                      @change="${(e: Event) =>
                        this.handleMatrixSizeChange(this.matrixRows, Number((e.target as HTMLInputElement).value) || 2)}"
                    />
                  </label>
                `
              : nothing}
            ${!isCases
              ? html`
                  <div class="lb-matrix-fills">
                    <button type="button" class="lb-mini-btn" @click="${() => { this.matrixCells = fillIndexedMatrix(this.matrixRows, this.matrixCols); }}">aᵢⱼ</button>
                    <button type="button" class="lb-mini-btn" @click="${() => { this.matrixCells = fillIdentityMatrix(this.matrixRows, this.matrixCols); }}">E</button>
                    <button type="button" class="lb-mini-btn" @click="${() => { this.matrixCells = fillZeroMatrix(this.matrixRows, this.matrixCols); }}">0</button>
                    <button type="button" class="lb-mini-btn" @click="${() => { this.matrixCells = fillDiagonalMatrix(this.matrixRows, this.matrixCols); }}">diag</button>
                  </div>
                `
              : nothing}
          </div>
        </div>

        <div class="lb-matrix-layout">
          <div
            class="lb-matrix-grid"
            style="grid-template-columns: repeat(${isCases ? 2 : this.matrixCols}, minmax(64px, 1fr));"
          >
            ${this.matrixCells.map((row, r) =>
              row.map(
                (cell, c) => html`
                  <input
                    type="text"
                    class="lb-matrix-cell"
                    aria-label="${isCases ? `Row ${r + 1} Col ${c + 1}` : `a_${r + 1}${c + 1}`}"
                    .value="${cell}"
                    placeholder="${isCases ? (c === 0 ? 'expr' : 'cond') : `a_{${r + 1}${c + 1}}`}"
                    @input="${(e: Event) =>
                      this.handleMatrixCellInput(r, c, (e.target as HTMLInputElement).value)}"
                  />
                `,
              ),
            )}
          </div>
          <div class="lb-matrix-side">
            <div class="lb-matrix-preview">${unsafeHTML(previewHtml)}</div>
            <div class="lb-matrix-actions">
              <app-button size="sm" variant="secondary" @click="${() => this.handleApplyMatrix('cursor')}">
                ${isEn ? 'Insert at cursor' : 'Вставить в курсор'}
              </app-button>
              <app-button size="sm" variant="primary" @click="${() => this.handleApplyMatrix('replace')}">
                ${isEn ? 'Replace formula' : 'Заменить формулу'}
              </app-button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  private renderMacrosTab() {
    const isEn = this.lang === 'en';
    const macrosMap = buildKatexMacros(this.storeState.macros);
    return html`
      <div class="lb-group-head">
        <span class="lb-group-title">${isEn ? 'Course macros & presets' : 'Пользовательские макросы курса'}</span>
        <button type="button" class="lb-mini-btn" @click="${() => void this.handleCopyMacroPreamble()}">
          ${iconCopy(12)}
          <span>${isEn ? 'Copy \\newcommand' : 'Копировать \\newcommand'}</span>
        </button>
      </div>

      <form class="lb-macro-form" @submit="${(e: Event) => this.handleAddMacro(e)}">
        <input
          type="text"
          class="lb-macro-input is-name"
          placeholder="${isEn ? '\\name (e.g. RR)' : '\\имя (напр. RR)'}"
          .value="${this.macroName}"
          @input="${(e: Event) => { this.macroName = (e.target as HTMLInputElement).value; }}"
        />
        <input
          type="text"
          class="lb-macro-input is-exp"
          placeholder="${isEn ? 'Expansion (e.g. \\mathbb{R} or \\langle #1, #2 \\rangle)' : 'Раскрытие (напр. \\mathbb{R} или \\langle #1, #2 \\rangle)'}"
          .value="${this.macroExpansion}"
          @input="${(e: Event) => { this.macroExpansion = (e.target as HTMLInputElement).value; }}"
        />
        <input
          type="text"
          class="lb-macro-input is-desc"
          placeholder="${isEn ? 'Note (optional)' : 'Пояснение'}"
          .value="${this.macroDesc}"
          @input="${(e: Event) => { this.macroDesc = (e.target as HTMLInputElement).value; }}"
        />
        <app-button size="sm" variant="primary" type="submit">
          <span slot="start">${iconPlus(13)}</span>
          <span>${isEn ? 'Save' : 'Сохранить'}</span>
        </app-button>
      </form>

      <div
        class="lb-macro-status ${this.macroStatus ? (this.macroStatusIsError ? 'is-error' : 'is-ok') : ''}"
        title="${this.macroStatus}"
      >
        ${this.macroStatus || '\u00A0'}
      </div>

      <div class="lb-macro-list">
        ${this.storeState.macros.map((m) => {
          const argMatches = m.expansion.match(/#([1-9])/g) ?? [];
          const maxArg = argMatches.reduce((mx, tok) => Math.max(mx, Number(tok[1])), 0);
          const snippet = maxArg > 0
            ? `\\${m.name}` + Array.from({ length: maxArg }, () => '{}').join('')
            : `\\${m.name}`;
          const sample = maxArg > 0
            ? `\\${m.name}` + Array.from({ length: maxArg }, (_, i) => `{x_${i + 1}}`).join('')
            : `\\${m.name}`;
          let preview = '';
          try {
            preview = renderToString(sample, {
              displayMode: false,
              throwOnError: false,
              output: 'html',
              macros: macrosMap,
            });
          } catch {
            preview = '';
          }
          return html`
            <div class="lb-macro-row">
              <button
                type="button"
                class="lb-macro-insert"
                title="${m.expansion}"
                @click="${() => this.handleInsertSnippet(snippet)}"
              >
                <span class="lb-macro-preview">${unsafeHTML(preview)}</span>
                <span class="lb-macro-code">\\${m.name}${maxArg > 0 ? `[${maxArg}]` : ''} → ${m.expansion}</span>
                ${m.description ? html`<span class="lb-macro-desc">${m.description}</span>` : nothing}
              </button>
              <button
                type="button"
                class="lb-mini-btn"
                title="${isEn ? 'Edit macro' : 'Править'}"
                @click="${() => {
                  this.macroName = m.name;
                  this.macroExpansion = m.expansion;
                  this.macroDesc = m.description ?? '';
                }}"
              >
                ${iconPenTool(12)}
              </button>
              <button
                type="button"
                class="lb-mini-btn"
                title="${isEn ? 'Delete macro' : 'Удалить'}"
                @click="${() => this.handleDeleteMacro(m.id)}"
              >
                ${iconTrash(12)}
              </button>
            </div>
          `;
        })}
      </div>
    `;
  }

  private renderActiveTabContent() {
    const q = this.search.trim().toLowerCase();
    if (q) return this.renderSearchResults(q);

    if (this.activeTab === 'saved') return this.renderSavedTab();
    if (this.activeTab === 'matrix') return this.renderMatrixTab();
    if (this.activeTab === 'macros') return this.renderMacrosTab();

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
                    class="lb-mini-btn ${isFormulaFavorited(this.storeState, this.latex) ? 'is-fav' : ''}"
                    ?disabled="${!canInsert}"
                    title="${this.lang === 'en' ? 'Favorite formula' : 'В избранное'}"
                    aria-label="${this.lang === 'en' ? 'Favorite formula' : 'В избранное'}"
                    @click="${() => this.handleToggleFavorite()}"
                  >
                    ${iconStar(13)}
                  </button>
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
                (tabId) => {
                  const isEn = this.lang === 'en';
                  const tabLabel =
                    tabId === 'matrix'
                      ? (isEn ? 'Matrix N×M' : 'Матрица N×M')
                      : tabId === 'macros'
                        ? (isEn ? 'Macros' : 'Макросы')
                        : tabId === 'saved'
                          ? (isEn ? 'Saved' : 'Избранное')
                          : t.tabs[tabId];
                  return html`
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
                      ${tabLabel}
                    </button>
                  `;
                },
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
