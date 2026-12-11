import { html, type TemplateResult } from 'lit';
import './viewer-storybook';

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
  title: 'Viewer/Storybook Browser',
  component: 'viewer-storybook',
  description: 'In-app interactive catalog of all Lit web components.',
};

export const stories: StoryVariant[] = [
  {
    name: 'Interactive Component Explorer',
    render: () => html`<viewer-storybook></viewer-storybook>`,
  },
];
