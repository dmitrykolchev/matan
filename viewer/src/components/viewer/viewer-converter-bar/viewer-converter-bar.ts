import { LitElement, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { getTranslation } from '../../../i18n';
import type { SupportedLang } from '../../../types';
import { formatFileSize } from '../../../domain/file-types';
import { HEX_PAGE_SIZE } from '../../../domain/converters';
import { iconAlertTriangle, iconChevronLeft, iconChevronRight, iconFileCode, iconEye } from '../../common/icons';
import styles from './viewer-converter-bar.css';

@customElement('viewer-converter-bar')
export class ViewerConverterBar extends LitElement {
  @property() lang: SupportedLang = 'ru';
  @property() converterLabel = '';
  @property() summary = '';
  @property() viewMode: 'converted' | 'raw' | 'hex' = 'converted';
  @property({ type: Boolean }) canViewRawText = false;
  @property({ type: Boolean }) canSwitchHex = false;
  @property({ type: Boolean }) showPaging = false;
  @property({ type: Number }) pageOffset = 0;
  @property({ type: Number }) pageSize = HEX_PAGE_SIZE;
  @property({ type: Number }) totalSize = 0;
  @property({ attribute: false }) warnings: string[] = [];
  @property() errorText = '';

  // no baseStyles here: the bar is a toolbar strip, not a list view — the base
  // :host (height: 100%, padding, scroller) would stretch the host to the full
  // pane height and squeeze .preview-shell to zero beside it
  static styles = [styles];

  private emit(name: string, detail?: unknown) {
    this.dispatchEvent(new CustomEvent(name, { detail, bubbles: true, composed: true }));
  }

  render() {
    const t = getTranslation(this.lang).converters;
    const hasPrev = this.pageOffset > 0;
    const hasNext = this.pageOffset + this.pageSize < this.totalSize;
    const pageIdx = Math.floor(this.pageOffset / Math.max(1, this.pageSize)) + 1;
    const totalPages = Math.max(1, Math.ceil(this.totalSize / Math.max(1, this.pageSize)));

    return html`
      <div class="conv-bar">
        <div class="conv-info">
          <span class="conv-badge ${this.errorText ? 'is-warn' : ''}">${this.converterLabel || t.previewBadge}</span>
          ${this.summary ? html`<span class="conv-summary" title="${this.summary}">${this.summary}</span>` : nothing}
        </div>

        <div class="conv-actions">
          ${this.showPaging
            ? html`
                <button
                  type="button"
                  class="conv-page-btn"
                  ?disabled="${!hasPrev}"
                  title="${t.prevPage}"
                  aria-label="${t.prevPage}"
                  @click="${() => this.emit('conv-page', { offset: Math.max(0, this.pageOffset - this.pageSize) })}"
                >${iconChevronLeft(13)}</button>
                <span class="conv-page-label">${pageIdx} / ${totalPages} · ${formatFileSize(this.totalSize)}</span>
                <button
                  type="button"
                  class="conv-page-btn"
                  ?disabled="${!hasNext}"
                  title="${t.nextPage}"
                  aria-label="${t.nextPage}"
                  @click="${() => this.emit('conv-page', { offset: this.pageOffset + this.pageSize })}"
                >${iconChevronRight(13)}</button>
              `
            : nothing}

          ${this.canViewRawText || this.canSwitchHex
            ? html`
                <div class="conv-seg" role="tablist">
                  <button
                    type="button"
                    role="tab"
                    class="conv-seg-btn ${this.viewMode === 'converted' ? 'is-active' : ''}"
                    aria-selected="${this.viewMode === 'converted' ? 'true' : 'false'}"
                    @click="${() => this.emit('conv-mode', { mode: 'converted' })}"
                  >
                    ${iconEye(13)}
                    <span>${t.modePreview}</span>
                  </button>
                  ${this.canSwitchHex
                    ? html`
                        <button
                          type="button"
                          role="tab"
                          class="conv-seg-btn ${this.viewMode === 'hex' ? 'is-active' : ''}"
                          aria-selected="${this.viewMode === 'hex' ? 'true' : 'false'}"
                          @click="${() => this.emit('conv-mode', { mode: 'hex' })}"
                        >
                          <span>Hex</span>
                        </button>
                      `
                    : nothing}
                  ${this.canViewRawText
                    ? html`
                        <button
                          type="button"
                          role="tab"
                          class="conv-seg-btn ${this.viewMode === 'raw' ? 'is-active' : ''}"
                          aria-selected="${this.viewMode === 'raw' ? 'true' : 'false'}"
                          @click="${() => this.emit('conv-mode', { mode: 'raw' })}"
                        >
                          ${iconFileCode(13)}
                          <span>${t.modeSource}</span>
                        </button>
                      `
                    : nothing}
                </div>
              `
            : nothing}
        </div>
      </div>

      ${this.errorText
        ? html`
            <div class="conv-warn-strip">
              ${iconAlertTriangle(14)}
              <span>${this.errorText}</span>
            </div>
          `
        : this.warnings.length > 0
          ? html`
              <div class="conv-warn-strip">
                ${iconAlertTriangle(14)}
                <span>${this.warnings.join(' · ')}</span>
              </div>
            `
          : nothing}
    `;
  }
}
