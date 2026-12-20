import { html, TemplateResult } from 'lit';
import './viewer-shortcuts-modal';

export interface ViewerShortcutsModalStoryMeta {
  title: string;
  component: string;
  render: () => TemplateResult;
}

export const meta: ViewerShortcutsModalStoryMeta = {
  title: 'Viewer/ShortcutsModal',
  component: 'viewer-shortcuts-modal',
  render: () => Russian(),
};

export const Russian = (): TemplateResult => html`
  <viewer-shortcuts-modal lang="ru" .open="${true}"></viewer-shortcuts-modal>
`;

export const English = (): TemplateResult => html`
  <viewer-shortcuts-modal lang="en" .open="${true}"></viewer-shortcuts-modal>
`;
