import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { getTranslation } from '../../i18n';
import type { ReaderWidth, SupportedLang } from '../../types';
import { isTauri } from '../../domain/api';
import {
  iconAlertTriangle,
  iconArrowLeft,
  iconArrowRight,
  iconBookmark,
  iconCatalog,
  iconCheckCircle,
  iconColumnWidth,
  iconColumns,
  iconCommand,
  iconCopy,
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
import '../common/app-menu-divider/app-menu-divider';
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
  @property() readerWidth: ReaderWidth = 'standard';
  @property({ type: Boolean }) canBrowseBook = false;
  @property({ type: Boolean }) canMarkChapter = false;
  @property({ type: Boolean }) canBookmark = false;
  @property({ type: Boolean }) isBookmarked = false;
  @property({ type: Boolean }) isCurrentCompleted = false;

  static styles = [baseStyles, styles];

  private emit(name: string, detail?: unknown) {
    this.dispatchEvent(new CustomEvent(name, { detail, bubbles: true, composed: true }));
  }

  private cleanLabel(label: string): string {
    return label.replace(/\s*\([^)]*\)$/, '');
  }

  private handleZoomMenuSelect(e: CustomEvent<{ value: string }>) {
    const val = e.detail.value;
    if (val === 'zoom-in') {
      this.emit('zoom-step', { delta: 1 });
      return;
    }
    if (val === 'zoom-out') {
      this.emit('zoom-step', { delta: -1 });
      return;
    }
    if (val === 'zoom-reset') {
      this.emit('zoom-set', { pct: 100 });
      return;
    }
    const pct = Number(val);
    if (ZOOM_SCALES.includes(pct)) {
      this.emit('zoom-set', { pct });
    }
  }

  private handleWidthMenuSelect(e: CustomEvent<{ value: string }>) {
    const val = e.detail.value;
    if (val === 'narrow' || val === 'standard' || val === 'wide') {
      this.emit('set-reader-width', { width: val });
    }
  }

  private widthBadge(): string {
    if (this.readerWidth === 'narrow') return '60';
    if (this.readerWidth === 'wide') return '100%';
    return '76';
  }

  private handleStudyMenuSelect(e: CustomEvent<{ value: string }>) {
    switch (e.detail.value) {
      case 'catalog':
        this.emit('toggle-catalog');
        break;
      case 'study':
        this.emit('toggle-study');
        break;
      case 'completed':
        this.emit('mark-completed');
        break;
      case 'bookmark':
        this.emit('toggle-bookmark');
        break;
      case 'scratchpad':
        this.emit('toggle-scratchpad');
        break;
      case 'whiteboard':
        this.emit('toggle-whiteboard');
        break;
    }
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
      case 'reveal-book':
        this.emit('reveal-book');
        break;
      case 'close-book':
        this.emit('close-book');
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
    const anyStudyToolActive =
      this.studyMode ||
      (this.catalogOpen && !this.zenMode) ||
      this.showScratchpad ||
      this.whiteboardOpen ||
      this.zenMode;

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

                      ${this.canEdit
                        ? html`
                            <span class="topbar-sep" aria-hidden="true"></span>
                            <div class="segmented-group mode-switch" role="group" aria-label="${t.viewer.cmdCatMode}">
                              <app-button
                                class="mode-btn ${this.mode === 'view' ? 'is-active' : ''}"
                                size="sm"
                                variant="icon"
                                aria-label="${t.viewer.viewMode}"
                                title="${t.viewer.viewMode}"
                                @click="${() => this.emit('set-mode', { mode: 'view' })}"
                              >
                                <span slot="start">${iconEye(14)}</span>
                              </app-button>
                              <app-button
                                class="mode-btn ${this.mode === 'split' ? 'is-active' : ''}"
                                size="sm"
                                variant="icon"
                                aria-label="${t.viewer.splitMode}"
                                title="${t.viewer.splitMode}"
                                @click="${() => this.emit('set-mode', { mode: 'split' })}"
                              >
                                <span slot="start">${iconColumns(14)}</span>
                              </app-button>
                              <app-button
                                class="mode-btn ${this.mode === 'edit' ? 'is-active' : ''}"
                                size="sm"
                                variant="icon"
                                aria-label="${t.viewer.editMode}"
                                title="${t.viewer.editMode}"
                                @click="${() => this.emit('set-mode', { mode: 'edit' })}"
                              >
                                <span slot="start">${iconEdit(14)}</span>
                              </app-button>
                            </div>
                            <app-button
                              class="mode-btn ${this.dirty || this.isDraft ? 'is-save-pending' : ''}"
                              size="sm"
                              variant="icon"
                              aria-label="${t.viewer.save}"
                              title="${t.viewer.save} (Ctrl+S)"
                              ?disabled="${!this.dirty && !this.isDraft}"
                              @click="${() => this.emit('save')}"
                            >
                              <span slot="start">${iconSave(15)}</span>
                            </app-button>
                          `
                        : ''}

                      <span class="topbar-sep" aria-hidden="true"></span>
                      <app-toolbar size="sm" appearance="bare" class="topbar-dropdowns">
                        <app-toolbar-button
                          class="topbar-menu-btn is-zoom"
                          aria-label="${t.viewer.textSize}"
                          title="${t.viewer.textSize}"
                          @select="${(e: CustomEvent<{ value: string }>) => this.handleZoomMenuSelect(e)}"
                        >
                          <span class="zoom-label">${this.readerScale}%</span>
                          <app-menu-item
                            value="zoom-out"
                            .icon="${iconZoomOut(14)}"
                            label="${t.viewer.zoomOut}"
                            shortcut="Ctrl+-"
                            ?disabled="${this.readerScale <= ZOOM_SCALES[0]}"
                          ></app-menu-item>
                          <app-menu-item
                            value="zoom-in"
                            .icon="${iconZoomIn(14)}"
                            label="${t.viewer.zoomIn}"
                            shortcut="Ctrl++"
                            ?disabled="${this.readerScale >= ZOOM_SCALES[ZOOM_SCALES.length - 1]}"
                          ></app-menu-item>
                          <app-menu-item
                            value="zoom-reset"
                            label="${t.viewer.cmdZoomReset}"
                            shortcut="Ctrl+0"
                            ?disabled="${this.readerScale === 100}"
                          ></app-menu-item>
                          <app-menu-divider></app-menu-divider>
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
                          class="topbar-menu-btn is-width ${this.readerWidth !== 'standard' ? 'is-active' : ''}"
                          aria-label="${t.viewer.viewWidth}"
                          title="${t.viewer.viewWidth}: ${this.readerWidth === 'narrow' ? t.settings.widthNarrow : this.readerWidth === 'wide' ? t.settings.widthWide : t.settings.widthStandard}"
                          @select="${(e: CustomEvent<{ value: string }>) => this.handleWidthMenuSelect(e)}"
                        >
                          <span slot="start">${iconColumnWidth(14)}</span>
                          <span class="width-label">${this.widthBadge()}</span>
                          <app-menu-header label="${t.settings.readingWidth}"></app-menu-header>
                          <app-menu-item
                            value="narrow"
                            checkable
                            .checked="${this.readerWidth === 'narrow'}"
                            label="${t.settings.widthNarrow}"
                          ></app-menu-item>
                          <app-menu-item
                            value="standard"
                            checkable
                            .checked="${this.readerWidth === 'standard'}"
                            label="${t.settings.widthStandard}"
                          ></app-menu-item>
                          <app-menu-item
                            value="wide"
                            checkable
                            .checked="${this.readerWidth === 'wide'}"
                            label="${t.settings.widthWide}"
                          ></app-menu-item>
                        </app-toolbar-button>

                        <app-toolbar-button
                          class="topbar-menu-btn ${anyStudyToolActive ? 'is-active' : ''}"
                          aria-label="${t.viewer.studyToolsMenu}"
                          title="${t.viewer.studyToolsMenu}"
                          @select="${(e: CustomEvent<{ value: string }>) => this.handleStudyMenuSelect(e)}"
                        >
                          <span slot="start">${iconGraduationCap(15)}</span>
                          <app-menu-header label="${t.viewer.mobileStudyGroup}"></app-menu-header>
                          ${this.canBrowseBook
                            ? html`
                                <app-menu-item
                                  value="catalog"
                                  .icon="${iconCatalog(14)}"
                                  label="${t.catalog.title}"
                                  shortcut="Ctrl+Shift+L"
                                  checkable
                                  .checked="${this.catalogOpen && !this.zenMode}"
                                ></app-menu-item>
                              `
                            : ''}
                          <app-menu-item
                            value="study"
                            .icon="${iconGraduationCap(14)}"
                            label="${this.studyMode ? t.viewer.studyModeActive : this.cleanLabel(t.viewer.studyMode)}"
                            checkable
                            .checked="${this.studyMode}"
                          ></app-menu-item>
                          ${this.canMarkChapter
                            ? html`
                                <app-menu-item
                                  value="completed"
                                  .icon="${iconCheckCircle(14, this.isCurrentCompleted)}"
                                  label="${this.isCurrentCompleted ? t.viewer.completed : t.viewer.markCompleted}"
                                  checkable
                                  .checked="${this.isCurrentCompleted}"
                                ></app-menu-item>
                              `
                            : ''}
                          ${this.canBookmark
                            ? html`
                                <app-menu-item
                                  value="bookmark"
                                  .icon="${iconBookmark(14, this.isBookmarked)}"
                                  label="${this.cleanLabel(this.isBookmarked ? t.viewer.bookmarkRemove : t.viewer.bookmarkAdd)}"
                                  shortcut="Ctrl+D"
                                  checkable
                                  .checked="${this.isBookmarked}"
                                ></app-menu-item>
                              `
                            : ''}
                          ${this.hasDoc
                            ? html`
                                <app-menu-item
                                  value="scratchpad"
                                  .icon="${iconNotebookPen(14)}"
                                  label="${t.scratchpad.title}"
                                  checkable
                                  .checked="${this.showScratchpad}"
                                ></app-menu-item>
                              `
                            : ''}
                          <app-menu-item
                            value="whiteboard"
                            .icon="${iconPresentation(14)}"
                            label="${this.cleanLabel(t.viewer.toggleWhiteboard)}"
                            shortcut="Alt+B"
                            checkable
                            .checked="${this.whiteboardOpen}"
                          ></app-menu-item>
                        </app-toolbar-button>
                      </app-toolbar>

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
                          <app-menu-header label="${t.viewer.cmdCatFile}"></app-menu-header>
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
                            value="open-book"
                            .icon="${iconFolder(14)}"
                            label="${t.library.open}"
                            shortcut="Ctrl+Shift+G"
                          ></app-menu-item>
                          ${isTauri() && this.rootPath
                            ? html`
                                <app-menu-item
                                  value="reveal-book"
                                  .icon="${iconFolderOpen(14)}"
                                  label="${t.viewer.revealBookFolder}"
                                ></app-menu-item>
                              `
                            : ''}
                          <app-menu-item
                            value="close-book"
                            .icon="${iconLogOut(14)}"
                            label="${this.cleanLabel(t.viewer.closeBook)}"
                            shortcut="Ctrl+W"
                          ></app-menu-item>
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
                          <app-menu-item
                            value="print"
                            .icon="${iconPrinter(14)}"
                            label="${this.cleanLabel(t.viewer.printDoc)}"
                            shortcut="Ctrl+P"
                            ?disabled="${!this.hasDoc || this.mode === 'edit'}"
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
