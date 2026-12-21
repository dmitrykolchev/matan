import { LitElement, html, nothing } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { getTranslation } from '../../../i18n';
import type { SupportedLang } from '../../../types';
import { classifyFileKind, fileBadgeLabel, formatFileSize } from '../../../domain/file-types';
import {
  makeLibraryDocPath,
  type FileLibrary,
  type LibraryDisplayRow,
} from '../../../domain/libraries';
import {
  iconAlertTriangle,
  iconArrowUpRight,
  iconChevronDown,
  iconChevronRight,
  iconEdit,
  iconFile,
  iconFileCode,
  iconFilePlus,
  iconFileText,
  iconFolder,
  iconFolderOpen,
  iconImage,
  iconPlus,
  iconRefreshCw,
  iconSearch,
  iconTable,
  iconTrash,
  iconX,
} from '../../common/icons';
import '../../common/app-select/app-select';
import type { SelectChangeDetail } from '../../common/app-select/app-select';
import baseStyles from '../../../styles/base.css';
import styles from './viewer-library-tree.css';

@customElement('viewer-library-tree')
export class ViewerLibraryTree extends LitElement {
  @property() lang: SupportedLang = 'ru';
  @property({ type: Boolean }) webLibrary = false;
  @property({ attribute: false }) libraries: FileLibrary[] = [];
  @property() activeLibraryId = '';
  // the lazy tree: rows are precomputed by the shell (loaded folders only, or
  // search results); loadingDirs/truncatedDirs drive the per-folder indicators
  @property({ attribute: false }) rows: LibraryDisplayRow[] = [];
  @property({ type: Number }) matchCount = 0;
  @property() filter = '';
  @property() activeDocFile = '';
  @property({ type: Boolean }) loading = false;
  @property({ attribute: false }) loadingDirs: string[] = [];
  @property({ attribute: false }) truncatedDirs: string[] = [];
  @property({ type: Boolean }) searchTruncated = false;
  @property({ type: Number }) totalFiles = 0;
  @property({ attribute: false }) customPluginExts: string[] = [];
  // the «new file» prompt the shell opened for one folder (null closes it)
  @property({ attribute: false }) newFileDialog: { dir: string } | null = null;
  @property() newFileError = '';

  static styles = [baseStyles, styles];

  private emit(name: string, detail?: unknown) {
    this.dispatchEvent(new CustomEvent(name, { detail, bubbles: true, composed: true }));
  }

  // the name input takes focus once per opened folder
  private newFileFocusedDir: string | null = null;

  updated() {
    const dir = this.newFileDialog?.dir ?? null;
    if (dir === null) {
      this.newFileFocusedDir = null;
      return;
    }
    if (this.newFileFocusedDir !== dir) {
      this.newFileFocusedDir = dir;
      const input = this.renderRoot.querySelector<HTMLInputElement>('.tree-new-file-input');
      if (input) input.focus();
    }
  }

  private renderRefreshIcon() {
    return html`
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M21 12a9 9 0 1 1-2.64-6.36" />
        <polyline points="21 3 21 9 15 9" />
      </svg>
    `;
  }

  private renderFileIcon(relPath: string) {
    const extSet = this.customPluginExts.length ? new Set(this.customPluginExts) : undefined;
    const kind = classifyFileKind(relPath, extSet);
    switch (kind) {
      case 'markdown':
        return { icon: iconFileText(14), cls: 'is-markdown' };
      case 'image':
        return { icon: iconImage(14), cls: 'is-image' };
      case 'convertible-text':
        return { icon: iconTable(14), cls: 'is-data' };
      case 'convertible-binary':
      case 'binary':
        return { icon: iconFile(14), cls: 'is-binary' };
      case 'code':
      default:
        return { icon: iconFileCode(14), cls: 'is-code' };
    }
  }

  render() {
    const t = getTranslation(this.lang);
    const lib = t.libraries;

    if (this.webLibrary) {
      return html`
        <div class="lib-panel">
          <div class="lib-empty">
            <span class="lib-empty-icon">${iconFolder(24)}</span>
            <p class="lib-empty-title">${lib.webModeTitle}</p>
            <p class="lib-empty-desc">${lib.webModeDesc}</p>
          </div>
        </div>
      `;
    }

    if (this.libraries.length === 0) {
      return html`
        <div class="lib-panel">
          <div class="lib-empty">
            <span class="lib-empty-icon">${iconFolderOpen(26)}</span>
            <p class="lib-empty-title">${lib.emptyTitle}</p>
            <p class="lib-empty-desc">${lib.emptyDesc}</p>
            <button type="button" class="lib-cta" @click="${() => this.emit('lib-add')}">
              ${iconPlus(14)}
              <span>${lib.addAction}</span>
            </button>
          </div>
        </div>
      `;
    }

    const activeLib = this.libraries.find((l) => l.id === this.activeLibraryId) ?? this.libraries[0];
    const rows = this.rows;

    return html`
      <div class="lib-panel">
        <div class="lib-switcher-row">
          <app-select
            class="lib-select"
            size="sm"
            .options="${this.libraries.map((entry) => ({ value: entry.id, label: entry.name }))}"
            .value="${activeLib.id}"
            @change="${(e: CustomEvent<SelectChangeDetail>) => {
              this.emit('lib-select', { id: e.detail.value });
            }}"
          ></app-select>
          <button
            type="button"
            class="lib-icon-btn is-primary"
            title="${lib.addAction}"
            aria-label="${lib.addAction}"
            @click="${() => this.emit('lib-add')}"
          >
            ${iconPlus(14)}
          </button>
          <button
            type="button"
            class="lib-icon-btn"
            title="${lib.refreshAction}"
            aria-label="${lib.refreshAction}"
            @click="${() => this.emit('lib-refresh', { id: activeLib.id })}"
          >
            ${this.renderRefreshIcon()}
          </button>
        </div>

        <div class="lib-meta-row">
          <span class="lib-path" title="${activeLib.path}">${activeLib.path}</span>
          <span class="lib-count">${this.filter.trim() ? this.matchCount : this.totalFiles}</span>
          <span class="lib-meta-actions">
            <button
              type="button"
              class="lib-mini-btn"
              title="${lib.renameAction}"
              aria-label="${lib.renameAction}"
              @click="${() => this.emit('lib-edit', { library: activeLib })}"
            >
              ${iconEdit(12)}
            </button>
            <button
              type="button"
              class="lib-mini-btn is-danger"
              title="${lib.removeAction}"
              aria-label="${lib.removeAction}"
              @click="${() => this.emit('lib-remove', { id: activeLib.id })}"
            >
              ${iconTrash(12)}
            </button>
          </span>
        </div>

        ${!activeLib.exists
          ? html`
              <div class="lib-missing">
                <div class="lib-missing-head">
                  ${iconAlertTriangle(14)}
                  <span>${lib.missingTitle}</span>
                </div>
                <span>${lib.missingDesc}</span>
                <div class="lib-missing-actions">
                  <button type="button" class="lib-cta" @click="${() => this.emit('lib-edit', { library: activeLib })}">
                    ${lib.relocateAction}
                  </button>
                  <button type="button" class="lib-icon-btn is-danger" style="width:auto;padding:0 10px;" @click="${() => this.emit('lib-remove', { id: activeLib.id })}">
                    ${lib.removeAction}
                  </button>
                </div>
              </div>
            `
          : html`
              <div class="lib-search">
                <span class="lib-search-icon">${iconSearch(13)}</span>
                <input
                  type="search"
                  class="lib-search-input"
                  .value="${this.filter}"
                  placeholder="${lib.filterPlaceholder}"
                  aria-label="${lib.filterPlaceholder}"
                  @input="${(e: InputEvent) => {
                    this.emit('lib-filter', { value: (e.target as HTMLInputElement).value });
                  }}"
                />
                ${this.filter
                  ? html`
                      <button
                        type="button"
                        class="lib-search-clear"
                        aria-label="${t.common.close}"
                        @click="${() => this.emit('lib-filter', { value: '' })}"
                      >
                        ${iconX(12)}
                      </button>
                    `
                  : nothing}
              </div>

              ${this.loading
                ? html`
                    <div class="lib-skeleton" aria-busy="true">
                      <div class="lib-skeleton-row"></div>
                      <div class="lib-skeleton-row"></div>
                      <div class="lib-skeleton-row"></div>
                      <div class="lib-skeleton-row"></div>
                      <div class="lib-skeleton-row"></div>
                    </div>
                  `
                : rows.length === 0
                  ? html`
                      <div class="tree-notice">
                        ${this.filter.trim() ? lib.noMatches : lib.emptyFolder}
                      </div>
                    `
                  : html`
                      <div class="lib-tree-scroll" role="tree" aria-label="${activeLib.name}">
                        ${rows.map((row) => {
                          const indentPx = 8 + row.depth * 14;
                          if (row.kind === 'dir') {
                            const toggle = () =>
                              this.emit('lib-toggle-dir', {
                                libraryId: activeLib.id,
                                path: row.path,
                              });
                            return html`
                              <div
                                role="treeitem"
                                tabindex="0"
                                aria-expanded="${row.collapsed ? 'false' : 'true'}"
                                class="tree-row is-dir"
                                style="padding-left: ${indentPx}px"
                                title="${row.path}"
                                @click="${toggle}"
                                @keydown="${(e: KeyboardEvent) => {
                                  if (e.key === 'Enter' || e.key === ' ') {
                                    e.preventDefault();
                                    toggle();
                                  }
                                }}"
                              >
                                <span class="tree-chevron">
                                  ${row.collapsed ? iconChevronRight(12) : iconChevronDown(12)}
                                </span>
                                <span class="tree-icon">
                                  ${row.collapsed ? iconFolder(14) : iconFolderOpen(14)}
                                </span>
                                <span class="tree-name">${row.name}</span>
                                <span class="tree-row-actions">
                                  <button
                                    type="button"
                                    class="tree-action-btn"
                                    title="${lib.refreshDirAction}"
                                    aria-label="${lib.refreshDirAction}"
                                    @click="${(e: MouseEvent) => {
                                      e.stopPropagation();
                                      this.emit('lib-dir-refresh', {
                                        libraryId: activeLib.id,
                                        path: row.path,
                                      });
                                    }}"
                                  >
                                    ${iconRefreshCw(12)}
                                  </button>
                                  <button
                                    type="button"
                                    class="tree-action-btn"
                                    title="${lib.openDirAction}"
                                    aria-label="${lib.openDirAction}"
                                    @click="${(e: MouseEvent) => {
                                      e.stopPropagation();
                                      this.emit('lib-dir-open', {
                                        libraryId: activeLib.id,
                                        path: row.path,
                                      });
                                    }}"
                                  >
                                    ${iconArrowUpRight(12)}
                                  </button>
                                  <button
                                    type="button"
                                    class="tree-action-btn"
                                    title="${lib.newFileAction}"
                                    aria-label="${lib.newFileAction}"
                                    @click="${(e: MouseEvent) => {
                                      e.stopPropagation();
                                      this.emit('lib-new-file-open', {
                                        libraryId: activeLib.id,
                                        dir: row.path,
                                      });
                                    }}"
                                  >
                                    ${iconFilePlus(12)}
                                  </button>
                                </span>
                              </div>
                              ${this.newFileDialog && this.newFileDialog.dir === row.path
                                ? html`
                                    <div class="tree-new-file" style="padding-left: ${indentPx + 14}px">
                                      <input
                                        class="tree-new-file-input"
                                        type="text"
                                        placeholder="${lib.newFilePlaceholder}"
                                        aria-label="${lib.newFilePlaceholder}"
                                        @keydown="${(e: KeyboardEvent) => {
                                          if (e.key === 'Enter') {
                                            e.preventDefault();
                                            this.emit('lib-new-file-submit', {
                                              name: (e.target as HTMLInputElement).value,
                                            });
                                          } else if (e.key === 'Escape') {
                                            this.emit('lib-new-file-cancel');
                                          }
                                        }}"
                                      />
                                      ${this.newFileError
                                        ? html`
                                            <span class="tree-new-file-error">${this.newFileError}</span>
                                          `
                                        : nothing}
                                    </div>
                                  `
                                : nothing}
                              ${!row.collapsed && this.loadingDirs.includes(row.path)
                                ? html`
                                    <div
                                      class="tree-dir-loading"
                                      style="padding-left: ${indentPx + 14}px"
                                      aria-hidden="true"
                                    >
                                      <div class="lib-skeleton-row"></div>
                                    </div>
                                  `
                                : nothing}
                              ${this.truncatedDirs.includes(row.path)
                                ? html`<div class="tree-notice">${lib.truncatedNotice}</div>`
                                : nothing}
                            `;
                          }
                          const docKey = makeLibraryDocPath(activeLib.id, row.path);
                          const isActive = this.activeDocFile === docKey;
                          const { icon, cls } = this.renderFileIcon(row.path);
                          return html`
                            <button
                              type="button"
                              role="treeitem"
                              aria-selected="${isActive ? 'true' : 'false'}"
                              class="tree-row ${isActive ? 'is-active' : ''}"
                              style="padding-left: ${indentPx + 14}px"
                              title="${row.path} · ${formatFileSize(row.size)}"
                              @click="${() =>
                                this.emit('lib-open-file', {
                                  libraryId: activeLib.id,
                                  relPath: row.path,
                                  name: row.name,
                                  size: row.size,
                                })}"
                            >
                              <span class="tree-icon ${cls}">${icon}</span>
                              <span class="tree-name">${row.name}</span>
                              <span class="tree-badge">${fileBadgeLabel(row.name)}</span>
                            </button>
                          `;
                        })}
                        ${this.searchTruncated
                          ? html`
                              <div class="tree-notice">
                                ${lib.searchTruncatedNotice.replace('{n}', String(this.matchCount))}
                              </div>
                            `
                          : nothing}
                      </div>
                    `}
            `}
      </div>
    `;
  }
}
