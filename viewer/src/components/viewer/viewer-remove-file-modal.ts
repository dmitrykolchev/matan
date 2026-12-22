import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { getTranslation } from '../../i18n';
import type { SupportedLang } from '../../types';
import '../common/app-button/app-button';
import '../common/app-modal/app-modal';

// the delete-library-file confirmation modal: a file removed from a library is
// gone from disk for good, so the tree's delete button asks for an explicit
// yes/no pair first (hideclose: the choice is explicit). Same shape as
// viewer-remove-library-modal.
@customElement('viewer-remove-file-modal')
export class ViewerRemoveFileModal extends LitElement {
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
      <app-modal .open="${this.open}" .caption="${lib.deleteFileTitle}" size="md" hideclose>
        <p class="lib-remove-text">${lib.deleteFileConfirm.replace('{name}', this.name)}</p>
        <app-button slot="footer" size="sm" variant="secondary" @click="${() => this.emit('lib-file-remove-cancel')}">
          ${t.viewer.cancel}
        </app-button>
        <app-button slot="footer" size="sm" variant="danger" @click="${() => this.emit('lib-file-remove-confirm')}">
          ${lib.deleteFileAction}
        </app-button>
      </app-modal>
    `;
  }
}
