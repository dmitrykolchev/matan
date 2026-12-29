import { LitElement, html } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import type { SupportedLang } from '../../../types';
import type { AiChatMessage, AiServerStatus } from '../../../domain/ai';
import { emptyMeta, type BookMeta } from '../../../domain/book-meta';
import { emptyBookPlan, type BookPlan } from '../../../domain/book-plan';
import { buildLazyLibraryRows, type FileLibrary, type LibraryTreeNode } from '../../../domain/libraries';
import { defaultMarkdownBlocksConfig } from '../../../domain/markdown-blocks';
import type { Toc } from '../../../domain/toc';
import '../../common/app-modal/app-modal';
import '../../common/app-button/app-button';
import '../../common/inline-block-editor/inline-block-editor';
import '../../common/app-smiles/app-smiles';
import {
  DEMO_MOLFILE_LACTIC_ACID,
  DEMO_SMILES_MULTI,
  DEMO_SMILES_SINGLE,
  DEMO_SMILES_WITH_ERROR,
} from '../../common/app-smiles/app-smiles.story';
import '../viewer-library-tree/viewer-library-tree';
import '../viewer-library-info/viewer-library-info';
import '../viewer-image-preview/viewer-image-preview';
import '../viewer-converters-panel/viewer-converters-panel';
import '../viewer-mode-switch/viewer-mode-switch';
import type { WorkspaceMode } from '../viewer-mode-switch/viewer-mode-switch';
import '../viewer-latex-builder/viewer-latex-builder';
import type { LatexInsertDetail } from '../viewer-latex-builder/viewer-latex-builder';
import '../viewer-chemistry-builder/viewer-chemistry-builder';
import type { ChemistryInsertDetail } from '../viewer-chemistry-builder/viewer-chemistry-builder';
import '../viewer-chemistry-settings/viewer-chemistry-settings';
import '../viewer-ai-drawer/viewer-ai-drawer';
import '../viewer-ai-writing-studio/viewer-ai-writing-studio';
import '../viewer-ai-domain-profiles/viewer-ai-domain-profiles';
import '../viewer-library-dialog/viewer-library-dialog';
import '../viewer-markdown-blocks-editor/viewer-markdown-blocks-editor';
import '../viewer-rewrite-diff/viewer-rewrite-diff';
import type { RewriteDiffAcceptDetail } from '../viewer-rewrite-diff/viewer-rewrite-diff';
import '../viewer-file-diff-modal/viewer-file-diff-modal';
import '../viewer-shortcuts-modal/viewer-shortcuts-modal';
import '../viewer-about-modal/viewer-about-modal';
import '../viewer-csv-editor/viewer-csv-editor';
import '../viewer-problems-panel/viewer-problems-panel';
import '../viewer-tabs-bar/viewer-tabs-bar';
import '../viewer-empty-workspace/viewer-empty-workspace';
import '../viewer-snippets-panel/viewer-snippets-panel';
import '../viewer-slides-overlay/viewer-slides-overlay';
import '../viewer-git-modal/viewer-git-modal';
import { DEMO_GIT_DIFF, DEMO_GIT_STATUS } from '../viewer-git-modal/viewer-git-modal.story';
import '../viewer-pandoc-modal/viewer-pandoc-modal';
import {
  DEMO_PANDOC_PROGRESS,
  DEMO_PANDOC_STATUS_MISSING,
} from '../viewer-pandoc-modal/viewer-pandoc-modal.story';
import '../viewer-book-catalog/viewer-book-catalog';
import { DEMO_CATALOG_ENTRIES } from '../viewer-book-catalog/viewer-book-catalog.story';
import '../viewer-ref-modal';
import { DEMO_REF_BACKLINKS, DEMO_REF_ENTRY } from '../viewer-ref-modal.story';
import styles from './viewer-storybook-modal.css';

interface StoryEntry {
  id: string;
  label: string;
  tag: string;
}

export const STORYBOOK_ENTRIES: StoryEntry[] = [
  { id: 'library-tree', label: 'Library Tree', tag: '<viewer-library-tree>' },
  { id: 'library-info', label: 'Library Info', tag: '<viewer-library-info>' },
  { id: 'image-preview', label: 'Image Preview', tag: '<viewer-image-preview>' },
  { id: 'converters-panel', label: 'Converters Panel', tag: '<viewer-converters-panel>' },
  { id: 'mode-switch', label: 'Mode Switch', tag: '<viewer-mode-switch>' },
  { id: 'latex-builder', label: 'LaTeX Builder', tag: '<viewer-latex-builder>' },
  { id: 'chemistry-builder', label: 'Chemistry Builder', tag: '<viewer-chemistry-builder>' },
  { id: 'chemistry-settings', label: 'Chemistry Settings', tag: '<viewer-chemistry-settings>' },
  { id: 'ai-drawer', label: 'AI Drawer', tag: '<viewer-ai-drawer>' },
  { id: 'ai-writing-studio', label: 'AI Writing Studio', tag: '<viewer-ai-writing-studio>' },
  { id: 'ai-domain-profiles', label: 'AI Domain Profiles', tag: '<viewer-ai-domain-profiles>' },
  { id: 'markdown-blocks-editor', label: 'Markdown Blocks Editor', tag: '<viewer-markdown-blocks-editor>' },
  { id: 'library-dialog', label: 'Library Dialog', tag: '<viewer-library-dialog>' },
  { id: 'git-modal', label: 'Git Modal', tag: '<viewer-git-modal>' },
  { id: 'pandoc-modal', label: 'Pandoc Modal', tag: '<viewer-pandoc-modal>' },
  { id: 'rewrite-diff', label: 'Rewrite Diff', tag: '<viewer-rewrite-diff>' },
  { id: 'file-diff-modal', label: 'File Diff Modal', tag: '<viewer-file-diff-modal>' },
  { id: 'shortcuts-modal', label: 'Shortcuts Modal', tag: '<viewer-shortcuts-modal>' },
  { id: 'about-modal', label: 'About Modal', tag: '<viewer-about-modal>' },
  { id: 'csv-editor', label: 'CSV Editor', tag: '<viewer-csv-editor>' },
  { id: 'problems-panel', label: 'Problems Panel', tag: '<viewer-problems-panel>' },
  { id: 'book-catalog', label: 'Book Catalog', tag: '<viewer-book-catalog>' },
  { id: 'ref-modal', label: 'Reference Modal', tag: '<viewer-ref-modal>' },
  { id: 'tabs-bar', label: 'Tabs Bar', tag: '<viewer-tabs-bar>' },
  { id: 'empty-workspace', label: 'Empty Workspace', tag: '<viewer-empty-workspace>' },
  { id: 'snippets-panel', label: 'Snippets & Macros', tag: '<viewer-snippets-panel>' },
  { id: 'slides-overlay', label: 'Slides Overlay', tag: '<viewer-slides-overlay>' },
  { id: 'inline-block-editor', label: 'Inline Block Editor', tag: '<inline-block-editor>' },
  { id: 'smiles', label: 'SMILES Chemistry', tag: '<app-smiles>' },
  { id: 'storybook-modal', label: 'Storybook Modal', tag: '<viewer-storybook-modal>' },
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

const DEMO_ROWS = buildLazyLibraryRows(DEMO_NODES, new Set(['', 'docs']), new Set(['data'])).rows;

const DEMO_SVG =
  'data:image/svg+xml;charset=utf-8,' +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="240" viewBox="0 0 400 240"><rect width="400" height="240" rx="16" fill="#0f172a"/><circle cx="120" cy="120" r="64" fill="#6366f1" opacity="0.9"/><path d="M200 175 L265 65 L330 175 Z" fill="#10b981" opacity="0.9"/></svg>',
  );

const DEMO_AI_STATUS: AiServerStatus = {
  checked: true,
  proxyAvailable: true,
  hasServerKey: true,
  defaultBaseUrl: 'https://api.openai.com/v1',
  defaultModel: 'gpt-4o-mini',
};

const DEMO_DOC_TEXT =
  '# Предел последовательности\n\nЧисло $a$ называется пределом последовательности $(x_n)$, если $\\forall \\varepsilon > 0\\; \\exists N:\\; n > N \\Rightarrow |x_n - a| < \\varepsilon$.';

const DEMO_MESSAGES: AiChatMessage[] = [
  {
    id: 'm1',
    role: 'user',
    content: 'Объясни определение предела простыми словами.',
    scope: 'document',
    createdAt: 1,
  },
  {
    id: 'm2',
    role: 'assistant',
    model: 'gpt-4o-mini',
    content:
      'Какую бы малую окрестность $\\varepsilon > 0$ вокруг точки $a$ вы ни выбрали, начиная с номера $N$ все члены $x_n$ попадут в интервал $(a - \\varepsilon, a + \\varepsilon)$.',
    scope: 'document',
    createdAt: 2,
  },
];

const DEMO_META: BookMeta = {
  ...emptyMeta(),
  title: 'Курс математического анализа',
  authors: ['А. В. Пример'],
};

const DEMO_TOC: Toc = {
  title: 'Курс математического анализа',
  parts: [
    {
      label: 'Часть I. Пределы и непрерывность',
      chapters: [
        { id: 'chapter_01', label: 'Глава 1. Вещественные числа', file: 'chapter_01.md', sections: [] },
        { id: 'chapter_02', label: 'Глава 2. Предел последовательности', file: 'chapter_02.md', sections: [] },
      ],
    },
  ],
};

function createDemoPlan(): BookPlan {
  const plan = emptyBookPlan();
  plan.chapters['chapter_02.md'] = {
    status: 'draft',
    targetWords: 2000,
    goal: 'Дать определение предела последовательности.',
    summary: '',
    summaryUpdatedAt: 0,
    sections: [
      { key: 'sec-2-1', title: '2.1. Определение предела', bullets: ['Определение Коши'], status: 'plan' },
    ],
  };
  return plan;
}

const DEMO_ORIG_PROOF =
  '**Теорема.** Пусть $x_n \\to a$ и $x_n \\to b$. Тогда $a = b$.';
const DEMO_REVISED_PROOF =
  '**Теорема (о единственности предела).** Если последовательность $(x_n)$ имеет пределы $a, b \\in \\mathbb{R}$, то $a = b$.';

@customElement('viewer-storybook-modal')
export class ViewerStorybookModal extends LitElement {
  @property() lang: SupportedLang = 'ru';
  @property({ type: Boolean }) open = false;

  @state() private activeId = 'library-tree';
  @state() private demoMode: WorkspaceMode = 'view';
  @state() private latexOpen = false;
  @state() private lastLatex = '';
  @state() private chemistryOpen = false;
  @state() private lastChemistry = '';
  @state() private libDialogOpen = false;
  @state() private libDialogResult = '';
  @state() private rewriteOpen = false;
  @state() private rewriteResult = '';
  @state() private fileDiffOpen = false;
  @state() private shortcutsOpen = false;
  @state() private aboutOpen = false;
  @state() private slidesOpen = false;
  @state() private refModalOpen = false;
  @state() private lastActionNotice = '';
  @state() private demoBlocksConfig = defaultMarkdownBlocksConfig();

  static styles = styles;

  private renderStory() {
    const isEn = this.lang === 'en';
    switch (this.activeId) {
      case 'image-preview':
        return html`
          <div class="sb-frame-image">
            <viewer-image-preview
              .lang="${this.lang}"
              fileName="demo-preview.svg"
              src="${DEMO_SVG}"
            ></viewer-image-preview>
          </div>
        `;
      case 'converters-panel':
        return html`<viewer-converters-panel .lang="${this.lang}"></viewer-converters-panel>`;
      case 'csv-editor':
        return html`
          <viewer-csv-editor
            fileName="grades.csv"
            extension=".csv"
            .lang="${this.lang}"
            .content="${'Студент,Балл,Группа\nИванов,92,А1\nПетров,78,Б2\nСидорова,96,А1'}"
          ></viewer-csv-editor>
        `;
      case 'problems-panel':
        return html`
          <div class="sb-stack">
            <div class="sb-frame-narrow">
              <viewer-problems-panel
                scopeLabel="Демо-книга"
                .issues="${[
                  { id: 'd1', severity: 'error', kind: 'katex', file: 'chapter_01.md', line: 42, message: 'Ошибка формулы: Expected EOF' },
                  { id: 'd2', severity: 'warning', kind: 'numbering', file: 'chapter_01.md', line: 78, message: 'Пропуск нумерации перед Теорема 1.3' },
                  { id: 'd3', severity: 'info', kind: 'unused-image', file: 'images/old.png', line: 1, message: 'Неиспользуемое изображение: old.png' },
                ]}"
                @fix-numbering="${(e: CustomEvent<{ file: string }>) => {
                  this.lastActionNotice = `fix-numbering: ${e.detail.file}`;
                }}"
              ></viewer-problems-panel>
            </div>
            ${this.lastActionNotice
              ? html`<pre class="sb-output">${this.lastActionNotice}</pre>`
              : ''}
          </div>
        `;
      case 'book-catalog':
        return html`
          <div class="sb-stack">
            <div class="sb-frame-panel">
              <viewer-book-catalog
                .entries="${DEMO_CATALOG_ENTRIES}"
                activeFile="chapter_01.md"
                .knownRefs="${new Set(DEMO_CATALOG_ENTRIES.map((e) => e.key))}"
                @catalog-graph="${(e: CustomEvent<{ filterFile: string }>) => {
                  this.lastActionNotice = `catalog-graph: ${e.detail.filterFile || 'all chapters'}`;
                }}"
              ></viewer-book-catalog>
            </div>
            ${this.lastActionNotice
              ? html`<pre class="sb-output">${this.lastActionNotice}</pre>`
              : ''}
          </div>
        `;
      case 'ref-modal':
        return html`
          <div class="sb-stack">
            <app-button variant="primary" size="sm" @click="${() => { this.refModalOpen = true; }}">
              ${isEn ? 'Open Reference Modal' : 'Открыть окно ссылки'}
            </app-button>
            <viewer-ref-modal
              .lang="${this.lang}"
              .entry="${this.refModalOpen ? DEMO_REF_ENTRY : null}"
              .backlinks="${this.refModalOpen ? DEMO_REF_BACKLINKS : []}"
              .knownRefs="${new Set(['thm:1.1', 'def:1.1'])}"
              @ref-close="${() => { this.refModalOpen = false; }}"
              @ref-jump="${(e: CustomEvent<{ file: string; line: number }>) => {
                this.lastActionNotice = `ref-jump: ${e.detail.file}:${e.detail.line}`;
                this.refModalOpen = false;
              }}"
            ></viewer-ref-modal>
            ${this.lastActionNotice
              ? html`<pre class="sb-output">${this.lastActionNotice}</pre>`
              : ''}
          </div>
        `;
      case 'tabs-bar':
        return html`
          <viewer-tabs-bar
            activeId="chapter_02.md"
            .tabs="${[
              { id: 'chapter_01.md', label: 'Глава 1. Пределы', path: 'analysis/chapter_01.md', dirty: false },
              { id: 'chapter_02.md', label: 'Глава 2. Непрерывность', path: 'analysis/chapter_02.md', dirty: true },
              { id: 'toc.yaml', label: 'toc.yaml', path: 'analysis/toc.yaml', dirty: false },
            ]}"
          ></viewer-tabs-bar>
        `;
      case 'snippets-panel':
        return html`<viewer-snippets-panel></viewer-snippets-panel>`;
      case 'slides-overlay':
        return html`
          <div class="sb-stack">
            <app-button variant="primary" size="sm" @click="${() => { this.slidesOpen = true; }}">
              ${isEn ? 'Open Presentation Slides' : 'Запустить презентацию'}
            </app-button>
            <viewer-slides-overlay
              .open="${this.slidesOpen}"
              docTitle="Демо-лекция"
              .markdown="${'# Слайд 1\n\n$$\n\\lim_{n\\to\\infty} a_n = A\n$$\n\n---\n\n## Слайд 2\n\n```plot\nx: [-4, 4]\ny: [-2, 2]\ngrid: true\nf(x) = sin(x)\n```'}"
              @slides-close="${() => { this.slidesOpen = false; }}"
            ></viewer-slides-overlay>
          </div>
        `;
      case 'empty-workspace':
        return html`
          <div class="sb-frame-panel sb-frame-tall">
            <viewer-empty-workspace
              .lang="${this.lang}"
              .recentItems="${[
                {
                  id: 'ch-1',
                  label: isEn ? 'Chapter 1. Limits of sequences' : 'Глава 1. Предел последовательности',
                  subtitle: isEn ? 'Mathematical Analysis' : 'Математический анализ',
                  path: 'chapter_01.md',
                  kind: 'chapter' as const,
                },
                {
                  id: 'ch-2',
                  label: isEn ? 'Chapter 2. Continuity' : 'Глава 2. Непрерывность функций',
                  subtitle: isEn ? 'Mathematical Analysis' : 'Математический анализ',
                  path: 'chapter_02.md',
                  kind: 'chapter' as const,
                },
                {
                  id: 'file-1',
                  label: 'notes.md',
                  subtitle: 'docs/notes.md',
                  path: '/docs/notes.md',
                  kind: 'file' as const,
                },
                {
                  id: 'lib-1',
                  label: 'results.csv',
                  subtitle: isEn ? 'Study materials' : 'Учебные материалы',
                  path: 'lib:demo-1::data/results.csv',
                  kind: 'library' as const,
                },
              ]}"
            ></viewer-empty-workspace>
          </div>
        `;
      case 'mode-switch':
        return html`
          <div class="sb-stack">
            <viewer-mode-switch
              .lang="${this.lang}"
              .mode="${this.demoMode}"
              @set-mode="${(e: CustomEvent<{ mode: WorkspaceMode }>) => {
                this.demoMode = e.detail.mode;
              }}"
            ></viewer-mode-switch>
            <div class="sb-row">
              <viewer-mode-switch .lang="${this.lang}" mode="view"></viewer-mode-switch>
              <viewer-mode-switch .lang="${this.lang}" mode="split"></viewer-mode-switch>
              <viewer-mode-switch .lang="${this.lang}" mode="edit"></viewer-mode-switch>
            </div>
          </div>
        `;
      case 'latex-builder':
        return html`
          <div class="sb-stack">
            <app-button
              variant="primary"
              size="sm"
              @click="${() => {
                this.latexOpen = true;
              }}"
            >
              ${isEn ? 'Open LaTeX Formula Builder' : 'Открыть конструктор формул LaTeX'}
            </app-button>
            ${this.lastLatex ? html`<pre class="sb-output">${this.lastLatex}</pre>` : ''}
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
      case 'chemistry-builder':
        return html`
          <div class="sb-stack">
            <app-button
              variant="primary"
              size="sm"
              @click="${() => {
                this.chemistryOpen = true;
              }}"
            >
              ${isEn ? 'Open Chemical Formula Builder' : 'Открыть конструктор химических формул'}
            </app-button>
            ${this.lastChemistry ? html`<pre class="sb-output">${this.lastChemistry}</pre>` : ''}
            <viewer-chemistry-builder
              .lang="${this.lang}"
              .open="${this.chemistryOpen}"
              .initialSpec="${'# Кофеин\nCN1C=NC2=C1C(=O)N(C(=O)N2C)C'}"
              @chemistry-insert="${(e: CustomEvent<ChemistryInsertDetail>) => {
                this.lastChemistry = e.detail.fencedMarkdown;
                this.chemistryOpen = false;
              }}"
              @chemistry-close="${() => {
                this.chemistryOpen = false;
              }}"
            ></viewer-chemistry-builder>
          </div>
        `;
      case 'chemistry-settings':
        return html`<viewer-chemistry-settings .lang="${this.lang}"></viewer-chemistry-settings>`;
      case 'ai-drawer':
        return html`
          <div class="sb-frame-panel">
            <viewer-ai-drawer
              .open="${true}"
              .canEdit="${true}"
              .docKey="${'chapter_01.md'}"
              .documentTitle="${'Глава 1. Предел последовательности'}"
              .documentText="${DEMO_DOC_TEXT}"
              .serverStatus="${DEMO_AI_STATUS}"
              .initialMessages="${DEMO_MESSAGES}"
            ></viewer-ai-drawer>
          </div>
        `;
      case 'ai-writing-studio':
        return html`
          <div class="sb-frame-panel">
            <viewer-ai-writing-studio
              .open="${true}"
              .canEdit="${true}"
              .bookKey="${'analysis'}"
              .bookMeta="${DEMO_META}"
              .toc="${DEMO_TOC}"
              .bookPlan="${createDemoPlan()}"
              .currentChapterFile="${'chapter_02.md'}"
              .currentChapterTitle="${'Глава 2. Предел последовательности'}"
              .documentText="${DEMO_DOC_TEXT}"
              .nextChapterFile="${'chapter_03.md'}"
              .serverStatus="${DEMO_AI_STATUS}"
              .initialDraftText="${'## 2.1. Определение предела\n\nЧерновик раздела.'}"
            ></viewer-ai-writing-studio>
          </div>
        `;
      case 'ai-domain-profiles':
        return html`
          <viewer-ai-domain-profiles .lang="${this.lang}"></viewer-ai-domain-profiles>
        `;
      case 'markdown-blocks-editor':
        return html`
          <div class="sb-frame-blocks">
            <viewer-markdown-blocks-editor
              .lang="${this.lang}"
              .config="${this.demoBlocksConfig}"
            ></viewer-markdown-blocks-editor>
          </div>
        `;
      case 'library-dialog':
        return html`
          <div class="sb-stack">
            <p class="sb-hint">
              ${isEn
                ? 'Modal dialogs open on top of the stage when triggered by the button below.'
                : 'Модальное окно открывается поверх сцены по нажатию кнопки ниже.'}
            </p>
            <app-button
              variant="primary"
              size="sm"
              @click="${() => {
                this.libDialogOpen = true;
              }}"
            >
              ${isEn ? 'Open Library Dialog' : 'Открыть диалог библиотеки'}
            </app-button>
            ${this.libDialogResult ? html`<pre class="sb-output">${this.libDialogResult}</pre>` : ''}
            <viewer-library-dialog
              .lang="${this.lang}"
              .open="${this.libDialogOpen}"
              @lib-dialog-save="${(e: CustomEvent) => {
                this.libDialogResult = JSON.stringify(e.detail, null, 2);
                this.libDialogOpen = false;
              }}"
              @lib-dialog-close="${() => {
                this.libDialogOpen = false;
              }}"
            ></viewer-library-dialog>
          </div>
        `;
      case 'rewrite-diff':
        return html`
          <div class="sb-stack">
            <p class="sb-hint">
              ${isEn
                ? 'Launch the rewrite diff dialog to preview unified comparison and accept/reject actions.'
                : 'Запустите окно сравнения правок, чтобы проверить diff и кнопки принятия/отклонения.'}
            </p>
            <app-button
              variant="primary"
              size="sm"
              @click="${() => {
                this.rewriteOpen = true;
              }}"
            >
              ${isEn ? 'Open Rewrite Diff' : 'Открыть сравнение правок'}
            </app-button>
            ${this.rewriteResult ? html`<pre class="sb-output">${this.rewriteResult}</pre>` : ''}
            <viewer-rewrite-diff
              .open="${this.rewriteOpen}"
              .lang="${this.lang}"
              .documentTitle="${'Глава 1. Предел последовательности'}"
              .originalText="${DEMO_ORIG_PROOF}"
              .initialProposedText="${DEMO_REVISED_PROOF}"
              .initialReasoning="${'Уточнена формулировка теоремы.'}"
              .startLine="${1}"
              .endLine="${3}"
              .serverStatus="${DEMO_AI_STATUS}"
              goal="rigor"
              @accept="${(e: CustomEvent<RewriteDiffAcceptDetail>) => {
                this.rewriteResult = e.detail.text;
                this.rewriteOpen = false;
              }}"
              @reject="${() => {
                this.rewriteOpen = false;
              }}"
            ></viewer-rewrite-diff>
          </div>
        `;
      case 'file-diff-modal':
        return html`
          <div class="sb-stack">
            <p class="sb-hint">
              ${isEn
                ? 'Launch the full-screen file comparison dialog powered by Monaco Diff Editor.'
                : 'Запустите окно сравнения файлов на базе Monaco Diff Editor.'}
            </p>
            <app-button
              variant="primary"
              size="sm"
              @click="${() => {
                this.fileDiffOpen = true;
              }}"
            >
              ${isEn ? 'Open File Diff Modal' : 'Открыть сравнение файлов'}
            </app-button>
            <viewer-file-diff-modal
              .open="${this.fileDiffOpen}"
              .lang="${this.lang}"
              theme="dark"
              .candidates="${[
                {
                  id: 'chapter_01_v1.md',
                  label: 'chapter_01_v1.md',
                  path: 'chapter_01_v1.md',
                  kind: 'chapter' as const,
                  language: 'markdown',
                  content: DEMO_ORIG_PROOF,
                },
                {
                  id: 'chapter_01_v2.md',
                  label: 'chapter_01_v2.md',
                  path: 'chapter_01_v2.md',
                  kind: 'active' as const,
                  dirty: true,
                  language: 'markdown',
                  content: DEMO_REVISED_PROOF,
                },
              ]}"
              .initialLeft="${{
                id: 'chapter_01_v1.md',
                label: 'chapter_01_v1.md',
                path: 'chapter_01_v1.md',
                kind: 'chapter' as const,
                language: 'markdown',
                content: DEMO_ORIG_PROOF,
              }}"
              .initialRight="${{
                id: 'chapter_01_v2.md',
                label: 'chapter_01_v2.md',
                path: 'chapter_01_v2.md',
                kind: 'active' as const,
                dirty: true,
                language: 'markdown',
                content: DEMO_REVISED_PROOF,
              }}"
              @file-diff-close="${() => {
                this.fileDiffOpen = false;
              }}"
            ></viewer-file-diff-modal>
          </div>
        `;
      case 'shortcuts-modal':
        return html`
          <div class="sb-stack">
            <p class="sb-hint">
              ${isEn
                ? 'Launch the keyboard shortcuts reference modal.'
                : 'Запустите модальное окно справки по горячим клавишам.'}
            </p>
            <app-button
              variant="primary"
              size="sm"
              @click="${() => {
                this.shortcutsOpen = true;
              }}"
            >
              ${isEn ? 'Open Shortcuts Modal' : 'Открыть горячие клавиши'}
            </app-button>
            <viewer-shortcuts-modal
              .lang="${this.lang}"
              .open="${this.shortcutsOpen}"
              @shortcuts-close="${() => {
                this.shortcutsOpen = false;
              }}"
            ></viewer-shortcuts-modal>
          </div>
        `;
      case 'about-modal':
        return html`
          <div class="sb-stack">
            <p class="sb-hint">
              ${isEn
                ? 'Launch the About dialog showcasing the welcome screen topological surfaces, software version, and update status.'
                : 'Запустите диалог «О программе» с топологическими поверхностями приветственного экрана, версией ПО и проверкой обновлений.'}
            </p>
            <app-button
              variant="primary"
              size="sm"
              @click="${() => {
                this.aboutOpen = true;
              }}"
            >
              ${isEn ? 'Open About Dialog' : 'Открыть «О программе»'}
            </app-button>
            <viewer-about-modal
              .lang="${this.lang}"
              .open="${this.aboutOpen}"
              appVersion="1.8.0"
              latestVersion="1.9.0"
              updateState="new"
              .updateCheckedAt="${Date.now()}"
              @about-close="${() => {
                this.aboutOpen = false;
              }}"
            ></viewer-about-modal>
          </div>
        `;
      case 'inline-block-editor':
        return html`
          <div class="sb-stack">
            <inline-block-editor
              .lang="${this.lang}"
              kind="callout"
              .startLine="${12}"
              .endLine="${15}"
              .initialValue="${'**Определение 1.1.** Число $a$ называется пределом последовательности $(x_n)$, если:\n- для любого $\\varepsilon > 0$ существует $N$,\n- при $n > N$ выполняется $|x_n - a| < \\varepsilon$.'}"
              .autofocus="${false}"
            ></inline-block-editor>
            <inline-block-editor
              .lang="${this.lang}"
              kind="quote"
              .startLine="${24}"
              .endLine="${25}"
              .initialValue="${'> Замечание. Конфликт версий отображается в фиксированной строке статуса.'}"
              .errorMessage="${isEn
                ? 'Block source changed externally — reopen the editor'
                : 'Исходный текст блока изменился извне — переоткройте редактор'}"
              .autofocus="${false}"
            ></inline-block-editor>
            <inline-block-editor
              .lang="${this.lang}"
              kind="code"
              .startLine="${34}"
              .endLine="${38}"
              .initialValue="${'```ts\nexport function square(x: number): number {\n  return x * x;\n}\n```'}"
              .autofocus="${false}"
            ></inline-block-editor>
          </div>
        `;
      case 'smiles':
        return html`
          <div class="sb-stack">
            <app-smiles .spec="${DEMO_SMILES_SINGLE}"></app-smiles>
            <app-smiles .spec="${DEMO_SMILES_MULTI}"></app-smiles>
            <app-smiles format="molfile" .spec="${DEMO_MOLFILE_LACTIC_ACID}"></app-smiles>
            <app-smiles .spec="${DEMO_SMILES_WITH_ERROR}"></app-smiles>
          </div>
        `;
      case 'storybook-modal':
        return html`
          <div class="sb-stack">
            <p class="sb-hint">
              ${isEn
                ? `This modal currently hosts all ${STORYBOOK_ENTRIES.length} registered component stories. Recursion is prevented by showing the catalog summary here.`
                : `Это окно содержит все ${STORYBOOK_ENTRIES.length} зарегистрированных историй компонентов. Для защиты от рекурсии здесь показан каталог.`}
            </p>
            <div class="sb-catalog-grid">
              ${STORYBOOK_ENTRIES.map(
                (entry) => html`
                  <button
                    type="button"
                    class="sb-catalog-card"
                    @click="${() => {
                      this.activeId = entry.id;
                    }}"
                  >
                    <span class="sb-item-name">${entry.label}</span>
                    <span class="sb-item-tag">${entry.tag}</span>
                  </button>
                `,
              )}
            </div>
          </div>
        `;
      case 'library-info':
        return html`
          <div class="sb-frame-narrow">
            <viewer-library-info
              .lang="${this.lang}"
              .meta="${{
                ok: true,
                name: 'chapter_01.md',
                path: 'docs/chapter_01.md',
                absPath: '/examples/analysis/docs/chapter_01.md',
                kind: 'file',
                size: 12400,
                mtimeMs: Date.now() - 7200 * 1000,
                birthtimeMs: Date.now() - 86400 * 1000 * 14,
                readonly: false,
                permissions: '0644',
                ext: '.md',
                mime: 'text/markdown',
                isBinary: false,
                encoding: 'UTF-8',
                lines: 286,
                words: 1840,
                chars: 12100,
              }}"
            ></viewer-library-info>
          </div>
        `;
      case 'git-modal':
        return html`
          <viewer-git-modal
            .open="${true}"
            .lang="${this.lang}"
            theme="dark"
            libraryName="analysis-book"
            .status="${DEMO_GIT_STATUS}"
            selectedFile="chapter_01.md"
            .diff="${DEMO_GIT_DIFF}"
          ></viewer-git-modal>
        `;
      case 'pandoc-modal':
        return html`
          <viewer-pandoc-modal
            .open="${true}"
            .lang="${this.lang}"
            mode="install"
            .status="${DEMO_PANDOC_STATUS_MISSING}"
            .installProgress="${DEMO_PANDOC_PROGRESS}"
            .hasDocument="${true}"
            .hasBook="${true}"
            defaultTargetDir="/home/user/books/imported"
            defaultExportBaseName="chapter_01"
            defaultBookTitle="Курс математического анализа"
          ></viewer-pandoc-modal>
        `;
      case 'library-tree':
      default:
        return html`
          <div class="sb-frame-narrow">
            <viewer-library-tree
              .lang="${this.lang}"
              .libraries="${DEMO_LIBS}"
              activeLibraryId="demo-1"
              .rows="${DEMO_ROWS}"
              .matchCount="${6}"
              activeDocFile="lib:demo-1::docs/chapter_01.md"
            ></viewer-library-tree>
          </div>
        `;
    }
  }

  render() {
    const active = STORYBOOK_ENTRIES.find((s) => s.id === this.activeId) ?? STORYBOOK_ENTRIES[0];
    return html`
      <app-modal
        .open="${this.open}"
        caption="Storybook — UI Components (${STORYBOOK_ENTRIES.length})"
        size="xl"
        @close="${() => this.dispatchEvent(new CustomEvent('storybook-close', { bubbles: true, composed: true }))}"
      >
        <div class="sb-shell">
          <nav class="sb-nav">
            ${STORYBOOK_ENTRIES.map(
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
