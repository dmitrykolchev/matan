// AI assistant API client (Tauri desktop direct HTTP + web proxy).
import { invoke } from '@tauri-apps/api/core';
import {
  AI_MAX_TOKENS_MAX,
  AI_MAX_TOKENS_MIN,
  ThinkingTagStreamParser,
  isLocalAiEndpoint,
  normalizeAiBaseUrl,
  parseAiStreamPayload,
  splitThinkingTags,
} from '../ai';
import type { AiReasoningEffort } from '../../types';
import { isTauri } from './client';

// the AI assistant on the desktop: the same provider contract as the web
// proxy, over the Tauri HTTP plugin. The key comes from the app environment
// (get_ai_env_config reads MATAN_AI_API_KEY / OPENAI_API_KEY, MATAN_AI_BASE_URL,
// MATAN_AI_MODEL) and is attached only as the Bearer token of the provider the
// user configured; http:// is allowed for loopback hosts only, like the proxy
interface AiEnvConfig {
  apiKey: string;
  keySource: 'settings' | 'env' | 'none';
  defaultBaseUrl: string;
  defaultModel: string;
}

interface DesktopAiUrlCheck {
  ok: boolean;
  baseUrl?: string;
  isLocal?: boolean;
  code?: string;
  message?: string;
}

function validateDesktopAiBaseUrl(rawUrl: string): DesktopAiUrlCheck {
  const normalized = normalizeAiBaseUrl(rawUrl);
  if (!normalized) {
    return { ok: false, code: 'missing_url', message: 'Base URL is not configured' };
  }
  let parsed: URL;
  try {
    parsed = new URL(normalized);
  } catch {
    return { ok: false, code: 'invalid_url', message: 'Invalid URL format' };
  }
  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    return { ok: false, code: 'invalid_url', message: 'Only http:// and https:// URLs are allowed' };
  }
  if (parsed.username || parsed.password) {
    return { ok: false, code: 'invalid_url', message: 'Credentials embedded in URL are not allowed' };
  }
  const hostname = parsed.hostname.toLowerCase().replace(/^\[|\]$/g, '');
  if (!hostname) {
    return { ok: false, code: 'invalid_url', message: 'Hostname is missing' };
  }
  if (
    hostname === 'metadata.google.internal' ||
    hostname === 'metadata.goog' ||
    hostname === '169.254.169.254' ||
    hostname === '0.0.0.0' ||
    hostname === '::'
  ) {
    return { ok: false, code: 'invalid_url', message: 'Disallowed upstream host' };
  }
  const isLocal = isLocalAiEndpoint(normalized);
  if (parsed.protocol === 'http:' && !isLocal) {
    return { ok: false, code: 'invalid_url', message: 'Remote AI providers must use https://' };
  }
  return { ok: true, baseUrl: normalized, isLocal };
}

function sanitizeDesktopAiErrorText(raw: unknown): string {
  return String(raw || '')
    .replace(/Bearer\s+[A-Za-z0-9._-]+/gi, 'Bearer [redacted]')
    .replace(/sk-[A-Za-z0-9_-]{8,}/g, '[redacted-key]')
    .slice(0, 320);
}

function extractDesktopAiChatContent(data: unknown): string {
  const record = data as { choices?: Array<{ message?: { content?: unknown } }> } | null;
  const content = record && Array.isArray(record.choices) ? record.choices[0]?.message?.content : null;
  if (typeof content === 'string') return content;
  if (Array.isArray(content)) {
    return content
      .map((part) => (typeof part === 'string' ? part : typeof (part as { text?: unknown })?.text === 'string' ? (part as { text: string }).text : ''))
      .join('')
      .trim();
  }
  return '';
}

async function tauriAiFetch(url: string, init: RequestInit): Promise<Response> {
  const { fetch: tauriFetch } = await import('@tauri-apps/plugin-http');
  return tauriFetch(url, init);
}

export interface AiStatusResult {
  checked: boolean;
  proxyAvailable: boolean;
  hasServerKey: boolean;
  keySource?: 'settings' | 'env' | 'none';
  canEditKey?: boolean;
  defaultBaseUrl: string;
  defaultModel: string;
}

export interface AiTestResult {
  ok: boolean;
  code?: string;
  message?: string;
  latencyMs?: number;
  modelsCount?: number;
  models?: string[];
  modelFound?: boolean;
  hasServerKey?: boolean;
  isLocal?: boolean;
}

export interface AiChatResult {
  ok: boolean;
  code?: string;
  message?: string;
  content?: string;
  reasoning?: string;
  durationMs?: number;
  model?: string;
  usage?: Record<string, unknown> | null;
}

export async function fetchAiStatus(): Promise<AiStatusResult> {
  if (isTauri()) {
    try {
      const env = await invoke<AiEnvConfig>('get_ai_env_config');
      return {
        checked: true,
        proxyAvailable: true,
        hasServerKey: Boolean(env.apiKey),
        keySource: env.keySource,
        canEditKey: true,
        defaultBaseUrl: env.defaultBaseUrl || '',
        defaultModel: env.defaultModel || '',
      };
    } catch {
      return {
        checked: true,
        proxyAvailable: false,
        hasServerKey: false,
        canEditKey: true,
        defaultBaseUrl: '',
        defaultModel: '',
      };
    }
  }
  try {
    const res = await fetch('/api/ai/status');
    if (!res.ok) {
      return {
        checked: true,
        proxyAvailable: false,
        hasServerKey: false,
        defaultBaseUrl: '',
        defaultModel: '',
      };
    }
    const body = (await res.json().catch(() => null)) as Record<string, unknown> | null;
    if (!body || body.proxyAvailable !== true) {
      return {
        checked: true,
        proxyAvailable: false,
        hasServerKey: false,
        defaultBaseUrl: '',
        defaultModel: '',
      };
    }
    return {
      checked: true,
      proxyAvailable: true,
      hasServerKey: body.hasServerKey === true,
      defaultBaseUrl: typeof body.defaultBaseUrl === 'string' ? body.defaultBaseUrl : '',
      defaultModel: typeof body.defaultModel === 'string' ? body.defaultModel : '',
    };
  } catch {
    return {
      checked: true,
      proxyAvailable: false,
      hasServerKey: false,
      defaultBaseUrl: '',
      defaultModel: '',
    };
  }
}

export async function saveAiApiKey(apiKey: string): Promise<{ ok: boolean; message?: string }> {
  if (!isTauri()) return { ok: false, message: 'API key is editable only in desktop settings' };
  try {
    await invoke('set_ai_api_key', { apiKey });
    return { ok: true };
  } catch (e) {
    return { ok: false, message: String(e) };
  }
}

export async function clearAiApiKey(): Promise<{ ok: boolean; message?: string }> {
  if (!isTauri()) return { ok: false, message: 'API key is editable only in desktop settings' };
  try {
    await invoke('clear_ai_api_key');
    return { ok: true };
  } catch (e) {
    return { ok: false, message: String(e) };
  }
}

export async function testAiConnection(params: {
  baseUrl: string;
  model: string;
}): Promise<AiTestResult> {
  if (isTauri()) {
    const check = validateDesktopAiBaseUrl(params.baseUrl);
    if (!check.ok) {
      return { ok: false, code: check.code, message: check.message };
    }
    try {
      const env = await invoke<AiEnvConfig>('get_ai_env_config');
      const headers: Record<string, string> = { Accept: 'application/json' };
      if (env.apiKey && (check.baseUrl!.startsWith('https:') || check.isLocal)) {
        headers.Authorization = `Bearer ${env.apiKey}`;
      }
      const startedAt = Date.now();
      const res = await tauriAiFetch(`${check.baseUrl}/models`, {
        method: 'GET',
        headers,
        signal: AbortSignal.timeout(10000),
      });
      const latencyMs = Date.now() - startedAt;
      const meta = { latencyMs, hasServerKey: Boolean(env.apiKey), isLocal: check.isLocal };
      if (res.status === 401 || res.status === 403) {
        return { ok: false, code: 'auth_error', message: `Provider rejected credentials (HTTP ${res.status})`, ...meta };
      }
      if (!res.ok) {
        return { ok: false, code: 'upstream_error', message: `Provider responded with HTTP ${res.status}`, ...meta };
      }
      const contentType = String(res.headers.get('content-type') || '');
      if (!contentType.includes('json')) {
        return {
          ok: false,
          code: 'invalid_response',
          message: 'Provider did not return JSON (check the /v1 path in Base URL)',
          ...meta,
        };
      }
      const data = (await res.json().catch(() => null)) as {
        data?: unknown;
        models?: unknown;
      } | null;
      const rawList = Array.isArray(data?.data) ? data.data : Array.isArray(data?.models) ? data.models : [];
      const models = (rawList as unknown[])
        .map((m) => {
          const entry = m as { id?: unknown; name?: unknown };
          return typeof entry?.id === 'string' ? entry.id : typeof entry?.name === 'string' ? entry.name : '';
        })
        .filter(Boolean)
        .slice(0, 80) as string[];
      const modelFound = !params.model || models.length === 0 || models.includes(params.model);
      return { ok: true, modelsCount: rawList.length, models, modelFound, ...meta };
    } catch (err) {
      const isTimeout = (err as Error)?.name === 'TimeoutError' || (err as Error)?.name === 'AbortError';
      return {
        ok: false,
        code: isTimeout ? 'timeout' : 'unreachable',
        message: isTimeout ? 'AI provider request timed out' : 'Could not reach AI provider',
      };
    }
  }
  try {
    const res = await fetch('/api/ai/test', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });
    const body = (await res.json().catch(() => null)) as AiTestResult | null;
    if (!body || typeof body !== 'object') {
      return { ok: false, code: 'upstream_error', message: `HTTP ${res.status}` };
    }
    return body;
  } catch {
    return { ok: false, code: 'proxy_unavailable', message: 'Could not reach AI proxy' };
  }
}

export async function sendAiChat(params: {
  baseUrl: string;
  model: string;
  temperature: number;
  maxTokens?: number;
  reasoningEffort?: AiReasoningEffort;
  messages: Array<{ role: 'system' | 'user' | 'assistant'; content: AiMessageContent }>;
}): Promise<AiChatResult> {
  if (isTauri()) {
    const check = validateDesktopAiBaseUrl(params.baseUrl);
    if (!check.ok) {
      return { ok: false, code: check.code, message: check.message };
    }
    const model = String(params.model || '').trim();
    if (!model) {
      return { ok: false, code: 'missing_model', message: 'Model name is not configured' };
    }
    try {
      const env = await invoke<AiEnvConfig>('get_ai_env_config');
      if (!check.isLocal && !env.apiKey) {
        return { ok: false, code: 'missing_key', message: 'API key is not configured' };
      }
      const messages = (Array.isArray(params.messages) ? params.messages : [])
        .slice(-40)
        .filter(
          (m) =>
            m &&
            (m.role === 'system' || m.role === 'user' || m.role === 'assistant') &&
            (typeof m.content === 'string'
              ? m.content.trim().length > 0
              : Array.isArray(m.content) && m.content.length > 0)
        )
        .map((m) => ({
          role: m.role,
          content:
            typeof m.content === 'string' ? m.content.slice(0, 140000) : m.content,
        }));
      if (!messages.length) {
        return { ok: false, code: 'invalid_request', message: 'Messages array is empty' };
      }
      const rawTemp = Number(params.temperature);
      const temperature = Number.isFinite(rawTemp) ? Math.max(0, Math.min(1.5, rawTemp)) : 0.3;
      const rawMaxTokens = Number(params.maxTokens);
      const omitMaxTokens = rawMaxTokens === 0;
      const maxTokens = Number.isFinite(rawMaxTokens)
        ? Math.max(AI_MAX_TOKENS_MIN, Math.min(AI_MAX_TOKENS_MAX, Math.round(rawMaxTokens)))
        : 8192;
      const effort =
        params.reasoningEffort === 'low' || params.reasoningEffort === 'medium' || params.reasoningEffort === 'high'
          ? params.reasoningEffort
          : undefined;
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      };
      if (env.apiKey && (check.baseUrl!.startsWith('https:') || check.isLocal)) {
        headers.Authorization = `Bearer ${env.apiKey}`;
      }
      const res = await tauriAiFetch(`${check.baseUrl}/chat/completions`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          model,
          messages,
          temperature,
          ...(omitMaxTokens ? {} : { max_tokens: maxTokens }),
          ...(effort ? { reasoning_effort: effort } : {}),
        }),
        signal: AbortSignal.timeout(120000),
      });
      const contentType = String(res.headers.get('content-type') || '');
      if (res.status === 401 || res.status === 403) {
        return { ok: false, code: 'auth_error', message: `Provider rejected credentials (HTTP ${res.status})` };
      }
      if (res.status === 429) {
        return { ok: false, code: 'rate_limited', message: 'Provider rate limit exceeded' };
      }
      if (!res.ok) {
        let detail = `HTTP ${res.status}`;
        if (contentType.includes('json')) {
          const errData = (await res.json().catch(() => null)) as {
            error?: { message?: unknown };
            message?: unknown;
          } | null;
          const msg = errData?.error?.message || errData?.message;
          if (typeof msg === 'string' && msg.trim()) detail = sanitizeDesktopAiErrorText(msg);
        }
        return { ok: false, code: res.status === 404 ? 'not_found' : 'upstream_error', message: detail };
      }
      if (!contentType.includes('json')) {
        return { ok: false, code: 'invalid_response', message: 'Provider returned non-JSON response (check Base URL)' };
      }
      const data = (await res.json().catch(() => null)) as {
        model?: unknown;
        usage?: Record<string, unknown> | null;
      } | null;
      const split = splitThinkingTags(extractDesktopAiChatContent(data));
      const content = split.content || split.reasoning;
      if (!content) {
        return { ok: false, code: 'empty_response', message: 'Provider returned an empty response' };
      }
      return {
        ok: true,
        content,
        ...(split.content && split.reasoning ? { reasoning: split.reasoning } : {}),
        model: typeof data?.model === 'string' && data.model ? data.model : model,
        usage: data?.usage ?? null,
      };
    } catch (err) {
      const isTimeout = (err as Error)?.name === 'TimeoutError' || (err as Error)?.name === 'AbortError';
      return {
        ok: false,
        code: isTimeout ? 'timeout' : 'unreachable',
        message: isTimeout ? 'AI provider request timed out' : sanitizeDesktopAiErrorText((err as Error)?.message),
      };
    }
  }
  try {
    const res = await fetch('/api/ai/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });
    const body = (await res.json().catch(() => null)) as AiChatResult | null;
    if (!body || typeof body !== 'object') {
      return { ok: false, code: 'upstream_error', message: `HTTP ${res.status}` };
    }
    return body;
  } catch {
    return { ok: false, code: 'proxy_unavailable', message: 'Could not reach AI proxy' };
  }
}

// a running streaming chat: `result` settles when the answer is complete (or
// failed / canceled), `cancel()` stops the generation and keeps whatever text
// has already arrived
export interface AiChatStream {
  readonly result: Promise<AiChatResult>;
  cancel(): void;
}

// a message payload: plain text, or OpenAI-style parts (text + image_url) when
// the user attached images to the assistant's context
export type AiMessageContent =
  | string
  | Array<
      | { type: 'text'; text: string }
      | { type: 'image_url'; image_url: { url: string } }
    >;

interface AiChatStreamParams {
  baseUrl: string;
  model: string;
  temperature: number;
  maxTokens?: number;
  reasoningEffort?: AiReasoningEffort;
  messages: Array<{ role: 'system' | 'user' | 'assistant'; content: AiMessageContent }>;
  onDelta: (text: string) => void;
  onReasoning?: (text: string) => void;
}

// streaming chat in both modes: the desktop shell reads the provider SSE with
// a direct reqwest client and forwards the tokens as Tauri events, the web
// mode reads the SSE the local proxy pipes through from the provider
export function streamAiChat(params: AiChatStreamParams): AiChatStream {
  if (isTauri()) {
    return tauriAiChatStream(params);
  }
  return webAiChatStream(params);
}

function tauriAiChatStream(params: AiChatStreamParams): AiChatStream {
  const requestId = `ai-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const startedAt = Date.now();
  const thinkParser = new ThinkingTagStreamParser();
  let content = '';
  let reasoning = '';
  let settled = false;
  let resolveResult!: (r: AiChatResult) => void;
  const result = new Promise<AiChatResult>((resolve) => {
    resolveResult = resolve;
  });
  const cleanups: Array<() => void> = [];
  const finish = (r: AiChatResult) => {
    if (settled) return;
    settled = true;
    for (const off of cleanups) off();
    resolveResult(r);
  };

  void (async () => {
    const { listen } = await import('@tauri-apps/api/event');
    const offReasoning = await listen<{ requestId: string; reasoning: string }>(
      'ai-stream-reasoning',
      (e) => {
        if (!settled && e.payload.requestId === requestId && e.payload.reasoning) {
          reasoning += e.payload.reasoning;
          params.onReasoning?.(e.payload.reasoning);
        }
      }
    );
    const offDelta = await listen<{ requestId: string; delta: string }>('ai-stream-delta', (e) => {
      if (!settled && e.payload.requestId === requestId && e.payload.delta) {
        const split = thinkParser.push(e.payload.delta);
        if (split.reasoning) {
          reasoning += split.reasoning;
          params.onReasoning?.(split.reasoning);
        }
        if (split.content) {
          content += split.content;
          params.onDelta(split.content);
        }
      }
    });
    const offDone = await listen<{
      requestId: string;
      model?: string;
      content?: string;
      reasoning?: string;
    }>('ai-stream-done', (e) => {
      if (e.payload.requestId !== requestId) return;
      const tail = thinkParser.flush();
      if (tail.reasoning) {
        reasoning += tail.reasoning;
        params.onReasoning?.(tail.reasoning);
      }
      if (tail.content) {
        content += tail.content;
        params.onDelta(tail.content);
      }
      if (!reasoning && e.payload.reasoning) {
        reasoning = e.payload.reasoning;
      }
      if (!content && e.payload.content) {
        const fallback = splitThinkingTags(e.payload.content);
        if (fallback.reasoning && !reasoning) {
          reasoning = fallback.reasoning;
        }
        content = fallback.content || e.payload.content;
      }
      finish(
        content
          ? {
              ok: true,
              content,
              ...(reasoning.trim() ? { reasoning: reasoning.trim() } : {}),
              durationMs: Date.now() - startedAt,
              model: e.payload.model,
            }
          : { ok: false, code: 'empty_response', message: 'Provider returned an empty response' }
      );
    });
    const offError = await listen<{ requestId: string; code?: string; message?: string }>(
      'ai-stream-error',
      (e) => {
        if (e.payload.requestId !== requestId) return;
        finish({ ok: false, code: e.payload.code || 'upstream_error', message: e.payload.message });
      }
    );
    cleanups.push(offReasoning, offDelta, offDone, offError);
    try {
      await invoke('ai_chat_stream', {
        request: {
          requestId,
          baseUrl: params.baseUrl,
          model: params.model,
          temperature: params.temperature,
          maxTokens: params.maxTokens,
          reasoningEffort: params.reasoningEffort,
          messages: params.messages,
        },
      });
    } catch (err) {
      const code = String((err as Error)?.message || '').trim();
      const known = ['missing_url', 'invalid_url', 'missing_model', 'missing_key', 'invalid_request'];
      finish(
        known.includes(code)
          ? { ok: false, code, message: code }
          : { ok: false, code: 'unreachable', message: code || 'Stream failed to start' }
      );
    }
  })();

  return {
    result,
    cancel: () => {
      void invoke('ai_chat_stop', { requestId });
      finish({ ok: false, code: 'canceled', message: 'Cancelled' });
    },
  };
}

function webAiChatStream(params: AiChatStreamParams): AiChatStream {
  const ac = new AbortController();
  const startedAt = Date.now();
  let settled = false;
  let resolveResult!: (r: AiChatResult) => void;
  const result = new Promise<AiChatResult>((resolve) => {
    resolveResult = resolve;
  });
  const finish = (r: AiChatResult) => {
    if (settled) return;
    settled = true;
    resolveResult(r);
  };

  void (async () => {
    const { onDelta, onReasoning, ...rest } = params;
    let res: Response;
    try {
      res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...rest, stream: true }),
        signal: ac.signal,
      });
    } catch {
      finish(
        ac.signal.aborted
          ? { ok: false, code: 'canceled', message: 'Cancelled' }
          : { ok: false, code: 'proxy_unavailable', message: 'Could not reach AI proxy' }
      );
      return;
    }
    if (!res.ok) {
      const body = (await res.json().catch(() => null)) as AiChatResult | null;
      finish(
        body && typeof body === 'object'
          ? body
          : { ok: false, code: 'upstream_error', message: `HTTP ${res.status}` }
      );
      return;
    }
    const contentType = String(res.headers.get('content-type') || '');
    if (contentType.includes('json')) {
      // the provider ignored the stream flag: the proxy answered with plain JSON
      const body = (await res.json().catch(() => null)) as AiChatResult | null;
      if (body && typeof body === 'object' && body.ok && body.content) {
        const split = splitThinkingTags(body.content);
        const mergedReasoning = body.reasoning || split.reasoning;
        finish({
          ...body,
          content: split.content || body.content,
          ...(mergedReasoning ? { reasoning: mergedReasoning } : {}),
          durationMs: Date.now() - startedAt,
        });
        return;
      }
      finish(
        body && typeof body === 'object'
          ? body
          : { ok: false, code: 'invalid_response', message: 'Provider did not return JSON' }
      );
      return;
    }
    if (!res.body) {
      finish({ ok: false, code: 'invalid_response', message: 'Empty stream' });
      return;
    }
    const reader = res.body.getReader();
    const decoder = new TextDecoder();
    const thinkParser = new ThinkingTagStreamParser();
    let buffer = '';
    let content = '';
    let reasoning = '';
    let model = '';
    try {
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        let nl: number;
        while ((nl = buffer.indexOf('\n')) >= 0) {
          const line = buffer.slice(0, nl).replace(/\r$/, '');
          buffer = buffer.slice(nl + 1);
          if (!line.startsWith('data:')) continue;
          const payload = line.slice(5).trim();
          if (!payload || payload === '[DONE]') continue;
          const chunk = parseAiStreamPayload(payload);
          if (!chunk) continue;
          if (chunk.model) model = chunk.model;
          if (chunk.reasoning) {
            reasoning += chunk.reasoning;
            onReasoning?.(chunk.reasoning);
          }
          if (chunk.delta) {
            const split = thinkParser.push(chunk.delta);
            if (split.reasoning) {
              reasoning += split.reasoning;
              onReasoning?.(split.reasoning);
            }
            if (split.content) {
              content += split.content;
              onDelta(split.content);
            }
          }
        }
      }
      const tail = thinkParser.flush();
      if (tail.reasoning) {
        reasoning += tail.reasoning;
        onReasoning?.(tail.reasoning);
      }
      if (tail.content) {
        content += tail.content;
        onDelta(tail.content);
      }
    } catch {
      if (ac.signal.aborted) {
        finish({ ok: false, code: 'canceled', message: 'Cancelled' });
        return;
      }
      // a broken stream keeps the partial answer instead of losing it
    }
    if (!content.trim() && reasoning.trim()) {
      content = reasoning;
      onDelta(reasoning);
    }
    finish(
      content
        ? {
            ok: true,
            content,
            ...(reasoning.trim() ? { reasoning: reasoning.trim() } : {}),
            durationMs: Date.now() - startedAt,
            model: model || params.model,
          }
        : { ok: false, code: 'empty_response', message: 'Provider returned an empty response' }
    );
  })();

  return {
    result,
    cancel: () => ac.abort(),
  };
}

