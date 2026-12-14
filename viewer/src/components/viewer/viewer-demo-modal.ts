import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { getTranslation } from '../../i18n';
import type { SupportedLang } from '../../types';
import '../common/app-button/app-button';
import '../common/app-modal/app-modal';
import '../common/app-progress-bar/app-progress-bar';
import styles from './viewer-demo-modal.css';

// the first-launch demo books modal: the question, the download progress and
// the result line, colored by the result kind. A thin wrapper: the shell keeps
// the demoNo/demoYes handlers and the progress state. The .demo-* rules are
// shared with viewer-update-modal (duplicated there with a note). No baseStyles:
// the app-modal portal copies this component's styles, and the base :host
// geometry would squeeze the shell column (see viewer-meta-modal.css).
@customElement('viewer-demo-modal')
export class ViewerDemoModal extends LitElement {
  @property() lang: SupportedLang = 'en';
  @property({ type: Boolean }) open = false;
  @property({ type: Boolean }) busy = false;
  @property({ type: Number }) done = 0;
  @property({ type: Number }) total = 0;
  @property() status = '';
  @property() kind: 'info' | 'ok' | 'error' = 'info';

  static styles = styles;

  private emit(name: string, detail?: unknown) {
    this.dispatchEvent(new CustomEvent(name, { detail, bubbles: true, composed: true }));
  }

  render() {
    const t = getTranslation(this.lang);
    return html`
      <app-modal
        .open="${this.open}"
        .caption="${t.library.demoTitle}"
        size="md"
        @close="${() => this.emit('demo-later')}"
      >
        <div class="demo-body">
          <p class="demo-text">${t.library.demoText}</p>
          ${this.busy
            ? html`<app-progress-bar
                size="sm"
                show-label
                .value="${this.total > 0 ? Math.round((this.done / this.total) * 100) : 0}"
              ></app-progress-bar>`
            : ''}
          ${this.status
            ? html`<p class="demo-status ${this.kind}">${this.status}</p>`
            : ''}
        </div>
        <app-button slot="footer" size="sm" variant="secondary" @click="${() => this.emit('demo-later')}">
          ${t.library.demoLater}
        </app-button>
        <app-button
          slot="footer"
          size="sm"
          variant="primary"
          ?disabled="${this.busy}"
          @click="${() => this.emit('demo-download')}"
        >
          ${t.library.demoDownload}
        </app-button>
      </app-modal>
    `;
  }
}
