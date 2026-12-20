import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { getTranslation } from '../../i18n';
import type { SupportedLang } from '../../types';
import { isTauri } from '../../domain/api';
import type { BookMeta } from '../../domain/book-meta';
import type { BookTile } from '../../domain/library-tiles';
import { hasMeta } from '../../domain/library-tiles';
import { isLocalZipWebRoot } from '../../domain/web-library-storage';
import { iconCheck, iconEdit, iconFolderOpen, iconLayers, iconZoomIn } from '../common/icons';
import type { InputChangeDetail } from '../common/app-input/app-input';
import '../common/app-button/app-button';
import '../common/app-input/app-input';
import '../common/app-modal/app-modal';
import styles from './viewer-meta-modal.css';

// the intent payloads of the edit form: a scalar draft field and a comma-list
// text field (authors/categories/tags live as text in the shell state)
export interface MetaFieldChangeDetail {
  field: 'title' | 'subtitle' | 'edition' | 'language' | 'version' | 'license' | 'description';
  value: string;
}

export interface MetaListChangeDetail {
  field: 'authors' | 'categories' | 'tags';
  value: string;
}

// the metadata modal of a library tile: inspect the book.yaml fields and jump to
// the folder, or edit the fields in place. A dumb renderer over the shell state
// (the tile, the draft fields and the flags are props); every reader intent goes
// up as an event. The app-modal wrapper lives inside the component shadow root,
// so the portal copies this component's styles into the portal — the .meta-*
// rules travel with the markup.
@customElement('viewer-meta-modal')
export class ViewerMetaModal extends LitElement {
  @property() lang: SupportedLang = 'en';
  @property({ type: Boolean }) open = false;
  @property({ attribute: false }) tile: BookTile | null = null;
  @property({ type: Boolean }) editMode = false;
  @property({ attribute: false }) draft: BookMeta | null = null;
  @property() authorsText = '';
  @property() categoriesText = '';
  @property() tagsText = '';
  @property({ type: Boolean }) saving = false;
  @property({ type: Boolean }) webLibrary = false;
  @property() rootPath = '';

  static styles = styles;

  private emit(name: string, detail?: unknown) {
    this.dispatchEvent(new CustomEvent(name, { detail, bubbles: true, composed: true }));
  }

  render() {
    const t = getTranslation(this.lang);
    const tile = this.tile;
    const draft = this.draft;
    return html`
      <app-modal
        .open="${this.open}"
        .caption="${t.library.metaTitle}"
        size="md"
        @close="${() => this.emit('meta-close')}"
      >
        ${tile && draft
          ? this.editMode
            ? html`
                <div class="meta-edit-form">
                  <app-input
                    label="${t.library.metaTitleLabel}"
                    .value="${draft.title}"
                    @change="${(e: CustomEvent<InputChangeDetail>) =>
                      this.emit('meta-field', { field: 'title', value: e.detail.value })}"
                  ></app-input>
                  <app-input
                    label="${t.library.metaSubtitle}"
                    .value="${draft.subtitle}"
                    @change="${(e: CustomEvent<InputChangeDetail>) =>
                      this.emit('meta-field', { field: 'subtitle', value: e.detail.value })}"
                  ></app-input>
                  <app-input
                    label="${t.library.metaAuthors}"
                    .value="${this.authorsText}"
                    placeholder="${t.library.metaAuthorsHint}"
                    @change="${(e: CustomEvent<InputChangeDetail>) =>
                      this.emit('meta-list', { field: 'authors', value: e.detail.value })}"
                  ></app-input>
                  <div class="meta-edit-row">
                    <app-input
                      label="${t.library.metaCategories}"
                      .value="${this.categoriesText}"
                      placeholder="${t.library.metaListHint}"
                      @change="${(e: CustomEvent<InputChangeDetail>) =>
                        this.emit('meta-list', { field: 'categories', value: e.detail.value })}"
                    ></app-input>
                    <app-input
                      label="${t.library.metaTags}"
                      .value="${this.tagsText}"
                      placeholder="${t.library.metaListHint}"
                      @change="${(e: CustomEvent<InputChangeDetail>) =>
                        this.emit('meta-list', { field: 'tags', value: e.detail.value })}"
                    ></app-input>
                  </div>
                  <div class="meta-edit-row">
                    <app-input
                      label="${t.library.metaEdition}"
                      .value="${draft.edition}"
                      @change="${(e: CustomEvent<InputChangeDetail>) =>
                        this.emit('meta-field', { field: 'edition', value: e.detail.value })}"
                    ></app-input>
                    <app-input
                      label="${t.library.metaLanguage}"
                      .value="${draft.language}"
                      placeholder="ru / en"
                      @change="${(e: CustomEvent<InputChangeDetail>) =>
                        this.emit('meta-field', { field: 'language', value: e.detail.value })}"
                    ></app-input>
                  </div>
                  <div class="meta-edit-row">
                    <app-input
                      label="${t.library.metaVersion}"
                      .value="${draft.version}"
                      @change="${(e: CustomEvent<InputChangeDetail>) =>
                        this.emit('meta-field', { field: 'version', value: e.detail.value })}"
                    ></app-input>
                    <app-input
                      label="${t.library.metaLicense}"
                      .value="${draft.license}"
                      @change="${(e: CustomEvent<InputChangeDetail>) =>
                        this.emit('meta-field', { field: 'license', value: e.detail.value })}"
                    ></app-input>
                  </div>
                  <label class="meta-field-label">
                    <span>${t.library.metaDescription}</span>
                    <textarea
                      class="meta-textarea"
                      rows="3"
                      .value="${draft.description}"
                      @input="${(e: InputEvent) =>
                        this.emit('meta-field', {
                          field: 'description',
                          value: (e.target as HTMLTextAreaElement).value,
                        })}"
                    ></textarea>
                  </label>
                </div>
              `
            : html`
                <div class="meta-card">
                  ${tile.cover
                    ? html`
                        <button
                          type="button"
                          class="meta-cover"
                          style="background-image: url(${tile.cover})"
                          aria-label="${t.library.zoomCover}"
                          title="${t.library.zoomCover}"
                          @click="${() =>
                            this.emit('preview-cover', {
                              src: tile.cover,
                              alt: tile.meta.title || tile.title || tile.name,
                            })}"
                        >
                          <span class="meta-cover-zoom" aria-hidden="true">${iconZoomIn(16)}</span>
                        </button>
                      `
                    : ''}
                  <div class="meta-body">
                    ${hasMeta(tile)
                      ? ''
                      : html`<div class="meta-missing-hint">${t.library.noMeta}</div>`}
                    <dl class="meta-list">
                      <dt>${t.library.metaTitleLabel}</dt>
                      <dd>${tile.meta.title || tile.title || tile.name}</dd>
                      ${tile.meta.subtitle
                        ? html`<dt>${t.library.metaSubtitle}</dt><dd>${tile.meta.subtitle}</dd>`
                        : ''}
                      ${tile.meta.authors.length
                        ? html`<dt>${t.library.metaAuthors}</dt><dd>${tile.meta.authors.join(', ')}</dd>`
                        : ''}
                      ${tile.meta.edition
                        ? html`<dt>${t.library.metaEdition}</dt><dd>${tile.meta.edition}</dd>`
                        : ''}
                      ${tile.meta.description
                        ? html`<dt>${t.library.metaDescription}</dt><dd>${tile.meta.description}</dd>`
                        : ''}
                      ${tile.meta.categories.length
                        ? html`<dt>${t.library.metaCategories}</dt><dd>${tile.meta.categories.join(', ')}</dd>`
                        : ''}
                      ${tile.meta.tags.length
                        ? html`<dt>${t.library.metaTags}</dt><dd>${tile.meta.tags.join(', ')}</dd>`
                        : ''}
                      ${tile.meta.language
                        ? html`<dt>${t.library.metaLanguage}</dt><dd>${tile.meta.language}</dd>`
                        : ''}
                      ${tile.meta.license
                        ? html`<dt>${t.library.metaLicense}</dt><dd>${tile.meta.license}</dd>`
                        : ''}
                      ${tile.meta.version
                        ? html`<dt>${t.library.metaVersion}</dt><dd>${tile.meta.version}</dd>`
                        : ''}
                      ${tile.meta.updated
                        ? html`<dt>${t.library.metaUpdated}</dt><dd>${tile.meta.updated}</dd>`
                        : ''}
                      <dt>${t.library.metaChapters}</dt>
                      <dd>${tile.chapters}</dd>
                      ${tile.meta.cover
                        ? html`<dt>${t.library.metaCover}</dt><dd>${tile.meta.cover}</dd>`
                        : ''}
                      <dt>${t.library.metaFolder}</dt>
                      <dd>${this.webLibrary ? (isLocalZipWebRoot(tile.root) ? t.webLibrary.metaSourceLocalZip : t.webLibrary.metaSourceServer) : tile.root}</dd>
                    </dl>
                  </div>
                </div>
              `
          : ''}
        ${isTauri() && tile
          ? html`
              <app-button
                slot="footer"
                size="sm"
                variant="secondary"
                @click="${() => this.emit('meta-reveal')}"
              >
                <span slot="start">${iconFolderOpen(14)}</span>
                <span>${t.library.revealFolder}</span>
              </app-button>
            `
          : ''}
        ${this.editMode && !this.webLibrary
          ? html`
              <app-button
                slot="footer"
                size="sm"
                variant="secondary"
                @click="${() => this.emit('meta-cancel')}"
              >
                ${t.library.metaCancel}
              </app-button>
              <app-button
                slot="footer"
                size="sm"
                variant="primary"
                ?disabled="${this.saving}"
                @click="${() => this.emit('meta-save')}"
              >
                <span slot="start">${iconCheck(14)}</span>
                <span>${t.library.metaSave}</span>
              </app-button>
            `
          : html`
              ${!this.webLibrary && tile && (tile.current || tile.root === this.rootPath)
                ? html`
                    <app-button
                      slot="footer"
                      size="sm"
                      variant="secondary"
                      @click="${() => this.emit('meta-builder')}"
                    >
                      <span slot="start">${iconLayers(14)}</span>
                      <span>${t.authoring.builderShortTitle}</span>
                    </app-button>
                  `
                : ''}
              ${this.webLibrary
                ? ''
                : html`
                    <app-button
                      slot="footer"
                      size="sm"
                      variant="secondary"
                      @click="${() => this.emit('meta-edit')}"
                    >
                      <span slot="start">${iconEdit(14)}</span>
                      <span>${t.library.metaEdit}</span>
                    </app-button>
                  `}
              <app-button
                slot="footer"
                size="sm"
                variant="primary"
                @click="${() => this.emit('meta-close')}"
              >
                ${t.common.close}
              </app-button>
            `}
      </app-modal>
    `;
  }
}
