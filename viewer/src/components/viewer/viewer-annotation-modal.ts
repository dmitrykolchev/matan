import { LitElement, html, type TemplateResult } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { createRef, ref } from 'lit/directives/ref.js';
import { getTranslation, type TranslationType } from '../../i18n';
import type { SupportedLang } from '../../types';
import type { AnnotationAnchorRequest, AnnotationCategory } from '../../domain/annotations';
import { iconCheck, iconHelpCircle, iconMessageSquare, iconStar, iconTrash } from '../common/icons';
import '../common/app-button/app-button';
import '../common/app-modal/app-modal';
import '../common/app-markdown/app-markdown';
import styles from './viewer-annotation-modal.css';

// the annotation composer state: the shell keeps it (openAnnotationComposer /
// openAnnotationEditor build it, saveAnnotationModal persists it)
export interface AnnotationModalState {
  editingId: string | null;
  anchor: AnnotationAnchorRequest;
  category: AnnotationCategory;
  markdown: string;
  tab: 'write' | 'preview';
}

// the annotation composer modal: the anchor context, the category picker, the
// write/preview tabs and the markdown composer. A dumb renderer over the shell
// state (the modal object and the known ref keys are props); reader intents go
// up as events — the shell keeps the persistence (saveAnnotationModal /
// deleteAnnotation). The composer textarea lives here: focusComposer and
// insertSnippet are public for the shell's open/snippet paths (the shell used to
// hold the textarea ref itself). No baseStyles: the app-modal portal copies this
// component's styles, and the base :host geometry would squeeze the shell
// column (see viewer-meta-modal.css).
@customElement('viewer-annotation-modal')
export class ViewerAnnotationModal extends LitElement {
  @property() lang: SupportedLang = 'en';
  @property({ attribute: false }) modal: AnnotationModalState | null = null;
  @property({ attribute: false }) knownRefs: Set<string> = new Set();

  private taRef = createRef<HTMLTextAreaElement>();

  static styles = styles;

  private emit(name: string, detail?: unknown) {
    this.dispatchEvent(new CustomEvent(name, { detail, bubbles: true, composed: true }));
  }

  /** focus the composer; with `atEnd` put the caret at the end of the text */
  focusComposer(atEnd = false) {
    requestAnimationFrame(() => {
      const ta = this.taRef.value;
      if (!ta) return;
      ta.focus();
      if (atEnd) ta.setSelectionRange(ta.value.length, ta.value.length);
    });
  }

  /** wrap the current selection (or the placeholder) with a snippet, keep the selection */
  insertSnippet(prefix: string, suffix = '', placeholder = '') {
    const ta = this.taRef.value;
    if (!ta) {
      const base = this.modal?.markdown ?? '';
      this.emit('ann-markdown', { value: `${base}${prefix}${placeholder}${suffix}` });
      return;
    }
    const start = ta.selectionStart ?? ta.value.length;
    const end = ta.selectionEnd ?? ta.value.length;
    const selected = ta.value.slice(start, end) || placeholder;
    const nextValue = `${ta.value.slice(0, start)}${prefix}${selected}${suffix}${ta.value.slice(end)}`;
    this.emit('ann-markdown', { value: nextValue });
    requestAnimationFrame(() => {
      ta.focus();
      const selStart = start + prefix.length;
      ta.setSelectionRange(selStart, selStart + selected.length);
    });
  }

  render() {
    const t = getTranslation(this.lang);
    const modal = this.modal;
    // one stable template: while the dialog is open app-modal lives in the
    // portal (outside this shadow root), so swapping the template on close
    // would mount a fresh element and leave the portal copy open — the dialog
    // would stay on screen after Cancel/Save. The body and footer are
    // conditional parts of the same template instead.
    return html`
      <app-modal
        .open="${Boolean(modal)}"
        .caption="${modal ? (modal.editingId ? t.viewer.annotationModalEdit : t.viewer.annotationModalCreate) : ''}"
        size="md"
        @close="${() => this.emit('ann-close')}"
      >
        ${modal ? this.renderBody(modal, t) : ''}
        ${modal?.editingId
          ? html`
              <app-button
                slot="footer"
                size="sm"
                variant="danger"
                @click="${() => this.emit('ann-delete', { id: modal.editingId as string })}"
              >
                <span slot="start">${iconTrash(14)}</span>
                <span>${t.viewer.annotationDelete}</span>
              </app-button>
            `
          : ''}
        ${modal
          ? html`
              <app-button slot="footer" size="sm" variant="secondary" @click="${() => this.emit('ann-close')}">
                ${t.viewer.cancel}
              </app-button>
              <app-button
                slot="footer"
                size="sm"
                variant="primary"
                ?disabled="${!modal.markdown.trim()}"
                @click="${() => this.emit('ann-save')}"
              >
                <span slot="start">${iconCheck(14)}</span>
                <span>${t.viewer.annotationSave}</span>
              </app-button>
            `
          : ''}
      </app-modal>
    `;
  }

  private renderBody(modal: AnnotationModalState, t: TranslationType): TemplateResult {
    const isPhrase = modal.anchor.targetType === 'phrase';
    const contextText = isPhrase && modal.anchor.phrase ? `«${modal.anchor.phrase}»` : modal.anchor.blockSnippet;

    return html`
        <div class="ann-modal">
          <div class="ann-modal-context">
            <div class="ann-modal-meta">
              <span>${isPhrase ? t.viewer.annotationTargetPhrase : t.viewer.annotationTargetParagraph} · ${t.viewer.lineShort}${modal.anchor.blockLine}</span>
            </div>
            ${contextText
              ? html`<div class="ann-modal-quote ${isPhrase ? 'is-phrase' : ''}">${contextText}</div>`
              : ''}
          </div>

          <div class="ann-cat-picker" role="group" aria-label="${t.viewer.annotationCategoryLabel}">
            ${(['note', 'important', 'question'] as const).map(
              (cat) => html`
                <button
                  type="button"
                  class="ann-cat-btn is-cat-${cat} ${modal.category === cat ? 'is-active' : ''}"
                  @click="${() => this.emit('ann-category', { category: cat })}"
                >
                  ${this.categoryIcon(cat, 13)}
                  <span>${this.categoryLabel(cat)}</span>
                </button>
              `
            )}
          </div>

          <div class="ann-modal-tabs" role="tablist">
            <button
              type="button"
              role="tab"
              class="ann-modal-tab ${modal.tab === 'write' ? 'is-active' : ''}"
              aria-selected="${modal.tab === 'write' ? 'true' : 'false'}"
              @click="${() => {
                this.emit('ann-tab', { tab: 'write' });
                requestAnimationFrame(() => this.taRef.value?.focus());
              }}"
            >
              ${t.viewer.annotationTabWrite}
            </button>
            <button
              type="button"
              role="tab"
              class="ann-modal-tab ${modal.tab === 'preview' ? 'is-active' : ''}"
              aria-selected="${modal.tab === 'preview' ? 'true' : 'false'}"
              @click="${() => this.emit('ann-tab', { tab: 'preview' })}"
            >
              ${t.viewer.annotationTabPreview}
            </button>
          </div>

          ${modal.tab === 'write'
            ? html`
                <div class="ann-modal-tools">
                  <button
                    type="button"
                    class="ann-fmt-btn"
                    @click="${() => this.insertSnippet('**', '**', t.viewer.composerBoldText)}"
                  >B</button>
                  <button
                    type="button"
                    class="ann-fmt-btn"
                    @click="${() => this.insertSnippet('*', '*', t.viewer.composerItalicText)}"
                  ><em>I</em></button>
                  <button
                    type="button"
                    class="ann-fmt-btn mono"
                    @click="${() => this.insertSnippet('$', '$', 'x')}"
                  >$…$</button>
                  <button
                    type="button"
                    class="ann-fmt-btn mono"
                    @click="${() => this.insertSnippet('\n$$\n', '\n$$\n', 'f(x)')}"
                  >$$…$$</button>
                  <button
                    type="button"
                    class="ann-fmt-btn mono"
                    @click="${() => this.insertSnippet('`', '`', t.viewer.composerCodeText)}"
                  >${t.viewer.composerCodeLabel}</button>
                  <button
                    type="button"
                    class="ann-fmt-btn"
                    @click="${() => this.insertSnippet('\n- ', '', t.viewer.composerListText)}"
                  >${t.viewer.composerListLabel}</button>
                </div>
                <textarea
                  ${ref(this.taRef)}
                  class="ann-composer-textarea"
                  rows="6"
                  .value="${modal.markdown}"
                  placeholder="${t.viewer.annotationPlaceholder}"
                  @input="${(e: InputEvent) =>
                    this.emit('ann-markdown', { value: (e.target as HTMLTextAreaElement).value })}"
                  @keydown="${(e: KeyboardEvent) => {
                    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                      e.preventDefault();
                      this.emit('ann-save');
                    }
                  }}"
                ></textarea>
                <div class="ann-modal-hint">${t.viewer.annotationMarkdownHint}</div>
              `
            : html`
                <div class="ann-modal-preview">
                  ${modal.markdown.trim()
                    ? html`<app-markdown .content="${modal.markdown}" .knownRefs="${this.knownRefs}"></app-markdown>`
                    : html`<div class="ann-modal-preview-empty">${t.viewer.annotationPreviewEmpty}</div>`}
                </div>
              `}
        </div>
    `;
  }

  private categoryIcon(cat: AnnotationCategory, size = 12) {
    if (cat === 'important') return iconStar(size);
    if (cat === 'question') return iconHelpCircle(size);
    return iconMessageSquare(size);
  }

  private categoryLabel(cat: AnnotationCategory): string {
    const t = getTranslation(this.lang);
    if (cat === 'important') return t.markdown.categoryImportant;
    if (cat === 'question') return t.markdown.categoryQuestion;
    return t.markdown.categoryNote;
  }
}
