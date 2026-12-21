import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { getTranslation } from '../../i18n';
import type { SupportedLang } from '../../types';
import '../common/app-button/app-button';
import '../common/app-modal/app-modal';

// the remove-library confirmation modal: detaching a folder library from the
// list is confirmed the same way as taking a book out (viewer-remove-modal) —
// a small app-modal with the yes/no pair (hideclose: the choice is explicit).
// Files on disk are never touched by the detach.
@customElement('viewer-remove-library-modal')
export class ViewerRemoveLibraryModal extends LitElement {
  @property() lang: SupportedLang = 'en';
  @property({ type: Boolean }) open = false;
  @property() name = '';

  static styles = css`
    .lib-remove-text {
      margin: 0;
      color: var(--text-secondary, #94a3b8);
      font-size: 0.875rem;
      line-height: 1.45;
    }
  `;

  private emit(name: string) {
    this.dispatchEvent(new CustomEvent(name, { bubbles: true, composed: true }));
  }

  render() {
    const t = getTranslation(this.lang);
    const lib = t.libraries;
    return html`
      <app-modal .open="${this.open}" .caption="${lib.removeTitle}" size="sm" hideclose>
        <p class="lib-remove-text">${lib.removeConfirm.replace('{name}', this.name)}</p>
        <app-button slot="footer" size="sm" variant="secondary" @click="${() => this.emit('lib-remove-cancel')}">
          ${t.viewer.cancel}
        </app-button>
        <app-button slot="footer" size="sm" variant="danger" @click="${() => this.emit('lib-remove-confirm')}">
          ${lib.removeAction}
        </app-button>
      </app-modal>
    `;
  }
}