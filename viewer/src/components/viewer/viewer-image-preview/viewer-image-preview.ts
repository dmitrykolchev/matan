import { LitElement, html } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { getTranslation } from '../../../i18n';
import type { SupportedLang } from '../../../types';
import { iconAlertTriangle } from '../../common/icons';
import styles from './viewer-image-preview.css';

// Renders images strictly through <img> so SVG assets remain isolated from the app DOM.
// The zoom controls live in the shared preview toolbar; this component is the stage
// only and reports the natural size upward so the statusbar can show it.
@customElement('viewer-image-preview')
export class ViewerImagePreview extends LitElement {
  @property() lang: SupportedLang = 'ru';
  @property() src = '';
  @property() fileName = '';
  @property({ type: Number }) zoom = 1;
  @property({ type: Boolean }) fit = true;

  @state() private naturalW = 0;
  @state() private naturalH = 0;
  @state() private loadError = false;

  static styles = [styles];

  protected updated(changed: Map<string, unknown>) {
    if (changed.has('src')) {
      this.naturalW = 0;
      this.naturalH = 0;
      this.loadError = false;
    }
  }

  private emit(name: string, detail?: unknown) {
    this.dispatchEvent(new CustomEvent(name, { detail, bubbles: true, composed: true }));
  }

  private onLoad(ev: Event) {
    const img = ev.target as HTMLImageElement;
    this.naturalW = img.naturalWidth || 0;
    this.naturalH = img.naturalHeight || 0;
    this.loadError = false;
    this.emit('image-load', { width: this.naturalW, height: this.naturalH });
  }

  render() {
    const t = getTranslation(this.lang).imagePreview;

    return html`
      <div class="img-stage">
        ${this.loadError || !this.src
          ? html`
              <div class="img-error">
                ${iconAlertTriangle(22)}
                <span>${t.loadFailed}</span>
              </div>
            `
          : html`
              <img
                class="img-el ${this.fit ? 'is-fit' : ''}"
                src="${this.src}"
                alt="${this.fileName}"
                style="${this.fit || !this.naturalW
                  ? ''
                  : `width: ${Math.round(this.naturalW * this.zoom)}px; max-width: none; max-height: none;`}"
                @load="${this.onLoad}"
                @error="${() => {
                  this.loadError = true;
                  this.emit('image-error');
                }}"
              />
            `}
      </div>
    `;
  }
}