import { html } from 'lit';
import './viewer-mode-switch';

export default {
  title: 'Viewer/ModeSwitch',
  component: 'viewer-mode-switch',
};

export const ViewMode = () => html`
  <viewer-mode-switch lang="ru" mode="view"></viewer-mode-switch>
`;

export const SplitMode = () => html`
  <viewer-mode-switch lang="ru" mode="split"></viewer-mode-switch>
`;

export const EditMode = () => html`
  <viewer-mode-switch lang="ru" mode="edit"></viewer-mode-switch>
`;
