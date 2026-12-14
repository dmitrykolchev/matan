import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { getTranslation } from '../../i18n';
import type { SupportedLang } from '../../types';
import '../common/app-button/app-button';
import '../common/app-modal/app-modal';
import styles from './viewer-update-modal.css';

// the newer-release modal: the startup check asks GitHub at most once a day,
// and the dialog leads to the release page, where the installer of the platform
// is downloaded (the app cannot replace its own files by itself). A thin
// wrapper: the shell keeps the openReleases call. The .demo-body/.demo-text
// rules are shared with viewer-demo-modal (duplicated there with a note). No
// baseStyles: the app-modal portal copies this component's styles, and the base
// :host geometry would squeeze the shell column (see viewer-meta-modal.css).
@customElement('viewer-update-modal')
export class ViewerUpdateModal extends LitElement {
  @property() lang: SupportedLang = 'en';
  @property({ type: Boolean }) open = false;
  @property() latestVersion = '';
  @property() appVersion = '';

  static styles = styles;

  private emit(name: string, detail?: unknown) {
    this.dispatchEvent(new CustomEvent(name, { detail, bubbles: true, composed: true }));
  }

  render() {
    const t = getTranslation(this.lang);
    return html`
      <app-modal
        .open="${this.open}"
        .caption="${t.library.updateTitle}"
        size="md"
        @close="${() => this.emit('update-close')}"
      >
        <div class="demo-body">
          <p class="demo-text">
            ${t.library.updateText.replace('{v}', this.latestVersion).replace('{cur}', this.appVersion)}
          </p>
        </div>
        <app-button slot="footer" size="sm" variant="secondary" @click="${() => this.emit('update-close')}">
          ${t.library.updateLater}
        </app-button>
        <app-button slot="footer" size="sm" variant="primary" @click="${() => this.emit('update-open-releases')}">
          ${t.library.updateOpen}
        </app-button>
      </app-modal>
    `;
  }
}
