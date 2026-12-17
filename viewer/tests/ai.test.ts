import { describe, expect, it } from 'vitest';
import {
  AI_PROVIDER_PRESETS,
  EMPTY_AI_SERVER_STATUS,
  buildAiQuickActionPrompt,
  buildAiSystemPrompt,
  getAiReadiness,
  isLocalAiEndpoint,
  isValidAiEndpointFormat,
  normalizeAiBaseUrl,
  parseAiStreamPayload,
  resolveEffectiveAiConfig,
  truncateContextText,
} from '../src/domain/ai';
import { isForbiddenIp, normalizeAiBaseUrl as serverNormalizeBaseUrl, validateAiUpstreamBaseUrl } from '../server.js';
import type { AiProviderConfig } from '../src/types';

function makeConfig(overrides: Partial<AiProviderConfig> = {}): AiProviderConfig {
  return {
    preset: 'openai',
    baseUrl: '',
    model: '',
    temperature: 0.3,
    maxContextChars: 12000,
    maxTokens: 4096,
    ...overrides,
  };
}

describe('AI domain helpers', () => {
  it('normalizes trailing slashes and /chat/completions or /models suffixes', () => {
    expect(normalizeAiBaseUrl(' https://api.openai.com/v1/ ')).toBe('https://api.openai.com/v1');
    expect(normalizeAiBaseUrl('https://api.openai.com/v1/chat/completions')).toBe('https://api.openai.com/v1');
    expect(normalizeAiBaseUrl('http://localhost:11434/v1/models/')).toBe('http://localhost:11434/v1');
    expect(serverNormalizeBaseUrl('https://openrouter.ai/api/v1/chat/completions')).toBe('https://openrouter.ai/api/v1');
  });

  it('recognizes local endpoints and validates URL formats', () => {
    expect(isLocalAiEndpoint('http://localhost:11434/v1')).toBe(true);
    expect(isLocalAiEndpoint('http://127.0.0.1:1234/v1')).toBe(true);
    expect(isLocalAiEndpoint('http://[::1]:11434/v1')).toBe(true);
    expect(isLocalAiEndpoint('https://api.openai.com/v1')).toBe(false);

    expect(isValidAiEndpointFormat('https://api.openai.com/v1')).toBe(true);
    expect(isValidAiEndpointFormat('http://localhost:11434/v1')).toBe(true);
    expect(isValidAiEndpointFormat('http://api.openai.com/v1')).toBe(false);
    expect(isValidAiEndpointFormat('ftp://example.com/v1')).toBe(false);
    expect(isValidAiEndpointFormat('https://user:pass@api.openai.com/v1')).toBe(false);
  });

  it('resolves effective config from user settings falling back to server defaults', () => {
    const eff = resolveEffectiveAiConfig(
      makeConfig({ baseUrl: '', model: '', temperature: 0.7, maxContextChars: 24000 }),
      {
        proxyAvailable: true,
        hasServerKey: true,
        defaultBaseUrl: 'https://openrouter.ai/api/v1',
        defaultModel: 'openai/gpt-4o-mini',
      },
    );
    expect(eff.baseUrl).toBe('https://openrouter.ai/api/v1');
    expect(eff.model).toBe('openai/gpt-4o-mini');
    expect(eff.temperature).toBe(0.7);
    expect(eff.maxContextChars).toBe(24000);
    expect(eff.maxTokens).toBe(4096);
    expect(eff.isLocal).toBe(false);
    // out-of-range token caps are clamped to the 256..8192 window
    expect(resolveEffectiveAiConfig(makeConfig({ maxTokens: 1 })).maxTokens).toBe(256);
    expect(resolveEffectiveAiConfig(makeConfig({ maxTokens: 99999 })).maxTokens).toBe(8192);
  });

  it('parses OpenAI stream payloads', () => {
    expect(parseAiStreamPayload('{"model":"m1","choices":[{"delta":{"content":"hi"}}]}')).toEqual({
      delta: 'hi',
      reasoning: '',
      model: 'm1',
    });
    expect(parseAiStreamPayload('{"choices":[{"delta":{"reasoning_content":"think"}}]}')).toEqual({
      delta: '',
      reasoning: 'think',
      model: '',
    });
    expect(parseAiStreamPayload('{"choices":[{"delta":{}}]}')).toEqual({
      delta: '',
      reasoning: '',
      model: '',
    });
    expect(parseAiStreamPayload('not json')).toBe(null);
    expect(parseAiStreamPayload('{"choices":"nope"}')).toEqual({ delta: '', reasoning: '', model: '' });
  });

  it('computes accurate friendly readiness states', () => {
    expect(getAiReadiness(makeConfig(), EMPTY_AI_SERVER_STATUS)).toBe('unconfigured');
    expect(
      getAiReadiness(makeConfig(), {
        ...EMPTY_AI_SERVER_STATUS,
        checked: true,
        proxyAvailable: false,
      }),
    ).toBe('proxy-unavailable');

    expect(
      getAiReadiness(makeConfig({ baseUrl: '', model: '' }), {
        checked: true,
        proxyAvailable: true,
        hasServerKey: false,
        defaultBaseUrl: '',
        defaultModel: '',
      }),
    ).toBe('unconfigured');

    expect(
      getAiReadiness(makeConfig({ baseUrl: 'http://api.openai.com/v1', model: 'gpt-4o-mini' }), {
        checked: true,
        proxyAvailable: true,
        hasServerKey: true,
        defaultBaseUrl: '',
        defaultModel: '',
      }),
    ).toBe('invalid-url');

    expect(
      getAiReadiness(makeConfig({ baseUrl: 'https://api.openai.com/v1', model: 'gpt-4o-mini' }), {
        checked: true,
        proxyAvailable: true,
        hasServerKey: false,
        defaultBaseUrl: '',
        defaultModel: '',
      }),
    ).toBe('missing-key');

    expect(
      getAiReadiness(makeConfig({ baseUrl: 'http://localhost:11434/v1', model: 'qwen2.5:7b' }), {
        checked: true,
        proxyAvailable: true,
        hasServerKey: false,
        defaultBaseUrl: '',
        defaultModel: '',
      }),
    ).toBe('ready');

    expect(
      getAiReadiness(makeConfig({ baseUrl: 'https://api.openai.com/v1', model: 'gpt-4o-mini' }), {
        checked: true,
        proxyAvailable: true,
        hasServerKey: true,
        defaultBaseUrl: '',
        defaultModel: '',
      }),
    ).toBe('ready');
  });

  it('truncates long context and builds prompts in both Russian and English', () => {
    const truncated = truncateContextText('A'.repeat(250), 100);
    expect(truncated.truncated).toBe(true);
    expect(truncated.text.length).toBeLessThanOrEqual(100);

    const sysRu = buildAiSystemPrompt({
      language: 'ru',
      documentTitle: 'Предел последовательности',
      scope: 'selection',
      contextText: 'Пусть $a_n \\to a$.',
      maxContextChars: 4000,
    });
    expect(sysRu).toContain('Предел последовательности');
    expect(sysRu).toContain('Пусть $a_n \\to a$.');

    const sysEn = buildAiSystemPrompt({
      language: 'en',
      documentTitle: '',
      scope: 'document',
      contextText: '',
      maxContextChars: 4000,
    });
    expect(sysEn).toContain('No document is currently open');

    expect(buildAiQuickActionPrompt('summarize', { language: 'ru', scope: 'document' })).toContain('краткое содержание');
    expect(buildAiQuickActionPrompt('concepts', { language: 'en', scope: 'selection' })).toContain('definitions, theorems, notation, and core formulas');
    expect(AI_PROVIDER_PRESETS.some((p) => p.id === 'ollama')).toBe(true);
  });
});

describe('Server AI SSRF protections', () => {
  it('blocks cloud metadata, private RFC1918, and link-local IP ranges', () => {
    expect(isForbiddenIp('169.254.169.254', { allowLoopback: true })).toBe(true);
    expect(isForbiddenIp('10.0.0.1', { allowLoopback: true })).toBe(true);
    expect(isForbiddenIp('172.16.4.2', { allowLoopback: true })).toBe(true);
    expect(isForbiddenIp('192.168.1.50', { allowLoopback: true })).toBe(true);
    expect(isForbiddenIp('100.64.0.1', { allowLoopback: true })).toBe(true);
    expect(isForbiddenIp('::ffff:169.254.169.254', { allowLoopback: true })).toBe(true);
    expect(isForbiddenIp('fe80::1', { allowLoopback: true })).toBe(true);
    expect(isForbiddenIp('127.0.0.1', { allowLoopback: false })).toBe(true);
    expect(isForbiddenIp('127.0.0.1', { allowLoopback: true })).toBe(false);
    expect(isForbiddenIp('8.8.8.8', { allowLoopback: false })).toBe(false);
  });

  it('validates upstream base URLs safely against SSRF payloads', async () => {
    const metadata = await validateAiUpstreamBaseUrl('http://169.254.169.254/latest/meta-data', { allowPrivateAndLoopback: true });
    expect(metadata.ok).toBe(false);

    const privIp = await validateAiUpstreamBaseUrl('https://10.0.0.5/v1', { allowPrivateAndLoopback: true });
    expect(privIp.ok).toBe(false);

    const creds = await validateAiUpstreamBaseUrl('https://secret:pass@1.1.1.1/v1', { allowPrivateAndLoopback: true });
    expect(creds.ok).toBe(false);

    const remoteHttp = await validateAiUpstreamBaseUrl('http://8.8.8.8/v1', { allowPrivateAndLoopback: true });
    expect(remoteHttp.ok).toBe(false);

    const loopbackBlockedInWeb = await validateAiUpstreamBaseUrl('http://127.0.0.1:11434/v1', { allowPrivateAndLoopback: false });
    expect(loopbackBlockedInWeb.ok).toBe(false);

    const loopbackAllowedDesktop = await validateAiUpstreamBaseUrl('http://127.0.0.1:11434/v1', { allowPrivateAndLoopback: true });
    expect(loopbackAllowedDesktop.ok).toBe(true);
    if (loopbackAllowedDesktop.ok) {
      expect(loopbackAllowedDesktop.isLocal).toBe(true);
    }

    const publicHttpsIp = await validateAiUpstreamBaseUrl('https://1.1.1.1/v1', { allowPrivateAndLoopback: false });
    expect(publicHttpsIp.ok).toBe(true);
  });
});
