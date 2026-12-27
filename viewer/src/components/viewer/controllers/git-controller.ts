import { getTranslation } from '../../../i18n';
import {
  commitLibraryGit,
  fetchLibraryGitDiff,
  fetchLibraryGitStatus,
  initLibraryGit,
  pullLibraryGit,
  pushLibraryGit,
} from '../../../domain/api';
import type { LibraryGitDiff, LibraryGitStatus } from '../../../domain/library-git';
import type { SupportedLang } from '../../../types';
import { resolveGitErrorText } from '../viewer-git-modal/viewer-git-modal';

export type GitBusyAction = '' | 'commit' | 'pull' | 'push' | 'refresh' | 'init';
export type GitNoticeKind = '' | 'ok' | 'error';

export interface GitControllerHost {
  isWebLibrary(): boolean;
  getCurrentLang(): SupportedLang;
  getActiveLibraryId(): string;
  getStatus(): LibraryGitStatus | null;
  setStatus(status: LibraryGitStatus | null): void;
  setLoading(loading: boolean): void;
  isModalOpen(): boolean;
  setModalOpen(open: boolean): void;
  getSelectedFile(): string;
  setSelectedFile(file: string): void;
  getDiff(): LibraryGitDiff | null;
  setDiff(diff: LibraryGitDiff | null): void;
  setDiffLoading(loading: boolean): void;
  getBusyAction(): GitBusyAction;
  setBusyAction(action: GitBusyAction): void;
  setNotice(text: string, kind: GitNoticeKind): void;
  refreshLibrary(libraryId: string): Promise<void>;
}

export class GitController {
  private readonly host: GitControllerHost;
  private statusTimer: ReturnType<typeof setTimeout> | null = null;
  private statusSeq = 0;
  private diffSeq = 0;

  constructor(host: GitControllerHost) {
    this.host = host;
  }

  dispose(): void {
    if (this.statusTimer) {
      clearTimeout(this.statusTimer);
      this.statusTimer = null;
    }
    this.statusSeq++;
    this.diffSeq++;
  }

  scheduleRefresh(libraryId: string, delayMs = 250): void {
    if (!libraryId || this.host.isWebLibrary() || libraryId !== this.host.getActiveLibraryId()) {
      return;
    }
    if (this.statusTimer) clearTimeout(this.statusTimer);
    this.statusTimer = setTimeout(() => {
      this.statusTimer = null;
      void this.refreshStatus(libraryId, false);
    }, delayMs);
  }

  async refreshStatus(libraryId: string, fetchRemote = false): Promise<void> {
    if (!libraryId || this.host.isWebLibrary()) {
      this.host.setStatus(null);
      return;
    }
    const seq = ++this.statusSeq;
    this.host.setLoading(true);
    try {
      const next = await fetchLibraryGitStatus(libraryId, { fetchRemote });
      if (seq !== this.statusSeq || libraryId !== this.host.getActiveLibraryId()) return;
      this.host.setStatus(next);
      const selected = this.host.getSelectedFile();
      if (this.host.isModalOpen() && selected) {
        const stillExists = next.files.some((f) => f.path === selected);
        if (stillExists) {
          void this.loadDiff(libraryId, selected);
        } else {
          this.host.setSelectedFile('');
          this.host.setDiff(null);
        }
      }
    } finally {
      if (seq === this.statusSeq) this.host.setLoading(false);
    }
  }

  async openModal(libraryId?: string): Promise<void> {
    const id = libraryId || this.host.getActiveLibraryId();
    if (!id || this.host.isWebLibrary()) return;
    this.host.setNotice('', '');
    this.host.setModalOpen(true);
    await this.refreshStatus(id, false);
    const status = this.host.getStatus();
    if (!this.host.getSelectedFile() && status?.files?.length) {
      await this.loadDiff(id, status.files[0].path);
    }
  }

  async openDiffForFile(libraryId: string, relPath: string): Promise<void> {
    if (!libraryId || !relPath || this.host.isWebLibrary()) return;
    this.host.setNotice('', '');
    this.host.setModalOpen(true);
    this.host.setSelectedFile(relPath);
    await Promise.all([
      this.refreshStatus(libraryId, false),
      this.loadDiff(libraryId, relPath),
    ]);
  }

  async loadDiff(libraryId: string, relPath: string): Promise<void> {
    if (!libraryId || !relPath) return;
    const seq = ++this.diffSeq;
    const fileChanged = this.host.getSelectedFile() !== relPath;
    this.host.setSelectedFile(relPath);
    if (fileChanged) this.host.setDiff(null);
    // Keep the current diff mounted while reloading the same file so the editor
    // updates in place instead of being disposed and recreated.
    if (fileChanged || !this.host.getDiff()) this.host.setDiffLoading(true);
    try {
      const diff = await fetchLibraryGitDiff(libraryId, relPath);
      if (seq !== this.diffSeq) return;
      this.host.setDiff(diff);
    } finally {
      if (seq === this.diffSeq) this.host.setDiffLoading(false);
    }
  }

  async commit(detail: { message: string; paths: string[] }): Promise<void> {
    const id = this.host.getActiveLibraryId();
    if (!id || this.host.getBusyAction()) return;
    const lang = this.host.getCurrentLang();
    const g = getTranslation(lang).libraryGit;
    this.host.setBusyAction('commit');
    this.host.setNotice('', '');
    try {
      const res = await commitLibraryGit(id, detail.message, detail.paths);
      if (res.status) this.host.setStatus(res.status);
      if (res.ok) {
        this.host.setNotice(g.commitSuccess.replace('{hash}', res.commitHash || 'HEAD'), 'ok');
        this.host.setSelectedFile('');
        this.host.setDiff(null);
      } else {
        this.host.setNotice(resolveGitErrorText(lang, res.errorCode, res.message), 'error');
      }
    } finally {
      this.host.setBusyAction('');
    }
  }

  async init(): Promise<void> {
    const id = this.host.getActiveLibraryId();
    if (!id || this.host.getBusyAction() || this.host.isWebLibrary()) return;
    const lang = this.host.getCurrentLang();
    const g = getTranslation(lang).libraryGit;
    this.host.setBusyAction('init');
    this.host.setNotice('', '');
    try {
      const res = await initLibraryGit(id);
      if (res.status) this.host.setStatus(res.status);
      if (res.ok) {
        this.host.setNotice(res.summary || g.initSuccess, 'ok');
        // the library list carries the git badge: refresh it after init
        await this.host.refreshLibrary(id);
      } else {
        this.host.setNotice(resolveGitErrorText(lang, res.errorCode, res.message), 'error');
      }
    } finally {
      this.host.setBusyAction('');
    }
  }

  async pull(): Promise<void> {
    const id = this.host.getActiveLibraryId();
    if (!id || this.host.getBusyAction()) return;
    const lang = this.host.getCurrentLang();
    const g = getTranslation(lang).libraryGit;
    this.host.setBusyAction('pull');
    this.host.setNotice('', '');
    try {
      const res = await pullLibraryGit(id);
      if (res.status) this.host.setStatus(res.status);
      if (res.ok) {
        this.host.setNotice(res.summary || g.pullSuccess, 'ok');
        await this.host.refreshLibrary(id);
      } else {
        this.host.setNotice(resolveGitErrorText(lang, res.errorCode, res.message), 'error');
      }
    } finally {
      this.host.setBusyAction('');
    }
  }

  async push(): Promise<void> {
    const id = this.host.getActiveLibraryId();
    if (!id || this.host.getBusyAction()) return;
    const lang = this.host.getCurrentLang();
    const g = getTranslation(lang).libraryGit;
    this.host.setBusyAction('push');
    this.host.setNotice('', '');
    try {
      const res = await pushLibraryGit(id);
      if (res.status) this.host.setStatus(res.status);
      if (res.ok) {
        this.host.setNotice(res.summary || g.pushSuccess, 'ok');
      } else {
        this.host.setNotice(resolveGitErrorText(lang, res.errorCode, res.message), 'error');
      }
    } finally {
      this.host.setBusyAction('');
    }
  }
}
