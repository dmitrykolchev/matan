import { getTranslation } from '../../../i18n';
import {
  isTauri,
  saveMdFileAs,
  saveTextFile,
  saveWithBrowserPicker,
  setDirtyState,
  writeAny,
  writeBrowserHandle,
  writeLibraryFile,
  writeFile,
} from '../../../domain/api';
import type { BrowserFileHandleLike } from '../../../domain/api';
import {
  ensureMarkdownExtension,
  joinSavePath,
  splitSaveTarget,
  suggestMarkdownFileName,
} from '../../../domain/open-files';
import { isLibraryDocPath, parseLibraryDocPath } from '../../../domain/libraries';
import {
  clearReplacedTabBuffers,
  deleteTabBuffer,
  listDirtyTabBuffers,
  type TabDocBuffer,
} from '../../../domain/tab-buffers';
import { replaceActiveDocTab } from '../../../domain/open-tabs';
import {
  buildBookCatalog,
  buildBookRefIndex,
  type BookCatalogEntry,
  type BookFileContent,
  type BookRefEntry,
} from '../../../domain/book-tools';
import type { SupportedLang } from '../../../types';
import type { OpenDocTab } from '../viewer-tabs-bar/viewer-tabs-bar';
import type { OpenFile } from '../../../domain/api';
import type { BrowserLocalFile, OpenDoc } from '../document-opener';

export interface SaveControllerHost {
  canEditDoc(): boolean;
  getDoc(): OpenDoc | null;
  setDoc(doc: OpenDoc | null): void;
  getDirty(): boolean;
  setDirtyFlag(dirty: boolean): void;
  getEditorValue(): string;
  getSavedContent(): string;
  setSavedContent(content: string): void;
  getBrowserSaveHandles(): Map<string, BrowserFileHandleLike>;
  getBrowserLocalFiles(): Map<string, BrowserLocalFile>;
  getBookFilesCache(): BookFileContent[] | null;
  setBookFilesCache(cache: BookFileContent[] | null): void;
  getBookFilesRoot(): string;
  getRootPath(): string;
  setBookRefIndex(index: Map<string, BookRefEntry[]>): void;
  setKnownRefKeys(keys: Set<string>): void;
  setBookCatalog(catalog: BookCatalogEntry[]): void;
  isCatalogOpen(): boolean;
  isSaveModalBusy(): boolean;
  getActiveFileKind(): string;
  getLastSaveDirectory(): string;
  setLastSaveDirectory(dir: string): void;
  getBooksDir(): string;
  getCurrentLang(): SupportedLang;
  isWebLibrary(): boolean;
  setSaveModalFileName(name: string): void;
  setSaveModalDirectory(dir: string): void;
  setSaveModalBusy(busy: boolean): void;
  setSaveModalOpen(open: boolean): void;
  getOpenFiles(): OpenFile[];
  setOpenFiles(files: OpenFile[]): void;
  setActiveChapterId(id: string | null): void;
  getDiscardStashFile(): string | null;
  setDiscardStashFile(file: string | null): void;
  getOpenTabs(): OpenDocTab[];
  setOpenTabs(tabs: OpenDocTab[]): void;
  getTabBuffers(): Map<string, TabDocBuffer>;
  fileContentAndPreview(content: string, missing: boolean, savedContentOverride?: string): Promise<void>;
  runTextConverter(fileName: string, content: string, size: number): Promise<void>;
  syncOpenFilesList(action: 'add' | 'remove', path: string, name: string): Promise<OpenFile[]>;
  loadDocAnnotations(): void;
  focusTabForClose(id: string): Promise<void>;
  scheduleGitStatusRefresh(libraryId: string, delayMs?: number): void;
  showNotice(text: string): void;
  flashJustSaved(): void;
  setDirty(dirty: boolean): void;
  syncTabDirtyIndicators(): void;
  hasAnyDirtyTab(): boolean;
  canStashActiveDoc(): boolean;
  stashActiveDoc(): void;
  setLastActiveDocFile(file: string): void;
  requestUpdate(): void;
}

/**
 * Saving the active document and every dirty tab: the plain save, save-all,
 * save-as (Tauri dialog, browser picker, download fallback), and the promotion
 * of a saved copy into the open document / tab / file list. The reactive state
 * stays in the shell; the controller owns the save-modal promise resolver.
 */
export class SaveController {
  private saveModalResolve: ((result: boolean) => void) | null = null;

  constructor(private readonly host: SaveControllerHost) {}

  private defaultSaveName(): string {
    const doc = this.host.getDoc();
    if (!doc) return 'untitled.md';
    if (doc.draft) {
      return suggestMarkdownFileName(this.host.getEditorValue(), 'untitled.md');
    }
    return splitSaveTarget(doc.file).fileName;
  }

  private defaultSaveDirectory(): string {
    const fallback = this.host.getLastSaveDirectory() || this.host.getRootPath() || this.host.getBooksDir() || '';
    const doc = this.host.getDoc();
    if (!doc) return fallback;
    return splitSaveTarget(doc.file, fallback).directory;
  }

  async save(): Promise<boolean> {
    const host = this.host;
    const doc = host.getDoc();
    if (!host.canEditDoc() || !doc) return false;
    if (!host.getDirty() && !doc.draft) return true;

    // A draft or browser-opened copy chooses target location/name via Save As unless
    // already linked to a writable File System Access API handle.
    if (doc.draft || doc.localOnly) {
      const handle = host.getBrowserSaveHandles().get(doc.file);
      if (handle) {
        const ok = await writeBrowserHandle(handle, host.getEditorValue());
        if (ok) {
          host.getBrowserLocalFiles().set(doc.file, {
            name: doc.label,
            content: host.getEditorValue(),
            savedContent: host.getEditorValue(),
            dirty: false,
          });
          await host.fileContentAndPreview(host.getEditorValue(), false);
          host.flashJustSaved();
          host.requestUpdate();
          return true;
        }
        host.getBrowserSaveHandles().delete(doc.file);
      }
      return this.saveAs();
    }

    // a book file is written through the root-restricted API, a library file
    // goes through its confined library endpoint, a picked file is written by
    // its absolute path
    const libParsed = isLibraryDocPath(doc.file) ? parseLibraryDocPath(doc.file) : null;
    const res = libParsed
      ? await writeLibraryFile(libParsed.libraryId, libParsed.relPath, host.getEditorValue())
      : doc.external
        ? await writeAny(doc.file, host.getEditorValue())
        : await writeFile(doc.file, host.getEditorValue());
    if (res.ok) {
      const cache = host.getBookFilesCache();
      if (!doc.external && cache && host.getBookFilesRoot() === host.getRootPath()) {
        const idx = cache.findIndex((f) => f.file === doc.file);
        if (idx >= 0) {
          cache[idx] = { ...cache[idx], content: host.getEditorValue() };
        } else {
          cache.push({ file: doc.file, label: doc.label, content: host.getEditorValue() });
        }
        host.setBookRefIndex(buildBookRefIndex(cache));
        host.setKnownRefKeys(new Set(buildBookRefIndex(cache).keys()));
        host.setBookCatalog(buildBookCatalog(cache));
      } else if (!host.getRootPath() && host.isCatalogOpen()) {
        host.setBookCatalog(buildBookCatalog([
          { file: doc.file, label: doc.label, content: host.getEditorValue() },
        ]));
      }
      if (host.getActiveFileKind() === 'code') {
        host.setSavedContent(host.getEditorValue());
        host.setDirty(false);
      } else if (host.getActiveFileKind() === 'convertible-text') {
        host.setSavedContent(host.getEditorValue());
        host.setDirty(false);
        await host.runTextConverter(doc.label, host.getEditorValue(), host.getEditorValue().length);
      } else {
        await host.fileContentAndPreview(host.getEditorValue(), false);
      }
      host.flashJustSaved();
      if (libParsed) host.scheduleGitStatusRefresh(libParsed.libraryId);
      host.requestUpdate();
      return true;
    }
    host.showNotice(getTranslation(host.getCurrentLang()).viewer.saveFailed);
    return false;
  }

  async saveAllDirty(): Promise<void> {
    const host = this.host;
    if (host.canStashActiveDoc()) host.stashActiveDoc();
    const t = getTranslation(host.getCurrentLang()).viewer;
    const dirtyList = listDirtyTabBuffers(host.getTabBuffers());
    if (dirtyList.length === 0) {
      host.showNotice(t.saveAllNone);
      return;
    }

    let savedCount = 0;
    let failedCount = 0;
    let draftNeedingSaveAs: TabDocBuffer | null = null;
    let bookCacheUpdated = false;

    for (const buf of dirtyList) {
      if (buf.draft || buf.localOnly) {
        const handle = host.getBrowserSaveHandles().get(buf.file);
        if (handle) {
          const ok = await writeBrowserHandle(handle, buf.content);
          if (ok) {
            savedCount++;
            host.getBrowserLocalFiles().set(buf.file, {
              name: buf.label,
              content: buf.content,
              savedContent: buf.content,
              dirty: false,
            });
            deleteTabBuffer(host.getTabBuffers(), buf.file);
            if (host.getDoc()?.file === buf.file) {
              host.setSavedContent(buf.content);
              host.setDirtyFlag(false);
            }
            continue;
          }
          host.getBrowserSaveHandles().delete(buf.file);
        }
        if (!draftNeedingSaveAs) draftNeedingSaveAs = buf;
        continue;
      }

      const libParsed = isLibraryDocPath(buf.file) ? parseLibraryDocPath(buf.file) : null;
      const res = libParsed
        ? await writeLibraryFile(libParsed.libraryId, libParsed.relPath, buf.content)
        : buf.external
          ? await writeAny(buf.file, buf.content)
          : await writeFile(buf.file, buf.content);

      if (res.ok) {
        savedCount++;
        const cache = host.getBookFilesCache();
        if (!buf.external && cache && host.getBookFilesRoot() === host.getRootPath()) {
          const idx = cache.findIndex((f) => f.file === buf.file);
          if (idx >= 0) {
            cache[idx] = { ...cache[idx], content: buf.content };
          } else {
            cache.push({ file: buf.file, label: buf.label, content: buf.content });
          }
          bookCacheUpdated = true;
        }
        deleteTabBuffer(host.getTabBuffers(), buf.file);
        if (host.getDoc()?.file === buf.file) {
          host.setSavedContent(buf.content);
          host.setDirtyFlag(false);
        }
      } else {
        failedCount++;
      }
    }

    if (bookCacheUpdated) {
      const cache = host.getBookFilesCache();
      if (cache) {
        host.setBookRefIndex(buildBookRefIndex(cache));
        host.setKnownRefKeys(new Set(buildBookRefIndex(cache).keys()));
        host.setBookCatalog(buildBookCatalog(cache));
      }
    }

    host.syncTabDirtyIndicators();
    setDirtyState(host.hasAnyDirtyTab());
    if (savedCount > 0) host.flashJustSaved();

    if (failedCount > 0) {
      host.showNotice(
        t.saveAllFailed.replace('{saved}', String(savedCount)).replace('{failed}', String(failedCount)),
      );
    } else if (savedCount > 0) {
      host.showNotice(t.saveAllDone.replace('{count}', String(savedCount)));
    }

    if (draftNeedingSaveAs) {
      await host.focusTabForClose(draftNeedingSaveAs.file);
      await this.saveAs();
    }
  }

  async saveAs(): Promise<boolean> {
    const host = this.host;
    if (!host.canEditDoc() || !host.getDoc()) return false;
    const t = getTranslation(host.getCurrentLang()).viewer;
    const suggestedName = this.defaultSaveName();

    if (isTauri()) {
      const chosenPath = await saveMdFileAs(suggestedName, host.getEditorValue());
      if (!chosenPath) return false;
      await this.promoteSavedExternalFile(chosenPath, host.getEditorValue());
      host.flashJustSaved();
      host.showNotice(t.fileSaved);
      host.requestUpdate();
      return true;
    }

    host.setSaveModalFileName(suggestedName);
    host.setSaveModalDirectory(host.isWebLibrary() ? '' : this.defaultSaveDirectory());
    host.setSaveModalBusy(false);
    host.setSaveModalOpen(true);
    return new Promise<boolean>((resolve) => {
      this.saveModalResolve?.(false);
      this.saveModalResolve = resolve;
    });
  }

  resolveSaveModal(result: boolean) {
    const host = this.host;
    host.setSaveModalOpen(false);
    host.setSaveModalBusy(false);
    const resolve = this.saveModalResolve;
    this.saveModalResolve = null;
    resolve?.(result);
  }

  private promoteActiveDocTab(savedPath: string, fileName: string) {
    const host = this.host;
    const oldPath = host.getDoc()?.file ?? '';
    if (oldPath && oldPath !== savedPath) {
      // The old disk file stays intact, but its dirty memory buffer has been
      // written to the new copy and must not remain as a second dirty tab.
      // An already open destination buffer is replaced by the saved copy too.
      clearReplacedTabBuffers(host.getTabBuffers(), oldPath, savedPath);
      if (host.getDiscardStashFile() === oldPath) host.setDiscardStashFile(null);
    }
    host.setOpenTabs(
      replaceActiveDocTab(host.getOpenTabs(), oldPath, {
        id: savedPath,
        label: fileName,
        path: savedPath,
        kind: 'file',
        dirty: false,
        draft: false,
      }),
    );
    host.setLastActiveDocFile(savedPath);
  }

  async promoteSavedExternalFile(savedPath: string, content: string) {
    const host = this.host;
    const oldPath = host.getDoc()?.file ?? '';
    const { fileName } = splitSaveTarget(savedPath);
    const nextId = `md:${savedPath}`;
    if (oldPath && oldPath !== savedPath && /^(local-file|drop|draft):/i.test(oldPath)) {
      host.getBrowserLocalFiles().delete(oldPath);
      host.getBrowserSaveHandles().delete(oldPath);
      host.setOpenFiles(host.getOpenFiles().filter((f) => f.path !== oldPath));
    }
    this.promoteActiveDocTab(savedPath, fileName);
    host.setDoc({
      id: nextId,
      label: fileName,
      file: savedPath,
      external: true,
      draft: false,
      localOnly: false,
    });
    host.setActiveChapterId(nextId);
    host.loadDocAnnotations();
    await host.fileContentAndPreview(content, false);
    host.setOpenFiles(await host.syncOpenFilesList('add', savedPath, fileName));
  }

  async promoteSavedBrowserFile(
    fileName: string,
    content: string,
    handle?: BrowserFileHandleLike
  ) {
    const host = this.host;
    const cleanName = ensureMarkdownExtension(fileName);
    const key = `local-file:${cleanName}`;
    const oldPath = host.getDoc()?.file ?? '';
    if (oldPath && oldPath !== key && /^(local-file|drop|draft):/i.test(oldPath)) {
      host.getBrowserLocalFiles().delete(oldPath);
      host.getBrowserSaveHandles().delete(oldPath);
      host.setOpenFiles(host.getOpenFiles().filter((f) => f.path !== oldPath));
    }
    this.promoteActiveDocTab(key, cleanName);
    host.getBrowserLocalFiles().set(key, { name: cleanName, content });
    if (handle) {
      host.getBrowserSaveHandles().set(key, handle);
    }
    const nextId = `md:${key}`;
    host.setDoc({
      id: nextId,
      label: cleanName,
      file: key,
      external: true,
      draft: false,
      localOnly: true,
    });
    host.setActiveChapterId(nextId);
    host.loadDocAnnotations();
    await host.fileContentAndPreview(content, false);
    host.setOpenFiles(await host.syncOpenFilesList('add', key, cleanName));
  }

  async handleSaveToPath(directory: string, fileName: string) {
    const host = this.host;
    if (!host.getDoc() || host.isSaveModalBusy()) return;
    const targetPath = joinSavePath(directory, fileName);
    if (!targetPath) return;
    const t = getTranslation(host.getCurrentLang()).viewer;
    host.setSaveModalBusy(true);
    try {
      const res = await writeAny(targetPath, host.getEditorValue());
      if (!res.ok) {
        host.setSaveModalBusy(false);
        host.showNotice(t.saveFailed);
        return;
      }
      const { directory: savedDir } = splitSaveTarget(targetPath);
      if (savedDir) {
        host.setLastSaveDirectory(savedDir);
        try {
          localStorage.setItem('matanviewer_last_save_dir_v1', savedDir);
        } catch {
          // ignore storage errors
        }
      }
      await this.promoteSavedExternalFile(targetPath, host.getEditorValue());
      host.flashJustSaved();
      host.showNotice(t.fileSaved);
      this.resolveSaveModal(true);
    } catch {
      host.setSaveModalBusy(false);
      host.showNotice(t.saveFailed);
    }
  }

  async handleSavePickLocation(fileName: string) {
    const host = this.host;
    if (!host.getDoc() || host.isSaveModalBusy()) return;
    const t = getTranslation(host.getCurrentLang()).viewer;
    const cleanName = ensureMarkdownExtension(fileName);
    host.setSaveModalBusy(true);
    try {
      const picked = await saveWithBrowserPicker(cleanName, host.getEditorValue());
      if (picked.status === 'saved') {
        await this.promoteSavedBrowserFile(picked.name, host.getEditorValue(), picked.handle);
        host.flashJustSaved();
        host.showNotice(t.fileSaved);
        this.resolveSaveModal(true);
        return;
      }
      if (picked.status === 'cancelled') {
        host.setSaveModalBusy(false);
        return;
      }
      host.setSaveModalBusy(false);
      await this.handleSaveDownload(cleanName);
    } catch {
      host.setSaveModalBusy(false);
      host.showNotice(t.saveFailed);
    }
  }

  async handleSaveDownload(fileName: string) {
    const host = this.host;
    if (!host.getDoc() || host.isSaveModalBusy()) return;
    const t = getTranslation(host.getCurrentLang()).viewer;
    const cleanName = ensureMarkdownExtension(fileName);
    host.setSaveModalBusy(true);
    try {
      const ok = await saveTextFile(cleanName, host.getEditorValue());
      if (!ok) {
        host.setSaveModalBusy(false);
        host.showNotice(t.saveFailed);
        return;
      }
      await this.promoteSavedBrowserFile(cleanName, host.getEditorValue());
      host.flashJustSaved();
      host.showNotice(t.fileSaved);
      this.resolveSaveModal(true);
    } catch {
      host.setSaveModalBusy(false);
      host.showNotice(t.saveFailed);
    }
  }
}