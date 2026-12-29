import { LitElement, html, type PropertyValues } from 'lit';
import { customElement, property, query, state } from 'lit/decorators.js';
import type { SupportedLang } from '../../../types';
import type { EditableBlockKind } from '../../../domain/inline-block-edit';
import { getTranslation } from '../../../i18n';
import '../app-button/app-button';
import styles from './inline-block-editor.css';

export interface InlineBlockApplyDetail {
  value: string;
}

export interface InlineBlockDraftChangeDetail {
  dirty: boolean;
  value: string;
}

@customElement('inline-block-editor')
export class InlineBlockEditor extends LitElement {
  static styles = styles;

  @property({ type: String }) kind: EditableBlockKind = 'paragraph';
  @property({ type: String }) initialValue = '';
  @property({ type: Number }) startLine = 1;
  @property({ type: Number }) endLine = 1;
  @property({ type: String }) lang: SupportedLang = 'ru';
  @property({ type: String }) errorMessage = '';
  @property({ type: Boolean }) confirmSwitch = false;
  @property({ type: Boolean }) autofocus = true;

  @state() private value = '';

  @query('.ibe-textarea') private textareaEl?: HTMLTextAreaElement;

  private lastInitKey = '';

  override willUpdate(changed: PropertyValues<this>) {
    const initKey = `${this.startLine}:${this.endLine}:${this.initialValue}`;
    if (
      (changed.has('initialValue') || changed.has('startLine') || changed.has('endLine')) &&
      initKey !== this.lastInitKey
    ) {
      this.lastInitKey = initKey;
      this.value = this.initialValue;
    }
  }

  override firstUpdated() {
    this.autoResize();
    if (this.autofocus) {
      this.focusEditor();
    }
  }

  override updated(changed: PropertyValues) {
    if (changed.has('value') || changed.has('initialValue')) {
      this.autoResize();
    }
  }

  public isDirty(): boolean {
    return this.value.replace(/\r\n?/g, '\n') !== this.initialValue.replace(/\r\n?/g, '\n');
  }

  public getValue(): string {
    return this.value;
  }

  public focusEditor() {
    const ta = this.textareaEl;
    if (!ta) return;
    ta.focus({ preventScroll: true });
    const len = ta.value.length;
    try {
      ta.setSelectionRange(len, len);
    } catch {
      // Ignore selection error in unsupported environments
    }
  }

  private autoResize() {
    const ta = this.textareaEl;
    if (!ta) return;
    const prevHeight = ta.offsetHeight;
    const card = ta.parentElement;
    const prevCardMinHeight = card ? card.style.minHeight : '';
    if (card && prevHeight > 0) {
      card.style.minHeight = `${card.offsetHeight}px`;
    }
    ta.style.height = 'auto';
    const nextHeight = Math.min(352, Math.max(72, ta.scrollHeight));
    ta.style.height = `${nextHeight}px`;
    if (card) {
      card.style.minHeight = prevCardMinHeight;
    }
  }

  private kindLabel(t: ReturnType<typeof getTranslation>['markdown']): string {
    switch (this.kind) {
      case 'callout':
        return t.inlineEditKindCallout;
      case 'heading':
        return t.inlineEditKindHeading;
      case 'quote':
        return t.inlineEditKindQuote;
      case 'list':
        return t.inlineEditKindList;
      case 'code':
        return t.inlineEditKindCode;
      case 'paragraph':
      default:
        return t.inlineEditKindParagraph;
    }
  }

  private rangeLabel(t: ReturnType<typeof getTranslation>['markdown']): string {
    if (this.startLine === this.endLine) {
      return t.inlineEditSingleLine.replace('{n}', String(this.startLine));
    }
    return t.inlineEditLineRange
      .replace('{start}', String(this.startLine))
      .replace('{end}', String(this.endLine));
  }

  private handleInput(e: Event) {
    const next = (e.target as HTMLTextAreaElement).value;
    this.value = next;
    this.dispatchEvent(
      new CustomEvent<InlineBlockDraftChangeDetail>('inline-block-draft-change', {
        detail: { dirty: this.isDirty(), value: next },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private handleKeyDown(e: KeyboardEvent) {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      e.stopPropagation();
      this.emitApply();
      return;
    }
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      this.emitCancel();
    }
  }

  private emitApply() {
    if (!this.isDirty()) return;
    this.dispatchEvent(
      new CustomEvent<InlineBlockApplyDetail>('inline-block-apply', {
        detail: { value: this.value },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private emitCancel() {
    this.dispatchEvent(
      new CustomEvent('inline-block-cancel', {
        bubbles: true,
        composed: true,
      }),
    );
  }

  private emitSwitchApply() {
    this.dispatchEvent(
      new CustomEvent('inline-block-switch-apply', {
        detail: { value: this.value },
        bubbles: true,
        composed: true,
      }),
    );
  }

  private emitSwitchDiscard() {
    this.dispatchEvent(
      new CustomEvent('inline-block-switch-discard', {
        bubbles: true,
        composed: true,
      }),
    );
  }

  private emitSwitchStay() {
    this.dispatchEvent(
      new CustomEvent('inline-block-switch-stay', {
        bubbles: true,
        composed: true,
      }),
    );
  }

  override render() {
    const t = getTranslation(this.lang).markdown;
    const dirty = this.isDirty();
    const isDeletePending = dirty && this.value.trim().length === 0;
    const statusText = this.errorMessage
      ? this.errorMessage
      : isDeletePending
        ? t.inlineEditEmptyDeleteHint
        : t.inlineEditShortcutHint;

    return html`
      <div
        class="ibe-card is-kind-${this.kind} ${this.errorMessage ? 'has-error' : ''}"
        role="region"
        aria-label="${t.inlineEditBlock}"
        @dblclick="${(e: Event) => e.stopPropagation()}"
        @click="${(e: Event) => e.stopPropagation()}"
      >
        <div class="ibe-header">
          <div class="ibe-meta">
            <span class="ibe-kind">${this.kindLabel(t)}</span>
            <span class="ibe-sep" aria-hidden="true">·</span>
            <span class="ibe-lines">${this.rangeLabel(t)}</span>
            ${dirty
              ? html`<span class="ibe-dirty-dot" title="${t.inlineEditUnsaved}" aria-label="${t.inlineEditUnsaved}"></span>`
              : ''}
          </div>
          <span class="ibe-kbd-badge">Markdown</span>
        </div>

        <textarea
          class="ibe-textarea"
          spellcheck="false"
          .value="${this.value}"
          aria-label="${t.inlineEditBlock}"
          @input="${(e: Event) => this.handleInput(e)}"
          @keydown="${(e: KeyboardEvent) => this.handleKeyDown(e)}"
        ></textarea>

        ${this.confirmSwitch
          ? html`
              <div class="ibe-confirm-bar" role="alertdialog" aria-label="${t.inlineEditSwitchConfirm}">
                <span class="ibe-confirm-text" title="${t.inlineEditSwitchConfirm}">${t.inlineEditSwitchConfirm}</span>
                <div class="ibe-confirm-actions">
                  <app-button size="xs" variant="ghost" @click="${() => this.emitSwitchStay()}">
                    ${t.inlineEditStay}
                  </app-button>
                  <app-button size="xs" variant="ghost" @click="${() => this.emitSwitchDiscard()}">
                    ${t.inlineEditDiscard}
                  </app-button>
                  <app-button size="xs" variant="primary" @click="${() => this.emitSwitchApply()}">
                    ${t.inlineEditApply}
                  </app-button>
                </div>
              </div>
            `
          : ''}

        <div class="ibe-footer">
          <div
            class="ibe-status ${this.errorMessage ? 'is-error' : isDeletePending ? 'is-warn' : ''}"
            title="${statusText}"
            role="${this.errorMessage ? 'alert' : 'status'}"
          >
            ${statusText}
          </div>
          <div class="ibe-actions">
            <app-button
              size="xs"
              variant="ghost"
              class="ibe-btn"
              @click="${() => this.emitCancel()}"
            >
              ${t.inlineEditCancel}
            </app-button>
            <app-button
              size="xs"
              variant="primary"
              class="ibe-btn"
              ?disabled="${!dirty}"
              @click="${() => this.emitApply()}"
            >
              ${t.inlineEditApply}
            </app-button>
          </div>
        </div>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'inline-block-editor': InlineBlockEditor;
  }
}
