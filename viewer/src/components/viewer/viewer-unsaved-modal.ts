import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { getTranslation } from '../../i18n';
import type { SupportedLang } from '../../types';
import '../common/app-button/app-button';
import '../common/app-modal/app-modal';
import './viewer-unsaved-dialog';

export type UnsavedAction = 'cancel' | 'discard' | 'save';

// the unsaved-changes confirmation modal: the same dialog answers a book switch
// and a quit (the quit flag changes the button labels). A thin wrapper: the
// shell keeps the handleConfirm handler. No baseStyles: the app-modal portal
// copies this component's styles, and the base :host geometry would squeeze the
// shell column (see viewer-meta-modal.css).
@customElement('viewer-unsaved-modal')
export class ViewerUnsavedModal extends LitElement {
  @property() lang: SupportedLang = 'en';
  @property({ type: Boolean }) open = false;
  @property({ type: Boolean }) quit = false;

  private emit(name: string, detail?: unknown) {
    this.dispatchEvent(new CustomEvent(name, { detail, bubbles: true, composed: true }));
  }

  render() {
    const t = getTranslation(this.lang);
    return html`
      <app-modal
        .open="${this.open}"
        .caption="${t.viewer.unsavedTitle}"
        size="md"
        hideclose
        @close="${() => this.emit('unsaved-confirm', { action: 'cancel' })}"
      >
        <viewer-unsaved-dialog .quit="${this.quit}"></viewer-unsaved-dialog>
        <app-button
          slot="footer"
          size="sm"
          variant="secondary"
          @click="${() => this.emit('unsaved-confirm', { action: 'cancel' })}"
        >
          ${t.viewer.cancel}
        </app-button>
        <app-button
          slot="footer"
          size="sm"
          variant="danger"
          @click="${() => this.emit('unsaved-confirm', { action: 'discard' })}"
        >
          ${this.quit ? t.viewer.discardAndQuit : t.viewer.discard}
        </app-button>
        <app-button
          slot="footer"
          size="sm"
          variant="primary"
          @click="${() => this.emit('unsaved-confirm', { action: 'save' })}"
        >
          ${this.quit ? t.viewer.saveAndQuit : t.viewer.saveAndOpen}
        </app-button>
      </app-modal>
    `;
  }
}
