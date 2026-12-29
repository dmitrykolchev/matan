import { getTranslation } from '../../../i18n';
import { chooseBooksDir, readBookFile, setBooksDir, setDemoAsked } from '../../../domain/api';
import { clearBookImageCache } from '../../../domain/book-images';
import {
  inspectDemoArchive,
  installDemoBooks,
  loadDemoBooks,
  planDemoBookUpdates,
  tileFolderName,
  type DemoBookBundle,
  type DemoBookCandidate,
} from '../../../domain/demo-books';
import { DAY_MS } from '../../../domain/update';
import type { BookFileContent } from '../../../domain/book-tools';
import type { BookTile } from '../../../domain/library-tiles';
import type { SupportedLang } from '../../../types';
import type { OpenDoc } from '../document-opener';

const DEMO_CHECK_AT_KEY = 'matanviewer_demo_check_at_v1';
const DEMO_APP_VERSION_KEY = 'matanviewer_demo_app_version_v1';

export interface DemoUpdatesControllerHost {
  getWebLibrary(): boolean;
  getBooksDir(): string;
  setBooksDir(dir: string): void;
  getTiles(): BookTile[];
  getRootPath(): string;
  getCurrentLang(): SupportedLang;
  getAppVersion(): string;
  getDirty(): boolean;
  getScreen(): 'start' | 'book';
  getDoc(): OpenDoc | null;
  getBookFilesCache(): BookFileContent[] | null;
  setBookFilesCache(cache: BookFileContent[] | null): void;
  getBookFilesRoot(): string;
  setBookFilesRoot(root: string): void;
  getUpdateOpen(): boolean;
  getDemoOpen(): boolean;
  setDemoOpen(open: boolean): void;
  getDemoMode(): 'first-launch' | 'manage';
  setDemoMode(mode: 'first-launch' | 'manage'): void;
  getDemoChecking(): boolean;
  setDemoChecking(checking: boolean): void;
  getDemoBusy(): boolean;
  setDemoBusy(busy: boolean): void;
  setDemoProgress(done: number, total: number): void;
  setDemoStatus(status: string): void;
  setDemoKind(kind: 'info' | 'ok' | 'error'): void;
  getDemoCandidates(): DemoBookCandidate[];
  setDemoCandidates(candidates: DemoBookCandidate[]): void;
  getDemoSelected(): string[];
  setDemoSelected(selected: string[]): void;
  setDemoUpdatesCount(count: number): void;
  getDemoArchiveBundles(): DemoBookBundle[];
  setDemoArchiveBundles(bundles: DemoBookBundle[]): void;
  refreshBooks(): Promise<void>;
  loadBook(openFirstChapter: boolean, target?: { file: string; anchor?: string; line?: number }): Promise<void>;
  buildToc(): Promise<void>;
  showNotice(text: string): void;
}

/**
 * Demo-book updates: the first-launch / manage demo modal, the silent update
 * check on startup, and the download-and-install flow. The reactive demo state
 * stays in the shell; the controller owns the check/install orchestration.
 */
export class DemoUpdatesController {
  constructor(private readonly host: DemoUpdatesControllerHost) {}

  private readDemoCheckState(): { lastAt: number; lastAppVersion: string } {
    try {
      return {
        lastAt: Number(localStorage.getItem(DEMO_CHECK_AT_KEY) || 0),
        lastAppVersion: localStorage.getItem(DEMO_APP_VERSION_KEY) || '',
      };
    } catch {
      return { lastAt: 0, lastAppVersion: '' };
    }
  }

  private writeDemoCheckState() {
    try {
      localStorage.setItem(DEMO_CHECK_AT_KEY, String(Date.now()));
      localStorage.setItem(DEMO_APP_VERSION_KEY, this.host.getAppVersion());
    } catch {
      // ignore storage errors
    }
  }

  private defaultSelectedFromCandidates(candidates: DemoBookCandidate[]): string[] {
    const updates = candidates.filter((c) => c.status === 'update').map((c) => c.name);
    if (updates.length > 0) return updates;
    const anyInstalled = candidates.some((c) => c.status !== 'new');
    if (!anyInstalled) return candidates.map((c) => c.name);
    return [];
  }

  async maybeAutoCheckDemoUpdates(booksReady: Promise<void>, launchedWithFile: boolean) {
    const host = this.host;
    if (host.getWebLibrary()) return;
    await booksReady;
    if (!host.getBooksDir() || host.getTiles().length === 0) return;
    const { lastAt, lastAppVersion } = this.readDemoCheckState();
    const versionChanged = Boolean(host.getAppVersion() && lastAppVersion !== host.getAppVersion());
    const stale = Date.now() - lastAt >= DAY_MS;
    if (!versionChanged && !stale) return;
    await this.checkDemoBookUpdates({
      silent: true,
      openIfUpdates: !launchedWithFile,
    });
  }

  async openDemoUpdatesManager() {
    const host = this.host;
    if (host.getWebLibrary()) return;
    host.setDemoMode('manage');
    host.setDemoKind('info');
    host.setDemoStatus('');
    host.setDemoOpen(true);
    await this.checkDemoBookUpdates({ silent: false });
  }

  async checkDemoBookUpdates(opts?: { silent?: boolean; openIfUpdates?: boolean }) {
    const host = this.host;
    if (host.getWebLibrary() || host.getDemoChecking() || host.getDemoBusy()) return;
    const t = getTranslation(host.getCurrentLang());
    host.setDemoChecking(true);
    if (!opts?.silent) {
      host.setDemoKind('info');
      host.setDemoStatus('');
    }
    try {
      if (host.getTiles().length === 0) {
        await host.refreshBooks();
      }
      const bundles = await inspectDemoArchive();
      const candidates = await planDemoBookUpdates(
        bundles,
        host.getTiles(),
        host.getRootPath(),
        readBookFile
      );
      host.setDemoArchiveBundles(bundles);
      host.setDemoCandidates(candidates);
      host.setDemoSelected(this.defaultSelectedFromCandidates(candidates));
      const updatesCount = candidates.filter((c) => c.status === 'update').length;
      host.setDemoUpdatesCount(updatesCount);
      this.writeDemoCheckState();
      if (
        opts?.openIfUpdates &&
        updatesCount > 0 &&
        !host.getUpdateOpen() &&
        !host.getDemoOpen() &&
        !host.getDirty()
      ) {
        host.setDemoMode('manage');
        host.setDemoKind('info');
        host.setDemoStatus('');
        host.setDemoOpen(true);
      }
    } catch (e) {
      if (!opts?.silent) {
        const msg = e instanceof Error ? e.message : String(e);
        host.setDemoKind('error');
        host.setDemoStatus(t.library.failed.replace('{error}', msg));
      }
    } finally {
      host.setDemoChecking(false);
    }
  }

  demoNo() {
    const host = this.host;
    host.setDemoOpen(false);
    if (host.getDemoMode() === 'first-launch') {
      void setDemoAsked(true);
    }
  }

  demoToggleSelection(name: string, checked: boolean) {
    const host = this.host;
    const lower = name.toLowerCase();
    const rest = host.getDemoSelected().filter((item) => item.toLowerCase() !== lower);
    host.setDemoSelected(checked ? [...rest, name] : rest);
  }

  demoSelectPreset(preset: 'all' | 'updates') {
    const host = this.host;
    if (preset === 'updates') {
      host.setDemoSelected(
        host.getDemoCandidates().filter((c) => c.status === 'update').map((c) => c.name)
      );
      return;
    }
    const allNames = host.getDemoCandidates().map((c) => c.name);
    const allSelected =
      allNames.length > 0 &&
      allNames.every((n) => host.getDemoSelected().some((s) => s.toLowerCase() === n.toLowerCase()));
    host.setDemoSelected(allSelected ? [] : allNames);
  }

  async demoYes() {
    const host = this.host;
    if (host.getDemoBusy() || host.getDemoChecking()) return;
    const t = getTranslation(host.getCurrentLang());
    if (!host.getBooksDir()) {
      const picked = await chooseBooksDir();
      if (picked) {
        const res = await setBooksDir(picked);
        if (res.ok && res.root) host.setBooksDir(res.root);
      }
      if (!host.getBooksDir()) {
        host.setDemoKind('error');
        host.setDemoStatus(t.library.demoNeedDir);
        return;
      }
    }
    host.setDemoBusy(true);
    host.setDemoProgress(0, 0);
    host.setDemoStatus('');
    const wasManage = host.getDemoMode() === 'manage';
    try {
      const progressCb = (done: number, total: number) => {
        host.setDemoProgress(done, total);
        host.setDemoStatus(
          t.library.downloading.replace('{done}', String(done)).replace('{total}', String(total))
        );
      };
      const books =
        host.getDemoArchiveBundles().length > 0 && host.getDemoCandidates().length > 0
          ? await installDemoBooks(host.getDemoArchiveBundles(), host.getDemoSelected(), progressCb)
          : await loadDemoBooks(progressCb);

      await setDemoAsked(true);
      this.writeDemoCheckState();

      for (const b of books) {
        if (b.root) clearBookImageCache(b.root);
      }
      await host.refreshBooks();

      if (host.getDemoArchiveBundles().length > 0) {
        const refreshedCandidates = await planDemoBookUpdates(
          host.getDemoArchiveBundles(),
          host.getTiles(),
          host.getRootPath(),
          readBookFile
        );
        host.setDemoCandidates(refreshedCandidates);
        host.setDemoUpdatesCount(refreshedCandidates.filter((c) => c.status === 'update').length);
        host.setDemoSelected(this.defaultSelectedFromCandidates(refreshedCandidates));
      } else {
        host.setDemoUpdatesCount(0);
      }

      // If the currently active book was updated on disk, refresh its caches & view safely
      const updatedFolders = new Set(books.map((b) => b.name.toLowerCase()));
      const currentFolder = host.getRootPath() ? tileFolderName({ name: '', root: host.getRootPath() }) : '';
      if (currentFolder && updatedFolders.has(currentFolder)) {
        clearBookImageCache(host.getRootPath());
        host.setBookFilesCache(null);
        host.setBookFilesRoot('');
        if (host.getScreen() === 'book' && !host.getDirty()) {
          const doc = host.getDoc();
          const target = doc && !doc.external ? { file: doc.file } : undefined;
          await host.loadBook(false, target);
        } else if (host.getScreen() === 'start') {
          await host.buildToc();
        }
      }

      host.setDemoKind('ok');
      const doneMsg = (wasManage ? t.library.demoUpdatedToast : t.library.demoDone).replace(
        '{n}',
        String(books.length)
      );
      host.setDemoStatus(doneMsg);
      host.setDemoOpen(false);
      host.showNotice(doneMsg);
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      host.setDemoKind('error');
      host.setDemoStatus(t.library.failed.replace('{error}', msg));
    } finally {
      host.setDemoBusy(false);
    }
  }
}