import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { getTranslation } from '../../../i18n';
import type { SupportedLang } from '../../../types';
import { iconColumns, iconEdit, iconEye } from '../../common/icons';
import styles from './viewer-mode-switch.css';

export type WorkspaceMode = 'view' | 'split' | 'edit';

@customElement('viewer-mode-switch')
export class ViewerModeSwitch extends LitElement {
  @property() lang: SupportedLang = 'en';
  @property() mode: WorkspaceMode = 'view';

  static styles = styles;

  private selectMode(mode: WorkspaceMode) {
    this.dispatchEvent(new CustomEvent('set-mode', { detail: { mode }, bubbles: true, composed: true }));
  }

  render() {
    const t = getTranslation(this.lang);
    return html`
      <div class="mode-switch" role="group" aria-label="${t.viewer.cmdCatMode}">
        <button
          type="button"
          class="mode-btn ${this.mode === 'view' ? 'is-active' : ''}"
          aria-label="${t.viewer.viewMode}"
          aria-pressed="${this.mode === 'view' ? 'true' : 'false'}"
          title="${t.viewer.viewMode}"
          @click="${() => this.selectMode('view')}"
        >
          ${iconEye(13)}
        </button>
        <button
          type="button"
          class="mode-btn ${this.mode === 'split' ? 'is-active' : ''}"
          aria-label="${t.viewer.splitMode}"
          aria-pressed="${this.mode === 'split' ? 'true' : 'false'}"
          title="${t.viewer.splitMode}"
          @click="${() => this.selectMode('split')}"
        >
          ${iconColumns(13)}
        </button>
        <button
          type="button"
          class="mode-btn ${this.mode === 'edit' ? 'is-active' : ''}"
          aria-label="${t.viewer.editMode}"
          aria-pressed="${this.mode === 'edit' ? 'true' : 'false'}"
          title="${t.viewer.editMode}"
          @click="${() => this.selectMode('edit')}"
        >
          ${iconEdit(13)}
        </button>
      </div>
    `;
  }
}
