import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { getTranslation } from '../../i18n';
import type { SupportedLang } from '../../types';
import type { InputChangeDetail } from '../common/app-input/app-input';
import '../common/app-button/app-button';
import '../common/app-input/app-input';
import '../common/app-modal/app-modal';

// the markdown path modal: the browser has no system file dialog, so the path
// of the markdown file is typed here and the app opens it. A thin wrapper: the
// shell keeps the value state and the file-input click (browse). No baseStyles:
// the app-modal portal copies this component's styles, and the base :host
// geometry would squeeze the shell column (see viewer-meta-modal.css).
@customElement('viewer-path-modal')
export class ViewerPathModal extends LitElement {
  @property() lang: SupportedLang = 'en';
  @property({ type: Boolean }) open = false;
  @property() value = '';

  private emit(name: string, detail?: unknown) {
    this.dispatchEvent(new CustomEvent(name, { detail, bubbles: true, composed: true }));
  }

  render() {
    const t = getTranslation(this.lang);
    return html`
      <app-modal
        .open="${this.open}"
        .caption="${t.viewer.openFile}"
        size="sm"
        @close="${() => this.emit('path-close')}"
      >
        <app-input
          label="${t.viewer.filePath}"
          .value="${this.value}"
          placeholder="${t.viewer.pathPlaceholder}"
          @change="${(e: CustomEvent<InputChangeDetail>) => this.emit('path-value', { value: e.detail.value })}"
        ></app-input>
        <app-button slot="footer" size="sm" variant="secondary" @click="${() => this.emit('path-browse')}">
          ${t.viewer.browseFile}
        </app-button>
        <app-button slot="footer" size="sm" variant="secondary" @click="${() => this.emit('path-close')}">
          ${t.viewer.cancel}
        </app-button>
        <app-button
          slot="footer"
          size="sm"
          variant="primary"
          ?disabled="${!this.value.trim()}"
          @click="${() => this.emit('path-open', { path: this.value.trim() })}"
        >
          ${t.viewer.openFile}
        </app-button>
      </app-modal>
    `;
  }
}
