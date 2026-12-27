import { LitElement, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { createRef, ref } from 'lit/directives/ref.js';
import { getTranslation, type TranslationType } from '../../i18n';
import type { SupportedLang } from '../../types';
import { isTauri } from '../../domain/api';
import {
  iconAlertTriangle,
  iconBookOpen,
  iconCheck,
  iconChevronDown,
  iconChevronRight,
  iconChevronsUp,
  iconEdit,
  iconFilePlus,
  iconFileText,
  iconFolderOpen,
  iconGithub,
  iconInfo,
  iconLayers,
  iconMessageSquare,
  iconPlus,
  iconSearch,
  iconTrash,
  iconX,
} from '../common/icons';
import '../common/app-button/app-button';
import '../common/app-select/app-select';
import type { SelectChangeDetail } from '../common/app-select/app-select';
import './viewer-library-tree/viewer-library-tree';
import type { ViewerLibraryTree } from './viewer-library-tree/viewer-library-tree';
import './viewer-library-info/viewer-library-info';
import './viewer-problems-panel/viewer-problems-panel';
import type { OpenFile } from '../../domain/api';
import type { BookLintIssue } from '../../domain/book-lint';
import { fileBaseName } from '../../domain/file-types';
import type { FileLibrary, FileManagerPlatform, LibraryDisplayRow, LibraryEntryMeta } from '../../domain/libraries';
import type { GitFileStatusKind } from '../../domain/library-git';
import { formatParentDir } from '../../domain/open-files';
import { sectionDepth, tocSectionKey, type Toc, type TocChapter, type TocSection } from '../../domain/toc';
import baseStyles from '../../styles/reset.css';
import styles from './viewer-sidebar.css';

// the sidebar of the viewer shell: the Opened Files panel, the book TOC (part
// labels, chapter links and the chapter's section rows), the TOC filter and the
// reading progress. A dumb renderer over the shell state (props) that reports the
// reader intents back as events; the shell keeps the state and the orchestration.
// The host is display: contents so the <aside> stays a direct flex item of .body,
// exactly as when the markup lived in the shell template.
@customElement('viewer-sidebar')
export class ViewerSidebar extends LitElement {
  @property() lang: SupportedLang = 'en';
  @property({ type: Boolean }) externalDoc = false;
  @property({ type: Boolean }) webLibrary = false;
  @property() platform: FileManagerPlatform = 'unknown';
  @property() rootPath = '';
  @property({ type: Boolean }) rootFound = true;
  @property({ type: Boolean }) canChooseRoot = false;
  @property() contentsFile = 'contents.md';
  @property({ attribute: false }) toc: Toc | null = null;
  @property() bookTitle = '';
  @property() activeChapterId: string | null = null;
  // the scroll-spy section key of the active chapter (null for any other chapter)
  @property({ attribute: false }) activeSectionKey: string | null = null;
  @property() filter = '';
  @property({ attribute: false }) collapsedParts: string[] = [];
  @property({ attribute: false }) collapsedChapters: string[] = [];
  @property({ attribute: false }) completedChapters: string[] = [];
  @property({ attribute: false }) chapterAnnCounts: Record<string, number> = {};
  @property({ attribute: false }) openFiles: OpenFile[] = [];
  @property({ type: Boolean }) filesCollapsed = false;
  @property() activeTab: 'book' | 'libraries' | 'files' | 'problems' = 'book';
  @property({ attribute: false }) lintIssues: BookLintIssue[] = [];
  @property({ type: Boolean }) lintScanning = false;
  @property() lintScopeLabel = '';
  @property() docFile = '';
  @property({ type: Boolean }) hasActiveBook = false;
  // the shell decides when the book section exists: a book opened explicitly
  // for reading (or a book document on screen); a startup-restored book does
  // not open the section until the reader opens one
  @property({ type: Boolean }) bookSectionOpen = false;
  @property({ type: Boolean }) mobile = false;
  @property({ attribute: false }) libraries: FileLibrary[] = [];
  @property() activeLibraryId = '';
  @property({ attribute: false }) libraryRows: LibraryDisplayRow[] = [];
  @property({ type: Number }) libraryMatchCount = 0;
  @property() libraryFilter = '';
  @property({ type: Boolean }) libraryLoading = false;
  @property({ attribute: false }) libraryLoadingDirs: string[] = [];
  @property({ attribute: false }) libraryTruncatedDirs: string[] = [];
  @property({ type: Boolean }) librarySearchTruncated = false;
  @property({ type: Number }) libraryTotalFiles = 0;
  @property({ attribute: false }) customPluginExts: string[] = [];
  @property({ attribute: false }) libraryNewFileDialog: { dir: string; kind: 'file' | 'folder' } | null = null;
  @property() libraryNewFileError = '';
  @property({ attribute: false }) libraryRenameDialog: {
    libraryId: string;
    path: string;
    name: string;
    kind: 'file' | 'dir';
  } | null = null;
  @property() libraryRenameError = '';
  @property() libraryMoveError = '';
  @property({ type: Number }) libraryMoveErrorSeq = 0;
  @property({ type: Boolean }) hasCompareSelected = false;
  @property() compareSelectedPath = '';
  @property({ type: Boolean }) libraryInfoOpen = false;
  @property({ type: String }) librarySelectedPath: string | null = null;
  @property({ attribute: false }) librarySelectedMeta: LibraryEntryMeta | null = null;
  @property({ type: Boolean }) librarySelectedMetaLoading = false;
  @property({ type: Boolean }) gitIsRepo = false;
  @property({ type: Number }) gitDirtyCount = 0;
  @property({ type: Number }) gitAheadCount = 0;
  @property({ attribute: false }) gitFileStatuses: Map<string, GitFileStatusKind> | null = null;
  @property({ attribute: false }) gitDirChanges: Set<string> | null = null;

  private libraryTreeRef = createRef<ViewerLibraryTree>();

  static styles = [baseStyles, styles];

  private emit(name: string, detail?: unknown) {
    this.dispatchEvent(new CustomEvent(name, { detail, bubbles: true, composed: true }));
  }

  private renderRefreshIcon() {
    return html`
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M21 12a9 9 0 1 1-2.64-6.36" />
        <polyline points="21 3 21 9 15 9" />
      </svg>
    `;
  }

  // the library selection block lives in the sidebar header (under the tabs) and
  // only shows for the libraries tab: switcher, meta row and the name filter —
  // the tree itself is the only thing left in the panel body
  private renderLibSwitcher(t: TranslationType) {
    const lib = t.libraries;
    const activeLib = this.libraries.find((l) => l.id === this.activeLibraryId) ?? this.libraries[0];
    return html`
      <div class="sb-lib-block">
        <div class="sb-lib-switcher-row">
          <app-select
            class="sb-lib-select"
            size="sm"
            .options="${[...this.libraries]
              .sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: 'base' }))
              .map((entry) => ({
                value: entry.id,
                label: entry.name,
                // the folder of the project disambiguates same-named entries
                subtitle: fileBaseName(entry.path),
                // git-integrated projects carry the git glyph in the switcher
                icon: entry.isGit ? iconGithub(13) : undefined,
              }))}"
            .value="${activeLib.id}"
            @change="${(e: CustomEvent<SelectChangeDetail>) => {
              this.emit('lib-select', { id: e.detail.value });
            }}"
          ></app-select>
          <button
            type="button"
            class="sb-lib-icon-btn is-primary"
            title="${lib.addAction}"
            aria-label="${lib.addAction}"
            @click="${() => this.emit('lib-add')}"
          >
            ${iconPlus(14)}
          </button>
          <button
            type="button"
            class="sb-lib-icon-btn"
            title="${lib.refreshAction}"
            aria-label="${lib.refreshAction}"
            @click="${() => this.emit('lib-refresh', { id: activeLib.id })}"
          >
            ${this.renderRefreshIcon()}
          </button>
          <button
            type="button"
            class="sb-lib-icon-btn"
            title="${lib.collapseAllAction}"
            aria-label="${lib.collapseAllAction}"
            @click="${() => this.emit('lib-collapse-all')}"
          >
            ${iconChevronsUp(14)}
          </button>
          ${!this.webLibrary
            ? (() => {
                const badgeCount = this.gitDirtyCount > 0 ? this.gitDirtyCount : this.gitAheadCount;
                const title = this.gitIsRepo
                  ? this.gitDirtyCount > 0
                    ? t.libraryGit.openButtonChanges.replace('{n}', String(this.gitDirtyCount))
                    : t.libraryGit.openButtonClean
                  : t.libraryGit.openButton;
                return html`
                  <button
                    type="button"
                    class="sb-lib-icon-btn has-git-badge ${this.gitIsRepo && badgeCount > 0 ? 'is-git-dirty' : ''}"
                    title="${title}"
                    aria-label="${title}"
                    @click="${() => this.emit('lib-git-open', { id: activeLib.id })}"
                  >
                    ${iconGithub(14)}
                    ${this.gitIsRepo && badgeCount > 0
                      ? html`<span class="sb-lib-git-badge">${badgeCount > 99 ? '99+' : badgeCount}</span>`
                      : nothing}
                  </button>
                `;
              })()
            : nothing}
          <button
            type="button"
            class="sb-lib-icon-btn ${this.libraryInfoOpen ? 'is-active' : ''}"
            title="${this.libraryInfoOpen ? lib.infoToggleHide : lib.infoToggleShow}"
            aria-label="${this.libraryInfoOpen ? lib.infoToggleHide : lib.infoToggleShow}"
            aria-pressed="${this.libraryInfoOpen ? 'true' : 'false'}"
            @click="${() => this.emit('lib-info-toggle')}"
          >
            ${iconInfo(14)}
          </button>
        </div>

        <div class="sb-lib-meta-row">
          <span class="sb-lib-path" title="${activeLib.path}">${activeLib.path}</span>
          <span class="sb-lib-count">${this.libraryFilter.trim() ? this.libraryMatchCount : this.libraryTotalFiles}</span>
          <span class="sb-lib-meta-actions">
            <button
              type="button"
              class="sb-lib-mini-btn"
              title="${lib.renameAction}"
              aria-label="${lib.renameAction}"
              @click="${() => this.emit('lib-edit', { library: activeLib })}"
            >
              ${iconEdit(12)}
            </button>
            <button
              type="button"
              class="sb-lib-mini-btn is-danger"
              title="${lib.removeAction}"
              aria-label="${lib.removeAction}"
              @click="${() => this.emit('lib-remove', { id: activeLib.id })}"
            >
              ${iconTrash(12)}
            </button>
          </span>
        </div>

        <div class="sb-lib-search">
          <span class="sb-lib-search-icon">${iconSearch(13)}</span>
          <input
            type="search"
            class="sb-lib-search-input"
            .value="${this.libraryFilter}"
            placeholder="${lib.filterPlaceholder}"
            aria-label="${lib.filterPlaceholder}"
            @input="${(e: InputEvent) => {
              this.emit('lib-filter', { value: (e.target as HTMLInputElement).value });
            }}"
            @keydown="${(e: KeyboardEvent) => {
              if (e.key === 'Escape' && this.libraryFilter) {
                e.preventDefault();
                e.stopPropagation();
                this.emit('lib-filter', { value: '' });
              } else if (e.key === 'ArrowDown') {
                e.preventDefault();
                this.libraryTreeRef.value?.focusFirstItem();
              }
            }}"
          />
          ${this.libraryFilter
            ? html`
                <button
                  type="button"
                  class="sb-lib-search-clear"
                  aria-label="${t.common.close}"
                  @click="${() => this.emit('lib-filter', { value: '' })}"
                >
                  ${iconX(12)}
                </button>
              `
            : nothing}
        </div>
      </div>
    `;
  }

  render() {
    const t = getTranslation(this.lang);
    // the «Book» section exists only while a book is open for reading; with no
    // book open the reader opens one from the shelf or continues the last book
    const hasBookSection = this.bookSectionOpen;
    // the book section and the book lint exist only while a book is open for
    // reading; without one the reader falls back to the projects tab
    const activeTab: 'book' | 'libraries' | 'files' | 'problems' =
      this.activeTab === 'files'
        ? 'files'
        : this.activeTab === 'libraries'
          ? 'libraries'
          : this.activeTab === 'problems'
            ? hasBookSection
              ? 'problems'
              : 'libraries'
            : hasBookSection
              ? 'book'
              : 'libraries';

    return html`
      <aside class="sidebar ${this.externalDoc ? 'is-external-mode' : ''} ${activeTab === 'libraries' ? 'is-libraries-mode' : ''}">
        <div class="sidebar-topbar">
        <div class="sidebar-header">
          <div class="sidebar-tabs" role="tablist" aria-label="${t.viewer.tocTitle}">
            ${hasBookSection
              ? html`
                  <button
                    type="button"
                    role="tab"
                    id="sidebar-tab-book"
                    class="sidebar-tab ${activeTab === 'book' ? 'is-active' : ''}"
                    aria-selected="${activeTab === 'book' ? 'true' : 'false'}"
                    aria-controls="sidebar-panel-book"
                    @click="${() => this.emit('set-sidebar-tab', { tab: 'book' })}"
                  >
                    ${iconBookOpen(14)}
                    <span>${t.viewer.sidebarTabBook}</span>
                  </button>
                `
              : nothing}
            <button
              type="button"
              role="tab"
              id="sidebar-tab-libraries"
              class="sidebar-tab ${activeTab === 'libraries' ? 'is-active' : ''}"
              aria-selected="${activeTab === 'libraries' ? 'true' : 'false'}"
              aria-controls="sidebar-panel-libraries"
              @click="${() => this.emit('set-sidebar-tab', { tab: 'libraries' })}"
            >
              ${iconFolderOpen(14)}
              <span>${t.viewer.sidebarTabLibraries}</span>
              ${this.libraries.length > 0
                ? html`<span class="sidebar-tab-badge">${this.libraries.length}</span>`
                : ''}
            </button>
            <button
              type="button"
              role="tab"
              id="sidebar-tab-files"
              class="sidebar-tab ${activeTab === 'files' ? 'is-active' : ''}"
              aria-selected="${activeTab === 'files' ? 'true' : 'false'}"
              aria-controls="sidebar-panel-files"
              @click="${() => this.emit('set-sidebar-tab', { tab: 'files' })}"
            >
              ${iconFileText(14)}
              <span>${t.viewer.sidebarTabFiles}</span>
              ${this.openFiles.length > 0
                ? html`<span class="sidebar-tab-badge">${this.openFiles.length}</span>`
                : ''}
            </button>
            ${hasBookSection
              ? html`
                  <button
                    type="button"
                    role="tab"
                    id="sidebar-tab-problems"
                    class="sidebar-tab ${activeTab === 'problems' ? 'is-active' : ''}"
                    aria-selected="${activeTab === 'problems' ? 'true' : 'false'}"
                    aria-controls="sidebar-panel-problems"
                    title="${this.lang === 'en' ? 'Problems / Book Lint' : 'Проблемы / Линтинг книги'}"
                    @click="${() => this.emit('set-sidebar-tab', { tab: 'problems' })}"
                  >
                    ${iconAlertTriangle(14)}
                    <span>${this.lang === 'en' ? 'Lint' : 'Линт'}</span>
                    ${this.lintIssues.length > 0
                      ? html`<span class="sidebar-tab-badge">${this.lintIssues.length}</span>`
                      : ''}
                  </button>
                `
              : nothing}
          </div>
          ${this.mobile
            ? html`
                <button
                  type="button"
                  class="outline-close-btn"
                  aria-label="${t.common.close}"
                  title="${t.common.close}"
                  @click="${() => this.emit('close-mobile')}"
                >
                  ${iconX(16)}
                </button>
              `
            : ''}
        </div>

        ${activeTab === 'libraries' && !this.webLibrary && this.libraries.length > 0
          ? this.renderLibSwitcher(t)
          : nothing}
        </div>

        ${activeTab === 'problems'
          ? html`
              <section
                id="sidebar-panel-problems"
                role="tabpanel"
                aria-labelledby="sidebar-tab-problems"
                class="sidebar-tabpanel files-tab-panel"
              >
                <viewer-problems-panel
                  .issues="${this.lintIssues}"
                  .scanning="${this.lintScanning}"
                  .scopeLabel="${this.lintScopeLabel}"
                ></viewer-problems-panel>
              </section>
            `
          : activeTab === 'libraries'
          ? html`
              <section
                id="sidebar-panel-libraries"
                role="tabpanel"
                aria-labelledby="sidebar-tab-libraries"
                class="sidebar-tabpanel files-tab-panel"
              >
                <viewer-library-tree
                  ${ref(this.libraryTreeRef)}
                  .lang="${this.lang}"
                  .webLibrary="${this.webLibrary}"
                  .platform="${this.platform}"
                  .libraries="${this.libraries}"
                  .activeLibraryId="${this.activeLibraryId}"
                  .rows="${this.libraryRows}"
                  .matchCount="${this.libraryMatchCount}"
                  .filter="${this.libraryFilter}"
                  .activeDocFile="${this.docFile}"
                  .hasActiveDoc="${Boolean(this.docFile)}"
                  .hasCompareSelected="${this.hasCompareSelected}"
                  .compareSelectedPath="${this.compareSelectedPath}"
                  .loading="${this.libraryLoading}"
                  .loadingDirs="${this.libraryLoadingDirs}"
                  .truncatedDirs="${this.libraryTruncatedDirs}"
                  .searchTruncated="${this.librarySearchTruncated}"
                  .customPluginExts="${this.customPluginExts}"
                  .newFileDialog="${this.libraryNewFileDialog}"
                  .newFileError="${this.libraryNewFileError}"
                  .renameDialog="${this.libraryRenameDialog}"
                  .renameError="${this.libraryRenameError}"
                  .moveError="${this.libraryMoveError}"
                  .moveErrorSeq="${this.libraryMoveErrorSeq}"
                  .selectedPath="${this.librarySelectedPath}"
                  .gitIsRepo="${this.gitIsRepo}"
                  .gitFileStatuses="${this.gitFileStatuses}"
                  .gitDirChanges="${this.gitDirChanges}"
                ></viewer-library-tree>
                ${this.libraryInfoOpen && !this.webLibrary && this.libraries.length > 0
                  ? html`
                      <viewer-library-info
                        .lang="${this.lang}"
                        .meta="${this.librarySelectedMeta}"
                        .loading="${this.librarySelectedMetaLoading}"
                        .customPluginExts="${this.customPluginExts}"
                      ></viewer-library-info>
                    `
                  : nothing}
              </section>
            `
          : activeTab === 'files'
          ? html`
              <section
                id="sidebar-panel-files"
                role="tabpanel"
                aria-labelledby="sidebar-tab-files"
                class="sidebar-tabpanel files-tab-panel"
              >
                <div class="files-tab-actions">
                  <button
                    type="button"
                    class="files-tab-btn is-primary"
                    title="${t.viewer.newFileHint}"
                    @click="${() => this.emit('new-file')}"
                  >
                    ${iconFilePlus(14)}
                    <span>${t.viewer.newFile}</span>
                  </button>
                  <button
                    type="button"
                    class="files-tab-btn"
                    title="${t.viewer.openFileHint}"
                    @click="${() => this.emit('open-file')}"
                  >
                    ${iconPlus(14)}
                    <span>${t.viewer.openFile}</span>
                  </button>
                </div>

                ${this.openFiles.length
                  ? html`
                      <div class="files-list">
                        ${this.openFiles.map((file) => {
                          const parentDir = formatParentDir(file.path);
                          const isActive = this.docFile === file.path;
                          return html`
                            <div class="file-row ${isActive ? 'is-active' : ''} ${file.missing ? 'is-missing' : ''}">
                              <a
                                class="file-link ${file.missing ? 'is-missing' : ''}"
                                href="${file.path}"
                                title="${file.path}"
                                @click="${(e: MouseEvent) => {
                                  e.preventDefault();
                                  if (!file.missing) this.emit('open-md-file', { path: file.path });
                                }}"
                              >
                                <span class="file-icon">
                                  ${file.missing ? iconAlertTriangle(13) : iconFileText(13)}
                                </span>
                                <span class="file-meta">
                                  <span class="file-name">${file.name}</span>
                                  ${parentDir ? html`<span class="file-dir">${parentDir}</span>` : ''}
                                </span>
                              </a>
                              <app-button
                                class="file-remove-btn"
                                size="xs"
                                variant="ghost"
                                aria-label="${t.viewer.removeFile}"
                                title="${t.viewer.removeFile}"
                                @click="${() => this.emit('remove-file', { path: file.path })}"
                              >
                                <span slot="start">${iconX(13)}</span>
                              </app-button>
                            </div>
                          `;
                        })}
                      </div>
                    `
                  : html`
                      <div class="files-empty">
                        <span class="files-empty-title">${t.viewer.noOpenFiles}</span>
                      </div>
                    `}
              </section>
            `
          : html`
              <div
                id="sidebar-panel-book"
                role="tabpanel"
                aria-labelledby="sidebar-tab-book"
                class="sidebar-tabpanel sidebar-book-section is-primary-only"
              >
                ${this.externalDoc && this.hasActiveBook
                  ? html`
                      <div class="sidebar-book-return">
                        <button
                          type="button"
                          class="book-return-btn"
                          title="${this.bookTitle}"
                          @click="${() => this.emit('return-to-book')}"
                        >
                          <span class="book-return-icon">${iconBookOpen(15)}</span>
                          <span class="book-return-meta">
                            <span class="book-return-kicker">${t.viewer.returnToBook}</span>
                            <span class="book-return-title">${this.bookTitle}</span>
                          </span>
                          <span class="book-return-arrow">${iconChevronRight(14)}</span>
                        </button>
                      </div>
                    `
                  : ''}
                ${this.bookTitle && (this.toc || this.rootPath)
                  ? html`
                      <div class="sidebar-book-title-bar">
                        <span class="sidebar-book-title-text" title="${this.bookTitle}">${this.bookTitle}</span>
                      </div>
                    `
                  : ''}
                ${this.toc ? this.renderBookProgress(t) : ''}
                ${this.toc
                  ? html`
                      <div class="toc-search">
                        <span class="toc-search-icon">${iconSearch(14)}</span>
                        <input
                          type="search"
                          class="toc-search-input"
                          .value="${this.filter}"
                          placeholder="${t.viewer.tocFilterPlaceholder}"
                          aria-label="${t.viewer.tocFilterPlaceholder}"
                          @input="${(e: InputEvent) => {
                            this.emit('filter-change', { value: (e.target as HTMLInputElement).value });
                          }}"
                        />
                        ${this.filter
                          ? html`
                              <button
                                type="button"
                                class="toc-search-clear"
                                aria-label="${t.common.close}"
                                @click="${() => this.emit('filter-change', { value: '' })}"
                              >
                                ${iconX(13)}
                              </button>
                            `
                          : ''}
                      </div>
                    `
                  : ''}
                <!-- real links: every TOC row points at the book file it opens, so the
                     sidebar is inspectable and the row carries its target. Clicks are
                     intercepted (preventDefault) because the webview serves the app,
                     not the book files; the link target is the chapter path -->
                ${this.toc || this.rootPath
                  ? html`
                      <div class="toc-contents-row">
                        <a
                          class="toc-contents ${this.activeChapterId === 'contents' ? 'is-active' : ''}"
                          href="${this.contentsFile}"
                          title="${this.contentsFile}"
                          @click="${(e: MouseEvent) => {
                            e.preventDefault();
                            this.emit('open-contents');
                          }}"
                        >
                          ${t.viewer.tocTitle}
                        </a>
                        ${this.rootPath && !this.webLibrary
                          ? html`
                              <app-button
                                class="toc-edit-btn"
                                size="xs"
                                variant="ghost"
                                aria-label="${t.authoring.builderShortTitle}"
                                title="${t.authoring.builderTooltip}"
                                @click="${() => this.emit('open-builder')}"
                              >
                                <span slot="start">${iconLayers(14)}</span>
                              </app-button>
                            `
                          : ''}
                      </div>
                    `
                  : ''}
                ${this.toc
                  ? this.renderTocParts(t)
                  : this.rootFound
                    ? html`<div class="sidebar-loading">…</div>`
                    : html`
                          <div class="sidebar-root-missing">
                            <span class="root-prompt">
                              ${t.viewer.rootPrompt.replace('{root}', this.rootPath)}
                            </span>
                            ${!this.webLibrary
                              ? html`
                                  <button
                                    type="button"
                                    class="root-choose"
                                    @click="${() => this.emit('open-builder')}"
                                  >
                                    ${t.authoring.emptyRootCreateToc}
                                  </button>
                                `
                              : ''}
                            ${this.canChooseRoot
                              ? html`
                                  <button
                                    type="button"
                                    class="root-choose"
                                    @click="${() => this.emit('choose-root')}"
                                  >
                                    ${t.viewer.chooseRoot}
                                  </button>
                                `
                              : ''}
                          </div>
                        `}
              </div>
            `}
      </aside>
    `;
  }

  private renderBookProgress(t: TranslationType) {
    if (!this.toc) return nothing;
    const allChapters = this.toc.parts.flatMap((p) => p.chapters);
    if (allChapters.length === 0) return nothing;
    const done = allChapters.filter((ch) => this.completedChapters.includes(ch.file)).length;
    const pct = Math.round((done / allChapters.length) * 100);
    return html`
      <div class="book-progress">
        <div class="book-progress-row">
          <span>${t.viewer.readingProgress.replace('{done}', String(done)).replace('{total}', String(allChapters.length))}</span>
          <span class="mono">${pct}%</span>
        </div>
        <div class="book-progress-track">
          <div class="book-progress-fill" style="width: ${pct}%"></div>
        </div>
      </div>
    `;
  }

  private renderTocParts(t: TranslationType) {
    if (!this.toc) return nothing;
    const query = this.filter.trim().toLowerCase();
    const visibleParts = this.toc.parts
      .map((part) => {
        const chapters = query
          ? part.chapters.filter(
              (ch) =>
                ch.label.toLowerCase().includes(query) ||
                ch.file.toLowerCase().includes(query) ||
                ch.sections.some((sec) => sec.label.toLowerCase().includes(query))
            )
          : part.chapters;
        return { part, chapters };
      })
      .filter((entry) => !query || entry.chapters.length > 0);

    if (query && visibleParts.length === 0) {
      return html`<div class="toc-empty">${t.viewer.tocNoMatches}</div>`;
    }

    return html`
      ${visibleParts.map(({ part, chapters }) => {
        const collapsed = !query && this.collapsedParts.includes(part.label);
        return html`
          <button
            type="button"
            class="toc-part ${collapsed ? 'is-collapsed' : ''}"
            aria-expanded="${collapsed ? 'false' : 'true'}"
            @click="${() => this.emit('toggle-part', { label: part.label })}"
          >
            <span class="toc-part-chevron">${collapsed ? iconChevronRight(13) : iconChevronDown(13)}</span>
            <span>${part.label}</span>
          </button>
          ${collapsed ? '' : chapters.map((ch) => this.renderChapter(ch))}
        `;
      })}
    `;
  }

  // a TOC chapter row: the chapter link plus its sections (the toc.yaml items
  // grandchildren; contents.md fallback builds the same section list). Clicking a
  // section opens the chapter and scrolls to the heading — by the href anchor, or
  // by the section number, which is the reliable key. The chevron collapses the
  // chapter's sections (persisted per book); chapters without sections get no
  // chevron — there is nothing to expand — only a spacer to keep the labels
  // aligned with sectioned chapters, and no (empty) sections block, so the gap
  // after them matches the gap after a collapsed chapter.
  private renderChapter(ch: TocChapter) {
    const t = getTranslation(this.lang);
    const active = this.activeChapterId === ch.id;
    const completed = this.completedChapters.includes(ch.file);
    const noteCount = this.chapterAnnCounts[ch.file] ?? 0;
    const collapsed = !this.filter && this.collapsedChapters.includes(ch.id);
    const activeKey = active ? this.activeSectionKey : null;
    const query = this.filter.trim().toLowerCase();
    const sections = query ? ch.sections.filter((sec) => sec.label.toLowerCase().includes(query)) : ch.sections;
    return html`
      <div class="toc-chapter-wrap ${collapsed ? 'is-collapsed' : ''}">
        <div class="toc-chapter-row">
          ${ch.sections.length > 0
            ? html`
                <button
                  type="button"
                  class="toc-chapter-chevron"
                  aria-expanded="${collapsed ? 'false' : 'true'}"
                  title="${collapsed ? t.viewer.expandSections : t.viewer.collapseSections}"
                  @click="${() => this.emit('toggle-chapter', { id: ch.id })}"
                >
                  ${collapsed ? iconChevronRight(12) : iconChevronDown(12)}
                </button>
              `
            : html`<span class="toc-chapter-chevron-spacer" aria-hidden="true"></span>`}
          <a
            class="toc-chapter ${active ? 'is-active' : ''} ${completed ? 'is-completed' : ''}"
            href="${ch.file}"
            title="${ch.file}"
            aria-current="${active ? 'true' : 'false'}"
            @click="${(e: MouseEvent) => {
              e.preventDefault();
              this.emit('open-chapter', { chapter: ch });
            }}"
          >
            <span class="toc-label">${ch.label}</span>
            <span class="toc-chapter-badges">
              ${noteCount > 0
                ? html`
                    <span
                      class="toc-chapter-notes"
                      title="${t.markdown.notesCountLabel.replace('{n}', String(noteCount))}"
                    >
                      ${iconMessageSquare(11)}
                      <span>${noteCount}</span>
                    </span>
                  `
                : ''}
              ${completed ? html`<span class="toc-chapter-done" title="${t.viewer.completed}">${iconCheck(13)}</span>` : ''}
            </span>
          </a>
        </div>
        ${collapsed || sections.length === 0
          ? ''
          : html`
              <div class="toc-sections">
                ${sections.map((sec, idx) => {
                  const origIdx = ch.sections.indexOf(sec);
                  const depth = sectionDepth(sec, origIdx >= 0 ? origIdx : idx, ch.sections);
                  return this.renderTocSection(ch, sec, tocSectionKey(sec) === activeKey, depth);
                })}
              </div>
            `}
      </div>
    `;
  }

  private renderTocSection(ch: TocChapter, sec: TocSection, isActive: boolean, depth: 1 | 2 = 1) {
    const target = sec.anchor || sec.number || sec.title || undefined;
    return html`
      <a
        class="toc-section ${depth >= 2 ? 'is-sub' : ''} ${isActive ? 'is-active' : ''}"
        href="${ch.file}${sec.anchor ? `#${sec.anchor}` : ''}"
        title="${sec.label}"
        @click="${(e: MouseEvent) => {
          e.preventDefault();
          this.emit('open-section', { chapter: ch, target, label: sec.label });
        }}"
      >
        <span class="toc-section-label">${sec.label}</span>
      </a>
    `;
  }
}
