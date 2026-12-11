import { html, type TemplateResult } from 'lit';
import * as webWelcomeStory from '../viewer-web-welcome/viewer-web-welcome.story';
import * as openBookStory from '../viewer-open-book-dialog.story';
import * as bookCatalogStory from '../viewer-book-catalog/viewer-book-catalog.story';
import * as createBookStory from '../viewer-create-book-dialog/viewer-create-book-dialog.story';
import * as bookBuilderStory from '../viewer-book-builder-dialog/viewer-book-builder-dialog.story';
import * as settingsPanelStory from '../viewer-settings-panel.story';
import * as unsavedDialogStory from '../viewer-unsaved-dialog.story';
import * as removeBookDialogStory from '../viewer-remove-book-dialog.story';

import '../../common/app-button/app-button';
import '../../common/app-input/app-input';
import '../../common/app-select/app-select';
import '../../common/app-checkbox/app-checkbox';
import '../../common/app-progress-bar/app-progress-bar';
import '../../common/app-section-card/app-section-card';
import '../../common/app-markdown/app-markdown';
import '../../common/app-toolbar/app-toolbar';
import '../../common/app-toolbar-button/app-toolbar-button';
import '../../common/app-toolbar-separator/app-toolbar-separator';
import { iconBookOpen, iconCatalog, iconSearch, iconSettings } from '../../common/icons';

export interface RegisteredStoryVariant {
  name: string;
  render: () => TemplateResult;
}

export interface RegisteredComponentStory {
  id: string;
  category: string;
  meta: {
    title: string;
    component: string;
    description: string;
  };
  stories: RegisteredStoryVariant[];
}

const commonComponentStories: RegisteredComponentStory[] = [
  {
    id: 'app-button',
    category: 'Common',
    meta: {
      title: 'Common/Button',
      component: 'app-button',
      description: 'Canonical action button supporting primary, secondary, outline, ghost, and danger variants.',
    },
    stories: [
      {
        name: 'Variants & Sizes',
        render: () => html`
          <div style="display:flex;flex-wrap:wrap;gap:0.75rem;align-items:center;">
            <app-button variant="primary" size="sm">Primary Small</app-button>
            <app-button variant="primary">Primary</app-button>
            <app-button variant="secondary">Secondary</app-button>
            <app-button variant="outline">Outline</app-button>
            <app-button variant="ghost">Ghost</app-button>
            <app-button variant="danger">Danger</app-button>
            <app-button variant="primary" disabled>Disabled</app-button>
          </div>
        `,
      },
    ],
  },
  {
    id: 'app-input',
    category: 'Common',
    meta: {
      title: 'Common/Input',
      component: 'app-input',
      description: 'Themed text field with optional label and size variants.',
    },
    stories: [
      {
        name: 'Standard & Small',
        render: () => html`
          <div style="display:flex;flex-direction:column;gap:0.9rem;max-width:420px;">
            <app-input label="Book Title" value="Mathematical Analysis" placeholder="Enter title…"></app-input>
            <app-input size="sm" value="" placeholder="Search catalog…"></app-input>
          </div>
        `,
      },
    ],
  },
  {
    id: 'app-select',
    category: 'Common',
    meta: {
      title: 'Common/Select',
      component: 'app-select',
      description: 'Accessible custom select dropdown styled with active theme tokens.',
    },
    stories: [
      {
        name: 'Option List',
        render: () => html`
          <div style="max-width:320px;">
            <app-select
              label="Branch"
              value="main"
              .options="${[
                { value: 'main', label: 'main' },
                { value: 'develop', label: 'develop' },
                { value: 'edition-2', label: 'edition-2' },
              ]}"
            ></app-select>
          </div>
        `,
      },
    ],
  },
  {
    id: 'app-checkbox',
    category: 'Common',
    meta: {
      title: 'Common/Checkbox',
      component: 'app-checkbox',
      description: 'Binary toggle checkbox used across forms and reading controls.',
    },
    stories: [
      {
        name: 'Checked & Unchecked',
        render: () => html`
          <div style="display:flex;flex-direction:column;gap:0.6rem;">
            <app-checkbox label="Include starter chapters" checked></app-checkbox>
            <app-checkbox label="Enable split-view preview"></app-checkbox>
          </div>
        `,
      },
    ],
  },
  {
    id: 'app-progress-bar',
    category: 'Common',
    meta: {
      title: 'Common/Progress Bar',
      component: 'app-progress-bar',
      description: 'Linear progress indicator with optional percentage label.',
    },
    stories: [
      {
        name: 'Progress States',
        render: () => html`
          <div style="display:flex;flex-direction:column;gap:0.9rem;max-width:420px;">
            <app-progress-bar size="sm" show-label .value="${35}"></app-progress-bar>
            <app-progress-bar size="md" show-label .value="${78}"></app-progress-bar>
          </div>
        `,
      },
    ],
  },
  {
    id: 'app-section-card',
    category: 'Common',
    meta: {
      title: 'Common/Section Card',
      component: 'app-section-card',
      description: 'Panel container with optional caption and action slot.',
    },
    stories: [
      {
        name: 'Panel Variant',
        render: () => html`
          <app-section-card variant="panel" caption="Reading Preferences">
            <div slot="actions">
              <app-button size="sm" variant="outline">Reset</app-button>
            </div>
            <p style="margin:0;font-size:0.86rem;color:var(--text-secondary);">
              Consistent surface framing for settings and structured metadata controls.
            </p>
          </app-section-card>
        `,
      },
    ],
  },
  {
    id: 'app-toolbar',
    category: 'Common',
    meta: {
      title: 'Common/Toolbar',
      component: 'app-toolbar',
      description: 'Horizontal action bar composed of app-toolbar-button and app-toolbar-separator.',
    },
    stories: [
      {
        name: 'Reader Actions',
        render: () => html`
          <app-toolbar>
            <app-toolbar-button title="Open book">${iconBookOpen(15)}</app-toolbar-button>
            <app-toolbar-button title="Catalog">${iconCatalog(15)}</app-toolbar-button>
            <app-toolbar-separator></app-toolbar-separator>
            <app-toolbar-button title="Search">${iconSearch(15)}</app-toolbar-button>
            <app-toolbar-button title="Settings">${iconSettings(15)}</app-toolbar-button>
          </app-toolbar>
        `,
      },
    ],
  },
  {
    id: 'app-markdown',
    category: 'Common',
    meta: {
      title: 'Common/Markdown Renderer',
      component: 'app-markdown',
      description: 'Mathematical Markdown renderer with KaTeX inline and display equations and theorem styling.',
    },
    stories: [
      {
        name: 'Theorem & Equations',
        render: () => html`
          <app-markdown
            .source="${`**Теорема 1.1 (Критерий Коши).** Последовательность $\\{x_n\\}$ сходится тогда и только тогда, когда для всякого $\\varepsilon > 0$ существует $N \\in \\mathbb{N}$ такое, что\n\n$$|x_n - x_m| < \\varepsilon \\quad \\text{для всех } n, m \\geqslant N.$$`}"
          ></app-markdown>
        `,
      },
    ],
  },
];

export const STORY_REGISTRY: RegisteredComponentStory[] = [
  { id: 'viewer-web-welcome', category: 'Viewer', meta: webWelcomeStory.meta, stories: webWelcomeStory.stories },
  { id: 'viewer-open-book-dialog', category: 'Viewer', meta: openBookStory.meta, stories: openBookStory.stories },
  { id: 'viewer-book-catalog', category: 'Viewer', meta: bookCatalogStory.meta, stories: bookCatalogStory.stories },
  { id: 'viewer-create-book-dialog', category: 'Viewer', meta: createBookStory.meta, stories: createBookStory.stories },
  { id: 'viewer-book-builder-dialog', category: 'Viewer', meta: bookBuilderStory.meta, stories: bookBuilderStory.stories },
  { id: 'viewer-settings-panel', category: 'Viewer', meta: settingsPanelStory.meta, stories: settingsPanelStory.stories },
  { id: 'viewer-unsaved-dialog', category: 'Viewer', meta: unsavedDialogStory.meta, stories: unsavedDialogStory.stories },
  { id: 'viewer-remove-book-dialog', category: 'Viewer', meta: removeBookDialogStory.meta, stories: removeBookDialogStory.stories },
  ...commonComponentStories,
];
