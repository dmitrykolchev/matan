import { LitElement, html } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { store, CURATED_BASE_PALETTES } from '../../state/store';
import { getTranslation, TranslationType } from '../../i18n';
import { AccentColor, AiProviderPreset, AiReasoningEffort, BackgroundPreset, ThemeBaseColors, ThemeMode } from '../../types';
import type { MarkdownBlocksConfig } from '../../domain/markdown-blocks';
import {
  AI_MAX_CONTEXT_MAX,
  AI_MAX_CONTEXT_MIN,
  AI_MAX_TOKENS_MAX,
  AI_MAX_TOKENS_MIN,
  AI_PROVIDER_PRESETS,
  EMPTY_AI_SERVER_STATUS,
  getAiReadiness,
  getPresetDefinition,
  resolveEffectiveAiConfig,
  type AiServerStatus,
} from '../../domain/ai';
import {
  clearAiApiKey,
  clearGitToken,
  fetchAiStatus,
  fetchGitTokenStatus,
  saveAiApiKey,
  saveGitToken,
  testAiConnection,
  type AiTestResult,
} from '../../domain/api';
import type { LibraryGitConfigStatus } from '../../domain/library-git';
import type { ConverterConfigState } from '../../domain/converters';
import type { PandocStatus } from '../../domain/pandoc';
import {
  iconAlertTriangle,
  iconBookOpen,
  iconCheckCircle,
  iconContrast,
  iconFileCode,
  iconFlask,
  iconFolderOpen,
  iconKey,
  iconPlus,
  iconSettings,
  iconSparkles,
  iconTable,
  iconTrash,
} from '../common/icons';
import type { InputChangeDetail } from '../common/app-input/app-input';
import '../common/app-section-card/app-section-card';
import '../common/app-button/app-button';
import '../common/app-modal/app-modal';
import '../common/app-input/app-input';
import './viewer-markdown-blocks-editor/viewer-markdown-blocks-editor';
import './viewer-converters-panel/viewer-converters-panel';
import './viewer-snippets-panel/viewer-snippets-panel';
import './viewer-chemistry-settings/viewer-chemistry-settings';
import './viewer-ai-domain-profiles/viewer-ai-domain-profiles';
import baseStyles from '../../styles/reset.css';
import styles from './viewer-settings-panel.css';

export type SettingsSectionId = 'general' | 'theme' | 'reading' | 'chemistry' | 'editor' | 'library' | 'converters' | 'ai';

const SETTINGS_SECTION_STORAGE_KEY = 'matanviewer_settings_section_v1';
const VALID_SECTIONS = new Set<SettingsSectionId>(['general', 'theme', 'reading', 'chemistry', 'editor', 'library', 'converters', 'ai']);

function loadSavedSettingsSection(): SettingsSectionId {
  try {
    const raw = window.localStorage.getItem(SETTINGS_SECTION_STORAGE_KEY);
    if (raw && VALID_SECTIONS.has(raw as SettingsSectionId)) {
      return raw as SettingsSectionId;
    }
  } catch {
    // ignore storage access errors
  }
  return 'general';
}

function saveSettingsSection(section: SettingsSectionId) {
  try {
    window.localStorage.setItem(SETTINGS_SECTION_STORAGE_KEY, section);
  } catch {
    // ignore storage access errors
  }
}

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
  @state() private activeSection: SettingsSectionId = loadSavedSettingsSection();
  @state() private isNarrowViewport = false;
  @state() private custom = { ...store.customization };
  @state() private aiStatus: AiServerStatus = { ...EMPTY_AI_SERVER_STATUS };
  @state() private aiTesting = false;
  @state() private aiTestResult: AiTestResult | null = null;
  @state() private aiProfileName = '';
  @state() private aiModelFilter = '';
  @state() private aiApiKeyInput = '';
  @state() private aiApiKeyNotice = '';
  @state() private aiApiKeyBusy = false;
  @state() private aiResetConfirmOpen = false;

  // the books library: only the books folder setting lives here, the folder picker
  // and the books list are in app-viewer (the start screen shows the books)
  @property({ type: String }) booksDir = '';
  @property({ type: Boolean }) webLibrary = false;
  // the converter config of the open project file (per-file state); null keeps
  // the converters panel's global config
  @property({ attribute: false }) converterConfig: ConverterConfigState | null = null;
  @property({ attribute: false }) pandocStatus: PandocStatus | null = null;
  @property({ type: Boolean }) pandocBusy = false;
  // the Pandoc removal only runs after an explicit yes/no confirmation
  @state() private pandocRemoveArmed = false;

  protected willUpdate(changed: Map<string, unknown>): void {
    super.willUpdate(changed);
    // the confirmation never survives an in-flight operation
    if (changed.has('pandocBusy') && this.pandocBusy) this.pandocRemoveArmed = false;
  }

  @state() private gitTokenStatus: LibraryGitConfigStatus = {
    hasToken: false,
    source: 'none',
    canEdit: false,
  };
  @state() private gitTokenInput = '';
  @state() private gitTokenNotice = '';
  @state() private gitTokenBusy = false;

  private unsubscribe?: () => void;
  private narrowMedia?: MediaQueryList;
  private readonly handleNarrowChange = (e: MediaQueryListEvent) => {
    this.isNarrowViewport = e.matches;
  };

  static styles = [baseStyles, styles];

  connectedCallback() {
    super.connectedCallback();
    this.custom = { ...store.customization };
    this.activeSection = loadSavedSettingsSection();
    this.unsubscribe = store.subscribe(() => {
      this.custom = { ...store.customization };
    });
    if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
      this.narrowMedia = window.matchMedia('(max-width: 640px)');
      this.isNarrowViewport = this.narrowMedia.matches;
      this.narrowMedia.addEventListener('change', this.handleNarrowChange);
    }
    void this.refreshAiStatus();
    if (!this.webLibrary) {
      void this.refreshGitTokenStatus();
    }
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    if (this.unsubscribe) this.unsubscribe();
    this.narrowMedia?.removeEventListener('change', this.handleNarrowChange);
  }

  private async refreshAiStatus() {
    this.aiStatus = await fetchAiStatus();
  }

  private async refreshGitTokenStatus() {
    this.gitTokenStatus = await fetchGitTokenStatus();
  }

  private async handleSaveGitToken() {
    const token = this.gitTokenInput.trim();
    if (!token || this.gitTokenBusy) return;
    this.gitTokenBusy = true;
    this.gitTokenNotice = '';
    try {
      const res = await saveGitToken(token);
      if (res.ok) {
        this.gitTokenInput = '';
        this.gitTokenStatus = { hasToken: res.hasToken, source: 'settings', canEdit: true };
        this.gitTokenNotice = getTranslation(this.custom.language).libraryGit.tokenSaved;
      } else {
        this.gitTokenNotice = res.message || getTranslation(this.custom.language).libraryGit.errFailed;
      }
    } finally {
      this.gitTokenBusy = false;
    }
  }

  private async handleClearGitToken() {
    if (this.gitTokenBusy) return;
    this.gitTokenBusy = true;
    this.gitTokenNotice = '';
    try {
      const res = await clearGitToken();
      if (res.ok) {
        this.gitTokenStatus = { hasToken: false, source: 'none', canEdit: true };
        this.gitTokenNotice = getTranslation(this.custom.language).libraryGit.tokenCleared;
      }
    } finally {
      this.gitTokenBusy = false;
    }
  }

  private getSections(t: TranslationType) {
    const all: Array<{ id: SettingsSectionId; label: string; icon: ReturnType<typeof iconSettings> }> = [
      { id: 'general', label: t.settings.tabGeneral, icon: iconSettings(16) },
      { id: 'theme', label: t.settings.tabTheme, icon: iconContrast(16) },
      { id: 'reading', label: t.settings.tabReading, icon: iconBookOpen(16) },
      { id: 'chemistry', label: t.settings.tabChemistry, icon: iconFlask(16) },
      { id: 'editor', label: t.settings.tabEditor, icon: iconFileCode(16) },
      { id: 'library', label: t.settings.tabLibrary, icon: iconFolderOpen(16) },
      { id: 'converters', label: t.settings.tabConverters, icon: iconTable(16) },
      { id: 'ai', label: t.settings.tabAi, icon: iconSparkles(16) },
    ];
    return this.webLibrary ? all.filter((s) => s.id !== 'library') : all;
  }

  private selectSection(section: SettingsSectionId, focusTab = false) {
    this.activeSection = section;
    saveSettingsSection(section);
    void this.updateComplete.then(() => {
      const content = this.shadowRoot?.querySelector('.settings-content') as HTMLElement | null;
      if (content) content.scrollTop = 0;
      const tabBtn = this.shadowRoot?.getElementById(`settings-tab-${section}`);
      tabBtn?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      if (focusTab) tabBtn?.focus();
    });
  }

  private handleTabKeydown(e: KeyboardEvent, sections: Array<{ id: SettingsSectionId }>, currentIndex: number) {
    const nextKey = this.isNarrowViewport ? 'ArrowRight' : 'ArrowDown';
    const prevKey = this.isNarrowViewport ? 'ArrowLeft' : 'ArrowUp';
    let targetIndex = -1;
    if (e.key === nextKey) {
      targetIndex = (currentIndex + 1) % sections.length;
    } else if (e.key === prevKey) {
      targetIndex = (currentIndex - 1 + sections.length) % sections.length;
    } else if (e.key === 'Home') {
      targetIndex = 0;
    } else if (e.key === 'End') {
      targetIndex = sections.length - 1;
    } else {
      return;
    }
    e.preventDefault();
    this.selectSection(sections[targetIndex].id, true);
  }

  public scrollToAiSection() {
    this.activeSection = 'ai';
    saveSettingsSection('ai');
    void this.refreshAiStatus();
    void this.updateComplete.then(() => {
      const content = this.shadowRoot?.querySelector('.settings-content') as HTMLElement | null;
      if (content) content.scrollTop = 0;
      const tabBtn = this.shadowRoot?.getElementById('settings-tab-ai');
      tabBtn?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      const target = this.shadowRoot?.getElementById('ai-provider-section');
      target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  private selectAiPreset(presetId: AiProviderPreset) {
    const def = getPresetDefinition(presetId);
    const current = store.getAiConfig();
    const remembered = store.getRememberedPresetEntry(presetId);
    this.aiTestResult = null;
    this.aiModelFilter = '';
    if (presetId === 'custom') {
      store.setAiConfig({
        preset: 'custom',
        ...(current.preset !== 'custom' && remembered?.baseUrl ? { baseUrl: remembered.baseUrl } : {}),
        ...(current.preset !== 'custom' && remembered?.model ? { model: remembered.model } : {}),
      });
      return;
    }
    const prevDef = getPresetDefinition(current.preset);
    const shouldReplaceModel = !current.model || current.model === prevDef.defaultModel;
    store.setAiConfig({
      preset: presetId,
      baseUrl: remembered?.baseUrl || def.defaultBaseUrl,
      model: remembered?.model || (shouldReplaceModel ? def.defaultModel : current.model),
    });
  }

  private saveCurrentAiProfile() {
    const eff = resolveEffectiveAiConfig(store.getAiConfig(), this.aiStatus);
    const name = this.aiProfileName.trim() || eff.model || store.getAiConfig().preset;
    store.saveAiProfile(name);
    this.aiProfileName = '';
  }

  private async runAiTest() {
    if (this.aiTesting) return;
    const aiCfg = store.getAiConfig();
    const eff = resolveEffectiveAiConfig(aiCfg, this.aiStatus);
    this.aiTesting = true;
    this.aiTestResult = null;
    try {
      const status = await fetchAiStatus();
      this.aiStatus = status;
      const result = await testAiConnection({ baseUrl: eff.baseUrl, model: eff.model });
      this.aiTestResult = result;
    } finally {
      this.aiTesting = false;
    }
  }

  private async handleSaveAiApiKey() {
    const key = this.aiApiKeyInput.trim();
    if (!key || this.aiApiKeyBusy) return;
    const t = getTranslation(this.custom.language).ai;
    this.aiApiKeyBusy = true;
    this.aiApiKeyNotice = '';
    try {
      const res = await saveAiApiKey(key);
      if (!res.ok) {
        this.aiApiKeyNotice = res.message || t.apiKeyError;
        return;
      }
      this.aiApiKeyInput = '';
      this.aiTestResult = null;
      this.aiStatus = await fetchAiStatus();
      this.aiApiKeyNotice = t.apiKeySaved;
    } finally {
      this.aiApiKeyBusy = false;
    }
  }

  private async handleClearAiApiKey() {
    if (this.aiApiKeyBusy || this.aiStatus.keySource !== 'settings') return;
    const t = getTranslation(this.custom.language).ai;
    this.aiApiKeyBusy = true;
    this.aiApiKeyNotice = '';
    try {
      const res = await clearAiApiKey();
      if (!res.ok) {
        this.aiApiKeyNotice = res.message || t.apiKeyError;
        return;
      }
      this.aiApiKeyInput = '';
      this.aiTestResult = null;
      this.aiStatus = await fetchAiStatus();
      this.aiApiKeyNotice = t.apiKeyCleared;
    } finally {
      this.aiApiKeyBusy = false;
    }
  }

  private requestThemeReset(theme: ThemeMode) {
    this.dispatchEvent(
      new CustomEvent('reset-theme-colors-request', {
        detail: { theme },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private requestAiReset() {
    this.aiResetConfirmOpen = true;
  }

  private cancelAiReset() {
    this.aiResetConfirmOpen = false;
  }

  private confirmAiReset() {
    this.aiTestResult = null;
    this.aiModelFilter = '';
    store.resetAiConfig();
    this.aiResetConfirmOpen = false;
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

    const sections = this.getSections(t);
    const activeSection: SettingsSectionId = sections.some((s) => s.id === this.activeSection)
      ? this.activeSection
      : 'general';

    const renderGeneral = () => html`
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

      <slot name="general-extra"></slot>
    `;

    const renderTheme = () => html`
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
                    @click="${() => this.requestThemeReset(activeTheme)}"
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
    `;

    const renderReading = () => html`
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
        <p class="section-subheading">${t.settings.readingFont}</p>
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
        <p class="section-subheading">${t.settings.chapterTabTitle}</p>
        <div class="options-grid">
          ${(
            [
              {
                value: false,
                label: t.settings.chapterTabSingle,
                desc: t.settings.chapterTabSingleDesc,
              },
              {
                value: true,
                label: t.settings.chapterTabNew,
                desc: t.settings.chapterTabNewDesc,
              },
            ] as const
          ).map(
            (opt) => html`
              <div
                class="option-card ${Boolean(c.openChapterInNewTab) === opt.value ? 'is-active' : ''}"
                @click="${() => store.setOpenChapterInNewTab(opt.value)}"
              >
                <div class="option-card-header">
                  <span>${opt.label}</span>
                  ${Boolean(c.openChapterInNewTab) === opt.value ? '✓' : ''}
                </div>
                <p class="option-card-desc">${opt.desc}</p>
              </div>
            `
          )}
        </div>
        <p class="section-subheading">${t.settings.scrollPinTitle}</p>
        <div class="options-grid">
          ${(
            [
              {
                value: true,
                label: t.settings.scrollPinOn,
                desc: t.settings.scrollPinOnDesc,
              },
              {
                value: false,
                label: t.settings.scrollPinOff,
                desc: t.settings.scrollPinOffDesc,
              },
            ] as const
          ).map(
            (opt) => html`
              <div
                class="option-card ${Boolean(c.pinTabOnScroll) === opt.value ? 'is-active' : ''}"
                @click="${() => store.setPinTabOnScroll(opt.value)}"
              >
                <div class="option-card-header">
                  <span>${opt.label}</span>
                  ${Boolean(c.pinTabOnScroll) === opt.value ? '✓' : ''}
                </div>
                <p class="option-card-desc">${opt.desc}</p>
              </div>
            `
          )}
        </div>
      </app-section-card>
      <app-section-card variant="panel" caption="${t.markdownBlocks.title}">
        <viewer-markdown-blocks-editor
          .lang="${c.language}"
          .config="${store.getMarkdownBlocksConfig()}"
          @blocks-change="${(e: CustomEvent<{ config: MarkdownBlocksConfig }>) =>
            store.setMarkdownBlocksConfig(e.detail.config)}"
          @blocks-reset="${() => store.resetMarkdownBlocksConfig()}"
        ></viewer-markdown-blocks-editor>
      </app-section-card>
    `;

    const renderEditor = () => html`
      <app-section-card variant="panel" caption="${t.settings.editor}">
        <p class="section-desc">${t.settings.editorDesc}</p>
        <app-button
          size="sm"
          variant="outline"
          @click="${() =>
            this.dispatchEvent(new CustomEvent('editor-options-open', { bubbles: true, composed: true }))}"
        >
          ${t.settings.editorOptionsBtn}
        </app-button>
      </app-section-card>
      <app-section-card
        variant="panel"
        caption="${c.language === 'en' ? 'User Snippets & LaTeX Macros' : 'Сниппеты и макросы LaTeX'}"
      >
        <viewer-snippets-panel></viewer-snippets-panel>
      </app-section-card>
    `;

    const renderLibrary = () => html`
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

      <app-section-card variant="panel" caption="${t.libraryGit.tokenSectionTitle}">
        <p class="section-desc">
          ${this.gitTokenStatus.canEdit ? t.libraryGit.tokenDescDesktop : t.libraryGit.tokenDescWeb}
        </p>
        <div style="display:flex;align-items:center;gap:8px;font-size:12px;color:var(--text-secondary);margin-bottom:8px;">
          ${this.gitTokenStatus.hasToken ? iconCheckCircle(14) : iconKey(14)}
          <span>
            ${this.gitTokenStatus.hasToken
              ? this.gitTokenStatus.source === 'env'
                ? t.libraryGit.tokenEnvConfigured
                : t.libraryGit.tokenConfigured
              : t.libraryGit.tokenNotConfigured}
          </span>
        </div>
        ${this.gitTokenStatus.canEdit
          ? html`
              <div class="library-actions">
                <app-input
                  type="password"
                  .value="${this.gitTokenInput}"
                  placeholder="${t.libraryGit.tokenPlaceholder}"
                  @change="${(e: CustomEvent<InputChangeDetail>) => {
                    this.gitTokenInput = e.detail.value;
                  }}"
                  @input="${(e: Event) => {
                    const el = e.target as HTMLInputElement;
                    if (typeof el.value === 'string') this.gitTokenInput = el.value;
                  }}"
                ></app-input>
                <app-button
                  size="sm"
                  variant="primary"
                  ?disabled="${!this.gitTokenInput.trim() || this.gitTokenBusy}"
                  @click="${() => void this.handleSaveGitToken()}"
                >${t.libraryGit.tokenSave}</app-button>
                ${this.gitTokenStatus.hasToken
                  ? html`
                      <app-button
                        size="sm"
                        variant="ghost"
                        ?disabled="${this.gitTokenBusy}"
                        @click="${() => void this.handleClearGitToken()}"
                      >${t.libraryGit.tokenClear}</app-button>
                    `
                  : ''}
              </div>
            `
          : ''}
        <div style="height:20px;line-height:20px;font-size:12px;color:var(--text-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${this.gitTokenNotice}">
          ${this.gitTokenNotice || '\u00A0'}
        </div>
      </app-section-card>

      <slot name="library-extra"></slot>
    `;

    let sectionContent;
    switch (activeSection) {
      case 'general':
        sectionContent = renderGeneral();
        break;
      case 'theme':
        sectionContent = renderTheme();
        break;
      case 'reading':
        sectionContent = renderReading();
        break;
      case 'editor':
        sectionContent = renderEditor();
        break;
      case 'library':
        sectionContent = this.webLibrary ? renderGeneral() : renderLibrary();
        break;
      case 'converters':
        sectionContent = html`
          ${!this.webLibrary
            ? (() => {
                const pd = this.pandocStatus;
                const pdState = pd?.state ?? 'missing';
                const pdLabel =
                  pdState === 'installed'
                    ? t.pandoc.settingsStatusInstalled
                    : pdState === 'installing'
                      ? t.pandoc.settingsStatusInstalling
                      : pdState === 'error'
                        ? t.pandoc.settingsStatusError
                        : t.pandoc.settingsStatusMissing;
                const pdBadgeClass = pdState === 'installed' ? 'is-ok' : pdState === 'error' ? 'is-warn' : '';
                return html`
                  <app-section-card variant="panel" caption="${t.pandoc.settingsTitle}">
                    <div slot="actions" class="ai-header-actions">
                      <span class="ai-status-badge ${pdBadgeClass}">
                        ${pdState === 'installed'
                          ? iconCheckCircle(13)
                          : pdState === 'error'
                            ? iconAlertTriangle(13)
                            : iconSettings(13)}
                        <span>${pdLabel}</span>
                      </span>
                    </div>
                    <p class="section-desc">${t.pandoc.settingsDesc}</p>
                    <div class="pandoc-meta">
                      <span class="pandoc-meta-row">
                        <span class="pandoc-meta-label">${t.pandoc.installVersionLabel}:</span>
                        <span class="pandoc-meta-value">
                          ${pd?.installedVersion || pd?.pinnedVersion || '3.15'}
                        </span>
                      </span>
                      <span class="pandoc-meta-row">
                        <span class="pandoc-meta-label">${t.pandoc.installPathLabel}:</span>
                        <span class="pandoc-meta-value" title="${pd?.binaryPath || pd?.installDir || ''}">
                          ${pd?.binaryPath || pd?.installDir || '—'}
                        </span>
                      </span>
                    </div>
                    <div class="pandoc-actions">
                      <app-button
                        size="sm"
                        variant="primary"
                        ?disabled="${this.pandocBusy}"
                        @click="${() =>
                          this.dispatchEvent(new CustomEvent('pandoc-install', { bubbles: true, composed: true }))}"
                      >${pdState === 'installed' ? t.pandoc.settingsReinstall : t.pandoc.settingsInstall}</app-button>
                      <app-button
                        size="sm"
                        variant="outline"
                        ?disabled="${this.pandocBusy}"
                        @click="${() =>
                          this.dispatchEvent(new CustomEvent('pandoc-import', { bubbles: true, composed: true }))}"
                      >${t.pandoc.menuImport}</app-button>
                      <app-button
                        size="sm"
                        variant="outline"
                        ?disabled="${this.pandocBusy}"
                        @click="${() =>
                          this.dispatchEvent(new CustomEvent('pandoc-export', { bubbles: true, composed: true }))}"
                      >${t.pandoc.menuExport}</app-button>
                      ${pdState === 'installed'
                        ? this.pandocRemoveArmed
                          ? html`
                              <div class="pandoc-confirm" role="alertdialog" aria-label="${t.pandoc.settingsRemoveConfirm}">
                                <span
                                  class="pandoc-confirm-text"
                                  title="${t.pandoc.settingsRemoveConfirm}"
                                  >${t.pandoc.settingsRemoveConfirm.replace(
                                    '{version}',
                                    pd?.installedVersion || pd?.pinnedVersion || '',
                                  )}</span
                                >
                                <app-button
                                  size="sm"
                                  variant="danger"
                                  ?disabled="${this.pandocBusy}"
                                  @click="${() => {
                                    this.pandocRemoveArmed = false;
                                    this.dispatchEvent(
                                      new CustomEvent('pandoc-remove', { bubbles: true, composed: true }),
                                    );
                                  }}"
                                  >${t.pandoc.settingsRemove}</app-button
                                >
                                <app-button
                                  size="sm"
                                  variant="secondary"
                                  ?disabled="${this.pandocBusy}"
                                  @click="${() => {
                                    this.pandocRemoveArmed = false;
                                  }}"
                                  >${t.viewer.cancel}</app-button
                                >
                              </div>
                            `
                          : html`
                              <app-button
                                size="sm"
                                variant="ghost"
                                ?disabled="${this.pandocBusy}"
                                @click="${() => {
                                  this.pandocRemoveArmed = true;
                                }}"
                                >${t.pandoc.settingsRemove}</app-button
                              >
                            `
                        : ''}
                    </div>
                  </app-section-card>
                `;
              })()
            : ''}
          <viewer-converters-panel
            .lang="${this.custom.language}"
            .converterConfig="${this.converterConfig}"
          ></viewer-converters-panel>
          <app-section-card variant="panel" caption="${t.settings.openStorybook}">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
              <span style="font-size:12px;color:var(--text-muted);">${t.settings.openStorybookDesc}</span>
              <app-button
                size="sm"
                variant="secondary"
                @click="${() =>
                  this.dispatchEvent(new CustomEvent('open-storybook', { bubbles: true, composed: true }))}"
              >${t.settings.openStorybook}</app-button>
            </div>
          </app-section-card>
        `;
        break;
      case 'chemistry':
        sectionContent = html`<viewer-chemistry-settings .lang="${this.custom.language}"></viewer-chemistry-settings>`;
        break;
      case 'ai':
        sectionContent = this.renderAiSection(t);
        break;
    }

    return html`
      <div class="settings-layout">
        <nav
          class="settings-nav"
          role="tablist"
          aria-orientation="${this.isNarrowViewport ? 'horizontal' : 'vertical'}"
          aria-label="${t.settings.navAriaLabel}"
        >
          ${sections.map((section, idx) => {
            const isActive = section.id === activeSection;
            return html`
              <button
                type="button"
                role="tab"
                id="settings-tab-${section.id}"
                class="settings-nav-btn ${isActive ? 'is-active' : ''}"
                aria-selected="${isActive ? 'true' : 'false'}"
                aria-controls="settings-tabpanel-${section.id}"
                tabindex="${isActive ? '0' : '-1'}"
                @click="${() => this.selectSection(section.id)}"
                @keydown="${(e: KeyboardEvent) => this.handleTabKeydown(e, sections, idx)}"
              >
                <span class="settings-nav-icon">${section.icon}</span>
                <span class="settings-nav-label">${section.label}</span>
              </button>
            `;
          })}
        </nav>

        <div
          class="settings-content"
          role="tabpanel"
          id="settings-tabpanel-${activeSection}"
          aria-labelledby="settings-tab-${activeSection}"
        >
          <div class="settings-container">${sectionContent}</div>
        </div>
      </div>
      <app-modal
        class="ai-reset-confirm-modal"
        .open="${this.aiResetConfirmOpen}"
        .caption="${t.ai.resetAiBtn}"
        size="sm"
        hideclose
        @close="${() => this.cancelAiReset()}"
      >
        <p class="ai-reset-confirm-text">${t.ai.resetAiConfirm}</p>
        <app-button
          slot="footer"
          size="sm"
          variant="secondary"
          @click="${() => this.cancelAiReset()}"
        >
          ${t.viewer.cancel}
        </app-button>
        <app-button
          slot="footer"
          size="sm"
          variant="danger"
          @click="${() => this.confirmAiReset()}"
        >
          ${t.ai.resetAiBtn}
        </app-button>
      </app-modal>
    `;
  }

  private renderAiSection(t: TranslationType) {
    const aiCfg = store.getAiConfig();
    const eff = resolveEffectiveAiConfig(aiCfg, this.aiStatus);
    const readiness = getAiReadiness(aiCfg, this.aiStatus);
    const presetDef = getPresetDefinition(aiCfg.preset);
    const profiles = aiCfg.profiles ?? [];
    const hasCustomAi = Boolean(
      aiCfg.baseUrl ||
        aiCfg.model ||
        aiCfg.preset !== 'openai' ||
        aiCfg.systemPromptExtra?.trim() ||
        profiles.length > 0
    );

    const statusMeta: Record<string, { label: string; kind: 'ok' | 'warn' | 'muted' }> = {
      ready: { label: t.ai.statusReady, kind: 'ok' },
      unconfigured: { label: t.ai.statusUnconfigured, kind: 'muted' },
      'missing-key': { label: t.ai.statusMissingKey, kind: 'warn' },
      'invalid-url': { label: t.ai.statusInvalidUrl, kind: 'warn' },
      'proxy-unavailable': { label: t.ai.statusProxyUnavailable, kind: 'warn' },
    };
    const st = statusMeta[readiness] ?? statusMeta.unconfigured;

    const presetCards: Array<{ id: AiProviderPreset; label: string; desc: string }> = [
      { id: 'openai', label: t.ai.presetOpenAi, desc: t.ai.presetOpenAiDesc },
      { id: 'openrouter', label: t.ai.presetOpenRouter, desc: t.ai.presetOpenRouterDesc },
      { id: 'deepseek', label: t.ai.presetDeepSeek, desc: t.ai.presetDeepSeekDesc },
      { id: 'gemini', label: t.ai.presetGemini, desc: t.ai.presetGeminiDesc },
      { id: 'groq', label: t.ai.presetGroq, desc: t.ai.presetGroqDesc },
      { id: 'ollama', label: t.ai.presetOllama, desc: t.ai.presetOllamaDesc },
      { id: 'lmstudio', label: t.ai.presetLmStudio, desc: t.ai.presetLmStudioDesc },
      { id: 'custom', label: t.ai.presetCustom, desc: t.ai.presetCustomDesc },
    ];

    const tempChips = [
      { value: 0.1, label: '0.1' },
      { value: 0.3, label: '0.3' },
      { value: 0.7, label: '0.7' },
      { value: 1.0, label: '1.0' },
    ];
    const contextChips = [
      { value: 8000, label: '8K' },
      { value: 16000, label: '16K' },
      { value: 32000, label: '32K' },
      { value: 64000, label: '64K' },
      { value: 128000, label: '128K' },
    ];
    const maxTokensChips = [
      { value: 0, label: t.ai.tokensAuto },
      { value: 2048, label: '2K' },
      { value: 4096, label: '4K' },
      { value: 8192, label: '8K' },
      { value: 16384, label: '16K' },
      { value: 32768, label: '32K' },
    ];
    const effortOptions: Array<{ value: AiReasoningEffort; label: string }> = [
      { value: 'auto', label: t.ai.effortAuto },
      { value: 'low', label: t.ai.effortLow },
      { value: 'medium', label: t.ai.effortMedium },
      { value: 'high', label: t.ai.effortHigh },
    ];

    const instructionTemplates =
      this.custom.language === 'en'
        ? [
            {
              label: t.ai.instrPresetStrict,
              text: 'Check every logical transition strictly and explicitly list hypotheses, edge cases, and theorems used.',
            },
            {
              label: t.ai.instrPresetConcise,
              text: 'Keep answers concise: core statement, key idea in 2–3 lines, and essential formulas only.',
            },
            {
              label: t.ai.instrPresetTutor,
              text: 'Explain step by step with geometric or intuitive analogies and never skip intermediate algebraic steps.',
            },
          ]
        : [
            {
              label: t.ai.instrPresetStrict,
              text: 'Проверяй все логические переходы строго, явно указывай гипотезы, граничные случаи и используемые теоремы.',
            },
            {
              label: t.ai.instrPresetConcise,
              text: 'Отвечай максимально сжато: формулировка, главная идея в 2–3 строках и ключевые формулы.',
            },
            {
              label: t.ai.instrPresetTutor,
              text: 'Объясняй шаг за шагом с наглядной интуицией и не пропускай промежуточные преобразования.',
            },
          ];

    const testedModels = this.aiTestResult?.ok && this.aiTestResult.models ? this.aiTestResult.models : [];
    const filterTerm = this.aiModelFilter.trim().toLowerCase();
    const filteredTestedModels = filterTerm
      ? testedModels.filter((m) => m.toLowerCase().includes(filterTerm))
      : testedModels;
    const approxContextTokens = Math.max(1, Math.round(eff.maxContextChars / 3.5));

    const keyMessage = eff.isLocal
      ? t.ai.serverKeyLocal
      : this.aiStatus.keySource === 'settings'
        ? t.ai.apiKeySettingsSet
        : this.aiStatus.hasServerKey
          ? t.ai.serverKeySet
          : this.aiStatus.canEditKey
            ? t.ai.apiKeyMissingDesktop
            : t.ai.serverKeyMissing;
    const keyIsWarning = !eff.isLocal && this.aiStatus.checked && !this.aiStatus.hasServerKey;

    const testFeedback = formatAiTestFeedback(this.aiTestResult, eff.model, t);

    return html`
      <app-section-card id="ai-provider-section" variant="panel" caption="${t.ai.settingsTitle}">
        <div slot="actions" class="ai-header-actions">
          <span class="ai-status-badge is-${st.kind}">
            ${st.kind === 'ok' ? iconCheckCircle(13) : st.kind === 'warn' ? iconAlertTriangle(13) : iconSparkles(13)}
            <span>${st.label}</span>
          </span>
          ${hasCustomAi
            ? html`
                <app-button
                  size="sm"
                  variant="outline"
                  @click="${() => this.requestAiReset()}"
                >
                  ${t.ai.resetAiBtn}
                </app-button>
              `
            : ''}
        </div>

        <p class="section-desc">${t.ai.settingsDesc}</p>

        <!-- Saved Model Profiles -->
        <div class="ai-profiles-block">
          <div class="ai-profiles-head">
            <span class="ai-sub-label">${t.ai.profilesTitle}</span>
            <span class="ai-sub-hint">${t.ai.profilesHint}</span>
          </div>
          ${profiles.length > 0
            ? html`
                <div class="ai-profiles-list">
                  ${profiles.map(
                    (prof) => html`
                      <div class="ai-profile-chip ${aiCfg.activeProfileId === prof.id ? 'is-active' : ''}">
                        <button
                          type="button"
                          class="ai-profile-apply"
                          title="${prof.model} · ${prof.baseUrl}"
                          @click="${() => {
                            this.aiTestResult = null;
                            store.applyAiProfile(prof.id);
                          }}"
                        >
                          <span class="ai-profile-name">${prof.name}</span>
                          <span class="ai-profile-model">${prof.model}</span>
                        </button>
                        <button
                          type="button"
                          class="ai-profile-del"
                          title="${t.ai.deleteProfile}"
                          aria-label="${t.ai.deleteProfile}"
                          @click="${() => store.deleteAiProfile(prof.id)}"
                        >
                          ${iconTrash(12)}
                        </button>
                      </div>
                    `
                  )}
                </div>
              `
            : ''}
          <div class="ai-profile-save-row">
            <input
              type="text"
              class="ai-text-field"
              .value="${this.aiProfileName}"
              placeholder="${t.ai.profileNamePlaceholder}"
              @input="${(e: Event) => {
                this.aiProfileName = (e.target as HTMLInputElement).value;
              }}"
              @keydown="${(e: KeyboardEvent) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  this.saveCurrentAiProfile();
                }
              }}"
            />
            <app-button
              size="sm"
              variant="outline"
              @click="${() => this.saveCurrentAiProfile()}"
            >
              ${iconPlus(13)}
              <span>${t.ai.saveProfileBtn}</span>
            </app-button>
          </div>
        </div>

        <div class="ai-preset-block">
          <div class="ai-sub-label">${t.ai.presetLabel}</div>
          <div class="ai-presets-grid">
            ${presetCards.map((card) => {
              const def = AI_PROVIDER_PRESETS.find((p) => p.id === card.id);
              const active = aiCfg.preset === card.id;
              return html`
                <button
                  type="button"
                  class="ai-preset-card ${active ? 'is-active' : ''}"
                  @click="${() => this.selectAiPreset(card.id)}"
                >
                  <div class="ai-preset-top">
                    <span>${card.label}</span>
                    ${active ? html`<span class="ai-check">✓</span>` : ''}
                  </div>
                  <div class="ai-preset-desc">${card.desc}</div>
                  ${def?.defaultBaseUrl ? html`<div class="ai-preset-url">${def.defaultBaseUrl}</div>` : ''}
                </button>
              `;
            })}
          </div>
        </div>

        <div class="ai-fields-grid">
          <app-input
            label="${t.ai.baseUrlLabel}"
            .value="${aiCfg.baseUrl}"
            placeholder="${this.aiStatus.defaultBaseUrl || t.ai.baseUrlPlaceholder}"
            helper="${t.ai.baseUrlHelper}"
            ?clearable="${true}"
            @input="${(e: CustomEvent<InputChangeDetail>) => {
              this.aiTestResult = null;
              store.setAiConfig({ baseUrl: e.detail.value });
            }}"
            @change="${(e: CustomEvent<InputChangeDetail>) => {
              this.aiTestResult = null;
              store.setAiConfig({ baseUrl: e.detail.value.trim() });
            }}"
          ></app-input>

          <app-input
            label="${t.ai.modelLabel}"
            .value="${aiCfg.model}"
            placeholder="${this.aiStatus.defaultModel || t.ai.modelPlaceholder}"
            ?clearable="${true}"
            @input="${(e: CustomEvent<InputChangeDetail>) => {
              this.aiTestResult = null;
              store.setAiConfig({ model: e.detail.value });
            }}"
            @change="${(e: CustomEvent<InputChangeDetail>) => {
              this.aiTestResult = null;
              store.setAiConfig({ model: e.detail.value.trim() });
            }}"
          ></app-input>
        </div>

        ${presetDef.suggestedModels.length > 0 && testedModels.length === 0
          ? html`
              <div class="ai-suggested-row">
                <span class="ai-suggested-label">${t.ai.suggestedModelsLabel}:</span>
                <div class="ai-models-inline">
                  ${presetDef.suggestedModels.map(
                    (modelId) => html`
                      <button
                        type="button"
                        class="ai-model-chip ${eff.model === modelId ? 'is-active' : ''}"
                        @click="${() => {
                          this.aiTestResult = null;
                          store.setAiConfig({ model: modelId });
                        }}"
                      >
                        ${modelId}
                      </button>
                    `
                  )}
                </div>
              </div>
            `
          : ''}

        ${this.aiStatus.defaultBaseUrl && !aiCfg.baseUrl
          ? html`<div class="ai-env-hint">${t.ai.envDefaultsHint}</div>`
          : ''}

        <div class="ai-tuning-grid">
          <div class="ai-tuning-group">
            <div class="ai-tuning-head">
              <span class="ai-sub-label">${t.ai.temperatureLabel}</span>
              <span class="ai-val-badge">${eff.temperature.toFixed(2)}</span>
            </div>
            <input
              type="range"
              class="ai-range"
              min="0"
              max="1.5"
              step="0.05"
              .value="${String(eff.temperature)}"
              @input="${(e: Event) =>
                store.setAiConfig({ temperature: Number((e.target as HTMLInputElement).value) })}"
            />
            <div class="ai-segment-row">
              ${tempChips.map(
                (opt) => html`
                  <button
                    type="button"
                    class="ai-segment-btn ${Math.abs(eff.temperature - opt.value) < 0.03 ? 'is-active' : ''}"
                    @click="${() => store.setAiConfig({ temperature: opt.value })}"
                  >
                    ${opt.label}
                  </button>
                `
              )}
            </div>
          </div>

          <div class="ai-tuning-group">
            <div class="ai-tuning-head">
              <span class="ai-sub-label">${t.ai.contextLabel}</span>
              <span class="ai-val-badge">${eff.maxContextChars.toLocaleString()} · ~${approxContextTokens.toLocaleString()}t</span>
            </div>
            <input
              type="range"
              class="ai-range"
              min="${AI_MAX_CONTEXT_MIN}"
              max="${AI_MAX_CONTEXT_MAX}"
              step="2000"
              .value="${String(eff.maxContextChars)}"
              @input="${(e: Event) =>
                store.setAiConfig({ maxContextChars: Number((e.target as HTMLInputElement).value) })}"
            />
            <div class="ai-segment-row">
              ${contextChips.map(
                (opt) => html`
                  <button
                    type="button"
                    class="ai-segment-btn ${eff.maxContextChars === opt.value ? 'is-active' : ''}"
                    @click="${() => store.setAiConfig({ maxContextChars: opt.value })}"
                  >
                    ${opt.label}
                  </button>
                `
              )}
            </div>
          </div>

          <div class="ai-tuning-group">
            <div class="ai-tuning-head">
              <span class="ai-sub-label">${t.ai.maxTokensLabel}</span>
              <span class="ai-val-badge">${eff.maxTokens === 0 ? t.ai.tokensAuto : eff.maxTokens.toLocaleString()}</span>
            </div>
            <div class="ai-segment-row">
              ${maxTokensChips.map(
                (opt) => html`
                  <button
                    type="button"
                    class="ai-segment-btn ${eff.maxTokens === opt.value ? 'is-active' : ''}"
                    @click="${() => store.setAiConfig({ maxTokens: opt.value })}"
                  >
                    ${opt.label}
                  </button>
                `
              )}
            </div>
            ${eff.maxTokens > 0
              ? html`
                  <input
                    type="range"
                    class="ai-range"
                    min="${AI_MAX_TOKENS_MIN}"
                    max="${AI_MAX_TOKENS_MAX}"
                    step="256"
                    .value="${String(eff.maxTokens)}"
                    @input="${(e: Event) =>
                      store.setAiConfig({ maxTokens: Number((e.target as HTMLInputElement).value) })}"
                  />
                `
              : html`<div class="ai-sub-hint">${t.ai.tokensAutoDesc}</div>`}
          </div>

          <div class="ai-tuning-group">
            <div class="ai-tuning-head">
              <span class="ai-sub-label">${t.ai.reasoningEffortLabel}</span>
            </div>
            <div class="ai-segment-row">
              ${effortOptions.map(
                (opt) => html`
                  <button
                    type="button"
                    class="ai-segment-btn ${eff.reasoningEffort === opt.value ? 'is-active' : ''}"
                    @click="${() => store.setAiConfig({ reasoningEffort: opt.value })}"
                  >
                    ${opt.label}
                  </button>
                `
              )}
            </div>
            <label class="ai-toggle-row">
              <input
                type="checkbox"
                .checked="${eff.showThinking}"
                @change="${(e: Event) =>
                  store.setAiConfig({ showThinking: (e.target as HTMLInputElement).checked })}"
              />
              <span>${t.ai.showThinkingLabel}</span>
            </label>
          </div>
        </div>

        <div class="ai-extra-prompt-block">
          <div class="ai-tuning-head">
            <span class="ai-sub-label">${t.ai.extraPromptLabel}</span>
            <div class="ai-instr-chips">
              ${instructionTemplates.map(
                (tpl) => html`
                  <button
                    type="button"
                    class="ai-instr-chip ${eff.systemPromptExtra === tpl.text ? 'is-active' : ''}"
                    @click="${() =>
                      store.setAiConfig({
                        systemPromptExtra: eff.systemPromptExtra === tpl.text ? '' : tpl.text,
                      })}"
                  >
                    ${tpl.label}
                  </button>
                `
              )}
            </div>
          </div>
          <textarea
            class="ai-extra-textarea"
            rows="2"
            .value="${aiCfg.systemPromptExtra ?? ''}"
            placeholder="${t.ai.extraPromptPlaceholder}"
            @input="${(e: Event) =>
              store.setAiConfig({ systemPromptExtra: (e.target as HTMLTextAreaElement).value })}"
          ></textarea>
        </div>

        ${this.aiStatus.canEditKey
          ? html`
              <div class="ai-desktop-key">
                <app-input
                  label="${t.ai.apiKeyLabel}"
                  type="password"
                  .value="${this.aiApiKeyInput}"
                  placeholder="${this.aiStatus.keySource === 'settings'
                    ? t.ai.apiKeyReplacePlaceholder
                    : t.ai.apiKeyPlaceholder}"
                  helper="${t.ai.apiKeyHelper}"
                  @input="${(e: CustomEvent<InputChangeDetail>) => {
                    this.aiApiKeyInput = e.detail.value;
                    this.aiApiKeyNotice = '';
                  }}"
                ></app-input>
                <div class="ai-key-actions">
                  <app-button
                    size="sm"
                    variant="secondary"
                    ?disabled="${this.aiApiKeyBusy || !this.aiApiKeyInput.trim()}"
                    @click="${() => this.handleSaveAiApiKey()}"
                  >
                    ${t.ai.apiKeySaveBtn}
                  </app-button>
                  <app-button
                    size="sm"
                    variant="outline"
                    ?disabled="${this.aiApiKeyBusy || this.aiStatus.keySource !== 'settings'}"
                    @click="${() => this.handleClearAiApiKey()}"
                  >
                    ${t.ai.apiKeyClearBtn}
                  </app-button>
                </div>
                <div class="ai-key-notice" role="status" title="${this.aiApiKeyNotice}">${this.aiApiKeyNotice}</div>
              </div>
            `
          : ''}

        <div class="ai-key-box ${keyIsWarning ? 'is-warn' : ''}">
          <span class="ai-key-icon">${keyIsWarning ? iconAlertTriangle(16) : iconKey(16)}</span>
          <div class="ai-key-copy">
            <div class="ai-key-title">${t.ai.serverKeyTitle}</div>
            <div class="ai-key-desc">${keyMessage}</div>
          </div>
        </div>

        <div class="ai-test-row">
          <app-button
            size="sm"
            variant="secondary"
            ?disabled="${this.aiTesting}"
            @click="${() => this.runAiTest()}"
          >
            ${this.aiTesting ? t.ai.testingBtn : t.ai.testBtn}
          </app-button>

          ${testFeedback
            ? html`<div class="ai-test-feedback is-${testFeedback.kind}">${testFeedback.text}</div>`
            : ''}
        </div>

        ${testedModels.length > 0
          ? html`
              <div class="ai-discovered-wrap">
                ${testedModels.length > 8
                  ? html`
                      <input
                        type="search"
                        class="ai-text-field"
                        .value="${this.aiModelFilter}"
                        placeholder="${t.ai.filterModelsPlaceholder}"
                        @input="${(e: Event) => {
                          this.aiModelFilter = (e.target as HTMLInputElement).value;
                        }}"
                      />
                    `
                  : ''}
                <div class="ai-models-list">
                  ${filteredTestedModels.map(
                    (modelId) => html`
                      <button
                        type="button"
                        class="ai-model-chip ${eff.model === modelId ? 'is-active' : ''}"
                        @click="${() => store.setAiConfig({ model: modelId })}"
                      >
                        ${modelId}
                      </button>
                    `
                  )}
                </div>
              </div>
            `
          : ''}
      </app-section-card>

      <app-section-card
        id="ai-domain-profiles-section"
        variant="panel"
        caption="${t.ai.domainProfilesTitle}"
      >
        <viewer-ai-domain-profiles .lang="${this.custom.language}"></viewer-ai-domain-profiles>
      </app-section-card>
    `;
  }
}

function formatAiTestFeedback(
  result: AiTestResult | null,
  requestedModel: string,
  t: TranslationType
): { kind: 'ok' | 'warn' | 'err'; text: string } | null {
  if (!result) return null;
  if (result.ok) {
    const ms = String(result.latencyMs ?? 0);
    const count = String(result.modelsCount ?? result.models?.length ?? 0);
    if (result.modelFound === false && requestedModel) {
      return {
        kind: 'warn',
        text: t.ai.testSuccessModelMissing.replace('{ms}', ms).replace('{m}', requestedModel),
      };
    }
    return {
      kind: 'ok',
      text: t.ai.testSuccess.replace('{ms}', ms).replace('{n}', count),
    };
  }
  switch (result.code) {
    case 'missing_key':
      return { kind: 'warn', text: t.ai.serverKeyMissing };
    case 'auth_error':
      return { kind: 'err', text: t.ai.testAuthError };
    case 'unreachable':
      return { kind: 'err', text: t.ai.testUnreachable };
    case 'invalid_response':
      return { kind: 'warn', text: t.ai.testInvalidResponse };
    case 'invalid_url':
    case 'missing_url':
      return { kind: 'warn', text: t.ai.friendlyInvalidUrlBody };
    case 'proxy_unavailable':
      return { kind: 'warn', text: t.ai.friendlyProxyBody };
    default:
      return { kind: 'err', text: result.message || t.ai.testUnreachable };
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
