import type { AiProviderConfig, AiProviderPreset, AiReasoningEffort, SupportedLang } from '../types';
import {
  applyPromptPlaceholders,
  buildActionPromptFromProfile,
  getBuiltInDomainProfile,
  type AiDomainProfile,
} from './ai-domain-profiles';

export const AI_MAX_CONTEXT_MIN = 2000;
export const AI_MAX_CONTEXT_MAX = 128000;
export const AI_MAX_TOKENS_MIN = 256;
export const AI_MAX_TOKENS_MAX = 32768;

export interface AiStreamChunk {
  delta?: string;
  reasoning?: string;
  model?: string;
}

function extractTextField(raw: unknown): string {
  if (typeof raw === 'string') return raw;
  if (Array.isArray(raw)) {
    return raw
      .map((item) => {
        if (typeof item === 'string') return item;
        if (item && typeof item === 'object') {
          const rec = item as { text?: unknown; content?: unknown; summary?: unknown };
          if (typeof rec.text === 'string') return rec.text;
          if (typeof rec.content === 'string') return rec.content;
          if (typeof rec.summary === 'string') return rec.summary;
        }
        return '';
      })
      .join('');
  }
  return '';
}

// one `data:` payload of an OpenAI-style chat stream: the delta tokens of the
// first choice, reasoning deltas (reasoning_content / reasoning / reasoning_details),
// plus the model echo; a malformed payload parses to null
export function parseAiStreamPayload(raw: string): AiStreamChunk | null {
  let value: unknown;
  try {
    value = JSON.parse(raw);
  } catch {
    return null;
  }
  if (!value || typeof value !== 'object') return null;
  const obj = value as { model?: unknown; choices?: unknown };
  const choices = Array.isArray(obj.choices) ? obj.choices : [];
  const first = choices[0] as { delta?: unknown } | undefined;
  const delta =
    first && typeof first.delta === 'object' && first.delta !== null
      ? (first.delta as Record<string, unknown>)
      : null;

  const contentDelta = extractTextField(delta?.content);
  const reasoningDelta =
    extractTextField(delta?.reasoning_content) ||
    extractTextField(delta?.reasoning) ||
    extractTextField(delta?.thinking) ||
    extractTextField(delta?.reasoning_details);

  return {
    delta: contentDelta,
    reasoning: reasoningDelta,
    model: typeof obj.model === 'string' ? obj.model : '',
  };
}

// Streaming splitter for models (Ollama deepseek-r1, Qwen3, vLLM, LM Studio) that
// emit inline `<think>...</think>` or `<thinking>...</thinking>` inside delta.content.
// Partial boundary prefixes are buffered until completed or flushed.
const OPEN_TAGS = ['<think>', '<thinking>'] as const;
const CLOSE_TAGS = ['</think>', '</thinking>'] as const;
const MAX_OPEN_LEN = 10; // '<thinking>'.length

function findTrailingPartialTagLength(text: string, tags: readonly string[]): number {
  const lower = text.toLowerCase();
  const maxCheck = Math.min(text.length, Math.max(...tags.map((t) => t.length)) - 1);
  for (let len = maxCheck; len >= 1; len--) {
    const suffix = lower.slice(-len);
    if (tags.some((t) => t.startsWith(suffix))) {
      return len;
    }
  }
  return 0;
}

function findFirstTag(lower: string, tags: readonly string[]): { index: number; length: number } | null {
  let bestIdx = -1;
  let bestLen = 0;
  for (const tag of tags) {
    const idx = lower.indexOf(tag);
    if (idx !== -1 && (bestIdx === -1 || idx < bestIdx)) {
      bestIdx = idx;
      bestLen = tag.length;
    }
  }
  return bestIdx === -1 ? null : { index: bestIdx, length: bestLen };
}

export class ThinkingTagStreamParser {
  private buffer = '';
  private inThink = false;

  public push(chunk: string): { content: string; reasoning: string } {
    if (!chunk) return { content: '', reasoning: '' };
    this.buffer += chunk;
    let outContent = '';
    let outReasoning = '';

    while (this.buffer.length > 0) {
      const lower = this.buffer.toLowerCase();
      if (this.inThink) {
        const hit = findFirstTag(lower, CLOSE_TAGS);
        if (hit) {
          outReasoning += this.buffer.slice(0, hit.index);
          this.buffer = this.buffer.slice(hit.index + hit.length);
          this.inThink = false;
          continue;
        }
        const keep = findTrailingPartialTagLength(this.buffer, CLOSE_TAGS);
        const safeLen = this.buffer.length - keep;
        if (safeLen > 0) {
          outReasoning += this.buffer.slice(0, safeLen);
          this.buffer = this.buffer.slice(safeLen);
        }
        break;
      } else {
        const hit = findFirstTag(lower, OPEN_TAGS);
        if (hit) {
          outContent += this.buffer.slice(0, hit.index);
          this.buffer = this.buffer.slice(hit.index + hit.length);
          this.inThink = true;
          continue;
        }
        const keep = findTrailingPartialTagLength(this.buffer, OPEN_TAGS);
        const safeLen = Math.max(0, this.buffer.length - Math.min(keep, MAX_OPEN_LEN));
        if (safeLen > 0) {
          outContent += this.buffer.slice(0, safeLen);
          this.buffer = this.buffer.slice(safeLen);
        }
        break;
      }
    }

    return { content: outContent, reasoning: outReasoning };
  }

  public flush(): { content: string; reasoning: string } {
    if (!this.buffer) return { content: '', reasoning: '' };
    const rest = this.buffer;
    this.buffer = '';
    if (this.inThink) {
      return { content: '', reasoning: rest };
    }
    return { content: rest, reasoning: '' };
  }
}

export function splitThinkingTags(raw: string): { content: string; reasoning: string } {
  const parser = new ThinkingTagStreamParser();
  const a = parser.push(raw);
  const b = parser.flush();
  return {
    content: (a.content + b.content).trim(),
    reasoning: (a.reasoning + b.reasoning).trim(),
  };
}

export interface AiPresetDefinition {
  id: AiProviderPreset;
  defaultBaseUrl: string;
  defaultModel: string;
  suggestedModels: readonly string[];
  requiresServerKey: boolean;
}

export const AI_PROVIDER_PRESETS: readonly AiPresetDefinition[] = [
  {
    id: 'openai',
    defaultBaseUrl: 'https://api.openai.com/v1',
    defaultModel: 'gpt-4o-mini',
    suggestedModels: ['gpt-4o-mini', 'gpt-4.1-mini', 'gpt-4.1', 'o4-mini', 'o3-mini'],
    requiresServerKey: true,
  },
  {
    id: 'openrouter',
    defaultBaseUrl: 'https://openrouter.ai/api/v1',
    defaultModel: 'openai/gpt-4o-mini',
    suggestedModels: [
      'openai/gpt-4o-mini',
      'anthropic/claude-sonnet-4',
      'deepseek/deepseek-r1',
      'google/gemini-2.5-flash',
      'qwen/qwen-2.5-72b-instruct',
    ],
    requiresServerKey: true,
  },
  {
    id: 'deepseek',
    defaultBaseUrl: 'https://api.deepseek.com/v1',
    defaultModel: 'deepseek-reasoner',
    suggestedModels: ['deepseek-reasoner', 'deepseek-chat'],
    requiresServerKey: true,
  },
  {
    id: 'gemini',
    defaultBaseUrl: 'https://generativelanguage.googleapis.com/v1beta/openai',
    defaultModel: 'gemini-2.5-flash',
    suggestedModels: ['gemini-2.5-flash', 'gemini-2.5-pro'],
    requiresServerKey: true,
  },
  {
    id: 'groq',
    defaultBaseUrl: 'https://api.groq.com/openai/v1',
    defaultModel: 'llama-3.3-70b-versatile',
    suggestedModels: ['llama-3.3-70b-versatile', 'deepseek-r1-distill-llama-70b', 'qwen-qwq-32b'],
    requiresServerKey: true,
  },
  {
    id: 'ollama',
    defaultBaseUrl: 'http://localhost:11434/v1',
    defaultModel: 'llama3.2',
    suggestedModels: ['qwen3:8b', 'deepseek-r1:8b', 'deepseek-r1:14b', 'qwen2.5:14b', 'llama3.2'],
    requiresServerKey: false,
  },
  {
    id: 'lmstudio',
    defaultBaseUrl: 'http://localhost:1234/v1',
    defaultModel: 'local-model',
    suggestedModels: ['local-model'],
    requiresServerKey: false,
  },
  {
    id: 'custom',
    defaultBaseUrl: '',
    defaultModel: '',
    suggestedModels: [],
    requiresServerKey: true,
  },
];

export interface AiServerStatus {
  checked: boolean;
  proxyAvailable: boolean;
  hasServerKey: boolean;
  keySource?: 'settings' | 'env' | 'none';
  canEditKey?: boolean;
  defaultBaseUrl: string;
  defaultModel: string;
}

export type AiReadinessState =
  | 'ready'
  | 'unconfigured'
  | 'invalid-url'
  | 'missing-key'
  | 'proxy-unavailable';

export type AiQuickActionId =
  | 'summarize'
  | 'concepts'
  | 'explain'
  | 'questions'
  | 'verify'
  | 'continue'
  | 'rewrite'
  | 'formatLatex'
  | 'generate'
  | (string & {});
export type AiContextScope = 'document' | 'selection';

export interface AiChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  reasoning?: string;
  durationMs?: number;
  action?: AiQuickActionId;
  scope?: AiContextScope;
  model?: string;
  isNotice?: boolean;
  // names of the files attached to this message, shown as chips (the payloads
  // live only in the drawer session, never in the persisted thread)
  attachmentNames?: string[];
  createdAt: number;
}

// one external file added to the assistant's context: a text document is
// inlined into the system prompt, an image is sent as a multimodal part
export interface AiAttachment {
  id: string;
  name: string;
  kind: 'text' | 'image';
  mime: string;
  size: number;
  text?: string;
  dataUrl?: string;
}

// OpenAI-style message content parts: plain text or an image by data URL
export type AiContentPart =
  | { type: 'text'; text: string }
  | { type: 'image_url'; image_url: { url: string } };

export const EMPTY_AI_SERVER_STATUS: AiServerStatus = {
  checked: false,
  proxyAvailable: true,
  hasServerKey: false,
  defaultBaseUrl: '',
  defaultModel: '',
};

export function normalizeAiBaseUrl(raw: string): string {
  const trimmed = String(raw || '').trim();
  if (!trimmed) return '';
  let out = trimmed.replace(/\/+$/, '');
  out = out.replace(/\/chat\/completions$/i, '');
  out = out.replace(/\/models$/i, '');
  return out.replace(/\/+$/, '');
}

export function isLocalAiEndpoint(rawUrl: string): boolean {
  const normalized = normalizeAiBaseUrl(rawUrl);
  if (!normalized) return false;
  try {
    const parsed = new URL(normalized);
    const host = parsed.hostname.toLowerCase().replace(/^\[|\]$/g, '');
    return host === 'localhost' || host === '127.0.0.1' || host === '::1';
  } catch {
    return false;
  }
}

export function isValidAiEndpointFormat(rawUrl: string): boolean {
  const normalized = normalizeAiBaseUrl(rawUrl);
  if (!normalized) return false;
  try {
    const parsed = new URL(normalized);
    if (parsed.username || parsed.password) return false;
    const host = parsed.hostname.toLowerCase().replace(/^\[|\]$/g, '');
    if (!host) return false;
    const isLocal = host === 'localhost' || host === '127.0.0.1' || host === '::1';
    if (parsed.protocol === 'https:') return true;
    if (parsed.protocol === 'http:' && isLocal) return true;
    return false;
  } catch {
    return false;
  }
}

export interface EffectiveAiConfig {
  baseUrl: string;
  model: string;
  temperature: number;
  maxContextChars: number;
  maxTokens: number;
  reasoningEffort: AiReasoningEffort;
  showThinking: boolean;
  systemPromptExtra: string;
  isLocal: boolean;
}

export function resolveEffectiveAiConfig(
  config: AiProviderConfig,
  server?: Partial<AiServerStatus> | null
): EffectiveAiConfig {
  const baseUrl = normalizeAiBaseUrl(config.baseUrl || server?.defaultBaseUrl || '');
  const model = String(config.model || server?.defaultModel || '').trim();
  const temperature = Number.isFinite(config.temperature)
    ? Math.round(Math.max(0, Math.min(1.5, config.temperature)) * 100) / 100
    : 0.3;
  const maxContextChars = Number.isFinite(config.maxContextChars)
    ? Math.max(AI_MAX_CONTEXT_MIN, Math.min(AI_MAX_CONTEXT_MAX, Math.round(config.maxContextChars)))
    : 24000;
  const maxTokens =
    config.maxTokens === 0
      ? 0
      : Number.isFinite(config.maxTokens)
        ? Math.max(AI_MAX_TOKENS_MIN, Math.min(AI_MAX_TOKENS_MAX, Math.round(config.maxTokens)))
        : 8192;
  const rawEffort = config.reasoningEffort;
  const reasoningEffort: AiReasoningEffort =
    rawEffort === 'low' || rawEffort === 'medium' || rawEffort === 'high' ? rawEffort : 'auto';
  const showThinking = typeof config.showThinking === 'boolean' ? config.showThinking : true;
  const systemPromptExtra = typeof config.systemPromptExtra === 'string' ? config.systemPromptExtra.trim() : '';

  return {
    baseUrl,
    model,
    temperature,
    maxContextChars,
    maxTokens,
    reasoningEffort,
    showThinking,
    systemPromptExtra,
    isLocal: isLocalAiEndpoint(baseUrl),
  };
}

export function getAiReadiness(
  config: AiProviderConfig,
  server?: Partial<AiServerStatus> | null
): AiReadinessState {
  if (server && server.checked && server.proxyAvailable === false) {
    return 'proxy-unavailable';
  }
  const eff = resolveEffectiveAiConfig(config, server);
  if (!eff.baseUrl || !eff.model) {
    return 'unconfigured';
  }
  if (!isValidAiEndpointFormat(eff.baseUrl)) {
    return 'invalid-url';
  }
  if (!eff.isLocal && server?.checked && !server.hasServerKey) {
    return 'missing-key';
  }
  return 'ready';
}

export function truncateContextText(
  raw: string,
  maxChars: number
): { text: string; truncated: boolean } {
  const cleaned = String(raw || '')
    .replace(/\r\n/g, '\n')
    .replace(/\n{4,}/g, '\n\n\n')
    .trim();
  if (!cleaned || cleaned.length <= maxChars) {
    return { text: cleaned, truncated: false };
  }
  const slice = cleaned.slice(0, maxChars);
  const lastBreak = Math.max(slice.lastIndexOf('\n\n'), slice.lastIndexOf('. '));
  const cut = lastBreak > maxChars * 0.65 ? slice.slice(0, lastBreak + 1) : slice;
  return { text: cut.trim(), truncated: true };
}

export interface AiContextStats {
  rawChars: number;
  usedChars: number;
  truncated: boolean;
  approxTokens: number;
}

export function estimateAiContextStats(raw: string, maxChars: number): AiContextStats {
  const cleaned = String(raw || '')
    .replace(/\r\n/g, '\n')
    .replace(/\n{4,}/g, '\n\n\n')
    .trim();
  if (!cleaned) {
    return { rawChars: 0, usedChars: 0, truncated: false, approxTokens: 0 };
  }
  const { text, truncated } = truncateContextText(cleaned, maxChars);
  return {
    rawChars: cleaned.length,
    usedChars: text.length,
    truncated,
    approxTokens: Math.max(1, Math.round(text.length / 3.5)),
  };
}

export function buildAiSystemPrompt(opts: {
  language: SupportedLang;
  documentTitle?: string;
  scope: AiContextScope;
  contextText: string;
  maxContextChars: number;
  extraInstructions?: string;
  editing?: boolean;
  domainProfile?: AiDomainProfile;
}): string {
  const isRu = opts.language !== 'en';
  const title = (opts.documentTitle || '').trim();
  const extra = (opts.extraInstructions || '').trim();
  const isEditing = Boolean(opts.editing);
  const profile = opts.domainProfile ?? getBuiltInDomainProfile('math', opts.language);
  const { text, truncated } = truncateContextText(opts.contextText, opts.maxContextChars);

  const appendExtra = (parts: string[]) => {
    if (extra) {
      parts.push(
        isRu
          ? `Дополнительные указания пользователя:\n${extra}`
          : `Additional user instructions:\n${extra}`
      );
    }
    return parts;
  };

  if (!text) {
    if (isEditing) {
      const base = applyPromptPlaceholders(
        profile.systemPrompts.editorEmpty || getBuiltInDomainProfile('math', opts.language).systemPrompts.editorEmpty,
        { documentTitle: title, language: opts.language }
      ).trim();
      return appendExtra([
        base,
        isRu
          ? title
            ? `Сейчас открыт черновик документа «${title}».`
            : 'Сейчас документ пока пуст.'
          : title
            ? `Active draft document: "${title}".`
            : 'The document is currently empty.',
      ]).join('\n\n');
    }

    const base = applyPromptPlaceholders(
      profile.systemPrompts.readerEmpty || getBuiltInDomainProfile('math', opts.language).systemPrompts.readerEmpty,
      { documentTitle: title, language: opts.language }
    ).trim();
    return appendExtra([base]).join('\n\n');
  }

  const scopeLabelRu = opts.scope === 'selection' ? 'выделенный фрагмент документа' : 'текст открытого документа';
  const scopeLabelEn = opts.scope === 'selection' ? 'selected excerpt from the document' : 'active document text';
  const truncNoteRu = truncated ? ' (текст сокращён по лимиту контекста)' : '';
  const truncNoteEn = truncated ? ' (truncated to context limit)' : '';
  const fallbackSys = getBuiltInDomainProfile('math', opts.language).systemPrompts;
  const rawRole = isEditing
    ? profile.systemPrompts.editorWithDoc || fallbackSys.editorWithDoc
    : profile.systemPrompts.readerWithDoc || fallbackSys.readerWithDoc;
  const roleBlock = applyPromptPlaceholders(rawRole, {
    documentTitle: title,
    scope: isRu ? scopeLabelRu : scopeLabelEn,
    language: opts.language,
  }).trim();

  if (isRu) {
    return appendExtra([
      roleBlock,
      title ? `Документ: «${title}» (${scopeLabelRu}${truncNoteRu}).` : `Контекст (${scopeLabelRu}${truncNoteRu}).`,
      '```markdown\n' + text + '\n```',
    ]).join('\n\n');
  }

  return appendExtra([
    roleBlock,
    title ? `Document: "${title}" (${scopeLabelEn}${truncNoteEn}).` : `Context (${scopeLabelEn}${truncNoteEn}).`,
    '```markdown\n' + text + '\n```',
  ]).join('\n\n');
}

// Text attachments become labeled sections appended to the context; the
// headers follow the UI language so the model sees familiar markers
export function buildAiAttachmentSections(
  attachments: readonly AiAttachment[],
  language: SupportedLang
): string {
  const isRu = language !== 'en';
  const parts: string[] = [];
  for (const att of attachments) {
    if (att.kind !== 'text' || !att.text) continue;
    const header = isRu ? `[Вложение: ${att.name}]` : `[Attachment: ${att.name}]`;
    parts.push(`${header}\n${att.text}`);
  }
  return parts.join('\n\n');
}

// A user message with image attachments becomes multimodal content: the prompt
// text first, then one image_url part per image (data URLs)
export function buildAiUserMessageContent(
  prompt: string,
  images: readonly AiAttachment[]
): string | AiContentPart[] {
  if (!images.length) return prompt;
  const parts: AiContentPart[] = [{ type: 'text', text: prompt }];
  for (const att of images) {
    if (att.kind === 'image' && att.dataUrl) {
      parts.push({ type: 'image_url', image_url: { url: att.dataUrl } });
    }
  }
  return parts;
}

export function buildAiQuickActionPrompt(
  action: AiQuickActionId,
  opts: {
    language: SupportedLang;
    scope: AiContextScope;
    documentTitle?: string;
    domainProfile?: AiDomainProfile;
  }
): string {
  const fromProfile = opts.domainProfile?.quickActions.find((a) => a.id === action);
  if (fromProfile && fromProfile.promptTemplate.trim()) {
    return buildActionPromptFromProfile(fromProfile, opts);
  }
  const mathFallback = getBuiltInDomainProfile('math', opts.language).quickActions.find(
    (a) => a.id === action
  );
  if (mathFallback) {
    return buildActionPromptFromProfile(mathFallback, opts);
  }
  const isRu = opts.language !== 'en';
  return isRu
    ? `Выполни задачу «${action}» для ${opts.scope === 'selection' ? 'выделенного фрагмента' : 'открытого документа'}.`
    : `Perform the task "${action}" on the ${opts.scope === 'selection' ? 'selected excerpt' : 'open document'}.`;
}

export type AiRewriteGoal = 'polish' | 'latex' | 'rigor' | 'concise' | 'custom' | (string & {});

// translation target languages: the native names go into the prompt as-is
// (models follow native names best) and the picker shows them unchanged
export const TRANSLATE_LANGUAGES: Array<{ code: string; label: string }> = [
  { code: 'en', label: 'English' },
  { code: 'ru', label: 'Русский' },
  { code: 'de', label: 'Deutsch' },
  { code: 'fr', label: 'Français' },
  { code: 'es', label: 'Español' },
  { code: 'it', label: 'Italiano' },
  { code: 'zh', label: '中文' },
  { code: 'ja', label: '日本語' },
];

export function translateLanguageLabel(code: string): string {
  return TRANSLATE_LANGUAGES.find((lang) => lang.code === code)?.label ?? String(code || '');
}

// the last translation target, remembered between runs
const STORAGE_KEY_TRANSLATE_LANG = 'matanviewer_translate_lang_v1';

export function readStoredTranslateLang(fallback: string): string {
  if (typeof localStorage === 'undefined') return fallback;
  try {
    const stored = localStorage.getItem(STORAGE_KEY_TRANSLATE_LANG);
    return stored && TRANSLATE_LANGUAGES.some((lang) => lang.code === stored) ? stored : fallback;
  } catch {
    return fallback;
  }
}

export function writeStoredTranslateLang(code: string): void {
  if (typeof localStorage === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY_TRANSLATE_LANG, code);
  } catch {
    // ignore storage errors
  }
}

export function stripOuterMarkdownFence(raw: string, original = ''): string {
  const trimmed = String(raw || '').trim();
  if (!trimmed) return '';
  // If original fragment itself starts with a fenced block, keep fences as-is.
  if (/^\s*```/.test(original)) {
    return trimmed;
  }
  const match = /^```(?:markdown|md|latex|tex|text)?\s*\r?\n([\s\S]*?)\r?\n```\s*$/i.exec(trimmed);
  if (match) {
    return match[1].trim();
  }
  return trimmed;
}

export function buildRewriteDiffSystemPrompt(opts: {
  language: SupportedLang;
  documentTitle?: string;
  documentContext?: string;
  goal: AiRewriteGoal;
  customInstruction?: string;
  maxContextChars: number;
  extraInstructions?: string;
  translateTo?: string;
  domainProfile?: AiDomainProfile;
}): string {
  const isRu = opts.language !== 'en';
  const title = (opts.documentTitle || '').trim();
  const extra = (opts.extraInstructions || '').trim();
  const custom = (opts.customInstruction || '').trim();
  const translateTo = (opts.translateTo || '').trim();
  const translateLabel = translateTo ? translateLanguageLabel(translateTo) : '';
  const mathFallback = getBuiltInDomainProfile('math', opts.language);
  const profile = opts.domainProfile ?? mathFallback;
  const { text: docCtx, truncated } = truncateContextText(
    opts.documentContext || '',
    Math.min(opts.maxContextChars, 12000)
  );

  const profileGoal =
    opts.goal !== 'custom'
      ? profile.rewriteGoals.find((g) => g.id === opts.goal)?.instruction?.trim()
      : '';
  const fallbackGoal =
    opts.goal !== 'custom'
      ? mathFallback.rewriteGoals.find((g) => g.id === opts.goal)?.instruction?.trim()
      : '';

  const goalRuleRu = translateTo
    ? `Главная цель: перевести фрагмент на язык «${translateLabel}», сохранив математический смысл, формулы и обозначения.`
    : opts.goal === 'custom'
      ? 'Главная цель: точно выполнить указание пользователя к этому фрагменту, сохранив стиль и обозначения документа.'
      : profileGoal ||
        fallbackGoal ||
        'Главная цель: улучшить стиль, ясность формулировок и точность изложения, сохранив смысл и структуру.';

  const goalRuleEn = translateTo
    ? `Primary goal: translate the excerpt into ${translateLabel}, preserving the mathematical meaning, formulas, and notation.`
    : opts.goal === 'custom'
      ? 'Primary goal: apply the user’s specific revision instruction accurately while keeping notation consistent.'
      : profileGoal ||
        fallbackGoal ||
        'Primary goal: polish clarity, style, and accuracy while preserving meaning and structure.';

  const editorRole =
    (profile.systemPrompts.rewriteEditorRole || '').trim() ||
    mathFallback.systemPrompts.rewriteEditorRole;

  const parts: string[] = isRu
    ? [
        editorRole,
        translateTo
          ? `Задача: перевести выделенный фрагмент на язык «${translateLabel}» для сравнения по строкам (Diff-предпросмотр) и прямой замены в редакторе.`
          : 'Задача: предложить улучшенную версию выделенного фрагмента для сравнения по строкам (Diff-предпросмотр) и прямой замены в редакторе.',
        goalRuleRu,
        [
          'Строгие правила формата:',
          '- Верни ТОЛЬКО готовый исправленный фрагмент в Markdown + LaTeX.',
          '- Не добавляй вступлений («Вот улучшенный вариант:»), пояснений после текста или обрамления всего ответа в ```markdown ... ``` (если только сам исходный фрагмент не является блоком кода).',
          translateTo
            ? '- Формулы LaTeX ($...$ и $$...$$), обозначения, нумерацию и разметку Markdown сохрани без изменений — переводи только текст.'
            : '- Сохраняй принятые в документе обозначения, язык текста и уровень нумерации.',
        ].join('\n'),
      ]
    : [
        editorRole,
        translateTo
          ? `Task: translate the provided excerpt into ${translateLabel} for side-by-side Diff comparison and direct in-editor replacement.`
          : 'Task: produce an improved version of the provided excerpt for side-by-side Diff comparison and direct in-editor replacement.',
        goalRuleEn,
        [
          'Strict output format rules:',
          '- Return ONLY the revised Markdown + LaTeX fragment.',
          '- Do NOT add conversational preambles, post-notes, or wrap the entire reply in ```markdown ... ``` (unless the input fragment itself is a fenced code block).',
          translateTo
            ? '- Keep LaTeX math ($...$ and $$...$$), notation, numbering, and Markdown structure unchanged — translate only the prose.'
            : '- Preserve the document’s existing notation, language, and numbering conventions.',
        ].join('\n'),
      ];

  if (custom) {
    parts.push(isRu ? `Пожелание пользователя: ${custom}` : `User revision request: ${custom}`);
  }
  if (extra) {
    parts.push(
      isRu ? `Дополнительные инструкции:\n${extra}` : `Additional guidelines:\n${extra}`
    );
  }
  if (docCtx) {
    const label = isRu
      ? title
        ? `Контекст документа «${title}»${truncated ? ' (фрагмент контекста)' : ''} для согласованности обозначений:`
        : `Контекст документа${truncated ? ' (фрагмент контекста)' : ''} для согласованности обозначений:`
      : title
        ? `Document context "${title}"${truncated ? ' (excerpt)' : ''} for notation consistency:`
        : `Document context${truncated ? ' (excerpt)' : ''} for notation consistency:`;
    parts.push(`${label}\n\`\`\`markdown\n${docCtx}\n\`\`\``);
  }

  return parts.join('\n\n');
}

export function buildRewriteDiffUserPrompt(opts: {
  language: SupportedLang;
  selectedText: string;
  goal: AiRewriteGoal;
  customInstruction?: string;
  translateTo?: string;
}): string {
  const isRu = opts.language !== 'en';
  const custom = (opts.customInstruction || '').trim();
  const translateTo = (opts.translateTo || '').trim();
  const translateLabel = translateTo ? translateLanguageLabel(translateTo) : '';
  const header = isRu
    ? translateTo
      ? `Переведи следующий фрагмент на язык «${translateLabel}». Формулы LaTeX и разметку Markdown не меняй. Верни только переведённый фрагмент:`
      : custom
        ? `Отредактируй следующий фрагмент с учётом пожелания («${custom}»). Верни только итоговый фрагмент:`
        : 'Предложи улучшенную версию следующего фрагмента. Верни только итоговый фрагмент без комментариев:'
    : translateTo
      ? `Translate the following excerpt into ${translateLabel}. Keep LaTeX math and Markdown structure unchanged. Return only the translated fragment:`
      : custom
        ? `Revise the following excerpt according to the instruction ("${custom}"). Return only the revised fragment:`
        : 'Propose an improved version of the following excerpt. Return only the revised fragment without commentary:';

  return `${header}\n\n<fragment>\n${opts.selectedText}\n</fragment>`;
}

export function getPresetDefinition(id: AiProviderPreset): AiPresetDefinition {
  return AI_PROVIDER_PRESETS.find((p) => p.id === id) ?? AI_PROVIDER_PRESETS[0];
}

// Persistent per-document thread store in localStorage (LRU capped)
const STORAGE_KEY_AI_THREADS = 'matanviewer_ai_threads_v1';
const MAX_STORED_THREADS = 20;
const MAX_MESSAGES_PER_THREAD = 30;

interface StoredAiThreadMap {
  order: string[];
  threads: Record<string, AiChatMessage[]>;
}

function readStoredThreadMap(): StoredAiThreadMap {
  if (typeof localStorage === 'undefined') return { order: [], threads: {} };
  try {
    const raw = localStorage.getItem(STORAGE_KEY_AI_THREADS);
    if (!raw) return { order: [], threads: {} };
    const parsed = JSON.parse(raw) as Partial<StoredAiThreadMap> | null;
    if (!parsed || typeof parsed !== 'object') return { order: [], threads: {} };
    const order = Array.isArray(parsed.order) ? parsed.order.filter((k) => typeof k === 'string') : [];
    const threads = parsed.threads && typeof parsed.threads === 'object' ? parsed.threads : {};
    return { order, threads };
  } catch {
    return { order: [], threads: {} };
  }
}

function writeStoredThreadMap(map: StoredAiThreadMap): void {
  if (typeof localStorage === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY_AI_THREADS, JSON.stringify(map));
  } catch {
    // quota or unavailable
  }
}

export function loadStoredAiThread(threadKey: string): AiChatMessage[] {
  const map = readStoredThreadMap();
  const list = map.threads[threadKey];
  if (!Array.isArray(list)) return [];
  return list.filter(
    (m) =>
      m &&
      (m.role === 'user' || m.role === 'assistant') &&
      typeof m.content === 'string' &&
      !m.isNotice
  );
}

export function saveStoredAiThread(threadKey: string, messages: AiChatMessage[]): void {
  const map = readStoredThreadMap();
  const persistable = messages
    .filter((m) => !m.isNotice && (m.content.trim() || (m.reasoning && m.reasoning.trim())))
    .slice(-MAX_MESSAGES_PER_THREAD)
    .map((m) => ({
      ...m,
      content: m.content.slice(0, 64000),
      reasoning: m.reasoning ? m.reasoning.slice(0, 64000) : undefined,
    }));

  const nextOrder = map.order.filter((k) => k !== threadKey);
  if (persistable.length === 0) {
    delete map.threads[threadKey];
  } else {
    map.threads[threadKey] = persistable;
    nextOrder.push(threadKey);
  }
  while (nextOrder.length > MAX_STORED_THREADS) {
    const oldest = nextOrder.shift();
    if (oldest) delete map.threads[oldest];
  }
  map.order = nextOrder;
  writeStoredThreadMap(map);
}

export interface AiContextFragment {
  id: string;
  text: string;
  line: number | null;
}

export interface AppendAiContextResult {
  fragments: AiContextFragment[];
  added: boolean;
}

export function appendAiContextFragment(
  existing: readonly AiContextFragment[],
  rawText: string,
  line?: number | null
): AppendAiContextResult {
  const trimmed = rawText.trim();
  if (!trimmed) {
    return { fragments: [...existing], added: false };
  }
  const already = existing.some((f) => f.text.trim() === trimmed);
  if (already) {
    return { fragments: [...existing], added: false };
  }
  const normalizedLine = typeof line === 'number' && line > 0 ? line : null;
  const fragment: AiContextFragment = {
    id: `ctx-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    text: trimmed,
    line: normalizedLine,
  };
  return { fragments: [...existing, fragment], added: true };
}

export function removeAiContextFragment(
  existing: readonly AiContextFragment[],
  id: string
): AiContextFragment[] {
  return existing.filter((f) => f.id !== id);
}

export function formatAiContextFragments(
  fragments: readonly AiContextFragment[]
): string {
  const clean = fragments
    .map((f) => ({ ...f, text: f.text.trim() }))
    .filter((f) => f.text.length > 0);
  if (clean.length === 0) return '';
  if (clean.length === 1) return clean[0].text;
  return clean.map((f) => f.text).join('\n\n---\n\n');
}

