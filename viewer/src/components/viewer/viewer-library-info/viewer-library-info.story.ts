import { html } from 'lit';
import './viewer-library-info';
import type { LibraryEntryMeta } from '../../../domain/libraries';

const demoFileMeta: LibraryEntryMeta = {
  ok: true,
  name: 'chapter_01.md',
  path: 'docs/chapter_01.md',
  absPath: '/workspace/examples/analysis/docs/chapter_01.md',
  kind: 'file',
  size: 14820,
  mtimeMs: Date.now() - 3600 * 1000 * 4,
  birthtimeMs: Date.now() - 3600 * 1000 * 24 * 12,
  readonly: false,
  permissions: '0644',
  ext: '.md',
  mime: 'text/markdown',
  isBinary: false,
  encoding: 'UTF-8',
  lines: 342,
  words: 2140,
  chars: 14210,
};

const demoDirMeta: LibraryEntryMeta = {
  ok: true,
  name: 'docs',
  path: 'docs',
  absPath: '/workspace/examples/analysis/docs',
  kind: 'dir',
  size: 0,
  mtimeMs: Date.now() - 3600 * 1000 * 2,
  birthtimeMs: Date.now() - 3600 * 1000 * 24 * 30,
  readonly: false,
  permissions: '0755',
  ext: '',
  directFiles: 6,
  directDirs: 2,
  totalFiles: 18,
  totalDirs: 4,
  totalSize: 284120,
  truncated: false,
};

export default {
  title: 'Viewer/LibraryInfo',
  component: 'viewer-library-info',
};

export const FileSelected = () => html`
  <div style="width: 300px; background: var(--bg-surface); border: 1px solid var(--border-subtle);">
    <viewer-library-info lang="ru" .meta="${demoFileMeta}"></viewer-library-info>
  </div>
`;

export const DirectorySelected = () => html`
  <div style="width: 300px; background: var(--bg-surface); border: 1px solid var(--border-subtle);">
    <viewer-library-info lang="ru" .meta="${demoDirMeta}"></viewer-library-info>
  </div>
`;

export const Empty = () => html`
  <div style="width: 300px; background: var(--bg-surface); border: 1px solid var(--border-subtle);">
    <viewer-library-info lang="ru" .meta="${null}"></viewer-library-info>
  </div>
`;
