import { html, type TemplateResult } from 'lit';
import type { BookCatalogEntry } from '../../../domain/book-tools';
import './viewer-book-catalog';

export interface StoryMeta {
  title: string;
  component: string;
  description: string;
}

export interface StoryVariant {
  name: string;
  render: () => TemplateResult;
}

const SAMPLE_ENTRIES: BookCatalogEntry[] = [
  {
    id: 'chapter_01.md:14',
    key: 'def:1.1',
    kind: 'def',
    number: '1.1',
    title: 'Определение 1.1',
    subtitle: 'ограниченное множество',
    difficulty: null,
    file: 'chapter_01.md',
    chapterLabel: 'Глава 1. Действительные числа',
    sectionLabel: '1.1. Ограниченные множества',
    headingSlug: '11-ogranichennye-mnozhestva',
    line: 14,
    markdown: '**Определение 1.1 (ограниченное множество).** Множество $E \\subset \\mathbb{R}$ называется *ограниченным сверху*, если существует $M \\in \\mathbb{R}$ такое, что $x \\leqslant M$ для всех $x \\in E$.',
    excerpt: 'Множество $E \\subset \\mathbb{R}$ называется ограниченным сверху, если существует $M \\in \\mathbb{R}$ такое, что $x \\leqslant M$ для всех $x \\in E$.',
    searchText: 'определение 1.1 ограниченное множество множество e subset r называется ограниченным сверху',
  },
  {
    id: 'chapter_01.md:38',
    key: 'thm:1.2',
    kind: 'thm',
    number: '1.2',
    title: 'Теорема 1.2',
    subtitle: 'Кантора о мощности булеана',
    difficulty: 'medium',
    file: 'chapter_01.md',
    chapterLabel: 'Глава 1. Действительные числа',
    sectionLabel: '1.2. Мощность множеств',
    headingSlug: '12-moshchnost-mnozhestv',
    line: 38,
    markdown: '**Теорема 1.2 (Кантора о мощности булеана, ◐).** Для любого множества $A$ не существует сюръекции $A \\to \\mathcal{P}(A)$.',
    excerpt: 'Для любого множества $A$ не существует сюръекции $A \\to \\mathcal{P}(A)$.',
    searchText: 'теорема 1.2 кантора о мощности булеана для любого множества a не существует сюръекции',
  },
  {
    id: 'chapter_01.md:72',
    key: 'exr:1.1',
    kind: 'exr',
    number: '1.1',
    title: 'Упр. 1.1',
    subtitle: '',
    difficulty: 'basic',
    file: 'chapter_01.md',
    chapterLabel: 'Глава 1. Действительные числа',
    sectionLabel: 'Упражнения к главе 1',
    headingSlug: 'uprazhneniya-k-glave-1',
    line: 72,
    markdown: 'Упр. 1.1. Найдите $\\sup E$ и $\\inf E$ для множества $E = \\{1 - 1/n : n \\in \\mathbb{N}\\}$.',
    excerpt: 'Найдите $\\sup E$ и $\\inf E$ для множества $E = \\{1 - 1/n : n \\in \\mathbb{N}\\}$.',
    searchText: 'упр. 1.1 найдите sup e и inf e для множества',
    answerEntry: {
      key: 'ans:1.1',
      title: 'Упр. 1.1',
      file: 'appendix_B.md',
      chapterLabel: 'Приложение Б. Ответы',
      line: 10,
      headingSlug: 'glava-1',
      markdown: '**Упр. 1.1.** $\\inf E = 0$ (достигается при $n=1$), $\\sup E = 1$ (не достигается).',
    },
  },
  {
    id: 'chapter_02.md:94',
    key: 'prob:2.8',
    kind: 'prob',
    number: '2.8',
    title: 'Задача 2.8',
    subtitle: 'критерий Коши',
    difficulty: 'hard',
    file: 'chapter_02.md',
    chapterLabel: 'Глава 2. Предел последовательности',
    sectionLabel: '2.3. Фундаментальные последовательности',
    headingSlug: '23-fundamentalnye-posledovatelnosti',
    line: 94,
    markdown: '**Задача 2.8 (критерий Коши, ★).** Докажите сходимость последовательности $x_n = \\sum_{k=1}^{n} \\frac{\\sin k}{2^k}$.',
    excerpt: 'Докажите сходимость последовательности $x_n = \\sum_{k=1}^{n} \\frac{\\sin k}{2^k}$.',
    searchText: 'задача 2.8 критерий коши докажите сходимость последовательности',
  },
];

export const meta: StoryMeta = {
  title: 'Viewer/Book Catalog',
  component: 'viewer-book-catalog',
  description: 'Unified searchable catalog of definitions, theorems, lemmas, examples, and exercises with type and difficulty (● / ◐ / ★) filters.',
};

export const stories: StoryVariant[] = [
  {
    name: 'Populated Book Catalog',
    render: () => html`
      <viewer-book-catalog
        .entries="${SAMPLE_ENTRIES}"
        .activeFile="${'chapter_01.md'}"
        .knownRefs="${new Set(['def:1.1', 'thm:1.2', 'exr:1.1', 'ans:1.1', 'prob:2.8'])}"
      ></viewer-book-catalog>
    `,
  },
  {
    name: 'Empty Book',
    render: () => html`
      <viewer-book-catalog .entries="${[]}"></viewer-book-catalog>
    `,
  },
  {
    name: 'Indexing Loading State',
    render: () => html`
      <viewer-book-catalog .entries="${[]}" .loading="${true}"></viewer-book-catalog>
    `,
  },
];
