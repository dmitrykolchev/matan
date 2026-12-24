import { html } from 'lit';
import './viewer-empty-workspace';
import type { EmptyWorkspaceRecentItem } from './viewer-empty-workspace';

const SAMPLE_RECENT: EmptyWorkspaceRecentItem[] = [
  {
    id: 'ch-1',
    label: 'Глава 1. Предел последовательности',
    subtitle: 'Математический анализ',
    path: 'chapter_01.md',
    kind: 'chapter',
  },
  {
    id: 'ch-2',
    label: 'Глава 2. Непрерывность функций',
    subtitle: 'Математический анализ',
    path: 'chapter_02.md',
    kind: 'chapter',
  },
  {
    id: 'file-1',
    label: 'notes.md',
    subtitle: 'docs/notes.md',
    path: '/docs/notes.md',
    kind: 'file',
  },
  {
    id: 'lib-1',
    label: 'results.csv',
    subtitle: 'Учебные материалы',
    path: 'lib:demo-1::data/results.csv',
    kind: 'library',
  },
];

export const meta = {
  id: 'viewer-empty-workspace',
  title: 'Viewer / Empty Workspace',
  description: 'Пустая рабочая область после закрытия последней вкладки с быстрыми действиями и списком недавних документов.',
};

export function renderStory() {
  return html`
    <div style="border: 1px solid var(--border-subtle); border-radius: 10px; overflow: hidden; background: var(--bg-canvas); min-height: 460px; display: flex;">
      <viewer-empty-workspace lang="ru" .recentItems="${SAMPLE_RECENT}"></viewer-empty-workspace>
    </div>
  `;
}
