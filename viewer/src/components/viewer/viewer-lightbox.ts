import { LitElement, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { getTranslation } from '../../i18n';
import type { SupportedLang } from '../../types';
import { iconX } from '../common/icons';
import styles from './viewer-lightbox.css';

// the image lightbox overlay: a fixed backdrop with the image and its caption.
// The backdrop click closes only when it lands on the backdrop itself; the
// close button always closes. A thin wrapper: the shell keeps the lightbox
// state. No baseStyles: the base :host geometry would stretch the shell column
// (see viewer-meta-modal.css); the box-sizing reset replaces base.css.
@customElement('viewer-lightbox')
export class ViewerLightbox extends LitElement {
  @property() lang: SupportedLang = 'en';
  @property({ type: Boolean }) open = false;
  @property() src = '';
  @property() alt = '';

  static styles = styles;

  private emit(name: string, detail?: unknown) {
    this.dispatchEvent(new CustomEvent(name, { detail, bubbles: true, composed: true }));
  }

  render() {
    const t = getTranslation(this.lang);
    if (!this.open) return nothing;
    return html`
      <div
        class="lightbox-backdrop"
        role="dialog"
        aria-modal="true"
        aria-label="${this.alt || t.viewer.closeImage}"
        @click="${(e: MouseEvent) => {
          if (e.target === e.currentTarget) this.emit('lightbox-close');
        }}"
      >
        <button
          type="button"
          class="lightbox-close"
          aria-label="${t.viewer.closeImage}"
          title="${t.viewer.closeImage}"
          @click="${() => this.emit('lightbox-close')}"
        >
          ${iconX(18)}
        </button>
        <figure class="lightbox-figure">
          <img class="lightbox-img" src="${this.src}" alt="${this.alt}" />
          ${this.alt ? html`<figcaption class="lightbox-caption">${this.alt}</figcaption>` : ''}
        </figure>
      </div>
    `;
  }
}