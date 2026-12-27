import { html } from 'lit';
import './viewer-ref-modal';
import type { BookRefBacklink, BookRefEntry } from '../../domain/book-tools';

export const DEMO_REF_ENTRY: BookRefEntry = {
  key: 'thm:1.1',
  title: 'Теорема 1.1 (О единственности предела)',
  chapterLabel: 'Глава 1. Пределы',
  file: 'chapter_01.md',
  line: 48,
  headingSlug: '1-2-svoystva',
  markdown: 'Если последовательность $(x_n)$ имеет пределы $a$ и $b$, то $a = b$.',
};

export const DEMO_REF_BACKLINKS: BookRefBacklink[] = [
  {
    file: 'chapter_01.md',
    chapterLabel: 'Глава 1. Пределы',
    line: 72,
    headingSlug: '1-2-svoystva',
    matchText: 'теорема 1.1',
    excerpt: 'Применим теорема 1.1 для вывода свойства линейности предела.',
  },
  {
    file: 'chapter_02.md',
    chapterLabel: 'Глава 2. Непрерывность',
    line: 19,
    headingSlug: '2-1-nepreryvnost',
    matchText: 'теорема 1.1',
    excerpt: 'По теорема 1.1 значение предела в точке определено однозначно.',
  },
];

export const meta = {
  id: 'viewer-ref-modal',
  title: 'Viewer / Reference Modal',
  description: 'Модальное окно перекрёстной ссылки с разделом обратных ссылок (backlinks).',
};

export function renderStory() {
  return html`
    <viewer-ref-modal
      lang="ru"
      .entry="${DEMO_REF_ENTRY}"
      .backlinks="${DEMO_REF_BACKLINKS}"
      .knownRefs="${new Set(['thm:1.1', 'def:1.1'])}"
    ></viewer-ref-modal>
  `;
}
