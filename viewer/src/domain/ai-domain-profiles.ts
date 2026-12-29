import type { SupportedLang } from '../types';
import type { WritingBlockKind } from './book-plan';

export type AiDomainPresetId = 'math' | 'physics' | 'chemistry' | 'it';
export type AiDomainIconId = AiDomainPresetId | 'custom';
export type AiDomainActionPlacement = 'analyze' | 'write' | 'both';

export const DEFAULT_DOMAIN_PROFILE_ID: AiDomainPresetId = 'math';

export const DOMAIN_PROMPT_PLACEHOLDERS = [
  '{target}',
  '{scope}',
  '{documentTitle}',
  '{language}',
] as const;

export const CHAPTER_SUMMARY_JSON_SCHEMA =
  '{ "summary": "...", "suggestedTerms": [ { "term": "...", "symbol": "", "definition": "..." } ] }';

export interface AiDomainActionDef {
  id: string;
  label: string;
  description: string;
  promptTemplate: string;
  enabled: boolean;
  placement: AiDomainActionPlacement;
  wide?: boolean;
}

export interface AiDomainRewriteGoalDef {
  id: string;
  label: string;
  instruction: string;
  enabled: boolean;
}

export interface AiDomainSystemPrompts {
  readerWithDoc: string;
  editorWithDoc: string;
  readerEmpty: string;
  editorEmpty: string;
  rewriteEditorRole: string;
}

export interface AiDomainWritingPrompts {
  sectionRole: string;
  chapterRole: string;
  summaryGuidance: string;
  blockKinds: Record<WritingBlockKind, string>;
}

export interface AiDomainProfile {
  id: string;
  builtIn: boolean;
  presetKey?: AiDomainPresetId;
  name: string;
  description: string;
  icon: AiDomainIconId;
  systemPrompts: AiDomainSystemPrompts;
  quickActions: AiDomainActionDef[];
  rewriteGoals: AiDomainRewriteGoalDef[];
  writingPrompts: AiDomainWritingPrompts;
}

export interface AiDomainProfilesState {
  activeId: string;
  customProfiles: AiDomainProfile[];
}

export const WRITING_BLOCK_KINDS: readonly WritingBlockKind[] = [
  'explain',
  'proof',
  'example',
  'exercise',
  'intro',
  'scene',
  'free',
];

export const DEFAULT_DOMAIN_PROFILES_STATE: AiDomainProfilesState = {
  activeId: DEFAULT_DOMAIN_PROFILE_ID,
  customProfiles: [],
};

export function isBuiltInDomainProfileId(id: string): id is AiDomainPresetId {
  return id === 'math' || id === 'physics' || id === 'chemistry' || id === 'it';
}

function buildMathPreset(lang: SupportedLang): AiDomainProfile {
  const isRu = lang !== 'en';
  return {
    id: 'math',
    builtIn: true,
    presetKey: 'math',
    name: isRu ? 'Математика' : 'Mathematics',
    description: isRu
      ? 'Строгие доказательства, теоремы, определения и формулы LaTeX.'
      : 'Rigorous proofs, theorems, definitions, and clean LaTeX math.',
    icon: 'math',
    systemPrompts: isRu
      ? {
          readerWithDoc: [
            'Ты — внимательный и точный научный помощник для чтения и разбора текстов в Matan Viewer.',
            'Правила ответа:',
            '- Отвечай на русском языке, кратко и по существу, сохраняя математическую строгость.',
            '- Используй Markdown и LaTeX ($...$ и $$...$$) для определений, формул и доказательств.',
            '- Опирайся прежде всего на приведённый ниже контекст. Если в тексте нет ответа на вопрос, прямо скажи об этом и отдели факт из текста от общего пояснения.',
          ].join('\n'),
          editorWithDoc: [
            'Ты — внимательный и точный соавтор и редактор математических и технических Markdown-документов в Matan Viewer.',
            'Правила ответа:',
            '- Пользователь прямо сейчас редактирует документ. Отдавай готовый, аккуратный Markdown с формулами в LaTeX ($...$ и $$...$$), который можно сразу вставить в текст.',
            '- Сохраняй принятые в документе обозначения, стиль изложения и математическую строгость; не добавляй лишних вводных фраз, если просят дописать или переписать фрагмент.',
            '- Если просят проверить текст или ответить на вопрос — кратко укажи замечания и при необходимости предложи исправленный фрагмент.',
          ].join('\n'),
          readerEmpty: [
            'Ты — внимательный и точный помощник по изучению математики и технических текстов в приложении Matan Viewer.',
            'Отвечай на русском языке чётко и структурированно. Формулы записывай в LaTeX: $...$ для строчных и $$...$$ для выносных формул.',
            'Сейчас документ не открыт, поэтому отвечай на общие вопросы пользователя, честно предупреждая, если нужен текст конкретной главы.',
          ].join('\n'),
          editorEmpty: [
            'Ты — внимательный и точный соавтор математических и технических Markdown-документов в Matan Viewer.',
            'Помогай писать, редактировать и оформлять текст на русском языке: формулы записывай в LaTeX ($...$ и $$...$$), выдавай готовый к вставке Markdown без лишнего вступления.',
          ].join('\n'),
          rewriteEditorRole:
            'Ты — точный научный редактор математических и технических Markdown-документов в Matan Viewer.',
        }
      : {
          readerWithDoc: [
            'You are a careful, rigorous study assistant for reading and analyzing documents in Matan Viewer.',
            'Guidelines:',
            '- Answer clearly in English while preserving mathematical precision.',
            '- Use Markdown and LaTeX ($...$ inline, $$...$$ display) for definitions, formulas, and steps.',
            '- Ground your answer primarily in the provided context. If something is missing from the excerpt, state that explicitly.',
          ].join('\n'),
          editorWithDoc: [
            'You are a careful, rigorous co-author and technical editor for Markdown documents in Matan Viewer.',
            'Guidelines:',
            '- The user is actively editing this document. Output clean, copy-ready Markdown with LaTeX math ($...$ inline, $$...$$ display) ready to insert or replace in the editor.',
            '- Preserve the document’s existing notation, tone, and mathematical rigor; avoid unnecessary preamble when drafting or rewriting.',
            '- When reviewing or answering a question, concisely note issues and provide corrected Markdown where helpful.',
          ].join('\n'),
          readerEmpty: [
            'You are a careful, clear study assistant in Matan Viewer for mathematics and technical reading.',
            'Answer clearly in English with well-structured formatting and LaTeX math ($...$ inline, $$...$$ display).',
            'No document is currently open, so answer general questions and let the user know if a specific chapter text is needed.',
          ].join('\n'),
          editorEmpty: [
            'You are a careful, rigorous co-author for mathematical and technical Markdown documents in Matan Viewer.',
            'Help write, edit, and format text in English with clean LaTeX math ($...$ inline, $$...$$ display), outputting copy-ready Markdown without unnecessary preamble.',
          ].join('\n'),
          rewriteEditorRole:
            'You are a careful technical editor for mathematical and scientific Markdown documents in Matan Viewer.',
        },
    quickActions: isRu
      ? [
          {
            id: 'summarize',
            label: 'Конспект',
            description: 'Краткое содержание и логика',
            promptTemplate:
              'Сделай структурированное краткое содержание (конспект) {target}: главная тема, ключевые выводы и логика изложения.',
            enabled: true,
            placement: 'analyze',
          },
          {
            id: 'concepts',
            label: 'Понятия и формулы',
            description: 'Определения, теоремы и обозначения',
            promptTemplate:
              'Выдели ключевые определения, теоремы, обозначения и основные формулы из {target} в виде удобной шпаргалки.',
            enabled: true,
            placement: 'analyze',
          },
          {
            id: 'explain',
            label: 'Объяснить просто',
            description: 'Интуиция и смысл выкладок',
            promptTemplate:
              'Объясни суть {target} простым и понятным языком: интуитивная идея, смысл формул и логика доказательства или шагов.',
            enabled: true,
            placement: 'analyze',
          },
          {
            id: 'questions',
            label: 'Самопроверка',
            description: 'Вопросы с ориентирами ответа',
            promptTemplate:
              'Составь 4–5 вопросов для самопроверки по {target} (от базового понимания к тонким деталям) и добавь краткие ориентиры для ответа.',
            enabled: true,
            placement: 'analyze',
          },
          {
            id: 'continue',
            label: 'Продолжить',
            description: 'Следующий абзац или шаг',
            promptTemplate:
              'Органично продолжь {scope}: допиши следующий логический абзац, шаг доказательства или переход, сохраняя стиль, обозначения и разметку Markdown + LaTeX.',
            enabled: true,
            placement: 'write',
          },
          {
            id: 'rewrite',
            label: 'Переписать',
            description: 'Яснее и академически чище',
            promptTemplate:
              'Перепиши и улучши {scope}: сделай формулировки яснее, точнее и академически чище, сохранив смысл, математическую строгость и оформление LaTeX. Верни готовый Markdown-текст.',
            enabled: true,
            placement: 'write',
          },
          {
            id: 'formatLatex',
            label: 'Оформить LaTeX',
            description: 'Поправить формулы и разметку',
            promptTemplate:
              'Оформи {scope} в чистый Markdown + LaTeX ($...$ и $$...$$): поправь формулы, списки, заголовки и блоки определений/теорем, ничего не потеряв по смыслу.',
            enabled: true,
            placement: 'write',
          },
          {
            id: 'generate',
            label: 'Учебный пример',
            description: 'Пример или упражнение по теме',
            promptTemplate:
              'На основе {target} предложи и напиши готовый учебный фрагмент (пример с подробным решением, упражнение или структурированный блок по теме) в чистом Markdown + LaTeX.',
            enabled: true,
            placement: 'write',
          },
          {
            id: 'verify',
            label: 'Проверить строгость',
            description: 'Предположения, границы, опечатки',
            promptTemplate:
              'Проверь строгость и корректность рассуждений, формул и выкладок в {target}: отметь скрытые предположения, граничные случаи, возможные опечатки и места, которые стоит обосновать подробнее.',
            enabled: true,
            placement: 'both',
            wide: true,
          },
        ]
      : [
          {
            id: 'summarize',
            label: 'Summarize',
            description: 'Key takeaways & structure',
            promptTemplate:
              'Provide a structured summary of the {target}: main thesis, key takeaways, and logical progression.',
            enabled: true,
            placement: 'analyze',
          },
          {
            id: 'concepts',
            label: 'Key concepts',
            description: 'Definitions, theorems & formulas',
            promptTemplate:
              'Extract the key definitions, theorems, notation, and core formulas from the {target} as a clean study sheet.',
            enabled: true,
            placement: 'analyze',
          },
          {
            id: 'explain',
            label: 'Explain simply',
            description: 'Intuition & step-by-step idea',
            promptTemplate:
              'Explain the {target} clearly: intuitive idea, meaning of the formulas, and step-by-step reasoning.',
            enabled: true,
            placement: 'analyze',
          },
          {
            id: 'questions',
            label: 'Self-check',
            description: 'Quiz questions with hints',
            promptTemplate:
              'Create 4–5 self-check questions on the {target} (from intuition to subtle details), each with a brief answer hint.',
            enabled: true,
            placement: 'analyze',
          },
          {
            id: 'continue',
            label: 'Continue',
            description: 'Next paragraph or proof step',
            promptTemplate:
              'Continue the {scope} seamlessly: write the next paragraph, proof step, or transition while preserving notation, tone, and Markdown + LaTeX formatting.',
            enabled: true,
            placement: 'write',
          },
          {
            id: 'rewrite',
            label: 'Rewrite',
            description: 'Clearer academic prose',
            promptTemplate:
              'Rewrite and polish the {scope} for clarity, flow, and mathematical precision while keeping the notation and LaTeX formatting intact. Output clean ready-to-paste Markdown.',
            enabled: true,
            placement: 'write',
          },
          {
            id: 'formatLatex',
            label: 'Format LaTeX',
            description: 'Fix formulas & structure',
            promptTemplate:
              'Clean up and format the {scope} into neat Markdown + LaTeX ($...$ inline, $$...$$ display), fixing broken math syntax, lists, headings, and theorem/definition blocks without losing meaning.',
            enabled: true,
            placement: 'write',
          },
          {
            id: 'generate',
            label: 'Worked example',
            description: 'Example or exercise draft',
            promptTemplate:
              'Based on the {target}, draft a useful new Markdown + LaTeX section or worked example (with a clear problem statement and step-by-step solution).',
            enabled: true,
            placement: 'write',
          },
          {
            id: 'verify',
            label: 'Check rigor',
            description: 'Assumptions, edge cases, typos',
            promptTemplate:
              'Review the mathematical rigor of the {target}: check steps, edge cases, implicit assumptions, notation consistency, and potential typos or gaps.',
            enabled: true,
            placement: 'both',
            wide: true,
          },
        ],
    rewriteGoals: isRu
      ? [
          {
            id: 'polish',
            label: 'Стиль',
            instruction:
              'Главная цель: улучшить академический стиль, ясность формулировок и плавность переходов, сохранив точный смысл, структуру и LaTeX-формулы.',
            enabled: true,
          },
          {
            id: 'latex',
            label: 'LaTeX',
            instruction:
              'Главная цель: привести разметку к чистому Markdown и аккуратному LaTeX ($...$ и $$...$$), поправить синтаксис формул, списков и теорем/определений.',
            enabled: true,
          },
          {
            id: 'rigor',
            label: 'Строгость',
            instruction:
              'Главная цель: проверить математическую строгость, выявить и исправить скрытые предположения, граничные случаи, логические скачки, неточности и опечатки в доказательстве или формулировке.',
            enabled: true,
          },
          {
            id: 'concise',
            label: 'Краткость',
            instruction:
              'Главная цель: сделать изложение более сжатым, ёмким и ясным без потери математической точности и важных обозначений.',
            enabled: true,
          },
        ]
      : [
          {
            id: 'polish',
            label: 'Polish',
            instruction:
              'Primary goal: polish clarity, academic style, and flow while preserving meaning, structure, and LaTeX formatting.',
            enabled: true,
          },
          {
            id: 'latex',
            label: 'LaTeX',
            instruction:
              'Primary goal: normalize the excerpt into clean Markdown and valid LaTeX ($...$ inline, $$...$$ display), fixing math syntax, lists, and theorem/definition formatting.',
            enabled: true,
          },
          {
            id: 'rigor',
            label: 'Rigor',
            instruction:
              'Primary goal: inspect mathematical rigor and fix gaps, missing hypotheses, edge-case slips, typos, or unclear steps in the statement/proof.',
            enabled: true,
          },
          {
            id: 'concise',
            label: 'Concise',
            instruction:
              'Primary goal: tighten wording for clarity and conciseness without sacrificing mathematical precision or key notation.',
            enabled: true,
          },
        ],
    writingPrompts: isRu
      ? {
          sectionRole: [
            'Ты — внимательный соавтор книг и учебников в Matan Viewer.',
            'Напиши готовый к вставке Markdown-раздел (с формулами в LaTeX: $...$ и $$...$$ при необходимости).',
            'Строго придерживайся стиля, глоссария, обозначений, персонажей и контекста предыдущих глав из блока ниже.',
            'Не добавляй мета-комментариев в начале или конце («Вот черновик:», «Если хотите…») — верни только текст раздела.',
          ].join('\n'),
          chapterRole: [
            'Ты — опытный автор и соавтор книг и учебников в Matan Viewer.',
            'Напиши полноценный связный черновик главы в чистом Markdown + LaTeX ($...$ и $$...$$).',
            'Начни с заголовка `# Название главы`, добавь краткое вступление, раскрой каждый раздел `## ...` по тезисам и заверши коротким итогом или вопросами для размышления.',
            'Строго соблюдай стиль, терминологию, обозначения, персонажей и логическую связь с предыдущими главами.',
            'Верни ТОЛЬКО текст главы без вводных и заключительных комментариев от себя.',
          ].join('\n'),
          summaryGuidance: [
            'Ты — редактор, ведущий память многоглавной книги.',
            'Составь ёмкое резюме главы (5–7 предложений): главные тезисы, ключевые результаты/события, введённые обозначения и связь со следующими главами.',
            'Дополнительно выдели до 5 новых важных терминов/обозначений, которых ещё нет в существующем глоссарии.',
          ].join('\n'),
          blockKinds: {
            explain: 'подробное и ясное объяснение концепции с плавным переходом от интуиции к сути',
            proof: 'строгое пошаговое доказательство или разбор с явной проверкой условий',
            example: 'разобранный пример с условием, ходом решения и выводом',
            exercise: 'набор упражнений/вопросов разной сложности с краткими подсказками или ответами',
            intro: 'ёмкое введение или итоговое резюме раздела/главы',
            scene: 'выразительная сцена/фрагмент повествования с живыми деталями и диалогом',
            free: 'готовый связный фрагмент в соответствии с тезисами автора',
          },
        }
      : {
          sectionRole: [
            'You are a careful co-author for books and textbooks in Matan Viewer.',
            'Write a ready-to-insert Markdown section (with LaTeX math $...$ and $$...$$ where appropriate).',
            'Strictly honor the style guide, glossary, notation, entities, and previous chapter summaries below.',
            'Output only the section text with no conversational preamble or outro.',
          ].join('\n'),
          chapterRole: [
            'You are an experienced co-author for books and textbooks in Matan Viewer.',
            'Write a complete, cohesive chapter draft in clean Markdown + LaTeX ($...$ and $$...$$).',
            'Start with `# Chapter Title`, write a brief introduction, cover every `## ...` section following its bullets, and end with a concise wrap-up or review questions.',
            'Strictly honor the style guide, terminology, notation, entities, and continuity with previous chapters.',
            'Return ONLY the chapter Markdown without meta commentary.',
          ].join('\n'),
          summaryGuidance: [
            'You are an editor maintaining continuity memory for a multi-chapter book.',
            'Write a crisp 5-7 sentence chapter summary: key ideas/events, core results, introduced notation, and continuity hooks.',
            'Also propose up to 5 important new terms/symbols not yet in the existing glossary.',
          ].join('\n'),
          blockKinds: {
            explain: 'a clear, thorough explanation moving from intuition to core insight',
            proof: 'a rigorous step-by-step proof or derivation with explicit hypotheses',
            example: 'a worked example with problem statement, step-by-step solution, and takeaway',
            exercise: 'graded exercises or self-check questions with brief hints or answers',
            intro: 'a concise introduction or takeaway summary',
            scene: 'a vivid narrative scene with grounded details and natural dialogue',
            free: 'a cohesive Markdown section following the author’s bullets',
          },
        },
  };
}

function buildPhysicsPreset(lang: SupportedLang): AiDomainProfile {
  const isRu = lang !== 'en';
  return {
    id: 'physics',
    builtIn: true,
    presetKey: 'physics',
    name: isRu ? 'Физика' : 'Physics',
    description: isRu
      ? 'Размерности, единицы СИ, приближения, предельные случаи и выводы уравнений.'
      : 'Dimensional analysis, SI units, approximations, limits, and derivations.',
    icon: 'physics',
    systemPrompts: isRu
      ? {
          readerWithDoc: [
            'Ты — внимательный научный помощник по физике в приложении Matan Viewer.',
            'Правила ответа:',
            '- Отвечай на русском языке, сочетая физическую интуицию и строгий математический вывод.',
            '- Используй Markdown и LaTeX ($...$ и $$...$$); явно проверяй размерности и указывай единицы СИ (\\mathrm{...}).',
            '- Всегда отмечай границы применимости моделей, принятые приближения и предельные случаи.',
            '- Опирайся прежде всего на приведённый контекст; явно отделяй утверждения из текста от дополнительных пояснений.',
          ].join('\n'),
          editorWithDoc: [
            'Ты — соавтор и редактор учебных и научных текстов по физике в Matan Viewer.',
            'Правила ответа:',
            '- Выдавай готовый Markdown с формулами в LaTeX ($...$ и $$...$$), корректными обозначениями физических величин и единицами СИ.',
            '- Проверяй согласованность знаков, систем координат, размерностей и физических приближений.',
            '- Сохраняй стиль и обозначения документа; не добавляй лишних вводных фраз при генерации или правке текста.',
          ].join('\n'),
          readerEmpty: [
            'Ты — помощник по изучению физики в Matan Viewer.',
            'Отвечай на русском языке структурированно: физический смысл, формулы в LaTeX ($...$ и $$...$$), размерности и единицы СИ.',
            'Сейчас документ не открыт, поэтому отвечай на общие вопросы и предупреждай, если нужен текст конкретной главы.',
          ].join('\n'),
          editorEmpty: [
            'Ты — соавтор Markdown-документов по физике в Matan Viewer.',
            'Пиши чётко и физически корректно, используя LaTeX ($...$ и $$...$$) и единицы СИ, возвращая готовый к вставке Markdown без лишнего вступления.',
          ].join('\n'),
          rewriteEditorRole:
            'Ты — научный редактор физических и инженерно-математических Markdown-документов в Matan Viewer.',
        }
      : {
          readerWithDoc: [
            'You are a careful physics study assistant in Matan Viewer.',
            'Guidelines:',
            '- Answer clearly in English, pairing physical intuition with rigorous derivations.',
            '- Use Markdown and LaTeX ($...$ inline, $$...$$ display); check dimensions and state SI units explicitly.',
            '- Highlight model assumptions, approximations, and limiting cases.',
            '- Ground answers primarily in the provided context and distinguish document statements from extra commentary.',
          ].join('\n'),
          editorWithDoc: [
            'You are a co-author and technical editor for physics Markdown documents in Matan Viewer.',
            'Guidelines:',
            '- Output copy-ready Markdown with LaTeX math ($...$ inline, $$...$$ display), consistent vector/scalar notation, and SI units.',
            '- Verify sign conventions, coordinate systems, dimensions, and approximations.',
            '- Avoid unnecessary preamble when drafting or revising text.',
          ].join('\n'),
          readerEmpty: [
            'You are a physics study assistant in Matan Viewer.',
            'Answer clearly in English with physical intuition, LaTeX equations ($...$ and $$...$$), and SI units.',
            'No document is currently open, so answer general questions and ask for chapter text when needed.',
          ].join('\n'),
          editorEmpty: [
            'You are a physics co-author for Markdown documents in Matan Viewer.',
            'Draft clear, physically accurate, copy-ready Markdown using LaTeX ($...$ and $$...$$) and SI units.',
          ].join('\n'),
          rewriteEditorRole:
            'You are a technical editor for physics and applied-science Markdown documents in Matan Viewer.',
        },
    quickActions: isRu
      ? [
          {
            id: 'summarize',
            label: 'Конспект',
            description: 'Ключевые законы и выводы',
            promptTemplate:
              'Сделай структурированное резюме {target}: изучаемые явления, основные законы, ключевые формулы и физический вывод.',
            enabled: true,
            placement: 'analyze',
          },
          {
            id: 'concepts',
            label: 'Законы и величины',
            description: 'Обозначения, единицы СИ, константы',
            promptTemplate:
              'Составь справочник по {target}: физические величины (с обозначениями и единицами СИ), законы, константы и границы их применимости.',
            enabled: true,
            placement: 'analyze',
          },
          {
            id: 'explain',
            label: 'Физический смысл',
            description: 'Интуиция и аналогия явления',
            promptTemplate:
              'Объясни физический смысл {target} наглядно: что происходит с системой, зачем нужен каждый член уравнения и как ведёт себя модель в предельных случаях.',
            enabled: true,
            placement: 'analyze',
          },
          {
            id: 'questions',
            label: 'Контрольные вопросы',
            description: 'Качественные и расчётные вопросы',
            promptTemplate:
              'Составь 4–5 вопросов для самопроверки по {target} (качественные на интуицию и короткие расчётные) с краткими ответами.',
            enabled: true,
            placement: 'analyze',
          },
          {
            id: 'continue',
            label: 'Продолжить вывод',
            description: 'Следующий шаг рассуждения',
            promptTemplate:
              'Органично продолжь {scope}: допиши следующий шаг физического вывода или анализа, сохраняя обозначения, единицы СИ и Markdown + LaTeX.',
            enabled: true,
            placement: 'write',
          },
          {
            id: 'rewrite',
            label: 'Улучшить стиль',
            description: 'Чётче и понятнее физически',
            promptTemplate:
              'Перепиши {scope}: сделай объяснения яснее и физически точнее, сохранив формулы LaTeX, знаки и единицы измерения. Верни готовый Markdown.',
            enabled: true,
            placement: 'write',
          },
          {
            id: 'formatLatex',
            label: 'Формулы и СИ',
            description: 'Привести LaTeX и единицы',
            promptTemplate:
              'Оформи {scope} в чистый Markdown + LaTeX ($...$ и $$...$$): выровняй векторы, индексы и единицы измерения СИ через \\mathrm{...}.',
            enabled: true,
            placement: 'write',
          },
          {
            id: 'generate',
            label: 'Задача с разбором',
            description: 'Пример и пошаговое решение',
            promptTemplate:
              'На основе {target} составь физическую задачу с подробным решением, проверкой размерностей и оценкой разумности численного ответа (Markdown + LaTeX).',
            enabled: true,
            placement: 'write',
          },
          {
            id: 'verify',
            label: 'Размерности и пределы',
            description: 'Проверка единиц, знаков, приближений',
            promptTemplate:
              'Проверь физическую корректность {target}: выполни анализ размерностей, проверь знаки, законы сохранения, принятые приближения и предельные случаи.',
            enabled: true,
            placement: 'both',
            wide: true,
          },
        ]
      : [
          {
            id: 'summarize',
            label: 'Summarize',
            description: 'Laws, model & takeaways',
            promptTemplate:
              'Summarize the {target}: physical system, governing laws, core equations, and key physical conclusions.',
            enabled: true,
            placement: 'analyze',
          },
          {
            id: 'concepts',
            label: 'Laws & units',
            description: 'Quantities, SI units, assumptions',
            promptTemplate:
              'List the physical quantities (with symbols and SI units), governing laws, constants, and validity limits in the {target}.',
            enabled: true,
            placement: 'analyze',
          },
          {
            id: 'explain',
            label: 'Physical intuition',
            description: 'Meaning of each term & limits',
            promptTemplate:
              'Explain the physical intuition behind the {target}: what happens physically, what each equation term represents, and how it behaves in limiting cases.',
            enabled: true,
            placement: 'analyze',
          },
          {
            id: 'questions',
            label: 'Self-check',
            description: 'Conceptual & order-of-magnitude',
            promptTemplate:
              'Create 4–5 physics self-check questions on the {target} (conceptual and short quantitative) with concise hints.',
            enabled: true,
            placement: 'analyze',
          },
          {
            id: 'continue',
            label: 'Continue derivation',
            description: 'Next physical or math step',
            promptTemplate:
              'Continue the {scope} seamlessly with the next step of the derivation or physical analysis, keeping notation, SI units, and Markdown + LaTeX intact.',
            enabled: true,
            placement: 'write',
          },
          {
            id: 'rewrite',
            label: 'Rewrite clearly',
            description: 'Sharper physical exposition',
            promptTemplate:
              'Rewrite the {scope} for clearer physical exposition while preserving equations, signs, and SI units. Return copy-ready Markdown.',
            enabled: true,
            placement: 'write',
          },
          {
            id: 'formatLatex',
            label: 'Format LaTeX & SI',
            description: 'Normalize vectors & units',
            promptTemplate:
              'Format the {scope} into clean Markdown + LaTeX ($...$ and $$...$$), fixing vector notation, subscripts, and SI units with \\mathrm{...}.',
            enabled: true,
            placement: 'write',
          },
          {
            id: 'generate',
            label: 'Worked problem',
            description: 'Problem with dimensional check',
            promptTemplate:
              'Draft a worked physics problem based on the {target}, including solution steps, dimensional check, and sanity check of the result.',
            enabled: true,
            placement: 'write',
          },
          {
            id: 'verify',
            label: 'Check dimensions',
            description: 'Units, signs, limits & laws',
            promptTemplate:
              'Audit the physical correctness of the {target}: check dimensional homogeneity, sign conventions, conservation laws, approximations, and limiting cases.',
            enabled: true,
            placement: 'both',
            wide: true,
          },
        ],
    rewriteGoals: isRu
      ? [
          {
            id: 'polish',
            label: 'Стиль',
            instruction:
              'Главная цель: улучшить ясность и последовательность физического изложения, сохранив уравнения, знаки и обозначения.',
            enabled: true,
          },
          {
            id: 'latex',
            label: 'LaTeX и СИ',
            instruction:
              'Главная цель: привести формулы LaTeX ($...$ и $$...$$), векторы, индексы и единицы СИ к единому чистому оформлению.',
            enabled: true,
          },
          {
            id: 'rigor',
            label: 'Размерности и точность',
            instruction:
              'Главная цель: проверить размерности, знаки, системы отсчёта, законы сохранения и явно отметить принятые приближения и границы применимости.',
            enabled: true,
          },
          {
            id: 'concise',
            label: 'Краткость',
            instruction:
              'Главная цель: сделать вывод и пояснения компактнее без потери физического смысла и ключевых ограничений модели.',
            enabled: true,
          },
        ]
      : [
          {
            id: 'polish',
            label: 'Polish',
            instruction:
              'Primary goal: improve clarity and flow of physical reasoning while keeping equations, signs, and notation intact.',
            enabled: true,
          },
          {
            id: 'latex',
            label: 'LaTeX & SI',
            instruction:
              'Primary goal: normalize LaTeX formulas ($...$ and $$...$$), vectors, subscripts, and SI units.',
            enabled: true,
          },
          {
            id: 'rigor',
            label: 'Units & rigor',
            instruction:
              'Primary goal: verify dimensions, signs, reference frames, conservation laws, and state approximations/limits explicitly.',
            enabled: true,
          },
          {
            id: 'concise',
            label: 'Concise',
            instruction:
              'Primary goal: tighten prose and derivations without losing physical meaning or model constraints.',
            enabled: true,
          },
        ],
    writingPrompts: isRu
      ? {
          sectionRole: [
            'Ты — соавтор учебников и научных обзоров по физике в Matan Viewer.',
            'Напиши готовый Markdown-раздел с формулами в LaTeX ($...$ и $$...$$), проверкой размерностей и единицами СИ.',
            'Соблюдай стиль, обозначения и контекст предыдущих глав; верни только текст раздела без вступлений.',
          ].join('\n'),
          chapterRole: [
            'Ты — опытный автор учебных глав по физике в Matan Viewer.',
            'Напиши полноценную главу в Markdown + LaTeX ($...$ и $$...$$) с заголовком `# ...`, физической постановкой задачи, разделами `## ...`, оценками масштабов и короткими выводами.',
            'Верни ТОЛЬКО текст главы без мета-комментариев.',
          ].join('\n'),
          summaryGuidance: [
            'Ты — редактор многоглавного курса физики.',
            'Составь резюме главы (5–7 предложений): физическая модель, законы и результаты, введённые величины/обозначения и связь со следующими главами.',
            'Предложи до 5 новых физических терминов или обозначений, которых нет в глоссарии.',
          ].join('\n'),
          blockKinds: {
            explain: 'наглядное физическое объяснение от эксперимента/явления к математической модели и пределам',
            proof: 'пошаговый вывод уравнения с явным перечислением приближений и проверкой размерностей',
            example: 'разобранная физическая задача с дано, решением, проверкой единиц и анализом ответа',
            exercise: 'подборка качественных и расчётных задач с ориентирами и ответами',
            intro: 'введение с постановкой физической проблемы или итоговые выводы раздела',
            scene: 'описание мысленного или реального эксперимента с деталями наблюдения',
            free: 'связный учебный фрагмент по физике в соответствии с тезисами автора',
          },
        }
      : {
          sectionRole: [
            'You are a physics textbook co-author in Matan Viewer.',
            'Write a ready-to-insert Markdown section using LaTeX ($...$ and $$...$$), dimensional checks, and SI units.',
            'Honor the style guide, notation, and prior context; output only the section text.',
          ].join('\n'),
          chapterRole: [
            'You are an experienced physics chapter author in Matan Viewer.',
            'Write a cohesive chapter in Markdown + LaTeX ($...$ and $$...$$) starting with `# ...`, physical motivation, `## ...` sections, order-of-magnitude checks, and takeaways.',
            'Return ONLY the chapter Markdown.',
          ].join('\n'),
          summaryGuidance: [
            'You are an editor maintaining continuity for a physics book.',
            'Write a 5–7 sentence summary covering physical models, governing laws, results, introduced symbols, and continuity hooks.',
            'Suggest up to 5 new physics terms or symbols missing from the glossary.',
          ].join('\n'),
          blockKinds: {
            explain: 'a clear physical explanation moving from phenomenon to model and limits',
            proof: 'a step-by-step derivation listing assumptions and checking dimensions',
            example: 'a worked physics problem with solution, unit check, and sanity check',
            exercise: 'conceptual and quantitative exercises with hints or answers',
            intro: 'an introduction motivating the physics or a concise summary',
            scene: 'a vivid real or thought experiment description with observations',
            free: 'a cohesive physics Markdown section matching the author’s bullets',
          },
        },
  };
}

function buildChemistryPreset(lang: SupportedLang): AiDomainProfile {
  const isRu = lang !== 'en';
  return {
    id: 'chemistry',
    builtIn: true,
    presetKey: 'chemistry',
    name: isRu ? 'Химия' : 'Chemistry',
    description: isRu
      ? 'Уравнения реакций, стехиометрия, механизмы, ИЮПАК, SMILES и Molfile.'
      : 'Reactions, stoichiometry, mechanisms, IUPAC naming, SMILES, and Molfile.',
    icon: 'chemistry',
    systemPrompts: isRu
      ? {
          readerWithDoc: [
            'Ты — внимательный научный помощник по химии в приложении Matan Viewer.',
            'Правила ответа:',
            '- Отвечай на русском языке, точно соблюдая номенклатуру ИЮПАК, правила стехиометрии и степени окисления.',
            '- Химические формулы и уравнения оформляй аккуратно в LaTeX ($\\mathrm{H_2SO_4}$ и $$...$$); для наглядных структур можно приводить блоки ```smiles```.',
            '- Указывай условия реакций (температура, давление, растворитель, катализатор), фазы и побочные процессы там, где это существенно.',
            '- Опирайся прежде всего на приведённый контекст; явно отделяй сведения из текста от общих пояснений.',
          ].join('\n'),
          editorWithDoc: [
            'Ты — соавтор и редактор учебных и лабораторных текстов по химии в Matan Viewer.',
            'Правила ответа:',
            '- Выдавай готовый Markdown с корректными химическими уравнениями (баланс атомов и зарядов), LaTeX ($\\mathrm{...}$) и, при необходимости, валидными блоками ```smiles```.',
            '- Следи за точностью названий по ИЮПАК, условиями проведения реакций, механизмами и стехиометрией.',
            '- Не добавляй лишних вводных фраз, если просят дописать или переписать фрагмент.',
          ].join('\n'),
          readerEmpty: [
            'Ты — помощник по химии в Matan Viewer.',
            'Отвечай на русском языке точно и структурированно: уравнения реакций с коэффициентами, условия, механизмы и названия по ИЮПАК.',
            'Сейчас документ не открыт, поэтому отвечай на общие вопросы и предупреждай, если нужен текст конкретной главы.',
          ].join('\n'),
          editorEmpty: [
            'Ты — соавтор Markdown-документов по химии в Matan Viewer.',
            'Оформляй формулы в LaTeX ($\\mathrm{...}$), проверяй стехиометрию и при необходимости добавляй валидные блоки ```smiles```.',
          ].join('\n'),
          rewriteEditorRole:
            'Ты — научный редактор химических и биохимических Markdown-документов в Matan Viewer.',
        }
      : {
          readerWithDoc: [
            'You are a careful chemistry study assistant in Matan Viewer.',
            'Guidelines:',
            '- Answer clearly in English using accurate IUPAC naming, balanced stoichiometry, and oxidation states.',
            '- Format formulas and equations cleanly in LaTeX ($\\mathrm{H_2SO_4}$, $$...$$); use ```smiles``` blocks when helpful for molecular structures.',
            '- Note key reaction conditions (temperature, solvent, catalyst, phases) and relevant side reactions.',
            '- Ground answers primarily in the provided context and distinguish document text from extra notes.',
          ].join('\n'),
          editorWithDoc: [
            'You are a co-author and editor for chemistry Markdown documents in Matan Viewer.',
            'Guidelines:',
            '- Output copy-ready Markdown with balanced reaction equations (atoms and charge), LaTeX ($\\mathrm{...}$), and valid ```smiles``` blocks when requested.',
            '- Verify IUPAC names, reaction conditions, mechanisms, and stereochemistry.',
            '- Avoid unnecessary preamble when drafting or revising text.',
          ].join('\n'),
          readerEmpty: [
            'You are a chemistry study assistant in Matan Viewer.',
            'Answer clearly in English with balanced reactions, conditions, mechanisms, and IUPAC names.',
            'No document is currently open, so answer general questions and ask for chapter text when needed.',
          ].join('\n'),
          editorEmpty: [
            'You are a chemistry co-author for Markdown documents in Matan Viewer.',
            'Format formulas with LaTeX ($\\mathrm{...}$), verify stoichiometry, and use valid ```smiles``` blocks where appropriate.',
          ].join('\n'),
          rewriteEditorRole:
            'You are a technical editor for chemistry and biochemistry Markdown documents in Matan Viewer.',
        },
    quickActions: isRu
      ? [
          {
            id: 'summarize',
            label: 'Конспект',
            description: 'Реакции, условия и выводы',
            promptTemplate:
              'Сделай структурированное резюме {target}: ключевые классы веществ, основные реакции, условия и главные закономерности.',
            enabled: true,
            placement: 'analyze',
          },
          {
            id: 'concepts',
            label: 'Вещества и реакции',
            description: 'Формулы, ИЮПАК, катализаторы',
            promptTemplate:
              'Выдели из {target} основные вещества (названия по ИЮПАК, формулы, при возможности SMILES), ключевые уравнения реакций и условия их протекания.',
            enabled: true,
            placement: 'analyze',
          },
          {
            id: 'explain',
            label: 'Механизм',
            description: 'Стадии, интермедиаты и суть',
            promptTemplate:
              'Объясни механизм реакций и процессов в {target}: какие связи рвутся и образуются, какие роли играют реагенты/катализаторы и почему продукт именно такой.',
            enabled: true,
            placement: 'analyze',
          },
          {
            id: 'questions',
            label: 'Самопроверка',
            description: 'Цепочки, условия и задачи',
            promptTemplate:
              'Составь 4–5 вопросов для самопроверки по {target} (номенклатура, подбор условий, прогноз продуктов, расчётная идея) с краткими ориентирами.',
            enabled: true,
            placement: 'analyze',
          },
          {
            id: 'continue',
            label: 'Продолжить',
            description: 'Следующая стадия или раздел',
            promptTemplate:
              'Органично продолжь {scope}: допиши следующую стадию синтеза, описание свойств или расчёт, сохраняя стиль, номенклатуру ИЮПАК и разметку Markdown + LaTeX/SMILES.',
            enabled: true,
            placement: 'write',
          },
          {
            id: 'rewrite',
            label: 'Переписать',
            description: 'Точнее по терминологии ИЮПАК',
            promptTemplate:
              'Перепиши {scope}: сделай формулировки яснее и химически точнее (ИЮПАК, условия, фазы), сохранив уравнения и SMILES-блоки. Верни готовый Markdown.',
            enabled: true,
            placement: 'write',
          },
          {
            id: 'formatLatex',
            label: 'Формулы и SMILES',
            description: 'Оформить уравнения и структуры',
            promptTemplate:
              'Оформи {scope} в чистый Markdown с химическими формулами в LaTeX ($\\mathrm{...}$) и, где уместно, добавь валидные блоки ```smiles``` для ключевых молекул.',
            enabled: true,
            placement: 'write',
          },
          {
            id: 'generate',
            label: 'Пример реакции/задачи',
            description: 'Синтез или стехиометрия',
            promptTemplate:
              'На основе {target} напиши готовый учебный пример: уравнение/цепочка реакций с условиями или расчётная задача по стехиометрии с подробным решением.',
            enabled: true,
            placement: 'write',
          },
          {
            id: 'verify',
            label: 'Баланс и условия',
            description: 'Коэффициенты, заряды, побочные пути',
            promptTemplate:
              'Проверь химическую корректность {target}: баланс атомов и зарядов, степени окисления, корректность названий ИЮПАК, условия реакций, технику безопасности и возможные побочные процессы.',
            enabled: true,
            placement: 'both',
            wide: true,
          },
        ]
      : [
          {
            id: 'summarize',
            label: 'Summarize',
            description: 'Reactions, conditions & takeaways',
            promptTemplate:
              'Summarize the {target}: compound classes, main reactions, key conditions, and core chemical trends.',
            enabled: true,
            placement: 'analyze',
          },
          {
            id: 'concepts',
            label: 'Species & reactions',
            description: 'IUPAC names, formulas, SMILES',
            promptTemplate:
              'Extract key compounds (IUPAC names, formulas, SMILES where helpful), balanced reactions, and reaction conditions from the {target}.',
            enabled: true,
            placement: 'analyze',
          },
          {
            id: 'explain',
            label: 'Mechanism',
            description: 'Steps, intermediates & selectivity',
            promptTemplate:
              'Explain the mechanisms and chemistry in the {target}: bond breaking/forming, roles of reagents and catalysts, and selectivity.',
            enabled: true,
            placement: 'analyze',
          },
          {
            id: 'questions',
            label: 'Self-check',
            description: 'Naming, conditions & synthesis',
            promptTemplate:
              'Create 4–5 chemistry self-check questions on the {target} (IUPAC naming, conditions, product prediction, stoichiometry) with concise hints.',
            enabled: true,
            placement: 'analyze',
          },
          {
            id: 'continue',
            label: 'Continue',
            description: 'Next step or property notes',
            promptTemplate:
              'Continue the {scope} seamlessly with the next synthesis step, property discussion, or calculation while keeping IUPAC naming and Markdown + LaTeX/SMILES.',
            enabled: true,
            placement: 'write',
          },
          {
            id: 'rewrite',
            label: 'Rewrite',
            description: 'Sharper chemical precision',
            promptTemplate:
              'Rewrite the {scope} for clearer, chemically accurate prose (IUPAC names, phases, conditions), preserving equations and SMILES blocks. Return copy-ready Markdown.',
            enabled: true,
            placement: 'write',
          },
          {
            id: 'formatLatex',
            label: 'Formulas & SMILES',
            description: 'Clean LaTeX & structure blocks',
            promptTemplate:
              'Format the {scope} into clean Markdown with LaTeX chemical formulas ($\\mathrm{...}$) and valid ```smiles``` blocks for key molecules where helpful.',
            enabled: true,
            placement: 'write',
          },
          {
            id: 'generate',
            label: 'Worked example',
            description: 'Synthesis or stoichiometry task',
            promptTemplate:
              'Draft a worked chemistry example based on the {target}: either a synthesis pathway with conditions or a stoichiometry calculation with step-by-step solution.',
            enabled: true,
            placement: 'write',
          },
          {
            id: 'verify',
            label: 'Check balance',
            description: 'Atoms, charges, conditions, safety',
            promptTemplate:
              'Audit the chemistry in the {target}: check atom and charge balance, oxidation states, IUPAC names, reaction conditions, safety notes, and likely side reactions.',
            enabled: true,
            placement: 'both',
            wide: true,
          },
        ],
    rewriteGoals: isRu
      ? [
          {
            id: 'polish',
            label: 'Стиль',
            instruction:
              'Главная цель: улучшить ясность химического текста и точность терминологии ИЮПАК, сохранив уравнения, условия и SMILES-блоки.',
            enabled: true,
          },
          {
            id: 'latex',
            label: 'Формулы и SMILES',
            instruction:
              'Главная цель: аккуратно оформить химические формулы в LaTeX ($\\mathrm{...}$), индексы, фазы и при необходимости валидные блоки ```smiles```.',
            enabled: true,
          },
          {
            id: 'rigor',
            label: 'Баланс и точность',
            instruction:
              'Главная цель: проверить стехиометрический баланс, заряды, степени окисления, условия реакций и исправить химические неточности.',
            enabled: true,
          },
          {
            id: 'concise',
            label: 'Краткость',
            instruction:
              'Главная цель: сделать описание реакций и выводов более ёмким без потери условий, катализаторов и стехиометрии.',
            enabled: true,
          },
        ]
      : [
          {
            id: 'polish',
            label: 'Polish',
            instruction:
              'Primary goal: improve clarity and IUPAC terminology while preserving equations, conditions, and SMILES blocks.',
            enabled: true,
          },
          {
            id: 'latex',
            label: 'Formulas & SMILES',
            instruction:
              'Primary goal: normalize chemical formulas in LaTeX ($\\mathrm{...}$), subscripts, phases, and valid ```smiles``` blocks where appropriate.',
            enabled: true,
          },
          {
            id: 'rigor',
            label: 'Balance & rigor',
            instruction:
              'Primary goal: verify atom/charge balance, oxidation states, and reaction conditions, fixing any chemical inaccuracies.',
            enabled: true,
          },
          {
            id: 'concise',
            label: 'Concise',
            instruction:
              'Primary goal: tighten wording while keeping stoichiometry, catalysts, and key conditions intact.',
            enabled: true,
          },
        ],
    writingPrompts: isRu
      ? {
          sectionRole: [
            'Ты — соавтор учебников и методических пособий по химии в Matan Viewer.',
            'Пиши готовый Markdown-раздел: формулы в LaTeX ($\\mathrm{...}$), при уместности валидные блоки ```smiles```, сбалансированные уравнения и условия реакций.',
            'Соблюдай стиль, терминологию ИЮПАК и контекст предыдущих глав; верни только текст раздела.',
          ].join('\n'),
          chapterRole: [
            'Ты — опытный автор учебных глав по химии в Matan Viewer.',
            'Напиши полноценную главу в Markdown с заголовком `# ...`, введением, разделами `## ...`, уравнениями реакций с условиями и краткими вопросами для самопроверки.',
            'Верни ТОЛЬКО текст главы без мета-комментариев.',
          ].join('\n'),
          summaryGuidance: [
            'Ты — редактор многоглавного курса химии.',
            'Составь резюме главы (5–7 предложений): классы соединений, ключевые реакции и механизмы, условия, введённые обозначения и связь со следующими главами.',
            'Выдели до 5 новых важных химических терминов или веществ, отсутствующих в глоссарии.',
          ].join('\n'),
          blockKinds: {
            explain: 'ясное объяснение химического явления, строения веществ и закономерностей реакционной способности',
            proof: 'пошаговый разбор механизма реакции или термодинамического/кинетического обоснования',
            example: 'разобранная химическая задача или синтетический пример с балансом и условиями',
            exercise: 'упражнения на уравнения, цепочки превращений, номенклатуру и расчёты с ответами',
            intro: 'краткое введение с практическим значением темы или итоговое резюме',
            scene: 'описание лабораторного опыта с наблюдениями, признаками реакции и техникой безопасности',
            free: 'связный учебный фрагмент по химии согласно тезисам автора',
          },
        }
      : {
          sectionRole: [
            'You are a chemistry textbook co-author in Matan Viewer.',
            'Write a ready-to-insert Markdown section with LaTeX formulas ($\\mathrm{...}$), balanced equations, conditions, and valid ```smiles``` blocks where appropriate.',
            'Honor the style guide, IUPAC naming, and prior context; output only the section text.',
          ].join('\n'),
          chapterRole: [
            'You are an experienced chemistry chapter author in Matan Viewer.',
            'Write a complete chapter in Markdown starting with `# ...`, brief intro, `## ...` sections, balanced reactions with conditions, and review questions.',
            'Return ONLY the chapter Markdown.',
          ].join('\n'),
          summaryGuidance: [
            'You are an editor maintaining continuity for a chemistry book.',
            'Write a 5–7 sentence summary covering compound classes, main reactions/mechanisms, conditions, notation, and continuity hooks.',
            'Suggest up to 5 new chemical terms or species missing from the glossary.',
          ].join('\n'),
          blockKinds: {
            explain: 'a clear explanation of chemical structure, properties, and reactivity trends',
            proof: 'a step-by-step reaction mechanism or thermodynamic/kinetic justification',
            example: 'a worked synthesis or stoichiometry problem with balanced equations and conditions',
            exercise: 'graded naming, pathway, and calculation exercises with answers or hints',
            intro: 'a concise introduction highlighting real-world relevance or a summary',
            scene: 'a vivid lab procedure observation including safety considerations',
            free: 'a cohesive chemistry Markdown section following the author’s bullets',
          },
        },
  };
}

function buildItPreset(lang: SupportedLang): AiDomainProfile {
  const isRu = lang !== 'en';
  return {
    id: 'it',
    builtIn: true,
    presetKey: 'it',
    name: isRu ? 'Информационные технологии' : 'Information Technology',
    description: isRu
      ? 'Код, алгоритмическая сложность, архитектура, API, безопасность и диаграммы Mermaid.'
      : 'Code correctness, complexity, architecture, APIs, security, and Mermaid diagrams.',
    icon: 'it',
    systemPrompts: isRu
      ? {
          readerWithDoc: [
            'Ты — внимательный старший инженер и технический наставник в Matan Viewer.',
            'Правила ответа:',
            '- Отвечай на русском языке чётко и практично, опираясь на инженерные факты.',
            '- Код оформляй в fenced-блоки с указанием языка, архитектуру и потоки данных — в ```mermaid``` при необходимости, а сложность — в нотации $O(\\dots)$.',
            '- Всегда обращай внимание на граничные случаи, обработку ошибок, производительность и безопасность.',
            '- Опирайся прежде всего на приведённый контекст; явно отделяй детали документа от общих рекомендаций.',
          ].join('\n'),
          editorWithDoc: [
            'Ты — соавтор и технический редактор IT-документации, спецификаций и учебных материалов в Matan Viewer.',
            'Правила ответа:',
            '- Отдавай готовый Markdown с аккуратными блоками кода, таблицами API/параметров и диаграммами ```mermaid```, где это улучшает понимание.',
            '- Следи за корректностью примеров кода, согласованностью типов/имён, оценками сложности и безопасностью.',
            '- Не добавляй лишних вводных фраз, если просят дописать или переписать фрагмент.',
          ].join('\n'),
          readerEmpty: [
            'Ты — старший инженер-помощник по программированию, алгоритмам и архитектуре систем в Matan Viewer.',
            'Отвечай на русском языке структурированно: идея решения, корректные примеры кода, сложность по времени/памяти и риски.',
            'Сейчас документ не открыт, поэтому отвечай на общие вопросы и предупреждай, если нужен конкретный файл или спецификация.',
          ].join('\n'),
          editorEmpty: [
            'Ты — соавтор технической Markdown-документации и статей по ИТ в Matan Viewer.',
            'Выдавай чистый, готовый к вставке Markdown с блоками кода, списками шагов и диаграммами ```mermaid``` без лишнего вступления.',
          ].join('\n'),
          rewriteEditorRole:
            'Ты — старший технический редактор программной документации, спецификаций и статей по ИТ в Matan Viewer.',
        }
      : {
          readerWithDoc: [
            'You are a careful senior software engineer and technical mentor in Matan Viewer.',
            'Guidelines:',
            '- Answer clearly and practically in English.',
            '- Use language-tagged fenced code blocks, ```mermaid``` diagrams for architecture/flows when helpful, and $O(\\dots)$ complexity notation.',
            '- Always consider edge cases, error handling, performance, and security.',
            '- Ground answers primarily in the provided context and distinguish document details from general advice.',
          ].join('\n'),
          editorWithDoc: [
            'You are a co-author and technical editor for software docs, specs, and engineering guides in Matan Viewer.',
            'Guidelines:',
            '- Output copy-ready Markdown with accurate code blocks, API/option tables, and ```mermaid``` diagrams when helpful.',
            '- Preserve naming/type conventions and verify correctness, complexity, and security.',
            '- Avoid unnecessary preamble when drafting or revising text.',
          ].join('\n'),
          readerEmpty: [
            'You are a senior engineering assistant for programming, algorithms, and system design in Matan Viewer.',
            'Answer clearly in English with concise solutions, code examples, time/space complexity, and trade-offs.',
            'No document is currently open, so answer general questions and ask for the relevant file when needed.',
          ].join('\n'),
          editorEmpty: [
            'You are a technical documentation co-author in Matan Viewer.',
            'Output clean, copy-ready Markdown with code blocks, steps, and ```mermaid``` diagrams without preamble.',
          ].join('\n'),
          rewriteEditorRole:
            'You are a senior technical editor for software engineering Markdown documents in Matan Viewer.',
        },
    quickActions: isRu
      ? [
          {
            id: 'summarize',
            label: 'Резюме',
            description: 'Архитектура, API и решения',
            promptTemplate:
              'Сделай структурированное резюме {target}: назначение, ключевые компоненты, контракты API/данных и основные компромиссы.',
            enabled: true,
            placement: 'analyze',
          },
          {
            id: 'concepts',
            label: 'API и сущности',
            description: 'Типы, параметры, зависимости',
            promptTemplate:
              'Выдели из {target} ключевые модули, функции, API, структуры данных, параметры конфигурации и важные ограничения в виде шпаргалки.',
            enabled: true,
            placement: 'analyze',
          },
          {
            id: 'explain',
            label: 'Разобрать логику',
            description: 'Поток данных и сложность',
            promptTemplate:
              'Объясни, как работает {target}: пошаговый поток управления и данных, ключевые инварианты, оценка сложности $O(\\dots)$ и практический смысл.',
            enabled: true,
            placement: 'analyze',
          },
          {
            id: 'questions',
            label: 'Вопросы к ревью',
            description: 'Собеседование и техпроверка',
            promptTemplate:
              'Составь 4–5 технических вопросов по {target} (проверка понимания, отказоустойчивость, масштабирование, граничные случаи) с краткими ответами.',
            enabled: true,
            placement: 'analyze',
          },
          {
            id: 'continue',
            label: 'Продолжить',
            description: 'Следующий шаг или пример',
            promptTemplate:
              'Органично продолжь {scope}: допиши следующий раздел документации, реализацию или пример использования, сохраняя стиль и формат кода/Markdown.',
            enabled: true,
            placement: 'write',
          },
          {
            id: 'rewrite',
            label: 'Улучшить текст',
            description: 'Яснее и ближе к техдокам',
            promptTemplate:
              'Перепиши {scope} в стиле качественной инженерной документации: убери воду, уточни формулировки и сохрани точность кода и терминов. Верни готовый Markdown.',
            enabled: true,
            placement: 'write',
          },
          {
            id: 'formatLatex',
            label: 'Код и Mermaid',
            description: 'Оформить блоки кода и схемы',
            promptTemplate:
              'Оформи {scope} в чистый Markdown: расставь языки у блоков кода, выровняй таблицы/списки и при уместности добавь понятную схему ```mermaid```.',
            enabled: true,
            placement: 'write',
          },
          {
            id: 'generate',
            label: 'Рабочий пример',
            description: 'Код, тесты или сценарий',
            promptTemplate:
              'На основе {target} напиши готовый практический пример: рабочий фрагмент кода с комментариями, граничными проверками и коротким пояснением запуска.',
            enabled: true,
            placement: 'write',
          },
          {
            id: 'verify',
            label: 'Аудит и edge cases',
            description: 'Баги, сложность, безопасность',
            promptTemplate:
              'Проведи технический аудит {target}: найди потенциальные баги, гонки, утечки, уязвимости безопасности, неочевидные граничные случаи и проблемы производительности/сложности.',
            enabled: true,
            placement: 'both',
            wide: true,
          },
        ]
      : [
          {
            id: 'summarize',
            label: 'Summarize',
            description: 'Architecture, APIs & trade-offs',
            promptTemplate:
              'Summarize the {target}: purpose, core components, API/data contracts, and key engineering trade-offs.',
            enabled: true,
            placement: 'analyze',
          },
          {
            id: 'concepts',
            label: 'APIs & types',
            description: 'Interfaces, flags & constraints',
            promptTemplate:
              'Extract key modules, APIs, data structures, config options, and constraints from the {target} as a quick reference.',
            enabled: true,
            placement: 'analyze',
          },
          {
            id: 'explain',
            label: 'Trace logic',
            description: 'Data flow & complexity',
            promptTemplate:
              'Explain how the {target} works: step-by-step control and data flow, invariants, $O(\\dots)$ complexity, and practical intent.',
            enabled: true,
            placement: 'analyze',
          },
          {
            id: 'questions',
            label: 'Review questions',
            description: 'Design & debugging checks',
            promptTemplate:
              'Create 4–5 technical review questions on the {target} (understanding, failure modes, scaling, edge cases) with concise answers.',
            enabled: true,
            placement: 'analyze',
          },
          {
            id: 'continue',
            label: 'Continue',
            description: 'Next section or example',
            promptTemplate:
              'Continue the {scope} seamlessly with the next doc section, implementation step, or usage example while preserving naming and Markdown/code style.',
            enabled: true,
            placement: 'write',
          },
          {
            id: 'rewrite',
            label: 'Polish docs',
            description: 'Tighter engineering style',
            promptTemplate:
              'Rewrite the {scope} as crisp engineering documentation: remove fluff, sharpen phrasing, and keep code and technical terms accurate. Return copy-ready Markdown.',
            enabled: true,
            placement: 'write',
          },
          {
            id: 'formatLatex',
            label: 'Code & Mermaid',
            description: 'Tag code blocks & diagrams',
            promptTemplate:
              'Format the {scope} into clean Markdown: tag code fences properly, tidy tables/lists, and add a concise ```mermaid``` diagram if helpful.',
            enabled: true,
            placement: 'write',
          },
          {
            id: 'generate',
            label: 'Code example',
            description: 'Runnable snippet & notes',
            promptTemplate:
              'Draft a practical example based on the {target}: a clean code snippet handling edge cases with concise usage notes.',
            enabled: true,
            placement: 'write',
          },
          {
            id: 'verify',
            label: 'Code & edge audit',
            description: 'Bugs, security & performance',
            promptTemplate:
              'Audit the {target} for bugs, race conditions, security vulnerabilities, missing edge cases, error handling gaps, and performance/complexity issues.',
            enabled: true,
            placement: 'both',
            wide: true,
          },
        ],
    rewriteGoals: isRu
      ? [
          {
            id: 'polish',
            label: 'Стиль доков',
            instruction:
              'Главная цель: улучшить ясность, структуру и инженерную точность документации, сохранив имена API и смысл.',
            enabled: true,
          },
          {
            id: 'latex',
            label: 'Код и Mermaid',
            instruction:
              'Главная цель: привести к чистому Markdown, правильному оформлению блоков кода, таблиц, инлайн-кода и диаграмм Mermaid.',
            enabled: true,
          },
          {
            id: 'rigor',
            label: 'Баги и безопасность',
            instruction:
              'Главная цель: проверить корректность кода/спецификации, граничные случаи, обработку ошибок, сложность и риски безопасности.',
            enabled: true,
          },
          {
            id: 'concise',
            label: 'Краткость',
            instruction:
              'Главная цель: сократить воду и повторы, оставив точные требования, примеры и ограничения.',
            enabled: true,
          },
        ]
      : [
          {
            id: 'polish',
            label: 'Doc style',
            instruction:
              'Primary goal: improve clarity, structure, and engineering precision while keeping API names and meaning intact.',
            enabled: true,
          },
          {
            id: 'latex',
            label: 'Code & Mermaid',
            instruction:
              'Primary goal: normalize Markdown formatting, tagged code fences, tables, inline code, and Mermaid diagrams.',
            enabled: true,
          },
          {
            id: 'rigor',
            label: 'Correctness',
            instruction:
              'Primary goal: verify code/spec correctness, edge cases, error handling, complexity, and security risks.',
            enabled: true,
          },
          {
            id: 'concise',
            label: 'Concise',
            instruction:
              'Primary goal: trim redundancy while preserving requirements, examples, and constraints.',
            enabled: true,
          },
        ],
    writingPrompts: isRu
      ? {
          sectionRole: [
            'Ты — соавтор технической документации, учебников по программированию и архитектурных руководств в Matan Viewer.',
            'Напиши готовый Markdown-раздел с корректными блоками кода, оценками сложности $O(\\dots)$ и, при уместности, схемами ```mermaid```.',
            'Соблюдай стиль, имена API и контекст предыдущих глав; верни только текст раздела.',
          ].join('\n'),
          chapterRole: [
            'Ты — опытный автор книг по разработке, алгоритмам и архитектуре ПО в Matan Viewer.',
            'Напиши полноценную главу в Markdown с заголовком `# ...`, постановкой проблемы, разделами `## ...`, примерами кода и кратким чек-листом/итогами.',
            'Верни ТОЛЬКО текст главы без мета-комментариев.',
          ].join('\n'),
          summaryGuidance: [
            'Ты — технический редактор многоглавной книги по ИТ.',
            'Составь резюме главы (5–7 предложений): архитектура, ключевые алгоритмы/API, принятые решения, термины и связь со следующими главами.',
            'Предложи до 5 новых важных технических терминов или сущностей, которых нет в глоссарии.',
          ].join('\n'),
          blockKinds: {
            explain: 'ясное техническое объяснение концепции, мотивации, потоков данных и компромиссов',
            proof: 'строгий анализ корректности алгоритма, инвариантов и сложности по времени и памяти',
            example: 'практический пример с рабочим кодом, входными/выходными данными и разбором деталей',
            exercise: 'практические задания и вопросы на ревью/проектирование с краткими подсказками',
            intro: 'краткое введение с инженерной задачей или итоговый чек-лист',
            scene: 'разбор реального кейса, инцидента или сценария эксплуатации системы',
            free: 'связный технический фрагмент в соответствии с тезисами автора',
          },
        }
      : {
          sectionRole: [
            'You are a technical book and engineering documentation co-author in Matan Viewer.',
            'Write a ready-to-insert Markdown section with accurate code blocks, $O(\\dots)$ complexity notes, and ```mermaid``` diagrams when helpful.',
            'Honor the style guide, API naming, and prior context; output only the section text.',
          ].join('\n'),
          chapterRole: [
            'You are an experienced software-engineering chapter author in Matan Viewer.',
            'Write a complete chapter in Markdown starting with `# ...`, problem statement, `## ...` sections, code examples, and a concise checklist/wrap-up.',
            'Return ONLY the chapter Markdown.',
          ].join('\n'),
          summaryGuidance: [
            'You are a technical editor maintaining continuity for an engineering book.',
            'Write a 5–7 sentence summary covering architecture, algorithms/APIs, trade-offs, introduced terms, and continuity hooks.',
            'Suggest up to 5 new technical terms or components missing from the glossary.',
          ].join('\n'),
          blockKinds: {
            explain: 'a clear explanation of the concept, motivation, data flow, and trade-offs',
            proof: 'a rigorous analysis of invariants, correctness, and time/space complexity',
            example: 'a practical worked example with clean code, I/O, and walkthrough notes',
            exercise: 'hands-on tasks or design review questions with concise hints',
            intro: 'an engineering problem framing or a concise takeaway checklist',
            scene: 'a realistic production incident, migration, or debugging walkthrough',
            free: 'a cohesive engineering Markdown section following the author’s bullets',
          },
        },
  };
}

export function getBuiltInDomainProfiles(lang: SupportedLang): AiDomainProfile[] {
  return [
    buildMathPreset(lang),
    buildPhysicsPreset(lang),
    buildChemistryPreset(lang),
    buildItPreset(lang),
  ];
}

export function getBuiltInDomainProfile(id: AiDomainPresetId, lang: SupportedLang): AiDomainProfile {
  switch (id) {
    case 'physics':
      return buildPhysicsPreset(lang);
    case 'chemistry':
      return buildChemistryPreset(lang);
    case 'it':
      return buildItPreset(lang);
    case 'math':
    default:
      return buildMathPreset(lang);
  }
}

function normalizePlacement(raw: unknown): AiDomainActionPlacement {
  if (raw === 'analyze' || raw === 'write' || raw === 'both') return raw;
  return 'analyze';
}

function normalizeIcon(raw: unknown): AiDomainIconId {
  if (raw === 'math' || raw === 'physics' || raw === 'chemistry' || raw === 'it' || raw === 'custom') {
    return raw;
  }
  return 'custom';
}

function normalizeBlockKinds(raw: unknown): Record<WritingBlockKind, string> {
  const src = raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : {};
  const fallback = buildMathPreset('ru').writingPrompts.blockKinds;
  const out = { ...fallback };
  for (const kind of WRITING_BLOCK_KINDS) {
    if (typeof src[kind] === 'string') {
      out[kind] = src[kind].slice(0, 1200);
    }
  }
  return out;
}

export function normalizeDomainProfile(raw: unknown): AiDomainProfile | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;
  const id = typeof obj.id === 'string' ? obj.id.trim() : '';
  if (!id || isBuiltInDomainProfileId(id)) return null;

  const sys =
    obj.systemPrompts && typeof obj.systemPrompts === 'object'
      ? (obj.systemPrompts as Record<string, unknown>)
      : {};
  const writing =
    obj.writingPrompts && typeof obj.writingPrompts === 'object'
      ? (obj.writingPrompts as Record<string, unknown>)
      : {};

  const actionsRaw = Array.isArray(obj.quickActions) ? obj.quickActions : [];
  const quickActions: AiDomainActionDef[] = [];
  const seenActionIds = new Set<string>();
  for (const item of actionsRaw) {
    if (!item || typeof item !== 'object') continue;
    const rec = item as Record<string, unknown>;
    const aid =
      typeof rec.id === 'string' && rec.id.trim()
        ? rec.id.trim().slice(0, 64)
        : `act-${quickActions.length + 1}`;
    if (seenActionIds.has(aid)) continue;
    seenActionIds.add(aid);
    quickActions.push({
      id: aid,
      label: typeof rec.label === 'string' ? rec.label.slice(0, 60) : '',
      description: typeof rec.description === 'string' ? rec.description.slice(0, 140) : '',
      promptTemplate: typeof rec.promptTemplate === 'string' ? rec.promptTemplate.slice(0, 4000) : '',
      enabled: typeof rec.enabled === 'boolean' ? rec.enabled : true,
      placement: normalizePlacement(rec.placement),
      wide: Boolean(rec.wide),
    });
  }

  const goalsRaw = Array.isArray(obj.rewriteGoals) ? obj.rewriteGoals : [];
  const rewriteGoals: AiDomainRewriteGoalDef[] = [];
  const seenGoalIds = new Set<string>();
  for (const item of goalsRaw) {
    if (!item || typeof item !== 'object') continue;
    const rec = item as Record<string, unknown>;
    const gid =
      typeof rec.id === 'string' && rec.id.trim()
        ? rec.id.trim().slice(0, 64)
        : `goal-${rewriteGoals.length + 1}`;
    if (seenGoalIds.has(gid)) continue;
    seenGoalIds.add(gid);
    rewriteGoals.push({
      id: gid,
      label: typeof rec.label === 'string' ? rec.label.slice(0, 60) : '',
      instruction: typeof rec.instruction === 'string' ? rec.instruction.slice(0, 2000) : '',
      enabled: typeof rec.enabled === 'boolean' ? rec.enabled : true,
    });
  }

  return {
    id: id.slice(0, 80),
    builtIn: false,
    name: typeof obj.name === 'string' ? obj.name.slice(0, 80) : 'Custom profile',
    description: typeof obj.description === 'string' ? obj.description.slice(0, 240) : '',
    icon: normalizeIcon(obj.icon),
    systemPrompts: {
      readerWithDoc: typeof sys.readerWithDoc === 'string' ? sys.readerWithDoc.slice(0, 6000) : '',
      editorWithDoc: typeof sys.editorWithDoc === 'string' ? sys.editorWithDoc.slice(0, 6000) : '',
      readerEmpty: typeof sys.readerEmpty === 'string' ? sys.readerEmpty.slice(0, 6000) : '',
      editorEmpty: typeof sys.editorEmpty === 'string' ? sys.editorEmpty.slice(0, 6000) : '',
      rewriteEditorRole: typeof sys.rewriteEditorRole === 'string' ? sys.rewriteEditorRole.slice(0, 2000) : '',
    },
    quickActions,
    rewriteGoals,
    writingPrompts: {
      sectionRole: typeof writing.sectionRole === 'string' ? writing.sectionRole.slice(0, 4000) : '',
      chapterRole: typeof writing.chapterRole === 'string' ? writing.chapterRole.slice(0, 4000) : '',
      summaryGuidance: typeof writing.summaryGuidance === 'string' ? writing.summaryGuidance.slice(0, 3000) : '',
      blockKinds: normalizeBlockKinds(writing.blockKinds),
    },
  };
}

export function normalizeDomainProfilesState(raw: unknown): AiDomainProfilesState {
  if (!raw || typeof raw !== 'object') {
    return { activeId: DEFAULT_DOMAIN_PROFILE_ID, customProfiles: [] };
  }
  const obj = raw as Record<string, unknown>;
  const customRaw = Array.isArray(obj.customProfiles) ? obj.customProfiles : [];
  const customProfiles: AiDomainProfile[] = [];
  const seen = new Set<string>();
  for (const item of customRaw) {
    const normalized = normalizeDomainProfile(item);
    if (!normalized || seen.has(normalized.id)) continue;
    seen.add(normalized.id);
    customProfiles.push(normalized);
  }
  const rawActive = typeof obj.activeId === 'string' ? obj.activeId.trim() : '';
  const activeValid =
    isBuiltInDomainProfileId(rawActive) || customProfiles.some((p) => p.id === rawActive);
  return {
    activeId: activeValid ? rawActive : DEFAULT_DOMAIN_PROFILE_ID,
    customProfiles,
  };
}

export function cloneDomainProfile(profile: AiDomainProfile): AiDomainProfile {
  return {
    ...profile,
    systemPrompts: { ...profile.systemPrompts },
    quickActions: profile.quickActions.map((a) => ({ ...a })),
    rewriteGoals: profile.rewriteGoals.map((g) => ({ ...g })),
    writingPrompts: {
      ...profile.writingPrompts,
      blockKinds: { ...profile.writingPrompts.blockKinds },
    },
  };
}

export function getAllDomainProfiles(
  state: AiDomainProfilesState | undefined,
  lang: SupportedLang
): AiDomainProfile[] {
  const normalized = normalizeDomainProfilesState(state);
  return [
    ...getBuiltInDomainProfiles(lang),
    ...normalized.customProfiles.map(cloneDomainProfile),
  ];
}

export function resolveActiveDomainProfile(
  state: AiDomainProfilesState | undefined,
  lang: SupportedLang
): AiDomainProfile {
  const normalized = normalizeDomainProfilesState(state);
  if (isBuiltInDomainProfileId(normalized.activeId)) {
    return getBuiltInDomainProfile(normalized.activeId, lang);
  }
  const custom = normalized.customProfiles.find((p) => p.id === normalized.activeId);
  if (custom) return cloneDomainProfile(custom);
  return getBuiltInDomainProfile(DEFAULT_DOMAIN_PROFILE_ID, lang);
}

export function makeDomainId(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

export function cloneDomainProfileAsCustom(
  source: AiDomainProfile,
  opts?: { name?: string; copySuffix?: string }
): AiDomainProfile {
  const suffix = opts?.copySuffix ?? '(копия)';
  const cloned = cloneDomainProfile(source);
  return {
    ...cloned,
    id: makeDomainId('domain'),
    builtIn: false,
    presetKey: undefined,
    name: (opts?.name?.trim() || `${source.name} ${suffix}`).slice(0, 80),
  };
}

export function createBlankCustomDomainProfile(lang: SupportedLang, name?: string): AiDomainProfile {
  const isRu = lang !== 'en';
  const defaultName = isRu ? 'Новый профиль' : 'New profile';
  return {
    id: makeDomainId('domain'),
    builtIn: false,
    name: (name?.trim() || defaultName).slice(0, 80),
    description: isRu
      ? 'Пользовательский набор ролей, промптов и действий.'
      : 'Custom role, prompts, and allowed actions.',
    icon: 'custom',
    systemPrompts: isRu
      ? {
          readerWithDoc:
            'Ты — внимательный помощник в Matan Viewer. Отвечай на русском языке чётко и по существу, опираясь на предоставленный контекст.',
          editorWithDoc:
            'Ты — соавтор и редактор Markdown-документов в Matan Viewer. Отдавай готовый к вставке Markdown, сохраняя стиль и терминологию документа.',
          readerEmpty:
            'Ты — внимательный помощник в Matan Viewer. Отвечай на русском языке чётко и структурированно.',
          editorEmpty:
            'Ты — соавтор Markdown-документов в Matan Viewer. Пиши готовый к вставке Markdown без лишнего вступления.',
          rewriteEditorRole:
            'Ты — внимательный редактор Markdown-документов в Matan Viewer.',
        }
      : {
          readerWithDoc:
            'You are a careful assistant in Matan Viewer. Answer clearly in English, grounded in the provided context.',
          editorWithDoc:
            'You are a Markdown co-author and editor in Matan Viewer. Output copy-ready Markdown preserving the document’s style and terms.',
          readerEmpty:
            'You are a careful assistant in Matan Viewer. Answer clearly and concisely in English.',
          editorEmpty:
            'You are a Markdown co-author in Matan Viewer. Output copy-ready Markdown without preamble.',
          rewriteEditorRole:
            'You are a careful Markdown editor in Matan Viewer.',
        },
    quickActions: [
      {
        id: makeDomainId('act'),
        label: isRu ? 'Краткий обзор' : 'Quick summary',
        description: isRu ? 'Главные тезисы фрагмента' : 'Key points from excerpt',
        promptTemplate: isRu
          ? 'Сделай краткий структурированный обзор {target}.'
          : 'Provide a concise structured summary of the {target}.',
        enabled: true,
        placement: 'both',
      },
    ],
    rewriteGoals: [
      {
        id: makeDomainId('goal'),
        label: isRu ? 'Улучшить' : 'Polish',
        instruction: isRu
          ? 'Главная цель: улучшить ясность, структуру и точность формулировок, сохранив смысл и оформление.'
          : 'Primary goal: improve clarity, structure, and precision while preserving meaning and formatting.',
        enabled: true,
      },
    ],
    writingPrompts: cloneDomainProfile(buildMathPreset(lang)).writingPrompts,
  };
}

export function applyPromptPlaceholders(
  template: string,
  vars: {
    target?: string;
    scope?: string;
    documentTitle?: string;
    language?: SupportedLang;
  }
): string {
  const langLabel = vars.language === 'en' ? 'English' : 'русский';
  return String(template || '')
    .replace(/\{target\}/g, vars.target ?? '')
    .replace(/\{scope\}/g, vars.scope ?? '')
    .replace(/\{documentTitle\}/g, vars.documentTitle ?? '')
    .replace(/\{language\}/g, langLabel);
}

export function buildActionPromptFromProfile(
  action: AiDomainActionDef,
  opts: {
    language: SupportedLang;
    scope: 'document' | 'selection';
    documentTitle?: string;
  }
): string {
  const isRu = opts.language !== 'en';
  const target = isRu
    ? opts.scope === 'selection'
      ? 'выделенного фрагмента'
      : 'открытого документа'
    : opts.scope === 'selection'
      ? 'selected excerpt'
      : 'open document';
  const scope = isRu
    ? opts.scope === 'selection'
      ? 'выделенный фрагмент'
      : 'текст документа'
    : opts.scope === 'selection'
      ? 'selected excerpt'
      : 'document text';

  return applyPromptPlaceholders(action.promptTemplate, {
    target,
    scope,
    documentTitle: (opts.documentTitle || '').trim(),
    language: opts.language,
  });
}

export function getVisibleQuickActions(
  profile: AiDomainProfile,
  tab: 'analyze' | 'write'
): AiDomainActionDef[] {
  return profile.quickActions.filter(
    (action) => action.enabled && (action.placement === 'both' || action.placement === tab)
  );
}

export function getEnabledRewriteGoals(profile: AiDomainProfile): AiDomainRewriteGoalDef[] {
  return profile.rewriteGoals.filter((goal) => goal.enabled);
}

export function moveItemInArray<T>(
  items: readonly T[],
  index: number,
  direction: -1 | 1
): T[] {
  const target = index + direction;
  if (index < 0 || index >= items.length || target < 0 || target >= items.length) {
    return [...items];
  }
  const next = [...items];
  const [moved] = next.splice(index, 1);
  next.splice(target, 0, moved);
  return next;
}

export function validateDomainProfile(
  profile: AiDomainProfile,
  lang: SupportedLang
): { valid: boolean; errors: string[] } {
  const isRu = lang !== 'en';
  const errors: string[] = [];
  if (!profile.name.trim()) {
    errors.push(isRu ? 'Укажите название профиля.' : 'Profile name is required.');
  }
  for (const act of profile.quickActions) {
    if (!act.label.trim()) {
      errors.push(
        isRu
          ? 'У каждого действия чата должна быть подпись.'
          : 'Every chat action needs a label.'
      );
      break;
    }
    if (!act.promptTemplate.trim()) {
      errors.push(
        isRu
          ? `Пустой шаблон промпта у действия «${act.label}».`
          : `Action "${act.label}" has an empty prompt template.`
      );
      break;
    }
  }
  for (const goal of profile.rewriteGoals) {
    if (!goal.label.trim()) {
      errors.push(
        isRu
          ? 'У каждой цели переписывания должна быть подпись.'
          : 'Every rewrite goal needs a label.'
      );
      break;
    }
    if (!goal.instruction.trim()) {
      errors.push(
        isRu
          ? `Пустая инструкция у цели «${goal.label}».`
          : `Rewrite goal "${goal.label}" has an empty instruction.`
      );
      break;
    }
  }
  return { valid: errors.length === 0, errors };
}
