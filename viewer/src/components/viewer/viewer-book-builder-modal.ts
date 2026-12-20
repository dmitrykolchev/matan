import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { createRef, ref } from 'lit/directives/ref.js';
import { getTranslation } from '../../i18n';
import type { SupportedLang } from '../../types';
import type { Toc } from '../../domain/toc';
import { emptyMeta, type BookMeta } from '../../domain/book-meta';
import { iconCheck } from '../common/icons';
import '../common/app-button/app-button';
import '../common/app-modal/app-modal';
import './viewer-book-builder-dialog/viewer-book-builder-dialog';
import type { BookPlan } from '../../domain/book-plan';
import type {
  BookBuilderStateDetail,
  BookBuilderTab,
  BookStructureSavedDetail,
  ViewerBookBuilderDialog,
} from './viewer-book-builder-dialog/viewer-book-builder-dialog';

// the book builder modal wrapper: the authoring dialog (toc/plan/wizard/meta
// tabs) plus the cancel/save pair. A thin wrapper: the dialog keeps its own
// state; the shell's load and save calls go through the public loadFromBook /
// saveAll methods. No baseStyles: the app-modal portal copies this component's
// styles, and the base :host geometry would squeeze the shell column (see
// viewer-meta-modal.css).
@customElement('viewer-book-builder-modal')
export class ViewerBookBuilderModal extends LitElement {
  @property() lang: SupportedLang = 'en';
  @property({ type: Boolean }) open = false;
  @property() rootPath = '';
  @property() bookKey = '';
  @property({ type: Boolean }) webLibrary = false;
  @property({ attribute: false }) toc: Toc | null = null;
  @property({ attribute: false }) meta: BookMeta = emptyMeta();
  @property({ attribute: false }) bookPlan: BookPlan | null = null;
  @property() contentsFile = '';
  @property() tocFile = '';
  @property() activeTab: BookBuilderTab = 'toc';
  @property({ type: Boolean }) canSave = false;
  @property({ type: Boolean }) busy = false;

  private dialogRef = createRef<ViewerBookBuilderDialog>();

  private emit(name: string, detail?: unknown) {
    this.dispatchEvent(new CustomEvent(name, { detail, bubbles: true, composed: true }));
  }

  /** the shell's book load, forwarded to the dialog */
  loadFromBook(): Promise<void> | void {
    return this.dialogRef.value?.loadFromBook();
  }

  /** the footer save, forwarded to the dialog */
  saveAll(): Promise<void> | void {
    return this.dialogRef.value?.saveAll();
  }

  render() {
    const t = getTranslation(this.lang);
    return html`
      <app-modal
        .open="${this.open}"
        .caption="${t.authoring.builderTitle}"
        size="xl"
        @close="${() => this.emit('builder-close')}"
      >
        <viewer-book-builder-dialog
          ${ref(this.dialogRef)}
          .rootPath="${this.rootPath}"
          .bookKey="${this.bookKey}"
          .webLibrary="${this.webLibrary}"
          .toc="${this.toc}"
          .meta="${this.meta}"
          .bookPlan="${this.bookPlan}"
          .contentsFile="${this.contentsFile}"
          .tocFile="${this.tocFile}"
          .activeTab="${this.activeTab}"
          @state-change="${(e: CustomEvent<BookBuilderStateDetail>) => this.emit('state-change', e.detail)}"
          @book-structure-saved="${(e: CustomEvent<BookStructureSavedDetail>) =>
            this.emit('book-structure-saved', e.detail)}"
          @open-chapter="${(e: CustomEvent<{ file: string }>) => this.emit('open-chapter', e.detail)}"
          @open-ai-settings="${() => this.emit('open-ai-settings')}"
        ></viewer-book-builder-dialog>
        <app-button slot="footer" size="sm" variant="secondary" @click="${() => this.emit('builder-close')}">
          ${t.viewer.cancel}
        </app-button>
        <app-button
          slot="footer"
          size="sm"
          variant="primary"
          ?disabled="${!this.canSave || this.busy}"
          @click="${() => void this.saveAll()}"
        >
          <span slot="start">${iconCheck(14)}</span>
          <span>${t.authoring.saveStructure}</span>
        </app-button>
      </app-modal>
    `;
  }
}
