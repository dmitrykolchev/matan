import { LitElement, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { getTranslation } from '../../i18n';
import type { SupportedLang } from '../../types';
import { ensureMarkdownExtension, joinSavePath } from '../../domain/open-files';
import type { InputChangeDetail } from '../common/app-input/app-input';
import '../common/app-button/app-button';
import '../common/app-input/app-input';
import '../common/app-modal/app-modal';
import styles from './viewer-save-modal.css';

@customElement('viewer-save-modal')
export class ViewerSaveModal extends LitElement {
  @property() lang: SupportedLang = 'en';
  @property({ type: Boolean }) open = false;
  @property() fileName = '';
  @property() directory = '';
  @property({ type: Boolean }) webLibrary = false;
  @property({ type: Boolean }) canPickLocation = false;
  @property({ type: Boolean }) busy = false;

  static styles = styles;

  private emit(name: string, detail?: unknown) {
    this.dispatchEvent(new CustomEvent(name, { detail, bubbles: true, composed: true }));
  }

  private normalizedFileName(): string {
    return ensureMarkdownExtension(this.fileName, 'untitled.md');
  }

  private handlePrimarySubmit() {
    if (this.busy || !this.fileName.trim()) return;
    if (this.webLibrary) {
      if (this.canPickLocation) {
        this.emit('save-pick-location', { fileName: this.normalizedFileName() });
      } else {
        this.emit('save-download', { fileName: this.normalizedFileName() });
      }
      return;
    }
    this.emit('save-to-path', {
      directory: this.directory.trim(),
      fileName: this.normalizedFileName(),
    });
  }

  private handleKeyDown(e: KeyboardEvent) {
    if (e.key === 'Enter' && !e.shiftKey && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault();
      this.handlePrimarySubmit();
    }
  }

  render() {
    const t = getTranslation(this.lang);
    const v = t.viewer;
    const normalized = this.normalizedFileName();
    const targetPath = joinSavePath(this.directory, normalized);
    const canSave = Boolean(this.fileName.trim()) && !this.busy;

    return html`
      <app-modal
        .open="${this.open}"
        .caption="${v.saveFileTitle}"
        size="sm"
        @close="${() => this.emit('save-close')}"
      >
        <div class="save-form" @keydown="${(e: KeyboardEvent) => this.handleKeyDown(e)}">
          <app-input
            label="${v.saveFileNameLabel}"
            .value="${this.fileName}"
            placeholder="${v.saveFileNamePlaceholder}"
            ?disabled="${this.busy}"
            @input="${(e: CustomEvent<InputChangeDetail>) =>
              this.emit('save-file-name', { value: e.detail.value })}"
            @change="${(e: CustomEvent<InputChangeDetail>) =>
              this.emit('save-file-name', { value: e.detail.value })}"
          ></app-input>

          ${this.webLibrary
            ? html`<p class="save-hint">${v.saveWebHint}</p>`
            : html`
                <app-input
                  label="${v.saveDirectoryLabel}"
                  .value="${this.directory}"
                  placeholder="${v.saveDirectoryPlaceholder}"
                  ?disabled="${this.busy}"
                  @input="${(e: CustomEvent<InputChangeDetail>) =>
                    this.emit('save-directory', { value: e.detail.value })}"
                  @change="${(e: CustomEvent<InputChangeDetail>) =>
                    this.emit('save-directory', { value: e.detail.value })}"
                ></app-input>
                <div class="save-preview">
                  <span class="save-preview-label">${v.savePreviewPath}</span>
                  <span class="save-preview-path">${targetPath}</span>
                </div>
              `}
        </div>

        <app-button
          slot="footer"
          size="sm"
          variant="secondary"
          ?disabled="${this.busy}"
          @click="${() => this.emit('save-close')}"
        >
          ${v.cancel}
        </app-button>

        ${this.canPickLocation
          ? html`
              <app-button
                slot="footer"
                size="sm"
                variant="${this.webLibrary ? 'primary' : 'secondary'}"
                ?disabled="${!canSave}"
                @click="${() => this.emit('save-pick-location', { fileName: normalized })}"
              >
                ${v.saveChooseLocation}
              </app-button>
            `
          : nothing}

        <app-button
          slot="footer"
          size="sm"
          variant="${this.webLibrary && !this.canPickLocation ? 'primary' : 'secondary'}"
          ?disabled="${!canSave}"
          @click="${() => this.emit('save-download', { fileName: normalized })}"
        >
          ${v.saveDownload}
        </app-button>

        ${!this.webLibrary
          ? html`
              <app-button
                slot="footer"
                size="sm"
                variant="primary"
                ?disabled="${!canSave}"
                @click="${() =>
                  this.emit('save-to-path', {
                    directory: this.directory.trim(),
                    fileName: normalized,
                  })}"
              >
                ${v.saveConfirm}
              </app-button>
            `
          : nothing}
      </app-modal>
    `;
  }
}
