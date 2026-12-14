import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { createRef, ref } from 'lit/directives/ref.js';
import { getTranslation } from '../../i18n';
import type { SupportedLang } from '../../types';
import type { BookEntry } from '../../domain/api';
import { iconPlus } from '../common/icons';
import '../common/app-button/app-button';
import '../common/app-modal/app-modal';
import './viewer-create-book-dialog/viewer-create-book-dialog';
import type {
  BookCreatedDetail,
  CreateBookStateDetail,
  ViewerCreateBookDialog,
} from './viewer-create-book-dialog/viewer-create-book-dialog';

// the create-book modal wrapper: the authoring dialog plus the cancel/submit
// pair. A thin wrapper: the dialog keeps its own state; the shell's reset and
// submit calls go through the public reset/submit methods. No baseStyles: the
// app-modal portal copies this component's styles, and the base :host geometry
// would squeeze the shell column (see viewer-meta-modal.css).
@customElement('viewer-create-book-modal')
export class ViewerCreateBookModal extends LitElement {
  @property() lang: SupportedLang = 'en';
  @property({ type: Boolean }) open = false;
  @property() booksDir = '';
  @property({ attribute: false }) books: BookEntry[] = [];
  @property({ type: Boolean }) canSubmit = false;
  @property({ type: Boolean }) busy = false;

  private dialogRef = createRef<ViewerCreateBookDialog>();

  private emit(name: string, detail?: unknown) {
    this.dispatchEvent(new CustomEvent(name, { detail, bubbles: true, composed: true }));
  }

  /** the shell's open-path reset, forwarded to the dialog */
  reset() {
    this.dialogRef.value?.reset();
  }

  /** the footer submit, forwarded to the dialog */
  submit(): Promise<void> | void {
    return this.dialogRef.value?.submit();
  }

  render() {
    const t = getTranslation(this.lang);
    return html`
      <app-modal
        .open="${this.open}"
        .caption="${t.authoring.createBookTitle}"
        size="lg"
        @close="${() => this.emit('create-close')}"
      >
        <viewer-create-book-dialog
          ${ref(this.dialogRef)}
          .booksDir="${this.booksDir}"
          .books="${this.books}"
          @state-change="${(e: CustomEvent<CreateBookStateDetail>) => this.emit('state-change', e.detail)}"
          @books-dir-updated="${(e: CustomEvent<{ root: string }>) =>
            this.emit('books-dir-updated', e.detail)}"
          @book-created="${(e: CustomEvent<BookCreatedDetail>) => this.emit('book-created', e.detail)}"
        ></viewer-create-book-dialog>
        <app-button slot="footer" size="sm" variant="secondary" @click="${() => this.emit('create-close')}">
          ${t.viewer.cancel}
        </app-button>
        <app-button
          slot="footer"
          size="sm"
          variant="primary"
          ?disabled="${!this.canSubmit || this.busy}"
          @click="${() => void this.submit()}"
        >
          <span slot="start">${iconPlus(14)}</span>
          <span>${t.authoring.createBookSubmit}</span>
        </app-button>
      </app-modal>
    `;
  }
}
