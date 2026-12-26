import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { getTranslation } from '../../i18n';
import type { SupportedLang } from '../../types';
import '../common/app-button/app-button';
import '../common/app-modal/app-modal';

// The library-file confirmation modal distinguishes Del (move to Trash) from
// Shift+Del (permanent deletion). Both choices require an explicit yes/no pair.
@customElement('viewer-remove-file-modal')
export class ViewerRemoveFileModal extends LitElement {
  @property() lang: SupportedLang = 'en';
  @property({ type: Boolean }) open = false;
  @property() name = '';
  @property({ type: Boolean }) permanent = false;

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
    const title = this.permanent ? lib.deletePermanentTitle : lib.deleteFileTitle;
    const confirmation = this.permanent ? lib.deletePermanentConfirm : lib.deleteFileConfirm;
    const action = this.permanent ? lib.deletePermanentAction : lib.deleteFileAction;
    return html`
      <app-modal
        .open="${this.open}"
        .caption="${title}"
        size="md"
        hideclose
        @close="${() => this.emit('lib-file-remove-cancel')}"
      >
        <p class="lib-remove-text">${confirmation.replace('{name}', this.name)}</p>
        <app-button slot="footer" size="sm" variant="secondary" @click="${() => this.emit('lib-file-remove-cancel')}">
          ${t.viewer.cancel}
        </app-button>
        <app-button slot="footer" size="sm" variant="${this.permanent ? 'danger' : 'primary'}" @click="${() => this.emit('lib-file-remove-confirm')}">
          ${action}
        </app-button>
      </app-modal>
    `;
  }
}
