import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { getTranslation } from '../../i18n';
import type { SupportedLang } from '../../types';
import '../common/app-button/app-button';
import '../common/app-modal/app-modal';
import './viewer-remove-book-dialog';

// the remove-book confirmation modal: taking a book out of the library is
// confirmed the same way as an unsaved switch — a small app-modal with the
// yes/no pair (hideclose: the choice is explicit). A thin wrapper: the shell
// keeps the cancelRemove/confirmRemove handlers. No baseStyles: the app-modal
// portal copies this component's styles, and the base :host geometry would
// squeeze the shell column (see viewer-meta-modal.css).
@customElement('viewer-remove-modal')
export class ViewerRemoveModal extends LitElement {
  @property() lang: SupportedLang = 'en';
  @property({ type: Boolean }) open = false;
  @property() name = '';

  private emit(name: string, detail?: unknown) {
    this.dispatchEvent(new CustomEvent(name, { detail, bubbles: true, composed: true }));
  }

  render() {
    const t = getTranslation(this.lang);
    return html`
      <app-modal .open="${this.open}" .caption="${t.library.removeTitle}" size="sm" hideclose>
        <viewer-remove-book-dialog .name="${this.name}"></viewer-remove-book-dialog>
        <app-button slot="footer" size="sm" variant="secondary" @click="${() => this.emit('remove-cancel')}">
          ${t.viewer.cancel}
        </app-button>
        <app-button slot="footer" size="sm" variant="danger" @click="${() => this.emit('remove-confirm')}">
          ${t.library.remove}
        </app-button>
      </app-modal>
    `;
  }
}
