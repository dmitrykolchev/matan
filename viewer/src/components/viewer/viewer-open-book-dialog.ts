import { LitElement, html } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { store } from '../../state/store';
import { getTranslation } from '../../i18n';
import { chooseBookRoot, isTauri, saveBook } from '../../domain/api';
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
import type { BookEntry } from '../../domain/api';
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

/**
 * «Открыть книгу» — one entry for both ways a book reaches the app: a GitHub
 * repository (URL, the book folder inside it, the branch, the library name; the
 * bundle — text, cover, images, book.yaml — is downloaded into the books folder)
 * and a local book folder (opened in place, no copy). The field takes both: a URL
 * is a repository, anything else is a path. Canonical BusinessUI controls:
 * app-input, app-select, app-progress-bar, app-button.
 */
@customElement('viewer-open-book-dialog')
export class ViewerOpenBookDialog extends LitElement {
  // the books folder of the library, and the books already in it (an existing
  // book name is warned about: its files are overwritten)
  @property({ type: String }) booksDir = '';
  @property({ type: Array }) books: BookEntry[] = [];

  @state() private currentLang = store.customization.language;
  @state() private source = '';
  @state() private repoFolder = 'book';
  @state() private ref = 'main';
  @state() private branches: string[] = [];
  @state() private name = '';
  @state() private info: RepoInfo | null = null;
  @state() private files: BookFileRef[] = [];
  @state() private marker = false;
  @state() private status = '';
  @state() private kind: 'info' | 'ok' | 'error' = 'info';
  @state() private done = 0;
  @state() private total = 0;
  @state() private busy = false;

  private unsubscribe?: () => void;

  static styles = [styles];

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

  private get t() {
    return getTranslation(this.currentLang).library;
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
        this.fail(res.message ?? 'save failed');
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

  render() {
    const t = this.t;
    const repo = this.target();
    const path = this.source.trim();
    const existing = this.books.some((book) => book.name === this.name);
    const options = this.branches.map((branch) => ({ value: branch, label: branch }));
    const progress = this.total > 0 ? Math.round((this.done / this.total) * 100) : 0;

    return html`
      <div class="dialog">
        <app-input
          label="${t.folder}"
          .value="${this.booksDir}"
          placeholder="${t.folderPlaceholder}"
          @change="${(e: CustomEvent<InputChangeDetail>) => {
            this.booksDir = e.detail.value;
            this.dispatchEvent(
              new CustomEvent('save-books-dir', {
                detail: { value: e.detail.value },
                bubbles: true,
                composed: true,
              })
            );
          }}"
        ></app-input>
        ${isTauri()
          ? html`
              <div class="actions-row">
                <app-button
                  size="sm"
                  variant="outline"
                  @click="${() =>
                    this.dispatchEvent(
                      new CustomEvent('choose-books-dir', { bubbles: true, composed: true })
                    )}"
                >
                  ${t.chooseFolder}
                </app-button>
              </div>
            `
          : ''}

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
              ${this.status
                ? html`<div class="status is-${this.kind}">${this.status}</div>`
                : existing && this.name
                  ? html`<div class="status">${t.existing.replace('{name}', this.name)}</div>`
                  : ''}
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
              ${path ? html`<div class="path-hint">${t.pathHint}</div>` : ''}
              <div class="actions-row">
                ${isTauri()
                  ? html`
                      <app-button size="sm" variant="outline" @click="${() => void this.pickFolder()}">
                        ${t.chooseBookFolder}
                      </app-button>
                    `
                  : ''}
                <app-button
                  size="sm"
                  variant="primary"
                  ?disabled="${!path || this.busy}"
                  @click="${() => this.openFromPath()}"
                >
                  ${t.openFromFolder}
                </app-button>
              </div>
              ${this.status ? html`<div class="status is-${this.kind}">${this.status}</div>` : ''}
            `}
      </div>
    `;
  }
}
