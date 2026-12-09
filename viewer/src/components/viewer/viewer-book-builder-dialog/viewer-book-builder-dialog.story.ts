import { html, type TemplateResult } from 'lit';
import { emptyMeta } from '../../../domain/book-meta';
import type { Toc } from '../../../domain/toc';
import './viewer-book-builder-dialog';

export interface StoryMeta {
  title: string;
  component: string;
  description: string;
}

export interface StoryVariant {
  name: string;
  render: () => TemplateResult;
}

const SAMPLE_TOC: Toc = {
  title: 'Линейная алгебра',
  parts: [
    {
      label: 'Часть I. Векторы и матрицы',
      chapters: [
        {
          id: 'ch-1',
          label: 'Глава 1. Векторные пространства',
          file: 'chapter_01.md',
          sections: [
            { number: '1.1', title: null, label: '1.1. Линейная зависимость', anchor: '11-linejnaya-zavisimost' },
            { number: '1.2', title: null, label: '1.2. Базис и размерность', anchor: '12-bazis-i-razmernost' },
          ],
        },
        {
          id: 'ch-2',
          label: 'Глава 2. Определители',
          file: 'chapter_02.md',
          sections: [],
        },
      ],
    },
  ],
};

const SAMPLE_META = {
  ...emptyMeta(),
  title: 'Линейная алгебра',
  subtitle: 'Конспект лекций и задач',
  authors: ['А. И. Кострикин'],
  language: 'ru',
  version: '1.0',
};

export const meta: StoryMeta = {
  title: 'Viewer/Book Builder Dialog',
  component: 'viewer-book-builder-dialog',
  description: 'Studio modal for managing toc.yaml parts/chapters/sections, contents.md sync, and book.yaml metadata.',
};

export const stories: StoryVariant[] = [
  {
    name: 'Table of Contents Studio',
    render: () => html`
      <viewer-book-builder-dialog
        .rootPath="${'/tmp/linear-algebra'}"
        .toc="${SAMPLE_TOC}"
        .meta="${SAMPLE_META}"
        .activeTab="${'toc'}"
      ></viewer-book-builder-dialog>
    `,
  },
  {
    name: 'Metadata & Cover Studio',
    render: () => html`
      <viewer-book-builder-dialog
        .rootPath="${'/tmp/linear-algebra'}"
        .toc="${SAMPLE_TOC}"
        .meta="${SAMPLE_META}"
        .activeTab="${'meta'}"
      ></viewer-book-builder-dialog>
    `,
  },
];
