import { describe, expect, it, vi } from 'vitest';
import {
  AI_MAX_CONTEXT_MAX,
  AI_MAX_TOKENS_MAX,
  AI_PROVIDER_PRESETS,
  EMPTY_AI_SERVER_STATUS,
  ThinkingTagStreamParser,
  appendAiContextFragment,
  buildAiAttachmentSections,
  formatAiContextFragments,
  removeAiContextFragment,
  buildAiQuickActionPrompt,
  buildAiSystemPrompt,
  buildAiUserMessageContent,
  buildRewriteDiffSystemPrompt,
  buildRewriteDiffUserPrompt,
  estimateAiContextStats,
  getAiReadiness,
  isLocalAiEndpoint,
  isValidAiEndpointFormat,
  loadStoredAiThread,
  normalizeAiBaseUrl,
  parseAiStreamPayload,
  readStoredTranslateLang,
  resolveEffectiveAiConfig,
  saveStoredAiThread,
  splitThinkingTags,
  stripOuterMarkdownFence,
  translateLanguageLabel,
  truncateContextText,
  writeStoredTranslateLang,
} from '../src/domain/ai';
import { isForbiddenIp, normalizeAiBaseUrl as serverNormalizeBaseUrl, validateAiUpstreamBaseUrl } from '../server.js';
import type { AiAttachment } from '../src/domain/ai';
import type { AiProviderConfig } from '../src/types';

function makeConfig(overrides: Partial<AiProviderConfig> = {}): AiProviderConfig {
  return {
    preset: 'openai',
    baseUrl: '',
    model: '',
    temperature: 0.3,
    maxContextChars: 24000,
    maxTokens: 4096,
    reasoningEffort: 'auto',
    showThinking: true,
    systemPromptExtra: '',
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
      makeConfig({
        baseUrl: '',
        model: '',
        temperature: 0.7,
        maxContextChars: 64000,
        reasoningEffort: 'high',
        showThinking: false,
        systemPromptExtra: 'Always double check edge cases.',
      }),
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
    expect(eff.maxContextChars).toBe(64000);
    expect(eff.maxTokens).toBe(4096);
    expect(eff.reasoningEffort).toBe('high');
    expect(eff.showThinking).toBe(false);
    expect(eff.systemPromptExtra).toBe('Always double check edge cases.');
    expect(eff.isLocal).toBe(false);
    // 0 means Auto (let provider decide); positive out-of-range caps clamp to 256..32768
    expect(resolveEffectiveAiConfig(makeConfig({ maxTokens: 0 })).maxTokens).toBe(0);
    expect(resolveEffectiveAiConfig(makeConfig({ maxTokens: 1 })).maxTokens).toBe(256);
    expect(resolveEffectiveAiConfig(makeConfig({ maxTokens: 99999 })).maxTokens).toBe(AI_MAX_TOKENS_MAX);
    expect(resolveEffectiveAiConfig(makeConfig({ maxContextChars: 999999 })).maxContextChars).toBe(AI_MAX_CONTEXT_MAX);
  });

  it('parses OpenAI stream payloads including reasoning variants', () => {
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
    expect(parseAiStreamPayload('{"choices":[{"delta":{"reasoning":"step 1"}}]}')).toEqual({
      delta: '',
      reasoning: 'step 1',
      model: '',
    });
    expect(parseAiStreamPayload('{"choices":[{"delta":{"thinking":"chain"}}]}')).toEqual({
      delta: '',
      reasoning: 'chain',
      model: '',
    });
    expect(parseAiStreamPayload('{"choices":[{"delta":{"reasoning_details":[{"text":"a"},{"summary":"b"}]}}]}')).toEqual({
      delta: '',
      reasoning: 'ab',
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

  it('splits inline <think> and <thinking> tags across streamed chunk boundaries', () => {
    const parser = new ThinkingTagStreamParser();
    const parts = [
      '<thi',
      'nk>Check $x > 0$ first.',
      ' Done.</th',
      'ink>\nAnswer: **true**.',
    ];
    let reasoning = '';
    let content = '';
    for (const part of parts) {
      const parsed = parser.push(part);
      reasoning += parsed.reasoning;
      content += parsed.content;
    }
    const tail = parser.flush();
    reasoning += tail.reasoning;
    content += tail.content;

    expect(reasoning).toBe('Check $x > 0$ first. Done.');
    expect(content).toBe('\nAnswer: **true**.');

    expect(splitThinkingTags('<thinking>Reason here</thinking>Final result')).toEqual({
      reasoning: 'Reason here',
      content: 'Final result',
    });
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

  it('truncates long context, estimates stats, and builds prompts in RU and EN', () => {
    const truncated = truncateContextText('A'.repeat(250), 100);
    expect(truncated.truncated).toBe(true);
    expect(truncated.text.length).toBeLessThanOrEqual(100);

    const stats = estimateAiContextStats('A'.repeat(12000), 8000);
    expect(stats.rawChars).toBe(12000);
    expect(stats.usedChars).toBeLessThanOrEqual(8000);
    expect(stats.truncated).toBe(true);
    expect(stats.approxTokens).toBeGreaterThan(0);

    const sysRu = buildAiSystemPrompt({
      language: 'ru',
      documentTitle: 'Предел последовательности',
      scope: 'selection',
      contextText: 'Пусть $a_n \\to a$.',
      maxContextChars: 4000,
      extraInstructions: 'Отвечай кратко.',
    });
    expect(sysRu).toContain('Предел последовательности');
    expect(sysRu).toContain('Пусть $a_n \\to a$.');
    expect(sysRu).toContain('Отвечай кратко.');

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
    expect(buildAiQuickActionPrompt('verify', { language: 'en', scope: 'document' })).toContain('implicit assumptions');

    const editSysRu = buildAiSystemPrompt({
      language: 'ru',
      documentTitle: 'draft.md',
      scope: 'document',
      contextText: '# Черновик\n\n$x_n \\to a$',
      maxContextChars: 4000,
      editing: true,
    });
    expect(editSysRu).toContain('соавтор');
    expect(editSysRu).toContain('редактирует');

    const editSysEmptyEn = buildAiSystemPrompt({
      language: 'en',
      documentTitle: 'notes.md',
      scope: 'document',
      contextText: '',
      maxContextChars: 4000,
      editing: true,
    });
    expect(editSysEmptyEn).toContain('co-author');
    expect(editSysEmptyEn).toContain('notes.md');

    expect(buildAiQuickActionPrompt('continue', { language: 'ru', scope: 'document' })).toContain('продолжь');
    expect(buildAiQuickActionPrompt('rewrite', { language: 'en', scope: 'selection' })).toContain('Rewrite and polish');
    expect(buildAiQuickActionPrompt('formatLatex', { language: 'en', scope: 'document' })).toContain('LaTeX');
    expect(buildAiQuickActionPrompt('generate', { language: 'ru', scope: 'document' })).toContain('фрагмент');

    expect(AI_PROVIDER_PRESETS.some((p) => p.id === 'ollama')).toBe(true);
    expect(AI_PROVIDER_PRESETS.some((p) => p.id === 'deepseek')).toBe(true);
    expect(AI_PROVIDER_PRESETS.some((p) => p.id === 'gemini')).toBe(true);
    expect(AI_PROVIDER_PRESETS.some((p) => p.id === 'groq')).toBe(true);
  });

  it('strips outer markdown fences safely and builds rewrite diff prompts in RU and EN', () => {
    expect(stripOuterMarkdownFence('```markdown\n**Определение.** $x \\in A$.\n```')).toBe('**Определение.** $x \\in A$.');
    expect(stripOuterMarkdownFence('```\ncode block\n```', '```\nold code\n```')).toBe('```\ncode block\n```');

    const sysRu = buildRewriteDiffSystemPrompt({
      language: 'ru',
      documentTitle: 'Пределы',
      documentContext: '# Пределы\n\nТекст главы.',
      goal: 'rigor',
      customInstruction: 'Уточни выбор N.',
      maxContextChars: 4000,
    });
    expect(sysRu).toContain('Diff-предпросмотр');
    expect(sysRu).toContain('математическую строгость');
    expect(sysRu).toContain('Уточни выбор N.');
    expect(sysRu).toContain('Пределы');

    const sysEn = buildRewriteDiffSystemPrompt({
      language: 'en',
      goal: 'latex',
      maxContextChars: 4000,
    });
    expect(sysEn).toContain('Diff comparison');
    expect(sysEn).toContain('valid LaTeX');

    const userRu = buildRewriteDiffUserPrompt({
      language: 'ru',
      selectedText: 'Пусть $x_n -> a$.',
      goal: 'latex',
    });
    expect(userRu).toContain('Пусть $x_n -> a$.');
    expect(userRu).toContain('<fragment>');

    const userEn = buildRewriteDiffUserPrompt({
      language: 'en',
      selectedText: 'Let x_n -> a.',
      goal: 'custom',
      customInstruction: 'Make it concise',
    });
    expect(userEn).toContain('Make it concise');
    expect(userEn).toContain('Let x_n -> a.');
  });

  it('builds translate-mode rewrite prompts and remembers the language choice', () => {
    const sysRu = buildRewriteDiffSystemPrompt({
      language: 'ru',
      goal: 'polish',
      maxContextChars: 4000,
      translateTo: 'en',
    });
    expect(sysRu).toContain('перевести выделенный фрагмент на язык «English»');
    expect(sysRu).toContain('переводи только текст');

    const sysEn = buildRewriteDiffSystemPrompt({
      language: 'en',
      goal: 'polish',
      maxContextChars: 4000,
      translateTo: 'de',
    });
    expect(sysEn).toContain('translate the provided excerpt into Deutsch');

    const userRu = buildRewriteDiffUserPrompt({
      language: 'ru',
      selectedText: 'Пусть $x_n -> a$.',
      goal: 'polish',
      translateTo: 'en',
    });
    expect(userRu).toContain('Переведи следующий фрагмент на язык «English»');
    expect(userRu).toContain('Пусть $x_n -> a$.');

    expect(translateLanguageLabel('ja')).toBe('日本語');
    const storeMap = new Map<string, string>();
    vi.stubGlobal('localStorage', {
      getItem: (k: string) => storeMap.get(k) ?? null,
      setItem: (k: string, v: string) => {
        storeMap.set(k, v);
      },
    });
    writeStoredTranslateLang('fr');
    expect(readStoredTranslateLang('en')).toBe('fr');
    writeStoredTranslateLang('not-a-lang');
    expect(readStoredTranslateLang('en')).toBe('en');
    vi.unstubAllGlobals();
  });

  it('persists per-document AI threads without keeping transient notice bubbles', () => {
    const storeMap = new Map<string, string>();
    vi.stubGlobal('localStorage', {
      getItem: (k: string) => storeMap.get(k) ?? null,
      setItem: (k: string, v: string) => {
        storeMap.set(k, v);
      },
      removeItem: (k: string) => {
        storeMap.delete(k);
      },
    });
    try {
      saveStoredAiThread('book/ch1.md', [
        { id: '1', role: 'user', content: 'Explain Cauchy criterion', createdAt: 100 },
        { id: '2', role: 'assistant', content: 'Sequence converges iff...', reasoning: 'Check completeness', createdAt: 101, durationMs: 1200 },
        { id: '3', role: 'assistant', content: 'Temporary error', isNotice: true, createdAt: 102 },
      ]);
      const loaded = loadStoredAiThread('book/ch1.md');
      expect(loaded).toHaveLength(2);
      expect(loaded[1].reasoning).toBe('Check completeness');
      expect(loaded[1].durationMs).toBe(1200);
    } finally {
      vi.unstubAllGlobals();
    }
  });
});

describe('AI context attachments', () => {
  it('builds labelled sections for text attachments per UI language', () => {
    const atts: AiAttachment[] = [
      { id: 'a', name: 'notes.md', kind: 'text', mime: 'text/markdown', size: 10, text: '# Notes' },
      { id: 'b', name: 'skip.png', kind: 'image', mime: 'image/png', size: 10 },
    ];
    expect(buildAiAttachmentSections(atts, 'ru')).toBe('[Вложение: notes.md]\n# Notes');
    expect(buildAiAttachmentSections(atts, 'en')).toBe('[Attachment: notes.md]\n# Notes');
    expect(buildAiAttachmentSections([], 'ru')).toBe('');
  });

  it('keeps plain prompts plain and turns image prompts into content parts', () => {
    expect(buildAiUserMessageContent('hi', [])).toBe('hi');
    const img: AiAttachment = {
      id: 'a',
      name: 'pic.png',
      kind: 'image',
      mime: 'image/png',
      size: 10,
      dataUrl: 'data:image/png;base64,AAA',
    };
    expect(buildAiUserMessageContent('look', [img])).toEqual([
      { type: 'text', text: 'look' },
      { type: 'image_url', image_url: { url: 'data:image/png;base64,AAA' } },
    ]);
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

describe('AI context fragments', () => {
  it('appends distinct excerpts, deduplicates repeats, removes by id, and formats cleanly', () => {
    const empty = appendAiContextFragment([], '   ', 1);
    expect(empty.added).toBe(false);
    expect(empty.fragments).toHaveLength(0);

    const first = appendAiContextFragment([], '  Теорема 1.1  ', 12);
    expect(first.added).toBe(true);
    expect(first.fragments).toHaveLength(1);
    expect(first.fragments[0].text).toBe('Теорема 1.1');
    expect(first.fragments[0].line).toBe(12);
    expect(formatAiContextFragments(first.fragments)).toBe('Теорема 1.1');

    const dup = appendAiContextFragment(first.fragments, 'Теорема 1.1', 99);
    expect(dup.added).toBe(false);
    expect(dup.fragments).toHaveLength(1);

    const second = appendAiContextFragment(first.fragments, 'Лемма 2.3', 0);
    expect(second.added).toBe(true);
    expect(second.fragments).toHaveLength(2);
    expect(second.fragments[1].line).toBeNull();
    expect(formatAiContextFragments(second.fragments)).toBe('Теорема 1.1\n\n---\n\nЛемма 2.3');

    const afterRemove = removeAiContextFragment(second.fragments, second.fragments[0].id);
    expect(afterRemove).toHaveLength(1);
    expect(afterRemove[0].text).toBe('Лемма 2.3');
    expect(formatAiContextFragments(afterRemove)).toBe('Лемма 2.3');
  });
});

