import { html } from 'lit';
import './viewer-tabs-bar';
import type { OpenDocTab } from './viewer-tabs-bar';

const SAMPLE_TABS: OpenDocTab[] = [
  { id: 'chapter_01.md', label: 'Глава 1. Пределы', path: 'examples/analysis/chapter_01.md', dirty: false, preview: false },
  { id: 'chapter_02.md', label: 'Глава 2. Непрерывность', path: 'examples/analysis/chapter_02.md', dirty: true, preview: false },
  { id: 'toc.yaml', label: 'toc.yaml', path: 'examples/analysis/toc.yaml', dirty: false, preview: true },
];

export const meta = {
  id: 'viewer-tabs-bar',
  title: 'Viewer / Tabs Bar',
  description: 'Панель открытых вкладок с временными (preview) вкладками курсивом, индикатором изменений и закрытием по средней кнопке.',
};

export function renderStory() {
  return html`
    <div style="border: 1px solid var(--border-subtle); border-radius: 8px; overflow: hidden; background: var(--bg-canvas);">
      <viewer-tabs-bar .tabs="${SAMPLE_TABS}" activeId="chapter_02.md"></viewer-tabs-bar>
    </div>
  `;
}
