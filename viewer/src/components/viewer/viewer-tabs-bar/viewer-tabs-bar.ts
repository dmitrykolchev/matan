import { LitElement, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import type { OpenDocTab } from '../../../domain/open-tabs';
import resetStyles from '../../../styles/reset.css';
import styles from './viewer-tabs-bar.css';

export type { OpenDocTab };

@customElement('viewer-tabs-bar')
export class ViewerTabsBar extends LitElement {
  static styles = [resetStyles, styles];

  @property({ attribute: false }) tabs: OpenDocTab[] = [];
  @property({ type: String }) activeId = '';

  private emitSelect(id: string) {
    this.dispatchEvent(
      new CustomEvent<{ id: string }>('tab-select', {
        detail: { id },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private emitPin(id: string) {
    this.dispatchEvent(
      new CustomEvent<{ id: string }>('tab-pin', {
        detail: { id },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private emitClose(id: string) {
    this.dispatchEvent(
      new CustomEvent<{ id: string }>('tab-close', {
        detail: { id },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private handleAuxClick(e: MouseEvent, id: string) {
    if (e.button === 1) {
      e.preventDefault();
      this.emitClose(id);
    }
  }

  render() {
    if (!this.tabs || this.tabs.length === 0) return nothing;
    return html`
      <div class="tabs-strip" role="tablist" aria-label="Открытые документы">
        ${this.tabs.map((tab) => {
          const active = tab.id === this.activeId;
          const isPreview = Boolean(tab.preview);
          const tabTitle = isPreview
            ? `${tab.path} — временная вкладка (двойной клик закрепляет)`
            : tab.path;
          return html`
            <div
              role="tab"
              tabindex="${active ? 0 : -1}"
              aria-selected="${active ? 'true' : 'false'}"
              class="tab-item ${active ? 'is-active' : ''} ${isPreview ? 'is-preview' : ''}"
              title="${tabTitle}"
              @click="${() => this.emitSelect(tab.id)}"
              @dblclick="${() => this.emitPin(tab.id)}"
              @auxclick="${(e: MouseEvent) => this.handleAuxClick(e, tab.id)}"
              @keydown="${(e: KeyboardEvent) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  this.emitSelect(tab.id);
                }
              }}"
            >
              ${tab.dirty ? html`<span class="dirty-dot" title="Есть несохранённые изменения" aria-label="Не сохранено"></span>` : nothing}
              <span class="tab-label">${tab.label}</span>
              <button
                type="button"
                class="close-btn"
                title="Закрыть вкладку (Ctrl+W)"
                aria-label="Закрыть ${tab.label}"
                @click="${(e: MouseEvent) => {
                  e.stopPropagation();
                  this.emitClose(tab.id);
                }}"
              >
                ×
              </button>
            </div>
          `;
        })}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'viewer-tabs-bar': ViewerTabsBar;
  }
}
