import { html } from 'lit';
import './viewer-converters-panel';

export default {
  title: 'Viewer/ConvertersPanel',
  component: 'viewer-converters-panel',
};

export const Default = () => html`
  <div style="max-width: 720px; padding: 16px; background: var(--bg-canvas); border: 1px solid var(--border-subtle);">
    <viewer-converters-panel lang="ru"></viewer-converters-panel>
  </div>
`;
