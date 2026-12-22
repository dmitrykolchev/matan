import { LitElement, html } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { store } from '../../state/store';
import { getTranslation } from '../../i18n';
import styles from './viewer-unsaved-dialog.css';

/**
 * Confirm dialog body for a document switch with unsaved changes. Emits
 * `save-and-open`, `discard` and `cancel` for the host to handle; the host
 * closes the surrounding app-modal.
 */
@customElement('viewer-unsaved-dialog')
export class ViewerUnsavedDialog extends LitElement {
  @property({ type: Boolean }) quit = false;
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
    // the action buttons live in app-modal's footer slot (see app-viewer), the
    // component ships the dialog text with its own styles; the save hint starts
    // a new paragraph so the warning reads as one sentence on its own
    return this.quit
      ? html`<p class="text">${t.viewer.unsavedQuitText}</p>`
      : html`<p class="text">${t.viewer.unsavedText}</p>
          <p class="text">${t.viewer.unsavedTextSave}</p>`;
  }
}
