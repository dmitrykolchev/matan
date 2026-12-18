import { html, TemplateResult } from 'lit';
import type { AiChatMessage, AiServerStatus } from '../../../domain/ai';
import './viewer-ai-drawer';

export interface ViewerAiDrawerStoryMeta {
  title: string;
  component: string;
  render: (args?: Record<string, unknown>) => TemplateResult;
}

const SAMPLE_DOC_TEXT = `# Предел последовательности\n\nЧисло $a$ называется пределом последовательности $(x_n)$, если $\\forall \\varepsilon > 0\\; \\exists N:\\; n > N \\implies |x_n - a| < \\varepsilon$.`;

const SAMPLE_MESSAGES: AiChatMessage[] = [
  {
    id: 'm1',
    role: 'user',
    content: 'Объясни определение предела простыми словами.',
    scope: 'document',
    createdAt: 1,
  },
  {
    id: 'm2',
    role: 'assistant',
    model: 'gpt-4o-mini',
    content: 'Идея простая: какую бы малую окрестность $\\varepsilon > 0$ вокруг точки $a$ вы ни выбрали, начиная с некоторого номера $N$ все члены $x_n$ попадут внутрь интервала $(a - \\varepsilon, a + \\varepsilon)$.',
    reasoning:
      '1. Пользователь просит интуитивное объяснение определения Коши для предела последовательности.\n2. Выделим роль ε (радиус допускаемой ошибки) и N (порог индекса).\n3. Сформулируем наглядный геометрический образ интервала.',
    durationMs: 3400,
    scope: 'document',
    createdAt: 2,
  },
];

export const meta: ViewerAiDrawerStoryMeta = {
  title: 'Viewer/AiDrawer',
  component: 'viewer-ai-drawer',
  render: () => ReadyConversation(),
};

export const UnconfiguredState = (): TemplateResult => {
  const status: AiServerStatus = {
    checked: true,
    proxyAvailable: true,
    hasServerKey: false,
    defaultBaseUrl: '',
    defaultModel: '',
  };
  return html`
    <div style="height: 560px; width: 420px; border: 1px solid var(--border-subtle);">
      <viewer-ai-drawer
        .open="${true}"
        .docKey="${'chapter_01.md'}"
        .documentTitle="${'Глава 1. Предел последовательности'}"
        .documentText="${SAMPLE_DOC_TEXT}"
        .serverStatus="${status}"
      ></viewer-ai-drawer>
    </div>
  `;
};

export const MissingServerKeyState = (): TemplateResult => {
  const status: AiServerStatus = {
    checked: true,
    proxyAvailable: true,
    hasServerKey: false,
    defaultBaseUrl: 'https://api.openai.com/v1',
    defaultModel: 'gpt-4o-mini',
  };
  return html`
    <div style="height: 560px; width: 420px; border: 1px solid var(--border-subtle);">
      <viewer-ai-drawer
        .open="${true}"
        .docKey="${'chapter_01.md'}"
        .documentTitle="${'Глава 1. Предел последовательности'}"
        .documentText="${SAMPLE_DOC_TEXT}"
        .serverStatus="${status}"
      ></viewer-ai-drawer>
    </div>
  `;
};

export const ReadyConversation = (): TemplateResult => {
  const status: AiServerStatus = {
    checked: true,
    proxyAvailable: true,
    hasServerKey: true,
    defaultBaseUrl: 'https://api.openai.com/v1',
    defaultModel: 'gpt-4o-mini',
  };
  return html`
    <div style="height: 560px; width: 420px; border: 1px solid var(--border-subtle);">
      <viewer-ai-drawer
        .open="${true}"
        .canEdit="${true}"
        .docKey="${'chapter_01.md'}"
        .documentTitle="${'Глава 1. Предел последовательности'}"
        .documentText="${SAMPLE_DOC_TEXT}"
        .selectedExcerpt="${'\\forall \\varepsilon > 0\\; \\exists N:\\; n > N \\implies |x_n - a| < \\varepsilon'}"
        .serverStatus="${status}"
        .initialMessages="${SAMPLE_MESSAGES}"
      ></viewer-ai-drawer>
    </div>
  `;
};

export const EditorAuthoringState = (): TemplateResult => {
  const status: AiServerStatus = {
    checked: true,
    proxyAvailable: true,
    hasServerKey: true,
    defaultBaseUrl: 'https://api.openai.com/v1',
    defaultModel: 'gpt-4o-mini',
  };
  return html`
    <div style="height: 580px; width: 430px; border: 1px solid var(--border-subtle);">
      <viewer-ai-drawer
        .open="${true}"
        .canEdit="${true}"
        .editing="${true}"
        .hasEditorSelection="${true}"
        .docKey="${'draft.md'}"
        .documentTitle="${'draft.md'}"
        .documentText="${SAMPLE_DOC_TEXT}"
        .selectedExcerpt="${'\\forall \\varepsilon > 0\\; \\exists N:\\; n > N \\implies |x_n - a| < \\varepsilon'}"
        .serverStatus="${status}"
        .initialMessages="${SAMPLE_MESSAGES}"
      ></viewer-ai-drawer>
    </div>
  `;
};
