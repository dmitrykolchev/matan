import { LitElement, html, nothing, type PropertyValues } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { createRef, ref } from 'lit/directives/ref.js';
import { store } from '../../state/store';
import { getTranslation } from '../../i18n';
import {
  chooseBookRoot,
  chooseZipFile,
  fetchServerLibrary,
  importLocalZipBook,
  isTauri,
  openServerLibraryBook,
  readAnyBinary,
  saveBook,
  serverLibraryCoverUrl,
  type ServerLibraryBook,
} from '../../domain/api';
import { bookFromZip, isBookArchiveName, zipBookName } from '../../domain/book-zip';
import { parseBookMeta } from '../../domain/book-meta';
import { webLibraryRoot } from '../../domain/web-library-storage';
import {
  parseRepoTarget,
  fetchRepoInfo,
  fetchBranches,
  fetchBookFolder,
  fetchBookFiles,
  type RepoTarget,
  type RepoInfo,
  type BookFileRef,
} from '../../domain/github';
import type { InputChangeDetail } from '../common/app-input/app-input';
import type { SelectChangeDetail } from '../common/app-select/app-select';
import type { BookEntry, BookFile } from '../../domain/api';
import { iconBookOpen, iconCheck, iconUpload } from '../common/icons';
import '../common/app-input/app-input';
import '../common/app-select/app-select';
import '../common/app-progress-bar/app-progress-bar';
import '../common/app-button/app-button';
import styles from './viewer-open-book-dialog.css';

// the host opens the book: its library name and the folder it was written into
// (a download), or the folder the reader pointed at (a local book). The dialog
// does not touch the app root itself
export interface BookOpenDetail {
  root: string;
}

export interface BookImportDetail {
  name: string;
  root: string;
}

function formatByteSize(bytes: number, units: { sizeKB: string; sizeMB: string }): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '';
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} ${units.sizeKB}`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} ${units.sizeMB}`;
}

/**
 * «Открыть книгу» — in desktop mode accepts a GitHub repository URL, local folder,
 * or book archive (.mbk / .matan, legacy .zip); in Web Library mode displays the
 * read-only catalog of server library books (.zip + .yaml) and unpacks selected
 * books into browser storage.
 */
@customElement('viewer-open-book-dialog')
export class ViewerOpenBookDialog extends LitElement {
  // the books folder of the library, and the books already in it (an existing
  // book name is warned about: its files are overwritten)
  @property({ type: String }) booksDir = '';
  @property({ type: Array }) books: BookEntry[] = [];
  @property({ type: Boolean }) webLibrary = false;
  // Optional injected preview catalog (used by component stories and tests)
  @property({ type: Array }) serverBooksPreview: ServerLibraryBook[] | null = null;

  @state() private currentLang = store.customization.language;
  @state() private source = '';
  @state() private repoFolder = 'book';
  @state() private ref = 'main';
  @state() private branches: string[] = [];
  @state() private name = '';
  @state() private info: RepoInfo | null = null;
  @state() private files: BookFileRef[] = [];
  @state() private marker = false;
  // the archive mode: a book archive path (.mbk / .matan, legacy .zip) typed in
  // the same field, its files are read through the shell API, unzipped and
  // saved into the library
  @state() private zipFiles: BookFile[] = [];
  @state() private zipMarker = false;
  @state() private status = '';
  @state() private kind: 'info' | 'ok' | 'error' = 'info';
  @state() private done = 0;
  @state() private total = 0;
  @state() private busy = false;

  // Web Library catalog state
  @state() private serverBooks: ServerLibraryBook[] = [];
  @state() private serverLoading = false;
  @state() private serverError = '';
  @state() private serverFilter = '';
  @state() private openingBookId = '';
  @state() private coverFailedIds: Record<string, boolean> = {};
  @state() private localZipBusy = false;
  @state() private localZipDragOver = false;

  private localZipInputRef = createRef<HTMLInputElement>();
  private unsubscribe?: () => void;

  static styles = [styles];

  connectedCallback() {
    super.connectedCallback();
    this.currentLang = store.customization.language;
    this.unsubscribe = store.subscribe(() => {
      this.currentLang = store.customization.language;
    });
    if (this.webLibrary) {
      void this.refreshServerLibrary();
    }
  }

  protected updated(changed: PropertyValues) {
    if ((changed.has('webLibrary') || changed.has('serverBooksPreview')) && this.webLibrary) {
      void this.refreshServerLibrary();
    }
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    if (this.unsubscribe) this.unsubscribe();
  }

  private get tr() {
    return getTranslation(this.currentLang);
  }

  private get t() {
    return this.tr.library;
  }

  public async refreshServerLibrary(): Promise<void> {
    if (!this.webLibrary) return;
    if (this.serverBooksPreview !== null) {
      this.serverBooks = this.serverBooksPreview;
      this.serverLoading = false;
      this.serverError = '';
      return;
    }
    this.serverLoading = true;
    this.serverError = '';
    try {
      this.serverBooks = await fetchServerLibrary();
    } catch (e) {
      this.serverError = e instanceof Error ? e.message : String(e);
    } finally {
      this.serverLoading = false;
    }
  }

  private fail(error: unknown) {
    // an Error carries its own message; String(Error) would show the "Error: " prefix
    const text = error instanceof Error ? error.message : String(error);
    this.status = this.t.failed.replace('{error}', text);
    this.kind = 'error';
  }

  // the field is a repository when it parses as a github.com URL; a folder path
  // does not parse (a Windows path becomes an empty host, a unix path no URL at
  // all), so the same field takes both kinds of source. A github.com link typed
  // without a scheme is read as one
  private target(value = this.source): RepoTarget | null {
    const raw = value.trim();
    if (!raw) return null;
    return parseRepoTarget(/^github\.com\//i.test(raw) ? 'https://' + raw : raw);
  }

  // the URL is parsed for owner/repo, and a /tree/ref/path link prefills the
  // branch and the folder; the repository is then read for its default branch,
  // description and branch list
  private async readSource(value: string) {
    this.source = value;
    this.info = null;
    this.files = [];
    this.marker = false;
    this.status = '';
    const parsed = this.target(value);
    if (!parsed) return;
    if (parsed.folder) this.repoFolder = parsed.folder;
    if (parsed.ref) this.ref = parsed.ref;
    this.busy = true;
    try {
      const info = await fetchRepoInfo(parsed);
      this.info = info;
      if (!parsed.ref) this.ref = info.defaultBranch;
      this.name = info.repo;
      const branches = await fetchBranches(parsed);
      this.branches = branches.length ? branches : [this.ref];
      if (!this.branches.includes(this.ref)) this.ref = info.defaultBranch;
    } catch (e) {
      this.fail(e);
    } finally {
      this.busy = false;
    }
  }

  private async scan() {
    const parsed = this.target();
    if (!parsed) return;
    this.busy = true;
    try {
      const folder = await fetchBookFolder(parsed, this.ref, this.repoFolder);
      this.files = folder.files;
      this.marker = folder.marker;
      this.kind = folder.marker ? 'info' : 'error';
      this.status = folder.marker
        ? this.t.scanFound.replace('{n}', String(folder.files.length))
        : this.t.scanNoBook;
      if (!this.name) this.name = parsed.repo;
    } catch (e) {
      this.files = [];
      this.fail(e);
    } finally {
      this.busy = false;
    }
  }

  private async download() {
    if (!this.files.length || !this.booksDir) return;
    this.busy = true;
    this.total = this.files.length;
    this.done = 0;
    try {
      const content = await fetchBookFiles(this.files, (done, total) => {
        this.done = done;
        this.total = total;
      });
      const res = await saveBook(this.name, content);
      if (!res.ok) {
        this.fail(res.message ?? this.t.errSaveFailed);
      } else {
        const name = res.name ?? this.name;
        this.kind = 'ok';
        this.status = this.t.downloaded
          .replace('{name}', name)
          .replace('{n}', String(res.written ?? content.length));
        this.dispatchEvent(
          new CustomEvent<BookImportDetail>('book-imported', {
            detail: { name, root: res.root ?? '' },
            bubbles: true,
            composed: true,
          })
        );
      }
    } catch (e) {
      this.fail(e);
    } finally {
      this.busy = false;
    }
  }

  // the native folder picker fills the field: the shell returns the folder of the
  // book (a picked book/ or examples/analysis folder is normalized to it), and the
  // open button hands it to the host, which reads and remembers the book
  private async pickFolder() {
    const root = await chooseBookRoot();
    if (root) this.source = root;
  }

  // the same field takes a book archive path (.mbk / .matan, legacy .zip); the
  // native picker fills it with one
  private isBookArchive(value = this.source): boolean {
    return isBookArchiveName(value);
  }

  public async openWithZipPath(path: string): Promise<void> {
    this.source = path;
    this.name = zipBookName(path);
    this.files = [];
    this.marker = false;
    this.zipFiles = [];
    this.zipMarker = false;
    this.status = '';
    await this.scanZip();
  }

  public async loadDroppedZip(filename: string, bytes: Uint8Array): Promise<void> {
    if (this.webLibrary) {
      await this.importWebZipBytes(filename, bytes);
      return;
    }
    this.source = filename;
    this.name = zipBookName(filename);
    this.files = [];
    this.marker = false;
    this.zipFiles = [];
    this.zipMarker = false;
    this.status = '';
    this.busy = true;
    try {
      const book = await bookFromZip(bytes);
      this.zipFiles = book.files;
      this.zipMarker = book.marker;
      this.kind = book.marker ? 'info' : 'error';
      this.status = book.marker
        ? this.t.scanFound.replace('{n}', String(book.files.length))
        : this.t.scanNoBook;
    } catch (e) {
      this.zipFiles = [];
      this.zipMarker = false;
      this.fail(e);
    } finally {
      this.busy = false;
    }
  }

  private async pickZip() {
    const file = await chooseZipFile();
    if (file) {
      this.source = file;
      void this.readSource(file);
    }
  }

  // the archive is read as bytes, unzipped in the renderer, the book files of the
  // root (single root folder normalized away) go to saveBook
  private async scanZip() {
    const path = this.source.trim();
    if (!this.isBookArchive(path)) return;
    this.busy = true;
    try {
      const res = await readAnyBinary(path);
      if (!res.ok || !res.content) {
        this.files = [];
        this.zipFiles = [];
        this.zipMarker = false;
        this.status = this.t.failed.replace('{error}', `${path}: ${this.t.errNotReadable}`);
        this.kind = 'error';
        return;
      }
      const bytes = Uint8Array.from(atob(res.content), (c) => c.charCodeAt(0));
      const book = await bookFromZip(bytes);
      this.zipFiles = book.files;
      this.zipMarker = book.marker;
      this.kind = book.marker ? 'info' : 'error';
      this.status = book.marker
        ? this.t.scanFound.replace('{n}', String(book.files.length))
        : this.t.scanNoBook;
      if (!this.name) this.name = zipBookName(path);
    } catch (e) {
      this.zipFiles = [];
      this.zipMarker = false;
      this.fail(e);
    } finally {
      this.busy = false;
    }
  }

  private async extractZip() {
    if (!this.zipFiles.length || !this.booksDir) return;
    this.busy = true;
    this.total = this.zipFiles.length;
    this.done = 0;
    try {
      const res = await saveBook(this.name, this.zipFiles);
      if (!res.ok) {
        this.fail(res.message ?? this.t.errSaveFailed);
      } else {
        const name = res.name ?? this.name;
        this.kind = 'ok';
        this.status = this.t.extracted
          .replace('{name}', name)
          .replace('{n}', String(res.written ?? this.zipFiles.length));
        this.dispatchEvent(
          new CustomEvent<BookImportDetail>('book-imported', {
            detail: { name, root: res.root ?? '' },
            bubbles: true,
            composed: true,
          })
        );
      }
    } catch (e) {
      this.fail(e);
    } finally {
      this.busy = false;
    }
  }

  private openFromPath() {
    const path = this.source.trim();
    if (!path) return;
    this.dispatchEvent(
      new CustomEvent<BookOpenDetail>('book-opened', {
        detail: { root: path },
        bubbles: true,
        composed: true,
      })
    );
  }

  private async openServerBook(book: ServerLibraryBook) {
    if (this.openingBookId) return;
    this.openingBookId = book.id;
    this.status = '';
    try {
      const res = await openServerLibraryBook(book.id, {
        zipSize: book.zipSize,
        metaYaml: book.metaYaml,
      });
      if (!res.ok || !res.root) {
        this.fail(res.message ?? this.t.errOpenFailed);
        return;
      }
      this.dispatchEvent(
        new CustomEvent<BookOpenDetail>('book-opened', {
          detail: { root: res.root },
          bubbles: true,
          composed: true,
        })
      );
    } catch (e) {
      this.fail(e);
    } finally {
      this.openingBookId = '';
    }
  }

  private async importWebZipFile(file: File | null | undefined) {
    if (!file || this.localZipBusy || this.openingBookId) return;
    const wl = this.tr.webLibrary;
    if (!isBookArchiveName(file.name)) {
      this.status = wl.localZipOnly;
      this.kind = 'error';
      return;
    }
    try {
      const buf = await file.arrayBuffer();
      await this.importWebZipBytes(file.name, new Uint8Array(buf));
    } catch (e) {
      this.fail(e);
    }
  }

  private async importWebZipBytes(filename: string, bytes: Uint8Array) {
    if (this.localZipBusy || this.openingBookId) return;
    const wl = this.tr.webLibrary;
    this.localZipBusy = true;
    this.status = '';
    try {
      const res = await importLocalZipBook(filename, bytes);
      if (!res.ok || !res.root) {
        if (res.message === 'MISSING_MARKER') {
          this.status = wl.localZipNoMarker;
          this.kind = 'error';
        } else {
          this.fail(res.message ?? this.t.errOpenFailed);
        }
        return;
      }
      this.dispatchEvent(
        new CustomEvent<BookOpenDetail>('book-opened', {
          detail: { root: res.root },
          bubbles: true,
          composed: true,
        })
      );
    } catch (e) {
      this.fail(e);
    } finally {
      this.localZipBusy = false;
    }
  }

  private renderWebLibraryCatalog() {
    const wl = this.tr.webLibrary;
    const query = this.serverFilter.trim().toLowerCase();

    const parsedBooks = this.serverBooks.map((book) => {
      const meta = parseBookMeta(book.metaYaml || '');
      return { book, meta };
    });

    const filtered = query
      ? parsedBooks.filter(({ book, meta }) => {
          const hay = [
            book.id,
            meta.title,
            meta.subtitle,
            ...(meta.categories || []),
            ...(meta.tags || []),
            meta.description,
            ...(meta.authors || []),
          ]
            .filter(Boolean)
            .join(' ')
            .toLowerCase();
          return hay.includes(query);
        })
      : parsedBooks;

    const busy = Boolean(this.openingBookId || this.localZipBusy);

    return html`
      <div class="dialog">
        <p class="lib-intro">${wl.dialogSubtitle}</p>

        <div
          class="local-zip-dropzone ${this.localZipDragOver ? 'is-dragover' : ''} ${this.localZipBusy ? 'is-busy' : ''}"
          @dragover="${(e: DragEvent) => {
            if (!e.dataTransfer?.types?.includes('Files')) return;
            e.preventDefault();
            e.stopPropagation();
            if (!this.localZipDragOver) this.localZipDragOver = true;
          }}"
          @dragleave="${(e: DragEvent) => {
            const target = e.currentTarget as HTMLElement;
            if (!e.relatedTarget || !target.contains(e.relatedTarget as Node)) {
              this.localZipDragOver = false;
            }
          }}"
          @drop="${(e: DragEvent) => {
            this.localZipDragOver = false;
            const file = e.dataTransfer?.files?.[0];
            if (!file) return;
            e.preventDefault();
            e.stopPropagation();
            void this.importWebZipFile(file);
          }}"
        >
          <input
            type="file"
            accept=".zip,.mbk,.matan,application/zip"
            hidden
            ${ref(this.localZipInputRef)}
            @change="${(e: Event) => {
              const input = e.target as HTMLInputElement;
              const file = input.files?.[0];
              input.value = '';
              void this.importWebZipFile(file);
            }}"
          />
          <div class="local-zip-icon">${iconUpload(18)}</div>
          <div class="local-zip-copy">
            <div class="local-zip-title">${wl.localZipTitle}</div>
            <div class="local-zip-hint">${this.localZipBusy ? wl.localZipUnpacking : wl.localZipHint}</div>
          </div>
          <app-button
            size="sm"
            variant="secondary"
            ?disabled="${busy}"
            @click="${() => this.localZipInputRef.value?.click()}"
          >
            ${iconUpload(13)}
            <span>${this.localZipBusy ? wl.localZipUnpacking : wl.localZipBtn}</span>
          </app-button>
        </div>

        <div class="lib-section-label">${wl.serverSectionTitle}</div>

        <app-input
          size="sm"
          .value="${this.serverFilter}"
          placeholder="${wl.dialogSearchPlaceholder}"
          @change="${(e: CustomEvent<InputChangeDetail>) => (this.serverFilter = e.detail.value)}"
        ></app-input>

        ${this.serverLoading
          ? html`<div class="lib-empty">${wl.dialogLoading}</div>`
          : this.serverError
            ? html`<div class="status is-error">${this.serverError}</div>`
            : !this.serverBooks.length
              ? html`<div class="lib-empty">${wl.dialogEmpty}</div>`
              : !filtered.length
                ? html`<div class="lib-empty">${wl.dialogNoMatches}</div>`
                : html`
                    <div class="lib-list" role="list">
                      ${filtered.map(({ book, meta }) => {
                        const title = meta.title || book.id;
                        const initials = title.trim().slice(0, 2).toUpperCase() || 'MT';
                        const vRoot = webLibraryRoot(book.id);
                        const isCached = this.books.some(
                          (b) => b.root === vRoot || b.name === book.id
                        );
                        const isOpening = this.openingBookId === book.id;
                        const metaParts: string[] = [];
                        if (meta.authors?.length) metaParts.push(meta.authors.join(', '));
                        if (meta.categories?.length) metaParts.push(meta.categories.join(', '));
                        if (meta.language) metaParts.push(meta.language.toUpperCase());
                        const sizeLabel = formatByteSize(book.zipSize, this.t);
                        if (sizeLabel) metaParts.push(sizeLabel);
                        if (isCached) metaParts.push(wl.dialogAlreadyCached);

                        return html`
                          <div class="lib-row" role="listitem">
                            <div class="lib-cover">
                              ${book.hasCover && !this.coverFailedIds[book.id]
                                ? html`
                                    <img
                                      src="${serverLibraryCoverUrl(book.id)}"
                                      alt="${title}"
                                      loading="lazy"
                                      @error="${() => {
                                        this.coverFailedIds = {
                                          ...this.coverFailedIds,
                                          [book.id]: true,
                                        };
                                      }}"
                                    />
                                  `
                                : html`<span class="lib-cover-fallback">${initials}</span>`}
                            </div>

                            <div class="lib-info">
                              <h4 class="lib-title">${title}</h4>
                              ${meta.subtitle
                                ? html`<p class="lib-subtitle">${meta.subtitle}</p>`
                                : meta.description
                                  ? html`<p class="lib-subtitle">${meta.description}</p>`
                                  : nothing}
                              <div class="lib-meta">${metaParts.join(' · ')}</div>
                            </div>

                            <div class="lib-action">
                              <app-button
                                size="sm"
                                variant="${isCached ? 'secondary' : 'primary'}"
                                ?disabled="${busy}"
                                @click="${() => void this.openServerBook(book)}"
                              >
                                ${isCached ? iconCheck(13) : iconBookOpen(13)}
                                <span>${isOpening ? wl.dialogUnpacking : wl.dialogDownloadBtn}</span>
                              </app-button>
                            </div>
                          </div>
                        `;
                      })}
                    </div>
                  `}

        <div
          class="status ${this.status ? `is-${this.kind}` : 'is-empty'}"
          role="status"
          aria-live="polite"
          title="${this.status || ''}"
        >${this.status || '\u00a0'}</div>
      </div>
    `;
  }

  render() {
    if (this.webLibrary) {
      return this.renderWebLibraryCatalog();
    }

    const t = this.t;
    const repo = this.target();
    const path = this.source.trim();
    const existing = this.books.some((book) => book.name === this.name);
    const options = this.branches.map((branch) => ({ value: branch, label: branch }));
    const progress = this.total > 0 ? Math.round((this.done / this.total) * 100) : 0;

    return html`
      <div class="dialog">
        <!-- one field for both sources: a GitHub repository (download into the
             library) or the path of a book folder on the computer (open in place) -->
        <app-input
          label="${t.source}"
          .value="${this.source}"
          placeholder="${t.sourcePlaceholder}"
          @change="${(e: CustomEvent<InputChangeDetail>) => void this.readSource(e.detail.value)}"
        ></app-input>

        ${repo
          ? html`
              <div class="row-2">
                <app-input
                  label="${t.repoFolder}"
                  .value="${this.repoFolder}"
                  placeholder="${t.repoFolderPlaceholder}"
                  @change="${(e: CustomEvent<InputChangeDetail>) => (this.repoFolder = e.detail.value)}"
                ></app-input>
                <app-select
                  label="${t.branch}"
                  .options="${options}"
                  .value="${this.ref}"
                  @change="${(e: CustomEvent<SelectChangeDetail>) => (this.ref = e.detail.value)}"
                ></app-select>
              </div>

              ${this.info
                ? html`
                    <div class="repo-info">
                      ${this.info.fullName} · ${this.info.description} · ${this.info.stars} ★ ·
                      ${this.info.pushedAt}
                    </div>
                  `
                : ''}

              <app-input
                label="${t.bookName}"
                .value="${this.name}"
                @change="${(e: CustomEvent<InputChangeDetail>) => (this.name = e.detail.value)}"
              ></app-input>

              <!-- the books folder is one setting of the app (the settings panel owns
                   it), the dialog only writes into it: without it there is no place to
                   download the book, so the note points to the settings -->
              ${this.booksDir
                ? ''
                : html`<div class="path-hint">${t.folderNotSet}</div>`}

              <div class="actions-row">
                <app-button
                  size="sm"
                  variant="secondary"
                  ?disabled="${!repo || this.busy}"
                  @click="${() => void this.scan()}"
                >
                  ${t.scan}
                </app-button>
                <app-button
                  size="sm"
                  variant="primary"
                  ?disabled="${!this.files.length || !this.booksDir || this.busy}"
                  @click="${() => void this.download()}"
                >
                  ${t.download}
                </app-button>
              </div>

              ${this.total > 0
                ? html`<app-progress-bar size="sm" show-label .value="${progress}"></app-progress-bar>`
                : ''}
              ${(() => {
                const msg = this.status || (existing && this.name ? t.existing.replace('{name}', this.name) : '');
                const cls = this.status ? `is-${this.kind}` : msg ? '' : 'is-empty';
                return html`<div class="status ${cls}" role="status" aria-live="polite" title="${msg}">${msg || '\u00a0'}</div>`;
              })()}
              ${this.files.length
                ? html`
                    <ul class="file-list">
                      ${this.files.slice(0, 12).map((file) => html`<li title="${file.rel}">${file.rel}</li>`)}
                    </ul>
                  `
                : ''}
            `
          : html`
              <!-- the field is a folder path: the book opens from where it lies, the
                   app reads toc.yaml (or contents.md) in it and remembers the folder,
                   so its tile appears on the start screen -->
              ${path ? html`<div class="path-hint">${this.isBookArchive(path) ? t.zipHint : t.pathHint}</div>` : ''}
              <div class="actions-row">
                ${isTauri()
                  ? html`
                      <app-button size="sm" variant="outline" @click="${() => void this.pickFolder()}">
                        ${t.chooseBookFolder}
                      </app-button>
                      <app-button size="sm" variant="outline" @click="${() => void this.pickZip()}">
                        ${t.chooseZip}
                      </app-button>
                    `
                  : ''}
                ${this.isBookArchive(path)
                  ? html`
                      <!-- the archive path: read as bytes, unzipped, saved into the
                           library under the archive name, the book opens from there -->
                      <app-button
                        size="sm"
                        variant="secondary"
                        ?disabled="${!this.isBookArchive(path) || this.busy}"
                        @click="${() => void this.scanZip()}"
                      >
                        ${t.scanZip}
                      </app-button>
                      <app-button
                        size="sm"
                        variant="primary"
                        ?disabled="${!this.zipFiles.length || !this.booksDir || !this.zipMarker || this.busy}"
                        @click="${() => void this.extractZip()}"
                      >
                        ${t.extract}
                      </app-button>
                    `
                  : html`
                      <app-button
                        size="sm"
                        variant="primary"
                        ?disabled="${!path || this.busy}"
                        @click="${() => this.openFromPath()}"
                      >
                        ${t.openFromFolder}
                      </app-button>
                    `}
              </div>
              ${this.zipFiles.length
                ? html`
                    <ul class="file-list">
                      ${this.zipFiles.slice(0, 12).map((file) => html`<li title="${file.path}">${file.path}</li>`)}
                    </ul>
                  `
                : ''}
              <div
                class="status ${this.status ? `is-${this.kind}` : 'is-empty'}"
                role="status"
                aria-live="polite"
                title="${this.status || ''}"
              >${this.status || '\u00a0'}</div>
            `}
      </div>
    `;
  }
}
