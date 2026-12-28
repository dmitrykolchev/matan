import { LitElement, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';
import {
  applySmilesThemeToSvg,
  buildSmilesThemePalette,
  loadOpenChemLib,
  parseChemistryBlock,
  toOpenChemLibSvgOptions,
  type ChemistryFormat,
  type OpenChemLibModule,
} from '../../../domain/smiles';
import { getTranslation } from '../../../i18n';
import { store } from '../../../state/store';
import type { SupportedLang } from '../../../types';
import { iconCheck, iconCopy, iconRotateCcw } from '../../common/icons';
import '../../common/app-modal/app-modal';
import '../../common/app-button/app-button';
import '../../common/app-smiles/app-smiles';
import {
  CHEMISTRY_CATEGORIES,
  CHEMISTRY_TEMPLATES,
  formatChemistryFence,
  type ChemistryCategoryId,
  type ChemistryTemplateItem,
} from './chemistry-catalog';
import styles from './viewer-chemistry-builder.css';

export interface ChemistryInsertDetail {
  spec: string;
  format: ChemistryFormat;
  fencedMarkdown: string;
}

@customElement('viewer-chemistry-builder')
export class ViewerChemistryBuilder extends LitElement {
  static styles = styles;

  @property() lang: SupportedLang = store.customization.language;
  @property({ type: Boolean }) open = false;
  @property() initialSpec = '';
  @property() initialFormat: ChemistryFormat = 'smiles';

  @state() private spec = '';
  @state() private format: ChemistryFormat = 'smiles';
  @state() private insertMode: 'replace' | 'append' = 'replace';
  @state() private category: ChemistryCategoryId = 'all';
  @state() private search = '';
  @state() private copied = false;
  @state() private themeKey = '';
  @state() private thumbSvgs = new Map<string, string>();

  private oclMod: OpenChemLibModule | null = null;
  private copyTimer: number | null = null;
  private unsubscribe?: () => void;

  private computeThemeKey(): string {
    const c = store.getEffectiveBaseColors();
    return `${store.customization.theme}:${store.isDarkFamily() ? 'd' : 'l'}:${c.bgCanvas}:${c.textPrimary}:${c.textSecondary}:${c.textMuted}`;
  }

  connectedCallback() {
    super.connectedCallback();
    this.themeKey = this.computeThemeKey();
    this.unsubscribe = store.subscribe(() => {
      const nextTheme = this.computeThemeKey();
      if (nextTheme !== this.themeKey) {
        this.themeKey = nextTheme;
        if (this.open && this.oclMod) {
          this.buildTemplateThumbs(this.oclMod);
        }
      }
    });
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.unsubscribe?.();
    if (this.copyTimer !== null) {
      window.clearTimeout(this.copyTimer);
      this.copyTimer = null;
    }
  }

  protected willUpdate(changed: Map<PropertyKey, unknown>) {
    if (changed.has('open') && this.open) {
      this.spec = this.initialSpec;
      this.format = this.initialFormat;
      this.copied = false;
      void this.ensureThumbnails();
    }
  }

  private async ensureThumbnails() {
    try {
      const mod = this.oclMod ?? (await loadOpenChemLib());
      this.oclMod = mod;
      if (this.isConnected) {
        this.buildTemplateThumbs(mod);
      }
    } catch {
      // ignore thumbnail load failure — preview card shows retry
    }
  }

  private buildTemplateThumbs(mod: OpenChemLibModule) {
    const base = store.getEffectiveBaseColors();
    const isDark = store.isDarkFamily();
    const palette = buildSmilesThemePalette(base, isDark, true);
    const svgOpts = toOpenChemLibSvgOptions({
      ...store.getChemistryDrawOptions(),
      showAtomNumber: false,
      showBondNumber: false,
      showSymmetryAny: false,
      showSymmetrySimple: false,
      showSymmetryStereoHeterotopicity: false,
      suppressChiralText: true,
      suppressESR: true,
      showFormula: false,
      textScale: 1.15,
    });

    const next = new Map<string, string>();
    for (const tpl of CHEMISTRY_TEMPLATES) {
      try {
        const entries = parseChemistryBlock(tpl.spec, tpl.format);
        if (entries.length === 0) continue;
        const first = entries[0];
        const mol =
          tpl.format === 'molfile'
            ? mod.Molecule.fromMolfile(first.smiles)
            : mod.Molecule.fromSmiles(first.smiles);
        const raw = mol.toSVG(140, 74, `cb-t-${tpl.id}`, svgOpts);
        next.set(tpl.id, applySmilesThemeToSvg(raw, palette).svg);
      } catch {
        // leave empty placeholder
      }
    }
    this.thumbSvgs = next;
  }

  private applyTemplate(tpl: ChemistryTemplateItem) {
    if (this.insertMode === 'append' && this.spec.trim()) {
      if (this.format === tpl.format) {
        this.spec =
          tpl.format === 'molfile'
            ? `${this.spec.trim()}\n$$$$\n${tpl.spec.trim()}`
            : `${this.spec.trim()}\n\n${tpl.spec.trim()}`;
        return;
      }
    }
    this.format = tpl.format;
    this.spec = tpl.spec;
  }

  private getFilteredTemplates(): ChemistryTemplateItem[] {
    const q = this.search.trim().toLowerCase();
    return CHEMISTRY_TEMPLATES.filter((tpl) => {
      if (this.category !== 'all' && tpl.category !== this.category) return false;
      if (!q) return true;
      return (
        tpl.nameRu.toLowerCase().includes(q) ||
        tpl.nameEn.toLowerCase().includes(q) ||
        tpl.formula.toLowerCase().includes(q) ||
        tpl.spec.toLowerCase().includes(q) ||
        tpl.keywords.some((kw) => kw.toLowerCase().includes(q))
      );
    });
  }

  private async copyFence() {
    if (!this.spec.trim()) return;
    try {
      await navigator.clipboard?.writeText(formatChemistryFence(this.spec, this.format).trim());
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

  private emitInsert() {
    if (!this.spec.trim()) return;
    const fencedMarkdown = formatChemistryFence(this.spec, this.format);
    this.dispatchEvent(
      new CustomEvent<ChemistryInsertDetail>('chemistry-insert', {
        detail: { spec: this.spec.trim(), format: this.format, fencedMarkdown },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private emitClose() {
    this.dispatchEvent(new CustomEvent('chemistry-close', { bubbles: true, composed: true }));
  }

  render() {
    const t = getTranslation(this.lang).chemistryBuilder;
    const isRu = this.lang === 'ru';
    const filtered = this.getFilteredTemplates();
    const canInsert = Boolean(this.spec.trim());

    return html`
      <app-modal
        .open="${this.open}"
        .caption="${t.title}"
        size="xl"
        @close="${() => this.emitClose()}"
      >
        <div class="cb-shell">
          <div class="cb-top">
            <div class="cb-bar">
              <div class="cb-bar-left">
                <span class="cb-label">${t.formatLabel}</span>
                <div class="cb-mode-toggle" role="group" aria-label="${t.formatLabel}">
                  <button
                    type="button"
                    class="cb-mode-btn ${this.format === 'smiles' ? 'is-active' : ''}"
                    @click="${() => (this.format = 'smiles')}"
                  >
                    SMILES
                  </button>
                  <button
                    type="button"
                    class="cb-mode-btn ${this.format === 'molfile' ? 'is-active' : ''}"
                    @click="${() => (this.format = 'molfile')}"
                  >
                    Molfile
                  </button>
                </div>

                <div class="cb-mode-toggle" role="group" aria-label="${t.templateModeLabel}">
                  <button
                    type="button"
                    class="cb-mode-btn ${this.insertMode === 'replace' ? 'is-active' : ''}"
                    @click="${() => (this.insertMode = 'replace')}"
                  >
                    ${t.modeReplace}
                  </button>
                  <button
                    type="button"
                    class="cb-mode-btn ${this.insertMode === 'append' ? 'is-active' : ''}"
                    @click="${() => (this.insertMode = 'append')}"
                  >
                    ${t.modeAppend}
                  </button>
                </div>
              </div>

              <div class="cb-actions-inline">
                <button type="button" class="cb-action-btn" @click="${() => (this.spec = '')}">
                  ${iconRotateCcw(13)}
                  <span>${t.clearBtn}</span>
                </button>
              </div>
            </div>

            <div class="cb-preview-wrap">
              <div class="cb-preview">
                ${canInsert
                  ? html`<app-smiles bare .spec="${this.spec}" .format="${this.format}"></app-smiles>`
                  : html`<div class="cb-preview-empty">${t.previewEmpty}</div>`}
              </div>
            </div>

            <textarea
              class="cb-textarea"
              spellcheck="false"
              placeholder="${this.format === 'molfile' ? t.molfilePlaceholder : t.smilesPlaceholder}"
              .value="${this.spec}"
              @input="${(e: Event) => (this.spec = (e.target as HTMLTextAreaElement).value)}"
            ></textarea>
          </div>

          <div class="cb-bottom">
            <div class="cb-filters">
              <div class="cb-cat-tabs" role="tablist">
                ${CHEMISTRY_CATEGORIES.map(
                  (cat) => html`
                    <button
                      type="button"
                      role="tab"
                      aria-selected="${this.category === cat.id ? 'true' : 'false'}"
                      class="cb-cat-btn ${this.category === cat.id ? 'is-active' : ''}"
                      @click="${() => (this.category = cat.id)}"
                    >
                      ${isRu ? cat.labelRu : cat.labelEn}
                    </button>
                  `,
                )}
              </div>
              <input
                type="search"
                class="cb-search"
                placeholder="${t.searchPlaceholder}"
                .value="${this.search}"
                @input="${(e: Event) => (this.search = (e.target as HTMLInputElement).value)}"
              />
            </div>

            <div class="cb-gallery-scroll">
              ${filtered.length === 0
                ? html`<div class="cb-empty-msg">${t.noMatches}</div>`
                : html`
                    <div class="cb-grid">
                      ${filtered.map((tpl) => {
                        const svg = this.thumbSvgs.get(tpl.id);
                        const name = isRu ? tpl.nameRu : tpl.nameEn;
                        return html`
                          <button
                            type="button"
                            class="cb-tpl-card"
                            title="${name} (${tpl.formula})"
                            @click="${() => this.applyTemplate(tpl)}"
                          >
                            <div class="cb-tpl-svg">
                              ${svg
                                ? unsafeHTML(svg)
                                : html`<span class="cb-tpl-placeholder">${tpl.formula}</span>`}
                            </div>
                            <div class="cb-tpl-meta">
                              <span class="cb-tpl-name">${name}</span>
                              <span class="cb-tpl-formula">${tpl.formula}</span>
                            </div>
                          </button>
                        `;
                      })}
                    </div>
                  `}
            </div>
          </div>
        </div>

        <div slot="footer" class="cb-footer">
          <app-button size="sm" variant="outline" ?disabled="${!canInsert}" @click="${() => void this.copyFence()}">
            <span slot="start">${this.copied ? iconCheck(13) : iconCopy(13)}</span>
            <span>${this.copied ? t.copiedBtn : t.copyBtn}</span>
          </app-button>
          <div class="cb-footer-right">
            <app-button size="sm" variant="secondary" @click="${() => this.emitClose()}">
              ${t.cancelBtn}
            </app-button>
            <app-button size="sm" variant="primary" ?disabled="${!canInsert}" @click="${() => this.emitInsert()}">
              ${t.insertBtn}
            </app-button>
          </div>
        </div>
      </app-modal>
    `;
  }
}
