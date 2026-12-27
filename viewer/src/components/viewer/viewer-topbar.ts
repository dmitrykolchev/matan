import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { getTranslation } from '../../i18n';
import type { SupportedLang } from '../../types';
import { isTauri } from '../../domain/api';
import {
  iconAlertTriangle,
  iconArrowLeft,
  iconArrowRight,
  iconCommand,
  iconCopy,
  iconDownload,
  iconFileCheck,
  iconFilePlus,
  iconFileText,
  iconFolder,
  iconInfo,
  iconLibrary,
  iconMaximize,
  iconMinimize,
  iconMoreHorizontal,
  iconNotebookPen,
  iconPanelLeft,
  iconPanelRight,
  iconPresentation,
  iconPrinter,
  iconSave,
  iconSearch,
  iconSettings,
  iconSparkles,
  iconUpload,
} from '../common/icons';
import '../common/app-button/app-button';
import '../common/app-toolbar/app-toolbar';
import '../common/app-toolbar-button/app-toolbar-button';
import '../common/app-menu-divider/app-menu-divider';
import '../common/app-menu-item/app-menu-item';
import baseStyles from '../../styles/reset.css';
import styles from './viewer-topbar.css';

// text-zoom set and step are the canonical reader values from BusinessUI app-blog:
// Zoom In / Out step by 5% between the preset bounds, the menu lists the fixed
// preset factors as checkable items
export const ZOOM_SCALES = [90, 100, 110, 125, 150, 175, 200];

// the topbar of the viewer shell: a dumb renderer over the shell state (props)
// that reports the reader intents back as events (the shell keeps the state and
// the orchestration). The host carries the scroll-mode classes toggled by the
// shell (is-doc-scroll, is-mobile-zen) so the sticky/hidden rules stay host-scoped.
@customElement('viewer-topbar')
export class ViewerTopbar extends LitElement {
  @property() lang: SupportedLang = 'en';
  @property() screen: 'start' | 'book' = 'start';
  @property({ type: Boolean }) mobile = false;
  @property({ type: Boolean }) mobileMenuOpen = false;
  @property({ type: Boolean }) showSidebar = false;
  @property({ type: Boolean }) showOutline = false;
  @property({ type: Boolean }) whiteboardOpen = false;
  @property({ type: Boolean }) scratchpadOpen = false;
  @property({ type: Boolean }) aiOpen = false;
  @property({ type: Boolean }) aiReady = false;
  @property({ type: Boolean }) hasDoc = false;
  @property({ type: Boolean }) zenMode = false;
  @property() mode: 'view' | 'split' | 'edit' = 'view';

  @property({ type: Boolean }) commandPaletteOpen = false;
  @property({ type: Boolean }) webLibrary = false;
  @property({ type: Boolean }) canEdit = false;
  @property() booksDir = '';
  @property() rootPath = '';
  @property() bookTitle = '';
  // a book is open for reading: the brand subtitle shows its title only then
  @property({ type: Boolean }) bookOpen = false;
  @property({ type: Boolean }) externalDoc = false;
  @property({ type: Boolean }) isDraft = false;
  @property() docLabel = '';
  @property() docFile = '';
  @property({ type: Boolean }) missing = false;
  @property({ type: Boolean }) dirty = false;
  @property({ type: Boolean }) justSaved = false;
  @property({ type: Boolean }) navCanBack = false;
  @property({ type: Boolean }) navCanForward = false;
  @property() navBackLabel = '';
  @property() navForwardLabel = '';
  @property({ type: Boolean }) canBrowseBook = false;
  @property({ type: Boolean }) updateAvailable = false;

  static styles = [baseStyles, styles];

  private emit(name: string, detail?: unknown) {
    this.dispatchEvent(new CustomEvent(name, { detail, bubbles: true, composed: true }));
  }

  private cleanLabel(label: string): string {
    return label.replace(/\s*\([^)]*\)$/, '');
  }



  private handleFilesMenuSelect(e: CustomEvent<{ value: string }>) {
    switch (e.detail.value) {
      case 'new-file':
        this.emit('new-file');
        break;
      case 'duplicate-window':
        this.emit('duplicate-window');
        break;
      case 'open-file':
        this.emit('open-file');
        break;
      case 'save-as':
        this.emit('save-as');
        break;
      case 'open-book':
        this.emit('open-book');
        break;
      case 'palette':
        this.emit('toggle-command-palette');
        break;
      case 'shortcuts':
        this.emit('open-shortcuts');
        break;
      case 'print':
        this.emit('print');
        break;
      case 'export-html':
        this.emit('export-html');
        break;
      case 'export-zip':
        this.emit('export-zip');
        break;
      case 'export-latex':
        this.emit('export-latex');
        break;
      case 'import-pandoc':
        this.emit('import-pandoc');
        break;
      case 'export-pandoc':
        this.emit('export-pandoc');
        break;
      case 'start-slides':
        this.emit('start-slides');
        break;
      case 'settings':
        this.emit('open-settings');
        break;
    }
  }

  render() {
    const t = getTranslation(this.lang);
    // the brand subtitle is the book being read, opened files for standalone docs,
    // or the library mode on the start screen
    const brandSub =
      this.screen === 'book'
        ? this.externalDoc
          ? t.viewer.openFiles
          : this.bookOpen
            ? this.bookTitle
            : ''
        : this.webLibrary
          ? t.webLibrary.modeBadge
          : t.library.title;
    const backTooltip = this.navBackLabel
      ? t.viewer.navBackHint.replace('{target}', this.navBackLabel)
      : t.viewer.navBack;
    const forwardTooltip = this.navForwardLabel
      ? t.viewer.navForwardHint.replace('{target}', this.navForwardLabel)
      : t.viewer.navForward;


    return html`
      <header class="topbar ${this.mobile ? 'is-mobile' : ''}">
        ${this.mobile
          ? this.screen === 'book'
            ? html`
                <div class="mobile-nav-cluster">
                  <!-- the shelf return leads the mobile cluster, like the desktop
                       shelf button: it is the only way back to the start screen -->
                  <button
                    type="button"
                    class="mobile-icon-btn"
                    aria-label="${t.viewer.bookshelf}"
                    title="${t.viewer.bookshelf}"
                    @click="${() => this.emit('close-book')}"
                  >
                    ${iconLibrary(18)}
                  </button>
                  <button
                    type="button"
                    class="mobile-icon-btn ${this.showSidebar ? 'is-active' : ''}"
                    aria-label="${t.viewer.toggleSidebar}"
                    title="${t.viewer.toggleSidebar}"
                    @click="${() => this.emit('toggle-sidebar')}"
                  >
                    ${iconPanelLeft(18)}
                  </button>
                  <button
                    type="button"
                    class="mobile-icon-btn"
                    aria-label="${backTooltip}"
                    title="${backTooltip}"
                    ?disabled="${!this.navCanBack}"
                    @click="${() => this.emit('go-back')}"
                  >
                    ${iconArrowLeft(18)}
                  </button>
                </div>
                ${this.hasDoc
                  ? html`
                      <div class="doc-info is-mobile">
                        <span class="doc-title" title="${this.docLabel}">${this.docLabel}</span>
                        ${this.missing
                          ? html`
                              <span
                                class="save-indicator is-missing is-compact"
                                role="status"
                                title="${t.viewer.createFileHint}"
                                aria-label="${t.viewer.fileMissing}"
                              >
                                ${iconAlertTriangle(14)}
                              </span>
                            `
                          : this.dirty
                            ? html`
                                <button
                                  type="button"
                                  class="save-indicator is-dirty is-compact"
                                  title="${t.viewer.save}"
                                  aria-label="${t.viewer.unsaved}"
                                  @click="${() => this.emit('save')}"
                                >
                                  <span class="save-dot" aria-hidden="true"></span>
                                </button>
                              `
                            : this.isDraft
                              ? html`
                                  <button
                                    type="button"
                                    class="save-indicator is-draft-action is-compact"
                                    title="${t.viewer.saveAs}"
                                    aria-label="${t.viewer.saveAs}"
                                    @click="${() => this.emit('save-as')}"
                                  >
                                    ${iconSave(14)}
                                  </button>
                                `
                              : ''}
                      </div>
                    `
                  : html`<div class="doc-info is-mobile"><span class="doc-placeholder">${t.viewer.noDocument}</span></div>`}
                <div class="actions is-mobile">
                  <button
                    type="button"
                    class="mobile-icon-btn ${this.aiOpen ? 'is-active' : ''} ${this.aiReady ? 'is-ai-ready' : ''}"
                    aria-label="${t.ai.openLabel}"
                    title="${t.ai.openLabel} (Alt+A)"
                    @click="${() => this.emit('toggle-ai')}"
                  >
                    ${iconSparkles(18)}
                  </button>
                  <button
                    type="button"
                    class="mobile-icon-btn ${this.mobileMenuOpen ? 'is-active' : ''}"
                    aria-label="${t.viewer.mobileMenu}"
                    title="${t.viewer.mobileMenu}"
                    aria-expanded="${this.mobileMenuOpen ? 'true' : 'false'}"
                    @click="${() => this.emit('toggle-mobile-menu')}"
                  >
                    ${iconMoreHorizontal(18)}
                  </button>
                </div>
              `
            : html`
                <div class="brand" @click="${() => this.emit('close-book')}">
                  <span class="brand-name">Матан</span>
                  ${brandSub
                    ? html`<span class="brand-sep" aria-hidden="true">/</span><span class="book-title">${brandSub}</span>`
                    : ''}
                </div>
                <div class="actions is-mobile">
                  <button
                    type="button"
                    class="mobile-icon-btn"
                    aria-label="${t.library.open}"
                    title="${t.library.open}"
                    @click="${() => this.emit('open-book')}"
                  >
                    ${iconFolder(18)}
                  </button>
                  <button
                    type="button"
                    class="mobile-icon-btn"
                    aria-label="${t.viewer.newFile}"
                    title="${t.viewer.newFile} (${isTauri() ? 'Ctrl+N' : 'Alt+N'})"
                    @click="${() => this.emit('new-file')}"
                  >
                    ${iconFilePlus(18)}
                  </button>
                  <button
                    type="button"
                    class="mobile-icon-btn ${this.aiOpen ? 'is-active' : ''} ${this.aiReady ? 'is-ai-ready' : ''}"
                    aria-label="${t.ai.openLabel}"
                    title="${t.ai.openLabel} (Alt+A)"
                    @click="${() => this.emit('toggle-ai')}"
                  >
                    ${iconSparkles(18)}
                  </button>
                  <button
                    type="button"
                    class="mobile-icon-btn about-btn ${this.updateAvailable ? 'has-update' : ''}"
                    aria-label="${t.about.title}"
                    title="${t.about.title}"
                    @click="${() => this.emit('open-about')}"
                  >
                    ${iconInfo(18)}
                  </button>
                  <button
                    type="button"
                    class="mobile-icon-btn ${this.mobileMenuOpen ? 'is-active' : ''}"
                    aria-label="${t.viewer.mobileMenu}"
                    title="${t.viewer.mobileMenu}"
                    aria-expanded="${this.mobileMenuOpen ? 'true' : 'false'}"
                    @click="${() => this.emit('toggle-mobile-menu')}"
                  >
                    ${iconMoreHorizontal(18)}
                  </button>
                </div>
              `
          : html`
              <!-- clicking the brand returns to the start screen, like «Закрыть книгу» -->
              <div class="brand" @click="${() => this.emit('close-book')}">
                <span class="brand-name">Матан</span>
                ${brandSub
                  ? html`<span class="brand-sep" aria-hidden="true">/</span><span class="book-title" title="${brandSub}">${brandSub}</span>`
                  : ''}
              </div>
              ${this.screen === 'book'
                ? html`
                    <!-- the shelf return is the first topbar control; the separator
                         splits it from the navigation history group -->
                    <app-button
                      class="mode-btn shelf-btn"
                      size="sm"
                      variant="icon"
                      aria-label="${t.viewer.bookshelf}"
                      title="${t.viewer.bookshelf}"
                      @click="${() => this.emit('close-book')}"
                    >
                      <span slot="start">${iconLibrary(15)}</span>
                    </app-button>
                    <span class="topbar-sep" aria-hidden="true"></span>
                    <div class="segmented-group nav-history-controls" role="group" aria-label="${t.viewer.cmdCatNavigation}">
                      <app-button
                        size="sm"
                        variant="icon"
                        aria-label="${backTooltip}"
                        title="${backTooltip}"
                        ?disabled="${!this.navCanBack}"
                        @click="${() => this.emit('go-back')}"
                      >
                        <span slot="start">${iconArrowLeft(14)}</span>
                      </app-button>
                      <app-button
                        size="sm"
                        variant="icon"
                        aria-label="${forwardTooltip}"
                        title="${forwardTooltip}"
                        ?disabled="${!this.navCanForward}"
                        @click="${() => this.emit('go-forward')}"
                      >
                        <span slot="start">${iconArrowRight(14)}</span>
                      </app-button>
                    </div>
                  `
                : ''}
              <!-- the start screen has no document: its info line is the books folder -->
              ${this.screen === 'book'
                ? this.hasDoc
                  ? html`
                      <div class="doc-info">
                        <span class="doc-title" title="${this.docLabel}">${this.docLabel}</span>
                        ${this.isDraft
                          ? html`<span class="draft-badge">${t.viewer.draftBadge}</span>`
                          : html`<span class="file-path mono" title="${this.docFile}">${this.docFile}</span>`}
                        ${this.missing
                          ? html`
                              <span
                                class="save-indicator is-missing"
                                role="status"
                                title="${t.viewer.createFileHint}"
                                aria-label="${t.viewer.fileMissing}"
                              >
                                ${iconAlertTriangle(14)}
                                <span>${t.viewer.fileMissing}</span>
                              </span>
                            `
                          : this.dirty
                            ? html`
                                <button
                                  type="button"
                                  class="save-indicator is-dirty"
                                  title="${t.viewer.save} (Ctrl+S)"
                                  aria-label="${t.viewer.unsaved}"
                                  @click="${() => this.emit('save')}"
                                >
                                  <span class="save-dot" aria-hidden="true"></span>
                                  <span>${t.viewer.notSaved}</span>
                                </button>
                              `
                            : this.justSaved
                              ? html`
                                  <span
                                    class="save-indicator is-just-saved"
                                    role="status"
                                    title="${t.viewer.savedHint}"
                                    aria-label="${t.viewer.savedHint}"
                                  >
                                    ${iconFileCheck(15)}
                                    <span>${t.viewer.saved}</span>
                                  </span>
                                `
                              : this.isDraft
                                ? html`
                                    <button
                                      type="button"
                                      class="save-indicator is-draft-action"
                                      title="${t.viewer.saveAs}"
                                      aria-label="${t.viewer.saveAs}"
                                      @click="${() => this.emit('save-as')}"
                                    >
                                      <span>${t.viewer.saveAs}</span>
                                    </button>
                                  `
                                : html`
                                    <span
                                      class="save-indicator is-saved"
                                      title="${t.viewer.savedHint}"
                                      aria-label="${t.viewer.savedHint}"
                                    >
                                      ${iconFileCheck(15)}
                                    </span>
                                  `}
                      </div>
                    `
                  : html`<div class="doc-info"><span class="doc-placeholder">${t.viewer.noDocument}</span></div>`
                : html`
                    <div class="doc-info">
                      ${this.webLibrary || !this.booksDir
                        ? ''
                        : html`<span class="file-path mono" title="${this.booksDir}">${this.booksDir}</span>`}
                    </div>
                  `}
              <div class="actions">
                ${this.screen === 'book'
                  ? html`
                      <div class="panel-controls">
                        <app-button
                          class="mode-btn ${this.showSidebar ? 'is-active' : ''}"
                          size="sm"
                          variant="icon"
                          aria-label="${t.viewer.toggleSidebar}"
                          title="${t.viewer.toggleSidebar}"
                          @click="${() => this.emit('toggle-sidebar')}"
                        >
                          <span slot="start">${iconPanelLeft(15)}</span>
                        </app-button>
                        <app-button
                          class="mode-btn ${this.zenMode ? 'is-active' : ''}"
                          size="sm"
                          variant="icon"
                          aria-label="${this.zenMode ? t.viewer.exitZenMode : t.viewer.zenMode}"
                          title="${this.zenMode ? t.viewer.exitZenMode : t.viewer.zenMode}"
                          @click="${() => this.emit('toggle-zen')}"
                        >
                          <span slot="start">${this.zenMode ? iconMinimize(15) : iconMaximize(15)}</span>
                        </app-button>
                        ${this.hasDoc
                          ? html`
                              <app-button
                                class="mode-btn ${this.showOutline ? 'is-active' : ''}"
                                size="sm"
                                variant="icon"
                                aria-label="${t.viewer.toggleOutline}"
                                title="${t.viewer.toggleOutline}"
                                @click="${() => this.emit('toggle-outline')}"
                              >
                                <span slot="start">${iconPanelRight(15)}</span>
                              </app-button>
                            `
                          : ''}
                        ${this.canBrowseBook
                          ? html`
                              <app-button
                                size="sm"
                                variant="icon"
                                aria-label="${t.viewer.bookSearch}"
                                title="${t.viewer.bookSearch}"
                                @click="${() => this.emit('book-search')}"
                              >
                                <span slot="start">${iconSearch(15)}</span>
                              </app-button>
                            `
                          : ''}
                      </div>

                      <span class="topbar-sep" aria-hidden="true"></span>
                      <!-- the whiteboard lives one level up as its own button; the
                           study menu is gone and the catalog moved to the preview
                           panel toolbar -->
                      <app-button
                        class="mode-btn ${this.whiteboardOpen ? 'is-active' : ''}"
                        size="sm"
                        variant="icon"
                        aria-label="${t.viewer.toggleWhiteboard}"
                        title="${this.cleanLabel(t.viewer.toggleWhiteboard)} (Alt+B)"
                        @click="${() => this.emit('toggle-whiteboard')}"
                      >
                        <span slot="start">${iconPresentation(15)}</span>
                      </app-button>

                      ${this.hasDoc
                        ? html`
                            <app-button
                              class="mode-btn ${this.scratchpadOpen ? 'is-active' : ''}"
                              size="sm"
                              variant="icon"
                              aria-label="${t.scratchpad.title}"
                              title="${this.cleanLabel(t.scratchpad.title)}"
                              @click="${() => this.emit('toggle-scratchpad')}"
                            >
                              <span slot="start">${iconNotebookPen(15)}</span>
                            </app-button>
                          `
                        : ''}

                      <app-button
                        class="mode-btn ai-btn ${this.aiOpen ? 'is-active' : ''} ${this.aiReady ? 'is-ai-ready' : ''}"
                        size="sm"
                        variant="icon"
                        aria-label="${t.ai.openLabel}"
                        title="${t.ai.openLabel} (Alt+A)"
                        @click="${() => this.emit('toggle-ai')}"
                      >
                        <span slot="start">${iconSparkles(15)}</span>
                      </app-button>

                      <span class="topbar-sep" aria-hidden="true"></span>
                      <app-toolbar size="sm" appearance="bare" class="topbar-dropdowns">
                        <app-toolbar-button
                          class="topbar-menu-btn"
                          aria-label="${t.viewer.filesMenu}"
                          title="${t.viewer.filesMenu}"
                          @select="${(e: CustomEvent<{ value: string }>) => this.handleFilesMenuSelect(e)}"
                        >
                          <span slot="start">${iconFolder(15)}</span>
                          <app-menu-item
                            value="new-file"
                            .icon="${iconFilePlus(14)}"
                            label="${t.viewer.newFile}"
                            shortcut="${isTauri() ? 'Ctrl+N' : 'Alt+N'}"
                          ></app-menu-item>
                          <app-menu-item
                            value="duplicate-window"
                            .icon="${iconCopy(14)}"
                            label="${t.viewer.duplicateWindow}"
                            shortcut="Ctrl+Shift+D"
                          ></app-menu-item>
                          <app-menu-item
                            value="open-file"
                            .icon="${iconFileText(14)}"
                            label="${t.viewer.openFile}"
                            shortcut="Ctrl+Shift+O"
                          ></app-menu-item>
                          <app-menu-item
                            value="open-book"
                            .icon="${iconFolder(14)}"
                            label="${t.library.open}"
                            shortcut="Ctrl+Shift+G"
                          ></app-menu-item>
                          ${this.canEdit
                            ? html`
                                <app-menu-item
                                  value="save-as"
                                  .icon="${iconSave(14)}"
                                  label="${t.viewer.saveAs}"
                                  ?disabled="${!this.hasDoc}"
                                ></app-menu-item>
                              `
                            : ''}
                          <app-menu-divider></app-menu-divider>
                          <app-menu-item
                            value="print"
                            .icon="${iconPrinter(14)}"
                            label="${this.cleanLabel(t.viewer.printDoc)}"
                            shortcut="Ctrl+P"
                            ?disabled="${!this.hasDoc || this.mode === 'edit'}"
                          ></app-menu-item>
                          <app-menu-item
                            value="start-slides"
                            .icon="${iconPresentation(14)}"
                            label="${this.lang === 'en' ? 'Presentation (Slides)' : 'Презентация (слайды)'}"
                            ?disabled="${!this.hasDoc}"
                          ></app-menu-item>
                          <app-menu-divider></app-menu-divider>
                          <app-menu-item
                            value="export-html"
                            .icon="${iconFileText(14)}"
                            label="${this.lang === 'en' ? 'Export standalone HTML' : 'Экспорт в автономный HTML'}"
                            ?disabled="${!this.hasDoc && !this.canBrowseBook}"
                          ></app-menu-item>
                          <app-menu-item
                            value="export-latex"
                            .icon="${iconCopy(14)}"
                            label="${this.lang === 'en' ? 'Export to LaTeX (.tex)' : 'Экспорт в LaTeX (.tex)'}"
                            ?disabled="${!this.hasDoc}"
                          ></app-menu-item>
                          <app-menu-item
                            value="export-zip"
                            .icon="${iconFolder(14)}"
                            label="${this.lang === 'en' ? 'Export book (.mbk)' : 'Экспорт книги (.mbk)'}"
                            ?disabled="${!this.canBrowseBook}"
                          ></app-menu-item>
                          ${!this.webLibrary
                            ? html`
                                <app-menu-item
                                  value="import-pandoc"
                                  .icon="${iconUpload(14)}"
                                  label="${t.pandoc.menuImport}"
                                ></app-menu-item>
                                <app-menu-item
                                  value="export-pandoc"
                                  .icon="${iconDownload(14)}"
                                  label="${t.pandoc.menuExport}"
                                  ?disabled="${!this.hasDoc && !this.canBrowseBook}"
                                ></app-menu-item>
                              `
                            : ''}
                          <app-menu-divider></app-menu-divider>
                          <app-menu-item
                            value="palette"
                            .icon="${iconCommand(14)}"
                            label="${this.cleanLabel(t.viewer.commandPalette)}"
                            shortcut="Ctrl+K"
                          ></app-menu-item>
                          <app-menu-item
                            value="shortcuts"
                            .icon="${iconCommand(14)}"
                            label="${t.shortcuts.title}"
                            shortcut="?"
                          ></app-menu-item>
                          <app-menu-divider></app-menu-divider>
                          <app-menu-item
                            value="settings"
                            .icon="${iconSettings(14)}"
                            label="${t.viewer.settings}"
                            shortcut="Ctrl+,"
                          ></app-menu-item>
                        </app-toolbar-button>
                      </app-toolbar>
                    `
                  : html`
                      <div class="segmented-group" role="group" aria-label="${t.viewer.cmdCatFile}">
                        <app-button
                          size="sm"
                          variant="icon"
                          aria-label="${t.viewer.newFile}"
                          title="${t.viewer.newFile} (${isTauri() ? 'Ctrl+N' : 'Alt+N'})"
                          @click="${() => this.emit('new-file')}"
                        >
                          <span slot="start">${iconFilePlus(15)}</span>
                        </app-button>
                        <app-button
                          size="sm"
                          variant="icon"
                          aria-label="${t.viewer.openFile}"
                          title="${t.viewer.openFile} (Ctrl+Shift+O)"
                          @click="${() => this.emit('open-file')}"
                        >
                          <span slot="start">${iconFileText(15)}</span>
                        </app-button>
                        <app-button
                          size="sm"
                          variant="icon"
                          aria-label="${t.library.open}"
                          title="${t.library.open} (Ctrl+Shift+G)"
                          @click="${() => this.emit('open-book')}"
                        >
                          <span slot="start">${iconFolder(15)}</span>
                        </app-button>
                      </div>
                      <span class="topbar-sep" aria-hidden="true"></span>
                      <app-button
                        class="mode-btn ai-btn ${this.aiOpen ? 'is-active' : ''} ${this.aiReady ? 'is-ai-ready' : ''}"
                        size="sm"
                        variant="icon"
                        aria-label="${t.ai.openLabel}"
                        title="${t.ai.openLabel} (Alt+A)"
                        @click="${() => this.emit('toggle-ai')}"
                      >
                        <span slot="start">${iconSparkles(15)}</span>
                      </app-button>
                      <app-button
                        class="mode-btn ${this.whiteboardOpen ? 'is-active' : ''}"
                        size="sm"
                        variant="icon"
                        aria-label="${t.viewer.toggleWhiteboard}"
                        title="${t.viewer.toggleWhiteboard}"
                        @click="${() => this.emit('toggle-whiteboard')}"
                      >
                        <span slot="start">${iconPresentation(15)}</span>
                      </app-button>
                      <span class="topbar-sep" aria-hidden="true"></span>
                      <app-button
                        class="mode-btn ${this.commandPaletteOpen ? 'is-active' : ''}"
                        size="sm"
                        variant="icon"
                        aria-label="${t.viewer.commandPalette}"
                        title="${t.viewer.commandPalette}"
                        @click="${() => this.emit('toggle-command-palette')}"
                      >
                        <span slot="start">${iconCommand(15)}</span>
                      </app-button>
                    `}
                ${this.screen === 'book'
                  ? ''
                  : html`
                      <app-button
                        class="about-btn ${this.updateAvailable ? 'has-update' : ''}"
                        size="sm"
                        variant="icon"
                        aria-label="${t.about.title}"
                        title="${t.about.title}"
                        @click="${() => this.emit('open-about')}"
                      >
                        <span slot="start">${iconInfo(15)}</span>
                      </app-button>
                      <app-button
                        size="sm"
                        variant="icon"
                        aria-label="${t.viewer.settings}"
                        title="${t.viewer.settings}"
                        @click="${() => this.emit('open-settings')}"
                      >
                        <span slot="start">${iconSettings(15)}</span>
                      </app-button>
                    `}
              </div>
            `}
      </header>
    `;
  }
}
