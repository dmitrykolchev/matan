import { LitElement, html } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { store, CURATED_BASE_PALETTES } from '../../state/store';
import { getTranslation, TranslationType } from '../../i18n';
import { AccentColor, BackgroundPreset, ThemeBaseColors, ThemeMode } from '../../types';
import type { InputChangeDetail } from '../common/app-input/app-input';
import '../common/app-section-card/app-section-card';
import '../common/app-button/app-button';
import '../common/app-input/app-input';
import baseStyles from '../../styles/base.css';
import styles from './viewer-settings-panel.css';

// the canonical settings page markup of BusinessUI (app-settings.ts), trimmed to
// the appearance blocks: themes, base colors, curated palettes, background presets
// (extended to every theme), accent colors, density, language, reset
const THEMES: ThemeMode[] = ['dark', 'light', 'cyberpunk', 'matrix', 'barbie', 'high-contrast'];
const ACCENTS: AccentColor[] = ['indigo', 'emerald', 'cyan', 'violet', 'amber'];
const PRESETS: Exclude<BackgroundPreset, 'custom'>[] = ['default', 'midnight', 'obsidian', 'nordic', 'forest'];
const OVERRIDE_KEYS: Array<keyof ThemeBaseColors> = ['bgCanvas', 'bgSurface', 'bgSubtle', 'borderSubtle', 'textPrimary', 'textSecondary', 'textMuted', 'accentPrimary'];

// mini-strip preview colors of the theme cards (canonical hardcoded strips from app-settings)
const THEME_STRIPS: Record<ThemeMode, string[]> = {
  dark: ['#090d16', '#111827', '#6366f1'],
  light: ['#f8fafc', '#ffffff', '#6366f1'],
  cyberpunk: ['#06040f', '#ff2a85', '#00f0ff'],
  matrix: ['#020603', '#050e08', '#00ff41'],
  barbie: ['#fff1f7', '#f472b6', '#d61f77'],
  'high-contrast': ['#000000', '#ffffff', '#fde047'],
};

// preset preview colors for every theme — the same values as the CSS preset rules
const PRESET_SWATCHES: Record<ThemeMode, Record<Exclude<BackgroundPreset, 'custom'>, [string, string]>> = {
  dark: {
    default: ['#090d16', '#111827'],
    midnight: ['#030712', '#0a101f'],
    obsidian: ['#121110', '#1b1917'],
    nordic: ['#0f172a', '#162033'],
    forest: ['#071310', '#0d1d19'],
  },
  light: {
    default: ['#f8fafc', '#ffffff'],
    midnight: ['#eef2f9', '#ffffff'],
    obsidian: ['#f5f4f1', '#fafaf8'],
    nordic: ['#edf2f6', '#f8fbfd'],
    forest: ['#f0f5f2', '#f8fbf9'],
  },
  cyberpunk: {
    default: ['#06040f', '#0d0a1f'],
    midnight: ['#02010a', '#080618'],
    obsidian: ['#0c0a09', '#131011'],
    nordic: ['#060714', '#0d1024'],
    forest: ['#03080a', '#091214'],
  },
  matrix: {
    default: ['#020603', '#050e08'],
    midnight: ['#010402', '#040a05'],
    obsidian: ['#0a0907', '#12100e'],
    nordic: ['#030706', '#08110d'],
    forest: ['#040805', '#0a150b'],
  },
  barbie: {
    default: ['#fff1f7', '#ffffff'],
    midnight: ['#edf2f9', '#ffffff'],
    obsidian: ['#f5f2ee', '#fafaf8'],
    nordic: ['#eaf1f6', '#f9fcfe'],
    forest: ['#eaf5ef', '#f9fcfa'],
  },
  'high-contrast': {
    default: ['#000000', '#0a0a0a'],
    midnight: ['#000000', '#0a0f17'],
    obsidian: ['#000000', '#12100e'],
    nordic: ['#000000', '#0d1420'],
    forest: ['#000000', '#0d1512'],
  },
};

@customElement('viewer-settings-panel')
export class ViewerSettingsPanel extends LitElement {
  @state() private custom = { ...store.customization };

  // the books library: only the books folder setting lives here, the folder picker
  // and the books list are in app-viewer (the start screen shows the books)
  @property({ type: String }) booksDir = '';
  @property({ type: Boolean }) webLibrary = false;

  private unsubscribe?: () => void;

  static styles = [baseStyles, styles];

  connectedCallback() {
    super.connectedCallback();
    this.custom = { ...store.customization };
    this.unsubscribe = store.subscribe(() => {
      this.custom = { ...store.customization };
    });
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    if (this.unsubscribe) this.unsubscribe();
  }

  render() {
    const t = getTranslation(this.custom.language);
    const c = this.custom;
    const activeTheme = c.theme;
    const isLight = activeTheme === 'light';
    const effectiveBase = store.getEffectiveBaseColors(activeTheme);
    const hasOverrides = store.hasThemeOverrides(activeTheme) || c.backgroundPreset === 'custom';

    const baseColorFields: { key: keyof ThemeBaseColors; label: string; token: string }[] = [
      { key: 'bgCanvas', label: t.settings.colorCanvas, token: '--bg-canvas' },
      { key: 'bgSurface', label: t.settings.colorSurface, token: '--bg-surface' },
      { key: 'bgSubtle', label: t.settings.colorBgSubtle, token: '--bg-subtle' },
      { key: 'borderSubtle', label: t.settings.colorBorder, token: '--border-subtle' },
      { key: 'textPrimary', label: t.settings.colorText, token: '--text-primary' },
      { key: 'textSecondary', label: t.settings.colorTextSecondary, token: '--text-secondary' },
      { key: 'textMuted', label: t.settings.colorTextMuted, token: '--text-muted' },
      { key: 'accentPrimary', label: t.settings.colorAccent, token: '--accent-primary' },
    ];

    const accentOptions: { key: AccentColor; name: string; color: string }[] = [
      { key: 'indigo', name: t.settings.accentColors.indigo, color: '#6366f1' },
      { key: 'emerald', name: t.settings.accentColors.emerald, color: '#10b981' },
      { key: 'cyan', name: t.settings.accentColors.cyan, color: '#06b6d4' },
      { key: 'violet', name: t.settings.accentColors.violet, color: '#8b5cf6' },
      { key: 'amber', name: t.settings.accentColors.amber, color: '#f59e0b' },
    ];

    const customBgSwatches = isLight
      ? ['#f4f3ff', '#fdf2f8', '#ecfeff', '#fffbeb', '#f3f4f6']
      : ['#0d0b1a', '#140c16', '#09151c', '#18130c', '#101418'];

    const curatedPalettes = CURATED_BASE_PALETTES[activeTheme];

    return html`
      <div class="settings-container">
        <!-- Theme Mode -->
        <app-section-card variant="panel" caption="${t.settings.theme}">
          <div class="options-grid">
            ${THEMES.map(
              (theme) => html`
                <div
                  class="option-card is-${theme} ${activeTheme === theme ? 'is-active' : ''}"
                  @click="${() => store.setTheme(theme)}"
                >
                  <div class="theme-mini-strip">
                    ${THEME_STRIPS[theme].map((hex) => html`<span style="background: ${hex};"></span>`)}
                  </div>
                  <div class="option-card-header">
                    <span>${themeCard(theme, t).label}</span>
                    ${activeTheme === theme ? '✓' : ''}
                  </div>
                  <p class="option-card-desc">${themeCard(theme, t).desc}</p>
                </div>
              `
            )}
          </div>
        </app-section-card>

        <!-- Customize Active Theme via Base Colors -->
        <app-section-card variant="panel" caption="${t.settings.baseColorsTitle}">
          ${hasOverrides
            ? html`
                <div slot="actions">
                  <app-button
                    size="sm"
                    variant="outline"
                    @click="${() => store.resetThemeBaseColors(activeTheme)}"
                  >
                    ${t.settings.resetThemeColors}
                  </app-button>
                </div>
              `
            : ''}
          <p class="section-desc">${t.settings.baseColorsDesc}</p>

          <div class="base-colors-grid">
            ${baseColorFields.map((field) => {
              const currentHex = effectiveBase[field.key];
              return html`
                <label class="base-color-card">
                  <div class="base-color-top">
                    <input
                      type="color"
                      class="base-color-input"
                      .value="${currentHex}"
                      @input="${(e: Event) =>
                        store.setThemeBaseColor(field.key, (e.target as HTMLInputElement).value)}"
                    />
                    <span class="color-hex">${currentHex.toUpperCase()}</span>
                  </div>
                  <div>
                    <div class="base-color-label">${field.label}</div>
                    <div class="base-color-token">${field.token}</div>
                  </div>
                </label>
              `;
            })}
          </div>

          <div class="base-palettes-row">
            <span class="base-palettes-label">${t.settings.basePalettes}:</span>
            <div class="base-palettes-list">
              ${curatedPalettes.map(
                (pal) => html`
                  <button
                    type="button"
                    class="base-palette-btn"
                    @click="${() => store.applyThemeBasePreset(pal.colors)}"
                  >
                    <span class="palette-dots">
                      <span class="palette-dot" style="background: ${pal.colors.bgCanvas};"></span>
                      <span class="palette-dot" style="background: ${pal.colors.bgSurface};"></span>
                      <span class="palette-dot" style="background: ${pal.colors.accentPrimary};"></span>
                      <span class="palette-dot" style="background: ${pal.colors.textPrimary};"></span>
                      <span class="palette-dot" style="background: ${pal.colors.textSecondary};"></span>
                    </span>
                    <span>${t.viewTexts.settings.accentNames[pal.nameKey]}</span>
                  </button>
                `
              )}
            </div>
          </div>
        </app-section-card>

        <!-- Background Palette & Custom Color (every theme, theme-specific presets) -->
        <app-section-card variant="panel" caption="${t.settings.background}">
          <p class="section-desc">${t.settings.backgroundDesc}</p>

          <div class="bg-presets-grid">
            ${PRESETS.map((preset) => {
              const [canvasCol, surfaceCol] = PRESET_SWATCHES[activeTheme][preset];
              const active = c.backgroundPreset === preset && !store.hasThemeOverrides(activeTheme);
              return html`
                <div
                  class="bg-preset-card ${active ? 'is-active' : ''}"
                  @click="${() => store.setBackgroundPreset(preset)}"
                >
                  <div class="bg-preview-strip">
                    <div class="bg-preview-canvas" style="background: ${canvasCol};"></div>
                    <div class="bg-preview-surface" style="background: ${surfaceCol};"></div>
                  </div>
                  <div class="bg-preset-label">
                    <span>${presetLabel(preset, t)}</span>
                    ${active ? html`<span style="color: var(--accent-primary);">✓</span>` : ''}
                  </div>
                </div>
              `;
            })}
          </div>

          <div class="custom-bg-row">
            <span class="custom-bg-label">${t.settings.customBgLabel}:</span>
            <label class="color-picker-wrap">
              <input
                type="color"
                class="color-input"
                .value="${c.customBgColor || '#0c101d'}"
                @input="${(e: Event) => store.setCustomBackgroundColor((e.target as HTMLInputElement).value)}"
              />
              <span class="color-hex">${(c.customBgColor || '#0c101d').toUpperCase()}</span>
            </label>

            <div class="swatch-list">
              ${customBgSwatches.map(
                (hex) => html`
                  <button
                    type="button"
                    title="${hex}"
                    class="custom-swatch"
                    style="background: ${hex}; border-color: ${c.backgroundPreset === 'custom' && c.customBgColor === hex ? 'var(--accent-primary)' : 'var(--border-strong)'};"
                    @click="${() => store.setCustomBackgroundColor(hex)}"
                  ></button>
                `
              )}
            </div>
          </div>
        </app-section-card>

        <!-- Accent Colors -->
        ${activeTheme !== 'high-contrast'
          ? html`
              <app-section-card variant="panel" caption="${t.settings.accentColor}">
                <div class="accent-swatches">
                  ${accentOptions.map(
                    (acc) => html`
                      <div
                        class="accent-swatch ${c.accentColor === acc.key && !c.themeOverrides?.[activeTheme]?.accentPrimary ? 'is-active' : ''}"
                        style="background-color: ${acc.color}; --swatch-color: ${acc.color};"
                        @click="${() => store.setAccentColor(acc.key)}"
                        title="${acc.name}"
                      >
                        ${c.accentColor === acc.key && !c.themeOverrides?.[activeTheme]?.accentPrimary ? '✓' : ''}
                      </div>
                    `
                  )}
                </div>
              </app-section-card>
            `
          : ''}

        <!-- Density Mode -->
        <app-section-card variant="panel" caption="${t.settings.density}">
          <div class="options-grid">
            <div
              class="option-card ${c.density === 'comfortable' ? 'is-active' : ''}"
              @click="${() => store.setDensity('comfortable')}"
            >
              <div class="option-card-header">
                <span>${t.settings.densityComfortable}</span>
                ${c.density === 'comfortable' ? '✓' : ''}
              </div>
              <p class="option-card-desc">${t.viewTexts.settings.comfortableDesc}</p>
            </div>

            <div
              class="option-card ${c.density === 'compact' ? 'is-active' : ''}"
              @click="${() => store.setDensity('compact')}"
            >
              <div class="option-card-header">
                <span>${t.settings.densityCompact}</span>
                ${c.density === 'compact' ? '✓' : ''}
              </div>
              <p class="option-card-desc">${t.viewTexts.settings.compactDesc}</p>
            </div>
          </div>
        </app-section-card>

        <!-- Language -->
        <app-section-card variant="panel" caption="${t.settings.language}">
          <div class="options-grid">
            <div
              class="option-card ${c.language === 'ru' ? 'is-active' : ''}"
              @click="${() => store.setLanguage('ru')}"
            >
              <div class="option-card-header">
                <span>${t.settings.langRu}</span>
                ${c.language === 'ru' ? '✓' : ''}
              </div>
              <p class="option-card-desc">${t.viewTexts.settings.langRuDesc}</p>
            </div>

            <div
              class="option-card ${c.language === 'en' ? 'is-active' : ''}"
              @click="${() => store.setLanguage('en')}"
            >
              <div class="option-card-header">
                <span>${t.settings.langEn}</span>
                ${c.language === 'en' ? '✓' : ''}
              </div>
              <p class="option-card-desc">${t.viewTexts.settings.langEnDesc}</p>
            </div>
          </div>
        </app-section-card>

        <!-- Reading Typography -->
        <app-section-card variant="panel" caption="${t.settings.reading}">
          <p class="section-desc">${t.settings.readingDesc}</p>
          <div class="options-grid">
            ${(
              [
                { key: 'narrow', label: t.settings.widthNarrow, desc: t.settings.widthNarrowDesc },
                { key: 'standard', label: t.settings.widthStandard, desc: t.settings.widthStandardDesc },
                { key: 'wide', label: t.settings.widthWide, desc: t.settings.widthWideDesc },
              ] as const
            ).map(
              (opt) => html`
                <div
                  class="option-card ${(c.readerWidth || 'standard') === opt.key ? 'is-active' : ''}"
                  @click="${() => store.setReaderWidth(opt.key)}"
                >
                  <div class="option-card-header">
                    <span>${opt.label}</span>
                    ${(c.readerWidth || 'standard') === opt.key ? '✓' : ''}
                  </div>
                  <p class="option-card-desc">${opt.desc}</p>
                </div>
              `
            )}
          </div>
          <p class="section-desc" style="margin-top: 0.9rem;">${t.settings.readingFont}</p>
          <div class="options-grid">
            ${(
              [
                { key: 'sans', label: t.settings.fontSans, desc: t.settings.fontSansDesc },
                { key: 'serif', label: t.settings.fontSerif, desc: t.settings.fontSerifDesc },
                { key: 'mono', label: t.settings.fontMono, desc: t.settings.fontMonoDesc },
              ] as const
            ).map(
              (opt) => html`
                <div
                  class="option-card ${(c.readerFont || 'sans') === opt.key ? 'is-active' : ''}"
                  @click="${() => store.setReaderFont(opt.key)}"
                >
                  <div class="option-card-header">
                    <span>${opt.label}</span>
                    ${(c.readerFont || 'sans') === opt.key ? '✓' : ''}
                  </div>
                  <p class="option-card-desc">${opt.desc}</p>
                </div>
              `
            )}
          </div>
        </app-section-card>

        <!-- Book library: hidden in Web Library mode where books come only from server /library -->
        ${this.webLibrary
          ? ''
          : html`
              <app-section-card variant="panel" caption="${t.library.title}">
                <p class="section-desc">${t.library.desc}</p>

                <div class="library-actions">
                  <app-input
                    label="${t.library.folder}"
                    .value="${this.booksDir}"
                    placeholder="${t.library.folderPlaceholder}"
                    @change="${(e: CustomEvent<InputChangeDetail>) => {
                      this.booksDir = e.detail.value;
                      this.dispatchEvent(
                        new CustomEvent('save-books-dir', {
                          detail: { value: e.detail.value },
                          bubbles: true,
                          composed: true,
                        })
                      );
                    }}"
                  ></app-input>
                  <app-button
                    size="sm"
                    variant="outline"
                    @click="${() =>
                      this.dispatchEvent(
                        new CustomEvent('choose-books-dir', { bubbles: true, composed: true })
                      )}"
                  >
                    ${t.library.chooseFolder}
                  </app-button>
                </div>
              </app-section-card>
            `}

        <!-- Reset Actions -->
        <div class="actions-footer">
          <app-button variant="outline" @click="${() => store.resetCustomization()}">
            ${t.settings.resetDefaults}
          </app-button>
        </div>
      </div>
    `;
  }
}

// canonical theme-card label/description keys of t.settings
function themeCard(theme: ThemeMode, t: TranslationType) {
  const map = {
    dark: { label: t.settings.themeDark, desc: t.settings.themeDarkDesc },
    light: { label: t.settings.themeLight, desc: t.settings.themeLightDesc },
    cyberpunk: { label: t.settings.themeCyberpunk, desc: t.settings.themeCyberpunkDesc },
    matrix: { label: t.settings.themeMatrix, desc: t.settings.themeMatrixDesc },
    barbie: { label: t.settings.themeBarbie, desc: t.settings.themeBarbieDesc },
    'high-contrast': { label: t.settings.themeHighContrast, desc: t.settings.themeHighContrastDesc },
  };
  return map[theme];
}

// canonical background preset label keys of t.settings
function presetLabel(preset: Exclude<BackgroundPreset, 'custom'>, t: TranslationType) {
  const map = {
    default: t.settings.bgDefault,
    midnight: t.settings.bgMidnight,
    obsidian: t.settings.bgObsidian,
    nordic: t.settings.bgNordic,
    forest: t.settings.bgForest,
  };
  return map[preset];
}
