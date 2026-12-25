import { LitElement, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import {
  KNOWN_REF_PREFIXES,
  buildBlockStyleCssVars,
  cloneMarkdownBlocksConfig,
  createCustomBlockRule,
  defaultMarkdownBlocksConfig,
  isValidHexColor,
  sanitizeRefPrefix,
  type BlockBorderColorMode,
  type BlockColorSource,
  type MarkdownBlockCategory,
  type MarkdownBlockRule,
  type MarkdownBlockStyle,
  type MarkdownBlocksConfig,
} from '../../../domain/markdown-blocks';
import { getTranslation, type TranslationType } from '../../../i18n';
import type { SupportedLang } from '../../../types';
import {
  iconChevronDown,
  iconChevronUp,
  iconPlus,
  iconRotateCcw,
  iconTrash,
  iconX,
} from '../../common/icons';
import '../../common/app-button/app-button';
import '../../common/app-modal/app-modal';
import '../../common/app-select/app-select';
import type { SelectChangeDetail } from '../../common/app-select/app-select';
import baseStyles from '../../../styles/reset.css';
import styles from './viewer-markdown-blocks-editor.css';

@customElement('viewer-markdown-blocks-editor')
export class ViewerMarkdownBlocksEditor extends LitElement {
  @property({ attribute: false }) config: MarkdownBlocksConfig = defaultMarkdownBlocksConfig();
  @property({ type: String }) lang: SupportedLang = 'ru';

  @state() private category: MarkdownBlockCategory = 'callout';
  @state() private expandedId: string | null = null;
  @state() private newKeyword = '';
  @state() private newRefPrefix = '';
  @state() private hexDrafts: Record<string, string> = {};
  @state() private resetConfirmOpen = false;

  static styles = [baseStyles, styles];

  private getRules(cat: MarkdownBlockCategory = this.category): MarkdownBlockRule[] {
    return cat === 'callout' ? this.config.callouts : this.config.quotes;
  }

  private emitConfig(next: MarkdownBlocksConfig) {
    this.config = next;
    this.dispatchEvent(
      new CustomEvent<{ config: MarkdownBlocksConfig }>('blocks-change', {
        detail: { config: next },
        bubbles: true,
        composed: true,
      })
    );
  }

  private updateList(cat: MarkdownBlockCategory, updater: (list: MarkdownBlockRule[]) => MarkdownBlockRule[]) {
    const next = cloneMarkdownBlocksConfig(this.config);
    if (cat === 'callout') {
      next.callouts = updater(next.callouts);
    } else {
      next.quotes = updater(next.quotes);
    }
    this.emitConfig(next);
  }

  private updateRule(id: string, mutator: (rule: MarkdownBlockRule) => void) {
    this.updateList(this.category, (list) => {
      const target = list.find((r) => r.id === id);
      if (target) mutator(target);
      return list;
    });
  }

  private updateStyle(id: string, patch: Partial<MarkdownBlockStyle>) {
    this.updateRule(id, (rule) => {
      rule.style = { ...rule.style, ...patch };
    });
  }

  private setCategory(cat: MarkdownBlockCategory) {
    if (this.category === cat) return;
    this.category = cat;
    this.expandedId = null;
    this.newKeyword = '';
    this.newRefPrefix = '';
  }

  private toggleExpand(id: string) {
    this.expandedId = this.expandedId === id ? null : id;
    this.newKeyword = '';
    this.newRefPrefix = '';
  }

  private addRule() {
    const existing = this.getRules().map((r) => r.id);
    const created = createCustomBlockRule(this.category, existing);
    this.updateList(this.category, (list) => [...list, created]);
    this.expandedId = created.id;
    this.newKeyword = '';
    this.newRefPrefix = '';
  }

  private deleteRule(id: string) {
    this.updateList(this.category, (list) => list.filter((r) => r.id !== id));
    if (this.expandedId === id) this.expandedId = null;
  }

  private moveRule(index: number, delta: -1 | 1) {
    const targetIdx = index + delta;
    this.updateList(this.category, (list) => {
      if (targetIdx < 0 || targetIdx >= list.length) return list;
      const copy = [...list];
      const [item] = copy.splice(index, 1);
      copy.splice(targetIdx, 0, item);
      return copy;
    });
  }

  private addKeyword(rule: MarkdownBlockRule) {
    const kw = this.newKeyword.trim();
    if (!kw) return;
    const exists = rule.keywords.some((k) => k.keyword.toLowerCase() === kw.toLowerCase());
    if (exists) {
      this.newKeyword = '';
      return;
    }
    const refPrefix = sanitizeRefPrefix(this.newRefPrefix);
    this.updateRule(rule.id, (target) => {
      target.keywords.push(refPrefix ? { keyword: kw, refPrefix } : { keyword: kw });
    });
    this.newKeyword = '';
    this.newRefPrefix = '';
  }

  private removeKeyword(ruleId: string, idx: number) {
    this.updateRule(ruleId, (target) => {
      target.keywords.splice(idx, 1);
    });
  }

  private updateKeywordRefPrefix(ruleId: string, idx: number, value: string) {
    const refPrefix = sanitizeRefPrefix(value);
    this.updateRule(ruleId, (target) => {
      const entry = target.keywords[idx];
      if (!entry) return;
      if (refPrefix) {
        entry.refPrefix = refPrefix;
      } else {
        delete entry.refPrefix;
      }
    });
  }

  private handleHexInput(ruleId: string, raw: string) {
    this.hexDrafts = { ...this.hexDrafts, [ruleId]: raw };
    if (isValidHexColor(raw)) {
      this.updateStyle(ruleId, { colorSource: 'custom', customColor: raw.trim() });
    }
  }

  private handleReset() {
    this.resetConfirmOpen = true;
  }

  private cancelReset() {
    this.resetConfirmOpen = false;
  }

  private confirmReset() {
    this.hexDrafts = {};
    this.expandedId = null;
    this.resetConfirmOpen = false;
    this.dispatchEvent(new CustomEvent('blocks-reset', { bubbles: true, composed: true }));
  }

  private displayLabel(rule: MarkdownBlockRule, t: TranslationType): string {
    const builtin = t.markdownBlocks.builtinNames as Record<string, string>;
    if (rule.id in builtin && (rule.label === 'Упражнение' || rule.label === 'Определение' || rule.label === 'Теорема' || rule.label === 'Пример' || rule.label === 'Предупреждение' || rule.label === 'Историческая справка' || rule.label === 'Замечание')) {
      return builtin[rule.id];
    }
    return rule.label;
  }

  private swatchColor(style: MarkdownBlockStyle): string {
    if (style.colorSource === 'accent') return 'var(--accent-primary, #6366f1)';
    if (style.colorSource === 'muted') return 'var(--text-muted, #94a3b8)';
    return isValidHexColor(style.customColor) ? style.customColor : '#6366f1';
  }

  private renderRefPrefixSelect(value: string, onChange: (val: string) => void, t: TranslationType) {
    const known = KNOWN_REF_PREFIXES as readonly string[];
    const hasCustom = value && !known.includes(value);
    return html`
      <app-select
        size="sm"
        .options="${[
          { value: '', label: t.markdownBlocks.refPrefixNone },
          ...known.map((p) => ({ value: p, label: p })),
          ...(hasCustom ? [{ value, label: value }] : []),
        ]}"
        .value="${value}"
        @change="${(e: CustomEvent<SelectChangeDetail>) => onChange(e.detail.value)}"
      ></app-select>
    `;
  }

  private renderRuleBody(rule: MarkdownBlockRule, t: TranslationType) {
    const mb = t.markdownBlocks;
    const hexDraft = this.hexDrafts[rule.id] ?? rule.style.customColor;
    const hexInvalid = rule.style.colorSource === 'custom' && !isValidHexColor(hexDraft);
    const previewVars = buildBlockStyleCssVars(rule.style, this.category);
    const previewLead =
      rule.keywords[0]?.keyword
        ? `${rule.keywords[0].keyword}${rule.requireNumber ? ' 1.2.' : '.'}`
        : `${this.displayLabel(rule, t)}${rule.requireNumber ? ' 1.2.' : '.'}`;

    return html`
      <div class="mb-card-body">
        <div class="mb-grid-2">
          <label class="mb-field">
            <span class="mb-label">${mb.labelField}</span>
            <input
              class="mb-input"
              type="text"
              maxlength="60"
              .value="${rule.label}"
              @input="${(e: Event) =>
                this.updateRule(rule.id, (target) => {
                  target.label = (e.target as HTMLInputElement).value;
                })}"
            />
          </label>
          <label class="mb-field">
            <span class="mb-label">${mb.defaultRefPrefix}</span>
            ${this.renderRefPrefixSelect(
              rule.defaultRefPrefix ?? '',
              (val) =>
                this.updateRule(rule.id, (target) => {
                  const clean = sanitizeRefPrefix(val);
                  if (clean) target.defaultRefPrefix = clean;
                  else delete target.defaultRefPrefix;
                }),
              t
            )}
          </label>
        </div>

        ${this.category === 'callout'
          ? html`
              <div class="mb-checks-row">
                <label class="mb-check">
                  <input
                    type="checkbox"
                    .checked="${rule.requireNumber}"
                    @change="${(e: Event) =>
                      this.updateRule(rule.id, (target) => {
                        target.requireNumber = (e.target as HTMLInputElement).checked;
                      })}"
                  />
                  <span>${mb.requireNumber}</span>
                </label>
                <label class="mb-check">
                  <input
                    type="checkbox"
                    .checked="${Boolean(rule.isExercise)}"
                    @change="${(e: Event) =>
                      this.updateRule(rule.id, (target) => {
                        if ((e.target as HTMLInputElement).checked) target.isExercise = true;
                        else delete target.isExercise;
                      })}"
                  />
                  <span>${mb.isExercise}</span>
                </label>
              </div>
            `
          : nothing}

        <div class="mb-section">
          <p class="mb-section-title">${mb.keywordsLabel}</p>
          <div class="mb-keywords-wrap">
            ${rule.keywords.map(
              (entry, idx) => html`
                <div class="mb-kw-row">
                  <span class="mb-kw-badge" title="${entry.keyword}">${entry.keyword}</span>
                  ${this.renderRefPrefixSelect(
                    entry.refPrefix ?? '',
                    (val) => this.updateKeywordRefPrefix(rule.id, idx, val),
                    t
                  )}
                  <button
                    type="button"
                    class="mb-icon-btn is-danger"
                    title="${mb.removeKeyword}"
                    aria-label="${mb.removeKeyword}"
                    @click="${() => this.removeKeyword(rule.id, idx)}"
                  >
                    ${iconX(13)}
                  </button>
                </div>
              `
            )}
          </div>
          <div class="mb-kw-add">
            <input
              class="mb-input"
              type="text"
              placeholder="${mb.keywordPlaceholder}"
              .value="${this.newKeyword}"
              @input="${(e: Event) => {
                this.newKeyword = (e.target as HTMLInputElement).value;
              }}"
              @keydown="${(e: KeyboardEvent) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  this.addKeyword(rule);
                }
              }}"
            />
            ${this.renderRefPrefixSelect(
              this.newRefPrefix,
              (val) => {
                this.newRefPrefix = val;
              },
              t
            )}
            <app-button size="xs" variant="outline" @click="${() => this.addKeyword(rule)}">
              ${iconPlus(12)} ${mb.addKeyword}
            </app-button>
          </div>
        </div>

        <div class="mb-section">
          <p class="mb-section-title">${mb.styleTitle}</p>
          <div class="mb-field">
            <span class="mb-label">${mb.colorSource}</span>
            <div class="mb-segmented">
              ${(
                [
                  { id: 'accent', label: mb.colorAccent },
                  { id: 'muted', label: mb.colorMuted },
                  { id: 'custom', label: mb.colorCustom },
                ] as Array<{ id: BlockColorSource; label: string }>
              ).map(
                (opt) => html`
                  <button
                    type="button"
                    class="mb-seg-btn ${rule.style.colorSource === opt.id ? 'is-active' : ''}"
                    @click="${() => this.updateStyle(rule.id, { colorSource: opt.id })}"
                  >
                    ${opt.label}
                  </button>
                `
              )}
            </div>
          </div>

          ${rule.style.colorSource === 'custom'
            ? html`
                <div class="mb-color-row">
                  <input
                    class="mb-color-picker"
                    type="color"
                    .value="${isValidHexColor(rule.style.customColor) ? rule.style.customColor : '#6366f1'}"
                    @input="${(e: Event) => {
                      const val = (e.target as HTMLInputElement).value;
                      this.hexDrafts = { ...this.hexDrafts, [rule.id]: val };
                      this.updateStyle(rule.id, { customColor: val });
                    }}"
                  />
                  <input
                    class="mb-input mb-hex-input ${hexInvalid ? 'is-invalid' : ''}"
                    type="text"
                    aria-label="${mb.customColorHex}"
                    placeholder="#6366f1"
                    .value="${hexDraft}"
                    @input="${(e: Event) => this.handleHexInput(rule.id, (e.target as HTMLInputElement).value)}"
                  />
                  ${hexInvalid ? html`<span class="mb-error-hint">${mb.invalidHex}</span>` : nothing}
                </div>
              `
            : nothing}

          <div class="mb-sliders-grid">
            <label class="mb-slider-field">
              <span class="mb-slider-head">
                <span>${mb.bgOpacity}</span>
                <span class="mb-slider-val">${rule.style.bgOpacity}%</span>
              </span>
              <input
                class="mb-range"
                type="range"
                min="0"
                max="35"
                step="1"
                .value="${String(rule.style.bgOpacity)}"
                @input="${(e: Event) =>
                  this.updateStyle(rule.id, { bgOpacity: Number((e.target as HTMLInputElement).value) })}"
              />
            </label>

            <label class="mb-slider-field">
              <span class="mb-slider-head">
                <span>${mb.leftBorderWidth}</span>
                <span class="mb-slider-val">${rule.style.leftBorderWidth}px</span>
              </span>
              <input
                class="mb-range"
                type="range"
                min="0"
                max="8"
                step="1"
                .value="${String(rule.style.leftBorderWidth)}"
                @input="${(e: Event) =>
                  this.updateStyle(rule.id, { leftBorderWidth: Number((e.target as HTMLInputElement).value) })}"
              />
            </label>

            <label class="mb-slider-field">
              <span class="mb-slider-head">
                <span>${mb.borderWidth}</span>
                <span class="mb-slider-val">${rule.style.borderWidth}px</span>
              </span>
              <input
                class="mb-range"
                type="range"
                min="0"
                max="3"
                step="1"
                .value="${String(rule.style.borderWidth)}"
                @input="${(e: Event) =>
                  this.updateStyle(rule.id, { borderWidth: Number((e.target as HTMLInputElement).value) })}"
              />
            </label>

            <label class="mb-slider-field">
              <span class="mb-slider-head">
                <span>${mb.borderOpacity}</span>
                <span class="mb-slider-val">${rule.style.borderOpacity}%</span>
              </span>
              <input
                class="mb-range"
                type="range"
                min="0"
                max="100"
                step="1"
                .value="${String(rule.style.borderOpacity)}"
                @input="${(e: Event) =>
                  this.updateStyle(rule.id, { borderOpacity: Number((e.target as HTMLInputElement).value) })}"
              />
            </label>

            <label class="mb-slider-field">
              <span class="mb-slider-head">
                <span>${mb.borderRadiusLeft}</span>
                <span class="mb-slider-val">${rule.style.borderRadiusLeft}px</span>
              </span>
              <input
                class="mb-range"
                type="range"
                min="0"
                max="16"
                step="1"
                .value="${String(rule.style.borderRadiusLeft)}"
                @input="${(e: Event) =>
                  this.updateStyle(rule.id, { borderRadiusLeft: Number((e.target as HTMLInputElement).value) })}"
              />
            </label>

            <label class="mb-slider-field">
              <span class="mb-slider-head">
                <span>${mb.borderRadiusRight}</span>
                <span class="mb-slider-val">${rule.style.borderRadiusRight}px</span>
              </span>
              <input
                class="mb-range"
                type="range"
                min="0"
                max="16"
                step="1"
                .value="${String(rule.style.borderRadiusRight)}"
                @input="${(e: Event) =>
                  this.updateStyle(rule.id, { borderRadiusRight: Number((e.target as HTMLInputElement).value) })}"
              />
            </label>
          </div>

          <div class="mb-field">
            <span class="mb-label">${mb.borderColorMode}</span>
            <div class="mb-segmented">
              ${(
                [
                  { id: 'subtle', label: mb.borderSubtle },
                  { id: 'color', label: mb.borderMatchColor },
                ] as Array<{ id: BlockBorderColorMode; label: string }>
              ).map(
                (opt) => html`
                  <button
                    type="button"
                    class="mb-seg-btn ${rule.style.borderColorMode === opt.id ? 'is-active' : ''}"
                    @click="${() => this.updateStyle(rule.id, { borderColorMode: opt.id })}"
                  >
                    ${opt.label}
                  </button>
                `
              )}
            </div>
          </div>

          <div class="mb-field">
            <span class="mb-label">${mb.previewLabel}</span>
            <div
              class="mb-preview-box ${this.category === 'quote' ? 'is-quote' : ''}"
              style="${previewVars}"
            >
              <span class="mb-preview-lead">${previewLead}</span>
              <span>${this.category === 'quote' ? mb.previewQuoteBody : mb.previewCalloutBody}</span>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  render() {
    const t = getTranslation(this.lang);
    const mb = t.markdownBlocks;
    const rules = this.getRules();

    return html`
      <div class="mb-header">
        <p class="mb-desc">${mb.desc}</p>
        <div class="mb-toolbar">
          <div class="mb-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected="${this.category === 'callout'}"
              class="mb-tab ${this.category === 'callout' ? 'is-active' : ''}"
              @click="${() => this.setCategory('callout')}"
            >
              <span>${mb.tabCallouts}</span>
              <span class="mb-tab-count">${this.config.callouts.length}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected="${this.category === 'quote'}"
              class="mb-tab ${this.category === 'quote' ? 'is-active' : ''}"
              @click="${() => this.setCategory('quote')}"
            >
              <span>${mb.tabQuotes}</span>
              <span class="mb-tab-count">${this.config.quotes.length}</span>
            </button>
          </div>
          <div class="mb-toolbar-actions">
            <app-button size="xs" variant="outline" @click="${() => this.addRule()}">
              ${iconPlus(12)} ${mb.addType}
            </app-button>
            <app-button size="xs" variant="ghost" @click="${() => this.handleReset()}">
              ${iconRotateCcw(12)} ${mb.resetBlocks}
            </app-button>
          </div>
        </div>
        <p class="mb-order-hint">${mb.orderHint}</p>
      </div>

      ${rules.length === 0
        ? html`<div class="mb-empty">${mb.emptyList}</div>`
        : html`
            <div class="mb-list">
              ${rules.map((rule, idx) => {
                const expanded = this.expandedId === rule.id;
                const keywordsPreview = rule.keywords.map((k) => k.keyword).join(', ');
                return html`
                  <div class="mb-card ${expanded ? 'is-expanded' : ''} ${!rule.enabled ? 'is-disabled' : ''}">
                    <div class="mb-card-head" @click="${() => this.toggleExpand(rule.id)}">
                      <span class="mb-swatch" style="background: ${this.swatchColor(rule.style)}"></span>
                      <div class="mb-card-title-group">
                        <span class="mb-card-title">${this.displayLabel(rule, t)}</span>
                        <span class="mb-card-meta">
                          ${mb.keywordsCount.replace('{n}', String(rule.keywords.length))}${keywordsPreview
                            ? ` · ${keywordsPreview}`
                            : ''}
                        </span>
                      </div>
                      <div class="mb-card-controls" @click="${(e: Event) => e.stopPropagation()}">
                        <label class="mb-toggle" title="${mb.toggleEnabled}">
                          <input
                            type="checkbox"
                            .checked="${rule.enabled}"
                            aria-label="${mb.toggleEnabled}"
                            @change="${(e: Event) =>
                              this.updateRule(rule.id, (target) => {
                                target.enabled = (e.target as HTMLInputElement).checked;
                              })}"
                          />
                        </label>
                        <button
                          type="button"
                          class="mb-icon-btn"
                          ?disabled="${idx === 0}"
                          title="${mb.moveUp}"
                          aria-label="${mb.moveUp}"
                          @click="${() => this.moveRule(idx, -1)}"
                        >
                          ${iconChevronUp(13)}
                        </button>
                        <button
                          type="button"
                          class="mb-icon-btn"
                          ?disabled="${idx === rules.length - 1}"
                          title="${mb.moveDown}"
                          aria-label="${mb.moveDown}"
                          @click="${() => this.moveRule(idx, 1)}"
                        >
                          ${iconChevronDown(13)}
                        </button>
                        <button
                          type="button"
                          class="mb-icon-btn is-danger"
                          title="${mb.deleteType}"
                          aria-label="${mb.deleteType}"
                          @click="${() => this.deleteRule(rule.id)}"
                        >
                          ${iconTrash(12)}
                        </button>
                      </div>
                      <span class="mb-chevron">${expanded ? iconChevronUp(14) : iconChevronDown(14)}</span>
                    </div>
                    ${expanded ? this.renderRuleBody(rule, t) : nothing}
                  </div>
                `;
              })}
            </div>
          `}
      <app-modal
        class="mb-reset-confirm-modal"
        .open="${this.resetConfirmOpen}"
        .caption="${mb.resetBlocks}"
        size="sm"
        hideclose
        @close="${() => this.cancelReset()}"
      >
        <p class="mb-reset-confirm-text">${mb.resetBlocksConfirm}</p>
        <app-button
          slot="footer"
          size="sm"
          variant="secondary"
          @click="${() => this.cancelReset()}"
        >
          ${t.viewer.cancel}
        </app-button>
        <app-button
          slot="footer"
          size="sm"
          variant="danger"
          @click="${() => this.confirmReset()}"
        >
          ${mb.resetBlocks}
        </app-button>
      </app-modal>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'viewer-markdown-blocks-editor': ViewerMarkdownBlocksEditor;
  }
}
