import { html } from 'lit';
import './viewer-snippets-panel';

export const meta = {
  id: 'viewer-snippets-panel',
  title: 'Viewer / Snippets & Macros',
  description: 'Единое хранилище сниппетов редактора и пользовательских макросов LaTeX.',
};

export function renderStory() {
  return html`
    <div style="max-width: 720px; padding: 0.5rem;">
      <viewer-snippets-panel></viewer-snippets-panel>
    </div>
  `;
}
