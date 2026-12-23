import { LitElement, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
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
  iconFolderPlus,
  iconImage,
  iconPlus,
  iconRefreshCw,
  iconTable,
  iconTrash,
  iconX,
} from '../../common/icons';
import baseStyles from '../../../styles/reset.css';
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
  @property({ attribute: false }) customPluginExts: string[] = [];
  // the «new file»/«new folder» prompt the shell opened for one folder (null closes it)
  @property({ attribute: false }) newFileDialog: { dir: string; kind: 'file' | 'folder' } | null = null;
  @property() newFileError = '';
  // the rename prompt the shell opened for one entry (file or folder)
  @property({ attribute: false }) renameDialog: {
    libraryId: string;
    path: string;
    name: string;
    kind: 'file' | 'dir';
  } | null = null;
  @property() renameError = '';
  @property() moveError = '';
  // bumped by the shell on every failed move: a new attempt re-shows the
  // status bar even when the message text repeats
  @property({ type: Number }) moveErrorSeq = 0;
  // the move status bar can be dismissed with its × button; a new error re-shows it
  @state() private statusDismissed = false;

  // drag-and-drop move: the row currently highlighted as a drop target
  // ('' = the library root row), the row being dragged (null = none)
  @state() private dragOverDir: string | null = null;
  @state() private dragSrcPath: string | null = null;

  static styles = [baseStyles, styles];

  private emit(name: string, detail?: unknown) {
    this.dispatchEvent(new CustomEvent(name, { detail, bubbles: true, composed: true }));
  }

  private static readonly DRAG_MIME = 'application/x-matan-lib';

  private startRowDrag(e: DragEvent, path: string) {
    this.dragSrcPath = path;
    if (e.dataTransfer) {
      e.dataTransfer.setData(ViewerLibraryTree.DRAG_MIME, JSON.stringify({ path }));
      e.dataTransfer.effectAllowed = 'move';
    }
  }

  private endRowDrag() {
    this.dragSrcPath = null;
    this.dragOverDir = null;
  }

  private dropOnDir(e: DragEvent, libraryId: string, dir: string) {
    e.preventDefault();
    e.stopPropagation();
    this.dragOverDir = null;
    const raw = e.dataTransfer?.getData(ViewerLibraryTree.DRAG_MIME) || '';
    this.endRowDrag();
    if (!raw) return;
    try {
      const data = JSON.parse(raw) as { path?: string };
      if (data.path && data.path !== dir) {
        this.emit('lib-move', { libraryId, from: data.path, dir });
      }
    } catch {
      // not our payload: ignore the drop
    }
  }

  private rowDragOver(e: DragEvent, dir: string) {
    e.preventDefault();
    if (e.dataTransfer) e.dataTransfer.dropEffect = 'move';
    if (this.dragOverDir !== dir) this.dragOverDir = dir;
  }

  private rowDragLeave(e: DragEvent, dir: string) {
    const rel = e.relatedTarget as Node | null;
    if (!rel || !(e.currentTarget as Node).contains(rel)) {
      if (this.dragOverDir === dir) this.dragOverDir = null;
    }
  }

  // the name input takes focus once per opened folder
  private newFileFocusedDir: string | null = null;
  // the rename input takes focus once per opened prompt, with the text selected
  private renameFocusedPath: string | null = null;

  protected willUpdate(changed: Map<PropertyKey, unknown>) {
    // a fresh move attempt re-shows the status bar after a previous dismissal
    if ((changed.has('moveErrorSeq') || changed.has('moveError')) && this.moveError) {
      this.statusDismissed = false;
    }
  }

  updated() {
    const dir = this.newFileDialog?.dir ?? null;
    if (dir !== null && this.newFileFocusedDir !== dir) {
      this.newFileFocusedDir = dir;
      const input = this.renderRoot.querySelector<HTMLInputElement>('.tree-new-file-input');
      if (input) input.focus();
    }
    if (dir === null) this.newFileFocusedDir = null;

    const rp = this.renameDialog?.path ?? null;
    if (rp !== null && this.renameFocusedPath !== rp) {
      this.renameFocusedPath = rp;
      const input = this.renderRoot.querySelector<HTMLInputElement>('.tree-rename-input');
      if (input) {
        input.focus();
        input.select();
      }
    }
    if (rp === null) this.renameFocusedPath = null;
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

  // the «new file»/«new folder» name prompt shown under a folder row (root row included)
  private renderNewFilePrompt(indentPx: number) {
    const lib = getTranslation(this.lang).libraries;
    const placeholder =
      this.newFileDialog?.kind === 'folder' ? lib.newFolderPlaceholder : lib.newFilePlaceholder;
    return html`
      <div class="tree-new-file" style="padding-left: ${indentPx + 14}px">
        <input
          class="tree-new-file-input"
          type="text"
          placeholder="${placeholder}"
          aria-label="${placeholder}"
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
    `;
  }

  // the rename prompt shown under the row of the entry being renamed: the
  // current name is pre-filled and selected, Enter submits, Escape cancels
  private renderRenamePrompt(indentPx: number) {
    const lib = getTranslation(this.lang).libraries;
    const placeholder = lib.renamePlaceholder;
    return html`
      <div class="tree-new-file" style="padding-left: ${indentPx + 14}px">
        <input
          class="tree-rename-input"
          type="text"
          .value="${this.renameDialog?.name ?? ''}"
          placeholder="${placeholder}"
          aria-label="${placeholder}"
          @keydown="${(e: KeyboardEvent) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              this.emit('lib-rename-submit', {
                name: (e.target as HTMLInputElement).value,
              });
            } else if (e.key === 'Escape') {
              this.emit('lib-rename-cancel');
            }
          }}"
        />
        ${this.renameError
          ? html`
              <span class="tree-new-file-error">${this.renameError}</span>
            `
          : nothing}
      </div>
    `;
  }

  // the library root folder as the tree's root node: it carries the folder
  // actions too, so a file can be created at the library root itself, not only
  // inside its subfolders
  private renderRootRow(activeLib: FileLibrary) {
    const lib = getTranslation(this.lang).libraries;
    return html`
      <div
        role="treeitem"
        aria-expanded="true"
        class="tree-row is-dir is-root ${this.dragOverDir === '' ? 'is-drop-target' : ''}"
        style="padding-left: 8px"
        title="${activeLib.path}"
        @dragover="${(e: DragEvent) => this.rowDragOver(e, '')}"
        @dragleave="${(e: DragEvent) => this.rowDragLeave(e, '')}"
        @drop="${(e: DragEvent) => this.dropOnDir(e, activeLib.id, '')}"
      >
        <span class="tree-chevron">${iconFolderOpen(12)}</span>
        <span class="tree-icon">${iconFolderOpen(14)}</span>
        <span class="tree-name">${activeLib.name}</span>
        <span class="tree-row-actions">
          <button
            type="button"
            class="tree-action-btn"
            title="${lib.refreshDirAction}"
            aria-label="${lib.refreshDirAction}"
            @click="${(e: MouseEvent) => {
              e.stopPropagation();
              this.emit('lib-dir-refresh', { libraryId: activeLib.id, path: '' });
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
              this.emit('lib-dir-open', { libraryId: activeLib.id, path: '' });
            }}"
          >
            ${iconArrowUpRight(12)}
          </button>
          <button
            type="button"
            class="tree-action-btn"
            title="${lib.newFolderAction}"
            aria-label="${lib.newFolderAction}"
            @click="${(e: MouseEvent) => {
              e.stopPropagation();
              this.emit('lib-new-folder-open', { libraryId: activeLib.id, dir: '' });
            }}"
          >
            ${iconFolderPlus(12)}
          </button>
          <button
            type="button"
            class="tree-action-btn"
            title="${lib.newFileAction}"
            aria-label="${lib.newFileAction}"
            @click="${(e: MouseEvent) => {
              e.stopPropagation();
              this.emit('lib-new-file-open', { libraryId: activeLib.id, dir: '' });
            }}"
          >
            ${iconFilePlus(12)}
          </button>
        </span>
      </div>
      ${this.newFileDialog && this.newFileDialog.dir === '' ? this.renderNewFilePrompt(8) : nothing}
      ${this.loadingDirs.includes('')
        ? html`
            <div class="tree-dir-loading" style="padding-left: 22px" aria-hidden="true">
              <div class="lib-skeleton-row"></div>
            </div>
          `
        : nothing}
      ${this.truncatedDirs.includes('')
        ? html`<div class="tree-notice">${lib.truncatedNotice}</div>`
        : nothing}
    `;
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
                : html`
                    ${this.moveError && !this.statusDismissed
                      ? html`
                          <div class="tree-status" role="status" aria-live="polite">
                            <span class="tree-status-text" title="${this.moveError}">${this.moveError}</span>
                            <button
                              type="button"
                              class="tree-status-close"
                              title="${lib.statusDismiss}"
                              aria-label="${lib.statusDismiss}"
                              @click="${() => {
                                this.statusDismissed = true;
                              }}"
                            >
                              ${iconX(12)}
                            </button>
                          </div>
                        `
                      : nothing}
                    <div class="lib-tree-scroll" role="tree" aria-label="${activeLib.name}">
                      ${this.renderRootRow(activeLib)}
                      ${rows.length === 0
                        ? html`
                            <div class="tree-notice">
                              ${this.filter.trim() ? lib.noMatches : lib.emptyFolder}
                            </div>
                          `
                        : rows.map((row) => {
                          const indentPx = 8 + (row.depth + 1) * 14;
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
                                class="tree-row is-dir ${this.dragOverDir === row.path ? 'is-drop-target' : ''} ${this.dragSrcPath === row.path ? 'is-dragging' : ''}"
                                style="padding-left: ${indentPx}px"
                                title="${row.path}"
                                draggable="true"
                                @dragstart="${(e: DragEvent) => this.startRowDrag(e, row.path)}"
                                @dragend="${() => this.endRowDrag()}"
                                @dragover="${(e: DragEvent) => this.rowDragOver(e, row.path)}"
                                @dragleave="${(e: DragEvent) => this.rowDragLeave(e, row.path)}"
                                @drop="${(e: DragEvent) => this.dropOnDir(e, activeLib.id, row.path)}"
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
                                    title="${lib.renameAction}"
                                    aria-label="${lib.renameAction}"
                                    @click="${(e: MouseEvent) => {
                                      e.stopPropagation();
                                      this.emit('lib-rename-open', {
                                        libraryId: activeLib.id,
                                        path: row.path,
                                        name: row.name,
                                        kind: 'dir',
                                      });
                                    }}"
                                  >
                                    ${iconEdit(12)}
                                  </button>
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
                                    title="${lib.newFolderAction}"
                                    aria-label="${lib.newFolderAction}"
                                    @click="${(e: MouseEvent) => {
                                      e.stopPropagation();
                                      this.emit('lib-new-folder-open', {
                                        libraryId: activeLib.id,
                                        dir: row.path,
                                      });
                                    }}"
                                  >
                                    ${iconFolderPlus(12)}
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
                                ? this.renderNewFilePrompt(indentPx)
                                : nothing}
                              ${this.renameDialog && this.renameDialog.path === row.path
                                ? this.renderRenamePrompt(indentPx)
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
                          const open = () =>
                            this.emit('lib-open-file', {
                              libraryId: activeLib.id,
                              relPath: row.path,
                              name: row.name,
                              size: row.size,
                            });
                          return html`
                            <div
                              role="treeitem"
                              tabindex="0"
                              aria-selected="${isActive ? 'true' : 'false'}"
                              class="tree-row ${isActive ? 'is-active' : ''} ${this.dragSrcPath === row.path ? 'is-dragging' : ''}"
                              style="padding-left: ${indentPx + 14}px"
                              title="${row.path} · ${formatFileSize(row.size)}"
                              draggable="true"
                              @dragstart="${(e: DragEvent) => this.startRowDrag(e, row.path)}"
                              @dragend="${() => this.endRowDrag()}"
                              @click="${open}"
                              @keydown="${(e: KeyboardEvent) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                  e.preventDefault();
                                  open();
                                }
                              }}"
                            >
                              <span class="tree-icon ${cls}">${icon}</span>
                              <span class="tree-name">${row.name}</span>
                              <span class="tree-badge">${fileBadgeLabel(row.name)}</span>
                              <span class="tree-row-actions">
                                <button
                                  type="button"
                                  class="tree-action-btn"
                                  title="${lib.renameAction}"
                                  aria-label="${lib.renameAction}"
                                  @click="${(e: MouseEvent) => {
                                    e.stopPropagation();
                                    this.emit('lib-rename-open', {
                                      libraryId: activeLib.id,
                                      path: row.path,
                                      name: row.name,
                                      kind: 'file',
                                    });
                                  }}"
                                >
                                  ${iconEdit(12)}
                                </button>
                                <button
                                  type="button"
                                  class="tree-action-btn is-danger"
                                  title="${lib.deleteFileAction}"
                                  aria-label="${lib.deleteFileAction}"
                                  @click="${(e: MouseEvent) => {
                                    e.stopPropagation();
                                    this.emit('lib-delete-request', {
                                      libraryId: activeLib.id,
                                      path: row.path,
                                      name: row.name,
                                    });
                                  }}"
                                >
                                  ${iconTrash(12)}
                                </button>
                              </span>
                            </div>
                            ${this.renameDialog && this.renameDialog.path === row.path
                              ? this.renderRenamePrompt(indentPx + 14)
                              : nothing}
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
