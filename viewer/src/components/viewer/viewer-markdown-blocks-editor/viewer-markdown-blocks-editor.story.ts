import { html, TemplateResult } from 'lit';
import {
  defaultMarkdownBlocksConfig,
  type MarkdownBlocksConfig,
} from '../../../domain/markdown-blocks';
import './viewer-markdown-blocks-editor';

export interface ViewerMarkdownBlocksEditorStoryMeta {
  title: string;
  component: string;
  render: (args?: Record<string, unknown>) => TemplateResult;
}

function createCustomConfig(): MarkdownBlocksConfig {
  const cfg = defaultMarkdownBlocksConfig();
  cfg.callouts.push({
    id: 'algorithm',
    label: 'Алгоритм',
    enabled: true,
    requireNumber: false,
    defaultRefPrefix: 'ex',
    keywords: [
      { keyword: 'Алгоритм', refPrefix: 'ex' },
      { keyword: 'Algorithm', refPrefix: 'ex' },
    ],
    style: {
      colorSource: 'custom',
      customColor: '#8b5cf6',
      bgOpacity: 10,
      leftBorderWidth: 4,
      borderWidth: 1,
      borderOpacity: 50,
      borderColorMode: 'color',
      borderRadiusLeft: 4,
      borderRadiusRight: 10,
    },
  });
  return cfg;
}

export const meta: ViewerMarkdownBlocksEditorStoryMeta = {
  title: 'Viewer/MarkdownBlocksEditor',
  component: 'viewer-markdown-blocks-editor',
  render: () => DefaultRules(),
};

export const DefaultRules = (): TemplateResult => html`
  <div style="max-width: 680px; padding: 1rem; background: var(--bg-surface); border: 1px solid var(--border-subtle); border-radius: 10px;">
    <viewer-markdown-blocks-editor
      .lang="${'ru'}"
      .config="${defaultMarkdownBlocksConfig()}"
    ></viewer-markdown-blocks-editor>
  </div>
`;

export const WithCustomCalloutRule = (): TemplateResult => html`
  <div style="max-width: 680px; padding: 1rem; background: var(--bg-surface); border: 1px solid var(--border-subtle); border-radius: 10px;">
    <viewer-markdown-blocks-editor
      .lang="${'ru'}"
      .config="${createCustomConfig()}"
    ></viewer-markdown-blocks-editor>
  </div>
`;
