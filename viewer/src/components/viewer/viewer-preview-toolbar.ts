import { LitElement, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { getTranslation, type TranslationType } from '../../i18n';
import type { ReaderWidth, SupportedLang } from '../../types';
import { formatFileSize } from '../../domain/file-types';
import {
  iconArrowLeftRight,
  iconBookmark,
  iconCatalog,
  iconCheckCircle,
  iconChevronLeft,
  iconChevronRight,
  iconColumnWidth,
  iconCopy,
  iconEye,
  iconGraduationCap,
  iconMaximize,
  iconImage,
  iconLink,
  iconPresentation,
  iconSave,
  iconZoomIn,
  iconZoomOut,
} from '../common/icons';
import '../common/app-toolbar/app-toolbar';
import '../common/app-toolbar-button/app-toolbar-button';
import '../common/app-toolbar-separator/app-toolbar-separator';
import '../common/app-menu-divider/app-menu-divider';
import '../common/app-menu-header/app-menu-header';
import '../common/app-menu-item/app-menu-item';
import { ZOOM_SCALES } from './viewer-topbar';
import './viewer-mode-switch/viewer-mode-switch';
import type { WorkspaceMode } from './viewer-mode-switch/viewer-mode-switch';
import baseStyles from '../../styles/reset.css';
import styles from './viewer-preview-toolbar.css';

// the preview panel toolbar: reader controls (text size, text width) plus the
// study actions (self-check mode, chapter completion, bookmark).
// Same compact row geometry as the editor toolbar; emits the intents the topbar
// used to emit, so the shell handlers stay unchanged. The host is display:
// contents so the row stays a direct flex item of .preview-shell.
@customElement('viewer-preview-toolbar')
export class ViewerPreviewToolbar extends LitElement {
  @property() lang: SupportedLang = 'en';
  // which file kind the preview window serves: text keeps the reader controls,
  // image the zoom controls, binary the converter mode and hex paging controls
  @property() fileKind: 'text' | 'image' | 'binary' = 'text';
  // image zoom state (lifted to the shell so the statusbar can show the readout)
  @property({ type: Number }) imageZoom = 1;
  @property({ type: Boolean }) imageFit = true;
  // binary converter state; the mode segment only renders when a real
  // (non-hex-fallback) converter matches the file — for hex-only files the
  // mode buttons would be dead switches
  @property() viewMode: 'converted' | 'raw' | 'hex' = 'converted';
  @property({ type: Boolean }) canPreview = false;
  @property({ type: Boolean }) showPaging = false;
  @property({ type: Number }) pageOffset = 0;
  @property({ type: Number }) pageSize = 0;
  @property({ type: Number }) totalSize = 0;
  @property({ type: Number }) readerScale = 100;
  @property() readerWidth: ReaderWidth = 'standard';
  @property({ type: Boolean }) studyMode = false;
  @property({ type: Boolean }) canMarkChapter = false;
  @property({ type: Boolean }) isCurrentCompleted = false;
  @property({ type: Boolean }) canBookmark = false;
  @property({ type: Boolean }) isBookmarked = false;
  @property({ type: Boolean }) canBrowseBook = false;
  @property({ type: Boolean }) catalogActive = false;
  // study mode is a book feature: a library file gets no study button
  @property({ type: Boolean }) isLibraryDoc = false;
  // view/split/edit switcher and save action rendered at the trailing edge of the text preview toolbar
  @property({ type: Boolean }) modeSwitch = false;
  @property() mode: WorkspaceMode = 'view';
  @property({ type: Boolean }) splitScrollSync = true;
  @property({ type: Boolean }) splitSwapped = false;
  @property({ type: Boolean }) showSave = false;
  @property({ type: Boolean }) dirty = false;
  @property({ type: Boolean }) isDraft = false;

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

  // the toggle buttons flip pressed on their own; the shell only re-renders (and
  // the binding restores the flag) when the value actually changes, so a click
  // on the already-active control would leave a stale pressed state — re-assert
  // the radio semantics from the current prop instead
  private reassertPressed(e: Event, when: boolean) {
    const btn = e.target as EventTarget & { pressed?: boolean };
    requestAnimationFrame(() => {
      if (when && btn.pressed !== true) btn.pressed = true;
    });
  }

  render() {
    const t = getTranslation(this.lang);
    if (this.fileKind === 'image') return this.renderImageControls(t);
    if (this.fileKind === 'binary') return this.renderBinaryControls(t);
    return this.renderTextControls(t);
  }

  // image controls: zoom out / actual-size readout / zoom in / fit toggle,
  // mirroring the controls the image preview used to carry in its own bar
  private renderImageControls(t: TranslationType) {
    const imgT = t.imagePreview;
    const pct = `${Math.round(this.imageZoom * 100)}%`;
    return html`
      <app-toolbar class="preview-toolbar" size="sm">
        <app-toolbar-button
          aria-label="${imgT.zoomOut}"
          title="${imgT.zoomOut}"
          @click="${() => this.emit('image-zoom', { action: 'out' })}"
        >
          <span slot="start">${iconZoomOut(14)}</span>
        </app-toolbar-button>
        <app-toolbar-button
          title="${imgT.actualSize}"
          @click="${() => this.emit('image-zoom', { action: 'actual' })}"
        >
          <span class="pt-value">${this.imageFit ? '100%' : pct}</span>
        </app-toolbar-button>
        <app-toolbar-button
          aria-label="${imgT.zoomIn}"
          title="${imgT.zoomIn}"
          @click="${() => this.emit('image-zoom', { action: 'in' })}"
        >
          <span slot="start">${iconZoomIn(14)}</span>
        </app-toolbar-button>
        <app-toolbar-button
          type="toggle"
          .pressed="${this.imageFit}"
          aria-label="${imgT.fit}"
          title="${imgT.fit}"
          @change="${(e: Event) => {
            this.emit('image-zoom', { action: 'fit' });
            this.reassertPressed(e, this.imageFit);
          }}"
        >
          <span slot="start">${iconMaximize(14)}</span>
        </app-toolbar-button>
      </app-toolbar>
    `;
  }

  // binary controls: the converter mode segment (preview / hex [/ raw]) plus the
  // hex paging row, lifted from the converter bar into the shared toolbar row
  private renderBinaryControls(t: TranslationType) {
    const c = t.converters;
    const hasPrev = this.pageOffset > 0;
    const hasNext = this.pageSize > 0 && this.pageOffset + this.pageSize < this.totalSize;
    const pageIdx = Math.floor(this.pageOffset / Math.max(1, this.pageSize)) + 1;
    const totalPages = Math.max(1, Math.ceil(this.totalSize / Math.max(1, this.pageSize)));
    return html`
      <app-toolbar class="preview-toolbar" size="sm">
        ${this.canPreview
          ? html`
              <app-toolbar-button
                type="toggle"
                .pressed="${this.viewMode === 'converted'}"
                aria-label="${c.modePreview}"
                title="${c.modePreviewTip}"
                @change="${(e: Event) => {
                  this.emit('conv-mode', { mode: 'converted' });
                  this.reassertPressed(e, this.viewMode === 'converted');
                }}"
              >
                <span slot="start">${iconEye(14)}</span>
                <span>${c.modePreview}</span>
              </app-toolbar-button>
              <app-toolbar-button
                type="toggle"
                .pressed="${this.viewMode === 'hex'}"
                aria-label="Hex"
                title="${c.modeHexTip}"
                @change="${(e: Event) => {
                  this.emit('conv-mode', { mode: 'hex' });
                  this.reassertPressed(e, this.viewMode === 'hex');
                }}"
              >
                <span>Hex</span>
              </app-toolbar-button>
              ${this.showPaging
                ? html`<app-toolbar-separator></app-toolbar-separator>`
                : nothing}
            `
          : nothing}

        ${this.showPaging
          ? html`
              <app-toolbar-button
                ?disabled="${!hasPrev}"
                aria-label="${c.prevPage}"
                title="${c.prevPage}"
                @click="${() =>
                  this.emit('conv-page', { offset: Math.max(0, this.pageOffset - this.pageSize) })}"
              >
                <span slot="start">${iconChevronLeft(14)}</span>
              </app-toolbar-button>
              <span class="pt-page-label">${pageIdx} / ${totalPages} · ${formatFileSize(this.totalSize)}</span>
              <app-toolbar-button
                ?disabled="${!hasNext}"
                aria-label="${c.nextPage}"
                title="${c.nextPage}"
                @click="${() => this.emit('conv-page', { offset: this.pageOffset + this.pageSize })}"
              >
                <span slot="start">${iconChevronRight(14)}</span>
              </app-toolbar-button>
            `
          : nothing}

        ${this.canPreview || this.showPaging
          ? html`<app-toolbar-separator></app-toolbar-separator>`
          : nothing}
        ${this.renderReaderControls(t)}

        <app-toolbar-separator></app-toolbar-separator>

        <app-toolbar-button
          class="tb-mobile-hide"
          aria-label="${t.viewer.copyMarkdown}"
          title="${t.viewer.copyMarkdown}"
          @click="${() => this.emit('copy-markdown')}"
        >
          <span slot="start">${iconCopy(14)}</span>
        </app-toolbar-button>
      </app-toolbar>
    `;
  }

  // reader controls shared by the text and binary previews: the text-size zoom
  // menu and the reading-width menu — the binary pane renders app-markdown too,
  // so the same zoom/width bindings drive it
  private renderReaderControls(t: TranslationType) {
    return html`
      <app-toolbar-button
        aria-label="${t.viewer.textSize}"
        title="${t.viewer.textSize}"
        @select="${(e: CustomEvent<{ value: string }>) => this.handleZoomMenuSelect(e)}"
      >
        <span class="pt-value">${this.readerScale}%</span>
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
        aria-label="${t.viewer.viewWidth}"
        title="${t.viewer.viewWidth}: ${this.readerWidth === 'narrow' ? t.settings.widthNarrow : this.readerWidth === 'wide' ? t.settings.widthWide : t.settings.widthStandard}"
        @select="${(e: CustomEvent<{ value: string }>) => this.handleWidthMenuSelect(e)}"
      >
        <span slot="start">${iconColumnWidth(14)}</span>
        <span class="pt-value">${this.widthBadge()}</span>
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
    `;
  }

  private renderTextControls(t: TranslationType) {
    return html`
      <app-toolbar class="preview-toolbar" size="sm">
        ${this.renderReaderControls(t)}

        <app-toolbar-separator></app-toolbar-separator>

        ${this.canBrowseBook
          ? html`
              <app-toolbar-button
                type="toggle"
                .pressed="${this.catalogActive}"
                aria-label="${t.catalog.title}"
                title="${t.catalog.title} (Ctrl+Shift+L)"
                @change="${() => this.emit('toggle-catalog')}"
              >
                <span slot="start">${iconCatalog(14)}</span>
              </app-toolbar-button>
            `
          : ''}

        ${this.isLibraryDoc
          ? ''
          : html`
              <app-toolbar-button
                type="toggle"
                .pressed="${this.studyMode}"
                aria-label="${this.studyMode ? t.viewer.studyModeActive : this.cleanLabel(t.viewer.studyMode)}"
                title="${this.studyMode ? t.viewer.studyModeActive : this.cleanLabel(t.viewer.studyMode)}"
                @change="${() => this.emit('toggle-study')}"
              >
                <span slot="start">${iconGraduationCap(14)}</span>
              </app-toolbar-button>
            `}

        ${this.canMarkChapter
          ? html`
              <app-toolbar-button
                type="toggle"
                .pressed="${this.isCurrentCompleted}"
                aria-label="${this.isCurrentCompleted ? t.viewer.completed : t.viewer.markCompleted}"
                title="${this.isCurrentCompleted ? t.viewer.completed : t.viewer.markCompleted}"
                @change="${() => this.emit('mark-completed')}"
              >
                <span slot="start">${iconCheckCircle(14, this.isCurrentCompleted)}</span>
              </app-toolbar-button>
            `
          : ''}

        ${this.canBookmark
          ? html`
              <app-toolbar-button
                type="toggle"
                .pressed="${this.isBookmarked}"
                aria-label="${this.cleanLabel(this.isBookmarked ? t.viewer.bookmarkRemove : t.viewer.bookmarkAdd)}"
                title="${this.cleanLabel(this.isBookmarked ? t.viewer.bookmarkRemove : t.viewer.bookmarkAdd)} (Ctrl+D)"
                @change="${() => this.emit('toggle-bookmark')}"
              >
                <span slot="start">${iconBookmark(14, this.isBookmarked)}</span>
              </app-toolbar-button>
            `
          : ''}

        ${!this.isLibraryDoc || this.canMarkChapter || this.canBookmark || this.canBrowseBook
          ? html`<app-toolbar-separator></app-toolbar-separator>`
          : ''}

        ${this.mode === 'split'
          ? html`
              <app-toolbar-button
                type="toggle"
                .pressed="${this.splitScrollSync}"
                aria-label="${this.splitScrollSync ? t.viewer.editorToolbar.scrollSyncOn : t.viewer.editorToolbar.scrollSyncOff}"
                title="${this.splitScrollSync ? t.viewer.editorToolbar.scrollSyncOn : t.viewer.editorToolbar.scrollSyncOff}"
                @change="${() => this.emit('toggle-scroll-sync')}"
              >
                <span slot="start">${iconLink(14)}</span>
              </app-toolbar-button>
              <app-toolbar-button
                type="toggle"
                .pressed="${this.splitSwapped}"
                aria-label="${this.splitSwapped ? t.viewer.editorToolbar.splitSwapPreviewLeft : t.viewer.editorToolbar.splitSwapEditorLeft}"
                title="${this.splitSwapped ? t.viewer.editorToolbar.splitSwapPreviewLeft : t.viewer.editorToolbar.splitSwapEditorLeft}"
                @change="${() => this.emit('toggle-split-swap')}"
              >
                <span slot="start">${iconArrowLeftRight(14)}</span>
              </app-toolbar-button>
            `
          : nothing}

        <app-toolbar-button
          class="tb-mobile-hide"
          aria-label="${this.lang === 'en' ? 'Presentation (Slides)' : 'Презентация (слайды)'}"
          title="${this.lang === 'en' ? 'Presentation (Slides)' : 'Презентация (слайды)'}"
          @click="${() => this.emit('start-slides')}"
        >
          <span slot="start">${iconPresentation(14)}</span>
        </app-toolbar-button>

        <app-toolbar-button
          class="tb-mobile-hide"
          aria-label="${t.viewer.copyMarkdown}"
          title="${t.viewer.copyMarkdown}"
          @click="${() => this.emit('copy-markdown')}"
        >
          <span slot="start">${iconCopy(14)}</span>
        </app-toolbar-button>

        ${this.showSave
          ? html`
              <app-toolbar-button
                class="save-btn tb-trailing-start ${this.dirty || this.isDraft ? 'is-save-pending' : ''}"
                aria-label="${t.viewer.save}"
                title="${t.viewer.save} (Ctrl+S)"
                ?disabled="${!this.dirty && !this.isDraft}"
                @click="${() => this.emit('save')}"
              >
                <span slot="start">${iconSave(14)}</span>
              </app-toolbar-button>
            `
          : nothing}

        ${this.modeSwitch
          ? html`<viewer-mode-switch class="${this.showSave ? '' : 'tb-trailing-start'}" .lang="${this.lang}" .mode="${this.mode}"></viewer-mode-switch>`
          : nothing}
      </app-toolbar>
    `;
  }
}