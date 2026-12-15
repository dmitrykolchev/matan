import { LitElement, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import type { MermaidParseResult } from '../../../domain/mermaid';
import { getTranslation } from '../../../i18n';
import type { SupportedLang } from '../../../types';
import '../../common/app-mermaid/app-mermaid';
import styles from './viewer-diagram-modal.css';

@customElement('viewer-diagram-modal')
export class ViewerDiagramModal extends LitElement {
  static styles = styles;

  @property() lang: SupportedLang = 'en';
  @property({ type: Boolean }) open = false;
  @property({ type: String }) spec = '';
  @property({ attribute: false }) preParsed: MermaidParseResult | null = null;
  @property({ type: String }) diagramTitle = '';

  private emitClose() {
    this.dispatchEvent(new CustomEvent('close', { bubbles: true, composed: true }));
  }

  render() {
    if (!this.open) return nothing;
    const t = getTranslation(this.lang).mermaid;

    return html`
      <div
        class="diagram-modal-backdrop"
        role="dialog"
        aria-modal="true"
        aria-label="${this.diagramTitle || t.expand}"
        @click="${(e: MouseEvent) => {
          if (e.target === e.currentTarget) this.emitClose();
        }}"
      >
        <div class="diagram-modal-frame">
          <app-mermaid
            .spec="${this.spec}"
            .preParsed="${this.preParsed}"
            expanded
            @mermaid-close="${() => this.emitClose()}"
          ></app-mermaid>
        </div>
      </div>
    `;
  }
}
