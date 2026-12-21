import { LitElement, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { getTranslation } from '../../../i18n';
import type { SupportedLang } from '../../../types';
import { fileBadgeLabel, formatFileSize } from '../../../domain/file-types';
import { iconAlertTriangle } from '../../common/icons';
import baseStyles from '../../../styles/base.css';
import styles from './viewer-image-preview.css';

// Renders images strictly through <img> so SVG assets remain isolated from the app DOM.
@customElement('viewer-image-preview')
export class ViewerImagePreview extends LitElement {
  @property() lang: SupportedLang = 'ru';
  @property() src = '';
  @property() fileName = '';
  @property({ type: Number }) fileSize = 0;

  @state() private zoom = 1;
  @state() private fitMode = true;
  @state() private naturalW = 0;
  @state() private naturalH = 0;
  @state() private loadError = false;

  static styles = [baseStyles, styles];

  protected updated(changed: Map<string, unknown>) {
    if (changed.has('src')) {
      this.fitMode = true;
      this.zoom = 1;
      this.naturalW = 0;
      this.naturalH = 0;
      this.loadError = false;
    }
  }

  private setZoom(next: number) {
    this.fitMode = false;
    this.zoom = Math.max(0.1, Math.min(8, Number(next.toFixed(2))));
  }

  private onLoad(ev: Event) {
    const img = ev.target as HTMLImageElement;
    this.naturalW = img.naturalWidth || 0;
    this.naturalH = img.naturalHeight || 0;
    this.loadError = false;
  }

  render() {
    const t = getTranslation(this.lang);
    const imgT = t.imagePreview;
    const pct = `${Math.round(this.zoom * 100)}%`;

    return html`
      <div class="img-toolbar">
        <div class="img-meta">
          <span class="img-name" title="${this.fileName}">${this.fileName}</span>
          <span class="img-chip">${fileBadgeLabel(this.fileName)}</span>
          ${this.naturalW > 0 && this.naturalH > 0
            ? html`<span class="img-chip">${this.naturalW} × ${this.naturalH} px</span>`
            : nothing}
          ${this.fileSize > 0
            ? html`<span class="img-chip">${formatFileSize(this.fileSize)}</span>`
            : nothing}
        </div>
        <div class="img-controls">
          <button
            type="button"
            class="img-btn"
            title="${imgT.zoomOut}"
            aria-label="${imgT.zoomOut}"
            @click="${() => this.setZoom(this.fitMode ? 0.75 : this.zoom / 1.25)}"
          >−</button>
          <button
            type="button"
            class="img-btn ${!this.fitMode && Math.abs(this.zoom - 1) < 0.01 ? 'is-active' : ''}"
            title="${imgT.actualSize}"
            @click="${() => this.setZoom(1)}"
          >${this.fitMode ? '100%' : pct}</button>
          <button
            type="button"
            class="img-btn"
            title="${imgT.zoomIn}"
            aria-label="${imgT.zoomIn}"
            @click="${() => this.setZoom(this.fitMode ? 1.25 : this.zoom * 1.25)}"
          >+</button>
          <button
            type="button"
            class="img-btn ${this.fitMode ? 'is-active' : ''}"
            @click="${() => {
              this.fitMode = true;
              this.zoom = 1;
            }}"
          >${imgT.fit}</button>
        </div>
      </div>

      <div class="img-stage">
        ${this.loadError || !this.src
          ? html`
              <div class="img-error">
                ${iconAlertTriangle(22)}
                <span>${imgT.loadFailed}</span>
              </div>
            `
          : html`
              <img
                class="img-el ${this.fitMode ? 'is-fit' : ''}"
                src="${this.src}"
                alt="${this.fileName}"
                style="${this.fitMode || !this.naturalW
                  ? ''
                  : `width: ${Math.round(this.naturalW * this.zoom)}px; max-width: none; max-height: none;`}"
                @load="${this.onLoad}"
                @error="${() => {
                  this.loadError = true;
                }}"
              />
            `}
      </div>
    `;
  }
}
