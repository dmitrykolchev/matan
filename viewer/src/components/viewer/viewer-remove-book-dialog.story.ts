import { html, type TemplateResult } from 'lit';
import './viewer-remove-book-dialog';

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
  title: 'Viewer/Remove Book Dialog',
  component: 'viewer-remove-book-dialog',
  description: 'Confirmation dialog body for removing a book from the shelf.',
};

export const stories: StoryVariant[] = [
  {
    name: 'Remove Confirmation',
    render: () => html`<viewer-remove-book-dialog name="Математический анализ"></viewer-remove-book-dialog>`,
  },
];
