import { html, TemplateResult } from 'lit';
import './viewer-about-modal';

export interface ViewerAboutModalStoryMeta {
  title: string;
  component: string;
  render: () => TemplateResult;
}

export const meta: ViewerAboutModalStoryMeta = {
  title: 'Viewer/AboutModal',
  component: 'viewer-about-modal',
  render: () => Latest(),
};

export const Latest = (): TemplateResult => html`
  <viewer-about-modal
    lang="ru"
    .open="${true}"
    appVersion="1.8.0"
    updateState="latest"
    .updateCheckedAt="${Date.now() - 3600 * 1000}"
  ></viewer-about-modal>
`;

export const UpdateAvailable = (): TemplateResult => html`
  <viewer-about-modal
    lang="ru"
    .open="${true}"
    appVersion="1.8.0"
    latestVersion="1.9.0"
    updateState="new"
    .updateCheckedAt="${Date.now()}"
  ></viewer-about-modal>
`;

export const WebMode = (): TemplateResult => html`
  <viewer-about-modal
    lang="en"
    .open="${true}"
    appVersion="1.8.0"
    .webLibrary="${true}"
  ></viewer-about-modal>
`;
