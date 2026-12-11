import { html, type TemplateResult } from 'lit';
import './viewer-open-book-dialog';
import type { ServerLibraryBook } from '../../domain/api';

export interface StoryMeta {
  title: string;
  component: string;
  description: string;
}

export interface StoryVariant {
  name: string;
  render: () => TemplateResult;
}

const previewServerBooks: ServerLibraryBook[] = [
  {
    id: 'analysis',
    zipFile: 'analysis.zip',
    zipSize: 428_512,
    hasCover: false,
    metaYaml: `title: Математический анализ
subtitle: Пределы, производные, интегралы и ряды
authors:
  - Коллектив авторов
category: Учебник
language: ru`,
  },
  {
    id: 'shaposhnikov',
    zipFile: 'shaposhnikov.zip',
    zipSize: 312_100,
    hasCover: false,
    metaYaml: `title: Лекции по математическому анализу
subtitle: Курс С. В. Шапошникова (НМУ)
authors:
  - С. В. Шапошников
category: Лекции
language: ru`,
  },
];

export const meta: StoryMeta = {
  title: 'Viewer/Open Book Dialog',
  component: 'viewer-open-book-dialog',
  description: 'Book picker dialog supporting server Web Library mode, GitHub repositories, local folders, and zip bundles.',
};

export const stories: StoryVariant[] = [
  {
    name: 'Web Library Catalog',
    render: () => html`
      <viewer-open-book-dialog
        .webLibrary="${true}"
        .books="${[]}"
        .serverBooksPreview="${previewServerBooks}"
      ></viewer-open-book-dialog>
    `,
  },
  {
    name: 'Desktop / Local Mode',
    render: () => html`
      <viewer-open-book-dialog
        .webLibrary="${false}"
        .booksDir="${'/tmp/matan-books'}"
        .books="${[]}"
      ></viewer-open-book-dialog>
    `,
  },
];
