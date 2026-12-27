import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { getTranslation } from '../../i18n';
import type { SupportedLang } from '../../types';
import type { BookRefBacklink, BookRefEntry } from '../../domain/book-tools';
import { iconBookOpen } from '../common/icons';
import '../common/app-button/app-button';
import '../common/app-modal/app-modal';
import '../common/app-markdown/app-markdown';
import styles from './viewer-ref-modal.css';

export interface RefJumpDetail {
  file: string;
  line: number;
  headingSlug: string;
  targetLabel: string;
}

// the cross-reference modal: the reference entry rendered as markdown with its
// source metadata, optional backlinks list, or the «not found» state for a
// missing key. A dumb renderer over the shell state (the entry, backlinks,
// missing key and known ref keys are props); reader intents go up as events —
// the shell keeps the ref resolution (openRefModal) and the jump
// (jumpToLocation). No baseStyles: the app-modal portal copies this component's
// styles, and the base :host geometry would squeeze the shell column (see
// viewer-meta-modal.css).
@customElement('viewer-ref-modal')
export class ViewerRefModal extends LitElement {
  @property() lang: SupportedLang = 'en';
  @property({ attribute: false }) entry: BookRefEntry | null = null;
  @property({ attribute: false }) backlinks: BookRefBacklink[] = [];
  @property() missingKey: string | null = null;
  @property({ attribute: false }) knownRefs: Set<string> = new Set();

  static styles = styles;

  private emit(name: string, detail?: unknown) {
    this.dispatchEvent(new CustomEvent(name, { detail, bubbles: true, composed: true }));
  }

  render() {
    const t = getTranslation(this.lang);
    const entry = this.entry;
    return html`
      <app-modal
        .open="${Boolean(entry || this.missingKey)}"
        .caption="${entry?.title ?? t.viewer.refModalTitle}"
        size="md"
        @close="${() => this.emit('ref-close')}"
      >
        ${entry
          ? html`
              <div class="ref-meta">
                <span>${entry.chapterLabel}</span>
                <span class="mono">${entry.file}:${entry.line}</span>
              </div>
              <app-markdown
                .content="${entry.markdown}"
                .knownRefs="${this.knownRefs}"
                @ref-click="${(e: CustomEvent<{ key: string }>) => this.emit('ref-open', { key: e.detail.key })}"
              ></app-markdown>
              <section class="ref-backlinks" aria-label="${t.viewer.refBacklinksTitle}">
                <div class="ref-backlinks-header">
                  <span>${t.viewer.refBacklinksTitle}</span>
                  <span class="ref-backlinks-count mono">${this.backlinks.length}</span>
                </div>
                ${this.backlinks.length > 0
                  ? html`
                      <div class="ref-backlinks-list">
                        ${this.backlinks.map(
                          (item) => html`
                            <button
                              type="button"
                              class="ref-backlink-item"
                              @click="${() =>
                                this.emit('ref-jump', {
                                  file: item.file,
                                  line: item.line,
                                  headingSlug: item.headingSlug,
                                  targetLabel: `${entry.title} ← ${item.chapterLabel}`,
                                })}"
                            >
                              <span class="ref-backlink-loc">
                                <span class="ref-backlink-chapter">${item.chapterLabel}</span>
                                <span class="mono">${item.file}:${item.line}</span>
                              </span>
                              <span class="ref-backlink-excerpt">${item.excerpt}</span>
                            </button>
                          `,
                        )}
                      </div>
                    `
                  : html`<div class="ref-backlinks-empty">${t.viewer.refBacklinksEmpty}</div>`}
              </section>
            `
          : html`<div class="search-empty">${t.viewer.refNotFound}</div>`}
        <app-button slot="footer" size="sm" variant="secondary" @click="${() => this.emit('ref-close')}">
          ${t.common.close}
        </app-button>
        ${entry
          ? html`
              <app-button
                slot="footer"
                size="sm"
                variant="primary"
                @click="${() =>
                  this.emit('ref-jump', {
                    file: entry.file,
                    line: entry.line,
                    headingSlug: entry.headingSlug,
                    targetLabel: entry.title,
                  })}"
              >
                <span slot="start">${iconBookOpen(14)}</span>
                <span>${t.viewer.refGoToSource}</span>
              </app-button>
            `
          : ''}
      </app-modal>
    `;
  }
}
