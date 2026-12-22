import { getTranslation } from '../../../i18n';
import type { SupportedLang } from '../../../types';
import {
  addLibrary,
  chooseBookRoot,
  createLibraryDir,
  deleteLibraryEntry,
  fetchLibraries,
  fetchLibraryDir,
  isTauri,
  libraryRawImageUrl,
  moveLibraryEntry,
  openLibraryDir,
  readLibraryImage,
  removeLibrary,
  renameLibraryEntry,
  searchLibraryFiles,
  updateLibrary,
  writeLibraryFile,
} from '../../../domain/api';
import {
  initialCollapsedDirs,
  isLibraryDocPath,
  makeLibraryDocPath,
  parseLibraryDocPath,
  saveActiveLibraryId,
  saveCollapsedDirs,
  type FileLibrary,
  type LibrarySearchResult,
  type LibraryTreeNode,
} from '../../../domain/libraries';
import type { FileViewKind } from '../../../domain/file-types';
import type { OpenDoc } from '../document-opener';
import type { ActiveBinaryRef } from './converter-controller';

export interface LibraryNewFileDialogState {
  libraryId: string;
  dir: string;
  kind: 'file' | 'folder';
}

export interface LibraryRenameDialogState {
  libraryId: string;
  path: string;
  name: string;
  kind: 'file' | 'dir';
}

export interface RemoveFileRequestState {
  libraryId: string;
  path: string;
  name: string;
}

export interface LibraryControllerHost {
  isWebLibrary(): boolean;
  getCurrentLang(): SupportedLang;
  getLibraries(): FileLibrary[];
  setLibraries(list: FileLibrary[]): void;
  getActiveLibraryId(): string;
  setActiveLibraryId(id: string): void;
  getLibraryNodes(): LibraryTreeNode[];
  setLibraryNodes(nodes: LibraryTreeNode[]): void;
  getLibraryCollapsedDirs(): string[];
  setLibraryCollapsedDirs(dirs: string[]): void;
  getLibraryLoadedDirs(): Set<string>;
  setLibraryLoadedDirs(dirs: Set<string>): void;
  getLibraryLoadingDirs(): Set<string>;
  setLibraryLoadingDirs(dirs: Set<string>): void;
  getLibraryTruncatedDirs(): Set<string>;
  setLibraryTruncatedDirs(dirs: Set<string>): void;
  setLibraryLoading(loading: boolean): void;
  getLibrarySearch(): LibrarySearchResult | null;
  setLibrarySearch(search: LibrarySearchResult | null): void;
  setLibraryTotalFiles(total: number): void;
  getFileLibraryFilter(): string;
  setFileLibraryFilter(value: string): void;
  getLibraryNewFileDialog(): LibraryNewFileDialogState | null;
  setLibraryNewFileDialog(dialog: LibraryNewFileDialogState | null): void;
  setLibraryNewFileError(error: string): void;
  getLibraryRenameDialog(): LibraryRenameDialogState | null;
  setLibraryRenameDialog(dialog: LibraryRenameDialogState | null): void;
  setLibraryRenameError(error: string): void;
  setLibraryMoveError(error: string): void;
  setLibraryDialogError(error: string): void;
  setLibraryDialogOpen(open: boolean): void;
  setLibraryDialogEditing(editing: FileLibrary | null): void;
  setLibraryDialogPath(path: string): void;
  setSidebarTab(tab: 'book' | 'libraries' | 'files'): void;
  getRemoveLibraryId(): string | null;
  setRemoveLibraryId(id: string | null): void;
  getRemoveFileRequest(): RemoveFileRequestState | null;
  setRemoveFileRequest(req: RemoveFileRequestState | null): void;
  getDoc(): OpenDoc | null;
  setDoc(doc: OpenDoc): void;
  setActiveChapterId(id: string): void;
  getActiveFileKind(): FileViewKind;
  setActiveImageSrc(src: string): void;
  getActiveBinaryRef(): ActiveBinaryRef | null;
  getActiveConverterViewMode(): 'converted' | 'hex';
  getActiveHexOffset(): number;
  renderBinaryView(ref: ActiveBinaryRef, mode: 'converted' | 'hex', offset: number): Promise<void>;
  requestUpdate(): void;
}

export class LibraryController {
  private searchTimer: ReturnType<typeof setTimeout> | null = null;

  constructor(private readonly host: LibraryControllerHost) {}

  dispose(): void {
    if (this.searchTimer) {
      clearTimeout(this.searchTimer);
      this.searchTimer = null;
    }
  }

  async refreshLibraries(preferId?: string): Promise<void> {
    if (this.host.isWebLibrary()) return;
    const list = await fetchLibraries();
    this.host.setLibraries(list);
    if (list.length === 0) {
      this.host.setActiveLibraryId('');
      this.resetTreeState();
      saveActiveLibraryId('');
      return;
    }
    const candidate = preferId || this.host.getActiveLibraryId();
    const resolved = list.find((l) => l.id === candidate) ?? list[0];
    this.host.setActiveLibraryId(resolved.id);
    saveActiveLibraryId(resolved.id);
    if (resolved.exists !== false) {
      await this.loadRoot(resolved.id);
    } else {
      this.resetTreeState();
    }
  }

  resetTreeState(): void {
    this.host.setLibraryNodes([]);
    this.host.setLibraryCollapsedDirs([]);
    this.host.setLibraryLoadedDirs(new Set());
    this.host.setLibraryLoadingDirs(new Set());
    this.host.setLibraryTruncatedDirs(new Set());
    this.host.setLibrarySearch(null);
    this.host.setLibraryTotalFiles(0);
    this.host.setLibraryNewFileDialog(null);
    this.host.setLibraryNewFileError('');
    this.host.setLibraryRenameDialog(null);
    this.host.setLibraryRenameError('');
  }

  // the root listing of a library; the collapsed set comes from the reader's
  // saved choice or defaults to every top-level folder collapsed
  async loadRoot(id: string): Promise<void> {
    if (!id || this.host.isWebLibrary()) return;
    this.host.setLibraryLoading(true);
    this.host.setLibrarySearch(null);
    try {
      const res = await fetchLibraryDir(id, '');
      if (this.host.getActiveLibraryId() !== id) return;
      const nodes = res.ok ? res.nodes : [];
      this.host.setLibraryNodes(nodes);
      this.host.setLibraryLoadedDirs(new Set(['']));
      this.host.setLibraryTruncatedDirs(new Set(res.ok && res.truncated ? [''] : []));
      this.host.setLibraryTotalFiles(res.totalFiles ?? 0);
      const rootDirs = nodes.filter((n) => n.kind === 'dir').map((n) => n.path);
      this.host.setLibraryCollapsedDirs(initialCollapsedDirs(id, rootDirs));
    } finally {
      if (this.host.getActiveLibraryId() === id) this.host.setLibraryLoading(false);
    }
  }

  private parentOf(nodePath: string): string {
    const slash = nodePath.lastIndexOf('/');
    return slash > 0 ? nodePath.slice(0, slash) : '';
  }

  // fetch one folder into the cache when it is expanded for the first time
  async ensureDirLoaded(id: string, dir: string, force = false): Promise<void> {
    if (!id || this.host.isWebLibrary()) return;
    if (!force && this.host.getLibraryLoadedDirs().has(dir)) return;
    this.host.setLibraryLoadingDirs(new Set([...this.host.getLibraryLoadingDirs(), dir]));
    try {
      const res = await fetchLibraryDir(id, dir);
      if (this.host.getActiveLibraryId() !== id || !res.ok) return;
      this.host.setLibraryNodes([
        ...this.host.getLibraryNodes().filter((n) => this.parentOf(n.path) !== dir),
        ...res.nodes,
      ]);
      this.host.setLibraryLoadedDirs(new Set([...this.host.getLibraryLoadedDirs(), dir]));
      if (res.truncated) {
        this.host.setLibraryTruncatedDirs(new Set([...this.host.getLibraryTruncatedDirs(), dir]));
      }
    } finally {
      const next = new Set(this.host.getLibraryLoadingDirs());
      next.delete(dir);
      this.host.setLibraryLoadingDirs(next);
    }
  }

  // the refresh button: root plus every folder the reader has opened so far
  async refreshLibrary(id: string): Promise<void> {
    const loadedDirs = [...this.host.getLibraryLoadedDirs()].filter((d) => d !== '');
    await this.loadRoot(id);
    await Promise.all(loadedDirs.map((d) => this.ensureDirLoaded(id, d, true)));
  }

  async selectLibrary(id: string): Promise<void> {
    if (!id || id === this.host.getActiveLibraryId()) return;
    this.host.setActiveLibraryId(id);
    saveActiveLibraryId(id);
    this.host.setFileLibraryFilter('');
    this.host.setLibraryNewFileDialog(null);
    this.host.setLibraryNewFileError('');
    this.host.setLibraryRenameDialog(null);
    this.host.setLibraryRenameError('');
    this.dispose();
    const lib = this.host.getLibraries().find((l) => l.id === id);
    if (lib && lib.exists !== false) {
      await this.loadRoot(id);
    } else {
      this.resetTreeState();
    }
  }

  toggleDir(libraryId: string, dirPath: string): void {
    // an unloaded folder is shown collapsed, so its first click expands it
    const collapsed = this.host.getLibraryCollapsedDirs();
    const isCollapsed = !this.host.getLibraryLoadedDirs().has(dirPath) || collapsed.includes(dirPath);
    const next = isCollapsed ? collapsed.filter((d) => d !== dirPath) : [...collapsed, dirPath];
    this.host.setLibraryCollapsedDirs(next);
    saveCollapsedDirs(libraryId, next);
    // expanding pulls that folder and only that folder
    if (isCollapsed) void this.ensureDirLoaded(libraryId, dirPath);
  }

  async openDir(libraryId: string, dir: string): Promise<void> {
    await openLibraryDir(libraryId, dir);
  }

  openNewDialog(libraryId: string, dir: string, kind: 'file' | 'folder'): void {
    this.host.setLibraryNewFileDialog({ libraryId, dir, kind });
    this.host.setLibraryNewFileError('');
  }

  cancelNewDialog(): void {
    this.host.setLibraryNewFileDialog(null);
    this.host.setLibraryNewFileError('');
  }

  async submitNew(name: string): Promise<void> {
    const dialog = this.host.getLibraryNewFileDialog();
    if (!dialog) return;
    const libT = getTranslation(this.host.getCurrentLang()).libraries;
    const trimmed = name.trim();
    if (!trimmed || trimmed.includes('/') || trimmed.includes('\\')) {
      this.host.setLibraryNewFileError(libT.newFileError);
      return;
    }
    const relPath = dialog.dir ? `${dialog.dir}/${trimmed}` : trimmed;
    const res =
      dialog.kind === 'folder'
        ? await createLibraryDir(dialog.libraryId, relPath)
        : await writeLibraryFile(dialog.libraryId, relPath, '', true);
    if (!res.ok) {
      this.host.setLibraryNewFileError(
        dialog.kind === 'folder' ? libT.newFolderError : libT.newFileError,
      );
      return;
    }
    this.host.setLibraryNewFileDialog(null);
    this.host.setLibraryNewFileError('');
    await this.ensureDirLoaded(dialog.libraryId, dialog.dir, true);
  }

  openRenameDialog(libraryId: string, path: string, name: string, kind: 'file' | 'dir'): void {
    this.host.setLibraryRenameDialog({ libraryId, path, name, kind });
    this.host.setLibraryRenameError('');
  }

  cancelRenameDialog(): void {
    this.host.setLibraryRenameDialog(null);
    this.host.setLibraryRenameError('');
  }

  async submitRename(name: string): Promise<void> {
    const dialog = this.host.getLibraryRenameDialog();
    if (!dialog) return;
    const libT = getTranslation(this.host.getCurrentLang()).libraries;
    const trimmed = name.trim();
    if (!trimmed || trimmed.includes('/') || trimmed.includes('\\')) {
      this.host.setLibraryRenameError(libT.renameError);
      return;
    }
    const currentBase = dialog.path.split('/').pop() ?? '';
    if (trimmed === currentBase) {
      // unchanged name: close the prompt without a server round-trip
      this.host.setLibraryRenameDialog(null);
      this.host.setLibraryRenameError('');
      return;
    }
    const res = await renameLibraryEntry(dialog.libraryId, dialog.path, trimmed);
    if (!res.ok) {
      this.host.setLibraryRenameError(libT.renameError);
      return;
    }
    const slash = dialog.path.lastIndexOf('/');
    const parentRel = slash > 0 ? dialog.path.slice(0, slash) : '';
    const toRel = parentRel ? `${parentRel}/${trimmed}` : trimmed;
    this.applyRelocation(dialog.libraryId, dialog.path, toRel, trimmed);
    this.host.setLibraryRenameDialog(null);
    this.host.setLibraryRenameError('');
  }

  async moveEntry(libraryId: string, from: string, dir: string): Promise<void> {
    const libT = getTranslation(this.host.getCurrentLang()).libraries;
    const res = await moveLibraryEntry(libraryId, from, dir);
    if (!res.ok) {
      this.host.setLibraryMoveError(libT.moveError);
      this.host.requestUpdate();
      return;
    }
    const base = from.split('/').pop() ?? '';
    const toRel = dir ? `${dir}/${base}` : base;
    this.host.setLibraryMoveError('');
    this.applyRelocation(libraryId, from, toRel, base);
  }

  // move every client-side reference from the old path to the new one: the
  // cached tree rows and folder sets (a moved folder takes its whole subtree
  // with it), and the open document — an open, possibly unsaved file keeps its
  // content and dirty state, only its path, label and view refs move, so the
  // next save writes to the new location
  private applyRelocation(libraryId: string, fromRel: string, toRel: string, baseName: string): void {
    const moved = (p: string) =>
      p === fromRel ? toRel : p.startsWith(fromRel + '/') ? toRel + p.slice(fromRel.length) : p;

    this.host.setLibraryNodes(
      this.host.getLibraryNodes().map((n) => {
        const path = moved(n.path);
        return path === n.path ? n : { ...n, path, name: path === toRel ? baseName : n.name };
      }),
    );
    const remap = (set: Set<string>) => new Set(Array.from(set, moved));
    this.host.setLibraryLoadedDirs(remap(this.host.getLibraryLoadedDirs()));
    this.host.setLibraryTruncatedDirs(remap(this.host.getLibraryTruncatedDirs()));
    const nextCollapsed = this.host.getLibraryCollapsedDirs().map(moved);
    this.host.setLibraryCollapsedDirs(nextCollapsed);
    saveCollapsedDirs(libraryId, nextCollapsed);

    const doc = this.host.getDoc();
    const parsed = doc && isLibraryDocPath(doc.file) ? parseLibraryDocPath(doc.file) : null;
    if (parsed && doc && parsed.libraryId === libraryId) {
      const nextRel = moved(parsed.relPath);
      if (nextRel !== parsed.relPath) {
        const docPath = makeLibraryDocPath(libraryId, nextRel);
        const id = `lib:${libraryId}:${nextRel}`;
        this.host.setDoc({
          ...doc,
          file: docPath,
          id,
          label: nextRel === toRel ? baseName : doc.label,
        });
        this.host.setActiveChapterId(id);
        if (this.host.getActiveFileKind() === 'image') {
          void this.reloadImage(libraryId, nextRel);
        } else {
          const activeBinaryRef = this.host.getActiveBinaryRef();
          if (activeBinaryRef && activeBinaryRef.source === 'library' && activeBinaryRef.relPath) {
            const ref: ActiveBinaryRef = {
              ...activeBinaryRef,
              relPath: nextRel,
              fileName: nextRel === toRel ? baseName : activeBinaryRef.fileName,
            };
            void this.host.renderBinaryView(
              ref,
              this.host.getActiveConverterViewMode() === 'hex' ? 'hex' : 'converted',
              this.host.getActiveHexOffset(),
            );
          }
        }
      }
    }

    // search results are stale after a relocation: rerun the active query
    const query = this.host.getFileLibraryFilter().trim();
    if (this.host.getLibrarySearch() && query) void this.runSearch(libraryId, query);
    this.host.requestUpdate();
  }

  async reloadImage(libraryId: string, relPath: string): Promise<void> {
    if (isTauri()) {
      const img = await readLibraryImage(libraryId, relPath);
      this.host.setActiveImageSrc(
        img.ok && img.content && img.mime ? `data:${img.mime};base64,${img.content}` : '',
      );
    } else {
      this.host.setActiveImageSrc(libraryRawImageUrl(libraryId, relPath));
    }
    this.host.requestUpdate();
  }

  // the name filter runs a server-side search (the lazy tree only holds the
  // folders the reader opened, so client-side matching would miss the rest)
  filter(value: string): void {
    this.host.setFileLibraryFilter(value);
    this.dispose();
    const query = value.trim();
    const id = this.host.getActiveLibraryId();
    if (!query || this.host.isWebLibrary()) {
      this.host.setLibrarySearch(null);
      return;
    }
    this.searchTimer = setTimeout(() => {
      this.searchTimer = null;
      void this.runSearch(id, query);
    }, 200);
  }

  async runSearch(id: string, query: string): Promise<void> {
    if (!id || this.host.getActiveLibraryId() !== id) return;
    this.host.setLibraryLoading(true);
    try {
      const res = await searchLibraryFiles(id, query);
      if (this.host.getActiveLibraryId() !== id || this.host.getFileLibraryFilter().trim() !== query) {
        return;
      }
      this.host.setLibrarySearch(res.ok ? res : null);
    } finally {
      if (this.host.getActiveLibraryId() === id) this.host.setLibraryLoading(false);
    }
  }

  async browseDialog(): Promise<void> {
    const picked = await chooseBookRoot();
    if (picked) this.host.setLibraryDialogPath(picked);
  }

  async saveDialog(detail: { id: string; name: string; path: string }): Promise<void> {
    const libT = getTranslation(this.host.getCurrentLang()).libraries;
    this.host.setLibraryDialogError('');
    const res = detail.id
      ? await updateLibrary(detail.id, { name: detail.name, path: detail.path })
      : await addLibrary(detail.path, detail.name);
    if (!res.ok) {
      this.host.setLibraryDialogError(res.message || libT.addError);
      return;
    }
    this.host.setLibraryDialogOpen(false);
    this.host.setLibraryDialogEditing(null);
    if (res.libraries) this.host.setLibraries(res.libraries);
    await this.refreshLibraries(res.library?.id ?? detail.id);
    this.host.setSidebarTab('libraries');
  }

  requestRemoveLibrary(id: string): void {
    this.host.setRemoveLibraryId(id);
  }

  cancelRemoveLibrary(): void {
    this.host.setRemoveLibraryId(null);
  }

  async confirmRemoveLibrary(): Promise<void> {
    const id = this.host.getRemoveLibraryId();
    this.host.setRemoveLibraryId(null);
    if (!id) return;
    const next = await removeLibrary(id);
    this.host.setLibraries(next);
    await this.refreshLibraries();
  }

  requestRemoveFile(libraryId: string, path: string, name: string): void {
    this.host.setRemoveFileRequest({ libraryId, path, name });
  }

  cancelRemoveFile(): void {
    this.host.setRemoveFileRequest(null);
  }

  async confirmRemoveFile(): Promise<void> {
    const req = this.host.getRemoveFileRequest();
    this.host.setRemoveFileRequest(null);
    if (!req) return;
    const libT = getTranslation(this.host.getCurrentLang()).libraries;
    const res = await deleteLibraryEntry(req.libraryId, req.path);
    if (!res.ok) {
      this.host.setLibraryMoveError(libT.deleteFileError);
      this.host.requestUpdate();
      return;
    }
    this.host.setLibraryMoveError('');
    const prefix = req.path + '/';
    this.host.setLibraryNodes(
      this.host.getLibraryNodes().filter((n) => n.path !== req.path && !n.path.startsWith(prefix)),
    );
    const search = this.host.getLibrarySearch();
    if (search) {
      this.host.setLibrarySearch({
        ...search,
        matches: search.matches.filter((m) => m.path !== req.path),
      });
    }
  }
}
