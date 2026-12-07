import { LitElement, html } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { store } from '../../state/store';
import { getTranslation } from '../../i18n';
import { isTauri, saveBook } from '../../domain/api';
import {
  parseRepoTarget,
  fetchRepoInfo,
  fetchBranches,
  fetchBookFolder,
  fetchBookFiles,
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
import styles from './viewer-github-dialog.css';

// the host opens the downloaded book: its library name and the folder it was
// written into; the dialog does not touch the app root itself
export interface BookImportDetail {
  name: string;
  root: string;
}

/**
 * GitHub book download form: repository URL, the book folder inside it, the
 * branch, the library name. The files are listed through the GitHub Contents API
 * and fetched as text, then handed to the app file API, which writes the book
 * into the books folder. Canonical BusinessUI controls: app-input, app-select,
 * app-progress-bar, app-button.
 */
@customElement('viewer-github-dialog')
export class ViewerGithubDialog extends LitElement {
  // the books folder of the library, and the books already in it (an existing
  // book name is warned about: its files are overwritten)
  @property({ type: String }) booksDir = '';
  @property({ type: Array }) books: BookEntry[] = [];

  @state() private currentLang = store.customization.language;
  @state() private url = '';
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

  // the URL is parsed for owner/repo, and a /tree/ref/path link prefills the
  // branch and the folder; the repository is then read for its default branch,
  // description and branch list
  private async readRepo(value: string) {
    this.url = value;
    this.info = null;
    this.files = [];
    this.marker = false;
    this.status = '';
    const parsed = parseRepoTarget(value);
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
    const parsed = parseRepoTarget(this.url);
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

  render() {
    const t = this.t;
    const parsed = parseRepoTarget(this.url);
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

        <app-input
          label="${t.repoUrl}"
          .value="${this.url}"
          placeholder="${t.repoPlaceholder}"
          @change="${(e: CustomEvent<InputChangeDetail>) => void this.readRepo(e.detail.value)}"
        ></app-input>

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
            ?disabled="${!parsed || this.busy}"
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
      </div>
    `;
  }
}
