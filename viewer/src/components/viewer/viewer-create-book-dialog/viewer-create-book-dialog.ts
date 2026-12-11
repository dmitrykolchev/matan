import { LitElement, html } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { createRef, ref } from 'lit/directives/ref.js';
import { store } from '../../../state/store';
import { getTranslation } from '../../../i18n';
import { chooseBooksDir, isTauri, saveBook, setBooksDir } from '../../../domain/api';
import type { BookEntry } from '../../../domain/api';
import { emptyMeta, type BookMeta } from '../../../domain/book-meta';
import type { Toc, TocChapter, TocPart } from '../../../domain/toc';
import {
  buildNewBookFiles,
  getNewBookPresets,
  sanitizeChapterPath,
  slugifyFolderName,
  suggestChapterLabel,
  suggestNextChapterFile,
  suggestPartLabel,
} from '../../../domain/book-authoring';
import type { InputChangeDetail } from '../../common/app-input/app-input';
import type { CheckboxChangeDetail } from '../../common/app-checkbox/app-checkbox';
import {
  iconAlertTriangle,
  iconFolder,
  iconImage,
  iconPlus,
  iconTrash,
  iconUpload,
  iconX,
} from '../../common/icons';
import '../../common/app-button/app-button';
import '../../common/app-checkbox/app-checkbox';
import '../../common/app-input/app-input';
import styles from './viewer-create-book-dialog.css';

export interface BookCreatedDetail {
  root: string;
  name: string;
  openSplit: boolean;
  written: number;
}

export interface CreateBookStateDetail {
  canSubmit: boolean;
  busy: boolean;
}

function cloneParts(parts: TocPart[]): TocPart[] {
  return parts.map((p) => ({
    label: p.label,
    chapters: p.chapters.map((c) => ({
      ...c,
      sections: c.sections.map((s) => ({ ...s })),
    })),
  }));
}

/**
 * «Создать новую книгу» — wizard for scaffolding a complete textbook project
 * inside the library folder: book.yaml metadata + cover, toc.yaml + contents.md,
 * and initial chapter markdown files.
 */
@customElement('viewer-create-book-dialog')
export class ViewerCreateBookDialog extends LitElement {
  @property({ type: String }) booksDir = '';
  @property({ type: Array }) books: BookEntry[] = [];

  @state() private currentLang = store.customization.language;
  @state() private bookTitle = '';
  @state() private folderName = '';
  @state() private folderTouched = false;
  @state() private subtitle = '';
  @state() private authorsText = '';
  @state() private categoriesText = '';
  @state() private tagsText = '';
  @state() private bookLanguage: string = store.customization.language;
  @state() private version = '1.0';
  @state() private license = '';
  @state() private description = '';
  @state() private presetId: 'course' | 'reference' | 'blank' = 'course';
  @state() private parts: TocPart[] = cloneParts(
    getNewBookPresets(store.customization.language)[0].parts
  );
  @state() private coverPreviewUrl = '';
  @state() private coverFile: { ext: string; base64: string } | null = null;
  @state() private openInSplit = true;
  @state() private booksDirDraft = '';
  @state() private busy = false;
  @state() private error = '';

  private coverInputRef = createRef<HTMLInputElement>();
  private unsubscribe?: () => void;
  private lastEmittedState = '';

  static styles = styles;

  connectedCallback() {
    super.connectedCallback();
    this.currentLang = store.customization.language;
    this.unsubscribe = store.subscribe(() => {
      this.currentLang = store.customization.language;
    });
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    if (this.unsubscribe) this.unsubscribe();
  }

  protected updated() {
    this.emitDialogState();
  }

  private get t() {
    return getTranslation(this.currentLang);
  }

  public get canSubmit(): boolean {
    if (!this.booksDir.trim()) return false;
    if (!this.bookTitle.trim()) return false;
    if (!this.folderName.trim()) return false;
    const validChapters = this.parts.some((p) =>
      p.chapters.some((c) => Boolean(sanitizeChapterPath(c.file)))
    );
    return validChapters;
  }

  public reset() {
    const lang = store.customization.language;
    this.currentLang = lang;
    this.bookTitle = '';
    this.folderName = '';
    this.folderTouched = false;
    this.subtitle = '';
    this.authorsText = '';
    this.categoriesText = '';
    this.tagsText = '';
    this.bookLanguage = lang;
    this.version = '1.0';
    this.license = '';
    this.description = '';
    this.presetId = 'course';
    const presets = getNewBookPresets(lang);
    this.parts = cloneParts(presets[0].parts);
    this.coverPreviewUrl = '';
    this.coverFile = null;
    this.openInSplit = true;
    this.booksDirDraft = '';
    this.busy = false;
    this.error = '';
    this.emitDialogState();
  }

  private emitDialogState() {
    const canSubmit = this.canSubmit;
    const key = `${canSubmit}:${this.busy}`;
    if (key === this.lastEmittedState) return;
    this.lastEmittedState = key;
    this.dispatchEvent(
      new CustomEvent<CreateBookStateDetail>('state-change', {
        detail: { canSubmit, busy: this.busy },
        bubbles: true,
        composed: true,
      })
    );
  }

  private handleTitleInput(value: string) {
    this.bookTitle = value;
    this.error = '';
    if (!this.folderTouched) {
      this.folderName = value.trim() ? slugifyFolderName(value) : '';
    }
  }

  private handleFolderInput(value: string) {
    this.folderTouched = value.trim().length > 0;
    this.folderName = value.replace(/[\\/:*?"<>|]/g, '-');
    this.error = '';
  }

  private selectPreset(id: 'course' | 'reference' | 'blank') {
    this.presetId = id;
    const preset = getNewBookPresets(this.currentLang).find((p) => p.id === id);
    if (preset) this.parts = cloneParts(preset.parts);
  }

  private async pickBooksDirNative() {
    const dir = await chooseBooksDir();
    if (!dir) return;
    this.booksDir = dir;
    this.dispatchEvent(
      new CustomEvent<{ root: string }>('books-dir-updated', {
        detail: { root: dir },
        bubbles: true,
        composed: true,
      })
    );
  }

  private async saveBooksDirDraft() {
    const path = this.booksDirDraft.trim();
    if (!path) return;
    const res = await setBooksDir(path);
    if (res.ok && res.root) {
      this.booksDir = res.root;
      this.error = '';
      this.dispatchEvent(
        new CustomEvent<{ root: string }>('books-dir-updated', {
          detail: { root: res.root },
          bubbles: true,
          composed: true,
        })
      );
    } else {
      this.error = res.message || this.t.authoring.needBooksDir;
    }
  }

  private async handleCoverPick(e: Event) {
    const input = e.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';
    if (!file) return;
    const extMatch = file.name.toLowerCase().match(/\.([a-z0-9]+)$/);
    const ext = extMatch ? extMatch[1] : 'png';
    const buf = await file.arrayBuffer();
    const bytes = new Uint8Array(buf);
    let binary = '';
    const chunk = 0x8000;
    for (let i = 0; i < bytes.length; i += chunk) {
      binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
    }
    const base64 = btoa(binary);
    const mime = file.type || (ext === 'svg' ? 'image/svg+xml' : `image/${ext === 'jpg' ? 'jpeg' : ext}`);
    this.coverFile = { ext, base64 };
    this.coverPreviewUrl = `data:${mime};base64,${base64}`;
  }

  private updatePartLabel(pIdx: number, value: string) {
    this.parts = this.parts.map((part, idx) =>
      idx === pIdx ? { ...part, label: value } : part
    );
  }

  private addPart() {
    const nextIdx = this.parts.length + 1;
    const nextFile = suggestNextChapterFile(this.parts);
    const totalChapters = this.parts.reduce((sum, p) => sum + p.chapters.length, 0) + 1;
    const newChapter: TocChapter = {
      id: `ch-${totalChapters}`,
      label: suggestChapterLabel(totalChapters, this.currentLang),
      file: nextFile,
      sections: [],
    };
    this.parts = [
      ...this.parts,
      {
        label: suggestPartLabel(nextIdx, this.currentLang),
        chapters: [newChapter],
      },
    ];
  }

  private removePart(pIdx: number) {
    this.parts = this.parts.filter((_, idx) => idx !== pIdx);
  }

  private addChapter(pIdx: number) {
    const nextFile = suggestNextChapterFile(this.parts);
    const totalChapters = this.parts.reduce((sum, p) => sum + p.chapters.length, 0) + 1;
    const ch: TocChapter = {
      id: `ch-${totalChapters}`,
      label: suggestChapterLabel(totalChapters, this.currentLang),
      file: nextFile,
      sections: [],
    };
    this.parts = this.parts.map((part, idx) =>
      idx === pIdx ? { ...part, chapters: [...part.chapters, ch] } : part
    );
  }

  private updateChapter(pIdx: number, cIdx: number, patch: Partial<TocChapter>) {
    this.parts = this.parts.map((part, idx) =>
      idx === pIdx
        ? {
            ...part,
            chapters: part.chapters.map((ch, j) => (j === cIdx ? { ...ch, ...patch } : ch)),
          }
        : part
    );
  }

  private removeChapter(pIdx: number, cIdx: number) {
    this.parts = this.parts.map((part, idx) =>
      idx === pIdx
        ? { ...part, chapters: part.chapters.filter((_, j) => j !== cIdx) }
        : part
    );
  }

  public async submit(): Promise<void> {
    if (this.busy) return;
    const a = this.t.authoring;
    if (!this.booksDir.trim()) {
      this.error = a.needBooksDir;
      return;
    }
    const cleanTitle = this.bookTitle.trim();
    const cleanFolder = (this.folderName.trim() || slugifyFolderName(cleanTitle)).replace(
      /[\\/:*?"<>|]/g,
      '-'
    );
    if (!cleanTitle || !cleanFolder) {
      this.error = a.validationNoChapters;
      return;
    }

    const hasChapters = this.parts.some((p) =>
      p.chapters.some((c) => Boolean(sanitizeChapterPath(c.file)))
    );
    if (!hasChapters) {
      this.error = a.validationNoChapters;
      return;
    }

    this.busy = true;
    this.error = '';
    try {
      const authors = this.authorsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      const categories = this.categoriesText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      const tags = this.tagsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      const meta: BookMeta = {
        ...emptyMeta(),
        title: cleanTitle,
        subtitle: this.subtitle.trim(),
        authors,
        categories,
        tags,
        language: this.bookLanguage.trim(),
        version: this.version.trim(),
        license: this.license.trim(),
        description: this.description.trim(),
        updated: new Date().toISOString().slice(0, 10),
      };
      const toc: Toc = {
        title: cleanTitle,
        parts: this.parts,
      };
      const files = buildNewBookFiles({
        meta,
        toc,
        coverFile: this.coverFile,
        lang: this.currentLang,
      });
      const res = await saveBook(cleanFolder, files);
      if (!res.ok || !res.root) {
        this.error = a.createBookFail.replace('{error}', res.message || 'save failed');
        return;
      }
      this.dispatchEvent(
        new CustomEvent<BookCreatedDetail>('book-created', {
          detail: {
            root: res.root,
            name: res.name ?? cleanFolder,
            openSplit: this.openInSplit,
            written: res.written ?? files.length,
          },
          bubbles: true,
          composed: true,
        })
      );
    } catch (e) {
      this.error = a.createBookFail.replace(
        '{error}',
        e instanceof Error ? e.message : String(e)
      );
    } finally {
      this.busy = false;
    }
  }

  render() {
    const t = this.t;
    const a = t.authoring;
    const l = t.library;
    const cleanFolder = this.folderName.trim();
    const existingFolder = Boolean(
      cleanFolder && this.books.some((b) => b.name === cleanFolder)
    );
    const monogram = (this.bookTitle.trim() || this.folderName.trim() || 'M')
      .slice(0, 1)
      .toUpperCase();

    return html`
      <div class="dialog">
        ${!this.booksDir.trim()
          ? html`
              <div class="books-dir-banner">
                <div class="books-dir-msg">
                  <span class="books-dir-icon">${iconAlertTriangle(16)}</span>
                  <span>${a.needBooksDir}</span>
                </div>
                <div class="books-dir-row">
                  ${isTauri()
                    ? html`
                        <app-button
                          size="sm"
                          variant="outline"
                          @click="${() => void this.pickBooksDirNative()}"
                        >
                          <span slot="start">${iconFolder(14)}</span>
                          <span>${l.chooseFolder}</span>
                        </app-button>
                      `
                    : html`
                        <app-input
                          size="sm"
                          placeholder="${l.folderPlaceholder}"
                          .value="${this.booksDirDraft}"
                          @input="${(e: CustomEvent<InputChangeDetail>) =>
                            (this.booksDirDraft = e.detail.value)}"
                        ></app-input>
                        <app-button
                          size="sm"
                          variant="secondary"
                          ?disabled="${!this.booksDirDraft.trim()}"
                          @click="${() => void this.saveBooksDirDraft()}"
                        >
                          ${l.metaSave}
                        </app-button>
                      `}
                </div>
              </div>
            `
          : ''}

        <div class="meta-grid">
          <div class="meta-fields">
            <div class="row-2">
              <app-input
                label="${l.metaTitleLabel}"
                required
                placeholder="${a.partLabelPlaceholder.replace(/Part I.*|Часть I.*/, '') || 'Математический анализ'}"
                .value="${this.bookTitle}"
                @input="${(e: CustomEvent<InputChangeDetail>) => this.handleTitleInput(e.detail.value)}"
              ></app-input>
              <app-input
                label="${a.folderName}"
                required
                helper="${a.folderNameHint}"
                placeholder="linear-algebra"
                .value="${this.folderName}"
                @input="${(e: CustomEvent<InputChangeDetail>) => this.handleFolderInput(e.detail.value)}"
              ></app-input>
            </div>
            <div class="row-2">
              <app-input
                label="${l.metaSubtitle}"
                .value="${this.subtitle}"
                @input="${(e: CustomEvent<InputChangeDetail>) => (this.subtitle = e.detail.value)}"
              ></app-input>
              <app-input
                label="${l.metaAuthors}"
                placeholder="${l.metaAuthorsHint}"
                .value="${this.authorsText}"
                @input="${(e: CustomEvent<InputChangeDetail>) => (this.authorsText = e.detail.value)}"
              ></app-input>
            </div>
            <div class="row-2">
              <app-input
                label="${l.metaCategories}"
                placeholder="${l.metaListHint}"
                .value="${this.categoriesText}"
                @input="${(e: CustomEvent<InputChangeDetail>) =>
                  (this.categoriesText = e.detail.value)}"
              ></app-input>
              <app-input
                label="${l.metaTags}"
                placeholder="${l.metaListHint}"
                .value="${this.tagsText}"
                @input="${(e: CustomEvent<InputChangeDetail>) =>
                  (this.tagsText = e.detail.value)}"
              ></app-input>
            </div>
            <div class="row-3">
              <app-input
                label="${l.metaLanguage}"
                placeholder="ru / en"
                .value="${this.bookLanguage}"
                @input="${(e: CustomEvent<InputChangeDetail>) => (this.bookLanguage = e.detail.value)}"
              ></app-input>
              <app-input
                label="${l.metaVersion}"
                placeholder="1.0"
                .value="${this.version}"
                @input="${(e: CustomEvent<InputChangeDetail>) => (this.version = e.detail.value)}"
              ></app-input>
              <app-input
                label="${l.metaLicense}"
                placeholder="CC BY 4.0"
                .value="${this.license}"
                @input="${(e: CustomEvent<InputChangeDetail>) => (this.license = e.detail.value)}"
              ></app-input>
            </div>
            <label class="field-label">
              <span>${l.metaDescription}</span>
              <textarea
                class="textarea"
                rows="2"
                .value="${this.description}"
                @input="${(e: InputEvent) =>
                  (this.description = (e.target as HTMLTextAreaElement).value)}"
              ></textarea>
            </label>
          </div>

          <div class="cover-column">
            <span class="field-label">${a.coverLabel}</span>
            <div
              class="cover-box ${this.coverPreviewUrl ? 'has-image' : ''}"
              style="${this.coverPreviewUrl ? `background-image: url("${this.coverPreviewUrl}")` : ''}"
            >
              ${this.coverPreviewUrl
                ? ''
                : html`
                    <span class="cover-monogram">${monogram}</span>
                    <span class="cover-hint">${a.coverNone}</span>
                  `}
            </div>
            <input
              ${ref(this.coverInputRef)}
              type="file"
              accept="image/*"
              hidden
              @change="${(e: Event) => void this.handleCoverPick(e)}"
            />
            <div class="cover-actions">
              <app-button
                size="xs"
                variant="outline"
                @click="${() => this.coverInputRef.value?.click()}"
              >
                <span slot="start">${this.coverPreviewUrl ? iconImage(13) : iconUpload(13)}</span>
                <span>${a.coverChoose}</span>
              </app-button>
              ${this.coverPreviewUrl
                ? html`
                    <app-button
                      size="xs"
                      variant="ghost"
                      aria-label="${a.coverRemove}"
                      title="${a.coverRemove}"
                      @click="${() => {
                        this.coverPreviewUrl = '';
                        this.coverFile = null;
                      }}"
                    >
                      <span slot="start">${iconX(13)}</span>
                    </app-button>
                  `
                : ''}
            </div>
          </div>
        </div>

        ${existingFolder
          ? html`
              <div class="warn-line">
                ${iconAlertTriangle(15)}
                <span>${a.folderExistsWarn.replace('{name}', cleanFolder)}</span>
              </div>
            `
          : ''}

        <div class="section-block">
          <div class="section-header">
            <h4 class="section-title">${a.presetLabel}</h4>
            <app-button size="xs" variant="secondary" @click="${() => this.addPart()}">
              <span slot="start">${iconPlus(13)}</span>
              <span>${a.addPart}</span>
            </app-button>
          </div>

          <div class="preset-tabs" role="radiogroup" aria-label="${a.presetLabel}">
            ${(
              [
                ['course', a.presetCourse],
                ['reference', a.presetReference],
                ['blank', a.presetBlank],
              ] as const
            ).map(
              ([id, label]) => html`
                <button
                  type="button"
                  role="radio"
                  aria-checked="${this.presetId === id}"
                  class="preset-btn ${this.presetId === id ? 'is-active' : ''}"
                  @click="${() => this.selectPreset(id)}"
                >
                  ${label}
                </button>
              `
            )}
          </div>

          <div class="parts-list">
            ${this.parts.length === 0
              ? html`<p class="empty-hint">${a.noPartsYet}</p>`
              : this.parts.map(
                  (part, pIdx) => html`
                    <div class="part-card">
                      <div class="part-head">
                        <input
                          type="text"
                          class="inline-input"
                          .value="${part.label}"
                          placeholder="${a.partLabelPlaceholder}"
                          aria-label="${a.partLabelPlaceholder}"
                          @input="${(e: InputEvent) =>
                            this.updatePartLabel(pIdx, (e.target as HTMLInputElement).value)}"
                        />
                        <app-button
                          size="xs"
                          variant="ghost"
                          @click="${() => this.addChapter(pIdx)}"
                        >
                          <span slot="start">${iconPlus(13)}</span>
                          <span>${a.addChapter}</span>
                        </app-button>
                        <app-button
                          size="xs"
                          variant="ghost"
                          aria-label="${a.deletePart}"
                          title="${a.deletePart}"
                          @click="${() => this.removePart(pIdx)}"
                        >
                          <span slot="start">${iconTrash(13)}</span>
                        </app-button>
                      </div>

                      <div class="chapters-list">
                        ${part.chapters.length === 0
                          ? html`<p class="empty-hint">${a.noChaptersYet}</p>`
                          : part.chapters.map(
                              (ch, cIdx) => html`
                                <div class="chapter-row">
                                  <input
                                    type="text"
                                    class="inline-input"
                                    .value="${ch.label}"
                                    placeholder="${a.chapterLabelPlaceholder}"
                                    aria-label="${a.chapterLabelPlaceholder}"
                                    @input="${(e: InputEvent) =>
                                      this.updateChapter(pIdx, cIdx, {
                                        label: (e.target as HTMLInputElement).value,
                                      })}"
                                  />
                                  <input
                                    type="text"
                                    class="inline-input is-mono"
                                    .value="${ch.file}"
                                    placeholder="${a.chapterFilePlaceholder}"
                                    aria-label="${a.chapterFilePlaceholder}"
                                    @input="${(e: InputEvent) =>
                                      this.updateChapter(pIdx, cIdx, {
                                        file: (e.target as HTMLInputElement).value,
                                      })}"
                                  />
                                  <app-button
                                    size="xs"
                                    variant="ghost"
                                    aria-label="${a.deleteChapter}"
                                    title="${a.deleteChapter}"
                                    @click="${() => this.removeChapter(pIdx, cIdx)}"
                                  >
                                    <span slot="start">${iconX(13)}</span>
                                  </app-button>
                                </div>
                              `
                            )}
                      </div>
                    </div>
                  `
                )}
          </div>
        </div>

        <div class="options-bar">
          <app-checkbox
            ?checked="${this.openInSplit}"
            label="${a.openInSplit}"
            @change="${(e: CustomEvent<CheckboxChangeDetail>) =>
              (this.openInSplit = e.detail.checked)}"
          ></app-checkbox>
        </div>

        ${this.error ? html`<div class="error-line" role="alert">${this.error}</div>` : ''}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'viewer-create-book-dialog': ViewerCreateBookDialog;
  }
}
