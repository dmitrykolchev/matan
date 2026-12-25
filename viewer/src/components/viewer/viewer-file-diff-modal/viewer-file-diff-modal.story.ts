import { html, TemplateResult } from 'lit';
import type { CompareFileRef } from '../../../domain/file-compare';
import './viewer-file-diff-modal';

export interface ViewerFileDiffModalStoryMeta {
  title: string;
  component: string;
  render: () => TemplateResult;
}

const DEMO_CANDIDATES: CompareFileRef[] = [
  {
    id: 'chapter_01_v1.md',
    label: 'chapter_01_v1.md',
    path: 'chapter_01_v1.md',
    kind: 'chapter',
    language: 'markdown',
    content: '# Предел последовательности\n\nПусть $x_n \\to a$.\n\nТогда последовательность ограничена.\n',
  },
  {
    id: 'chapter_01_v2.md',
    label: 'chapter_01_v2.md',
    path: 'chapter_01_v2.md',
    kind: 'active',
    dirty: true,
    language: 'markdown',
    content:
      '# Предел последовательности\n\n**Теорема 1.1.** Пусть $(x_n)$ сходится к $a \\in \\mathbb{R}$.\n\nТогда последовательность $(x_n)$ ограничена.\n',
  },
];

export const meta: ViewerFileDiffModalStoryMeta = {
  title: 'Viewer/FileDiffModal',
  component: 'viewer-file-diff-modal',
  render: () => DefaultCompare(),
};

export const DefaultCompare = (): TemplateResult => html`
  <viewer-file-diff-modal
    .open="${true}"
    lang="ru"
    theme="dark"
    .candidates="${DEMO_CANDIDATES}"
    .initialLeft="${DEMO_CANDIDATES[0]}"
    .initialRight="${DEMO_CANDIDATES[1]}"
  ></viewer-file-diff-modal>
`;

export const IdenticalFiles = (): TemplateResult => html`
  <viewer-file-diff-modal
    .open="${true}"
    lang="en"
    theme="dark"
    .candidates="${DEMO_CANDIDATES}"
    .initialLeft="${DEMO_CANDIDATES[0]}"
    .initialRight="${DEMO_CANDIDATES[0]}"
  ></viewer-file-diff-modal>
`;
