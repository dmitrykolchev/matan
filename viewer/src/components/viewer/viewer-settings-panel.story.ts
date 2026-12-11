import { html, type TemplateResult } from 'lit';
import './viewer-settings-panel';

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
  title: 'Viewer/Settings Panel',
  component: 'viewer-settings-panel',
  description: 'Appearance, reading typography, language, and optional local library folder configuration panel.',
};

export const stories: StoryVariant[] = [
  {
    name: 'Web Library Mode',
    render: () => html`<viewer-settings-panel .webLibrary="${true}"></viewer-settings-panel>`,
  },
  {
    name: 'Desktop Mode',
    render: () => html`<viewer-settings-panel .webLibrary="${false}" booksDir="/home/user/matan-books"></viewer-settings-panel>`,
  },
];
