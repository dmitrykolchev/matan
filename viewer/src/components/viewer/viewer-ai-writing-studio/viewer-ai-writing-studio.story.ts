import { html, TemplateResult } from 'lit';
import type { AiServerStatus } from '../../../domain/ai';
import { emptyBookPlan, type BookPlan } from '../../../domain/book-plan';
import { emptyMeta, type BookMeta } from '../../../domain/book-meta';
import type { Toc } from '../../../domain/toc';
import './viewer-ai-writing-studio';

export interface ViewerAiWritingStudioStoryMeta {
  title: string;
  component: string;
  render: (args?: Record<string, unknown>) => TemplateResult;
}

const SAMPLE_META: BookMeta = {
  ...emptyMeta(),
  title: 'Курс математического анализа',
  authors: ['А. В. Пример'],
};

const SAMPLE_TOC: Toc = {
  title: 'Курс математического анализа',
  parts: [
    {
      label: 'Часть I. Пределы и непрерывность',
      chapters: [
        {
          id: 'chapter_01',
          label: 'Глава 1. Вещественные числа',
          file: 'chapter_01.md',
          sections: [],
        },
        {
          id: 'chapter_02',
          label: 'Глава 2. Предел последовательности',
          file: 'chapter_02.md',
          sections: [],
        },
      ],
    },
  ],
};

function createSamplePlan(): BookPlan {
  const plan = emptyBookPlan();
  plan.concept = {
    genre: 'textbook',
    audience: 'Студенты 1 курса',
    goal: 'Построить строгую интуицию анализа с доказательствами и задачами.',
    targetTotalWords: 20000,
  };
  plan.style = {
    tone: 'Ясный академичный тон без воды',
    rules: 'Формулы в LaTeX, определения выделять жирным.',
    avoid: 'Неопределённые термины и лишние вводные.',
    sample: '',
  };
  plan.glossary = [
    {
      id: 't1',
      term: 'Точная верхняя грань',
      symbol: '\\sup E',
      definition: 'Наименьшая из верхних граней непустого ограниченного сверху множества.',
    },
  ];
  plan.chapters['chapter_01.md'] = {
    status: 'done',
    targetWords: 1800,
    goal: 'Ввести аксиому полноты.',
    summary: 'Введены аксиомы поля, порядка и полноты Дедекинда. Доказана теорема о существовании супремума.',
    summaryUpdatedAt: Date.now(),
    sections: [],
  };
  plan.chapters['chapter_02.md'] = {
    status: 'draft',
    targetWords: 2000,
    goal: 'Дать определение предела последовательности и доказать базовые свойства.',
    summary: '',
    summaryUpdatedAt: 0,
    sections: [
      {
        key: 'sec-2-1',
        title: '2.1. Определение предела',
        bullets: ['Геометрический смысл ε-окрестности', 'Формальное определение Коши', 'Пример: 1/n → 0'],
        status: 'plan',
      },
      {
        key: 'sec-2-2',
        title: '2.2. Единственность предела',
        bullets: ['Доказательство от противного', 'Неравенство треугольника'],
        status: 'idea',
      },
    ],
  };
  return plan;
}

const READY_STATUS: AiServerStatus = {
  checked: true,
  proxyAvailable: true,
  hasServerKey: true,
  defaultBaseUrl: 'https://api.openai.com/v1',
  defaultModel: 'gpt-4o-mini',
};

const SAMPLE_DRAFT = `## 2.1. Определение предела

Интуитивно число $a$ называют **пределом** последовательности $(x_n)$, если её члены со временем попадают сколь угодно близко к $a$ и остаются там.

**Определение.** Число $a \\in \\mathbb{R}$ называется пределом последовательности $(x_n)$, если для любого $\\varepsilon > 0$ найдётся номер $N \\in \\mathbb{N}$ такой, что для всех $n > N$ выполняется $|x_n - a| < \\varepsilon$.`;

export const meta: ViewerAiWritingStudioStoryMeta = {
  title: 'Viewer/AiWritingStudio',
  component: 'viewer-ai-writing-studio',
  render: () => ReadyWithDraft(),
};

export const ReadyWithDraft = (): TemplateResult => html`
  <div style="height: 680px; width: 430px; display: flex; flex-direction: column; border: 1px solid var(--border-subtle);">
    <viewer-ai-writing-studio
      .open="${true}"
      .canEdit="${true}"
      .bookKey="${'analysis'}"
      .bookMeta="${SAMPLE_META}"
      .toc="${SAMPLE_TOC}"
      .bookPlan="${createSamplePlan()}"
      .currentChapterFile="${'chapter_02.md'}"
      .currentChapterTitle="${'Глава 2. Предел последовательности'}"
      .documentText="${'# Глава 2. Предел последовательности\n\nЧерновик.'}"
      .nextChapterFile="${'chapter_03.md'}"
      .serverStatus="${READY_STATUS}"
      .initialDraftText="${SAMPLE_DRAFT}"
    ></viewer-ai-writing-studio>
  </div>
`;

export const UnconfiguredState = (): TemplateResult => {
  const status: AiServerStatus = {
    checked: true,
    proxyAvailable: true,
    hasServerKey: false,
    defaultBaseUrl: '',
    defaultModel: '',
  };
  return html`
    <div style="height: 600px; width: 430px; display: flex; flex-direction: column; border: 1px solid var(--border-subtle);">
      <viewer-ai-writing-studio
        .open="${true}"
        .canEdit="${true}"
        .bookKey="${'analysis'}"
        .bookMeta="${SAMPLE_META}"
        .toc="${SAMPLE_TOC}"
        .bookPlan="${createSamplePlan()}"
        .currentChapterFile="${'chapter_02.md'}"
        .currentChapterTitle="${'Глава 2. Предел последовательности'}"
        .serverStatus="${status}"
      ></viewer-ai-writing-studio>
    </div>
  `;
};
