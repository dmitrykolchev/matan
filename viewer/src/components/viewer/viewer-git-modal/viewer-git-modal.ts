import { LitElement, html, nothing, type PropertyValues } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { createRef, ref } from 'lit/directives/ref.js';
import { computeCompareStats } from '../../../domain/file-compare';
import {
  detectDiffLanguage,
  gitStatusBadgeMeta,
  groupGitFiles,
  type LibraryGitDiff,
  type LibraryGitErrorCode,
  type LibraryGitFile,
  type LibraryGitStatus,
} from '../../../domain/library-git';
import { getTranslation } from '../../../i18n';
import type { SupportedLang } from '../../../types';
import '../../common/app-button/app-button';
import '../../common/app-modal/app-modal';
import '../../common/app-monaco-diff/app-monaco-diff';
import type { AppMonacoDiff } from '../../common/app-monaco-diff/app-monaco-diff';
import {
  iconAlertTriangle,
  iconCheck,
  iconCheckCircle,
  iconChevronDown,
  iconChevronUp,
  iconDownload,
  iconGitCompare,
  iconGithub,
  iconRefreshCw,
  iconUpload,
} from '../../common/icons';
import styles from './viewer-git-modal.css';

export function resolveGitErrorText(
  lang: SupportedLang,
  code?: LibraryGitErrorCode,
  fallback?: string,
): string {
  const g = getTranslation(lang).libraryGit;
  switch (code) {
    case 'not_git':
      return g.errNotGit;
    case 'git_missing':
      return g.errGitMissing;
    case 'auth_failed':
      return g.errAuthFailed;
    case 'conflict':
      return g.errConflict;
    case 'network':
      return g.errNetwork;
    case 'dirty_pull':
      return g.errDirtyPull;
    case 'invalid_url':
      return g.errInvalidUrl;
    case 'invalid_branch':
      return g.errInvalidBranch;
    case 'invalid_path':
      return g.errInvalidPath;
    case 'no_remote':
      return g.errNoRemote;
    case 'no_changes':
      return g.errNoChanges;
    case 'empty_message':
      return g.errEmptyMessage;
    case 'target_exists':
      return g.errTargetExists;
    case 'disabled':
      return g.errDisabled;
    case 'failed':
    default:
      return fallback || g.errFailed;
  }
}

@customElement('viewer-git-modal')
export class ViewerGitModal extends LitElement {
  static styles = styles;

  @property({ type: Boolean }) open = false;
  @property({ type: String }) lang: SupportedLang = 'ru';
  @property({ type: String }) theme: 'dark' | 'light' = 'dark';
  @property({ type: String }) wordWrap: 'on' | 'off' = 'on';
  @property({ type: Number }) fontSize = 13;
  @property({ type: String }) libraryName = '';
  @property({ attribute: false }) status: LibraryGitStatus | null = null;
  @property({ type: Boolean }) loading = false;
  @property({ type: Boolean }) diffLoading = false;
  @property({ type: String }) busyAction: '' | 'commit' | 'pull' | 'push' | 'refresh' | 'init' = '';
  @property({ type: String }) selectedFile = '';
  @property({ attribute: false }) diff: LibraryGitDiff | null = null;
  @property({ type: String }) noticeText = '';
  @property({ type: String }) noticeKind: '' | 'ok' | 'error' = '';

  @state() private checkedPaths = new Set<string>();
  @state() private filterQuery = '';
  @state() private commitMessage = '';
  @state() private sideBySide = true;
  private knownPaths = new Set<string>();
  private diffRef = createRef<AppMonacoDiff>();

  protected willUpdate(changed: PropertyValues) {
    if (changed.has('open') && this.open && !changed.get('open')) {
      this.filterQuery = '';
    }
    if (changed.has('status')) {
      const files = this.status?.files ?? [];
      const current = new Set(files.map((f) => f.path));
      const nextChecked = new Set<string>();
      for (const f of files) {
        // Auto-check newly discovered files; preserve explicit unchecked choice for existing files
        if (!this.knownPaths.has(f.path) || this.checkedPaths.has(f.path)) {
          nextChecked.add(f.path);
        }
      }
      this.knownPaths = current;
      this.checkedPaths = nextChecked;
    }
  }

  private emit(name: string, detail?: unknown) {
    this.dispatchEvent(new CustomEvent(name, { detail, bubbles: true, composed: true }));
  }

  private getFilteredFiles(): LibraryGitFile[] {
    const files = this.status?.files ?? [];
    const q = this.filterQuery.trim().toLowerCase();
    if (!q) return files;
    return files.filter(
      (f) => f.path.toLowerCase().includes(q) || (f.origPath?.toLowerCase().includes(q) ?? false),
    );
  }

  private toggleFileCheck(path: string, checked: boolean) {
    const next = new Set(this.checkedPaths);
    if (checked) next.add(path);
    else next.delete(path);
    this.checkedPaths = next;
  }

  private toggleSelectAll(checked: boolean) {
    const filtered = this.getFilteredFiles();
    const next = new Set(this.checkedPaths);
    for (const f of filtered) {
      if (checked) next.add(f.path);
      else next.delete(f.path);
    }
    this.checkedPaths = next;
  }

  private handleCommit() {
    const files = this.status?.files ?? [];
    const selected = files.filter((f) => this.checkedPaths.has(f.path)).map((f) => f.path);
    if (!this.commitMessage.trim() || selected.length === 0 || this.busyAction) return;
    this.emit('git-commit', { message: this.commitMessage.trim(), paths: selected });
    this.commitMessage = '';
  }

  private groupLabel(key: string): string {
    const g = getTranslation(this.lang).libraryGit;
    switch (key) {
      case 'conflicted':
        return g.groupConflicted;
      case 'modified':
        return g.groupModified;
      case 'added':
        return g.groupAdded;
      case 'renamed':
        return g.groupRenamed;
      case 'deleted':
        return g.groupDeleted;
      case 'untracked':
      default:
        return g.groupUntracked;
    }
  }

  private statusTitle(key: string): string {
    const g = getTranslation(this.lang).libraryGit;
    const part = key.split('.')[1] as keyof typeof g;
    return (g[part] as string) || '';
  }

  private renderDiffPane() {
    const t = getTranslation(this.lang);
    const g = t.libraryGit;
    const fc = t.fileCompare;
    const diff = this.diff;
    const langId = this.selectedFile ? detectDiffLanguage(this.selectedFile) : 'plaintext';
    // the diff navigation and the line stats work on a real text diff only
    const showDiff = Boolean(this.selectedFile && diff && diff.ok && !diff.binary);
    const stats = showDiff && diff ? computeCompareStats(diff.original, diff.modified) : null;
    const canNavigate = Boolean(stats && !stats.identical);

    return html`
      <div class="git-diff-pane">
        <div class="git-diff-head">
          <div class="git-diff-title" title="${this.selectedFile || ''}">
            ${this.selectedFile || g.diffPlaceholder}
          </div>
          ${stats && !stats.skipped
            ? html`
                <span class="git-diff-stats">
                  <span class="git-stat-add">+${stats.added}</span>
                  <span class="git-stat-del">−${stats.removed}</span>
                </span>
              `
            : nothing}
          <div class="git-diff-tags">
            ${showDiff
              ? html`
                  <button
                    type="button"
                    class="git-diff-nav-btn"
                    data-nav="prev"
                    title="${fc.prevChange}"
                    aria-label="${fc.prevChange}"
                    ?disabled="${!canNavigate}"
                    @click="${() => this.diffRef.value?.prevChange()}"
                  >
                    ${iconChevronUp(15)}
                  </button>
                  <button
                    type="button"
                    class="git-diff-nav-btn"
                    data-nav="next"
                    title="${fc.nextChange}"
                    aria-label="${fc.nextChange}"
                    ?disabled="${!canNavigate}"
                    @click="${() => this.diffRef.value?.nextChange()}"
                  >
                    ${iconChevronDown(15)}
                  </button>
                `
              : nothing}
            ${this.selectedFile
              ? html`
                  <div class="git-diff-modes" role="tablist" aria-label="${g.modalTitle}">
                    <button
                      type="button"
                      role="tab"
                      class="git-diff-mode-btn ${!this.sideBySide ? 'is-active' : ''}"
                      data-mode="diff"
                      aria-selected="${!this.sideBySide}"
                      @click="${() => (this.sideBySide = false)}"
                    >
                      ${t.ai.rewriteViewDiff}
                    </button>
                    <button
                      type="button"
                      role="tab"
                      class="git-diff-mode-btn ${this.sideBySide ? 'is-active' : ''}"
                      data-mode="split"
                      aria-selected="${this.sideBySide}"
                      @click="${() => (this.sideBySide = true)}"
                    >
                      ${t.ai.rewriteViewSplit}
                    </button>
                  </div>
                `
              : nothing}
          </div>
        </div>
        <div class="git-diff-body">
          ${!this.selectedFile || !diff
            ? html`
                <div class="git-empty">
                  ${this.diffLoading
                    ? html`<span class="git-empty-desc">${g.diffLoading}</span>`
                    : html`
                        <div class="git-empty-icon">${iconGitCompare(18)}</div>
                        <div class="git-empty-desc">${g.diffPlaceholder}</div>
                      `}
                </div>
              `
            : !diff.ok
              ? html`
                  <div class="git-empty">
                    <div class="git-empty-icon">${iconAlertTriangle(18)}</div>
                    <div class="git-empty-desc">
                      ${resolveGitErrorText(this.lang, diff.errorCode, diff.message)}
                    </div>
                  </div>
                `
              : diff.binary
                ? html`
                    <div class="git-empty">
                      <div class="git-empty-icon">${iconGitCompare(18)}</div>
                      <div class="git-empty-desc">${g.diffBinary}</div>
                    </div>
                  `
                : html`
                    ${diff.truncated
                      ? html`<div class="git-diff-notice">${g.diffTruncated}</div>`
                      : nothing}
                    ${this.diffLoading
                      ? html`<div class="git-diff-notice">${g.diffLoading}</div>`
                      : nothing}
                    <app-monaco-diff
                      ${ref(this.diffRef)}
                      .original="${diff.original}"
                      .modified="${diff.modified}"
                      .originalLanguage="${langId}"
                      .modifiedLanguage="${langId}"
                      .sideBySide="${this.sideBySide}"
                      .wordWrap="${this.wordWrap}"
                      .fontSize="${this.fontSize}"
                      .theme="${this.theme}"
                    ></app-monaco-diff>
                  `}
        </div>
      </div>
    `;
  }

  private renderMain() {
    const g = getTranslation(this.lang).libraryGit;
    const status = this.status;

    if (status?.errorCode === 'git_missing') {
      return html`
        <div class="git-empty">
          <div class="git-empty-icon">${iconAlertTriangle(18)}</div>
          <div class="git-empty-title">${g.gitMissingTitle}</div>
          <div class="git-empty-desc">${g.gitMissingDesc}</div>
        </div>
      `;
    }

    if (!this.loading && status && !status.isRepo) {
      return html`
        <div class="git-empty">
          <div class="git-empty-icon">${iconGithub(18)}</div>
          <div class="git-empty-title">${g.notRepoTitle}</div>
          <div class="git-empty-desc">${g.notRepoDesc}</div>
          <app-button
            class="git-btn-init"
            variant="primary"
            size="sm"
            ?disabled="${Boolean(this.busyAction)}"
            @click="${() => this.emit('git-init')}"
          >
            ${iconGithub(13)}
            ${g.initRepo}
          </app-button>
        </div>
      `;
    }

    const allFiles = status?.files ?? [];
    const filtered = this.getFilteredFiles();
    const groups = groupGitFiles(filtered);
    const checkedCount = allFiles.filter((f) => this.checkedPaths.has(f.path)).length;
    const filteredCheckedCount = filtered.filter((f) => this.checkedPaths.has(f.path)).length;
    const allFilteredChecked = filtered.length > 0 && filteredCheckedCount === filtered.length;
    const canCommit =
      checkedCount > 0 && this.commitMessage.trim().length > 0 && !this.busyAction;
    const hasRemote = Boolean(status?.remoteName);

    return html`
      <div class="git-header">
        <div class="git-meta">
          <span class="git-branch-pill" title="${g.branchLabel}">
            ${iconGithub(14)}
            ${status?.detached ? g.detachedHead : status?.branch || '—'}
          </span>
          ${hasRemote
            ? html`
                <span class="git-ab">
                  ${g.aheadBehind
                    .replace('{a}', String(status?.ahead ?? 0))
                    .replace('{b}', String(status?.behind ?? 0))}
                </span>
                <span class="git-remote" title="${status?.remoteUrl || status?.remoteName || ''}">
                  ${status?.remoteUrl || status?.remoteName}
                </span>
              `
            : html`<span class="git-remote">${g.remoteLabel}: ${g.noRemote}</span>`}
        </div>
        <div class="git-actions">
          <app-button
            variant="ghost"
            size="sm"
            ?disabled="${Boolean(this.busyAction)}"
            title="${g.refreshWithFetch}"
            @click="${() => this.emit('git-refresh', { fetchRemote: true })}"
          >
            ${iconRefreshCw(13)}
            ${g.refresh}
          </app-button>
          <app-button
            class="git-btn-sync"
            variant="outline"
            size="sm"
            ?disabled="${!hasRemote || Boolean(this.busyAction)}"
            @click="${() => this.emit('git-pull')}"
          >
            ${iconDownload(13)}
            ${this.busyAction === 'pull' ? g.pulling : g.pull}
          </app-button>
          <app-button
            class="git-btn-sync"
            variant="primary"
            size="sm"
            ?disabled="${!hasRemote || Boolean(this.busyAction)}"
            @click="${() => this.emit('git-push')}"
          >
            ${iconUpload(13)}
            ${this.busyAction === 'push' ? g.pushing : g.push}
          </app-button>
        </div>
      </div>

      <div class="git-body">
        <div class="git-sidebar">
          <div class="git-list-head">
            <label class="git-select-all">
              <input
                type="checkbox"
                class="git-file-check"
                .checked="${allFilteredChecked}"
                ?disabled="${filtered.length === 0}"
                @change="${(e: Event) =>
                  this.toggleSelectAll((e.target as HTMLInputElement).checked)}"
              />
              <span>
                ${g.selectAll
                  .replace('{c}', String(checkedCount))
                  .replace('{t}', String(allFiles.length))}
              </span>
            </label>
          </div>

          <div class="git-filter-wrap">
            <input
              type="text"
              class="git-filter-input"
              placeholder="${g.filterPlaceholder}"
              .value="${this.filterQuery}"
              @input="${(e: Event) => {
                this.filterQuery = (e.target as HTMLInputElement).value;
              }}"
            />
          </div>

          <div class="git-file-list">
            ${allFiles.length === 0
              ? html`
                  <div class="git-empty">
                    <div class="git-empty-icon">${iconCheckCircle(18)}</div>
                    <div class="git-empty-title">${g.noChangesTitle}</div>
                    <div class="git-empty-desc">${g.noChangesDesc}</div>
                  </div>
                `
              : groups.map(
                  (grp) => html`
                    <div class="git-group">
                      <div class="git-group-label">
                        <span>${this.groupLabel(grp.key)}</span>
                        <span>${grp.files.length}</span>
                      </div>
                      ${grp.files.map((file) => {
                        const meta = gitStatusBadgeMeta(file.status);
                        const checked = this.checkedPaths.has(file.path);
                        const isSelected = this.selectedFile === file.path;
                        const slash = file.path.lastIndexOf('/');
                        const base = slash >= 0 ? file.path.slice(slash + 1) : file.path;
                        const dir = slash >= 0 ? file.path.slice(0, slash) : '';
                        return html`
                          <div
                            class="git-file-row ${isSelected ? 'is-selected' : ''}"
                            title="${file.path}"
                            @click="${() => this.emit('git-select-file', { path: file.path })}"
                          >
                            <input
                              type="checkbox"
                              class="git-file-check"
                              .checked="${checked}"
                              @click="${(e: Event) => e.stopPropagation()}"
                              @change="${(e: Event) =>
                                this.toggleFileCheck(
                                  file.path,
                                  (e.target as HTMLInputElement).checked,
                                )}"
                            />
                            <span class="git-file-name">
                              ${base}${dir ? html` <span class="git-file-dir">${dir}</span>` : nothing}
                            </span>
                            <span
                              class="git-badge ${meta.cssClass}"
                              title="${this.statusTitle(meta.titleKey)}"
                            >
                              ${meta.letter}
                            </span>
                          </div>
                        `;
                      })}
                    </div>
                  `,
                )}
          </div>

          <div class="git-commit-box">
            <textarea
              class="git-commit-input"
              placeholder="${g.commitPlaceholder}"
              aria-label="${g.commitMessageLabel}"
              .value="${this.commitMessage}"
              @input="${(e: Event) => {
                this.commitMessage = (e.target as HTMLTextAreaElement).value;
              }}"
              @keydown="${(e: KeyboardEvent) => {
                if ((e.ctrlKey || e.metaKey) && e.key === 'Enter' && canCommit) {
                  e.preventDefault();
                  this.handleCommit();
                }
              }}"
            ></textarea>
            <div class="git-commit-actions">
              <app-button
                class="git-btn-commit"
                variant="primary"
                size="sm"
                ?disabled="${!canCommit}"
                @click="${this.handleCommit}"
              >
                ${iconCheck(13)}
                ${this.busyAction === 'commit' ? g.committing : g.commit}
              </app-button>
            </div>
          </div>
        </div>

        ${this.renderDiffPane()}
      </div>
    `;
  }

  render() {
    const t = getTranslation(this.lang);
    const g = t.libraryGit;
    const caption = this.libraryName ? `${g.modalTitle} — ${this.libraryName}` : g.modalTitle;
    const statusClass =
      this.noticeKind === 'error'
        ? 'git-status-bar is-error'
        : this.noticeKind === 'ok'
          ? 'git-status-bar is-ok'
          : 'git-status-bar';

    return html`
      <app-modal
        .open="${this.open}"
        .caption="${caption}"
        size="full"
        style="--modal-body-padding: 0rem; --modal-body-gap: 0rem;"
        @close="${() => this.emit('git-close')}"
      >
        <div class="git-shell">
          ${this.renderMain()}
          <div class="${statusClass}" role="status" aria-live="polite">
            <span class="git-status-text" title="${this.noticeText || ''}">
              ${this.noticeText || '\u00A0'}
            </span>
          </div>
        </div>
        <app-button
          slot="footer"
          variant="ghost"
          size="sm"
          @click="${() => this.emit('git-close')}"
        >
          ${t.common.close}
        </app-button>
      </app-modal>
    `;
  }
}
