// Dual-runtime API client for managed Pandoc status, confirmed installation
// (streaming SSE progress on Node, Tauri events on desktop), removal, import,
// and export. Always disabled in read-only Web Library mode.

import { invoke } from '@tauri-apps/api/core';
import { listen, type UnlistenFn } from '@tauri-apps/api/event';
import {
  EMPTY_PANDOC_STATUS,
  type PandocExportRequest,
  type PandocExportResult,
  type PandocFormatId,
  type PandocImportRequest,
  type PandocImportResult,
  type PandocInstallProgress,
  type PandocStatus,
} from '../pandoc';
import { isTauri, isWebLibraryMode } from './client';

export async function fetchPandocStatus(): Promise<PandocStatus> {
  if (isWebLibraryMode()) {
    return { ...EMPTY_PANDOC_STATUS, ok: false, error: 'disabled in web library mode' };
  }
  if (isTauri()) {
    try {
      return await invoke<PandocStatus>('pandoc_status');
    } catch (err) {
      return {
        ...EMPTY_PANDOC_STATUS,
        ok: false,
        state: 'error',
        error: err instanceof Error ? err.message : String(err),
      };
    }
  }
  try {
    const res = await fetch('/api/pandoc/status');
    if (!res.ok) {
      return { ...EMPTY_PANDOC_STATUS, ok: false, error: `HTTP ${res.status}` };
    }
    return (await res.json()) as PandocStatus;
  } catch (err) {
    return {
      ...EMPTY_PANDOC_STATUS,
      ok: false,
      error: err instanceof Error ? err.message : String(err),
    };
  }
}

export async function installPandoc(
  onProgress?: (progress: PandocInstallProgress) => void,
  signal?: AbortSignal,
): Promise<PandocStatus> {
  if (isWebLibraryMode()) {
    return { ...EMPTY_PANDOC_STATUS, ok: false, error: 'disabled in web library mode' };
  }
  if (isTauri()) {
    let unlisten: UnlistenFn | null = null;
    const onAbort = () => {
      void invoke('pandoc_cancel_install').catch(() => {});
    };
    try {
      if (onProgress) {
        unlisten = await listen<PandocInstallProgress>('pandoc://install-progress', (ev) => {
          onProgress(ev.payload);
        });
      }
      signal?.addEventListener('abort', onAbort, { once: true });
      return await invoke<PandocStatus>('pandoc_install');
    } catch (err) {
      return {
        ...EMPTY_PANDOC_STATUS,
        ok: false,
        state: signal?.aborted ? 'missing' : 'error',
        error: err instanceof Error ? err.message : String(err),
      };
    } finally {
      signal?.removeEventListener('abort', onAbort);
      if (unlisten) unlisten();
    }
  }

  let res: Response;
  try {
    res = await fetch('/api/pandoc/install', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ confirmed: true }),
      signal,
    });
  } catch (err) {
    if (signal?.aborted) {
      onProgress?.({
        stage: 'cancelled',
        downloadedBytes: 0,
        totalBytes: 0,
        message: 'Installation cancelled',
      });
      return { ...EMPTY_PANDOC_STATUS, ok: false, state: 'missing', error: 'cancelled' };
    }
    return {
      ...EMPTY_PANDOC_STATUS,
      ok: false,
      state: 'error',
      error: err instanceof Error ? err.message : String(err),
    };
  }

  if (!res.ok) {
    const body = (await res.json().catch(() => null)) as { error?: string; message?: string } | null;
    return {
      ...EMPTY_PANDOC_STATUS,
      ok: false,
      state: 'error',
      error: body?.error || body?.message || `HTTP ${res.status}`,
    };
  }

  const contentType = res.headers.get('content-type') || '';
  if (!contentType.includes('text/event-stream') || !res.body) {
    return (await res.json()) as PandocStatus;
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = '';
  let finalStatus: PandocStatus = { ...EMPTY_PANDOC_STATUS };

  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buffer += decoder.decode(value, { stream: true });
      const parts = buffer.split('\n\n');
      buffer = parts.pop() ?? '';
      for (const chunk of parts) {
        const line = chunk
          .split('\n')
          .find((l) => l.startsWith('data:'));
        if (!line) continue;
        const jsonStr = line.slice(5).trim();
        if (!jsonStr) continue;
        try {
          const ev = JSON.parse(jsonStr) as PandocInstallProgress;
          onProgress?.(ev);
          if (ev.status) {
            finalStatus = ev.status;
          }
        } catch {
          // ignore malformed SSE line
        }
      }
    }
  } catch (err) {
    if (signal?.aborted) {
      onProgress?.({
        stage: 'cancelled',
        downloadedBytes: 0,
        totalBytes: 0,
        message: 'Installation cancelled',
      });
      return { ...EMPTY_PANDOC_STATUS, ok: false, state: 'missing', error: 'cancelled' };
    }
    return {
      ...EMPTY_PANDOC_STATUS,
      ok: false,
      state: 'error',
      error: err instanceof Error ? err.message : String(err),
    };
  }

  return finalStatus;
}

export async function cancelPandocInstall(): Promise<boolean> {
  if (isWebLibraryMode()) return false;
  if (isTauri()) {
    try {
      await invoke('pandoc_cancel_install');
      return true;
    } catch {
      return false;
    }
  }
  try {
    const res = await fetch('/api/pandoc/cancel', { method: 'POST' });
    return res.ok;
  } catch {
    return false;
  }
}

export async function removePandoc(): Promise<PandocStatus> {
  if (isWebLibraryMode()) {
    return { ...EMPTY_PANDOC_STATUS, ok: false, error: 'disabled in web library mode' };
  }
  if (isTauri()) {
    try {
      return await invoke<PandocStatus>('pandoc_remove');
    } catch (err) {
      return {
        ...EMPTY_PANDOC_STATUS,
        ok: false,
        state: 'error',
        error: err instanceof Error ? err.message : String(err),
      };
    }
  }
  try {
    const res = await fetch('/api/pandoc', { method: 'DELETE' });
    if (!res.ok) {
      return { ...EMPTY_PANDOC_STATUS, ok: false, state: 'error', error: `HTTP ${res.status}` };
    }
    return (await res.json()) as PandocStatus;
  } catch (err) {
    return {
      ...EMPTY_PANDOC_STATUS,
      ok: false,
      state: 'error',
      error: err instanceof Error ? err.message : String(err),
    };
  }
}

export async function runPandocImport(request: PandocImportRequest): Promise<PandocImportResult> {
  const fail: PandocImportResult = {
    ok: false,
    mode: request.mode,
    outputPath: '',
    createdFiles: [],
    chapterCount: 0,
    imageCount: 0,
    warnings: [],
    error: 'disabled in web library mode',
  };
  if (isWebLibraryMode()) return fail;
  if (isTauri()) {
    try {
      return await invoke<PandocImportResult>('pandoc_import', { request });
    } catch (err) {
      return { ...fail, error: err instanceof Error ? err.message : String(err) };
    }
  }
  try {
    const res = await fetch('/api/pandoc/import', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(request),
    });
    const data = (await res.json().catch(() => null)) as PandocImportResult | null;
    if (data && typeof data.ok === 'boolean') return data;
    return { ...fail, error: `HTTP ${res.status}` };
  } catch (err) {
    return { ...fail, error: err instanceof Error ? err.message : String(err) };
  }
}

export async function runPandocExport(request: PandocExportRequest): Promise<PandocExportResult> {
  const fail: PandocExportResult = {
    ok: false,
    outputPath: request.outputPath,
    bytes: 0,
    warnings: [],
    error: 'disabled in web library mode',
  };
  if (isWebLibraryMode()) return fail;
  if (isTauri()) {
    try {
      return await invoke<PandocExportResult>('pandoc_export', { request });
    } catch (err) {
      return { ...fail, error: err instanceof Error ? err.message : String(err) };
    }
  }
  try {
    const res = await fetch('/api/pandoc/export', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(request),
    });
    const data = (await res.json().catch(() => null)) as PandocExportResult | null;
    if (data && typeof data.ok === 'boolean') return data;
    return { ...fail, error: `HTTP ${res.status}` };
  } catch (err) {
    return { ...fail, error: err instanceof Error ? err.message : String(err) };
  }
}

export interface PandocPreviewResult {
  ok: boolean;
  markdown: string;
  warnings: string[];
  embeddedImages: number;
  skippedImages: number;
  error?: string;
}

function bytesToBase64Preview(bytes: Uint8Array): string {
  // chunked so large documents never overflow the apply() argument count
  const chunk = 0x8000;
  let binary = '';
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

/** Convert an office document (docx/odt) to markdown in memory through the
 *  managed pandoc binary; the bytes travel with the request because library
 *  archives and browser-local files have no path on disk. */
export async function pandocPreview(fileName: string, bytes: Uint8Array): Promise<PandocPreviewResult> {
  const fail: PandocPreviewResult = {
    ok: false,
    markdown: '',
    warnings: [],
    embeddedImages: 0,
    skippedImages: 0,
    error: 'disabled in web library mode',
  };
  if (isWebLibraryMode()) return fail;
  // base64 on both runtimes: a byte-array IPC JSON costs seconds on large
  // documents, a base64 string encodes at native speed
  const bytesBase64 = bytesToBase64Preview(bytes);
  if (isTauri()) {
    try {
      return await invoke<PandocPreviewResult>('pandoc_preview', {
        request: { fileName, bytesBase64 },
      });
    } catch (err) {
      return { ...fail, error: err instanceof Error ? err.message : String(err) };
    }
  }
  try {
    const res = await fetch('/api/pandoc/preview', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fileName, bytesBase64 }),
    });
    const data = (await res.json().catch(() => null)) as PandocPreviewResult | null;
    if (data && typeof data.ok === 'boolean') return data;
    return { ...fail, error: `HTTP ${res.status}` };
  } catch (err) {
    return { ...fail, error: err instanceof Error ? err.message : String(err) };
  }
}

export async function pickPandocSourceFile(
  format?: PandocFormatId | 'auto',
  initialDir?: string,
): Promise<string | null> {
  if (!isTauri()) return null;
  try {
    return await invoke<string | null>('pick_pandoc_source_file', {
      format: format && format !== 'auto' ? format : null,
      initialDir: initialDir || null,
    });
  } catch {
    return null;
  }
}

export async function pickPandocTargetDir(initialDir?: string): Promise<string | null> {
  if (!isTauri()) return null;
  try {
    return await invoke<string | null>('pick_pandoc_target_dir', {
      initialDir: initialDir || null,
    });
  } catch {
    return null;
  }
}

export async function pickPandocOutputFile(
  defaultName: string,
  format: PandocFormatId,
  initialDir?: string,
): Promise<string | null> {
  if (!isTauri()) return null;
  try {
    return await invoke<string | null>('pick_pandoc_output_file', {
      defaultName,
      format,
      initialDir: initialDir || null,
    });
  } catch {
    return null;
  }
}
