// Configurable Markdown callout and blockquote recognition & styling rules.
// Default rules mirror the historical hardcoded STATEMENT_KIND_TO_PREFIX and
// classifyQuote() behavior in app-markdown.ts with 1:1 visual & ref parity.

export type BlockColorSource = 'accent' | 'muted' | 'custom';
export type BlockBorderColorMode = 'subtle' | 'color';
export type MarkdownBlockCategory = 'callout' | 'quote';

export interface MarkdownBlockStyle {
  colorSource: BlockColorSource;
  customColor: string;
  bgOpacity: number; // 0..35 (%)
  leftBorderWidth: number; // 0..8 (px)
  borderWidth: number; // 0..3 (px)
  borderOpacity: number; // 0..100 (%)
  borderColorMode: BlockBorderColorMode;
  borderRadiusLeft: number; // 0..16 (px)
  borderRadiusRight: number; // 0..16 (px)
}

export interface MarkdownKeywordEntry {
  keyword: string;
  refPrefix?: string;
}

export interface MarkdownBlockRule {
  id: string;
  label: string;
  enabled: boolean;
  requireNumber: boolean;
  defaultRefPrefix?: string;
  isExercise?: boolean;
  keywords: MarkdownKeywordEntry[];
  style: MarkdownBlockStyle;
}

export interface MarkdownBlocksConfig {
  version: 1;
  callouts: MarkdownBlockRule[];
  quotes: MarkdownBlockRule[];
}

export interface MatchedCalloutResult {
  rule: MarkdownBlockRule;
  calloutClass: string;
  ownRefKey: string | null;
  exerciseNum: string | null;
  keyword: string;
}

export interface MatchedQuoteResult {
  rule: MarkdownBlockRule;
  quoteClass: string;
  skipRefKey: string | null;
  keyword: string;
}

export const STMT_NUM_PATTERN = String.raw`(\d+(?:\.\d+)+|[A-Za-zА-Яа-я]\.\d+(?:\.\d+)*)`;

const HEX_COLOR_RE = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;
const REF_PREFIX_RE = /^[a-zA-Z][a-zA-Z0-9_-]{0,15}$/;

export const KNOWN_REF_PREFIXES = ['def', 'thm', 'lem', 'cor', 'prop', 'ex', 'prob', 'exr', 'rem'] as const;

export const LEGACY_CALLOUT_CLASSES: Record<string, string> = {
  definition: 'is-definition',
  theorem: 'is-theorem',
  example: 'is-example',
  exercise: 'is-exercise',
};

export const LEGACY_QUOTE_CLASSES: Record<string, string> = {
  warning: 'is-warning',
  history: 'is-history',
  remark: 'is-remark',
};

export function isValidHexColor(value: string): boolean {
  return HEX_COLOR_RE.test((value || '').trim());
}

export function sanitizeHexColor(value: string | undefined, fallback = '#6366f1'): string {
  const trimmed = (value || '').trim();
  return isValidHexColor(trimmed) ? trimmed : fallback;
}

export function sanitizeRefPrefix(value: string | undefined): string | undefined {
  const trimmed = (value || '').trim().toLowerCase();
  if (!trimmed) return undefined;
  return REF_PREFIX_RE.test(trimmed) ? trimmed : undefined;
}

function clamp(n: unknown, min: number, max: number, fallback: number): number {
  const num = Number(n);
  if (!Number.isFinite(num)) return fallback;
  return Math.min(max, Math.max(min, Math.round(num)));
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function defaultMarkdownBlocksConfig(): MarkdownBlocksConfig {
  return {
    version: 1,
    callouts: [
      {
        id: 'exercise',
        label: 'Упражнение',
        enabled: true,
        requireNumber: true,
        defaultRefPrefix: 'exr',
        isExercise: true,
        keywords: [
          { keyword: 'Упр.', refPrefix: 'exr' },
          { keyword: 'Ex.', refPrefix: 'exr' },
          { keyword: 'Exercise', refPrefix: 'exr' },
        ],
        style: {
          colorSource: 'custom',
          customColor: '#f59e0b',
          bgOpacity: 6,
          leftBorderWidth: 3,
          borderWidth: 1,
          borderOpacity: 100,
          borderColorMode: 'subtle',
          borderRadiusLeft: 0,
          borderRadiusRight: 8,
        },
      },
      {
        id: 'definition',
        label: 'Определение',
        enabled: true,
        requireNumber: false,
        defaultRefPrefix: 'def',
        keywords: [
          { keyword: 'Определение', refPrefix: 'def' },
          { keyword: 'Definition', refPrefix: 'def' },
        ],
        style: {
          colorSource: 'custom',
          customColor: '#0ea5e9',
          bgOpacity: 7,
          leftBorderWidth: 3,
          borderWidth: 1,
          borderOpacity: 100,
          borderColorMode: 'subtle',
          borderRadiusLeft: 0,
          borderRadiusRight: 8,
        },
      },
      {
        id: 'theorem',
        label: 'Теорема',
        enabled: true,
        requireNumber: false,
        keywords: [
          { keyword: 'Теорема', refPrefix: 'thm' },
          { keyword: 'Theorem', refPrefix: 'thm' },
          { keyword: 'Лемма', refPrefix: 'lem' },
          { keyword: 'Lemma', refPrefix: 'lem' },
          { keyword: 'Следствие', refPrefix: 'cor' },
          { keyword: 'Corollary', refPrefix: 'cor' },
          { keyword: 'Утверждение', refPrefix: 'prop' },
          { keyword: 'Proposition', refPrefix: 'prop' },
          { keyword: 'Аксиома' },
          { keyword: 'Axiom' },
        ],
        style: {
          colorSource: 'accent',
          customColor: '#6366f1',
          bgOpacity: 8,
          leftBorderWidth: 3,
          borderWidth: 1,
          borderOpacity: 100,
          borderColorMode: 'subtle',
          borderRadiusLeft: 0,
          borderRadiusRight: 8,
        },
      },
      {
        id: 'example',
        label: 'Пример',
        enabled: true,
        requireNumber: false,
        keywords: [
          { keyword: 'Пример', refPrefix: 'ex' },
          { keyword: 'Example', refPrefix: 'ex' },
          { keyword: 'Задача', refPrefix: 'prob' },
          { keyword: 'Problem', refPrefix: 'prob' },
        ],
        style: {
          colorSource: 'custom',
          customColor: '#10b981',
          bgOpacity: 6,
          leftBorderWidth: 3,
          borderWidth: 1,
          borderOpacity: 100,
          borderColorMode: 'subtle',
          borderRadiusLeft: 0,
          borderRadiusRight: 8,
        },
      },
    ],
    quotes: [
      {
        id: 'warning',
        label: 'Предупреждение',
        enabled: true,
        requireNumber: false,
        keywords: [
          { keyword: 'Типичная ошибка' },
          { keyword: 'Осторожно' },
        ],
        style: {
          colorSource: 'custom',
          customColor: '#f59e0b',
          bgOpacity: 8,
          leftBorderWidth: 3,
          borderWidth: 1,
          borderOpacity: 45,
          borderColorMode: 'color',
          borderRadiusLeft: 8,
          borderRadiusRight: 8,
        },
      },
      {
        id: 'history',
        label: 'Историческая справка',
        enabled: true,
        requireNumber: false,
        keywords: [
          { keyword: 'Историческая' },
          { keyword: 'Historical' },
        ],
        style: {
          colorSource: 'muted',
          customColor: '#94a3b8',
          bgOpacity: 7,
          leftBorderWidth: 3,
          borderWidth: 1,
          borderOpacity: 35,
          borderColorMode: 'color',
          borderRadiusLeft: 8,
          borderRadiusRight: 8,
        },
      },
      {
        id: 'remark',
        label: 'Замечание',
        enabled: true,
        requireNumber: false,
        keywords: [
          { keyword: 'Замечание', refPrefix: 'rem' },
          { keyword: 'Remark', refPrefix: 'rem' },
          { keyword: 'Зачем это нужно' },
          { keyword: 'Геометрический смысл' },
          { keyword: 'Физический смысл' },
          { keyword: 'Интуиция' },
        ],
        style: {
          colorSource: 'accent',
          customColor: '#6366f1',
          bgOpacity: 8,
          leftBorderWidth: 3,
          borderWidth: 1,
          borderOpacity: 32,
          borderColorMode: 'color',
          borderRadiusLeft: 8,
          borderRadiusRight: 8,
        },
      },
    ],
  };
}

export function cloneMarkdownBlocksConfig(cfg: MarkdownBlocksConfig): MarkdownBlocksConfig {
  return {
    version: 1,
    callouts: cfg.callouts.map((r) => ({
      ...r,
      keywords: r.keywords.map((k) => ({ ...k })),
      style: { ...r.style },
    })),
    quotes: cfg.quotes.map((r) => ({
      ...r,
      keywords: r.keywords.map((k) => ({ ...k })),
      style: { ...r.style },
    })),
  };
}

function normalizeStyle(raw: unknown, category: MarkdownBlockCategory): MarkdownBlockStyle {
  const obj = raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : {};
  const isQuote = category === 'quote';
  const colorSource: BlockColorSource =
    obj.colorSource === 'accent' || obj.colorSource === 'muted' || obj.colorSource === 'custom'
      ? obj.colorSource
      : isQuote
        ? 'accent'
        : 'custom';
  const borderColorMode: BlockBorderColorMode =
    obj.borderColorMode === 'subtle' || obj.borderColorMode === 'color'
      ? obj.borderColorMode
      : isQuote
        ? 'color'
        : 'subtle';
  return {
    colorSource,
    customColor: sanitizeHexColor(typeof obj.customColor === 'string' ? obj.customColor : undefined, '#6366f1'),
    bgOpacity: clamp(obj.bgOpacity, 0, 35, isQuote ? 8 : 7),
    leftBorderWidth: clamp(obj.leftBorderWidth, 0, 8, 3),
    borderWidth: clamp(obj.borderWidth, 0, 3, 1),
    borderOpacity: clamp(obj.borderOpacity, 0, 100, isQuote ? 35 : 100),
    borderColorMode,
    borderRadiusLeft: clamp(obj.borderRadiusLeft, 0, 16, isQuote ? 8 : 0),
    borderRadiusRight: clamp(obj.borderRadiusRight, 0, 16, 8),
  };
}

function normalizeKeywords(raw: unknown): MarkdownKeywordEntry[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<string>();
  const out: MarkdownKeywordEntry[] = [];
  for (const item of raw) {
    let keyword = '';
    let refPrefix: string | undefined;
    if (typeof item === 'string') {
      keyword = item.trim();
    } else if (item && typeof item === 'object') {
      const rec = item as Record<string, unknown>;
      keyword = typeof rec.keyword === 'string' ? rec.keyword.trim() : '';
      refPrefix = sanitizeRefPrefix(typeof rec.refPrefix === 'string' ? rec.refPrefix : undefined);
    }
    if (!keyword) continue;
    const key = keyword.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(refPrefix ? { keyword, refPrefix } : { keyword });
  }
  return out;
}

function normalizeRuleList(raw: unknown, category: MarkdownBlockCategory): MarkdownBlockRule[] {
  if (!Array.isArray(raw)) return [];
  const seenIds = new Set<string>();
  const out: MarkdownBlockRule[] = [];
  for (let i = 0; i < raw.length; i++) {
    const item = raw[i];
    if (!item || typeof item !== 'object') continue;
    const rec = item as Record<string, unknown>;
    const rawId = typeof rec.id === 'string' ? rec.id.trim().replace(/[^a-zA-Z0-9_-]/g, '') : '';
    let id = rawId || `${category}-${i + 1}`;
    if (seenIds.has(id)) id = `${id}-${i + 1}`;
    seenIds.add(id);

    const defaultRefPrefix = sanitizeRefPrefix(
      typeof rec.defaultRefPrefix === 'string' ? rec.defaultRefPrefix : undefined
    );
    const label = (typeof rec.label === 'string' ? rec.label.trim() : '') || id;

    out.push({
      id,
      label: label.slice(0, 60),
      enabled: typeof rec.enabled === 'boolean' ? rec.enabled : true,
      requireNumber: Boolean(rec.requireNumber),
      ...(defaultRefPrefix ? { defaultRefPrefix } : {}),
      ...(rec.isExercise ? { isExercise: true } : {}),
      keywords: normalizeKeywords(rec.keywords),
      style: normalizeStyle(rec.style, category),
    });
  }
  return out;
}

export function normalizeMarkdownBlocksConfig(raw: unknown): MarkdownBlocksConfig {
  if (!raw || typeof raw !== 'object') return defaultMarkdownBlocksConfig();
  const obj = raw as Record<string, unknown>;
  const defaults = defaultMarkdownBlocksConfig();
  return {
    version: 1,
    callouts: Array.isArray(obj.callouts) ? normalizeRuleList(obj.callouts, 'callout') : defaults.callouts,
    quotes: Array.isArray(obj.quotes) ? normalizeRuleList(obj.quotes, 'quote') : defaults.quotes,
  };
}

export function createCustomBlockRule(category: MarkdownBlockCategory, existingIds: string[]): MarkdownBlockRule {
  const used = new Set(existingIds);
  let seq = 1;
  while (used.has(`${category}-${seq}`)) seq += 1;
  const id = `${category}-${seq}`;
  return {
    id,
    label: category === 'callout' ? `Блок ${seq}` : `Цитата ${seq}`,
    enabled: true,
    requireNumber: false,
    keywords: [],
    style:
      category === 'callout'
        ? {
            colorSource: 'custom',
            customColor: '#8b5cf6',
            bgOpacity: 7,
            leftBorderWidth: 3,
            borderWidth: 1,
            borderOpacity: 100,
            borderColorMode: 'subtle',
            borderRadiusLeft: 0,
            borderRadiusRight: 8,
          }
        : {
            colorSource: 'custom',
            customColor: '#06b6d4',
            bgOpacity: 8,
            leftBorderWidth: 3,
            borderWidth: 1,
            borderOpacity: 40,
            borderColorMode: 'color',
            borderRadiusLeft: 8,
            borderRadiusRight: 8,
          },
  };
}

export function buildBlockStyleCssVars(style: MarkdownBlockStyle, category: MarkdownBlockCategory): string {
  const colorExpr =
    style.colorSource === 'accent'
      ? 'var(--accent-primary, #6366f1)'
      : style.colorSource === 'muted'
        ? 'var(--text-muted, #94a3b8)'
        : sanitizeHexColor(style.customColor, '#6366f1');

  const bgBase = category === 'callout' ? 'var(--bg-surface, transparent)' : 'transparent';
  const bgExpr =
    style.bgOpacity <= 0
      ? 'transparent'
      : `color-mix(in srgb, ${colorExpr} ${clamp(style.bgOpacity, 0, 35, 7)}%, ${bgBase})`;

  const borderW = clamp(style.borderWidth, 0, 3, 1);
  const borderOpacity = clamp(style.borderOpacity, 0, 100, category === 'quote' ? 35 : 100);
  const borderExpr =
    borderW <= 0
      ? 'transparent'
      : style.borderColorMode === 'color'
        ? `color-mix(in srgb, ${colorExpr} ${borderOpacity}%, transparent)`
        : borderOpacity >= 100
          ? 'var(--border-subtle, #1e293b)'
          : `color-mix(in srgb, var(--border-subtle, #1e293b) ${borderOpacity}%, transparent)`;

  const leftW = clamp(style.leftBorderWidth, 0, 8, 3);
  const radL = clamp(style.borderRadiusLeft, 0, 16, category === 'quote' ? 8 : 0);
  const radR = clamp(style.borderRadiusRight, 0, 16, 8);

  return [
    `--mb-color:${colorExpr}`,
    `--mb-bg:${bgExpr}`,
    `--mb-border:${borderExpr}`,
    `--mb-border-w:${borderW}px`,
    `--mb-left-w:${leftW}px`,
    `--mb-radius:${radL}px ${radR}px ${radR}px ${radL}px`,
  ].join(';');
}

interface CompiledKeywordMatcher {
  keyword: string;
  refPrefix?: string;
  calloutRe: RegExp;
  quoteRe: RegExp;
}

interface CompiledRule {
  rule: MarkdownBlockRule;
  calloutClass: string;
  quoteClass: string;
  styleCss: string;
  keywords: CompiledKeywordMatcher[];
}

export interface CompiledMarkdownBlocks {
  config: MarkdownBlocksConfig;
  callouts: CompiledRule[];
  quotes: CompiledRule[];
  matchCallout(text: string): MatchedCalloutResult | null;
  matchQuote(firstText: string): MatchedQuoteResult | null;
  calloutStyleByType(typeId: string): string;
  quoteStyleByType(typeId: string): string;
}

function compileRule(rule: MarkdownBlockRule, category: MarkdownBlockCategory): CompiledRule {
  // Match longer keywords first within the same rule so e.g. "Типичная ошибка" beats "Тип".
  const sorted = [...rule.keywords].sort((a, b) => b.keyword.length - a.keyword.length);
  const keywords: CompiledKeywordMatcher[] = sorted
    .filter((entry) => entry.keyword.trim().length > 0)
    .map((entry) => {
      const kw = entry.keyword.trim();
      const esc = escapeRegExp(kw);
      const needsBoundary = /[\p{L}\p{N}]$/u.test(kw);
      const boundary = needsBoundary ? '(?![\\p{L}\\p{N}])' : '';
      const calloutPattern = rule.requireNumber
        ? `^\\*\\*${esc}\\s+${STMT_NUM_PATTERN}`
        : `^\\*\\*${esc}${boundary}(?:\\s+${STMT_NUM_PATTERN})?`;
      const quotePattern = `^\\*\\*${esc}${boundary}(?:\\s+${STMT_NUM_PATTERN})?`;
      return {
        keyword: kw,
        refPrefix: entry.refPrefix ?? rule.defaultRefPrefix,
        calloutRe: new RegExp(calloutPattern, 'u'),
        quoteRe: new RegExp(quotePattern, 'u'),
      };
    });

  return {
    rule,
    calloutClass: LEGACY_CALLOUT_CLASSES[rule.id] ?? `is-custom-${rule.id}`,
    quoteClass: LEGACY_QUOTE_CLASSES[rule.id] ?? `is-custom-${rule.id}`,
    styleCss: buildBlockStyleCssVars(rule.style, category),
    keywords,
  };
}

export function compileMarkdownBlocks(rawConfig?: MarkdownBlocksConfig | null): CompiledMarkdownBlocks {
  const config = rawConfig ? normalizeMarkdownBlocksConfig(rawConfig) : defaultMarkdownBlocksConfig();
  const callouts = config.callouts.filter((r) => r.enabled).map((r) => compileRule(r, 'callout'));
  const quotes = config.quotes.filter((r) => r.enabled).map((r) => compileRule(r, 'quote'));

  const calloutStyleMap = new Map(callouts.map((c) => [c.rule.id, c.styleCss]));
  const quoteStyleMap = new Map(quotes.map((q) => [q.rule.id, q.styleCss]));

  return {
    config,
    callouts,
    quotes,
    matchCallout(text: string): MatchedCalloutResult | null {
      const trimmed = (text || '').trim();
      if (!trimmed.startsWith('**')) return null;
      for (const compiled of callouts) {
        for (const kw of compiled.keywords) {
          const m = kw.calloutRe.exec(trimmed);
          if (!m) continue;
          const num = m[1] ?? null;
          const ownRefKey = kw.refPrefix && num ? `${kw.refPrefix}:${num}` : null;
          return {
            rule: compiled.rule,
            calloutClass: compiled.calloutClass,
            ownRefKey,
            exerciseNum: compiled.rule.isExercise ? num : null,
            keyword: kw.keyword,
          };
        }
      }
      return null;
    },
    matchQuote(firstText: string): MatchedQuoteResult | null {
      const trimmed = (firstText || '').trim();
      if (!trimmed.startsWith('**')) return null;
      for (const compiled of quotes) {
        for (const kw of compiled.keywords) {
          const m = kw.quoteRe.exec(trimmed);
          if (!m) continue;
          const num = m[1] ?? null;
          const skipRefKey = kw.refPrefix && num ? `${kw.refPrefix}:${num}` : null;
          return {
            rule: compiled.rule,
            quoteClass: compiled.quoteClass,
            skipRefKey,
            keyword: kw.keyword,
          };
        }
      }
      return null;
    },
    calloutStyleByType(typeId: string): string {
      return calloutStyleMap.get(typeId) ?? '';
    },
    quoteStyleByType(typeId: string): string {
      return quoteStyleMap.get(typeId) ?? '';
    },
  };
}
