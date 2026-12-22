import { LitElement, html } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import type { SupportedLang } from '../../../types';
import { buildLazyLibraryRows, type FileLibrary, type LibraryTreeNode } from '../../../domain/libraries';
import '../../common/app-modal/app-modal';
import '../../common/app-button/app-button';
import '../viewer-library-tree/viewer-library-tree';
import '../viewer-image-preview/viewer-image-preview';
import '../viewer-converters-panel/viewer-converters-panel';
import '../viewer-mode-switch/viewer-mode-switch';
import type { WorkspaceMode } from '../viewer-mode-switch/viewer-mode-switch';
import '../viewer-latex-builder/viewer-latex-builder';
import type { LatexInsertDetail } from '../viewer-latex-builder/viewer-latex-builder';
import styles from './viewer-storybook-modal.css';

interface StoryEntry {
  id: string;
  label: string;
  tag: string;
}

const STORIES: StoryEntry[] = [
  { id: 'library-tree', label: 'Library Tree', tag: '<viewer-library-tree>' },
  { id: 'image-preview', label: 'Image Preview', tag: '<viewer-image-preview>' },
  { id: 'converters-panel', label: 'Converters Panel', tag: '<viewer-converters-panel>' },
  { id: 'mode-switch', label: 'Mode Switch', tag: '<viewer-mode-switch>' },
  { id: 'latex-builder', label: 'LaTeX Builder', tag: '<viewer-latex-builder>' },
];

const DEMO_LIBS: FileLibrary[] = [
  { id: 'demo-1', name: 'Учебные материалы', path: '/examples/analysis', exists: true, addedAt: 0 },
  { id: 'demo-2', name: 'Данные и бинарники', path: '/examples/data', exists: true, addedAt: 0 },
];

const DEMO_NODES: LibraryTreeNode[] = [
  { path: 'docs', name: 'docs', kind: 'dir', size: 0, mtimeMs: 0, ext: '' },
  { path: 'docs/chapter_01.md', name: 'chapter_01.md', kind: 'file', size: 12400, mtimeMs: 0, ext: '.md' },
  { path: 'docs/cover.svg', name: 'cover.svg', kind: 'file', size: 1920, mtimeMs: 0, ext: '.svg' },
  { path: 'data', name: 'data', kind: 'dir', size: 0, mtimeMs: 0, ext: '' },
  { path: 'data/results.csv', name: 'results.csv', kind: 'file', size: 820, mtimeMs: 0, ext: '.csv' },
  { path: 'data/config.yaml', name: 'config.yaml', kind: 'file', size: 420, mtimeMs: 0, ext: '.yaml' },
  { path: 'tools.exe', name: 'tools.exe', kind: 'file', size: 96000, mtimeMs: 0, ext: '.exe' },
  { path: 'script.ts', name: 'script.ts', kind: 'file', size: 2150, mtimeMs: 0, ext: '.ts' },
];

// the demo tree is lazy too: the root and docs are loaded, data is collapsed
const DEMO_ROWS = buildLazyLibraryRows(DEMO_NODES, new Set(['', 'docs']), new Set(['data'])).rows;

const DEMO_SVG =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="240" viewBox="0 0 400 240"><rect width="400" height="240" rx="16" fill="#0f172a"/><circle cx="120" cy="120" r="64" fill="#6366f1" opacity="0.9"/><path d="M200 175 L265 65 L330 175 Z" fill="#10b981" opacity="0.9"/></svg>',
  );

@customElement('viewer-storybook-modal')
export class ViewerStorybookModal extends LitElement {
  @property() lang: SupportedLang = 'ru';
  @property({ type: Boolean }) open = false;

  @state() private activeId = 'library-tree';
  @state() private demoMode: WorkspaceMode = 'view';
  @state() private latexOpen = false;
  @state() private lastLatex = '';

  static styles = styles;

  private renderStory() {
    switch (this.activeId) {
      case 'image-preview':
        return html`
          <div style="height: 360px; display: flex;">
            <viewer-image-preview
              .lang="${this.lang}"
              fileName="demo-preview.svg"
              src="${DEMO_SVG}"
            ></viewer-image-preview>
          </div>
        `;
      case 'converters-panel':
        return html`<viewer-converters-panel .lang="${this.lang}"></viewer-converters-panel>`;
      case 'mode-switch':
        return html`
          <div style="display: flex; flex-direction: column; gap: 16px; align-items: flex-start;">
            <viewer-mode-switch
              .lang="${this.lang}"
              .mode="${this.demoMode}"
              @set-mode="${(e: CustomEvent<{ mode: WorkspaceMode }>) => {
                this.demoMode = e.detail.mode;
              }}"
            ></viewer-mode-switch>
            <div style="display: flex; gap: 16px; flex-wrap: wrap;">
              <viewer-mode-switch .lang="${this.lang}" mode="view"></viewer-mode-switch>
              <viewer-mode-switch .lang="${this.lang}" mode="split"></viewer-mode-switch>
              <viewer-mode-switch .lang="${this.lang}" mode="edit"></viewer-mode-switch>
            </div>
          </div>
        `;
      case 'latex-builder':
        return html`
          <div style="display: flex; flex-direction: column; gap: 12px; align-items: flex-start;">
            <app-button
              variant="primary"
              size="sm"
              @click="${() => {
                this.latexOpen = true;
              }}"
            >
              ${this.lang === 'en' ? 'Open LaTeX Formula Builder' : 'Открыть конструктор формул LaTeX'}
            </app-button>
            ${this.lastLatex
              ? html`<pre style="margin: 0; padding: 8px 12px; border-radius: 6px; border: 1px solid var(--border-subtle); background: var(--bg-canvas); color: var(--text-primary); font-family: var(--font-mono); font-size: 0.8rem;">${this.lastLatex}</pre>`
              : ''}
            <viewer-latex-builder
              .lang="${this.lang}"
              .open="${this.latexOpen}"
              .initialLatex="${this.lastLatex || '\\int_{a}^{b} f(x)\\,dx = F(b) - F(a)'}"
              @latex-insert="${(e: CustomEvent<LatexInsertDetail>) => {
                this.lastLatex = e.detail.latex;
              }}"
              @latex-close="${() => {
                this.latexOpen = false;
              }}"
            ></viewer-latex-builder>
          </div>
        `;
      case 'library-tree':
      default:
        return html`
          <div style="width: 300px; height: 380px; border: 1px solid var(--border-subtle); background: var(--bg-surface); display: flex; flex-direction: column;">
            <viewer-library-tree
              .lang="${this.lang}"
              .libraries="${DEMO_LIBS}"
              activeLibraryId="demo-1"
              .rows="${DEMO_ROWS}"
              .totalFiles="${6}"
              activeDocFile="lib:demo-1::docs/chapter_01.md"
            ></viewer-library-tree>
          </div>
        `;
    }
  }

  render() {
    const active = STORIES.find((s) => s.id === this.activeId) ?? STORIES[0];
    return html`
      <app-modal
        .open="${this.open}"
        caption="Storybook — UI Components"
        size="xl"
        @close="${() => this.dispatchEvent(new CustomEvent('storybook-close', { bubbles: true, composed: true }))}"
      >
        <div class="sb-shell">
          <nav class="sb-nav">
            ${STORIES.map(
              (s) => html`
                <button
                  type="button"
                  class="sb-item ${s.id === this.activeId ? 'is-active' : ''}"
                  @click="${() => {
                    this.activeId = s.id;
                  }}"
                >
                  <span class="sb-item-name">${s.label}</span>
                  <span class="sb-item-tag">${s.tag}</span>
                </button>
              `,
            )}
          </nav>
          <section class="sb-stage">
            <div class="sb-head">
              <h3 class="sb-title">${active.label}</h3>
              <span class="sb-item-tag">${active.tag}</span>
            </div>
            <div class="sb-canvas">${this.renderStory()}</div>
          </section>
        </div>
      </app-modal>
    `;
  }
}
