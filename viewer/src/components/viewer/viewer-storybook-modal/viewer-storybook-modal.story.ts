import { html } from 'lit';
import './viewer-storybook-modal';

export default {
  title: 'Viewer/StorybookModal',
  component: 'viewer-storybook-modal',
};

export const Default = () => html`
  <viewer-storybook-modal lang="ru" .open="${true}"></viewer-storybook-modal>
`;
