import { LitElement, html } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import {
  DEFAULT_SMILES_DRAW_OPTIONS,
  type ChemistryFormat,
  type SmilesDrawOptions,
} from '../../../domain/smiles';
import { getTranslation } from '../../../i18n';
import { store } from '../../../state/store';
import type { SupportedLang } from '../../../types';
import '../../common/app-button/app-button';
import '../../common/app-section-card/app-section-card';
import '../../common/app-smiles/app-smiles';
import { DEMO_MOLFILE_LACTIC_ACID } from '../../common/app-smiles/app-smiles.story';
import baseStyles from '../../../styles/reset.css';
import styles from './viewer-chemistry-settings.css';

type PreviewSampleId = 'caffeine' | 'lactic' | 'reaction';

const PREVIEW_SAMPLES: Record<
  PreviewSampleId,
  { format: ChemistryFormat; spec: string; labelRu: string; labelEn: string }
> = {
  lactic: {
    format: 'molfile',
    spec: DEMO_MOLFILE_LACTIC_ACID,
    labelRu: 'L-Молочная кислота (Molfile)',
    labelEn: 'L-Lactic acid (Molfile)',
  },
  caffeine: {
    format: 'smiles',
    spec: '# Caffeine\nCN1C=NC2=C1C(=O)N(C(=O)N2C)C',
    labelRu: 'Кофеин (SMILES)',
    labelEn: 'Caffeine (SMILES)',
  },
  reaction: {
    format: 'smiles',
    spec: '# Aspirin\nCC(=O)OC1=CC=CC=C1C(=O)O',
    labelRu: 'Аспирин (SMILES)',
    labelEn: 'Aspirin (SMILES)',
  },
};

function areOptionsDefault(opts: SmilesDrawOptions): boolean {
  for (const key of Object.keys(DEFAULT_SMILES_DRAW_OPTIONS) as Array<keyof SmilesDrawOptions>) {
    if (key === 'textScale') {
      if (Math.abs(opts.textScale - DEFAULT_SMILES_DRAW_OPTIONS.textScale) >= 0.001) return false;
    } else if (opts[key] !== DEFAULT_SMILES_DRAW_OPTIONS[key]) {
      return false;
    }
  }
  return true;
}

@customElement('viewer-chemistry-settings')
export class ViewerChemistrySettings extends LitElement {
  static styles = [baseStyles, styles];

  @property() lang: SupportedLang = store.customization.language;
  @state() private options: SmilesDrawOptions = store.getChemistryDrawOptions();
  @state() private sampleId: PreviewSampleId = 'lactic';

  private unsubscribe?: () => void;

  connectedCallback() {
    super.connectedCallback();
    this.options = store.getChemistryDrawOptions();
    this.unsubscribe = store.subscribe(() => {
      this.options = store.getChemistryDrawOptions();
    });
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.unsubscribe?.();
  }

  private updateOption<K extends keyof SmilesDrawOptions>(key: K, value: SmilesDrawOptions[K]) {
    const patch: Partial<SmilesDrawOptions> = { [key]: value };
    if (key === 'inflateToMaxAVBL' && value === true) {
      patch.inflateToHighResAVBL = false;
    } else if (key === 'inflateToHighResAVBL' && value === true) {
      patch.inflateToMaxAVBL = false;
    }
    store.setChemistryDrawOptions(patch);
  }

  private resetOptions() {
    store.resetChemistryDrawOptions();
  }

  private renderBool(key: Exclude<keyof SmilesDrawOptions, 'textScale'>, label: string) {
    return html`
      <label class="chem-opt" title="${label}">
        <input
          type="checkbox"
          data-chem-opt="${key}"
          .checked="${this.options[key]}"
          @change="${(e: Event) =>
            this.updateOption(key, (e.target as HTMLInputElement).checked)}"
        />
        <span>${label}</span>
      </label>
    `;
  }

  render() {
    const t = getTranslation(this.lang);
    const s = t.smiles;
    const sample = PREVIEW_SAMPLES[this.sampleId];
    const isDefault = areOptionsDefault(this.options);

    return html`
      <div class="chem-settings">
        <app-section-card .heading="${t.settings.chemistryPreviewTitle}">
          <div class="chem-preview-card">
            <div class="chem-preview-head">
              <p class="chem-hint">${t.settings.chemistryDesc}</p>
              <div class="chem-sample-tabs" role="tablist">
                ${(Object.keys(PREVIEW_SAMPLES) as PreviewSampleId[]).map(
                  (id) => html`
                    <button
                      type="button"
                      role="tab"
                      aria-selected="${this.sampleId === id ? 'true' : 'false'}"
                      class="chem-sample-btn ${this.sampleId === id ? 'is-active' : ''}"
                      @click="${() => (this.sampleId = id)}"
                    >
                      ${this.lang === 'ru' ? PREVIEW_SAMPLES[id].labelRu : PREVIEW_SAMPLES[id].labelEn}
                    </button>
                  `,
                )}
              </div>
            </div>
            <div class="chem-preview-box">
              <app-smiles
                bare
                .spec="${sample.spec}"
                .format="${sample.format}"
              ></app-smiles>
            </div>
          </div>
        </app-section-card>

        <app-section-card .heading="${t.settings.chemistryDefaultsTitle}">
          <div class="chem-groups">
            <div class="chem-group">
              <div class="chem-group-title">${s.optionsGroupLayout}</div>
              <div class="chem-grid">
                ${this.renderBool('inflateToMaxAVBL', s.optInflateToMaxAVBL)}
                ${this.renderBool('inflateToHighResAVBL', s.optInflateToHighResAVBL)}
                ${this.renderBool('noTabus', s.optNoTabus)}
                ${this.renderBool('showFormula', s.optShowFormula)}
              </div>
              <div class="chem-scale-row">
                <span>${s.optTextScale}</span>
                <input
                  type="range"
                  min="0.75"
                  max="1.5"
                  step="0.05"
                  data-chem-opt="textScale"
                  aria-label="${s.optTextScale}"
                  .value="${String(this.options.textScale)}"
                  @input="${(e: Event) =>
                    this.updateOption('textScale', Number.parseFloat((e.target as HTMLInputElement).value))}"
                />
                <span class="chem-scale-val">${Math.round(this.options.textScale * 100)}%</span>
              </div>
            </div>

            <div class="chem-group">
              <div class="chem-group-title">${s.optionsGroupChiralPos}</div>
              <div class="chem-grid">
                ${this.renderBool('chiralTextBelowMolecule', s.optChiralTextBelowMolecule)}
                ${this.renderBool('chiralTextAboveMolecule', s.optChiralTextAboveMolecule)}
                ${this.renderBool('chiralTextOnFrameTop', s.optChiralTextOnFrameTop)}
                ${this.renderBool('chiralTextOnFrameBottom', s.optChiralTextOnFrameBottom)}
              </div>
            </div>

            <div class="chem-group">
              <div class="chem-group-title">${s.optionsGroupDetails}</div>
              <div class="chem-grid">
                ${this.renderBool('showAtomNumber', s.optShowAtomNumber)}
                ${this.renderBool('showBondNumber', s.optShowBondNumber)}
                ${this.renderBool('highlightQueryFeatures', s.optHighlightQueryFeatures)}
                ${this.renderBool('showMapping', s.optShowMapping)}
              </div>
            </div>

            <div class="chem-group">
              <div class="chem-group-title">${s.optionsGroupStereo}</div>
              <div class="chem-grid">
                ${this.renderBool('suppressChiralText', s.optSuppressChiralText)}
                ${this.renderBool('suppressCIPParity', s.optSuppressCIPParity)}
                ${this.renderBool('suppressESR', s.optSuppressESR)}
                ${this.renderBool('noStereoProblem', s.optNoStereoProblem)}
                ${this.renderBool('showSymmetryAny', s.optShowSymmetryAny)}
                ${this.renderBool('showSymmetrySimple', s.optShowSymmetrySimple)}
                ${this.renderBool('showSymmetryStereoHeterotopicity', s.optShowSymmetryStereoHeterotopicity)}
              </div>
            </div>

            <div class="chem-group">
              <div class="chem-group-title">${s.optionsGroupStyle}</div>
              <div class="chem-grid">
                ${this.renderBool('noImplicitAtomLabelColors', s.optNoImplicitAtomLabelColors)}
                ${this.renderBool('noColorOnESRAndCIP', s.optNoColorOnESRAndCIP)}
                ${this.renderBool('noImplicitHydrogen', s.optNoImplicitHydrogen)}
                ${this.renderBool('drawBondsInGray', s.optDrawBondsInGray)}
                ${this.renderBool('noCarbonLabelWithCustomLabel', s.optNoCarbonLabelWithCustomLabel)}
                ${this.renderBool('noAtomCustomLabels', s.optNoAtomCustomLabels)}
              </div>
            </div>

            <div class="chem-actions">
              <p class="chem-hint">${t.settings.chemistryLiveHint}</p>
              <app-button
                size="sm"
                variant="outline"
                ?disabled="${isDefault}"
                @click="${() => this.resetOptions()}"
              >
                ${s.optionsReset}
              </app-button>
            </div>
          </div>
        </app-section-card>
      </div>
    `;
  }
}
