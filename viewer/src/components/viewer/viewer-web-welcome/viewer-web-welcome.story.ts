import { html, type TemplateResult } from 'lit';
import './viewer-web-welcome';
import type { WelcomeBookTile } from './viewer-web-welcome';
import { emptyMeta } from '../../../domain/book-meta';

export interface StoryMeta {
  title: string;
  component: string;
  description: string;
}

export interface StoryVariant {
  name: string;
  render: () => TemplateResult;
}

const sampleTiles: WelcomeBookTile[] = [
  {
    root: 'web-lib:analysis',
    name: 'analysis',
    title: 'Математический анализ',
    chapters: 14,
    doneChapters: 5,
    progressPct: 36,
    lastOpenedAt: Date.now() - 3600_000,
    cover: '',
    meta: {
      ...emptyMeta(),
      title: 'Математический анализ',
      subtitle: 'Пределы, производные, интегралы и ряды',
      authors: ['Коллектив авторов'],
      categories: ['Учебник'],
    },
  },
  {
    root: 'web-lib:shaposhnikov',
    name: 'shaposhnikov',
    title: 'Лекции по математическому анализу',
    chapters: 3,
    doneChapters: 2,
    progressPct: 67,
    lastOpenedAt: Date.now() - 7200_000,
    cover: '',
    meta: {
      ...emptyMeta(),
      title: 'Лекции по математическому анализу',
      subtitle: 'Курс С. В. Шапошникова (НМУ)',
      authors: ['С. В. Шапошников'],
      categories: ['Лекции'],
    },
  },
];

export const meta: StoryMeta = {
  title: 'Viewer/Web Welcome',
  component: 'viewer-web-welcome',
  description: 'Web Library landing page with interactive 3D topological manifolds, local shelf, and desktop install guide.',
};

export const stories: StoryVariant[] = [
  {
    name: 'Populated Browser Shelf',
    render: () => html`
      <viewer-web-welcome
        .tiles="${sampleTiles}"
        .categories="${['Учебник', 'Лекции']}"
        appVersion="0.9.4"
      ></viewer-web-welcome>
    `,
  },
  {
    name: 'Empty Shelf & Manifold',
    render: () => html`
      <viewer-web-welcome
        .tiles="${[]}"
        .categories="${[]}"
        appVersion="0.9.4"
      ></viewer-web-welcome>
    `,
  },
];
