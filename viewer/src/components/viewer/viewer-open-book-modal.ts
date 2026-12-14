import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { createRef, ref } from 'lit/directives/ref.js';
import { getTranslation } from '../../i18n';
import type { SupportedLang } from '../../types';
import type { BookEntry } from '../../domain/api';
import '../common/app-button/app-button';
import '../common/app-modal/app-modal';
import './viewer-open-book-dialog';
import type { BookImportDetail, BookOpenDetail, ViewerOpenBookDialog } from './viewer-open-book-dialog';

// the open-book modal wrapper: the dialog (GitHub URL, local folder/zip, or the
// server library catalog in Web Library mode) plus the close button. A thin
// wrapper: the dialog keeps its own state; the shell's refresh call goes through
// the public refreshServerLibrary method. No baseStyles: the app-modal portal
// copies this component's styles, and the base :host geometry would squeeze the
// shell column (see viewer-meta-modal.css).
@customElement('viewer-open-book-modal')
export class ViewerOpenBookModal extends LitElement {
  @property() lang: SupportedLang = 'en';
  @property({ type: Boolean }) open = false;
  @property() booksDir = '';
  @property({ attribute: false }) books: BookEntry[] = [];
  @property({ type: Boolean }) webLibrary = false;

  private dialogRef = createRef<ViewerOpenBookDialog>();

  private emit(name: string, detail?: unknown) {
    this.dispatchEvent(new CustomEvent(name, { detail, bubbles: true, composed: true }));
  }

  /** the shell's library refresh, forwarded to the dialog */
  refreshServerLibrary(): Promise<void> | void {
    return this.dialogRef.value?.refreshServerLibrary();
  }

  /** the shell's dropped-file import, forwarded to the dialog */
  loadDroppedZip(filename: string, bytes: Uint8Array): Promise<void> | void {
    return this.dialogRef.value?.loadDroppedZip(filename, bytes);
  }

  /** the shell's zip-path open, forwarded to the dialog */
  openWithZipPath(path: string): Promise<void> | void {
    return this.dialogRef.value?.openWithZipPath(path);
  }

  render() {
    const t = getTranslation(this.lang);
    return html`
      <app-modal
        .open="${this.open}"
        .caption="${t.library.openTitle}"
        size="md"
        @close="${() => this.emit('book-close')}"
      >
        <viewer-open-book-dialog
          ${ref(this.dialogRef)}
          .booksDir="${this.booksDir}"
          .books="${this.books}"
          .webLibrary="${this.webLibrary}"
          @book-imported="${(e: CustomEvent<BookImportDetail>) => this.emit('book-imported', e.detail)}"
          @book-opened="${(e: CustomEvent<BookOpenDetail>) => this.emit('book-opened', e.detail)}"
        ></viewer-open-book-dialog>
        <app-button slot="footer" size="sm" variant="primary" @click="${() => this.emit('book-close')}">
          ${t.common.close}
        </app-button>
      </app-modal>
    `;
  }
}
