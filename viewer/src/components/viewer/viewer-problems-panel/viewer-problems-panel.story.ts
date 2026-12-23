import { html } from 'lit';
import './viewer-problems-panel';
import type { BookLintIssue } from '../../../domain/book-lint';

const SAMPLE_ISSUES: BookLintIssue[] = [
  {
    id: 's1',
    severity: 'error',
    kind: 'katex',
    file: 'chapter_01.md',
    line: 42,
    message: 'Ошибка формулы: Expected EOF, got \\right',
  },
  {
    id: 's2',
    severity: 'warning',
    kind: 'numbering',
    file: 'chapter_01.md',
    line: 78,
    message: 'Пропуск нумерации перед «Теорема 1.3» (предыдущий: 1)',
  },
  {
    id: 's3',
    severity: 'warning',
    kind: 'broken-ref',
    file: 'chapter_02.md',
    line: 19,
    message: 'Не найдена метка: «замечание 2.5»',
  },
  {
    id: 's4',
    severity: 'info',
    kind: 'unused-image',
    file: 'images/old_diagram.png',
    line: 1,
    message: 'Неиспользуемое изображение: old_diagram.png',
  },
];

export const meta = {
  id: 'viewer-problems-panel',
  title: 'Viewer / Problems Panel',
  description: 'Вкладка «Проблемы / Линтинг книги» с фильтрами по важности и переходом к строке.',
};

export function renderStory() {
  return html`
    <div style="height: 360px; max-width: 320px; border: 1px solid var(--border-subtle); border-radius: 10px; overflow: hidden; background: var(--bg-surface);">
      <viewer-problems-panel
        .issues="${SAMPLE_ISSUES}"
        scopeLabel="Анализ (2 главы)"
      ></viewer-problems-panel>
    </div>
  `;
}
