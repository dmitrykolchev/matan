import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { createRef, ref } from 'lit/directives/ref.js';
import { getTranslation } from '../../i18n';
import type { SupportedLang } from '../../types';
import type { BookSearchMatch } from '../../domain/book-tools';
import { iconSearch } from '../common/icons';
import '../common/app-button/app-button';
import '../common/app-modal/app-modal';
import styles from './viewer-search-modal.css';

export interface SearchJumpDetail {
  file: string;
  line: number;
  headingSlug: string;
  targetLabel: string;
}

// the in-book search modal: the query field, the match list and the empty
// states. A dumb renderer over the shell state (the query, the matches and the
// busy flag are props); reader intents go up as events — the shell keeps the
// corpus search (updateBookSearch) and the jump (jumpToLocation). No baseStyles:
// the app-modal portal copies this component's styles, and the base :host
// geometry would squeeze the shell column (see viewer-meta-modal.css).
@customElement('viewer-search-modal')
export class ViewerSearchModal extends LitElement {
  @property() lang: SupportedLang = 'en';
  @property({ type: Boolean }) open = false;
  @property() query = '';
  @property({ attribute: false }) results: BookSearchMatch[] = [];
  @property({ type: Boolean }) searching = false;

  private inputRef = createRef<HTMLInputElement>();

  static styles = styles;

  // the shell used to focus the query input through its own shadow root when it
  // opened the modal; the input lives here now, so the component focuses it on
  // the open transition
  protected updated(changed: Map<PropertyKey, unknown>) {
    if (changed.has('open') && this.open) {
      requestAnimationFrame(() => {
        this.inputRef.value?.focus();
        this.inputRef.value?.select();
      });
    }
  }

  private emit(name: string, detail?: unknown) {
    this.dispatchEvent(new CustomEvent(name, { detail, bubbles: true, composed: true }));
  }

  render() {
    const t = getTranslation(this.lang);
    return html`
      <app-modal
        .open="${this.open}"
        .caption="${t.viewer.bookSearchTitle}"
        size="lg"
        @close="${() => this.emit('search-close')}"
      >
        <div class="search-modal">
          <div class="search-modal-bar">
            <span class="search-modal-icon">${iconSearch(15)}</span>
            <input
              type="search"
              class="search-modal-input"
              ${ref(this.inputRef)}
              .value="${this.query}"
              placeholder="${t.viewer.bookSearchPlaceholder}"
              aria-label="${t.viewer.bookSearchPlaceholder}"
              @input="${(e: InputEvent) =>
                this.emit('search-query', { value: (e.target as HTMLInputElement).value })}"
            />
          </div>
          ${this.renderResults(t)}
        </div>
        <app-button slot="footer" size="sm" variant="secondary" @click="${() => this.emit('search-close')}">
          ${t.common.close}
        </app-button>
      </app-modal>
    `;
  }

  private renderResults(t: ReturnType<typeof getTranslation>) {
    if (this.searching) {
      return html`<div class="search-empty">…</div>`;
    }
    if (this.query.trim().length < 2) {
      return html`<div class="search-empty">${t.viewer.bookSearchPrompt}</div>`;
    }
    if (this.results.length === 0) {
      return html`<div class="search-empty">${t.viewer.bookSearchEmpty}</div>`;
    }
    const fileCount = new Set(this.results.map((r) => r.file)).size;
    return html`
      <div class="search-count">
        ${t.viewer.bookSearchMatches
          .replace('{n}', String(this.results.length))
          .replace('{f}', String(fileCount))}
      </div>
      <div class="search-results">
        ${this.results.map(
          (m) => html`
            <button
              type="button"
              class="search-result-row"
              @click="${() =>
                this.emit('search-jump', {
                  file: m.file,
                  line: m.line,
                  headingSlug: m.headingSlug,
                  targetLabel: m.headingLabel || m.chapterLabel,
                })}"
            >
              <div class="search-result-head">
                <span class="search-result-chapter">${m.chapterLabel}</span>
                <span class="search-result-loc mono">${m.file}:${m.line}</span>
              </div>
              <div class="search-result-heading">${m.headingLabel}</div>
              <div class="search-result-excerpt">${m.excerpt}</div>
            </button>
          `
        )}
      </div>
    `;
  }
}
