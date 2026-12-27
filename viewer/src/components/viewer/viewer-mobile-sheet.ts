import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { getTranslation } from '../../i18n';
import type { ReaderWidth, SupportedLang } from '../../types';
import { isTauri } from '../../domain/api';
import {
  iconArrowLeft,
  iconArrowRight,
  iconBookOpen,
  iconBookmark,
  iconCatalog,
  iconCheckCircle,
  iconColumnWidth,
  iconColumns,
  iconCommand,
  iconCornerUpLeft,
  iconDownload,
  iconEdit,
  iconEye,
  iconFilePlus,
  iconFileText,
  iconFolder,
  iconFolderOpen,
  iconGraduationCap,
  iconLibrary,
  iconLayers,
  iconMaximize,
  iconMinimize,
  iconNotebookPen,
  iconPanelLeft,
  iconPanelRight,
  iconPlus,
  iconPresentation,
  iconPrinter,
  iconSave,
  iconSearch,
  iconSettings,
  iconSparkles,
  iconX,
  iconZoomIn,
  iconZoomOut,
} from '../common/icons';
import { ZOOM_SCALES } from './viewer-topbar';
import baseStyles from '../../styles/reset.css';
import styles from './viewer-mobile-sheet.css';

// the mobile bottom action sheet of the viewer shell: the navigation, view
// (zoom/mode/zen), study and app button groups. A dumb renderer over the shell
// state (props) that reports the reader intents back as events; the shell keeps
// the state and the orchestration (including the close-then-act ordering). The
// host is display: contents — the <aside> is position: fixed either way.
@customElement('viewer-mobile-sheet')
export class ViewerMobileSheet extends LitElement {
  @property() lang: SupportedLang = 'en';
  @property() screen: 'start' | 'book' = 'start';
  @property({ type: Boolean }) hasDoc = false;
  @property() docLabel = '';
  @property({ type: Boolean }) canMarkChapter = false;
  @property({ type: Boolean }) canBookmark = false;
  @property({ type: Boolean }) isBookmarked = false;
  @property({ type: Boolean }) isCurrentCompleted = false;
  @property({ type: Boolean }) hasPrev = false;
  @property({ type: Boolean }) hasNext = false;
  @property({ type: Boolean }) navCanBack = false;
  @property({ type: Boolean }) navCanForward = false;
  @property() navBackLabel = '';
  @property() navForwardLabel = '';
  @property({ type: Boolean }) sidebarOpen = false;
  @property({ type: Boolean }) outlineOpen = false;
  @property({ type: Boolean }) catalogOpen = false;
  @property({ type: Boolean }) scratchpadOpen = false;
  @property({ type: Boolean }) whiteboardOpen = false;
  @property({ type: Boolean }) aiOpen = false;
  @property({ type: Boolean }) studyMode = false;
  @property({ type: Boolean }) zenMode = false;
  @property() mode: 'view' | 'split' | 'edit' = 'view';
  @property({ type: Number }) readerScale = 100;
  @property() readerWidth: ReaderWidth = 'standard';
  @property({ type: Boolean }) dirty = false;
  @property({ type: Boolean }) externalDoc = false;
  @property({ type: Boolean }) isDraft = false;
  @property({ type: Boolean }) canBrowseBook = false;
  // study mode and the scratchpad are book features: a library file gets
  // neither button
  @property({ type: Boolean }) isLibraryDoc = false;
  @property({ type: Boolean }) hasActiveBook = false;
  @property({ type: Boolean }) webLibrary = false;
  @property({ type: Boolean }) canEdit = false;
  // the view/split/edit group: hidden for documents with a single view
  @property({ type: Boolean }) modeSwitch = false;
  @property() rootPath = '';

  static styles = [baseStyles, styles];

  private emit(name: string, detail?: unknown) {
    this.dispatchEvent(new CustomEvent(name, { detail, bubbles: true, composed: true }));
  }

  // trailing keyboard shortcuts in labels, e.g. «Поиск (Ctrl+F)» → «Поиск»
  private cleanLabel(label: string): string {
    return label.replace(/\s*\([^)]*\)$/, '');
  }

  render() {
    const t = getTranslation(this.lang);

    return html`
      <aside class="mobile-sheet" role="dialog" aria-modal="true" aria-label="${t.viewer.mobileToolsTitle}">
        <div class="mobile-sheet-handle" aria-hidden="true"></div>
        <div class="mobile-sheet-header">
          <div class="mobile-sheet-title-wrap">
            <span class="mobile-sheet-title">${t.viewer.mobileToolsTitle}</span>
            ${this.screen === 'book' && this.hasDoc
              ? html`<span class="mobile-sheet-sub">${this.docLabel}</span>`
              : ''}
          </div>
          <button
            type="button"
            class="outline-close-btn"
            aria-label="${t.common.close}"
            title="${t.common.close}"
            @click="${() => this.emit('close')}"
          >
            ${iconX(16)}
          </button>
        </div>
        <div class="mobile-sheet-body">
          ${this.screen === 'book'
            ? html`
                <div class="mobile-sheet-section">
                  <div class="mobile-sheet-section-title">${t.viewer.mobileNavGroup}</div>
                  <div class="mobile-sheet-grid">
                    <button
                      type="button"
                      class="mobile-sheet-btn"
                      ?disabled="${!this.navCanBack}"
                      @click="${() => this.emit('go-back')}"
                    >
                      ${iconArrowLeft(16)}
                      <span>${this.navBackLabel || this.cleanLabel(t.viewer.navBack)}</span>
                    </button>
                    <button
                      type="button"
                      class="mobile-sheet-btn"
                      ?disabled="${!this.navCanForward}"
                      @click="${() => this.emit('go-forward')}"
                    >
                      ${iconArrowRight(16)}
                      <span>${this.navForwardLabel || this.cleanLabel(t.viewer.navForward)}</span>
                    </button>
                    <button
                      type="button"
                      class="mobile-sheet-btn ${this.sidebarOpen && !this.zenMode ? 'is-active' : ''}"
                      @click="${() => this.emit('toggle-sidebar')}"
                    >
                      ${iconPanelLeft(16)}
                      <span>${this.externalDoc ? t.viewer.openFiles : t.viewer.tocTitle}</span>
                    </button>
                    ${this.hasDoc
                      ? html`
                          <button
                            type="button"
                            class="mobile-sheet-btn ${this.outlineOpen && !this.zenMode ? 'is-active' : ''}"
                            @click="${() => this.emit('toggle-outline')}"
                          >
                            ${iconPanelRight(16)}
                            <span>${t.viewer.outlineTitle}</span>
                          </button>
                        `
                      : ''}
                    ${this.canBrowseBook
                      ? html`
                          <button
                            type="button"
                            class="mobile-sheet-btn"
                            @click="${() => this.emit('open-contents')}"
                          >
                            ${iconBookOpen(16)}
                            <span>${t.viewer.openContents}</span>
                          </button>
                          <button
                            type="button"
                            class="mobile-sheet-btn"
                            @click="${() => this.emit('open-book-search')}"
                          >
                            ${iconSearch(16)}
                            <span>${this.cleanLabel(t.viewer.bookSearch)}</span>
                          </button>
                          <button
                            type="button"
                            class="mobile-sheet-btn ${this.catalogOpen && !this.zenMode ? 'is-active' : ''}"
                            @click="${() => this.emit('open-catalog')}"
                          >
                            ${iconCatalog(16)}
                            <span>${t.catalog.title}</span>
                          </button>
                        `
                      : this.externalDoc && this.hasActiveBook
                        ? html`
                            <button
                              type="button"
                              class="mobile-sheet-btn"
                              @click="${() => this.emit('return-to-book')}"
                            >
                              ${iconBookOpen(16)}
                              <span>${t.viewer.returnToBook}</span>
                            </button>
                          `
                        : ''}
                    ${this.hasPrev
                      ? html`
                          <button
                            type="button"
                            class="mobile-sheet-btn"
                            @click="${() => this.emit('prev-chapter')}"
                          >
                            ${iconCornerUpLeft(16)}
                            <span>${t.viewer.prevChapter}</span>
                          </button>
                        `
                      : ''}
                    ${this.hasNext
                      ? html`
                          <button
                            type="button"
                            class="mobile-sheet-btn"
                            @click="${() => this.emit('next-chapter')}"
                          >
                            ${iconArrowRight(16)}
                            <span>${t.viewer.nextChapter}</span>
                          </button>
                        `
                      : ''}
                  </div>
                </div>

                <div class="mobile-sheet-section">
                  <div class="mobile-sheet-section-title">${t.viewer.mobileViewGroup}</div>
                  <div class="mobile-sheet-row">
                    <span class="mobile-sheet-row-label">${t.viewer.textSize}</span>
                    <div class="mobile-zoom-group">
                      <button
                        type="button"
                        class="mobile-step-btn"
                        aria-label="${t.viewer.zoomOut}"
                        ?disabled="${this.readerScale <= ZOOM_SCALES[0]}"
                        @click="${() => this.emit('zoom-step', { delta: -1 })}"
                      >
                        ${iconZoomOut(16)}
                      </button>
                      <button
                        type="button"
                        class="mobile-zoom-val"
                        title="${t.viewer.cmdZoomReset}"
                        @click="${() => this.emit('zoom-reset')}"
                      >
                        ${this.readerScale}%
                      </button>
                      <button
                        type="button"
                        class="mobile-step-btn"
                        aria-label="${t.viewer.zoomIn}"
                        ?disabled="${this.readerScale >= ZOOM_SCALES[ZOOM_SCALES.length - 1]}"
                        @click="${() => this.emit('zoom-step', { delta: 1 })}"
                      >
                        ${iconZoomIn(16)}
                      </button>
                    </div>
                  </div>
                  <div class="mobile-sheet-col">
                    <div class="mobile-sheet-col-head">
                      ${iconColumnWidth(14)}
                      <span class="mobile-sheet-row-label">${t.viewer.viewWidth}</span>
                    </div>
                    <div class="mobile-mode-group" role="group" aria-label="${t.viewer.viewWidth}">
                      <button
                        type="button"
                        class="mobile-mode-btn ${this.readerWidth === 'narrow' ? 'is-active' : ''}"
                        @click="${() => this.emit('set-reader-width', { width: 'narrow' })}"
                      >
                        <span>${this.cleanLabel(t.settings.widthNarrow)}</span>
                      </button>
                      <button
                        type="button"
                        class="mobile-mode-btn ${this.readerWidth === 'standard' ? 'is-active' : ''}"
                        @click="${() => this.emit('set-reader-width', { width: 'standard' })}"
                      >
                        <span>${this.cleanLabel(t.settings.widthStandard)}</span>
                      </button>
                      <button
                        type="button"
                        class="mobile-mode-btn ${this.readerWidth === 'wide' ? 'is-active' : ''}"
                        @click="${() => this.emit('set-reader-width', { width: 'wide' })}"
                      >
                        <span>100%</span>
                      </button>
                    </div>
                  </div>
                  ${!this.modeSwitch
                    ? ''
                    : html`
                        <div class="mobile-mode-group" role="group" aria-label="${t.viewer.viewMode}">
                          <button
                            type="button"
                            class="mobile-mode-btn ${this.mode === 'view' ? 'is-active' : ''}"
                            @click="${() => this.emit('set-mode', { mode: 'view' })}"
                          >
                            ${iconEye(15)}
                            <span>${t.viewer.viewMode}</span>
                          </button>
                          <button
                            type="button"
                            class="mobile-mode-btn ${this.mode === 'split' ? 'is-active' : ''}"
                            @click="${() => this.emit('set-mode', { mode: 'split' })}"
                          >
                            ${iconColumns(15)}
                            <span>${this.cleanLabel(t.viewer.cmdModeSplit)}</span>
                          </button>
                          <button
                            type="button"
                            class="mobile-mode-btn ${this.mode === 'edit' ? 'is-active' : ''}"
                            @click="${() => this.emit('set-mode', { mode: 'edit' })}"
                          >
                            ${iconEdit(15)}
                            <span>${t.viewer.editMode}</span>
                          </button>
                        </div>
                      `}
                  <div class="mobile-sheet-grid">
                    <button
                      type="button"
                      class="mobile-sheet-btn ${this.zenMode ? 'is-active' : ''}"
                      @click="${() => this.emit('toggle-zen')}"
                    >
                      ${this.zenMode ? iconMinimize(16) : iconMaximize(16)}
                      <span>${this.zenMode ? this.cleanLabel(t.viewer.exitZenMode) : this.cleanLabel(t.viewer.zenMode)}</span>
                    </button>
                  </div>
                </div>

                <div class="mobile-sheet-section">
                  <div class="mobile-sheet-section-title">${t.viewer.mobileStudyGroup}</div>
                  <div class="mobile-sheet-grid">
                    ${this.isLibraryDoc
                      ? ''
                      : html`
                          <button
                            type="button"
                            class="mobile-sheet-btn ${this.studyMode ? 'is-active' : ''}"
                            @click="${() => this.emit('toggle-study')}"
                          >
                            ${iconGraduationCap(16)}
                            <span>${this.studyMode ? t.viewer.studyModeActive : this.cleanLabel(t.viewer.studyMode)}</span>
                          </button>
                        `}
                    ${this.canMarkChapter
                      ? html`
                          <button
                            type="button"
                            class="mobile-sheet-btn ${this.isCurrentCompleted ? 'is-completed' : ''}"
                            @click="${() => this.emit('mark-completed')}"
                          >
                            ${iconCheckCircle(16, this.isCurrentCompleted)}
                            <span>${this.isCurrentCompleted ? t.viewer.completed : t.viewer.markCompleted}</span>
                          </button>
                        `
                      : ''}
                    ${this.canBookmark
                      ? html`
                          <button
                            type="button"
                            class="mobile-sheet-btn ${this.isBookmarked ? 'is-active' : ''}"
                            @click="${() => this.emit('toggle-bookmark')}"
                          >
                            ${iconBookmark(16, this.isBookmarked)}
                            <span>${this.cleanLabel(this.isBookmarked ? t.viewer.bookmarkRemove : t.viewer.bookmarkAdd)}</span>
                          </button>
                        `
                      : ''}
                    ${this.isLibraryDoc
                      ? ''
                      : html`
                          <button
                            type="button"
                            class="mobile-sheet-btn ${this.scratchpadOpen ? 'is-active' : ''}"
                            @click="${() => this.emit('toggle-scratchpad')}"
                          >
                            ${iconNotebookPen(16)}
                            <span>${t.scratchpad.title}</span>
                          </button>
                        `}
                    <button
                      type="button"
                      class="mobile-sheet-btn"
                      @click="${() => this.emit('export-notes')}"
                    >
                      ${iconDownload(16)}
                      <span>${t.viewer.exportNotes}</span>
                    </button>
                    ${!this.canEdit
                      ? ''
                      : html`
                          <button
                            type="button"
                            class="mobile-sheet-btn"
                            ?disabled="${!this.dirty && !this.isDraft}"
                            @click="${() => this.emit('save')}"
                          >
                            ${iconSave(16)}
                            <span>${t.viewer.save}</span>
                          </button>
                          <button
                            type="button"
                            class="mobile-sheet-btn"
                            ?disabled="${!this.hasDoc}"
                            @click="${() => this.emit('save-as')}"
                          >
                            ${iconSave(16)}
                            <span>${t.viewer.saveAs}</span>
                          </button>
                        `}
                    <button
                      type="button"
                      class="mobile-sheet-btn"
                      @click="${() => this.emit('new-file')}"
                    >
                      ${iconFilePlus(16)}
                      <span>${t.viewer.newFile}</span>
                    </button>
                    <button
                      type="button"
                      class="mobile-sheet-btn"
                      ?disabled="${!this.hasDoc || this.mode === 'edit'}"
                      @click="${() => this.emit('print')}"
                    >
                      ${iconPrinter(16)}
                      <span>${this.cleanLabel(t.viewer.printDoc)}</span>
                    </button>
                  </div>
                </div>
              `
            : ''}

          <div class="mobile-sheet-section">
            <div class="mobile-sheet-section-title">${t.viewer.mobileAppGroup}</div>
            <div class="mobile-sheet-grid">
              <button
                type="button"
                class="mobile-sheet-btn"
                @click="${() => this.emit('open-book')}"
              >
                ${iconFolder(16)}
                <span>${t.library.open}</span>
              </button>
              ${this.screen === 'book'
                ? html`
                    <button
                      type="button"
                      class="mobile-sheet-btn"
                      @click="${() => this.emit('close-book')}"
                    >
                      ${iconLibrary(16)}
                      <span>${this.cleanLabel(t.viewer.closeBook)}</span>
                    </button>
                  `
                : ''}
              ${!this.webLibrary && this.screen === 'start'
                ? html`
                    <button
                      type="button"
                      class="mobile-sheet-btn"
                      @click="${() => this.emit('create-book')}"
                    >
                      ${iconPlus(16)}
                      <span>${t.authoring.createBook}</span>
                    </button>
                  `
                : ''}
              ${!this.webLibrary && this.screen === 'book' && this.rootPath && !this.externalDoc
                ? html`
                    <button
                      type="button"
                      class="mobile-sheet-btn"
                      @click="${() => this.emit('open-builder')}"
                    >
                      ${iconLayers(16)}
                      <span>${t.authoring.builderShortTitle}</span>
                    </button>
                  `
                : ''}
              ${this.screen === 'start'
                ? html`
                    <button
                      type="button"
                      class="mobile-sheet-btn"
                      @click="${() => this.emit('new-file')}"
                    >
                      ${iconFilePlus(16)}
                      <span>${t.viewer.newFile}</span>
                    </button>
                  `
                : ''}
              <button
                type="button"
                class="mobile-sheet-btn"
                @click="${() => this.emit('open-file')}"
              >
                ${iconFileText(16)}
                <span>${t.viewer.openFile}</span>
              </button>
              ${isTauri() && this.rootPath
                ? html`
                    <button
                      type="button"
                      class="mobile-sheet-btn"
                      @click="${() => this.emit('reveal-book')}"
                    >
                      ${iconFolderOpen(16)}
                      <span>${t.viewer.revealBookFolder}</span>
                    </button>
                  `
                : ''}
              <button
                type="button"
                class="mobile-sheet-btn ${this.aiOpen ? 'is-active' : ''}"
                @click="${() => this.emit('toggle-ai')}"
              >
                ${iconSparkles(16)}
                <span>${t.ai.title}</span>
              </button>
              <button
                type="button"
                class="mobile-sheet-btn ${this.whiteboardOpen ? 'is-active' : ''}"
                @click="${() => this.emit('toggle-whiteboard')}"
              >
                ${iconPresentation(16)}
                <span>${t.whiteboard.title}</span>
              </button>
              <button
                type="button"
                class="mobile-sheet-btn"
                @click="${() => this.emit('open-palette')}"
              >
                ${iconCommand(16)}
                <span>${this.cleanLabel(t.viewer.commandPalette)}</span>
              </button>
              <button
                type="button"
                class="mobile-sheet-btn"
                @click="${() => this.emit('open-settings')}"
              >
                ${iconSettings(16)}
                <span>${t.viewer.settings}</span>
              </button>
            </div>
          </div>
        </div>
      </aside>
    `;
  }
}
