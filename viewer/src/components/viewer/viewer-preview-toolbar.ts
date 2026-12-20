import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { getTranslation } from '../../i18n';
import type { ReaderWidth, SupportedLang } from '../../types';
import {
  iconBookmark,
  iconCatalog,
  iconCheckCircle,
  iconColumnWidth,
  iconGraduationCap,
  iconNotebookPen,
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
import baseStyles from '../../styles/base.css';
import styles from './viewer-preview-toolbar.css';

// the preview panel toolbar: reader controls (text size, text width) plus the
// study actions (self-check mode, chapter completion, bookmark, scratchpad).
// Same compact row geometry as the editor toolbar; emits the intents the topbar
// used to emit, so the shell handlers stay unchanged. The host is display:
// contents so the row stays a direct flex item of .preview-shell.
@customElement('viewer-preview-toolbar')
export class ViewerPreviewToolbar extends LitElement {
  @property() lang: SupportedLang = 'en';
  @property({ type: Number }) readerScale = 100;
  @property() readerWidth: ReaderWidth = 'standard';
  @property({ type: Boolean }) studyMode = false;
  @property({ type: Boolean }) showScratchpad = false;
  @property({ type: Boolean }) canMarkChapter = false;
  @property({ type: Boolean }) isCurrentCompleted = false;
  @property({ type: Boolean }) canBookmark = false;
  @property({ type: Boolean }) isBookmarked = false;
  @property({ type: Boolean }) canBrowseBook = false;
  @property({ type: Boolean }) catalogActive = false;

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

  render() {
    const t = getTranslation(this.lang);
    return html`
      <app-toolbar class="preview-toolbar" size="sm">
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

        <app-toolbar-button
          type="toggle"
          .pressed="${this.studyMode}"
          aria-label="${this.studyMode ? t.viewer.studyModeActive : this.cleanLabel(t.viewer.studyMode)}"
          title="${this.studyMode ? t.viewer.studyModeActive : this.cleanLabel(t.viewer.studyMode)}"
          @change="${() => this.emit('toggle-study')}"
        >
          <span slot="start">${iconGraduationCap(14)}</span>
        </app-toolbar-button>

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

        <app-toolbar-button
          type="toggle"
          .pressed="${this.showScratchpad}"
          aria-label="${t.scratchpad.title}"
          title="${t.scratchpad.title}"
          @change="${() => this.emit('toggle-scratchpad')}"
        >
          <span slot="start">${iconNotebookPen(14)}</span>
        </app-toolbar-button>
      </app-toolbar>
    `;
  }
}