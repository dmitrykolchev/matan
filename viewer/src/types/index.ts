// Subset of BusinessUI shared types used by the viewer app.

import type { MarkdownBlocksConfig } from '../domain/markdown-blocks';
import type { SmilesDrawOptions } from '../domain/smiles';
import type { AiDomainProfilesState } from '../domain/ai-domain-profiles';
export type SupportedLang = 'ru' | 'en';

// All visual themes of BusinessUI (source of truth: src/index.css token presets)
export type ThemeMode = 'dark' | 'light' | 'cyberpunk' | 'matrix' | 'barbie' | 'high-contrast';

export type DensityMode = 'comfortable' | 'compact';

export type AccentColor = 'indigo' | 'emerald' | 'cyan' | 'violet' | 'amber';

export type BackgroundPreset = 'default' | 'midnight' | 'obsidian' | 'nordic' | 'forest' | 'custom';

export type ReaderWidth = 'narrow' | 'standard' | 'wide';

export type ReaderFont = 'sans' | 'serif' | 'mono';

export type AiProviderPreset =
  | 'openai'
  | 'openrouter'
  | 'deepseek'
  | 'gemini'
  | 'groq'
  | 'ollama'
  | 'lmstudio'
  | 'custom';

export type AiReasoningEffort = 'auto' | 'low' | 'medium' | 'high';

export interface AiPresetMemoryEntry {
  baseUrl: string;
  model: string;
}

export interface AiModelProfile {
  id: string;
  name: string;
  preset: AiProviderPreset;
  baseUrl: string;
  model: string;
  temperature: number;
  maxContextChars: number;
  maxTokens: number;
  reasoningEffort?: AiReasoningEffort;
  showThinking?: boolean;
  systemPromptExtra?: string;
}

export interface AiProviderConfig {
  preset: AiProviderPreset;
  baseUrl: string;
  model: string;
  temperature: number;
  maxContextChars: number;
  maxTokens: number;
  reasoningEffort?: AiReasoningEffort;
  showThinking?: boolean;
  systemPromptExtra?: string;
  presetMemory?: Partial<Record<AiProviderPreset, AiPresetMemoryEntry>>;
  profiles?: AiModelProfile[];
  activeProfileId?: string;
}

export interface ThemeBaseColors {
  bgCanvas: string;
  bgSurface: string;
  bgSubtle: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  accentPrimary: string;
  borderSubtle: string;
}

export interface UserCustomization {
  theme: ThemeMode;
  // Once the user picks a theme the choice is pinned and survives restarts.
  // The default is Cyberpunk (Chrome Violet); legacy unpinned dark/light values
  // migrate to that default instead of following the OS appearance.
  themePinned?: boolean;
  density: DensityMode;
  accentColor: AccentColor;
  backgroundPreset: BackgroundPreset;
  customBgColor: string;
  themeOverrides?: Partial<Record<ThemeMode, Partial<ThemeBaseColors>>>;
  language: SupportedLang;
  // Once the user picks a language in settings the choice is pinned and
  // survives restarts; until then the language follows the OS locale.
  languagePinned?: boolean;
  readerWidth?: ReaderWidth;
  readerFont?: ReaderFont;
  /** True: scrolling the book pins the current (preview) tab — the default.
   *  False: scrolling leaves the tab temporary until it is pinned manually. */
  pinTabOnScroll?: boolean;
  /** True: each book chapter opens in a new tab; false/omitted: chapters
   *  reuse one tab (default). */
  openChapterInNewTab?: boolean;
  markdownBlocks?: MarkdownBlocksConfig;
  ai?: AiProviderConfig;
  aiDomainProfiles?: AiDomainProfilesState;
  chemistryDrawOptions?: SmilesDrawOptions;
}

