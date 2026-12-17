import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { getTranslation } from '../../i18n';
import type { SupportedLang } from '../../types';
import { isTauri } from '../../domain/api';
import {
  iconAlertTriangle,
  iconArrowLeft,
  iconArrowRight,
  iconBookmark,
  iconCatalog,
  iconCheckCircle,
  iconColumns,
  iconCommand,
  iconEdit,
  iconEye,
  iconFileCheck,
  iconFilePlus,
  iconFileText,
  iconFolder,
  iconFolderOpen,
  iconGraduationCap,
  iconLogOut,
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
  iconZoomIn,
  iconZoomOut,
} from '../common/icons';
import '../common/app-button/app-button';
import '../common/app-toolbar/app-toolbar';
import '../common/app-toolbar-button/app-toolbar-button';
import '../common/app-menu-header/app-menu-header';
import '../common/app-menu-item/app-menu-item';
import baseStyles from '../../styles/base.css';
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
  @property({ type: Boolean }) showScratchpad = false;
  @property({ type: Boolean }) whiteboardOpen = false;
  @property({ type: Boolean }) aiOpen = false;
  @property({ type: Boolean }) aiReady = false;
  @property({ type: Boolean }) hasDoc = false;
  @property({ type: Boolean }) zenMode = false;
  @property() mode: 'view' | 'split' | 'edit' = 'view';
  @property({ type: Boolean }) studyMode = false;
  @property({ type: Boolean }) catalogOpen = false;
  @property({ type: Boolean }) commandPaletteOpen = false;
  @property({ type: Boolean }) webLibrary = false;
  @property({ type: Boolean }) canEdit = false;
  @property() booksDir = '';
  @property() rootPath = '';
  @property() bookTitle = '';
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
  @property({ type: Number }) readerScale = 100;
  @property({ type: Boolean }) canBrowseBook = false;
  @property({ type: Boolean }) canMarkChapter = false;
  @property({ type: Boolean }) canBookmark = false;
  @property({ type: Boolean }) isBookmarked = false;
  @property({ type: Boolean }) isCurrentCompleted = false;

  static styles = [baseStyles, styles];

  private emit(name: string, detail?: unknown) {
    this.dispatchEvent(new CustomEvent(name, { detail, bubbles: true, composed: true }));
  }

  render() {
    const t = getTranslation(this.lang);
    // the brand subtitle is the book being read, opened files for standalone docs,
    // or the library mode on the start screen
    const brandSub =
      this.screen === 'book'
        ? this.externalDoc
          ? t.viewer.openFiles
          : this.bookTitle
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
                            : ''}
                      </div>
                    `
                  : html`<div class="doc-info is-mobile"><span class="doc-placeholder">${t.viewer.noDocument}</span></div>`}
                <div class="actions is-mobile">
                  ${this.hasDoc
                    ? html`
                        <button
                          type="button"
                          class="mobile-icon-btn ${this.showOutline ? 'is-active' : ''}"
                          aria-label="${t.viewer.toggleOutline}"
                          title="${t.viewer.toggleOutline}"
                          @click="${() => this.emit('toggle-outline')}"
                        >
                          ${iconPanelRight(18)}
                        </button>
                      `
                    : ''}
                  <button
                    type="button"
                    class="mobile-icon-btn ${this.aiOpen ? 'is-active' : ''}"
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
                  <span class="book-title">${brandSub}</span>
                </div>
                <div class="doc-info is-mobile"></div>
                <div class="actions is-mobile">
                  <button
                    type="button"
                    class="mobile-icon-btn ${this.aiOpen ? 'is-active' : ''}"
                    aria-label="${t.ai.openLabel}"
                    title="${t.ai.openLabel} (Alt+A)"
                    @click="${() => this.emit('toggle-ai')}"
                  >
                    ${iconSparkles(18)}
                  </button>
                  <button
                    type="button"
                    class="mobile-icon-btn ${this.whiteboardOpen ? 'is-active' : ''}"
                    aria-label="${t.viewer.toggleWhiteboard}"
                    title="${t.viewer.toggleWhiteboard}"
                    @click="${() => this.emit('toggle-whiteboard')}"
                  >
                    ${iconPresentation(18)}
                  </button>
                  <button
                    type="button"
                    class="mobile-icon-btn"
                    aria-label="${t.viewer.newFile}"
                    title="${t.viewer.newFile} (Ctrl+N)"
                    @click="${() => this.emit('new-file')}"
                  >
                    ${iconFilePlus(18)}
                  </button>
                  <button
                    type="button"
                    class="mobile-icon-btn"
                    aria-label="${t.viewer.openFile}"
                    title="${t.viewer.openFile}"
                    @click="${() => this.emit('open-file')}"
                  >
                    ${iconFileText(18)}
                  </button>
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
                    aria-label="${t.viewer.settings}"
                    title="${t.viewer.settings}"
                    @click="${() => this.emit('open-settings')}"
                  >
                    ${iconSettings(18)}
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
                <span class="book-title">${brandSub}</span>
              </div>
              ${this.screen === 'book'
                ? html`
                    <div class="nav-history-controls">
                      <app-button
                        size="sm"
                        variant="icon"
                        aria-label="${backTooltip}"
                        title="${backTooltip}"
                        ?disabled="${!this.navCanBack}"
                        @click="${() => this.emit('go-back')}"
                      >
                        <span slot="start">${iconArrowLeft(15)}</span>
                      </app-button>
                      <app-button
                        size="sm"
                        variant="icon"
                        aria-label="${forwardTooltip}"
                        title="${forwardTooltip}"
                        ?disabled="${!this.navCanForward}"
                        @click="${() => this.emit('go-forward')}"
                      >
                        <span slot="start">${iconArrowRight(15)}</span>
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
                        <span class="file-path mono">${this.isDraft ? t.viewer.draftBadge : this.docFile}</span>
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
                      ${this.webLibrary
                        ? ''
                        : html`<span class="file-path mono" title="${this.booksDir}">${this.booksDir}</span>`}
                    </div>
                  `}
              <div class="actions">
                <!-- the reading controls belong to the book screen: the start screen has
                     no document, no mode, no zoom and no chapter to save -->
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
                        <app-button
                          class="mode-btn ${this.catalogOpen && !this.zenMode ? 'is-active' : ''}"
                          size="sm"
                          variant="icon"
                          aria-label="${t.catalog.openTooltip}"
                          title="${t.catalog.openTooltip} (Ctrl+Shift+L)"
                          @click="${() => this.emit('toggle-catalog')}"
                        >
                          <span slot="start">${iconCatalog(15)}</span>
                        </app-button>
                      `
                    : ''}
                  <app-button
                    class="mode-btn ${this.studyMode ? 'is-active' : ''}"
                    size="sm"
                    variant="icon"
                    aria-label="${this.studyMode ? t.viewer.studyModeActive : t.viewer.studyMode}"
                    title="${this.studyMode ? t.viewer.studyModeActive : t.viewer.studyMode}"
                    @click="${() => this.emit('toggle-study')}"
                  >
                    <span slot="start">${iconGraduationCap(15)}</span>
                  </app-button>
                  ${this.canMarkChapter
                    ? html`
                        <app-button
                          class="mode-btn ${this.isCurrentCompleted ? 'is-completed-btn' : ''}"
                          size="sm"
                          variant="icon"
                          aria-label="${this.isCurrentCompleted ? t.viewer.completed : t.viewer.markCompleted}"
                          title="${this.isCurrentCompleted ? t.viewer.completed : t.viewer.markCompleted}"
                          @click="${() => this.emit('mark-completed')}"
                        >
                          <span slot="start">${iconCheckCircle(15, this.isCurrentCompleted)}</span>
                        </app-button>
                      `
                    : ''}
                  ${this.canBookmark
                    ? html`
                        <app-button
                          class="mode-btn ${this.isBookmarked ? 'is-active' : ''}"
                          size="sm"
                          variant="icon"
                          aria-label="${this.isBookmarked ? t.viewer.bookmarkRemove : t.viewer.bookmarkAdd}"
                          title="${this.isBookmarked ? t.viewer.bookmarkRemove : t.viewer.bookmarkAdd}"
                          @click="${() => this.emit('toggle-bookmark')}"
                        >
                          <span slot="start">${iconBookmark(15, this.isBookmarked)}</span>
                        </app-button>
                      `
                    : ''}
                  ${this.hasDoc
                    ? html`
                        <app-button
                          class="mode-btn ${this.showScratchpad ? 'is-active' : ''}"
                          size="sm"
                          variant="icon"
                          aria-label="${t.viewer.toggleScratchpad}"
                          title="${t.viewer.toggleScratchpad}"
                          @click="${() => this.emit('toggle-scratchpad')}"
                        >
                          <span slot="start">${iconNotebookPen(15)}</span>
                        </app-button>
                      `
                    : ''}
                </div>
                ${!this.canEdit
                  ? ''
                  : html`
                      <div class="mode-switch">
                        <!-- icon-only mode buttons in the canonical icon-button style, the same
                             geometry as the settings control; the active mode is marked through
                             the canonical --icon-btn-* custom properties -->
                        <app-button
                          class="mode-btn ${this.mode === 'view' ? 'is-active' : ''}"
                          size="sm"
                          variant="icon"
                          aria-label="${t.viewer.viewMode}"
                          title="${t.viewer.viewMode}"
                          @click="${() => this.emit('set-mode', { mode: 'view' })}"
                        >
                          <span slot="start">${iconEye(15)}</span>
                        </app-button>
                        <app-button
                          class="mode-btn ${this.mode === 'split' ? 'is-active' : ''}"
                          size="sm"
                          variant="icon"
                          aria-label="${t.viewer.splitMode}"
                          title="${t.viewer.splitMode}"
                          @click="${() => this.emit('set-mode', { mode: 'split' })}"
                        >
                          <span slot="start">${iconColumns(15)}</span>
                        </app-button>
                        <app-button
                          class="mode-btn ${this.mode === 'edit' ? 'is-active' : ''}"
                          size="sm"
                          variant="icon"
                          aria-label="${t.viewer.editMode}"
                          title="${t.viewer.editMode}"
                          @click="${() => this.emit('set-mode', { mode: 'edit' })}"
                        >
                          <span slot="start">${iconEdit(15)}</span>
                        </app-button>
                      </div>
                      <app-button
                        size="sm"
                        variant="icon"
                        aria-label="${t.viewer.save}"
                        title="${t.viewer.save} (Ctrl+S)"
                        ?disabled="${!this.dirty && !this.isDraft}"
                        @click="${() => this.emit('save')}"
                      >
                        <span slot="start">${iconSave(15)}</span>
                      </app-button>
                    `}
                <!-- text zoom for the prose only: icon-only step buttons moving the
                     scale by 5% plus a menu of the fixed preset factors, as in the
                     BusinessUI blog reader -->
                <app-toolbar size="sm" appearance="bare" class="reader-zoom">
                  <app-toolbar-button
                    aria-label="${t.viewer.zoomOut}"
                    title="${t.viewer.zoomOut}"
                    ?disabled="${this.readerScale <= ZOOM_SCALES[0]}"
                    @click="${() => this.emit('zoom-step', { delta: -1 })}"
                  >
                    <span slot="start">${iconZoomOut(15)}</span>
                  </app-toolbar-button>
                  <app-toolbar-button
                    aria-label="${t.viewer.textSize}"
                    title="${t.viewer.textSize}"
                    @select="${(e: CustomEvent<{ value: string }>) => {
                      const pct = Number(e.detail.value);
                      if (ZOOM_SCALES.includes(pct)) this.emit('zoom-set', { pct });
                    }}"
                  >
                    <span>${this.readerScale}%</span>
                    <app-menu-header label="${t.viewer.textSize}"></app-menu-header>
                    ${ZOOM_SCALES.map(
                      (pct) => html`
                        <app-menu-item
                          value="${pct}"
                          checkable
                          .checked="${this.readerScale === pct}"
                          label="${pct}%"
                        ></app-menu-item>
                      `
                    )}
                  </app-toolbar-button>
                  <app-toolbar-button
                    aria-label="${t.viewer.zoomIn}"
                    title="${t.viewer.zoomIn}"
                    ?disabled="${this.readerScale >= ZOOM_SCALES[ZOOM_SCALES.length - 1]}"
                    @click="${() => this.emit('zoom-step', { delta: 1 })}"
                  >
                    <span slot="start">${iconZoomIn(15)}</span>
                  </app-toolbar-button>
                </app-toolbar>
                <app-button
                  size="sm"
                  variant="icon"
                  aria-label="${t.viewer.printDoc}"
                  title="${t.viewer.printDoc}"
                  ?disabled="${!this.hasDoc || this.mode === 'edit'}"
                  @click="${() => this.emit('print')}"
                >
                  <span slot="start">${iconPrinter(15)}</span>
                </app-button>
                `
                  : ''}
                <!-- opening a book or an independent file lives on the topbar of both
                     screens so the reader can switch or open standalone notes from anywhere -->
                <app-button
                  size="sm"
                  variant="icon"
                  aria-label="${t.viewer.newFile}"
                  title="${t.viewer.newFile} (Ctrl+N)"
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
                  title="${t.library.open}"
                  @click="${() => this.emit('open-book')}"
                >
                  <span slot="start">${iconFolder(15)}</span>
                </app-button>
                ${isTauri() && this.rootPath
                  ? html`
                      <app-button
                        size="sm"
                        variant="icon"
                        aria-label="${t.viewer.revealBookFolder}"
                        title="${t.viewer.revealBookFolder}"
                        @click="${() => this.emit('reveal-book')}"
                      >
                        <span slot="start">${iconFolderOpen(15)}</span>
                      </app-button>
                    `
                  : ''}
                <!-- closing the book returns to the start screen (the menu item and
                     Ctrl+W do the same), so it lives only on the book screen -->
                ${this.screen === 'book'
                  ? html`
                      <app-button
                        size="sm"
                        variant="icon"
                        aria-label="${t.viewer.closeBook}"
                        title="${t.viewer.closeBook}"
                        @click="${() => this.emit('close-book')}"
                      >
                        <span slot="start">${iconLogOut(15)}</span>
                      </app-button>
                    `
                  : ''}
                <app-button
                  class="mode-btn ${this.aiOpen ? 'is-active' : ''} ${this.aiReady ? 'is-ai-ready' : ''}"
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
                <app-button
                  size="sm"
                  variant="icon"
                  aria-label="${t.viewer.settings}"
                  title="${t.viewer.settings}"
                  @click="${() => this.emit('open-settings')}"
                >
                  <span slot="start">${iconSettings(15)}</span>
                </app-button>
              </div>
            `}
      </header>
    `;
  }
}
