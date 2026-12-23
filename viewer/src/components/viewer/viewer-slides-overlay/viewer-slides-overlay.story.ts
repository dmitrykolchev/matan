import { html } from 'lit';
import './viewer-slides-overlay';

const SAMPLE_MD = `# Предел последовательности

Основное понятие математического анализа.

---

## Определение по Коши

$$\\lim_{n \\to \\infty} a_n = A \\iff \\forall \\varepsilon > 0 \\; \\exists N : \\forall n > N \\implies |a_n - A| < \\varepsilon$$

---

## График затухания

\`\`\`plot
x: [0, 12]
y: [-1.2, 1.2]
grid: true
f(x) = sin(x) / (1 + x/3)
\`\`\`
`;

export const meta = {
  id: 'viewer-slides-overlay',
  title: 'Viewer / Slides Overlay',
  description: 'Полноэкранный режим презентации с разбиением по ## / ---, графиками и маркером поверх слайда.',
  isModal: true,
};

export function renderStory() {
  return html`
    <div style="display: flex; align-items: center; gap: 0.75rem;">
      <button
        type="button"
        style="border: 1px solid var(--accent-primary); background: var(--accent-primary); color: #fff; border-radius: 7px; padding: 0.45rem 0.9rem; cursor: pointer;"
        @click="${(e: Event) => {
          const host = (e.currentTarget as HTMLElement).parentElement;
          const el = host?.querySelector('viewer-slides-overlay') as (HTMLElement & { open: boolean }) | null;
          if (el) el.open = true;
        }}"
      >
        Запустить презентацию
      </button>
      <span style="font-size: 0.82rem; color: var(--text-muted);">Стрелки / Пробел — навигация, D — маркер, Esc — выход</span>
      <viewer-slides-overlay
        docTitle="Демо-лекция"
        .markdown="${SAMPLE_MD}"
        @slides-close="${(e: Event) => {
          (e.currentTarget as HTMLElement & { open: boolean }).open = false;
        }}"
      ></viewer-slides-overlay>
    </div>
  `;
}
