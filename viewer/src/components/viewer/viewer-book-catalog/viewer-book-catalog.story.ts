import { html } from 'lit';
import './viewer-book-catalog';
import type { BookCatalogEntry } from '../../../domain/book-tools';

export const DEMO_CATALOG_ENTRIES: BookCatalogEntry[] = [
  {
    id: 'cat-1',
    key: 'def:1.1',
    kind: 'def',
    number: '1.1',
    title: 'Определение 1.1',
    subtitle: 'предел последовательности',
    difficulty: 'basic',
    file: 'chapter_01.md',
    chapterLabel: 'Глава 1. Пределы',
    sectionLabel: '1.1. Основные понятия',
    line: 12,
    headingSlug: '1-1-predel',
    markdown: 'Число $a$ называется пределом последовательности $(x_n)$, если $\\forall \\varepsilon > 0\\; \\exists N:\\; n > N \\Rightarrow |x_n - a| < \\varepsilon$.',
    excerpt: 'Число $a$ называется пределом последовательности $(x_n)$…',
    searchText: 'определение 1.1 предел последовательности число a',
  },
  {
    id: 'cat-2',
    key: 'thm:1.1',
    kind: 'thm',
    number: '1.1',
    title: 'Теорема 1.1',
    subtitle: 'о единственности предела',
    difficulty: 'medium',
    file: 'chapter_01.md',
    chapterLabel: 'Глава 1. Пределы',
    sectionLabel: '1.2. Свойства пределов',
    line: 48,
    headingSlug: '1-2-svoystva',
    markdown: 'Сходящаяся последовательность имеет единственный предел (следует из определение 1.1).',
    excerpt: 'Сходящаяся последовательность имеет единственный предел…',
    searchText: 'теорема 1.1 о единственности предела',
  },
  {
    id: 'cat-3',
    key: 'lem:1.2',
    kind: 'lem',
    number: '1.2',
    title: 'Лемма 1.2',
    subtitle: 'Больцано — Вейерштрасса',
    difficulty: 'hard',
    file: 'chapter_02.md',
    chapterLabel: 'Глава 2. Подпоследовательности',
    sectionLabel: '2.1. Ограниченные последовательности',
    line: 25,
    headingSlug: '2-1-bolzano',
    markdown: 'Из всякой ограниченной последовательности можно выделить сходящуюся подпоследовательность.',
    excerpt: 'Из всякой ограниченной последовательности можно выделить сходящуюся подпоследовательность.',
    searchText: 'лемма 1.2 больцано вейерштрасса',
  },
];

export const meta = {
  id: 'viewer-book-catalog',
  title: 'Viewer / Book Catalog',
  description: 'Каталог определений, теорем и задач с фильтрами сложности и кнопкой графа зависимостей.',
};

export function renderStory() {
  return html`
    <viewer-book-catalog
      .entries="${DEMO_CATALOG_ENTRIES}"
      activeFile="chapter_01.md"
      .knownRefs="${new Set(DEMO_CATALOG_ENTRIES.map((e) => e.key))}"
    ></viewer-book-catalog>
  `;
}
