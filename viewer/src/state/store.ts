import {
  AccentColor,
  AiModelProfile,
  AiProviderConfig,
  AiProviderPreset,
  AiReasoningEffort,
  BackgroundPreset,
  DensityMode,
  ReaderFont,
  ReaderWidth,
  SupportedLang,
  ThemeBaseColors,
  ThemeMode,
  UserCustomization,
} from '../types';
import {
  cloneMarkdownBlocksConfig,
  defaultMarkdownBlocksConfig,
  normalizeMarkdownBlocksConfig,
  type MarkdownBlocksConfig,
} from '../domain/markdown-blocks';
import {
  DEFAULT_SMILES_DRAW_OPTIONS,
  normalizeChemistryDrawOptions,
  type SmilesDrawOptions,
} from '../domain/smiles';
import {
  DEFAULT_DOMAIN_PROFILES_STATE,
  DEFAULT_DOMAIN_PROFILE_ID,
  cloneDomainProfile,
  cloneDomainProfileAsCustom,
  createBlankCustomDomainProfile,
  getAllDomainProfiles,
  isBuiltInDomainProfileId,
  normalizeDomainProfile,
  normalizeDomainProfilesState,
  resolveActiveDomainProfile,
  type AiDomainProfile,
  type AiDomainProfilesState,
} from '../domain/ai-domain-profiles';
import { applyMonacoLocale } from './monaco-locale';

// Theme constants and the theme-application pipeline are copied verbatim from
// BusinessUI src/state/store.ts — the viewer renders every BusinessUI visual
// theme (dark / light / cyberpunk / matrix / barbie / high-contrast) with the
// same token derivation: base colors per theme, background presets, accent map,
// per-theme overrides, density and language.

const STORAGE_KEY_CUSTOMIZATION = 'matanviewer_customization_v1';

// The interface language follows the OS language settings: Russian only when
// the primary locale is Russian, English everywhere else. Installations from
// before this rule had no language of their own to preserve (the product
// defaulted to Russian), so an unpinned stored language is re-detected.
export function isRussianPrimaryLocale(languages: readonly string[]): boolean {
  const primary = (languages[0] ?? '').trim();
  return /^ru(-|_)/i.test(primary) || primary.toLowerCase() === 'ru';
}

function systemLanguages(): string[] {
  if (typeof navigator === 'undefined') return [];
  if (navigator.languages && navigator.languages.length) return Array.from(navigator.languages);
  return navigator.language ? [navigator.language] : [];
}

// The initial theme is Cyberpunk with the Chrome Violet dark palette. An
// explicitly pinned user choice still wins; legacy unpinned dark/light values
// are migrated to this default instead of following the OS appearance.
const DEFAULT_THEME: ThemeMode = 'cyberpunk';
const DEFAULT_THEME_BASE_COLORS: ThemeBaseColors = {
  bgCanvas: '#070614',
  bgSurface: '#100d26',
  bgSubtle: '#171336',
  textPrimary: '#f3f1ff',
  textSecondary: '#c0b8ff',
  textMuted: '#7e75c9',
  accentPrimary: '#a855f7',
  borderSubtle: '#2b2263',
};

export const DEFAULT_AI_CONFIG: AiProviderConfig = {
  preset: 'openai',
  baseUrl: '',
  model: '',
  temperature: 0.3,
  maxContextChars: 24000,
  maxTokens: 8192,
  reasoningEffort: 'auto',
  showThinking: true,
  systemPromptExtra: '',
  presetMemory: {},
  profiles: [],
  activeProfileId: '',
};

const defaultCustomization: UserCustomization = {
  theme: DEFAULT_THEME,
  density: 'comfortable',
  accentColor: 'indigo',
  backgroundPreset: 'default',
  customBgColor: '#0c101d',
  themeOverrides: {
    [DEFAULT_THEME]: { ...DEFAULT_THEME_BASE_COLORS },
  },
  language: 'en',
  readerWidth: 'standard',
  readerFont: 'sans',
  openChapterInNewTab: false,
  pinTabOnScroll: true,
  markdownBlocks: defaultMarkdownBlocksConfig(),
  ai: { ...DEFAULT_AI_CONFIG },
};

function freshDefaultCustomization(): UserCustomization {
  return {
    ...defaultCustomization,
    themeOverrides: {
      [DEFAULT_THEME]: { ...DEFAULT_THEME_BASE_COLORS },
    },
    markdownBlocks: defaultMarkdownBlocksConfig(),
    ai: { ...DEFAULT_AI_CONFIG },
    aiDomainProfiles: { ...DEFAULT_DOMAIN_PROFILES_STATE, customProfiles: [] },
    chemistryDrawOptions: { ...DEFAULT_SMILES_DRAW_OPTIONS },
  };
}

export const THEME_DEFAULT_BASE_COLORS: Record<ThemeMode, ThemeBaseColors> = {
  dark: {
    bgCanvas: '#090d16',
    bgSurface: '#111827',
    bgSubtle: '#1a2438',
    textPrimary: '#f8fafc',
    textSecondary: '#94a3b8',
    textMuted: '#64748b',
    accentPrimary: '#6366f1',
    borderSubtle: '#1e293b',
  },
  light: {
    bgCanvas: '#f8fafc',
    bgSurface: '#ffffff',
    bgSubtle: '#f1f5f9',
    textPrimary: '#0f172a',
    textSecondary: '#475569',
    textMuted: '#64748b',
    accentPrimary: '#6366f1',
    borderSubtle: '#e2e8f0',
  },
  cyberpunk: {
    bgCanvas: '#06040f',
    bgSurface: '#0d0a1f',
    bgSubtle: '#1a143d',
    textPrimary: '#f4f6ff',
    textSecondary: '#b8c4f0',
    textMuted: '#7c88bf',
    accentPrimary: '#ff2a85',
    borderSubtle: '#1e2d5e',
  },
  matrix: {
    bgCanvas: '#020603',
    bgSurface: '#050e08',
    bgSubtle: '#0c1f13',
    textPrimary: '#dcfce7',
    textSecondary: '#86efac',
    textMuted: '#4bb572',
    accentPrimary: '#00ff41',
    borderSubtle: '#11331d',
  },
  barbie: {
    bgCanvas: '#fff1f7',
    bgSurface: '#ffffff',
    bgSubtle: '#ffe4f1',
    textPrimary: '#4a0729',
    textSecondary: '#831843',
    textMuted: '#9d174d',
    accentPrimary: '#d61f77',
    borderSubtle: '#fbcfe8',
  },
  'high-contrast': {
    bgCanvas: '#000000',
    bgSurface: '#0a0a0a',
    bgSubtle: '#171717',
    textPrimary: '#ffffff',
    textSecondary: '#f1f5f9',
    textMuted: '#d4d4d8',
    accentPrimary: '#fde047',
    borderSubtle: '#737373',
  },
};

const ACCENT_HEX_MAP: Record<AccentColor, string> = {
  indigo: '#6366f1',
  emerald: '#10b981',
  cyan: '#06b6d4',
  violet: '#8b5cf6',
  amber: '#f59e0b',
};

// background presets for every theme; the colors mirror the CSS preset rules in
// index.css so the JS side (theme overrides, custom colors) agrees with CSS
const BG_PRESET_BASE_MAP: Record<ThemeMode, Record<Exclude<BackgroundPreset, 'default' | 'custom'>, Partial<ThemeBaseColors>>> = {
  dark: {
    midnight: { bgCanvas: '#030712', bgSurface: '#0a101f', bgSubtle: '#15203b', borderSubtle: '#172136' },
    obsidian: { bgCanvas: '#121110', bgSurface: '#1b1917', bgSubtle: '#292522', borderSubtle: '#2b2724' },
    nordic: { bgCanvas: '#0f172a', bgSurface: '#162033', bgSubtle: '#233146', borderSubtle: '#243247' },
    forest: { bgCanvas: '#071310', bgSurface: '#0d1d19', bgSubtle: '#18322c', borderSubtle: '#1a352f' },
  },
  light: {
    midnight: { bgCanvas: '#eef2f9', bgSurface: '#ffffff', bgSubtle: '#e4eaf5', borderSubtle: '#d5dfef' },
    obsidian: { bgCanvas: '#f5f4f1', bgSurface: '#fafaf8', bgSubtle: '#ebe9e4', borderSubtle: '#e0ddd5' },
    nordic: { bgCanvas: '#edf2f6', bgSurface: '#f8fbfd', bgSubtle: '#e2eaf0', borderSubtle: '#d4e0e9' },
    forest: { bgCanvas: '#f0f5f2', bgSurface: '#f8fbf9', bgSubtle: '#e3ede7', borderSubtle: '#d3e2d9' },
  },
  cyberpunk: {
    midnight: { bgCanvas: '#02010a', bgSurface: '#080618', bgSubtle: '#151035', borderSubtle: '#182652' },
    obsidian: { bgCanvas: '#0c0a09', bgSurface: '#131011', bgSubtle: '#201a29', borderSubtle: '#243155' },
    nordic: { bgCanvas: '#060714', bgSurface: '#0d1024', bgSubtle: '#1a1e44', borderSubtle: '#1d2f60' },
    forest: { bgCanvas: '#03080a', bgSurface: '#091214', bgSubtle: '#162629', borderSubtle: '#143045' },
  },
  matrix: {
    midnight: { bgCanvas: '#010402', bgSurface: '#040a05', bgSubtle: '#0a180d', borderSubtle: '#0d2a16' },
    obsidian: { bgCanvas: '#0a0907', bgSurface: '#12100e', bgSubtle: '#201d18', borderSubtle: '#1d3b26' },
    nordic: { bgCanvas: '#030706', bgSurface: '#08110d', bgSubtle: '#122118', borderSubtle: '#113322' },
    forest: { bgCanvas: '#040805', bgSurface: '#0a150b', bgSubtle: '#142916', borderSubtle: '#154026' },
  },
  barbie: {
    midnight: { bgCanvas: '#edf2f9', bgSurface: '#ffffff', bgSubtle: '#e2eaf4', borderSubtle: '#d8e2f1' },
    obsidian: { bgCanvas: '#f5f2ee', bgSurface: '#fafaf8', bgSubtle: '#eceae5', borderSubtle: '#e3ded6' },
    nordic: { bgCanvas: '#eaf1f6', bgSurface: '#f9fcfe', bgSubtle: '#e0eaf1', borderSubtle: '#d6e4ee' },
    forest: { bgCanvas: '#eaf5ef', bgSurface: '#f9fcfa', bgSubtle: '#e0ede5', borderSubtle: '#d3e6da' },
  },
  'high-contrast': {
    midnight: { bgCanvas: '#000000', bgSurface: '#0a0f17', bgSubtle: '#16202e', borderSubtle: '#5b6776' },
    obsidian: { bgCanvas: '#000000', bgSurface: '#12100e', bgSubtle: '#211e1b', borderSubtle: '#6d6358' },
    nordic: { bgCanvas: '#000000', bgSurface: '#0d1420', bgSubtle: '#1a2536', borderSubtle: '#57697c' },
    forest: { bgCanvas: '#000000', bgSurface: '#0d1512', bgSubtle: '#1a2621', borderSubtle: '#556b5f' },
  },
};

// curated base palettes per theme (5 per theme) — applied via store.applyThemeBasePreset
export const CURATED_BASE_PALETTES: Record<ThemeMode, { nameKey: string; colors: ThemeBaseColors }[]> = {
  dark: [
    { nameKey: 'deepIndigo', colors: { bgCanvas: '#090d16', bgSurface: '#111827', bgSubtle: '#1a2438', textPrimary: '#f8fafc', textSecondary: '#94a3b8', textMuted: '#64748b', accentPrimary: '#6366f1', borderSubtle: '#1e293b' } },
    { nameKey: 'emeraldNight', colors: { bgCanvas: '#06120f', bgSurface: '#0c1c18', bgSubtle: '#152e27', textPrimary: '#ecfdf5', textSecondary: '#99d5c0', textMuted: '#649e8b', accentPrimary: '#10b981', borderSubtle: '#193830' } },
    { nameKey: 'amberGraphite', colors: { bgCanvas: '#111014', bgSurface: '#1b181f', bgSubtle: '#26222c', textPrimary: '#faf8f5', textSecondary: '#b8b0c4', textMuted: '#857d91', accentPrimary: '#f59e0b', borderSubtle: '#2f2936' } },
    { nameKey: 'crimsonVelvet', colors: { bgCanvas: '#11090e', bgSurface: '#1c1017', bgSubtle: '#261620', textPrimary: '#fdf2f4', textSecondary: '#d6aeb9', textMuted: '#9e7280', accentPrimary: '#f43f5e', borderSubtle: '#361f2c' } },
    { nameKey: 'nordicCobalt', colors: { bgCanvas: '#08101c', bgSurface: '#101b2e', bgSubtle: '#17253d', textPrimary: '#f0f7ff', textSecondary: '#9ec0e6', textMuted: '#6a8cb5', accentPrimary: '#38bdf8', borderSubtle: '#1f3352' } },
  ],
  light: [
    { nameKey: 'crystalSlate', colors: { bgCanvas: '#f8fafc', bgSurface: '#ffffff', bgSubtle: '#f1f5f9', textPrimary: '#0f172a', textSecondary: '#475569', textMuted: '#64748b', accentPrimary: '#6366f1', borderSubtle: '#e2e8f0' } },
    { nameKey: 'warmIvory', colors: { bgCanvas: '#f6f3ec', bgSurface: '#fdfcf9', bgSubtle: '#ebe5d8', textPrimary: '#241f18', textSecondary: '#5c5346', textMuted: '#7d7363', accentPrimary: '#d97706', borderSubtle: '#e3dccf' } },
    { nameKey: 'arcticTeal', colors: { bgCanvas: '#eef7f9', bgSurface: '#ffffff', bgSubtle: '#e0f0f4', textPrimary: '#0b2530', textSecondary: '#3b6270', textMuted: '#5e8391', accentPrimary: '#0891b2', borderSubtle: '#cde3ea' } },
    { nameKey: 'sagePaper', colors: { bgCanvas: '#f1f5f1', bgSurface: '#fbfdfb', bgSubtle: '#e4ece4', textPrimary: '#132418', textSecondary: '#3f5a46', textMuted: '#647d6b', accentPrimary: '#059669', borderSubtle: '#cfe0d2' } },
    { nameKey: 'lavenderMist', colors: { bgCanvas: '#f5f3fa', bgSurface: '#ffffff', bgSubtle: '#ebe6f5', textPrimary: '#1f1638', textSecondary: '#544675', textMuted: '#7a6c9c', accentPrimary: '#7c3aed', borderSubtle: '#ddd4ef' } },
  ],
  cyberpunk: [
    { nameKey: 'nightCityNeon', colors: { bgCanvas: '#06040f', bgSurface: '#0d0a1f', bgSubtle: '#1a143d', textPrimary: '#f4f6ff', textSecondary: '#b8c4f0', textMuted: '#7c88bf', accentPrimary: '#ff2a85', borderSubtle: '#1e2d5e' } },
    { nameKey: 'acidLime', colors: { bgCanvas: '#040d09', bgSurface: '#081812', bgSubtle: '#102920', textPrimary: '#eafff3', textSecondary: '#9de8c8', textMuted: '#5fa88a', accentPrimary: '#00ffa3', borderSubtle: '#144734' } },
    { nameKey: 'laserCyan', colors: { bgCanvas: '#030816', bgSurface: '#081129', bgSubtle: '#111e42', textPrimary: '#eefaff', textSecondary: '#9fd0f0', textMuted: '#6290b8', accentPrimary: '#00d9ff', borderSubtle: '#173866' } },
    { nameKey: 'synthwaveSunset', colors: { bgCanvas: '#0f0518', bgSurface: '#1a0a29', bgSubtle: '#251038', textPrimary: '#fff0f8', textSecondary: '#e5a8d8', textMuted: '#a66ba0', accentPrimary: '#ff8c00', borderSubtle: '#4a1b66' } },
    { nameKey: 'chromeViolet', colors: { bgCanvas: '#070614', bgSurface: '#100d26', bgSubtle: '#171336', textPrimary: '#f3f1ff', textSecondary: '#c0b8ff', textMuted: '#7e75c9', accentPrimary: '#a855f7', borderSubtle: '#2b2263' } },
  ],
  matrix: [
    { nameKey: 'zionMainframe', colors: { bgCanvas: '#020603', bgSurface: '#050e08', bgSubtle: '#0c1f13', textPrimary: '#dcfce7', textSecondary: '#86efac', textMuted: '#4bb572', accentPrimary: '#00ff41', borderSubtle: '#11331d' } },
    { nameKey: 'codeRain', colors: { bgCanvas: '#030906', bgSurface: '#07160e', bgSubtle: '#0e281a', textPrimary: '#d1fae5', textSecondary: '#6ee7b7', textMuted: '#3da67e', accentPrimary: '#22c55e', borderSubtle: '#134029' } },
    { nameKey: 'redPill', colors: { bgCanvas: '#080305', bgSurface: '#13080c', bgSubtle: '#210e15', textPrimary: '#ffe4e6', textSecondary: '#fda4af', textMuted: '#b86371', accentPrimary: '#f43f5e', borderSubtle: '#451422' } },
    { nameKey: 'amberPhosphor', colors: { bgCanvas: '#080501', bgSurface: '#120c03', bgSubtle: '#1c1305', textPrimary: '#fef3c7', textSecondary: '#fcd34d', textMuted: '#b48320', accentPrimary: '#f59e0b', borderSubtle: '#3d2808' } },
    { nameKey: 'iceTerminal', colors: { bgCanvas: '#02080a', bgSurface: '#061318', bgSubtle: '#0a1d24', textPrimary: '#cffafe', textSecondary: '#67e8f9', textMuted: '#2e9ab0', accentPrimary: '#06b6d4', borderSubtle: '#123845' } },
  ],
  barbie: [
    { nameKey: 'malibuDream', colors: { bgCanvas: '#fff1f7', bgSurface: '#ffffff', bgSubtle: '#ffe4f1', textPrimary: '#4a0729', textSecondary: '#831843', textMuted: '#9d174d', accentPrimary: '#d61f77', borderSubtle: '#fbcfe8' } },
    { nameKey: 'bubblegumPop', colors: { bgCanvas: '#fdf4ff', bgSurface: '#ffffff', bgSubtle: '#fae8ff', textPrimary: '#4a044e', textSecondary: '#701a75', textMuted: '#a21caf', accentPrimary: '#c026d3', borderSubtle: '#f5d0fe' } },
    { nameKey: 'strawberryCream', colors: { bgCanvas: '#fff5f7', bgSurface: '#ffffff', bgSubtle: '#ffe4ea', textPrimary: '#4c0519', textSecondary: '#881337', textMuted: '#be123c', accentPrimary: '#e11d48', borderSubtle: '#fecdd3' } },
    { nameKey: 'peachSorbet', colors: { bgCanvas: '#fff5f0', bgSurface: '#ffffff', bgSubtle: '#ffe7dc', textPrimary: '#4a150b', textSecondary: '#8c3423', textMuted: '#b05543', accentPrimary: '#ea580c', borderSubtle: '#fed4c3' } },
    { nameKey: 'roseQuartz', colors: { bgCanvas: '#fdf2f6', bgSurface: '#ffffff', bgSubtle: '#f8e1ea', textPrimary: '#3f0d24', textSecondary: '#7a284e', textMuted: '#9e4770', accentPrimary: '#db2777', borderSubtle: '#f3c6d8' } },
  ],
  'high-contrast': [
    { nameKey: 'wcagYellowBlack', colors: { bgCanvas: '#000000', bgSurface: '#0a0a0a', bgSubtle: '#171717', textPrimary: '#ffffff', textSecondary: '#f1f5f9', textMuted: '#d4d4d8', accentPrimary: '#fde047', borderSubtle: '#737373' } },
    { nameKey: 'wcagCyanBlack', colors: { bgCanvas: '#000000', bgSurface: '#0a0a0a', bgSubtle: '#171717', textPrimary: '#ffffff', textSecondary: '#e0f7fa', textMuted: '#bae6fd', accentPrimary: '#22d3ee', borderSubtle: '#737373' } },
    { nameKey: 'wcagPaperInk', colors: { bgCanvas: '#ffffff', bgSurface: '#ffffff', bgSubtle: '#f3f4f6', textPrimary: '#000000', textSecondary: '#111827', textMuted: '#374151', accentPrimary: '#0033cc', borderSubtle: '#000000' } },
    { nameKey: 'wcagGreenBlack', colors: { bgCanvas: '#000000', bgSurface: '#0a0a0a', bgSubtle: '#171717', textPrimary: '#ffffff', textSecondary: '#e2f8ea', textMuted: '#bbf7d0', accentPrimary: '#4ade80', borderSubtle: '#737373' } },
    { nameKey: 'wcagCreamInk', colors: { bgCanvas: '#fffbeb', bgSurface: '#ffffff', bgSubtle: '#fef3c7', textPrimary: '#111827', textSecondary: '#1f2937', textMuted: '#374151', accentPrimary: '#1d4ed8', borderSubtle: '#4b5563' } },
  ],
};

function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const clean = hex.replace('#', '');
  // 3-digit shorthand (#fff) is a valid CSS color; expanding it keeps the derived
  // tokens 6-digit, so consumers that require full hex (Monaco theme colors) never
  // see a shorthand value.
  if (clean.length === 3 && /^[0-9a-fA-F]{3}$/.test(clean)) {
    return {
      r: parseInt(clean[0] + clean[0], 16),
      g: parseInt(clean[1] + clean[1], 16),
      b: parseInt(clean[2] + clean[2], 16),
    };
  }
  if (clean.length !== 6) return null;
  const num = parseInt(clean, 16);
  if (isNaN(num)) return null;
  return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
}

export function getLuminance(hex: string): number {
  const rgb = hexToRgb(hex);
  if (!rgb) return 0.1;
  return (0.299 * rgb.r + 0.587 * rgb.g + 0.114 * rgb.b) / 255;
}

function adjustHex(hex: string, amount: number): string {
  const rgb = hexToRgb(hex);
  if (!rgb) return hex;
  const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
  const r = clamp(rgb.r + amount).toString(16).padStart(2, '0');
  const g = clamp(rgb.g + amount).toString(16).padStart(2, '0');
  const b = clamp(rgb.b + amount).toString(16).padStart(2, '0');
  return `#${r}${g}${b}`;
}

function mixHex(hexA: string, hexB: string, weightB: number): string {
  const a = hexToRgb(hexA);
  const b = hexToRgb(hexB);
  if (!a || !b) return hexA;
  const w = Math.max(0, Math.min(1, weightB));
  const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
  const r = clamp(a.r * (1 - w) + b.r * w).toString(16).padStart(2, '0');
  const g = clamp(a.g * (1 - w) + b.g * w).toString(16).padStart(2, '0');
  const bl = clamp(a.b * (1 - w) + b.b * w).toString(16).padStart(2, '0');
  return `#${r}${g}${bl}`;
}

function hexToRgba(hex: string, alpha: number): string {
  const rgb = hexToRgb(hex);
  if (!rgb) return hex;
  return `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha})`;
}

const DYNAMIC_THEME_VARS = [
  '--bg-canvas',
  '--bg-surface',
  '--bg-surface-elevated',
  '--bg-subtle',
  '--bg-hover',
  '--bg-active',
  '--text-primary',
  '--text-secondary',
  '--text-muted',
  '--text-inverse',
  '--text-on-accent',
  '--border-subtle',
  '--border-strong',
  '--border-focus',
  '--accent-primary',
  '--accent-hover',
  '--accent-soft',
  '--accent-border',
  '--accent-gradient',
  '--accent-glow',
  '--accent-glow-hover',
  '--scrollbar-track',
  '--scrollbar-thumb',
  '--scrollbar-thumb-hover',
];

const READER_WIDTH_MAP: Record<ReaderWidth, string> = {
  narrow: '60ch',
  standard: '76ch',
  wide: '100%',
};

type Listener = () => void;

class ViewerStore {
  public customization: UserCustomization = freshDefaultCustomization();

  private listeners = new Set<Listener>();

  public subscribe(listener: Listener): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private notify(): void {
    for (const l of Array.from(this.listeners)) {
      l();
    }
  }

  public loadFromStorage(): void {
    let storedTheme: ThemeMode | undefined;
    this.customization = freshDefaultCustomization();
    try {
      const stored = localStorage.getItem(STORAGE_KEY_CUSTOMIZATION);
      if (stored) {
        const parsed = JSON.parse(stored) as Partial<UserCustomization>;
        storedTheme = parsed.theme;
        this.customization = {
          ...freshDefaultCustomization(),
          ...parsed,
          markdownBlocks: normalizeMarkdownBlocksConfig(parsed.markdownBlocks),
          ai: {
            ...DEFAULT_AI_CONFIG,
            ...(parsed.ai ?? {}),
          },
          aiDomainProfiles: normalizeDomainProfilesState(parsed.aiDomainProfiles),
          chemistryDrawOptions: normalizeChemistryDrawOptions(parsed.chemistryDrawOptions),
        };
      }
    } catch {
      storedTheme = undefined;
      this.customization = freshDefaultCustomization();
    }
    // Without an explicit user choice the language follows the OS locale:
    // Russian for a Russian primary locale, English everywhere else.
    if (!this.customization.languagePinned) {
      this.customization.language = isRussianPrimaryLocale(systemLanguages()) ? 'ru' : 'en';
    }
    // The default is Cyberpunk with the Chrome Violet palette, not an OS-derived
    // dark/light choice. Legacy unpinned dark/light values migrate to it. Other
    // exotic themes stored before the pin flag were deliberate choices and stay
    // pinned; an unpinned stored Cyberpunk value remains the default theme.
    if (!this.customization.themePinned) {
      if (!storedTheme || storedTheme === 'dark' || storedTheme === 'light') {
        this.customization.theme = DEFAULT_THEME;
        this.customization.themeOverrides = {
          ...(this.customization.themeOverrides ?? {}),
          [DEFAULT_THEME]: { ...DEFAULT_THEME_BASE_COLORS },
        };
      } else if (storedTheme !== DEFAULT_THEME) {
        this.customization.themePinned = true;
      }
    }
    // components upgraded before this call (app-viewer lives in index.html and
    // is constructed during module evaluation, ahead of main.ts) cache store
    // values at construction; notify so they pick up the loaded customization
    // instead of staying on the defaults until the first user change
    this.notify();
  }

  private saveCustomization(): void {
    try {
      localStorage.setItem(STORAGE_KEY_CUSTOMIZATION, JSON.stringify(this.customization));
    } catch {
      // storage unavailable: theme lives in memory only
    }
  }

  public getEffectiveBaseColors(theme: ThemeMode = this.customization.theme): ThemeBaseColors {
    const base = { ...THEME_DEFAULT_BASE_COLORS[theme] };

    if (theme === 'dark' || theme === 'light') {
      const preset = this.customization.backgroundPreset;
      if (preset && preset !== 'default') {
        if (preset === 'custom' && this.customization.customBgColor) {
          const customBase = this.customization.customBgColor;
          const isDarkBg = getLuminance(customBase) < 0.5;
          const step = isDarkBg ? 10 : -8;
          base.bgCanvas = customBase;
          base.bgSurface = adjustHex(customBase, isDarkBg ? 10 : 12);
          base.bgSubtle = adjustHex(customBase, step * 2);
          base.borderSubtle = adjustHex(customBase, isDarkBg ? 24 : -18);
        } else if (preset !== 'custom') {
          const presetColors = BG_PRESET_BASE_MAP[theme][preset];
          if (presetColors) {
            Object.assign(base, presetColors);
          }
        }
      }
    }

    const overrides = this.customization.themeOverrides?.[theme];
    if (overrides) {
      if (overrides.bgCanvas) base.bgCanvas = overrides.bgCanvas;
      if (overrides.bgSurface) base.bgSurface = overrides.bgSurface;
      if (overrides.textPrimary) base.textPrimary = overrides.textPrimary;
      if (overrides.accentPrimary) base.accentPrimary = overrides.accentPrimary;
      if (overrides.borderSubtle) base.borderSubtle = overrides.borderSubtle;

      const isDarkSurface = getLuminance(base.bgSurface) < 0.5;
      if (overrides.bgSubtle) {
        base.bgSubtle = overrides.bgSubtle;
      } else if (overrides.bgCanvas || overrides.bgSurface) {
        base.bgSubtle =
          theme === 'high-contrast'
            ? adjustHex(base.bgSurface, isDarkSurface ? 14 : -10)
            : mixHex(base.bgSurface, base.bgCanvas, isDarkSurface ? 0.35 : 0.6);
      }

      if (overrides.textSecondary) {
        base.textSecondary = overrides.textSecondary;
      } else if (overrides.textPrimary || overrides.bgSurface) {
        base.textSecondary = mixHex(base.textPrimary, base.bgSurface, theme === 'high-contrast' ? 0.12 : 0.35);
      }

      if (overrides.textMuted) {
        base.textMuted = overrides.textMuted;
      } else if (overrides.textPrimary || overrides.bgSurface) {
        base.textMuted = mixHex(base.textPrimary, base.bgSurface, theme === 'high-contrast' ? 0.25 : 0.58);
      }
    }

    return base;
  }

  // Dark family of the active theme: drives the editor's dark/light base
  public isDarkFamily(theme: ThemeMode = this.customization.theme): boolean {
    const effective = this.getEffectiveBaseColors(theme);
    return (
      theme === 'dark' ||
      theme === 'cyberpunk' ||
      theme === 'matrix' ||
      (theme === 'high-contrast' && getLuminance(effective.bgCanvas) < 0.5)
    );
  }

  public applyThemeAndCustomization(): void {
    const root = document.documentElement;
    const body = document.body;
    const theme = this.customization.theme;
    const effectiveForFamily = this.getEffectiveBaseColors(theme);
    const isDarkFamily =
      theme === 'dark' ||
      theme === 'cyberpunk' ||
      theme === 'matrix' ||
      (theme === 'high-contrast' && getLuminance(effectiveForFamily.bgCanvas) < 0.5);

    // Keep theme attributes strictly on <html> so <body> never shadows :root presets or inline custom vars
    if (body) {
      body.classList.remove('dark');
      body.removeAttribute('data-theme');
      body.removeAttribute('data-bg');
      body.removeAttribute('data-accent');
      body.removeAttribute('data-density');
    }

    if (isDarkFamily) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    root.setAttribute('data-theme', theme);
    root.setAttribute('data-density', this.customization.density);
    root.setAttribute('data-accent', this.customization.accentColor);
    root.setAttribute('data-bg', this.customization.backgroundPreset || 'default');
    root.setAttribute('lang', this.customization.language);

    // Monaco localizes through the global NLS table (see monaco-locale.ts);
    // keep it in step with the interface language. localize() reads the table
    // live, so widgets already on screen pick the new strings up on next open.
    void applyMonacoLocale(this.customization.language);

    // Clear previously injected dynamic theme vars cleanly
    for (const v of DYNAMIC_THEME_VARS) {
      root.style.removeProperty(v);
    }

    const overrides = this.customization.themeOverrides?.[theme] || {};
    const hasCustomBase = Object.values(overrides).some(Boolean);

    if (hasCustomBase) {
      const effective = this.getEffectiveBaseColors(theme);
      const isDarkSurface = getLuminance(effective.bgSurface) < 0.5;
      const step = isDarkSurface ? 10 : -9;

      if (overrides.bgCanvas || overrides.bgSurface || overrides.borderSubtle) {
        const bgCanvas = effective.bgCanvas;
        const bgSurface = effective.bgSurface;
        const bgSubtle = effective.bgSubtle;
        const borderSubtle = effective.borderSubtle;

        root.style.setProperty('--bg-canvas', bgCanvas);
        root.style.setProperty('--bg-surface', bgSurface);
        root.style.setProperty(
          '--bg-surface-elevated',
          theme === 'high-contrast'
            ? adjustHex(bgSurface, isDarkSurface ? 10 : -6)
            : mixHex(bgSurface, '#ffffff', isDarkSurface ? 0.05 : 0.65)
        );
        root.style.setProperty('--bg-subtle', bgSubtle);
        root.style.setProperty('--bg-hover', adjustHex(bgSurface, step * 2));
        root.style.setProperty('--bg-active', adjustHex(bgSurface, step * 3));
        root.style.setProperty('--border-subtle', borderSubtle);
        root.style.setProperty('--border-strong', adjustHex(borderSubtle, isDarkSurface ? 28 : -24));
        root.style.setProperty('--scrollbar-track', mixHex(bgCanvas, bgSurface, 0.35));
        root.style.setProperty(
          '--scrollbar-thumb',
          theme === 'high-contrast'
            ? mixHex(borderSubtle, effective.textPrimary, 0.7)
            : mixHex(borderSubtle, effective.textPrimary, 0.25)
        );
        root.style.setProperty(
          '--scrollbar-thumb-hover',
          theme === 'high-contrast'
            ? effective.accentPrimary
            : mixHex(borderSubtle, effective.accentPrimary, 0.55)
        );
      } else if (overrides.bgSubtle) {
        root.style.setProperty('--bg-subtle', effective.bgSubtle);
      }

      if (overrides.textPrimary || overrides.bgSurface) {
        root.style.setProperty('--text-primary', effective.textPrimary);
        root.style.setProperty('--text-secondary', effective.textSecondary);
        root.style.setProperty('--text-muted', effective.textMuted);
        root.style.setProperty('--text-inverse', isDarkSurface ? '#000000' : '#ffffff');
      } else {
        if (overrides.textSecondary) {
          root.style.setProperty('--text-secondary', effective.textSecondary);
        }
        if (overrides.textMuted) {
          root.style.setProperty('--text-muted', effective.textMuted);
        }
      }

      if (overrides.accentPrimary) {
        const accent = effective.accentPrimary;
        const hover = adjustHex(accent, isDarkSurface ? 18 : -18);
        const onAccent = getLuminance(accent) > 0.5 ? '#020603' : '#ffffff';
        root.style.setProperty('--accent-primary', accent);
        root.style.setProperty('--accent-hover', hover);
        root.style.setProperty('--accent-soft', hexToRgba(accent, theme === 'high-contrast' ? 0.2 : 0.16));
        root.style.setProperty('--accent-border', theme === 'high-contrast' ? accent : hexToRgba(accent, 0.38));
        root.style.setProperty(
          '--accent-gradient',
          theme === 'cyberpunk'
            ? `linear-gradient(135deg, ${accent} 0%, ${mixHex(accent, '#00e5ff', 0.45)} 52%, #00e5ff 100%)`
            : theme === 'matrix'
            ? `linear-gradient(135deg, ${accent} 0%, ${mixHex(accent, '#059669', 0.55)} 100%)`
            : theme === 'barbie'
            ? `linear-gradient(135deg, ${adjustHex(accent, 18)} 0%, ${accent} 58%, ${mixHex(accent, '#c026d3', 0.45)} 100%)`
            : theme === 'high-contrast'
            ? `linear-gradient(135deg, ${accent} 0%, ${accent} 100%)`
            : `linear-gradient(135deg, ${accent} 0%, ${adjustHex(accent, -24)} 100%)`
        );
        root.style.setProperty('--border-focus', accent);
        root.style.setProperty('--text-on-accent', onAccent);

        if (theme === 'cyberpunk') {
          root.style.setProperty(
            '--accent-glow',
            `0 0 14px ${hexToRgba(accent, 0.5)}, 0 0 26px rgba(0, 240, 255, 0.22)`
          );
          root.style.setProperty(
            '--accent-glow-hover',
            `0 0 22px rgba(0, 240, 255, 0.65), 0 0 36px ${hexToRgba(accent, 0.42)}`
          );
        } else if (theme === 'matrix') {
          root.style.setProperty(
            '--accent-glow',
            `0 0 14px ${hexToRgba(accent, 0.45)}, 0 0 26px ${hexToRgba(accent, 0.2)}`
          );
          root.style.setProperty(
            '--accent-glow-hover',
            `0 0 22px ${hexToRgba(accent, 0.68)}, 0 0 36px ${hexToRgba(accent, 0.3)}`
          );
        } else if (theme === 'barbie') {
          root.style.setProperty('--accent-glow', `0 4px 14px ${hexToRgba(accent, 0.32)}`);
          root.style.setProperty('--accent-glow-hover', `0 6px 20px ${hexToRgba(accent, 0.45)}`);
        }
      }
    } else if (this.customization.backgroundPreset === 'custom' && this.customization.customBgColor) {
      const base = this.customization.customBgColor;
      const isDarkBg = getLuminance(base) < 0.5;
      const step = isDarkBg ? 10 : -8;

      root.style.setProperty('--bg-canvas', base);
      root.style.setProperty('--bg-surface', adjustHex(base, isDarkBg ? 10 : 12));
      root.style.setProperty('--bg-surface-elevated', adjustHex(base, isDarkBg ? 18 : 18));
      root.style.setProperty('--bg-subtle', adjustHex(base, step * 2));
      root.style.setProperty('--bg-hover', adjustHex(base, step * 3));
      root.style.setProperty('--bg-active', adjustHex(base, step * 4));
      root.style.setProperty('--border-subtle', adjustHex(base, step * 2.4));
      root.style.setProperty('--border-strong', adjustHex(base, step * 4.2));
      root.style.setProperty('--scrollbar-track', adjustHex(base, isDarkBg ? 5 : -6));
      root.style.setProperty('--scrollbar-thumb', adjustHex(base, step * 3));
      root.style.setProperty('--scrollbar-thumb-hover', adjustHex(base, step * 4.5));
    }

    // canonical control size scale — shared by all form controls
    root.style.setProperty('--control-height-sm', '30px');
    root.style.setProperty('--control-height-md', '38px');
    root.style.setProperty('--control-height-lg', '44px');
    root.style.setProperty('--control-font-sm', '0.8125rem');
    root.style.setProperty('--control-font-md', '0.875rem');
    root.style.setProperty('--control-font-lg', '1rem');
    root.style.setProperty('--control-padding-x-sm', '0.65rem');
    root.style.setProperty('--control-padding-x-md', '0.875rem');
    root.style.setProperty('--control-padding-x-lg', '1.15rem');
    root.style.setProperty('--control-icon-sm', '16px');
    root.style.setProperty('--control-icon-md', '20px');
    root.style.setProperty('--control-icon-lg', '24px');

    const fontMap: Record<ReaderFont, string> = {
      sans: 'var(--font-sans, inherit)',
      serif: "Georgia, 'Times New Roman', Cambria, serif",
      mono: "var(--font-mono, 'JetBrains Mono', monospace)",
    };
    const rw = this.customization.readerWidth || 'standard';
    const rf = this.customization.readerFont || 'sans';
    root.style.setProperty('--reader-max-width', READER_WIDTH_MAP[rw] ?? '76ch');
    root.style.setProperty('--reader-font-family', fontMap[rf] ?? fontMap.sans);
  }

  public setTheme(theme: ThemeMode): void {
    this.customization.theme = theme;
    this.customization.themePinned = true;
    this.applyThemeAndCustomization();
    this.saveCustomization();
    this.notify();
  }

  public toggleTheme(): void {
    const order: ThemeMode[] = ['dark', 'light', 'cyberpunk', 'matrix', 'barbie', 'high-contrast'];
    const idx = order.indexOf(this.customization.theme);
    const next = order[(idx + 1) % order.length];
    this.setTheme(next);
  }

  public setThemeBaseColor(key: keyof ThemeBaseColors, hex: string): void {
    const theme = this.customization.theme;
    const prevAll = this.customization.themeOverrides || {};
    const prevTheme = prevAll[theme] || {};
    this.customization.themeOverrides = {
      ...prevAll,
      [theme]: {
        ...prevTheme,
        [key]: hex,
      },
    };
    this.applyThemeAndCustomization();
    this.saveCustomization();
    this.notify();
  }

  // copied from BusinessUI store.ts: the settings page shows the reset button
  // only when the active theme has base-color overrides
  public hasThemeOverrides(theme: ThemeMode = this.customization.theme): boolean {
    const overrides = this.customization.themeOverrides?.[theme];
    return Boolean(overrides && Object.values(overrides).some(Boolean));
  }

  // curated palette replaces the active theme's overrides cleanly
  public applyThemeBasePreset(colors: Partial<ThemeBaseColors>): void {
    const theme = this.customization.theme;
    const prevAll = this.customization.themeOverrides || {};
    this.customization.themeOverrides = {
      ...prevAll,
      [theme]: {
        ...colors,
      },
    };
    this.applyThemeAndCustomization();
    this.saveCustomization();
    this.notify();
  }

  public resetCustomization(): void {
    this.customization = freshDefaultCustomization();
    this.applyThemeAndCustomization();
    this.saveCustomization();
    this.notify();
  }

  public resetThemeBaseColors(theme: ThemeMode = this.customization.theme): void {
    const prevAll = { ...(this.customization.themeOverrides || {}) };
    delete prevAll[theme];
    this.customization.themeOverrides = prevAll;
    if (this.customization.backgroundPreset === 'custom') {
      this.customization.backgroundPreset = 'default';
    }
    this.applyThemeAndCustomization();
    this.saveCustomization();
    this.notify();
  }

  public setBackgroundPreset(preset: BackgroundPreset, customColor?: string): void {
    this.customization.backgroundPreset = preset;
    if (customColor) {
      this.customization.customBgColor = customColor;
    }
    const theme = this.customization.theme;
    if (this.customization.themeOverrides?.[theme]) {
      const nextTheme = { ...this.customization.themeOverrides[theme] };
      delete nextTheme.bgCanvas;
      delete nextTheme.bgSurface;
      delete nextTheme.bgSubtle;
      delete nextTheme.borderSubtle;
      this.customization.themeOverrides = {
        ...this.customization.themeOverrides,
        [theme]: nextTheme,
      };
    }
    this.applyThemeAndCustomization();
    this.saveCustomization();
    this.notify();
  }

  public setCustomBackgroundColor(hex: string): void {
    this.customization.backgroundPreset = 'custom';
    this.customization.customBgColor = hex;
    if (this.customization.theme === 'dark' || this.customization.theme === 'light') {
      this.customization.theme = getLuminance(hex) < 0.5 ? 'dark' : 'light';
      // the custom color now dictates the dark/light dimension, so the theme
      // becomes a deliberate, pinned choice
      this.customization.themePinned = true;
    }
    const theme = this.customization.theme;
    if (this.customization.themeOverrides?.[theme]) {
      const nextTheme = { ...this.customization.themeOverrides[theme] };
      delete nextTheme.bgCanvas;
      delete nextTheme.bgSurface;
      delete nextTheme.bgSubtle;
      delete nextTheme.borderSubtle;
      this.customization.themeOverrides = {
        ...this.customization.themeOverrides,
        [theme]: nextTheme,
      };
    }
    this.applyThemeAndCustomization();
    this.saveCustomization();
    this.notify();
  }

  public setAccentColor(accent: AccentColor): void {
    this.customization.accentColor = accent;
    this.applyThemeAndCustomization();
    this.saveCustomization();
    this.notify();
  }

  public setLanguage(lang: SupportedLang): void {
    this.customization.language = lang;
    this.customization.languagePinned = true;
    this.applyThemeAndCustomization();
    this.saveCustomization();
    this.notify();
  }

  public setDensity(density: DensityMode): void {
    this.customization.density = density;
    this.applyThemeAndCustomization();
    this.saveCustomization();
    this.notify();
  }

  public setReaderWidth(width: ReaderWidth): void {
    this.customization.readerWidth = width;
    this.applyThemeAndCustomization();
    this.saveCustomization();
    this.notify();
  }

  // apply the reading width CSS variable without touching the stored default —
  // the per-file-kind view params override the width for one file kind only
  public applyReaderWidth(width: ReaderWidth): void {
    document.documentElement.style.setProperty('--reader-max-width', READER_WIDTH_MAP[width] ?? '76ch');
  }

  public setReaderFont(font: ReaderFont): void {
    this.customization.readerFont = font;
    this.applyThemeAndCustomization();
    this.saveCustomization();
    this.notify();
  }

  public setOpenChapterInNewTab(value: boolean): void {
    this.customization.openChapterInNewTab = value;
    this.saveCustomization();
    this.notify();
  }

  public setPinTabOnScroll(value: boolean): void {
    this.customization.pinTabOnScroll = value;
    this.saveCustomization();
    this.notify();
  }

  public getMarkdownBlocksConfig(): MarkdownBlocksConfig {
    return cloneMarkdownBlocksConfig(normalizeMarkdownBlocksConfig(this.customization.markdownBlocks));
  }

  public setMarkdownBlocksConfig(config: MarkdownBlocksConfig): void {
    this.customization.markdownBlocks = normalizeMarkdownBlocksConfig(config);
    this.saveCustomization();
    this.notify();
  }

  public resetMarkdownBlocksConfig(): void {
    this.customization.markdownBlocks = defaultMarkdownBlocksConfig();
    this.saveCustomization();
    this.notify();
  }

  public getAiConfig(): AiProviderConfig {
    const raw = (this.customization.ai ?? {}) as Partial<AiProviderConfig>;
    return {
      ...DEFAULT_AI_CONFIG,
      ...raw,
      reasoningEffort: normalizeReasoningEffort(raw.reasoningEffort),
      showThinking: typeof raw.showThinking === 'boolean' ? raw.showThinking : true,
      systemPromptExtra: typeof raw.systemPromptExtra === 'string' ? raw.systemPromptExtra : '',
      presetMemory: raw.presetMemory && typeof raw.presetMemory === 'object' ? { ...raw.presetMemory } : {},
      profiles: Array.isArray(raw.profiles) ? [...raw.profiles] : [],
      activeProfileId: typeof raw.activeProfileId === 'string' ? raw.activeProfileId : '',
    };
  }

  public setAiConfig(partial: Partial<AiProviderConfig>): void {
    const prev = this.getAiConfig();
    const rawTokens = partial.maxTokens;
    const nextTokens =
      rawTokens === 0
        ? 0
        : Number.isFinite(rawTokens)
          ? Math.min(32768, Math.max(256, Math.round(Number(rawTokens))))
          : prev.maxTokens;
    const nextPreset = partial.preset ?? prev.preset;
    const nextBaseUrl = typeof partial.baseUrl === 'string' ? partial.baseUrl : prev.baseUrl;
    const nextModel = typeof partial.model === 'string' ? partial.model : prev.model;
    const prevMemory = { ...(prev.presetMemory ?? {}) };
    if (partial.presetMemory && typeof partial.presetMemory === 'object') {
      Object.assign(prevMemory, partial.presetMemory);
    }
    if (nextBaseUrl.trim() || nextModel.trim()) {
      prevMemory[nextPreset] = {
        baseUrl: nextBaseUrl.trim(),
        model: nextModel.trim(),
      };
    }

    const next: AiProviderConfig = {
      ...prev,
      ...partial,
      preset: nextPreset,
      baseUrl: nextBaseUrl,
      model: nextModel,
      temperature: Number.isFinite(partial.temperature)
        ? Math.round(Math.min(1.5, Math.max(0, Number(partial.temperature))) * 100) / 100
        : prev.temperature,
      maxContextChars: Number.isFinite(partial.maxContextChars)
        ? Math.min(128000, Math.max(2000, Math.round(Number(partial.maxContextChars))))
        : prev.maxContextChars,
      maxTokens: nextTokens,
      reasoningEffort:
        partial.reasoningEffort !== undefined
          ? normalizeReasoningEffort(partial.reasoningEffort)
          : prev.reasoningEffort,
      showThinking:
        typeof partial.showThinking === 'boolean' ? partial.showThinking : prev.showThinking,
      systemPromptExtra:
        typeof partial.systemPromptExtra === 'string'
          ? partial.systemPromptExtra.slice(0, 2000)
          : prev.systemPromptExtra,
      presetMemory: prevMemory,
    };
    this.customization.ai = next;
    this.saveCustomization();
    this.notify();
  }

  public saveAiProfile(name: string, opts?: { overwriteId?: string }): AiModelProfile {
    const cfg = this.getAiConfig();
    const trimmedName = (name || cfg.model || cfg.preset).trim().slice(0, 60) || 'Profile';
    const existingList = [...(cfg.profiles ?? [])];
    const targetId = opts?.overwriteId || `prof-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const profile: AiModelProfile = {
      id: targetId,
      name: trimmedName,
      preset: cfg.preset,
      baseUrl: cfg.baseUrl.trim(),
      model: cfg.model.trim(),
      temperature: cfg.temperature,
      maxContextChars: cfg.maxContextChars,
      maxTokens: cfg.maxTokens,
      reasoningEffort: cfg.reasoningEffort ?? 'auto',
      showThinking: cfg.showThinking ?? true,
      systemPromptExtra: cfg.systemPromptExtra ?? '',
    };
    const idx = existingList.findIndex((p) => p.id === targetId);
    if (idx >= 0) existingList[idx] = profile;
    else existingList.push(profile);
    this.setAiConfig({
      profiles: existingList.slice(-16),
      activeProfileId: profile.id,
    });
    return profile;
  }

  public applyAiProfile(profileId: string): boolean {
    const cfg = this.getAiConfig();
    const profile = (cfg.profiles ?? []).find((p) => p.id === profileId);
    if (!profile) return false;
    this.setAiConfig({
      preset: profile.preset,
      baseUrl: profile.baseUrl,
      model: profile.model,
      temperature: profile.temperature,
      maxContextChars: profile.maxContextChars,
      maxTokens: profile.maxTokens,
      reasoningEffort: profile.reasoningEffort ?? 'auto',
      showThinking: profile.showThinking ?? true,
      systemPromptExtra: profile.systemPromptExtra ?? '',
      activeProfileId: profile.id,
    });
    return true;
  }

  public deleteAiProfile(profileId: string): void {
    const cfg = this.getAiConfig();
    const nextProfiles = (cfg.profiles ?? []).filter((p) => p.id !== profileId);
    this.setAiConfig({
      profiles: nextProfiles,
      activeProfileId: cfg.activeProfileId === profileId ? '' : cfg.activeProfileId,
    });
  }

  public getRememberedPresetEntry(preset: AiProviderPreset): { baseUrl: string; model: string } | null {
    const entry = this.getAiConfig().presetMemory?.[preset];
    if (!entry) return null;
    if (!entry.baseUrl && !entry.model) return null;
    return entry;
  }

  public resetAiConfig(): void {
    this.customization.ai = { ...DEFAULT_AI_CONFIG };
    this.saveCustomization();
    this.notify();
  }

  public getChemistryDrawOptions(): SmilesDrawOptions {
    return normalizeChemistryDrawOptions(this.customization.chemistryDrawOptions);
  }

  public setChemistryDrawOptions(opts: Partial<SmilesDrawOptions>): void {
    this.customization.chemistryDrawOptions = normalizeChemistryDrawOptions({
      ...this.getChemistryDrawOptions(),
      ...opts,
    });
    this.saveCustomization();
    this.notify();
  }

  public resetChemistryDrawOptions(): void {
    this.customization.chemistryDrawOptions = { ...DEFAULT_SMILES_DRAW_OPTIONS };
    this.saveCustomization();
    this.notify();
  }

  public getAiDomainProfilesState(): AiDomainProfilesState {
    return normalizeDomainProfilesState(this.customization.aiDomainProfiles);
  }

  public getActiveAiDomainProfile(lang: SupportedLang = this.customization.language): AiDomainProfile {
    return resolveActiveDomainProfile(this.customization.aiDomainProfiles, lang);
  }

  public getAllAiDomainProfiles(lang: SupportedLang = this.customization.language): AiDomainProfile[] {
    return getAllDomainProfiles(this.customization.aiDomainProfiles, lang);
  }

  public setActiveAiDomainProfile(id: string): void {
    const state = this.getAiDomainProfilesState();
    const valid =
      isBuiltInDomainProfileId(id) || state.customProfiles.some((p) => p.id === id);
    const nextId = valid ? id : DEFAULT_DOMAIN_PROFILE_ID;
    this.customization.aiDomainProfiles = {
      ...state,
      activeId: nextId,
    };
    this.saveCustomization();
    this.notify();
  }

  public upsertCustomAiDomainProfile(profile: AiDomainProfile): AiDomainProfile {
    const state = this.getAiDomainProfilesState();
    const normalized = normalizeDomainProfile(profile);
    if (!normalized) {
      throw new Error('Cannot save a built-in or invalid domain profile.');
    }
    const nextList = [...state.customProfiles];
    const idx = nextList.findIndex((p) => p.id === normalized.id);
    if (idx >= 0) {
      nextList[idx] = normalized;
    } else {
      nextList.push(normalized);
    }
    this.customization.aiDomainProfiles = {
      ...state,
      customProfiles: nextList,
    };
    this.saveCustomization();
    this.notify();
    return cloneDomainProfile(normalized);
  }

  public createCustomAiDomainProfile(name?: string): AiDomainProfile {
    const created = createBlankCustomDomainProfile(this.customization.language, name);
    return this.upsertCustomAiDomainProfile(created);
  }

  public duplicateAiDomainProfile(sourceId: string, name?: string): AiDomainProfile {
    const all = this.getAllAiDomainProfiles(this.customization.language);
    const source = all.find((p) => p.id === sourceId) ?? all[0];
    const copySuffix = this.customization.language === 'en' ? '(copy)' : '(копия)';
    const duplicated = cloneDomainProfileAsCustom(source, { name, copySuffix });
    return this.upsertCustomAiDomainProfile(duplicated);
  }

  public deleteCustomAiDomainProfile(id: string): void {
    const state = this.getAiDomainProfilesState();
    const nextList = state.customProfiles.filter((p) => p.id !== id);
    const nextActive = state.activeId === id ? DEFAULT_DOMAIN_PROFILE_ID : state.activeId;
    this.customization.aiDomainProfiles = {
      activeId: nextActive,
      customProfiles: nextList,
    };
    this.saveCustomization();
    this.notify();
  }

  public resetAiDomainProfiles(): void {
    this.customization.aiDomainProfiles = { ...DEFAULT_DOMAIN_PROFILES_STATE, customProfiles: [] };
    this.saveCustomization();
    this.notify();
  }
}

function normalizeReasoningEffort(raw: unknown): AiReasoningEffort {
  if (raw === 'low' || raw === 'medium' || raw === 'high') return raw;
  return 'auto';
}

export const store = new ViewerStore();
