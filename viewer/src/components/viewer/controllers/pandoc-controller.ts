import {
  cancelPandocInstall,
  fetchPandocStatus,
  installPandoc,
  removePandoc,
  runPandocExport,
  runPandocImport,
} from '../../../domain/api';
import {
  EMPTY_PANDOC_STATUS,
  type PandocExportRequest,
  type PandocExportResult,
  type PandocImportRequest,
  type PandocImportResult,
  type PandocInstallProgress,
  type PandocStatus,
} from '../../../domain/pandoc';
import { getTranslation } from '../../../i18n';
import type { SupportedLang } from '../../../types';

export type PandocModalMode = null | 'install' | 'import' | 'export';
export type PandocPendingAction = 'import' | 'export' | null;

export interface PandocControllerHost {
  isWebLibrary(): boolean;
  getCurrentLang(): SupportedLang;
  getStatus(): PandocStatus;
  setStatus(status: PandocStatus): void;
  getModalMode(): PandocModalMode;
  setModalMode(mode: PandocModalMode): void;
  getPendingAction(): PandocPendingAction;
  setPendingAction(action: PandocPendingAction): void;
  setInstallProgress(progress: PandocInstallProgress | null): void;
  setBusy(busy: boolean): void;
  setError(error: string): void;
  setLastImportResult(result: PandocImportResult | null): void;
  setLastExportResult(result: PandocExportResult | null): void;
  showNotice(text: string): void;
}

export class PandocController {
  private readonly host: PandocControllerHost;
  private abortController: AbortController | null = null;
  private statusSeq = 0;

  constructor(host: PandocControllerHost) {
    this.host = host;
  }

  dispose(): void {
    this.statusSeq++;
    this.abortController?.abort();
    this.abortController = null;
  }

  async refreshStatus(): Promise<PandocStatus> {
    if (this.host.isWebLibrary()) {
      const disabled: PandocStatus = { ...EMPTY_PANDOC_STATUS, ok: false };
      this.host.setStatus(disabled);
      return disabled;
    }
    const seq = ++this.statusSeq;
    const status = await fetchPandocStatus();
    if (seq === this.statusSeq) {
      this.host.setStatus(status);
    }
    return status;
  }

  async openInstallPrompt(pending: PandocPendingAction = null): Promise<void> {
    if (this.host.isWebLibrary()) return;
    this.host.setError('');
    this.host.setInstallProgress(null);
    this.host.setPendingAction(pending);
    await this.refreshStatus();
    this.host.setModalMode('install');
  }

  async openImport(): Promise<void> {
    if (this.host.isWebLibrary()) return;
    this.host.setError('');
    this.host.setLastImportResult(null);
    const status = await this.refreshStatus();
    if (status.state !== 'installed') {
      this.host.setInstallProgress(null);
      this.host.setPendingAction('import');
      this.host.setModalMode('install');
      return;
    }
    this.host.setPendingAction(null);
    this.host.setModalMode('import');
  }

  async openExport(): Promise<void> {
    if (this.host.isWebLibrary()) return;
    this.host.setError('');
    this.host.setLastExportResult(null);
    const status = await this.refreshStatus();
    if (status.state !== 'installed') {
      this.host.setInstallProgress(null);
      this.host.setPendingAction('export');
      this.host.setModalMode('install');
      return;
    }
    this.host.setPendingAction(null);
    this.host.setModalMode('export');
  }

  closeModal(): void {
    if (this.abortController) {
      this.abortController.abort();
      this.abortController = null;
      void cancelPandocInstall();
    }
    this.host.setModalMode(null);
    this.host.setPendingAction(null);
    this.host.setError('');
    this.host.setBusy(false);
  }

  async confirmInstall(): Promise<void> {
    if (this.host.isWebLibrary() || this.abortController) return;
    const t = getTranslation(this.host.getCurrentLang()).pandoc;
    const controller = new AbortController();
    this.abortController = controller;
    this.host.setBusy(true);
    this.host.setError('');
    this.host.setInstallProgress({
      stage: 'downloading',
      downloadedBytes: 0,
      totalBytes: this.host.getStatus().approxBytes || 0,
      message: t.stageDownloading,
    });

    try {
      const next = await installPandoc((progress) => {
        if (this.abortController !== controller) return;
        this.host.setInstallProgress(progress);
        if (progress.status) {
          this.host.setStatus(progress.status);
        }
      }, controller.signal);

      if (this.abortController !== controller) return;
      this.host.setStatus(next);

      if (next.ok && next.state === 'installed') {
        const pending = this.host.getPendingAction();
        this.host.setPendingAction(null);
        if (pending === 'import') {
          this.host.setLastImportResult(null);
          this.host.setModalMode('import');
        } else if (pending === 'export') {
          this.host.setLastExportResult(null);
          this.host.setModalMode('export');
        } else {
          this.host.setModalMode(null);
          this.host.showNotice(`${t.stageDone} (${next.installedVersion || next.pinnedVersion})`);
        }
      } else if (next.error === 'cancelled') {
        this.host.setInstallProgress({
          stage: 'cancelled',
          downloadedBytes: 0,
          totalBytes: 0,
          message: t.stageCancelled,
        });
      } else {
        this.host.setError(next.error || t.stageError);
      }
    } finally {
      if (this.abortController === controller) {
        this.abortController = null;
        this.host.setBusy(false);
      }
    }
  }

  async cancelInstall(): Promise<void> {
    if (!this.abortController) return;
    this.abortController.abort();
    this.abortController = null;
    this.host.setBusy(false);
    await cancelPandocInstall();
    const t = getTranslation(this.host.getCurrentLang()).pandoc;
    this.host.setInstallProgress({
      stage: 'cancelled',
      downloadedBytes: 0,
      totalBytes: 0,
      message: t.stageCancelled,
    });
    await this.refreshStatus();
  }

  async remove(): Promise<void> {
    if (this.host.isWebLibrary()) return;
    this.host.setBusy(true);
    this.host.setError('');
    try {
      const next = await removePandoc();
      this.host.setStatus(next);
      if (next.ok) {
        this.host.showNotice(getTranslation(this.host.getCurrentLang()).pandoc.settingsRemoved);
      } else if (next.error) {
        this.host.setError(next.error);
      }
    } finally {
      this.host.setBusy(false);
    }
  }

  async runImport(request: PandocImportRequest): Promise<PandocImportResult> {
    this.host.setBusy(true);
    this.host.setError('');
    this.host.setLastImportResult(null);
    try {
      const res = await runPandocImport(request);
      this.host.setLastImportResult(res);
      if (!res.ok) {
        this.host.setError(res.error || getTranslation(this.host.getCurrentLang()).pandoc.stageError);
      }
      return res;
    } finally {
      this.host.setBusy(false);
    }
  }

  async runExport(request: PandocExportRequest): Promise<PandocExportResult> {
    this.host.setBusy(true);
    this.host.setError('');
    this.host.setLastExportResult(null);
    try {
      const res = await runPandocExport(request);
      this.host.setLastExportResult(res);
      if (!res.ok) {
        this.host.setError(res.error || getTranslation(this.host.getCurrentLang()).pandoc.stageError);
      }
      return res;
    } finally {
      this.host.setBusy(false);
    }
  }
}
