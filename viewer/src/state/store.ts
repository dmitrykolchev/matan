import {
  AccentColor,
  BackgroundPreset,
  DensityMode,
  ReaderFont,
  ReaderWidth,
  SupportedLang,
  ThemeBaseColors,
  ThemeMode,
  UserCustomization,
} from '../types';

// Theme constants and the theme-application pipeline are copied verbatim from
// BusinessUI src/state/store.ts — the viewer renders every BusinessUI visual
// theme (dark / light / cyberpunk / matrix / barbie / high-contrast) with the
// same token derivation: base colors per theme, background presets, accent map,
// per-theme overrides, density and language.

const STORAGE_KEY_CUSTOMIZATION = 'matanviewer_customization_v1';

const defaultCustomization: UserCustomization = {
  theme: 'light',
  density: 'comfortable',
  accentColor: 'indigo',
  backgroundPreset: 'default',
  customBgColor: '#0c101d',
  themeOverrides: {},
  language: 'ru',
  readerWidth: 'standard',
  readerFont: 'sans',
};

export const THEME_DEFAULT_BASE_COLORS: Record<ThemeMode, ThemeBaseColors> = {
  dark: {
    bgCanvas: '#090d16',
    bgSurface: '#111827',
    textPrimary: '#f8fafc',
    accentPrimary: '#6366f1',
    borderSubtle: '#1e293b',
  },
  light: {
    bgCanvas: '#f8fafc',
    bgSurface: '#ffffff',
    textPrimary: '#0f172a',
    accentPrimary: '#6366f1',
    borderSubtle: '#e2e8f0',
  },
  cyberpunk: {
    bgCanvas: '#06040f',
    bgSurface: '#0d0a1f',
    textPrimary: '#f4f6ff',
    accentPrimary: '#ff2a85',
    borderSubtle: '#1e2d5e',
  },
  matrix: {
    bgCanvas: '#020603',
    bgSurface: '#050e08',
    textPrimary: '#dcfce7',
    accentPrimary: '#00ff41',
    borderSubtle: '#11331d',
  },
  barbie: {
    bgCanvas: '#fff1f7',
    bgSurface: '#ffffff',
    textPrimary: '#4a0729',
    accentPrimary: '#d61f77',
    borderSubtle: '#fbcfe8',
  },
  'high-contrast': {
    bgCanvas: '#000000',
    bgSurface: '#0a0a0a',
    textPrimary: '#ffffff',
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
    midnight: { bgCanvas: '#030712', bgSurface: '#0a101f', borderSubtle: '#172136' },
    obsidian: { bgCanvas: '#121110', bgSurface: '#1b1917', borderSubtle: '#2b2724' },
    nordic: { bgCanvas: '#0f172a', bgSurface: '#162033', borderSubtle: '#243247' },
    forest: { bgCanvas: '#071310', bgSurface: '#0d1d19', borderSubtle: '#1a352f' },
  },
  light: {
    midnight: { bgCanvas: '#eef2f9', bgSurface: '#ffffff', borderSubtle: '#d5dfef' },
    obsidian: { bgCanvas: '#f5f4f1', bgSurface: '#fafaf8', borderSubtle: '#e0ddd5' },
    nordic: { bgCanvas: '#edf2f6', bgSurface: '#f8fbfd', borderSubtle: '#d4e0e9' },
    forest: { bgCanvas: '#f0f5f2', bgSurface: '#f8fbf9', borderSubtle: '#d3e2d9' },
  },
  cyberpunk: {
    midnight: { bgCanvas: '#02010a', bgSurface: '#080618', borderSubtle: '#182652' },
    obsidian: { bgCanvas: '#0c0a09', bgSurface: '#131011', borderSubtle: '#243155' },
    nordic: { bgCanvas: '#060714', bgSurface: '#0d1024', borderSubtle: '#1d2f60' },
    forest: { bgCanvas: '#03080a', bgSurface: '#091214', borderSubtle: '#143045' },
  },
  matrix: {
    midnight: { bgCanvas: '#010402', bgSurface: '#040a05', borderSubtle: '#0d2a16' },
    obsidian: { bgCanvas: '#0a0907', bgSurface: '#12100e', borderSubtle: '#1d3b26' },
    nordic: { bgCanvas: '#030706', bgSurface: '#08110d', borderSubtle: '#113322' },
    forest: { bgCanvas: '#040805', bgSurface: '#0a150b', borderSubtle: '#154026' },
  },
  barbie: {
    midnight: { bgCanvas: '#edf2f9', bgSurface: '#ffffff', borderSubtle: '#d8e2f1' },
    obsidian: { bgCanvas: '#f5f2ee', bgSurface: '#fafaf8', borderSubtle: '#e3ded6' },
    nordic: { bgCanvas: '#eaf1f6', bgSurface: '#f9fcfe', borderSubtle: '#d6e4ee' },
    forest: { bgCanvas: '#eaf5ef', bgSurface: '#f9fcfa', borderSubtle: '#d3e6da' },
  },
  'high-contrast': {
    midnight: { bgCanvas: '#000000', bgSurface: '#0a0f17', borderSubtle: '#5b6776' },
    obsidian: { bgCanvas: '#000000', bgSurface: '#12100e', borderSubtle: '#6d6358' },
    nordic: { bgCanvas: '#000000', bgSurface: '#0d1420', borderSubtle: '#57697c' },
    forest: { bgCanvas: '#000000', bgSurface: '#0d1512', borderSubtle: '#556b5f' },
  },
};

// curated base palettes per theme, copied from BusinessUI app-settings.ts —
// the settings page applies them through store.applyThemeBasePreset
export const CURATED_BASE_PALETTES: Record<ThemeMode, { nameKey: string; colors: ThemeBaseColors }[]> = {
  dark: [
    { nameKey: 'deepIndigo', colors: { bgCanvas: '#090d16', bgSurface: '#111827', textPrimary: '#f8fafc', accentPrimary: '#6366f1', borderSubtle: '#1e293b' } },
    { nameKey: 'emeraldNight', colors: { bgCanvas: '#06120f', bgSurface: '#0c1c18', textPrimary: '#ecfdf5', accentPrimary: '#10b981', borderSubtle: '#193830' } },
    { nameKey: 'amberGraphite', colors: { bgCanvas: '#111014', bgSurface: '#1b181f', textPrimary: '#faf8f5', accentPrimary: '#f59e0b', borderSubtle: '#2f2936' } },
  ],
  light: [
    { nameKey: 'crystalSlate', colors: { bgCanvas: '#f8fafc', bgSurface: '#ffffff', textPrimary: '#0f172a', accentPrimary: '#6366f1', borderSubtle: '#e2e8f0' } },
    { nameKey: 'warmIvory', colors: { bgCanvas: '#f6f3ec', bgSurface: '#fdfcf9', textPrimary: '#241f18', accentPrimary: '#d97706', borderSubtle: '#e3dccf' } },
    { nameKey: 'arcticTeal', colors: { bgCanvas: '#eef7f9', bgSurface: '#ffffff', textPrimary: '#0b2530', accentPrimary: '#0891b2', borderSubtle: '#cde3ea' } },
  ],
  cyberpunk: [
    { nameKey: 'nightCityNeon', colors: { bgCanvas: '#06040f', bgSurface: '#0d0a1f', textPrimary: '#f4f6ff', accentPrimary: '#ff2a85', borderSubtle: '#1e2d5e' } },
    { nameKey: 'acidLime', colors: { bgCanvas: '#040d09', bgSurface: '#081812', textPrimary: '#eafff3', accentPrimary: '#00ffa3', borderSubtle: '#144734' } },
    { nameKey: 'laserCyan', colors: { bgCanvas: '#030816', bgSurface: '#081129', textPrimary: '#eefaff', accentPrimary: '#00d9ff', borderSubtle: '#173866' } },
  ],
  matrix: [
    { nameKey: 'zionMainframe', colors: { bgCanvas: '#020603', bgSurface: '#050e08', textPrimary: '#dcfce7', accentPrimary: '#00ff41', borderSubtle: '#11331d' } },
    { nameKey: 'codeRain', colors: { bgCanvas: '#030906', bgSurface: '#07160e', textPrimary: '#d1fae5', accentPrimary: '#22c55e', borderSubtle: '#134029' } },
    { nameKey: 'redPill', colors: { bgCanvas: '#080305', bgSurface: '#13080c', textPrimary: '#ffe4e6', accentPrimary: '#f43f5e', borderSubtle: '#451422' } },
  ],
  barbie: [
    { nameKey: 'malibuDream', colors: { bgCanvas: '#fff1f7', bgSurface: '#ffffff', textPrimary: '#4a0729', accentPrimary: '#d61f77', borderSubtle: '#fbcfe8' } },
    { nameKey: 'bubblegumPop', colors: { bgCanvas: '#fdf4ff', bgSurface: '#ffffff', textPrimary: '#4a044e', accentPrimary: '#c026d3', borderSubtle: '#f5d0fe' } },
    { nameKey: 'strawberryCream', colors: { bgCanvas: '#fff5f7', bgSurface: '#ffffff', textPrimary: '#4c0519', accentPrimary: '#e11d48', borderSubtle: '#fecdd3' } },
  ],
  'high-contrast': [
    { nameKey: 'wcagYellowBlack', colors: { bgCanvas: '#000000', bgSurface: '#0a0a0a', textPrimary: '#ffffff', accentPrimary: '#fde047', borderSubtle: '#737373' } },
    { nameKey: 'wcagCyanBlack', colors: { bgCanvas: '#000000', bgSurface: '#0a0a0a', textPrimary: '#ffffff', accentPrimary: '#22d3ee', borderSubtle: '#737373' } },
    { nameKey: 'wcagPaperInk', colors: { bgCanvas: '#ffffff', bgSurface: '#ffffff', textPrimary: '#000000', accentPrimary: '#0033cc', borderSubtle: '#000000' } },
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

type Listener = () => void;

class ViewerStore {
  public customization: UserCustomization = { ...defaultCustomization };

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
    try {
      const stored = localStorage.getItem(STORAGE_KEY_CUSTOMIZATION);
      if (stored) {
        const parsed = JSON.parse(stored) as Partial<UserCustomization>;
        this.customization = { ...defaultCustomization, ...parsed };
      }
    } catch {
      this.customization = { ...defaultCustomization };
    }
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
          base.bgCanvas = customBase;
          base.bgSurface = adjustHex(customBase, isDarkBg ? 10 : 12);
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
        const borderSubtle = effective.borderSubtle;

        root.style.setProperty('--bg-canvas', bgCanvas);
        root.style.setProperty('--bg-surface', bgSurface);
        root.style.setProperty(
          '--bg-surface-elevated',
          theme === 'high-contrast'
            ? adjustHex(bgSurface, isDarkSurface ? 10 : -6)
            : mixHex(bgSurface, '#ffffff', isDarkSurface ? 0.05 : 0.65)
        );
        root.style.setProperty(
          '--bg-subtle',
          theme === 'high-contrast'
            ? adjustHex(bgSurface, isDarkSurface ? 14 : -10)
            : mixHex(bgSurface, bgCanvas, isDarkSurface ? 0.35 : 0.6)
        );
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
      }

      if (overrides.textPrimary || overrides.bgSurface) {
        const textPrimary = effective.textPrimary;
        const bgSurface = effective.bgSurface;
        root.style.setProperty('--text-primary', textPrimary);
        root.style.setProperty(
          '--text-secondary',
          mixHex(textPrimary, bgSurface, theme === 'high-contrast' ? 0.12 : 0.35)
        );
        root.style.setProperty(
          '--text-muted',
          mixHex(textPrimary, bgSurface, theme === 'high-contrast' ? 0.25 : 0.58)
        );
        root.style.setProperty('--text-inverse', isDarkSurface ? '#000000' : '#ffffff');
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

    const widthMap: Record<ReaderWidth, string> = {
      narrow: '60ch',
      standard: '76ch',
      wide: '100%',
    };
    const fontMap: Record<ReaderFont, string> = {
      sans: 'var(--font-sans, inherit)',
      serif: "Georgia, 'Times New Roman', Cambria, serif",
      mono: "var(--font-mono, 'JetBrains Mono', monospace)",
    };
    const rw = this.customization.readerWidth || 'standard';
    const rf = this.customization.readerFont || 'sans';
    root.style.setProperty('--reader-max-width', widthMap[rw] ?? '76ch');
    root.style.setProperty('--reader-font-family', fontMap[rf] ?? fontMap.sans);
  }

  public setTheme(theme: ThemeMode): void {
    this.customization.theme = theme;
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

  // copied from BusinessUI store.ts (activity log omitted): a curated palette is
  // stored as per-theme base-color overrides for the active theme
  public applyThemeBasePreset(colors: Partial<ThemeBaseColors>): void {
    const theme = this.customization.theme;
    const prevAll = this.customization.themeOverrides || {};
    this.customization.themeOverrides = {
      ...prevAll,
      [theme]: {
        ...(prevAll[theme] || {}),
        ...colors,
      },
    };
    this.applyThemeAndCustomization();
    this.saveCustomization();
    this.notify();
  }

  public resetCustomization(): void {
    this.customization = { ...defaultCustomization };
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
    }
    const theme = this.customization.theme;
    if (this.customization.themeOverrides?.[theme]) {
      const nextTheme = { ...this.customization.themeOverrides[theme] };
      delete nextTheme.bgCanvas;
      delete nextTheme.bgSurface;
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

  public setReaderFont(font: ReaderFont): void {
    this.customization.readerFont = font;
    this.applyThemeAndCustomization();
    this.saveCustomization();
    this.notify();
  }
}

export const store = new ViewerStore();
