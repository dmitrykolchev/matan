// Library Git & GitHub integration API.
import { invoke } from '@tauri-apps/api/core';
import { isTauri, isWebLibraryMode } from './client';

import type {
  LibraryGitActionResult,
  LibraryGitCloneResult,
  LibraryGitConfigStatus,
  LibraryGitDiff,
  LibraryGitStatus,
} from '../library-git';

const DISABLED_GIT_STATUS: LibraryGitStatus = {
  ok: false,
  isRepo: false,
  ahead: 0,
  behind: 0,
  files: [],
  hasChanges: false,
  dirtyCount: 0,
  conflictCount: 0,
  errorCode: 'disabled',
  message: 'Git is disabled in web library mode',
};

export async function fetchLibraryGitStatus(
  id: string,
  opts?: { fetchRemote?: boolean },
): Promise<LibraryGitStatus> {
  if (!id) return { ...DISABLED_GIT_STATUS, errorCode: 'invalid_path', message: 'Missing library id' };
  const fetchRemote = Boolean(opts?.fetchRemote);
  if (isTauri()) {
    try {
      return await invoke<LibraryGitStatus>('lib_git_status', { id, fetchRemote });
    } catch (e) {
      return { ...DISABLED_GIT_STATUS, errorCode: 'failed', message: String(e) };
    }
  }
  if (isWebLibraryMode()) return DISABLED_GIT_STATUS;
  try {
    const res = await fetch(
      '/api/lib/git/status?id=' +
        encodeURIComponent(id) +
        (fetchRemote ? '&fetch=1' : '&fetch=0'),
    );
    const body = (await res.json().catch(() => null)) as LibraryGitStatus | null;
    if (body && typeof body === 'object') return body;
    return { ...DISABLED_GIT_STATUS, errorCode: 'failed', message: `HTTP ${res.status}` };
  } catch (e) {
    return { ...DISABLED_GIT_STATUS, errorCode: 'network', message: String(e) };
  }
}

export async function fetchLibraryGitDiff(id: string, relPath: string): Promise<LibraryGitDiff> {
  if (isTauri()) {
    try {
      return await invoke<LibraryGitDiff>('lib_git_diff', { id, path: relPath });
    } catch (e) {
      return { ok: false, path: relPath, original: '', modified: '', errorCode: 'failed', message: String(e) };
    }
  }
  if (isWebLibraryMode()) {
    return { ok: false, path: relPath, original: '', modified: '', errorCode: 'disabled', message: 'disabled' };
  }
  try {
    const res = await fetch(
      '/api/lib/git/diff?id=' + encodeURIComponent(id) + '&path=' + encodeURIComponent(relPath),
    );
    const body = (await res.json().catch(() => null)) as LibraryGitDiff | null;
    if (body && typeof body === 'object') return body;
    return { ok: false, path: relPath, original: '', modified: '', errorCode: 'failed', message: `HTTP ${res.status}` };
  } catch (e) {
    return { ok: false, path: relPath, original: '', modified: '', errorCode: 'network', message: String(e) };
  }
}

export async function commitLibraryGit(
  id: string,
  message: string,
  paths: string[],
): Promise<LibraryGitActionResult> {
  if (isTauri()) {
    try {
      return await invoke<LibraryGitActionResult>('lib_git_commit', { id, message, paths });
    } catch (e) {
      return { ok: false, errorCode: 'failed', message: String(e) };
    }
  }
  if (isWebLibraryMode()) return { ok: false, errorCode: 'disabled', message: 'disabled' };
  try {
    const res = await fetch('/api/lib/git/commit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, message, paths }),
    });
    return (await res.json().catch(() => ({ ok: false, errorCode: 'failed' }))) as LibraryGitActionResult;
  } catch (e) {
    return { ok: false, errorCode: 'network', message: String(e) };
  }
}

export async function pullLibraryGit(id: string): Promise<LibraryGitActionResult> {
  if (isTauri()) {
    try {
      return await invoke<LibraryGitActionResult>('lib_git_pull', { id });
    } catch (e) {
      return { ok: false, errorCode: 'failed', message: String(e) };
    }
  }
  if (isWebLibraryMode()) return { ok: false, errorCode: 'disabled', message: 'disabled' };
  try {
    const res = await fetch('/api/lib/git/pull', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    });
    return (await res.json().catch(() => ({ ok: false, errorCode: 'failed' }))) as LibraryGitActionResult;
  } catch (e) {
    return { ok: false, errorCode: 'network', message: String(e) };
  }
}

export async function pushLibraryGit(id: string): Promise<LibraryGitActionResult> {
  if (isTauri()) {
    try {
      return await invoke<LibraryGitActionResult>('lib_git_push', { id });
    } catch (e) {
      return { ok: false, errorCode: 'failed', message: String(e) };
    }
  }
  if (isWebLibraryMode()) return { ok: false, errorCode: 'disabled', message: 'disabled' };
  try {
    const res = await fetch('/api/lib/git/push', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    });
    return (await res.json().catch(() => ({ ok: false, errorCode: 'failed' }))) as LibraryGitActionResult;
  } catch (e) {
    return { ok: false, errorCode: 'network', message: String(e) };
  }
}

export async function initLibraryGit(id: string): Promise<LibraryGitActionResult> {
  if (!id) return { ok: false, errorCode: 'invalid_path', message: 'Missing library id' };
  if (isTauri()) {
    try {
      return await invoke<LibraryGitActionResult>('lib_git_init', { id });
    } catch (e) {
      return { ok: false, errorCode: 'failed', message: String(e) };
    }
  }
  if (isWebLibraryMode()) return { ok: false, errorCode: 'disabled', message: 'disabled' };
  try {
    const res = await fetch('/api/lib/git/init', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id }),
    });
    return (await res.json().catch(() => ({ ok: false, errorCode: 'failed' }))) as LibraryGitActionResult;
  } catch (e) {
    return { ok: false, errorCode: 'network', message: String(e) };
  }
}

export async function cloneLibraryFromGitHub(params: {
  url: string;
  targetDir: string;
  name?: string;
  branch?: string;
}): Promise<LibraryGitCloneResult> {
  if (isTauri()) {
    try {
      return await invoke<LibraryGitCloneResult>('lib_git_clone', {
        url: params.url,
        targetDir: params.targetDir,
        name: params.name ?? null,
        branch: params.branch ?? null,
      });
    } catch (e) {
      return { ok: false, errorCode: 'failed', message: String(e) };
    }
  }
  if (isWebLibraryMode()) return { ok: false, errorCode: 'disabled', message: 'disabled' };
  try {
    const res = await fetch('/api/lib/git/clone', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params),
    });
    return (await res.json().catch(() => ({ ok: false, errorCode: 'failed' }))) as LibraryGitCloneResult;
  } catch (e) {
    return { ok: false, errorCode: 'network', message: String(e) };
  }
}

export async function fetchGitTokenStatus(): Promise<LibraryGitConfigStatus> {
  if (isTauri()) {
    try {
      return await invoke<LibraryGitConfigStatus>('get_git_token_status');
    } catch {
      return { hasToken: false, source: 'none', canEdit: true };
    }
  }
  if (isWebLibraryMode()) return { hasToken: false, source: 'none', canEdit: false };
  try {
    const res = await fetch('/api/lib/git/config');
    if (!res.ok) return { hasToken: false, source: 'none', canEdit: false };
    return (await res.json().catch(() => ({ hasToken: false, source: 'none', canEdit: false }))) as LibraryGitConfigStatus;
  } catch {
    return { hasToken: false, source: 'none', canEdit: false };
  }
}

export async function saveGitToken(token: string): Promise<{ ok: boolean; hasToken: boolean; message?: string }> {
  if (!isTauri()) return { ok: false, hasToken: false, message: 'Server-managed via MATAN_GITHUB_TOKEN' };
  try {
    return await invoke<{ ok: boolean; hasToken: boolean; message?: string }>('set_git_token', { token });
  } catch (e) {
    return { ok: false, hasToken: false, message: String(e) };
  }
}

export async function clearGitToken(): Promise<{ ok: boolean; hasToken: boolean }> {
  if (!isTauri()) return { ok: false, hasToken: false };
  try {
    return await invoke<{ ok: boolean; hasToken: boolean }>('clear_git_token');
  } catch {
    return { ok: false, hasToken: false };
  }
}

