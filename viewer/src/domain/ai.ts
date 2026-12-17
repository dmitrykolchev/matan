import type { AiProviderConfig, AiProviderPreset, SupportedLang } from '../types';

export interface AiStreamChunk {
  delta?: string;
  reasoning?: string;
  model?: string;
}

// one `data:` payload of an OpenAI-style chat stream: the delta tokens of the
// first choice plus the model echo; a malformed payload parses to null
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
  const delta = first && typeof first.delta === 'object' && first.delta !== null
    ? (first.delta as Record<string, unknown>)
    : null;
  return {
    delta: typeof delta?.content === 'string' ? delta.content : '',
    reasoning: typeof delta?.reasoning_content === 'string' ? delta.reasoning_content : '',
    model: typeof obj.model === 'string' ? obj.model : '',
  };
}

export interface AiPresetDefinition {
  id: AiProviderPreset;
  defaultBaseUrl: string;
  defaultModel: string;
  requiresServerKey: boolean;
}

export const AI_PROVIDER_PRESETS: readonly AiPresetDefinition[] = [
  {
    id: 'openai',
    defaultBaseUrl: 'https://api.openai.com/v1',
    defaultModel: 'gpt-4o-mini',
    requiresServerKey: true,
  },
  {
    id: 'openrouter',
    defaultBaseUrl: 'https://openrouter.ai/api/v1',
    defaultModel: 'openai/gpt-4o-mini',
    requiresServerKey: true,
  },
  {
    id: 'ollama',
    defaultBaseUrl: 'http://localhost:11434/v1',
    defaultModel: 'llama3.2',
    requiresServerKey: false,
  },
  {
    id: 'lmstudio',
    defaultBaseUrl: 'http://localhost:1234/v1',
    defaultModel: 'local-model',
    requiresServerKey: false,
  },
  {
    id: 'custom',
    defaultBaseUrl: '',
    defaultModel: '',
    requiresServerKey: true,
  },
];

export interface AiServerStatus {
  checked: boolean;
  proxyAvailable: boolean;
  hasServerKey: boolean;
  defaultBaseUrl: string;
  defaultModel: string;
}

export type AiReadinessState =
  | 'ready'
  | 'unconfigured'
  | 'invalid-url'
  | 'missing-key'
  | 'proxy-unavailable';

export type AiQuickActionId = 'summarize' | 'concepts' | 'explain' | 'questions';
export type AiContextScope = 'document' | 'selection';

export interface AiChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  action?: AiQuickActionId;
  scope?: AiContextScope;
  model?: string;
  isNotice?: boolean;
  createdAt: number;
}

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
  isLocal: boolean;
}

export function resolveEffectiveAiConfig(
  config: AiProviderConfig,
  server?: Partial<AiServerStatus> | null
): EffectiveAiConfig {
  const baseUrl = normalizeAiBaseUrl(config.baseUrl || server?.defaultBaseUrl || '');
  const model = String(config.model || server?.defaultModel || '').trim();
  const temperature = Number.isFinite(config.temperature)
    ? Math.max(0, Math.min(1.5, config.temperature))
    : 0.3;
  const maxContextChars = Number.isFinite(config.maxContextChars)
    ? Math.max(2000, Math.min(64000, Math.round(config.maxContextChars)))
    : 16000;
  const maxTokens = Number.isFinite(config.maxTokens)
    ? Math.max(256, Math.min(8192, Math.round(config.maxTokens)))
    : 4096;
  return {
    baseUrl,
    model,
    temperature,
    maxContextChars,
    maxTokens,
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

export function buildAiSystemPrompt(opts: {
  language: SupportedLang;
  documentTitle?: string;
  scope: AiContextScope;
  contextText: string;
  maxContextChars: number;
}): string {
  const isRu = opts.language !== 'en';
  const title = (opts.documentTitle || '').trim();
  const { text, truncated } = truncateContextText(opts.contextText, opts.maxContextChars);

  if (!text) {
    return isRu
      ? [
          'Ты — внимательный и точный помощник по изучению математики и технических текстов в приложении Matan Viewer.',
          'Отвечай на русском языке чётко и структурированно. Формулы записывай в LaTeX: $...$ для строчных и $$...$$ для выносных формул.',
          'Сейчас документ не открыт, поэтому отвечай на общие вопросы пользователя, честно предупреждая, если нужен текст конкретной главы.',
        ].join('\n\n')
      : [
          'You are a careful, clear study assistant in Matan Viewer for mathematics and technical reading.',
          'Answer clearly in English with well-structured formatting and LaTeX math ($...$ inline, $$...$$ display).',
          'No document is currently open, so answer general questions and let the user know if a specific chapter text is needed.',
        ].join('\n\n');
  }

  const scopeLabelRu = opts.scope === 'selection' ? 'выделенный фрагмент документа' : 'текст открытого документа';
  const scopeLabelEn = opts.scope === 'selection' ? 'selected excerpt from the document' : 'active document text';
  const truncNoteRu = truncated ? ' (текст сокращён по лимиту контекста)' : '';
  const truncNoteEn = truncated ? ' (truncated to context limit)' : '';

  if (isRu) {
    return [
      'Ты — внимательный и точный научный помощник для чтения и разбора текстов в Matan Viewer.',
      'Правила ответа:',
      '- Отвечай на русском языке, кратко и по существу, сохраняя математическую строгость.',
      '- Используй Markdown и LaTeX ($...$ и $$...$$) для определений, формул и доказательств.',
      '- Опирайся прежде всего на приведённый ниже контекст. Если в тексте нет ответа на вопрос, прямо скажи об этом и отдели факт из текста от общего пояснения.',
      title ? `Документ: «${title}» (${scopeLabelRu}${truncNoteRu}).` : `Контекст (${scopeLabelRu}${truncNoteRu}).`,
      '```markdown\n' + text + '\n```',
    ].join('\n\n');
  }

  return [
    'You are a careful, rigorous study assistant for reading and analyzing documents in Matan Viewer.',
    'Guidelines:',
    '- Answer clearly in English while preserving mathematical precision.',
    '- Use Markdown and LaTeX ($...$ inline, $$...$$ display) for definitions, formulas, and steps.',
    '- Ground your answer primarily in the provided context. If something is missing from the excerpt, state that explicitly.',
    title ? `Document: "${title}" (${scopeLabelEn}${truncNoteEn}).` : `Context (${scopeLabelEn}${truncNoteEn}).`,
    '```markdown\n' + text + '\n```',
  ].join('\n\n');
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
  }
}

export function getPresetDefinition(id: AiProviderPreset): AiPresetDefinition {
  return AI_PROVIDER_PRESETS.find((p) => p.id === id) ?? AI_PROVIDER_PRESETS[0];
}
