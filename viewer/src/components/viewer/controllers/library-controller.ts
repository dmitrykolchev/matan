import { getTranslation } from '../../../i18n';
import type { SupportedLang } from '../../../types';
import {
  addLibrary,
  chooseBookRoot,
  cloneLibraryFromGitHub,
  createLibraryDir,
  deleteLibraryEntry,
  fetchLibraries,
  fetchLibraryDir,
  fetchLibraryEntryMeta,
  isTauri,
  libraryRawImageUrl,
  moveLibraryEntry,
  openLibraryDir,
  openLibraryFile,
  readLibraryImage,
  removeLibrary,
  renameLibraryEntry,
  searchLibraryFiles,
  subscribeLibraryWatch,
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
  saveLibraryInfoOpen,
  type FileLibrary,
  type LibraryEntryMeta,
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
  permanent: boolean;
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
  onEntryRelocated?(libraryId: string, fromRel: string, toRel: string, baseName: string): void;
  onEntryDeleted?(libraryId: string, relPath: string): void;
  onFileCreated?(libraryId: string, relPath: string, name: string, size: number): void;
  getLibraryInfoOpen?(): boolean;
  setLibraryInfoOpen?(open: boolean): void;
  getLibrarySelectedPath?(): string | null;
  setLibrarySelectedPath?(path: string | null): void;
  getLibrarySelectedMeta?(): LibraryEntryMeta | null;
  setLibrarySelectedMeta?(meta: LibraryEntryMeta | null): void;
  setLibrarySelectedMetaLoading?(loading: boolean): void;
  onGitStatusNeeded?(libraryId: string): void;
}

export interface LibraryEntrySelection {
  libraryId: string;
  path: string;
  name: string;
  kind: 'file' | 'dir' | 'root';
  size: number;
  mtimeMs: number;
  ext: string;
}

export class LibraryController {
  private searchTimer: ReturnType<typeof setTimeout> | null = null;
  private watchUnsub: (() => void) | null = null;
  private watchedLibraryId = '';
  private watchRefreshTimer: ReturnType<typeof setTimeout> | null = null;
  private watchRefreshing = false;
  private watchPendingDirs = new Set<string>();
  private watchPendingAll = false;
  private tauriPollTimer: ReturnType<typeof setInterval> | null = null;
  private metaReqSeq = 0;
  private metaLoadingTimer: ReturnType<typeof setTimeout> | null = null;
  private metaCache = new Map<string, LibraryEntryMeta>();

  constructor(private readonly host: LibraryControllerHost) {}

  private metaCacheKey(libraryId: string, path: string): string {
    return `${libraryId}::${path}`;
  }

  private clearMetaLoadingTimer(): void {
    if (this.metaLoadingTimer) {
      clearTimeout(this.metaLoadingTimer);
      this.metaLoadingTimer = null;
    }
  }

  private invalidateMetaCache(libraryId: string, pathPrefix?: string): void {
    const libPrefix = `${libraryId}::`;
    for (const key of this.metaCache.keys()) {
      if (!key.startsWith(libPrefix)) continue;
      if (pathPrefix === undefined) {
        this.metaCache.delete(key);
        continue;
      }
      const rel = key.slice(libPrefix.length);
      if (
        pathPrefix === '' ||
        rel === '' ||
        rel === pathPrefix ||
        rel.startsWith(pathPrefix + '/')
      ) {
        this.metaCache.delete(key);
      }
    }
  }

  private isSameMeta(a: LibraryEntryMeta | undefined, b: LibraryEntryMeta): boolean {
    if (!a) return false;
    return (
      a.name === b.name &&
      a.path === b.path &&
      a.kind === b.kind &&
      a.size === b.size &&
      a.mtimeMs === b.mtimeMs &&
      a.birthtimeMs === b.birthtimeMs &&
      a.readonly === b.readonly &&
      a.permissions === b.permissions &&
      a.mime === b.mime &&
      a.encoding === b.encoding &&
      a.lines === b.lines &&
      a.words === b.words &&
      a.chars === b.chars &&
      a.directFiles === b.directFiles &&
      a.directDirs === b.directDirs &&
      a.totalFiles === b.totalFiles &&
      a.totalDirs === b.totalDirs &&
      a.totalSize === b.totalSize &&
      a.truncated === b.truncated
    );
  }

  private clearSearchTimer(): void {
    if (this.searchTimer) {
      clearTimeout(this.searchTimer);
      this.searchTimer = null;
    }
  }

  private stopWatching(): void {
    if (this.watchRefreshTimer) {
      clearTimeout(this.watchRefreshTimer);
      this.watchRefreshTimer = null;
    }
    this.watchPendingDirs.clear();
    this.watchPendingAll = false;
    if (this.watchUnsub) {
      this.watchUnsub();
      this.watchUnsub = null;
    }
    if (this.tauriPollTimer) {
      clearInterval(this.tauriPollTimer);
      this.tauriPollTimer = null;
    }
    this.watchedLibraryId = '';
  }

  private startWatching(id: string): void {
    if (!id || this.host.isWebLibrary()) {
      this.stopWatching();
      return;
    }
    if (this.watchedLibraryId === id && (this.watchUnsub || this.tauriPollTimer)) return;
    this.stopWatching();
    this.watchedLibraryId = id;
    if (isTauri()) {
      this.tauriPollTimer = setInterval(() => {
        if (typeof document === 'undefined' || document.visibilityState === 'visible') {
          this.scheduleWatchRefresh(id, ['*']);
        }
      }, 5000);
    } else {
      this.watchUnsub = subscribeLibraryWatch(id, (dirs) => {
        this.scheduleWatchRefresh(id, dirs);
      });
    }
  }

  private scheduleWatchRefresh(id: string, dirs: string[]): void {
    if (!id || this.host.getActiveLibraryId() !== id) return;
    if (dirs.length === 0 || dirs.includes('*')) {
      this.watchPendingAll = true;
    } else {
      for (const dir of dirs) this.watchPendingDirs.add(dir);
    }
    if (this.watchRefreshTimer) clearTimeout(this.watchRefreshTimer);
    this.watchRefreshTimer = setTimeout(() => {
      this.watchRefreshTimer = null;
      void this.flushWatchRefresh(id);
    }, 150);
  }

  private async flushWatchRefresh(id: string): Promise<void> {
    if (!id || this.host.getActiveLibraryId() !== id || this.host.isWebLibrary()) {
      this.watchPendingDirs.clear();
      this.watchPendingAll = false;
      return;
    }
    if (this.watchRefreshing) {
      if (this.watchRefreshTimer) clearTimeout(this.watchRefreshTimer);
      this.watchRefreshTimer = setTimeout(() => {
        this.watchRefreshTimer = null;
        void this.flushWatchRefresh(id);
      }, 150);
      return;
    }
    const refreshAll = this.watchPendingAll;
    const dirs = [...this.watchPendingDirs];
    this.watchPendingAll = false;
    this.watchPendingDirs.clear();
    this.watchRefreshing = true;
    try {
      await this.refreshLoadedDirsSilently(id, refreshAll ? null : dirs);
    } finally {
      this.watchRefreshing = false;
      if (this.watchPendingAll || this.watchPendingDirs.size > 0) {
        if (this.watchRefreshTimer) clearTimeout(this.watchRefreshTimer);
        this.watchRefreshTimer = setTimeout(() => {
          this.watchRefreshTimer = null;
          void this.flushWatchRefresh(id);
        }, 150);
      }
    }
  }

  private async refreshLoadedDirsSilently(id: string, targetDirs: string[] | null): Promise<void> {
    const loadedDirs = this.host.getLibraryLoadedDirs();
    const dirsToRefresh =
      targetDirs === null ? [...loadedDirs] : targetDirs.filter((d) => loadedDirs.has(d));

    if (dirsToRefresh.length > 0) {
      const results = await Promise.all(
        dirsToRefresh.map(async (dir) => ({ dir, res: await fetchLibraryDir(id, dir) })),
      );
      if (this.host.getActiveLibraryId() !== id) return;

      const prevNodes = this.host.getLibraryNodes();
      const succeededDirs = new Set<string>();
      const nextTruncated = new Set(this.host.getLibraryTruncatedDirs());
      const removedDirPrefixes: string[] = [];
      let nextNodes = prevNodes;
      let totalFiles: number | undefined;

      for (const { dir, res } of results) {
        if (!res.ok) continue;
        succeededDirs.add(dir);
        const prevChildDirs = prevNodes
          .filter((n) => n.kind === 'dir' && this.parentOf(n.path) === dir)
          .map((n) => n.path);
        const nextChildDirSet = new Set(
          res.nodes.filter((n) => n.kind === 'dir').map((n) => n.path),
        );
        for (const oldDir of prevChildDirs) {
          if (!nextChildDirSet.has(oldDir)) removedDirPrefixes.push(oldDir);
        }
        nextNodes = [...nextNodes.filter((n) => this.parentOf(n.path) !== dir), ...res.nodes];
        if (res.truncated) nextTruncated.add(dir);
        else nextTruncated.delete(dir);
        if (dir === '' && res.totalFiles !== undefined) totalFiles = res.totalFiles;
      }

      if (succeededDirs.size > 0) {
        if (removedDirPrefixes.length > 0) {
          const isRemoved = (p: string) =>
            removedDirPrefixes.some((rem) => p === rem || p.startsWith(rem + '/'));
          nextNodes = nextNodes.filter((n) => !isRemoved(n.path));
          const prunedLoaded = new Set(
            Array.from(this.host.getLibraryLoadedDirs()).filter((d) => !isRemoved(d)),
          );
          this.host.setLibraryLoadedDirs(prunedLoaded);
          for (const d of [...nextTruncated]) {
            if (isRemoved(d)) nextTruncated.delete(d);
          }
          const nextCollapsed = this.host.getLibraryCollapsedDirs().filter((d) => !isRemoved(d));
          if (nextCollapsed.length !== this.host.getLibraryCollapsedDirs().length) {
            this.host.setLibraryCollapsedDirs(nextCollapsed);
            saveCollapsedDirs(id, nextCollapsed);
          }
        }
        this.host.setLibraryNodes(nextNodes);
        this.host.setLibraryTruncatedDirs(nextTruncated);
        if (totalFiles !== undefined) this.host.setLibraryTotalFiles(totalFiles);
      }
    }

    const query = this.host.getFileLibraryFilter().trim();
    if (this.host.getLibrarySearch() && query) {
      const res = await searchLibraryFiles(id, query);
      if (this.host.getActiveLibraryId() === id && this.host.getFileLibraryFilter().trim() === query) {
        this.host.setLibrarySearch(res.ok ? res : null);
      }
    }

    // refresh the info panel metadata when the selected entry or its parent changed
    const selectedPath = this.host.getLibrarySelectedPath?.() ?? null;
    if (targetDirs === null) {
      this.invalidateMetaCache(id);
    } else {
      for (const d of targetDirs) this.invalidateMetaCache(id, d);
    }
    if (this.host.getLibraryInfoOpen?.() && selectedPath !== null) {
      const selectedParent = selectedPath ? this.parentOf(selectedPath) : '';
      const affected =
        targetDirs === null ||
        targetDirs.includes(selectedPath) ||
        targetDirs.includes(selectedParent) ||
        selectedPath === '';
      if (affected) {
        void this.refreshSelectedMeta(id, selectedPath, true);
      }
    }
    this.host.onGitStatusNeeded?.(id);
  }

  private buildFallbackMeta(
    libraryId: string,
    path: string,
    fallback?: Partial<LibraryEntrySelection>,
  ): LibraryEntryMeta | null {
    const lib = this.host.getLibraries().find((l) => l.id === libraryId);
    if (!lib) return null;
    const isRoot = path === '';
    if (isRoot) {
      const rootChildren = this.host.getLibraryLoadedDirs().has('')
        ? this.host.getLibraryNodes().filter((n) => this.parentOf(n.path) === '')
        : null;
      return {
        ok: true,
        name: lib.name,
        path: '',
        absPath: lib.path,
        kind: 'dir',
        isRoot: true,
        size: 0,
        mtimeMs: fallback?.mtimeMs ?? 0,
        ext: '',
        directFiles: rootChildren ? rootChildren.filter((n) => n.kind === 'file').length : undefined,
        directDirs: rootChildren ? rootChildren.filter((n) => n.kind === 'dir').length : undefined,
      };
    }
    const node = this.host.getLibraryNodes().find((n) => n.path === path);
    const kind: 'dir' | 'file' =
      node?.kind ?? (fallback?.kind === 'dir' ? 'dir' : 'file');
    const name = node?.name ?? fallback?.name ?? path.split('/').pop() ?? path;
    const dirChildren =
      kind === 'dir' && this.host.getLibraryLoadedDirs().has(path)
        ? this.host.getLibraryNodes().filter((n) => this.parentOf(n.path) === path)
        : null;
    return {
      ok: true,
      name,
      path,
      kind,
      isRoot: false,
      size: kind === 'dir' ? 0 : (node?.size ?? fallback?.size ?? 0),
      mtimeMs: node?.mtimeMs ?? fallback?.mtimeMs ?? 0,
      ext: kind === 'dir' ? '' : (node?.ext ?? fallback?.ext ?? ''),
      directFiles: dirChildren ? dirChildren.filter((n) => n.kind === 'file').length : undefined,
      directDirs: dirChildren ? dirChildren.filter((n) => n.kind === 'dir').length : undefined,
    };
  }

  private async refreshSelectedMeta(
    libraryId: string,
    path: string,
    silent = false,
    fallback?: Partial<LibraryEntrySelection>,
  ): Promise<void> {
    if (!this.host.setLibrarySelectedMeta) return;
    const reqId = ++this.metaReqSeq;
    this.clearMetaLoadingTimer();
    const cacheKey = this.metaCacheKey(libraryId, path);
    const cached = this.metaCache.get(cacheKey);
    const base = cached ?? this.buildFallbackMeta(libraryId, path, fallback);

    if (!silent) {
      this.host.setLibrarySelectedMeta(base);
      this.host.setLibrarySelectedMetaLoading?.(false);
      if (!cached) {
        // Only reveal the hairline loading bar if disk metadata is genuinely slow
        this.metaLoadingTimer = setTimeout(() => {
          this.metaLoadingTimer = null;
          if (reqId === this.metaReqSeq) {
            this.host.setLibrarySelectedMetaLoading?.(true);
          }
        }, 180);
      }
    }
    try {
      const remote = await fetchLibraryEntryMeta(libraryId, path);
      if (
        reqId !== this.metaReqSeq ||
        this.host.getActiveLibraryId() !== libraryId ||
        this.host.getLibrarySelectedPath?.() !== path
      ) {
        return;
      }
      if (remote) {
        this.metaCache.set(cacheKey, remote);
        if (!this.isSameMeta(cached, remote)) {
          this.host.setLibrarySelectedMeta(remote);
        }
      } else if (!cached && base) {
        this.host.setLibrarySelectedMeta(base);
      }
    } finally {
      if (reqId === this.metaReqSeq) {
        this.clearMetaLoadingTimer();
        this.host.setLibrarySelectedMetaLoading?.(false);
      }
    }
  }

  toggleInfoPanel(force?: boolean): void {
    const next = force !== undefined ? force : !this.host.getLibraryInfoOpen?.();
    this.host.setLibraryInfoOpen?.(next);
    saveLibraryInfoOpen(next);
    if (!next) {
      this.clearMetaLoadingTimer();
      this.host.setLibrarySelectedMetaLoading?.(false);
      return;
    }
    const id = this.host.getActiveLibraryId();
    if (!id || this.host.isWebLibrary()) return;
    let selectedPath = this.host.getLibrarySelectedPath?.() ?? null;
    if (selectedPath === null) {
      const doc = this.host.getDoc();
      const parsed = doc && isLibraryDocPath(doc.file) ? parseLibraryDocPath(doc.file) : null;
      selectedPath = parsed && parsed.libraryId === id ? parsed.relPath : '';
      this.host.setLibrarySelectedPath?.(selectedPath);
    }
    void this.refreshSelectedMeta(id, selectedPath, false);
  }

  selectEntry(entry: LibraryEntrySelection): void {
    const prevPath = this.host.getLibrarySelectedPath?.() ?? null;
    this.host.setLibrarySelectedPath?.(entry.path);
    if (this.host.getLibraryInfoOpen?.() && !this.host.isWebLibrary()) {
      if (prevPath === entry.path && this.metaCache.has(this.metaCacheKey(entry.libraryId, entry.path))) {
        void this.refreshSelectedMeta(entry.libraryId, entry.path, true, entry);
      } else {
        void this.refreshSelectedMeta(entry.libraryId, entry.path, false, entry);
      }
      return;
    }
    const cached = this.metaCache.get(this.metaCacheKey(entry.libraryId, entry.path));
    this.host.setLibrarySelectedMeta?.(cached ?? this.buildFallbackMeta(entry.libraryId, entry.path, entry));
  }

  dispose(): void {
    this.clearSearchTimer();
    this.clearMetaLoadingTimer();
    this.stopWatching();
  }

  async refreshLibraries(preferId?: string): Promise<void> {
    if (this.host.isWebLibrary()) return;
    const list = await fetchLibraries();
    this.host.setLibraries(list);
    if (list.length === 0) {
      this.stopWatching();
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
      this.startWatching(resolved.id);
      if (this.host.getLibraryInfoOpen?.()) {
        const doc = this.host.getDoc();
        const parsed = doc && isLibraryDocPath(doc.file) ? parseLibraryDocPath(doc.file) : null;
        const initialPath = parsed && parsed.libraryId === resolved.id ? parsed.relPath : '';
        this.host.setLibrarySelectedPath?.(initialPath);
        void this.refreshSelectedMeta(resolved.id, initialPath, false);
      }
    } else {
      this.stopWatching();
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
    this.clearMetaLoadingTimer();
    this.metaCache.clear();
    this.host.setLibrarySelectedPath?.(null);
    this.host.setLibrarySelectedMeta?.(null);
    this.host.setLibrarySelectedMetaLoading?.(false);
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
    this.host.onGitStatusNeeded?.(id);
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
    this.clearSearchTimer();
    this.stopWatching();
    this.host.setLibrarySelectedPath?.(null);
    this.host.setLibrarySelectedMeta?.(null);
    this.host.setLibrarySelectedMetaLoading?.(false);
    const lib = this.host.getLibraries().find((l) => l.id === id);
    if (lib && lib.exists !== false) {
      await this.loadRoot(id);
      this.startWatching(id);
      if (this.host.getLibraryInfoOpen?.()) {
        this.host.setLibrarySelectedPath?.('');
        void this.refreshSelectedMeta(id, '', false);
      }
      this.host.onGitStatusNeeded?.(id);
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

  collapseAllDirs(libraryId: string): void {
    if (!libraryId) return;
    const allDirs = this.host
      .getLibraryNodes()
      .filter((n) => n.kind === 'dir')
      .map((n) => n.path);
    const next = Array.from(new Set([...this.host.getLibraryCollapsedDirs(), ...allDirs]));
    this.host.setLibraryCollapsedDirs(next);
    saveCollapsedDirs(libraryId, next);
  }

  async openDir(libraryId: string, dir: string): Promise<void> {
    await openLibraryDir(libraryId, dir);
  }

  async revealFile(libraryId: string, relPath: string): Promise<void> {
    await openLibraryFile(libraryId, relPath);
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
    if (dialog.kind === 'folder') {
      await this.ensureDirLoaded(dialog.libraryId, dialog.dir, true);
      return;
    }

    // A filtered search view can hide the new entry. Return to the lazy tree so
    // the created file is visible, and expand its complete ancestor chain.
    if (this.host.getFileLibraryFilter().trim()) this.filter('');
    const ancestorDirs = [''];
    let parent = '';
    for (const part of dialog.dir.split('/')) {
      if (!part) continue;
      parent = parent ? `${parent}/${part}` : part;
      ancestorDirs.push(parent);
    }
    for (const dir of ancestorDirs) {
      await this.ensureDirLoaded(dialog.libraryId, dir, true);
    }
    const expanded = new Set(ancestorDirs);
    const collapsed = this.host.getLibraryCollapsedDirs().filter((dir) => !expanded.has(dir));
    this.host.setLibraryCollapsedDirs(collapsed);
    saveCollapsedDirs(dialog.libraryId, collapsed);

    let node = this.host.getLibraryNodes().find((n) => n.path === relPath);
    if (!node) {
      // Creation succeeded even if the subsequent directory refresh failed. Keep
      // a minimal row so selection and opening do not depend on that refresh.
      node = { path: relPath, name: trimmed, kind: 'file', size: 0, mtimeMs: 0, ext: '' };
      this.host.setLibraryNodes([...this.host.getLibraryNodes(), node]);
      this.host.setLibraryLoadedDirs(new Set([...this.host.getLibraryLoadedDirs(), dialog.dir]));
    }
    const entry: LibraryEntrySelection = {
      libraryId: dialog.libraryId,
      path: relPath,
      name: trimmed,
      kind: 'file',
      size: node.size,
      mtimeMs: node.mtimeMs,
      ext: node.ext,
    };
    this.selectEntry(entry);
    this.host.onFileCreated?.(dialog.libraryId, relPath, trimmed, node.size);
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
    this.invalidateMetaCache(libraryId, fromRel);
    this.invalidateMetaCache(libraryId, toRel);
    const selectedPath = this.host.getLibrarySelectedPath?.() ?? null;
    if (selectedPath !== null) {
      const nextSelected = moved(selectedPath);
      if (nextSelected !== selectedPath) {
        this.host.setLibrarySelectedPath?.(nextSelected);
        if (this.host.getLibraryInfoOpen?.()) {
          void this.refreshSelectedMeta(libraryId, nextSelected, false);
        }
      }
    }
    this.host.onEntryRelocated?.(libraryId, fromRel, toRel, baseName);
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
    this.clearSearchTimer();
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
    if (res.library?.id) this.host.onGitStatusNeeded?.(res.library.id);
  }

  async cloneGitHubLibrary(detail: {
    url: string;
    targetDir: string;
    name?: string;
    branch?: string;
  }): Promise<{ ok: boolean; errorCode?: string; message?: string; libraryId?: string }> {
    const res = await cloneLibraryFromGitHub(detail);
    if (!res.ok) {
      return { ok: false, errorCode: res.errorCode, message: res.message };
    }
    this.host.setLibraryDialogOpen(false);
    this.host.setLibraryDialogEditing(null);
    if (res.libraries) this.host.setLibraries(res.libraries);
    if (res.library?.id) {
      await this.refreshLibraries(res.library.id);
      this.host.setSidebarTab('libraries');
      this.host.onGitStatusNeeded?.(res.library.id);
    }
    return { ok: true, libraryId: res.library?.id };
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

  requestRemoveFile(libraryId: string, path: string, name: string, permanent = false): void {
    this.host.setRemoveFileRequest({ libraryId, path, name, permanent });
  }

  cancelRemoveFile(): void {
    this.host.setRemoveFileRequest(null);
  }

  async confirmRemoveFile(): Promise<void> {
    const req = this.host.getRemoveFileRequest();
    this.host.setRemoveFileRequest(null);
    if (!req) return;
    const libT = getTranslation(this.host.getCurrentLang()).libraries;
    const res = await deleteLibraryEntry(req.libraryId, req.path, req.permanent);
    if (!res.ok) {
      this.host.setLibraryMoveError(req.permanent ? libT.deleteFileError : libT.trashFileError);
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
    this.invalidateMetaCache(req.libraryId, req.path);
    const selectedPath = this.host.getLibrarySelectedPath?.() ?? null;
    if (selectedPath && (selectedPath === req.path || selectedPath.startsWith(prefix))) {
      this.host.setLibrarySelectedPath?.(null);
      this.host.setLibrarySelectedMeta?.(null);
      this.host.setLibrarySelectedMetaLoading?.(false);
    }
    this.host.onEntryDeleted?.(req.libraryId, req.path);
    this.host.onGitStatusNeeded?.(req.libraryId);
  }
}
