import { LitElement, html } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { store } from '../../state/store';
import { getTranslation } from '../../i18n';
import styles from './viewer-unsaved-dialog.css';

/**
 * Confirm dialog body for taking a book out of the library list. Emits
 * `confirm-yes` and `confirm-no` for the host to handle; the host closes the
 * surrounding app-modal. Same shape as viewer-unsaved-dialog: the action
 * buttons live in app-modal's footer slot, the component ships the text.
 */
@customElement('viewer-remove-book-dialog')
export class ViewerRemoveBookDialog extends LitElement {
  @property({ type: String }) name = '';
  @state() private currentLang = store.customization.language;

  private unsubscribe?: () => void;

  static styles = styles;

  connectedCallback() {
    super.connectedCallback();
    this.currentLang = store.customization.language;
    this.unsubscribe = store.subscribe(() => {
      this.currentLang = store.customization.language;
    });
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    if (this.unsubscribe) this.unsubscribe();
  }

  render() {
    const t = getTranslation(this.currentLang);
    return html`<p class="text">${t.library.removeConfirm.replace('{name}', this.name)}</p>`;
  }
}
