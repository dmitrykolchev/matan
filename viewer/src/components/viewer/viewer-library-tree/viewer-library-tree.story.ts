import { html } from 'lit';
import './viewer-library-tree';
import { buildLazyLibraryRows, type FileLibrary, type LibraryTreeNode } from '../../../domain/libraries';

const demoLibraries: FileLibrary[] = [
  { id: 'lib-1', name: 'Курс матанализа', path: '/workspace/examples/analysis', exists: true, addedAt: Date.now() },
  { id: 'lib-2', name: 'Инструменты и данные', path: '/workspace/tools', exists: true, addedAt: Date.now() },
];

const demoNodes: LibraryTreeNode[] = [
  { path: 'docs', name: 'docs', kind: 'dir', size: 0, mtimeMs: 0, ext: '' },
  { path: 'docs/intro.md', name: 'intro.md', kind: 'file', size: 4820, mtimeMs: 0, ext: '.md' },
  { path: 'docs/diagram.png', name: 'diagram.png', kind: 'file', size: 124900, mtimeMs: 0, ext: '.png' },
  { path: 'data', name: 'data', kind: 'dir', size: 0, mtimeMs: 0, ext: '' },
  { path: 'data/metrics.csv', name: 'metrics.csv', kind: 'file', size: 2150, mtimeMs: 0, ext: '.csv' },
  { path: 'data/config.yaml', name: 'config.yaml', kind: 'file', size: 840, mtimeMs: 0, ext: '.yaml' },
  { path: 'bin', name: 'bin', kind: 'dir', size: 0, mtimeMs: 0, ext: '' },
  { path: 'bin/sample.exe', name: 'sample.exe', kind: 'file', size: 84200, mtimeMs: 0, ext: '.exe' },
  { path: 'main.ts', name: 'main.ts', kind: 'file', size: 1320, mtimeMs: 0, ext: '.ts' },
];

// the demo tree is lazy: the root and docs are loaded, data and bin collapsed
const DEMO_ROWS = buildLazyLibraryRows(demoNodes, new Set(['', 'docs']), new Set(['data', 'bin'])).rows;

export default {
  title: 'Viewer/LibraryTree',
  component: 'viewer-library-tree',
};

export const Default = () => html`
  <div style="width: 280px; height: 420px; background: var(--bg-surface); border: 1px solid var(--border-subtle); display: flex; flex-direction: column;">
    <viewer-library-tree
      lang="ru"
      .libraries="${demoLibraries}"
      activeLibraryId="lib-1"
      .rows="${DEMO_ROWS}"
      .totalFiles="${6}"
      activeDocFile="lib:lib-1::docs/intro.md"
    ></viewer-library-tree>
  </div>
`;

export const Empty = () => html`
  <div style="width: 280px; height: 320px; background: var(--bg-surface); border: 1px solid var(--border-subtle); display: flex; flex-direction: column;">
    <viewer-library-tree lang="ru" .libraries="${[]}"></viewer-library-tree>
  </div>
`;
