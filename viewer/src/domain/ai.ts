import type { AiProviderConfig, AiProviderPreset, AiReasoningEffort, SupportedLang } from '../types';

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
  | 'generate';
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
}): string {
  const isRu = opts.language !== 'en';
  const title = (opts.documentTitle || '').trim();
  const extra = (opts.extraInstructions || '').trim();
  const isEditing = Boolean(opts.editing);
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
      return appendExtra(
        isRu
          ? [
              'Ты — внимательный и точный соавтор математических и технических Markdown-документов в Matan Viewer.',
              'Помогай писать, редактировать и оформлять текст на русском языке: формулы записывай в LaTeX ($...$ и $$...$$), выдавай готовый к вставке Markdown без лишнего вступления.',
              title ? `Сейчас открыт черновик документа «${title}».` : 'Сейчас документ пока пуст.',
            ]
          : [
              'You are a careful, rigorous co-author for mathematical and technical Markdown documents in Matan Viewer.',
              'Help write, edit, and format text in English with clean LaTeX math ($...$ inline, $$...$$ display), outputting copy-ready Markdown without unnecessary preamble.',
              title ? `Active draft document: "${title}".` : 'The document is currently empty.',
            ]
      ).join('\n\n');
    }

    return appendExtra(
      isRu
        ? [
            'Ты — внимательный и точный помощник по изучению математики и технических текстов в приложении Matan Viewer.',
            'Отвечай на русском языке чётко и структурированно. Формулы записывай в LaTeX: $...$ для строчных и $$...$$ для выносных формул.',
            'Сейчас документ не открыт, поэтому отвечай на общие вопросы пользователя, честно предупреждая, если нужен текст конкретной главы.',
          ]
        : [
            'You are a careful, clear study assistant in Matan Viewer for mathematics and technical reading.',
            'Answer clearly in English with well-structured formatting and LaTeX math ($...$ inline, $$...$$ display).',
            'No document is currently open, so answer general questions and let the user know if a specific chapter text is needed.',
          ]
    ).join('\n\n');
  }

  const scopeLabelRu = opts.scope === 'selection' ? 'выделенный фрагмент документа' : 'текст открытого документа';
  const scopeLabelEn = opts.scope === 'selection' ? 'selected excerpt from the document' : 'active document text';
  const truncNoteRu = truncated ? ' (текст сокращён по лимиту контекста)' : '';
  const truncNoteEn = truncated ? ' (truncated to context limit)' : '';

  if (isRu) {
    return appendExtra([
      isEditing
        ? 'Ты — внимательный и точный соавтор и редактор математических и технических Markdown-документов в Matan Viewer.'
        : 'Ты — внимательный и точный научный помощник для чтения и разбора текстов в Matan Viewer.',
      'Правила ответа:',
      ...(isEditing
        ? [
            '- Пользователь прямо сейчас редактирует документ. Отдавай готовый, аккуратный Markdown с формулами в LaTeX ($...$ и $$...$$), который можно сразу вставить в текст.',
            '- Сохраняй принятые в документе обозначения, стиль изложения и математическую строгость; не добавляй лишних вводных фраз, если просят дописать или переписать фрагмент.',
            '- Если просят проверить текст или ответить на вопрос — кратко укажи замечания и при необходимости предложи исправленный фрагмент.',
          ]
        : [
            '- Отвечай на русском языке, кратко и по существу, сохраняя математическую строгость.',
            '- Используй Markdown и LaTeX ($...$ и $$...$$) для определений, формул и доказательств.',
            '- Опирайся прежде всего на приведённый ниже контекст. Если в тексте нет ответа на вопрос, прямо скажи об этом и отдели факт из текста от общего пояснения.',
          ]),
      title ? `Документ: «${title}» (${scopeLabelRu}${truncNoteRu}).` : `Контекст (${scopeLabelRu}${truncNoteRu}).`,
      '```markdown\n' + text + '\n```',
    ]).join('\n\n');
  }

  return appendExtra([
    isEditing
      ? 'You are a careful, rigorous co-author and technical editor for Markdown documents in Matan Viewer.'
      : 'You are a careful, rigorous study assistant for reading and analyzing documents in Matan Viewer.',
    'Guidelines:',
    ...(isEditing
      ? [
          '- The user is actively editing this document. Output clean, copy-ready Markdown with LaTeX math ($...$ inline, $$...$$ display) ready to insert or replace in the editor.',
          '- Preserve the document’s existing notation, tone, and mathematical rigor; avoid unnecessary preamble when drafting or rewriting.',
          '- When reviewing or answering a question, concisely note issues and provide corrected Markdown where helpful.',
        ]
      : [
          '- Answer clearly in English while preserving mathematical precision.',
          '- Use Markdown and LaTeX ($...$ inline, $$...$$ display) for definitions, formulas, and steps.',
          '- Ground your answer primarily in the provided context. If something is missing from the excerpt, state that explicitly.',
        ]),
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
  opts: { language: SupportedLang; scope: AiContextScope }
): string {
  const isRu = opts.language !== 'en';
  const targetRu = opts.scope === 'selection' ? 'выделенного фрагмента' : 'открытого документа';
  const targetEn = opts.scope === 'selection' ? 'selected excerpt' : 'open document';

  if (isRu) {
    switch (action) {
      case 'summarize':
        return `Сделай структурированное краткое содержание (конспект) ${targetRu}: главная тема, ключевые выводы и логика изложения.`;
      case 'concepts':
        return `Выдели ключевые определения, теоремы, обозначения и основные формулы из ${targetRu} в виде удобной шпаргалки.`;
      case 'explain':
        return `Объясни суть ${targetRu} простым и понятным языком: интуитивная идея, смысл формул и логика доказательства или шагов.`;
      case 'questions':
        return `Составь 4–5 вопросов для самопроверки по ${targetRu} (от базового понимания к тонким деталям) и добавь краткие ориентиры для ответа.`;
      case 'verify':
        return `Проверь строгость и корректность рассуждений, формул и выкладок в ${targetRu}: отметь скрытые предположения, граничные случаи, возможные опечатки и места, которые стоит обосновать подробнее.`;
      case 'continue':
        return `Органично продолжь ${opts.scope === 'selection' ? 'выделенный фрагмент' : 'текущий текст'}: допиши следующий логический абзац, шаг доказательства или переход, сохраняя стиль, обозначения и разметку Markdown + LaTeX.`;
      case 'rewrite':
        return `Перепиши и улучши ${opts.scope === 'selection' ? 'выделенный фрагмент' : 'текст документа'}: сделай формулировки яснее, точнее и академически чище, сохранив смысл, математическую строгость и оформление LaTeX. Верни готовый Markdown-текст.`;
      case 'formatLatex':
        return `Оформи ${opts.scope === 'selection' ? 'выделенный фрагмент' : 'текст документа'} в чистый Markdown + LaTeX ($...$ и $$...$$): поправь формулы, списки, заголовки и блоки определений/теорем, ничего не потеряв по смыслу.`;
      case 'generate':
        return `На основе ${targetRu} предложи и напиши готовый учебный фрагмент (пример с подробным решением, упражнение или структурированный блок по теме) в чистом Markdown + LaTeX.`;
    }
  }

  switch (action) {
    case 'summarize':
      return `Provide a structured summary of the ${targetEn}: main thesis, key takeaways, and logical progression.`;
    case 'concepts':
      return `Extract the key definitions, theorems, notation, and core formulas from the ${targetEn} as a clean study sheet.`;
    case 'explain':
      return `Explain the ${targetEn} clearly: intuitive idea, meaning of the formulas, and step-by-step reasoning.`;
    case 'questions':
      return `Create 4–5 self-check questions on the ${targetEn} (from intuition to subtle details), each with a brief answer hint.`;
    case 'verify':
      return `Review the mathematical rigor of the ${targetEn}: check steps, edge cases, implicit assumptions, notation consistency, and potential typos or gaps.`;
    case 'continue':
      return `Continue the ${opts.scope === 'selection' ? 'selected excerpt' : 'current text'} seamlessly: write the next paragraph, proof step, or transition while preserving notation, tone, and Markdown + LaTeX formatting.`;
    case 'rewrite':
      return `Rewrite and polish the ${opts.scope === 'selection' ? 'selected excerpt' : 'document text'} for clarity, flow, and mathematical precision while keeping the notation and LaTeX formatting intact. Output clean ready-to-paste Markdown.`;
    case 'formatLatex':
      return `Clean up and format the ${opts.scope === 'selection' ? 'selected excerpt' : 'document text'} into neat Markdown + LaTeX ($...$ inline, $$...$$ display), fixing broken math syntax, lists, headings, and theorem/definition blocks without losing meaning.`;
    case 'generate':
      return `Based on the ${targetEn}, draft a useful new Markdown + LaTeX section or worked example (with a clear problem statement and step-by-step solution).`;
  }
}

export type AiRewriteGoal = 'polish' | 'latex' | 'rigor' | 'concise' | 'custom';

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
}): string {
  const isRu = opts.language !== 'en';
  const title = (opts.documentTitle || '').trim();
  const extra = (opts.extraInstructions || '').trim();
  const custom = (opts.customInstruction || '').trim();
  const translateTo = (opts.translateTo || '').trim();
  const translateLabel = translateTo ? translateLanguageLabel(translateTo) : '';
  const { text: docCtx, truncated } = truncateContextText(
    opts.documentContext || '',
    Math.min(opts.maxContextChars, 12000)
  );

  const goalRuleRu = translateTo
    ? `Главная цель: перевести фрагмент на язык «${translateLabel}», сохранив математический смысл, формулы и обозначения.`
    : opts.goal === 'latex'
      ? 'Главная цель: привести разметку к чистому Markdown и аккуратному LaTeX ($...$ и $$...$$), поправить синтаксис формул, списков и теорем/определений.'
      : opts.goal === 'rigor'
        ? 'Главная цель: проверить математическую строгость, выявить и исправить скрытые предположения, граничные случаи, логические скачки, неточности и опечатки в доказательстве или формулировке.'
        : opts.goal === 'concise'
          ? 'Главная цель: сделать изложение более сжатым, ёмким и ясным без потери математической точности и важных обозначений.'
          : opts.goal === 'custom'
            ? 'Главная цель: точно выполнить указание пользователя к этому фрагменту, сохранив стиль и обозначения документа.'
            : 'Главная цель: улучшить академический стиль, ясность формулировок и плавность переходов, сохранив точный смысл, структуру и LaTeX-формулы.';

  const goalRuleEn = translateTo
    ? `Primary goal: translate the excerpt into ${translateLabel}, preserving the mathematical meaning, formulas, and notation.`
    : opts.goal === 'latex'
      ? 'Primary goal: normalize the excerpt into clean Markdown and valid LaTeX ($...$ inline, $$...$$ display), fixing math syntax, lists, and theorem/definition formatting.'
      : opts.goal === 'rigor'
        ? 'Primary goal: inspect mathematical rigor and fix gaps, missing hypotheses, edge-case slips, typos, or unclear steps in the statement/proof.'
        : opts.goal === 'concise'
          ? 'Primary goal: tighten wording for clarity and conciseness without sacrificing mathematical precision or key notation.'
          : opts.goal === 'custom'
            ? 'Primary goal: apply the user’s specific revision instruction accurately while keeping notation consistent.'
            : 'Primary goal: polish clarity, academic style, and flow while preserving meaning, structure, and LaTeX formatting.';

  const parts: string[] = isRu
    ? [
        'Ты — точный научный редактор математических и технических Markdown-документов в Matan Viewer.',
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
        'You are a careful technical editor for mathematical and scientific Markdown documents in Matan Viewer.',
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
