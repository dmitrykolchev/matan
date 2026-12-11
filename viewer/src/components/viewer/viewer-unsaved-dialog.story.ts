import { html, type TemplateResult } from 'lit';
import './viewer-unsaved-dialog';

export interface StoryMeta {
  title: string;
  component: string;
  description: string;
}

export interface StoryVariant {
  name: string;
  render: () => TemplateResult;
}

export const meta: StoryMeta = {
  title: 'Viewer/Unsaved Dialog',
  component: 'viewer-unsaved-dialog',
  description: 'Confirmation dialog body displayed when switching chapters or closing with unsaved editor changes.',
};

export const stories: StoryVariant[] = [
  {
    name: 'Document Switch',
    render: () => html`<viewer-unsaved-dialog .quit="${false}"></viewer-unsaved-dialog>`,
  },
  {
    name: 'Application Quit',
    render: () => html`<viewer-unsaved-dialog .quit="${true}"></viewer-unsaved-dialog>`,
  },
];
