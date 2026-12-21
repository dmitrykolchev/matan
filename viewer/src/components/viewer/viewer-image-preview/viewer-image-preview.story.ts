import { html } from 'lit';
import './viewer-image-preview';

const sampleSvg =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="320" height="200" viewBox="0 0 320 200"><rect width="320" height="200" rx="12" fill="#1e293b"/><circle cx="95" cy="100" r="48" fill="#6366f1"/><path d="M165 140 L215 60 L265 140 Z" fill="#10b981"/></svg>',
  );

export default {
  title: 'Viewer/ImagePreview',
  component: 'viewer-image-preview',
};

export const Default = () => html`
  <div style="width: 100%; height: 420px; border: 1px solid var(--border-subtle); display: flex;">
    <viewer-image-preview
      lang="ru"
      fileName="vector-sample.svg"
      .fileSize="${420}"
      src="${sampleSvg}"
    ></viewer-image-preview>
  </div>
`;
