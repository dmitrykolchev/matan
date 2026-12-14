import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { getTranslation } from '../../i18n';
import type { SupportedLang } from '../../types';
import styles from './viewer-shell-overlays.css';

// the shell overlays: the drag-and-drop overlay and the transient notice
// (book-open failure and similar one-off events). Pure display, no events;
// the shell keeps the dragOver/notice state. No baseStyles: the base :host
// geometry would stretch the shell column (see viewer-meta-modal.css); the
// box-sizing reset replaces base.css.
@customElement('viewer-shell-overlays')
export class ViewerShellOverlays extends LitElement {
  @property() lang: SupportedLang = 'en';
  @property() notice = '';
  @property({ type: Boolean }) dragOver = false;
  @property({ type: Boolean }) webLibrary = false;

  static styles = styles;

  render() {
    const t = getTranslation(this.lang);
    return html`
      ${this.dragOver
        ? html`<div class="drop-overlay" aria-hidden="true">${this.webLibrary ? t.webLibrary.localZipDropOverlay : t.viewer.dropUnsupported}</div>`
        : ''}
      ${this.notice ? html`<div class="app-notice" role="status">${this.notice}</div>` : ''}
    `;
  }
}