import { LitElement, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { getTranslation } from '../../i18n';
import type { SupportedLang } from '../../types';
import type { BookRefEntry } from '../../domain/book-tools';
import { iconBookOpen, iconMaximize } from '../common/icons';
import '../common/app-markdown/app-markdown';
import baseStyles from '../../styles/reset.css';
import styles from './viewer-ref-popover.css';

// the payload of the open-full and goto-source intents: the entry the popover
// was rendered for (captured at render time, as in the shell markup)
export interface RefPopoverEntryDetail {
  entry: BookRefEntry;
}

// the cross-reference hover preview popover: the statement header (title,
// chapter, file:line), the open-full / goto-source actions and the statement
// markdown. A dumb renderer over the shell state: the hover timers and the
// viewport positioning live in the shell (the hover originates from document
// chips, not from this component). The host is display: contents so the fixed
// popover keeps the viewport as its containing block, exactly as in the shell.
@customElement('viewer-ref-popover')
export class ViewerRefPopover extends LitElement {
  @property() lang: SupportedLang = 'en';
  @property({ attribute: false }) entry: BookRefEntry | null = null;
  @property({ type: Number }) x = 0;
  @property({ type: Number }) y = 0;
  @property({ type: Boolean }) above = false;
  @property({ type: Number }) maxH = 340;
  @property({ attribute: false }) knownRefs: Set<string> = new Set();

  static styles = [baseStyles, styles];

  private emit(name: string, detail?: unknown) {
    this.dispatchEvent(new CustomEvent(name, { detail, bubbles: true, composed: true }));
  }

  render() {
    const t = getTranslation(this.lang);
    const entry = this.entry;
    if (!entry) return nothing;
    return html`
      <div
        class="ref-hover-popover ${this.above ? 'is-above' : ''}"
        role="dialog"
        aria-label="${entry.title}"
        style="left:${this.x}px;top:${this.y}px;--hover-max-h:${this.maxH}px;"
        @pointerenter="${() => this.emit('popover-enter')}"
        @pointerleave="${() => this.emit('popover-leave')}"
      >
        <div class="ref-hover-header">
          <div class="ref-hover-heading">
            <span class="ref-hover-title">${entry.title}</span>
            <span class="ref-hover-meta">
              <span>${entry.chapterLabel}</span>
              <span class="mono">${entry.file}:${entry.line}</span>
            </span>
          </div>
          <div class="ref-hover-actions">
            <button
              type="button"
              class="ref-hover-btn"
              title="${t.viewer.hoverOpenFull}"
              aria-label="${t.viewer.hoverOpenFull}"
              @click="${() => this.emit('open-full', { entry })}"
            >
              ${iconMaximize(13)}
            </button>
            <button
              type="button"
              class="ref-hover-btn is-primary"
              title="${t.viewer.refGoToSource}"
              aria-label="${t.viewer.refGoToSource}"
              @click="${() => this.emit('goto-source', { entry })}"
            >
              ${iconBookOpen(13)}
            </button>
          </div>
        </div>
        <div class="ref-hover-body">
          <app-markdown
            .content="${entry.markdown}"
            .knownRefs="${this.knownRefs}"
            @ref-click="${(e: CustomEvent<{ key: string }>) => this.emit('ref-click', { key: e.detail.key })}"
          ></app-markdown>
        </div>
      </div>
    `;
  }
}
