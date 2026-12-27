import { LitElement, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { getTranslation } from '../../../i18n';
import type { SupportedLang } from '../../../types';
import { classifyFileKind, fileBadgeLabel, formatFileSize } from '../../../domain/file-types';
import {
  makeLibraryDocPath,
  type FileLibrary,
  type FileManagerPlatform,
  type LibraryDisplayRow,
} from '../../../domain/libraries';
import {
  gitStatusBadgeMeta,
  type GitFileStatusKind,
} from '../../../domain/library-git';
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
  iconGithub,
  iconGitCompare,
  iconImage,
  iconPlus,
  iconRefreshCw,
  iconTable,
  iconTrash,
  iconX,
} from '../../common/icons';
import { portalManager, type PortalHandle } from '../../common/app-modal-portal/app-modal-portal';
import { type MenuItem, type MenuSelectDetail } from '../../common/app-menu/app-menu';
import '../../common/app-menu/app-menu';
import baseStyles from '../../../styles/reset.css';
import styles from './viewer-library-tree.css';

interface TreeNavItem {
  path: string;
  name: string;
  kind: 'root' | 'dir' | 'file';
  depth: number;
  parentPath: string | null;
  collapsed: boolean;
  size: number;
  mtimeMs: number;
  ext: string;
  row?: LibraryDisplayRow;
}

@customElement('viewer-library-tree')
export class ViewerLibraryTree extends LitElement {
  @property() lang: SupportedLang = 'ru';
  @property({ type: Boolean }) webLibrary = false;
  @property() platform: FileManagerPlatform = 'unknown';
  @property({ attribute: false }) libraries: FileLibrary[] = [];
  @property() activeLibraryId = '';
  // the lazy tree: rows are precomputed by the shell (loaded folders only, or
  // search results); loadingDirs/truncatedDirs drive the per-folder indicators
  @property({ attribute: false }) rows: LibraryDisplayRow[] = [];
  @property({ type: Number }) matchCount = 0;
  @property() filter = '';
  @property() activeDocFile = '';
  @property({ type: String }) selectedPath: string | null = null;
  @property({ type: Boolean }) hasActiveDoc = false;
  @property({ type: Boolean }) hasCompareSelected = false;
  @property() compareSelectedPath = '';
  @property({ type: Boolean }) loading = false;
  @property({ attribute: false }) loadingDirs: string[] = [];
  @property({ attribute: false }) truncatedDirs: string[] = [];
  @property({ type: Boolean }) searchTruncated = false;
  @property({ attribute: false }) customPluginExts: string[] = [];
  @property({ type: Boolean }) gitIsRepo = false;
  @property({ attribute: false }) gitFileStatuses: Map<string, GitFileStatusKind> | null = null;
  @property({ attribute: false }) gitDirChanges: Set<string> | null = null;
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

  // right-click context menu: the portal-hosted app-menu, its trigger target and
  // the viewport geometry computed when the menu opens
  private menuPortal: PortalHandle | null = null;
  private menuTarget: {
    libraryId: string;
    path: string;
    name: string;
    kind: 'file' | 'dir' | 'root';
  } | null = null;
  @state() private menuItems: MenuItem[] | null = null;
  @state() private menuStyle = '';

  // drag-and-drop move: the row currently highlighted as a drop target
  // ('' = the library root row), the row being dragged (null = none)
  @state() private dragOverDir: string | null = null;
  @state() private dragSrcPath: string | null = null;

  // roving tabindex target for standard tree keyboard navigation
  @state() private focusedPath: string | null = null;
  // A refresh can replace the focused row or input while the tree is loading.
  // Keep its target until the refreshed tree is rendered again.
  private refreshFocusTarget: { kind: 'row' | 'rename' | 'new-file'; path: string } | null = null;
  private typeaheadBuffer = '';
  private typeaheadTimer: ReturnType<typeof setTimeout> | null = null;

  static styles = [baseStyles, styles];

  private emit(name: string, detail?: unknown) {
    this.dispatchEvent(new CustomEvent(name, { detail, bubbles: true, composed: true }));
  }

  private emitSelectEntry(entry: {
    libraryId: string;
    path: string;
    name: string;
    kind: 'file' | 'dir' | 'root';
    size: number;
    mtimeMs: number;
    ext: string;
  }) {
    this.emit('lib-select-entry', entry);
  }

  private parentOf(relPath: string): string {
    const slash = relPath.lastIndexOf('/');
    return slash > 0 ? relPath.slice(0, slash) : '';
  }

  private buildNavItems(activeLib: FileLibrary): TreeNavItem[] {
    const items: TreeNavItem[] = [
      {
        path: '',
        name: activeLib.name,
        kind: 'root',
        depth: -1,
        parentPath: null,
        collapsed: false,
        size: 0,
        mtimeMs: 0,
        ext: '',
      },
    ];
    for (const row of this.rows) {
      items.push({
        path: row.path,
        name: row.name,
        kind: row.kind,
        depth: row.depth,
        parentPath: this.parentOf(row.path),
        collapsed: Boolean(row.collapsed),
        size: row.size,
        mtimeMs: row.mtimeMs,
        ext: row.ext,
        row,
      });
    }
    return items;
  }

  private resolveRovingPath(items: TreeNavItem[]): string {
    if (this.focusedPath !== null && items.some((i) => i.path === this.focusedPath)) {
      return this.focusedPath;
    }
    if (this.selectedPath !== null && items.some((i) => i.path === this.selectedPath)) {
      return this.selectedPath;
    }
    return items[0]?.path ?? '';
  }

  private findRowElement(path: string): HTMLElement | null {
    const all = this.renderRoot.querySelectorAll<HTMLElement>('.tree-row');
    for (const el of all) {
      if (el.dataset.treePath === path) return el;
    }
    return null;
  }

  private focusTreePath(path: string, items: TreeNavItem[], activeLib: FileLibrary) {
    const target = items.find((i) => i.path === path);
    if (!target) return;
    this.focusedPath = target.path;
    this.emitSelectEntry({
      libraryId: activeLib.id,
      path: target.path,
      name: target.name,
      kind: target.kind,
      size: target.size,
      mtimeMs: target.mtimeMs,
      ext: target.ext,
    });
    const rowEl = this.findRowElement(target.path);
    if (rowEl) {
      rowEl.focus();
      if (typeof rowEl.scrollIntoView === 'function') {
        rowEl.scrollIntoView({ block: 'nearest' });
      }
    }
  }

  private restoreRenameFocus(path: string) {
    const activeLib = this.libraries.find((l) => l.id === this.activeLibraryId) ?? this.libraries[0];
    if (!activeLib) return;
    const items = this.buildNavItems(activeLib);
    const targetPath = items.some((i) => i.path === path)
      ? path
      : this.selectedPath !== null && items.some((i) => i.path === this.selectedPath)
        ? this.selectedPath
        : items[0]?.path;
    if (targetPath === undefined) return;
    const rowEl = this.findRowElement(targetPath);
    if (!rowEl) return;
    this.focusedPath = targetPath;
    rowEl.focus();
    if (typeof rowEl.scrollIntoView === 'function') {
      rowEl.scrollIntoView({ block: 'nearest' });
    }
  }

  public focusFirstItem(): void {
    if (this.libraries.length === 0 || this.webLibrary || this.loading) return;
    const activeLib = this.libraries.find((l) => l.id === this.activeLibraryId) ?? this.libraries[0];
    if (!activeLib || !activeLib.exists) return;
    const items = this.buildNavItems(activeLib);
    if (items.length === 0) return;
    const targetPath = this.filter.trim() && this.rows.length > 0 ? this.rows[0].path : items[0].path;
    this.focusTreePath(targetPath, items, activeLib);
  }

  private renderHighlightedName(name: string) {
    const query = this.filter.trim();
    if (!query) return name;
    const lowerName = name.toLowerCase();
    const lowerQuery = query.toLowerCase();
    const parts: Array<string | ReturnType<typeof html>> = [];
    let cursor = 0;
    while (cursor < name.length) {
      const idx = lowerName.indexOf(lowerQuery, cursor);
      if (idx === -1) {
        parts.push(name.slice(cursor));
        break;
      }
      if (idx > cursor) parts.push(name.slice(cursor, idx));
      parts.push(html`<mark class="tree-match">${name.slice(idx, idx + query.length)}</mark>`);
      cursor = idx + query.length;
    }
    return parts;
  }

  private renderDirQuickActions(activeLib: FileLibrary, dirPath: string) {
    const lib = getTranslation(this.lang).libraries;
    return html`
      <span class="tree-row-actions">
        <button
          type="button"
          class="tree-row-action-btn"
          tabindex="-1"
          title="${lib.newFileAction}"
          aria-label="${lib.newFileAction}"
          @mousedown="${(e: MouseEvent) => e.stopPropagation()}"
          @click="${(e: MouseEvent) => {
            e.stopPropagation();
            this.emit('lib-new-file-open', { libraryId: activeLib.id, dir: dirPath });
          }}"
        >
          ${iconFilePlus(12)}
        </button>
        <button
          type="button"
          class="tree-row-action-btn"
          tabindex="-1"
          title="${lib.newFolderAction}"
          aria-label="${lib.newFolderAction}"
          @mousedown="${(e: MouseEvent) => e.stopPropagation()}"
          @click="${(e: MouseEvent) => {
            e.stopPropagation();
            this.emit('lib-new-folder-open', { libraryId: activeLib.id, dir: dirPath });
          }}"
        >
          ${iconFolderPlus(12)}
        </button>
      </span>
    `;
  }

  private clearTypeahead() {
    if (this.typeaheadTimer) {
      clearTimeout(this.typeaheadTimer);
      this.typeaheadTimer = null;
    }
    this.typeaheadBuffer = '';
  }

  private handleTypeahead(
    char: string,
    currentIdx: number,
    items: TreeNavItem[],
    activeLib: FileLibrary,
  ) {
    if (this.typeaheadTimer) clearTimeout(this.typeaheadTimer);
    const lower = char.toLowerCase();
    this.typeaheadBuffer += lower;
    this.typeaheadTimer = setTimeout(() => {
      this.typeaheadBuffer = '';
      this.typeaheadTimer = null;
    }, 500);

    const query = this.typeaheadBuffer;
    const allSameChar = query.length > 1 && [...query].every((c) => c === lower);
    const searchQuery = allSameChar ? lower : query;
    const startIdx =
      query.length === 1 || allSameChar ? (currentIdx + 1) % items.length : currentIdx;

    for (let offset = 0; offset < items.length; offset++) {
      const i = (startIdx + offset) % items.length;
      if (items[i].name.toLowerCase().startsWith(searchQuery)) {
        this.focusTreePath(items[i].path, items, activeLib);
        return;
      }
    }
  }

  private handleRowKeydown(
    e: KeyboardEvent,
    activeLib: FileLibrary,
    items: TreeNavItem[],
    current: TreeNavItem,
    isRenaming: boolean,
  ) {
    if (e.isComposing) return;
    const target = e.target as HTMLElement | null;
    if (
      target &&
      (target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.tagName === 'SELECT' ||
        target.isContentEditable)
    ) {
      return;
    }

    const idx = items.findIndex((i) => i.path === current.path);
    if (idx === -1) return;

    if (e.altKey && e.key === 'Enter') {
      e.preventDefault();
      e.stopPropagation();
      this.focusTreePath(current.path, items, activeLib);
      this.emit('lib-info-open', { libraryId: activeLib.id, path: current.path });
      return;
    }

    // Del moves a file to the OS Trash; Shift+Del permanently deletes it.
    // macOS keyboards report the Delete key as Backspace.
    if (
      (e.key === 'Delete' || e.key === 'Backspace' || e.key === 'Del') &&
      !e.ctrlKey && !e.metaKey && !e.altKey
    ) {
      e.preventDefault();
      e.stopPropagation();
      if (current.kind === 'file') {
        this.emit('lib-delete-request', {
          libraryId: activeLib.id,
          path: current.path,
          name: current.name,
          permanent: e.shiftKey,
        });
      }
      return;
    }

    const hasMod = e.ctrlKey || e.metaKey || e.altKey;

    if (!hasMod) {
      switch (e.key) {
        case 'ArrowDown':
          e.preventDefault();
          if (idx < items.length - 1) {
            this.focusTreePath(items[idx + 1].path, items, activeLib);
          }
          return;
        case 'ArrowUp':
          e.preventDefault();
          if (idx > 0) {
            this.focusTreePath(items[idx - 1].path, items, activeLib);
          }
          return;
        case 'Home':
          e.preventDefault();
          this.focusTreePath(items[0].path, items, activeLib);
          return;
        case 'End':
          e.preventDefault();
          this.focusTreePath(items[items.length - 1].path, items, activeLib);
          return;
        case 'ArrowRight':
          e.preventDefault();
          if (current.kind === 'dir' && current.collapsed) {
            this.focusedPath = current.path;
            this.emit('lib-toggle-dir', { libraryId: activeLib.id, path: current.path });
          } else if (current.kind === 'root' || (current.kind === 'dir' && !current.collapsed)) {
            const next = items[idx + 1];
            if (next && next.depth > current.depth) {
              this.focusTreePath(next.path, items, activeLib);
            }
          }
          return;
        case 'ArrowLeft':
          e.preventDefault();
          if (current.kind === 'dir' && !current.collapsed) {
            this.focusedPath = current.path;
            this.emit('lib-toggle-dir', { libraryId: activeLib.id, path: current.path });
          } else if (current.parentPath !== null) {
            let parent: string | null = current.parentPath;
            while (parent !== null && !items.some((i) => i.path === parent)) {
              parent = parent === '' ? null : this.parentOf(parent);
            }
            if (parent !== null) {
              this.focusTreePath(parent, items, activeLib);
            }
          }
          return;
        case 'Enter':
        case ' ':
          e.preventDefault();
          this.focusedPath = current.path;
          this.emitSelectEntry({
            libraryId: activeLib.id,
            path: current.path,
            name: current.name,
            kind: current.kind,
            size: current.size,
            mtimeMs: current.mtimeMs,
            ext: current.ext,
          });
          if (current.kind === 'dir' && !isRenaming) {
            this.emit('lib-toggle-dir', { libraryId: activeLib.id, path: current.path });
          } else if (current.kind === 'file' && !isRenaming) {
            this.emit('lib-open-file', {
              libraryId: activeLib.id,
              relPath: current.path,
              name: current.name,
              size: current.size,
            });
          }
          return;
      }
    }

    if (e.key === 'F5' && !hasMod) {
      e.preventDefault();
      e.stopPropagation();
      this.emit('lib-refresh', { id: activeLib.id });
      return;
    }

    if (e.key === 'F2' && (current.kind === 'dir' || current.kind === 'file')) {
      e.preventDefault();
      e.stopPropagation();
      this.focusedPath = current.path;
      this.emit('lib-rename-open', {
        libraryId: activeLib.id,
        path: current.path,
        name: current.name,
        kind: current.kind,
      });
      return;
    }

    if (e.key === 'ContextMenu' || (e.shiftKey && e.key === 'F10')) {
      e.preventDefault();
      this.focusedPath = current.path;
      const anchor = e.currentTarget as HTMLElement;
      this.emitSelectEntry({
        libraryId: activeLib.id,
        path: current.path,
        name: current.name,
        kind: current.kind,
        size: current.size,
        mtimeMs: current.mtimeMs,
        ext: current.ext,
      });
      if (current.kind === 'root') {
        this.openRootMenu(null, anchor, activeLib);
      } else if (current.kind === 'dir' && current.row) {
        this.openDirMenu(null, anchor, activeLib, current.row);
      } else if (current.kind === 'file' && current.row) {
        this.openFileMenu(null, anchor, activeLib, current.row);
      }
      return;
    }

    if (e.key.length === 1 && !hasMod && e.key !== ' ') {
      e.preventDefault();
      this.handleTypeahead(e.key, idx, items, activeLib);
    }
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

  // close the context menu and drop its portal layer
  private closeContextMenu() {
    if (this.menuPortal) {
      this.menuPortal.close();
      this.menuPortal = null;
    }
    this.menuItems = null;
    this.menuTarget = null;
  }

  // open the context menu at the pointer (or anchored to the row for the
  // keyboard Menu key); the geometry keeps the whole menu inside the viewport
  private openContextMenu(
    e: MouseEvent | null,
    anchor: HTMLElement,
    target: { libraryId: string; path: string; name: string; kind: 'file' | 'dir' | 'root' },
    items: MenuItem[]
  ) {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    this.menuTarget = target;
    this.menuItems = items;
    const rect = anchor.getBoundingClientRect();
    const x = e ? e.clientX : rect.left;
    const y = e ? e.clientY : rect.bottom;
    const width = 220;
    const height = Math.min(480, items.length * 34 + 14);
    const left = Math.max(8, Math.min(x, window.innerWidth - width - 8));
    let top = y + 2;
    if (top + height > window.innerHeight - 8) top = Math.max(8, y - height - 2);
    this.menuStyle = `left: ${Math.round(left)}px; top: ${Math.round(top)}px; max-height: ${Math.round(height)}px;`;
  }

  private openRootMenu(e: MouseEvent | null, anchor: HTMLElement, activeLib: FileLibrary) {
    const lib = getTranslation(this.lang).libraries;
    this.openContextMenu(e, anchor, { libraryId: activeLib.id, path: '', name: activeLib.name, kind: 'root' }, [
      { id: 'dir-refresh', label: lib.refreshDirAction, icon: iconRefreshCw(14) },
      { id: 'dir-open', label: lib.openDirAction, icon: iconArrowUpRight(14) },
      { id: 'sep-1', divider: true },
      { id: 'new-folder', label: lib.newFolderAction, icon: iconFolderPlus(14) },
      { id: 'new-file', label: lib.newFileAction, icon: iconFilePlus(14) },
    ]);
  }

  private openDirMenu(e: MouseEvent | null, anchor: HTMLElement, activeLib: FileLibrary, row: LibraryDisplayRow) {
    const lib = getTranslation(this.lang).libraries;
    this.openContextMenu(e, anchor, { libraryId: activeLib.id, path: row.path, name: row.name, kind: 'dir' }, [
      { id: 'rename', label: lib.renameAction, shortcut: 'F2', icon: iconEdit(14) },
      { id: 'sep-1', divider: true },
      { id: 'dir-refresh', label: lib.refreshDirAction, icon: iconRefreshCw(14) },
      { id: 'dir-open', label: lib.openDirAction, icon: iconArrowUpRight(14) },
      { id: 'sep-2', divider: true },
      { id: 'new-folder', label: lib.newFolderAction, icon: iconFolderPlus(14) },
      { id: 'new-file', label: lib.newFileAction, icon: iconFilePlus(14) },
    ]);
  }

  private openFileMenu(e: MouseEvent | null, anchor: HTMLElement, activeLib: FileLibrary, row: LibraryDisplayRow) {
    const lib = getTranslation(this.lang).libraries;
    const fc = getTranslation(this.lang).fileCompare;
    const revealLabel =
      this.platform === 'windows'
        ? lib.openFileLocationWindowsAction
        : this.platform === 'macos'
          ? lib.openFileLocationMacosAction
          : this.platform === 'linux'
            ? lib.openFileLocationLinuxAction
            : lib.openFileLocationAction;
    const docKey = makeLibraryDocPath(activeLib.id, row.path);
    const canCompareWithCurrent = Boolean(
      (this.hasActiveDoc || this.activeDocFile) && this.activeDocFile !== docKey,
    );
    const isThisCompareSelected = Boolean(
      this.hasCompareSelected && this.compareSelectedPath === docKey,
    );
    const canCompareWithSelected = Boolean(
      this.hasCompareSelected && this.compareSelectedPath !== docKey,
    );
    const items: MenuItem[] = [];
    if (canCompareWithCurrent) {
      items.push({
        id: 'compare-with-current',
        label: fc.compareWithCurrent,
        icon: iconGitCompare(14),
      });
    }
    if (isThisCompareSelected) {
      items.push({
        id: 'clear-compare',
        label: fc.clearCompare,
        icon: iconX(14),
      });
    } else {
      items.push({
        id: 'compare-select',
        label: fc.selectForCompare,
        icon: iconGitCompare(14),
      });
    }
    if (canCompareWithSelected) {
      items.push({
        id: 'compare-with-selected',
        label: fc.compareWithSelected,
        icon: iconGitCompare(14),
      });
      items.push({
        id: 'clear-compare',
        label: fc.clearCompare,
        icon: iconX(14),
      });
    }
    const gitStatus = this.gitFileStatuses?.get(row.path);
    if (!this.webLibrary && this.gitIsRepo && gitStatus) {
      items.push({
        id: 'git-diff',
        label: getTranslation(this.lang).libraryGit.contextDiffAction,
        icon: iconGitCompare(14),
      });
    }
    items.push(
      { id: 'sep-compare', divider: true },
      { id: 'file-reveal', label: revealLabel, icon: iconArrowUpRight(14) },
      { id: 'rename', label: lib.renameAction, shortcut: 'F2', icon: iconEdit(14) },
      { id: 'sep-1', divider: true },
      { id: 'delete', label: lib.deleteAction, shortcut: 'Del', icon: iconTrash(14), danger: true },
    );
    this.openContextMenu(
      e,
      anchor,
      { libraryId: activeLib.id, path: row.path, name: row.name, kind: 'file' },
      items,
    );
  }

  private handleMenuSelect(e: CustomEvent<MenuSelectDetail>) {
    const id = e.detail.id;
    const target = this.menuTarget;
    this.closeContextMenu();
    if (!target) return;
    switch (id) {
      case 'rename':
        this.emit('lib-rename-open', {
          libraryId: target.libraryId,
          path: target.path,
          name: target.name,
          kind: target.kind === 'file' ? 'file' : 'dir',
        });
        break;
      case 'dir-refresh':
        this.emit('lib-dir-refresh', { libraryId: target.libraryId, path: target.path });
        break;
      case 'dir-open':
        this.emit('lib-dir-open', { libraryId: target.libraryId, path: target.path });
        break;
      case 'file-reveal':
        this.emit('lib-file-reveal', { libraryId: target.libraryId, path: target.path });
        break;
      case 'new-folder':
        this.emit('lib-new-folder-open', { libraryId: target.libraryId, dir: target.path });
        break;
      case 'new-file':
        this.emit('lib-new-file-open', { libraryId: target.libraryId, dir: target.path });
        break;
      case 'compare-with-current':
        this.emit('lib-compare-current', {
          libraryId: target.libraryId,
          path: target.path,
          name: target.name,
        });
        break;
      case 'compare-select':
        this.emit('lib-compare-select', {
          libraryId: target.libraryId,
          path: target.path,
          name: target.name,
        });
        break;
      case 'compare-with-selected':
        this.emit('lib-compare-with-selected', {
          libraryId: target.libraryId,
          path: target.path,
          name: target.name,
        });
        break;
      case 'clear-compare':
        this.emit('lib-compare-clear');
        break;
      case 'git-diff':
        this.emit('lib-git-diff', {
          libraryId: target.libraryId,
          path: target.path,
        });
        break;
      case 'delete':
        this.emit('lib-delete-request', {
          libraryId: target.libraryId,
          path: target.path,
          name: target.name,
          permanent: false,
        });
        break;
    }
  }

  // the name input takes focus once per opened folder
  private newFileFocusedDir: string | null = null;
  private newFileCancelSent = false;
  // the rename input takes focus once per opened prompt, with the text selected
  private renameFocusedPath: string | null = null;
  private renameCancelSent = false;
  private renameFocusReturn = false;
  private renameReturnPath: string | null = null;

  protected willUpdate(changed: Map<PropertyKey, unknown>) {
    if (changed.has('loading') || changed.has('rows')) {
      const active = this.shadowRoot?.activeElement;
      if (active instanceof HTMLElement) {
        if (active.classList.contains('tree-row')) {
          this.refreshFocusTarget = { kind: 'row', path: active.dataset.treePath ?? '' };
        } else if (active.classList.contains('tree-rename-input') && this.renameDialog) {
          this.refreshFocusTarget = { kind: 'rename', path: this.renameDialog.path };
        } else if (active.classList.contains('tree-new-file-input') && this.newFileDialog) {
          this.refreshFocusTarget = { kind: 'new-file', path: this.newFileDialog.dir };
        } else {
          this.refreshFocusTarget = null;
        }
      }
    }
    // a fresh move attempt re-shows the status bar after a previous dismissal
    if ((changed.has('moveErrorSeq') || changed.has('moveError')) && this.moveError) {
      this.statusDismissed = false;
    }
  }

  private restoreRefreshFocus() {
    if (!this.refreshFocusTarget || this.loading) return;
    const active = this.shadowRoot?.activeElement;
    const pageActive = document.activeElement;
    // Do not steal focus back from another control after the refresh.
    if (active || (pageActive && pageActive !== document.body && pageActive !== this)) {
      this.refreshFocusTarget = null;
      return;
    }

    const target = this.refreshFocusTarget;
    let targetEl: HTMLElement | null = null;
    if (target.kind === 'row') {
      targetEl = this.findRowElement(target.path);
    } else if (target.kind === 'rename' && this.renameDialog?.path === target.path) {
      targetEl = this.renderRoot.querySelector<HTMLInputElement>('.tree-rename-input');
    } else if (target.kind === 'new-file' && this.newFileDialog?.dir === target.path) {
      targetEl = this.renderRoot.querySelector<HTMLInputElement>('.tree-new-file-input');
    }

    if (!targetEl) {
      // The refreshed list may have removed the original row. Fall back to the
      // selected entry or the root without losing keyboard navigation.
      this.restoreRenameFocus(target.path);
    } else {
      targetEl.focus();
      if (target.kind === 'row' && typeof targetEl.scrollIntoView === 'function') {
        targetEl.scrollIntoView({ block: 'nearest' });
      }
    }
    this.refreshFocusTarget = null;
  }

  updated(changed: Map<PropertyKey, unknown>) {
    const dir = this.newFileDialog?.dir ?? null;
    if (dir !== null && this.newFileFocusedDir !== dir) {
      this.newFileFocusedDir = dir;
      this.newFileCancelSent = false;
      const input = this.renderRoot.querySelector<HTMLInputElement>('.tree-new-file-input');
      if (input) input.focus();
    }
    if (dir === null) {
      this.newFileFocusedDir = null;
      this.newFileCancelSent = false;
    }

    const rp = this.renameDialog?.path ?? null;
    if (rp !== null && this.renameFocusedPath !== rp) {
      this.renameFocusedPath = rp;
      this.renameCancelSent = false;
      this.renameFocusReturn = false;
      this.renameReturnPath = null;
      const input = this.renderRoot.querySelector<HTMLInputElement>('.tree-rename-input');
      if (input) {
        input.focus();
        const isFile = this.renameDialog?.kind === 'file';
        const val = input.value;
        const dot = isFile ? val.lastIndexOf('.') : -1;
        if (dot > 0) {
          input.setSelectionRange(0, dot);
        } else {
          input.select();
        }
      }
    }
    if (rp !== null && this.renameError) {
      // A rejected submit keeps the input open; allow a later blur to cancel it.
      this.renameCancelSent = false;
      this.renameFocusReturn = false;
      this.renameReturnPath = null;
    }
    if (rp === null) {
      const returnPath = this.renameFocusReturn ? this.renameReturnPath : null;
      this.renameFocusedPath = null;
      this.renameCancelSent = false;
      this.renameFocusReturn = false;
      this.renameReturnPath = null;
      if (returnPath !== null && this.newFileDialog === null) this.restoreRenameFocus(returnPath);
    }

    // the context menu lives in a portal layer above everything: mount it while
    // items are set, refresh on updates, drop the layer when the menu closes
    if (this.menuItems) {
      const template = html`
        <div class="ctx-menu" style="${this.menuStyle}">
          <app-menu .items="${this.menuItems}" @select="${this.handleMenuSelect}"></app-menu>
        </div>
      `;
      if (!this.menuPortal) {
        this.menuPortal = portalManager.mountTemplate({
          kind: 'popup',
          styles,
          template,
          host: this,
          closeOnBackdrop: true,
          onClose: () => {
            this.menuItems = null;
            this.menuTarget = null;
          },
        });
      } else {
        this.menuPortal.update(template);
      }
    } else if (this.menuPortal) {
      this.menuPortal.close();
      this.menuPortal = null;
    }

    if (changed.has('loading') || changed.has('rows')) {
      this.restoreRefreshFocus();
    }
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.closeContextMenu();
    this.clearTypeahead();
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
              e.preventDefault();
              this.newFileCancelSent = true;
              this.emit('lib-new-file-cancel');
            }
          }}"
          @blur="${() => {
            if (!this.newFileDialog || this.newFileCancelSent) return;
            this.newFileCancelSent = true;
            this.emit('lib-new-file-cancel');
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

  // inline rename input rendered inside the tree row itself (replacing the
  // filename label): Enter submits, Escape or blur cancels without modifying files
  private renderInlineRenameInput() {
    const lib = getTranslation(this.lang).libraries;
    const placeholder = lib.renamePlaceholder;
    return html`
      <input
        class="tree-rename-input"
        type="text"
        .value="${this.renameDialog?.name ?? ''}"
        placeholder="${placeholder}"
        aria-label="${placeholder}"
        @click="${(e: MouseEvent) => e.stopPropagation()}"
        @dblclick="${(e: MouseEvent) => e.stopPropagation()}"
        @mousedown="${(e: MouseEvent) => e.stopPropagation()}"
        @keydown="${(e: KeyboardEvent) => {
          e.stopPropagation();
          if (e.key === 'Enter') {
            e.preventDefault();
            const dialog = this.renameDialog;
            const name = (e.target as HTMLInputElement).value;
            if (dialog) {
              const trimmed = name.trim();
              const slash = dialog.path.lastIndexOf('/');
              const parent = slash > 0 ? dialog.path.slice(0, slash) : '';
              this.renameReturnPath = parent ? `${parent}/${trimmed}` : trimmed;
              this.renameFocusReturn = true;
            }
            // Do not turn the input removal into a second, canceling blur event.
            this.renameCancelSent = true;
            this.emit('lib-rename-submit', { name });
          } else if (e.key === 'Escape') {
            e.preventDefault();
            this.renameCancelSent = true;
            this.renameReturnPath = this.renameDialog?.path ?? null;
            this.renameFocusReturn = true;
            this.emit('lib-rename-cancel');
          }
        }}"
        @blur="${() => {
          if (!this.renameDialog || this.renameCancelSent) return;
          this.renameCancelSent = true;
          this.renameFocusReturn = false;
          this.renameReturnPath = null;
          this.emit('lib-rename-cancel');
        }}"
      />
    `;
  }

  private renderRenameError(indentPx: number) {
    if (!this.renameError) return nothing;
    return html`
      <div class="tree-rename-error-row" style="padding-left: ${indentPx}px">
        <span class="tree-new-file-error">${this.renameError}</span>
      </div>
    `;
  }

  // the library root folder as the tree's root node: it carries the folder
  // actions too, so a file can be created at the library root itself, not only
  // inside its subfolders
  private renderRootRow(activeLib: FileLibrary, navItems: TreeNavItem[], rovingPath: string) {
    const lib = getTranslation(this.lang).libraries;
    const isSelected = this.selectedPath === '';
    const navItem = navItems[0];
    const selectRoot = () => {
      this.focusedPath = '';
      this.emitSelectEntry({
        libraryId: activeLib.id,
        path: '',
        name: activeLib.name,
        kind: 'root',
        size: 0,
        mtimeMs: 0,
        ext: '',
      });
    };
    return html`
      <div
        role="treeitem"
        data-tree-path=""
        tabindex="${rovingPath === '' ? '0' : '-1'}"
        aria-level="1"
        aria-expanded="true"
        aria-haspopup="menu"
        aria-selected="${isSelected ? 'true' : 'false'}"
        class="tree-row is-dir is-root ${isSelected ? 'is-selected' : ''} ${this.dragOverDir === '' ? 'is-drop-target' : ''}"
        style="padding-left: 8px"
        title="${activeLib.path}"
        @dragover="${(e: DragEvent) => this.rowDragOver(e, '')}"
        @dragleave="${(e: DragEvent) => this.rowDragLeave(e, '')}"
        @drop="${(e: DragEvent) => this.dropOnDir(e, activeLib.id, '')}"
        @focus="${() => {
          this.focusedPath = '';
        }}"
        @click="${selectRoot}"
        @keydown="${(e: KeyboardEvent) =>
          this.handleRowKeydown(e, activeLib, navItems, navItem, false)}"
        @contextmenu="${(e: MouseEvent) => {
          selectRoot();
          this.openRootMenu(e, e.currentTarget as HTMLElement, activeLib);
        }}"
      >
        <span class="tree-icon">${iconFolderOpen(14)}</span>
        <span class="tree-name">${activeLib.name}</span>
        ${activeLib.isGit
          ? html`<span class="tree-git-badge" title="${lib.gitProjectTitle}">${iconGithub(12)}</span>`
          : nothing}
        ${this.renderDirQuickActions(activeLib, '')}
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
    const navItems = this.buildNavItems(activeLib);
    const rovingPath = this.resolveRovingPath(navItems);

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
                      ${this.renderRootRow(activeLib, navItems, rovingPath)}
                      ${rows.length === 0
                        ? html`
                            <div class="tree-notice tree-notice-empty">
                              <span>${this.filter.trim() ? lib.noMatches : lib.emptyFolder}</span>
                              ${this.filter.trim()
                                ? html`
                                    <button
                                      type="button"
                                      class="tree-clear-filter-btn"
                                      @click="${() => this.emit('lib-filter', { value: '' })}"
                                    >
                                      ${lib.clearFilterAction}
                                    </button>
                                  `
                                : nothing}
                            </div>
                          `
                        : rows.map((row, rowIdx) => {
                          const indentPx = 8 + (row.depth + 1) * 14;
                          const navItem = navItems[rowIdx + 1];
                          const tabIndex = rovingPath === row.path ? '0' : '-1';
                          const ariaLevel = row.depth + 2;
                          if (row.kind === 'dir') {
                            const isRenaming = Boolean(
                              this.renameDialog && this.renameDialog.path === row.path,
                            );
                            const isSelected = this.selectedPath === row.path;
                            const selectDir = () => {
                              this.focusedPath = row.path;
                              this.emitSelectEntry({
                                libraryId: activeLib.id,
                                path: row.path,
                                name: row.name,
                                kind: 'dir',
                                size: 0,
                                mtimeMs: row.mtimeMs,
                                ext: '',
                              });
                            };
                            const toggle = () => {
                              if (isRenaming) return;
                              selectDir();
                              this.emit('lib-toggle-dir', {
                                libraryId: activeLib.id,
                                path: row.path,
                              });
                            };
                            return html`
                              <div
                                role="treeitem"
                                data-tree-path="${row.path}"
                                tabindex="${tabIndex}"
                                aria-level="${ariaLevel}"
                                aria-expanded="${row.collapsed ? 'false' : 'true'}"
                                aria-selected="${isSelected ? 'true' : 'false'}"
                                aria-haspopup="menu"
                                class="tree-row is-dir ${isSelected ? 'is-selected' : ''} ${isRenaming ? 'is-renaming' : ''} ${this.dragOverDir === row.path ? 'is-drop-target' : ''} ${this.dragSrcPath === row.path ? 'is-dragging' : ''}"
                                style="padding-left: ${indentPx}px"
                                title="${row.path}"
                                draggable="${isRenaming ? 'false' : 'true'}"
                                @dragstart="${(e: DragEvent) => this.startRowDrag(e, row.path)}"
                                @dragend="${() => this.endRowDrag()}"
                                @dragover="${(e: DragEvent) => this.rowDragOver(e, row.path)}"
                                @dragleave="${(e: DragEvent) => this.rowDragLeave(e, row.path)}"
                                @drop="${(e: DragEvent) => this.dropOnDir(e, activeLib.id, row.path)}"
                                @focus="${() => {
                                  this.focusedPath = row.path;
                                }}"
                                @click="${toggle}"
                                @contextmenu="${(e: MouseEvent) => {
                                  selectDir();
                                  this.openDirMenu(e, e.currentTarget as HTMLElement, activeLib, row);
                                }}"
                                @keydown="${(e: KeyboardEvent) =>
                                  this.handleRowKeydown(e, activeLib, navItems, navItem, isRenaming)}"
                              >
                                <span class="tree-chevron">
                                  ${row.collapsed ? iconChevronRight(12) : iconChevronDown(12)}
                                </span>
                                <span class="tree-icon">
                                  ${row.collapsed ? iconFolder(14) : iconFolderOpen(14)}
                                </span>
                                ${isRenaming
                                  ? this.renderInlineRenameInput()
                                  : html`
                                      <span class="tree-name">${this.renderHighlightedName(row.name)}</span>
                                      ${this.gitDirChanges?.has(row.path)
                                        ? html`<span class="tree-git-dot" title="${t.libraryGit.dirHasChanges}"></span>`
                                        : nothing}
                                      ${this.renderDirQuickActions(activeLib, row.path)}
                                    `}
                              </div>
                              ${isRenaming ? this.renderRenameError(indentPx + 36) : nothing}
                              ${this.newFileDialog && this.newFileDialog.dir === row.path
                                ? this.renderNewFilePrompt(indentPx)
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
                          const isSelected = this.selectedPath === row.path;
                          const isCompareSelected = Boolean(
                            this.hasCompareSelected && this.compareSelectedPath === docKey,
                          );
                          const isRenaming = Boolean(
                            this.renameDialog && this.renameDialog.path === row.path,
                          );
                          const fc = t.fileCompare;
                          const { icon, cls } = this.renderFileIcon(row.path);
                          const rowTitle = isCompareSelected
                            ? `${row.path} · ${formatFileSize(row.size)} · ${fc.selectedForCompareHint}`
                            : `${row.path} · ${formatFileSize(row.size)}`;
                          const selectFile = () => {
                            this.focusedPath = row.path;
                            this.emitSelectEntry({
                              libraryId: activeLib.id,
                              path: row.path,
                              name: row.name,
                              kind: 'file',
                              size: row.size,
                              mtimeMs: row.mtimeMs,
                              ext: row.ext,
                            });
                          };
                          const open = () => {
                            if (isRenaming) return;
                            selectFile();
                            this.emit('lib-open-file', {
                              libraryId: activeLib.id,
                              relPath: row.path,
                              name: row.name,
                              size: row.size,
                            });
                          };
                          return html`
                            <div
                              role="treeitem"
                              data-tree-path="${row.path}"
                              tabindex="${tabIndex}"
                              aria-level="${ariaLevel}"
                              aria-selected="${isActive || isSelected ? 'true' : 'false'}"
                              aria-haspopup="menu"
                              data-compare-selected="${isCompareSelected ? 'true' : nothing}"
                              class="tree-row ${isActive ? 'is-active' : ''} ${isSelected ? 'is-selected' : ''} ${isCompareSelected ? 'is-compare-selected' : ''} ${isRenaming ? 'is-renaming' : ''} ${this.dragSrcPath === row.path ? 'is-dragging' : ''}"
                              style="padding-left: ${indentPx + 14}px"
                              title="${rowTitle}"
                              draggable="${isRenaming ? 'false' : 'true'}"
                              @dragstart="${(e: DragEvent) => this.startRowDrag(e, row.path)}"
                              @dragend="${() => this.endRowDrag()}"
                              @focus="${() => {
                                this.focusedPath = row.path;
                              }}"
                              @click="${open}"
                              @contextmenu="${(e: MouseEvent) => {
                                selectFile();
                                this.openFileMenu(e, e.currentTarget as HTMLElement, activeLib, row);
                              }}"
                              @keydown="${(e: KeyboardEvent) =>
                                this.handleRowKeydown(e, activeLib, navItems, navItem, isRenaming)}"
                            >
                              <span class="tree-icon ${cls}">${icon}</span>
                              ${isRenaming
                                ? this.renderInlineRenameInput()
                                : html`
                                    <span class="tree-name">${this.renderHighlightedName(row.name)}</span>
                                    ${isCompareSelected
                                      ? html`
                                          <button
                                            type="button"
                                            class="tree-compare-mark"
                                            title="${fc.clearCompareHint}"
                                            aria-label="${fc.clearCompareHint}"
                                            @click="${(e: MouseEvent) => {
                                              e.stopPropagation();
                                              this.emit('lib-compare-clear');
                                            }}"
                                            @keydown="${(e: KeyboardEvent) => {
                                              if (e.key === 'Enter' || e.key === ' ') {
                                                e.preventDefault();
                                                e.stopPropagation();
                                                this.emit('lib-compare-clear');
                                              }
                                            }}"
                                          >
                                            <span class="mark-compare">${iconGitCompare(12)}</span>
                                            <span class="mark-clear">${iconX(12)}</span>
                                          </button>
                                        `
                                      : nothing}
                                    ${(() => {
                                      const gs = this.gitFileStatuses?.get(row.path);
                                      if (!gs) return nothing;
                                      const gm = gitStatusBadgeMeta(gs);
                                      const gKey = gm.titleKey.split('.')[1] as keyof typeof t.libraryGit;
                                      return html`
                                        <span
                                          class="tree-git-badge ${gm.cssClass}"
                                          title="${(t.libraryGit[gKey] as string) || ''}"
                                        >${gm.letter}</span>
                                      `;
                                    })()}
                                    <span class="tree-badge">${fileBadgeLabel(row.name)}</span>
                                  `}
                            </div>
                            ${isRenaming ? this.renderRenameError(indentPx + 35) : nothing}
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
