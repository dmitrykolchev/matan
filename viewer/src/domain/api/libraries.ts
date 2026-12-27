// Multi-library directory workspace API.
import { invoke } from '@tauri-apps/api/core';
import type {
  FileLibrary,
  LibraryEntryMeta,
  LibrarySearchResult,
  LibraryTreeResult,
} from '../libraries';
import {
  isTauri,
  isWebLibraryMode,
  type BinaryResult,
  type FileResult,
} from './client';



export interface LibrarySaveResult {
  ok: boolean;
  library?: FileLibrary;
  libraries?: FileLibrary[];
  duplicate?: boolean;
  message?: string;
}

export async function fetchLibraries(): Promise<FileLibrary[]> {
  if (isTauri()) {
    try {
      return await invoke<FileLibrary[]>('list_libraries');
    } catch {
      return [];
    }
  }
  if (isWebLibraryMode()) return [];
  const res = await fetch('/api/libraries');
  if (!res.ok) return [];
  const body = (await res.json().catch(() => [])) as unknown;
  return Array.isArray(body) ? (body as FileLibrary[]) : [];
}

export async function addLibrary(path: string, name?: string): Promise<LibrarySaveResult> {
  if (isTauri()) {
    try {
      return await invoke<LibrarySaveResult>('add_library', { path, name: name ?? null });
    } catch (e) {
      return { ok: false, message: String(e) };
    }
  }
  if (isWebLibraryMode()) return { ok: false, message: 'disabled in web library mode' };
  const res = await fetch('/api/libraries', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ path, name }),
  });
  return (await res.json().catch(() => ({ ok: false }))) as LibrarySaveResult;
}

export async function updateLibrary(
  id: string,
  patch: { name?: string; path?: string },
): Promise<LibrarySaveResult> {
  if (isTauri()) {
    try {
      return await invoke<LibrarySaveResult>('update_library', {
        id,
        name: patch.name ?? null,
        path: patch.path ?? null,
      });
    } catch (e) {
      return { ok: false, message: String(e) };
    }
  }
  if (isWebLibraryMode()) return { ok: false, message: 'disabled in web library mode' };
  const res = await fetch('/api/libraries', {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id, ...patch }),
  });
  return (await res.json().catch(() => ({ ok: false }))) as LibrarySaveResult;
}

export async function removeLibrary(id: string): Promise<FileLibrary[]> {
  if (isTauri()) {
    try {
      return await invoke<FileLibrary[]>('remove_library', { id });
    } catch {
      return [];
    }
  }
  if (isWebLibraryMode()) return [];
  const res = await fetch('/api/libraries?id=' + encodeURIComponent(id), { method: 'DELETE' });
  const body = (await res.json().catch(() => ({ libraries: [] }))) as { libraries?: FileLibrary[] };
  return Array.isArray(body.libraries) ? body.libraries : [];
}

// one folder of the lazy library tree: the root is dir='' and every expansion
// asks for exactly that folder, never the whole library
export async function fetchLibraryDir(id: string, dir: string): Promise<LibraryTreeResult> {
  const empty: LibraryTreeResult = { ok: false, nodes: [], truncated: false, totalFiles: 0 };
  if (!id) return empty;
  if (isTauri()) {
    try {
      return await invoke<LibraryTreeResult>('list_library_dir', { id, dir });
    } catch {
      return empty;
    }
  }
  if (isWebLibraryMode()) return empty;
  const res = await fetch(
    '/api/lib/tree?id=' + encodeURIComponent(id) + '&dir=' + encodeURIComponent(dir),
  );
  if (!res.ok) return empty;
  return (await res.json().catch(() => empty)) as LibraryTreeResult;
}

export async function searchLibraryFiles(id: string, query: string): Promise<LibrarySearchResult> {
  const empty: LibrarySearchResult = { ok: false, matches: [], total: 0, truncated: false };
  if (!id) return empty;
  if (isTauri()) {
    try {
      return await invoke<LibrarySearchResult>('search_library', { id, query });
    } catch {
      return empty;
    }
  }
  if (isWebLibraryMode()) return empty;
  const res = await fetch(
    '/api/lib/search?id=' + encodeURIComponent(id) + '&q=' + encodeURIComponent(query),
  );
  if (!res.ok) return empty;
  return (await res.json().catch(() => empty)) as LibrarySearchResult;
}

export interface LibraryContentSearchMatch {
  path: string;
  name: string;
  kind: 'file';
  size: number;
  mtimeMs: number;
  ext: string;
  line: number;
  snippet: string;
}

export interface LibraryContentSearchResult {
  ok: boolean;
  matches: LibraryContentSearchMatch[];
  total: number;
  truncated: boolean;
}

export async function searchLibraryContent(
  id: string,
  query: string,
): Promise<LibraryContentSearchResult> {
  const empty: LibraryContentSearchResult = { ok: false, matches: [], total: 0, truncated: false };
  if (!id) return empty;
  if (isTauri() || isWebLibraryMode()) return empty;
  const res = await fetch(
    '/api/lib/search?id=' +
      encodeURIComponent(id) +
      '&q=' +
      encodeURIComponent(query) +
      '&mode=content',
  );
  if (!res.ok) return empty;
  return (await res.json().catch(() => empty)) as LibraryContentSearchResult;
}

export async function readLibraryFile(id: string, relPath: string): Promise<FileResult> {
  if (isTauri()) {
    try {
      return await invoke<FileResult>('read_library_file', { id, path: relPath });
    } catch {
      return { ok: false };
    }
  }
  if (isWebLibraryMode()) return { ok: false };
  const res = await fetch(
    '/api/lib/file?id=' + encodeURIComponent(id) + '&path=' + encodeURIComponent(relPath),
  );
  if (!res.ok) return { ok: false };
  return res.json();
}

export async function writeLibraryFile(
  id: string,
  relPath: string,
  content: string,
  createOnly = false,
): Promise<FileResult> {
  if (isTauri()) {
    try {
      return await invoke<FileResult>('write_library_file', {
        id,
        path: relPath,
        content,
        createOnly,
      });
    } catch {
      return { ok: false };
    }
  }
  if (isWebLibraryMode()) return { ok: false };
  const res = await fetch('/api/lib/file', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id, path: relPath, content, createOnly }),
  });
  if (!res.ok) return { ok: false };
  return res.json();
}

// create a folder inside a library (the «new folder» action of the library
// tree): the parent must exist and the name must be free, nothing is overwritten
export async function createLibraryDir(id: string, relDir: string): Promise<{ ok: boolean }> {
  if (!id || !relDir) return { ok: false };
  if (isTauri()) {
    try {
      await invoke('create_library_dir', { id, dir: relDir });
      return { ok: true };
    } catch {
      return { ok: false };
    }
  }
  if (isWebLibraryMode()) return { ok: false };
  try {
    const res = await fetch('/api/lib/mkdir', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, dir: relDir }),
    });
    return { ok: res.ok };
  } catch {
    return { ok: false };
  }
}

// rename a library entry (file or folder): the new name lives in the same
// folder, the target name must be free, nothing is overwritten
export async function renameLibraryEntry(
  id: string,
  from: string,
  name: string,
): Promise<{ ok: boolean }> {
  if (!id || !from || !name) return { ok: false };
  if (isTauri()) {
    try {
      await invoke('rename_library_entry', { id, from, name });
      return { ok: true };
    } catch {
      return { ok: false };
    }
  }
  if (isWebLibraryMode()) return { ok: false };
  try {
    const res = await fetch('/api/lib/rename', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, from, name }),
    });
    return { ok: res.ok };
  } catch {
    return { ok: false };
  }
}

// move a library entry (file or folder) into another folder ('' = library root)
export async function moveLibraryEntry(id: string, from: string, dir: string): Promise<{ ok: boolean }> {
  if (!id || !from) return { ok: false };
  if (isTauri()) {
    try {
      await invoke('move_library_entry', { id, from, dir });
      return { ok: true };
    } catch {
      return { ok: false };
    }
  }
  if (isWebLibraryMode()) return { ok: false };
  try {
    const res = await fetch('/api/lib/move', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, from, dir }),
    });
    return { ok: res.ok };
  } catch {
    return { ok: false };
  }
}

// Delete a library file after confirmation. Del moves it to the OS Trash;
// Shift+Del permanently removes it. Folders are not deletable through this API.
export async function deleteLibraryEntry(
  id: string,
  from: string,
  permanent = false,
): Promise<{ ok: boolean }> {
  if (!id || !from) return { ok: false };
  if (isTauri()) {
    try {
      await invoke('delete_library_entry', { id, from, permanent });
      return { ok: true };
    } catch {
      return { ok: false };
    }
  }
  if (isWebLibraryMode()) return { ok: false };
  try {
    const res = await fetch('/api/lib/delete', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, from, permanent }),
    });
    return { ok: res.ok };
  } catch {
    return { ok: false };
  }
}

// open a library folder in the system file manager (Explorer / Finder)
export async function openLibraryDir(id: string, dir: string): Promise<boolean> {
  if (!id) return false;
  if (isTauri()) {
    try {
      await invoke('open_library_dir', { id, dir });
      return true;
    } catch {
      return false;
    }
  }
  if (isWebLibraryMode()) return false;
  try {
    const res = await fetch(
      '/api/lib/open?id=' + encodeURIComponent(id) + '&dir=' + encodeURIComponent(dir),
    );
    return res.ok;
  } catch {
    return false;
  }
}

// reveal a library file in the system file manager (Explorer / Finder)
export async function openLibraryFile(id: string, relPath: string): Promise<boolean> {
  if (!id || !relPath) return false;
  if (isTauri()) {
    try {
      const meta = await fetchLibraryEntryMeta(id, relPath);
      if (!meta?.absPath) return false;
      await invoke('reveal_library_file', { id, path: meta.absPath });
      return true;
    } catch {
      return false;
    }
  }
  if (isWebLibraryMode()) return false;
  try {
    const res = await fetch(
      '/api/lib/open?id=' + encodeURIComponent(id) + '&file=' + encodeURIComponent(relPath),
    );
    return res.ok;
  } catch {
    return false;
  }
}

// fetch filesystem attributes and lightweight metadata for a library entry
export async function fetchLibraryEntryMeta(
  id: string,
  relPath: string,
): Promise<LibraryEntryMeta | null> {
  if (!id || isWebLibraryMode()) return null;
  if (isTauri()) {
    try {
      const data = await invoke<LibraryEntryMeta>('library_entry_meta', { id, path: relPath });
      return data && data.ok ? data : null;
    } catch {
      return null;
    }
  }
  try {
    const res = await fetch(
      '/api/lib/meta?id=' + encodeURIComponent(id) + '&path=' + encodeURIComponent(relPath),
    );
    if (!res.ok) return null;
    const data = (await res.json()) as LibraryEntryMeta;
    return data && data.ok ? data : null;
  } catch {
    return null;
  }
}

// subscribe to live filesystem change notifications for a library directory
export function subscribeLibraryWatch(
  id: string,
  onChange: (dirs: string[]) => void,
): () => void {
  if (!id || isTauri() || isWebLibraryMode() || typeof EventSource === 'undefined') {
    return () => {};
  }
  const source = new EventSource('/api/lib/watch?id=' + encodeURIComponent(id));
  const handler = (event: MessageEvent) => {
    try {
      const payload = JSON.parse(String(event.data || '{}')) as { dirs?: unknown };
      const dirs = Array.isArray(payload.dirs)
        ? payload.dirs.filter((d): d is string => typeof d === 'string')
        : ['*'];
      onChange(dirs.length > 0 ? dirs : ['*']);
    } catch {
      onChange(['*']);
    }
  };
  source.addEventListener('change', handler as EventListener);
  return () => {
    source.removeEventListener('change', handler as EventListener);
    source.close();
  };
}

export async function readLibraryBinarySlice(
  id: string,
  relPath: string,
  offset: number,
  length: number,
): Promise<BinaryResult> {
  if (isTauri()) {
    try {
      return await invoke<BinaryResult>('read_library_binary_slice', { id, path: relPath, offset, length });
    } catch {
      return { ok: false };
    }
  }
  if (isWebLibraryMode()) return { ok: false };
  const res = await fetch(
    '/api/lib/binary?id=' +
      encodeURIComponent(id) +
      '&path=' +
      encodeURIComponent(relPath) +
      '&offset=' +
      encodeURIComponent(String(Math.max(0, Math.floor(offset)))) +
      '&length=' +
      encodeURIComponent(String(Math.max(1, Math.floor(length)))),
  );
  if (!res.ok) return { ok: false };
  return res.json();
}

export async function readAnyBinarySlice(
  absPath: string,
  offset: number,
  length: number,
): Promise<BinaryResult> {
  if (isTauri()) {
    try {
      return await invoke<BinaryResult>('read_any_binary_slice', { path: absPath, offset, length });
    } catch {
      return { ok: false };
    }
  }
  if (isWebLibraryMode()) return { ok: false };
  const res = await fetch(
    '/api/anybinary?path=' +
      encodeURIComponent(absPath) +
      '&offset=' +
      encodeURIComponent(String(Math.max(0, Math.floor(offset)))) +
      '&length=' +
      encodeURIComponent(String(Math.max(1, Math.floor(length)))),
  );
  if (!res.ok) return { ok: false };
  return res.json();
}

export function libraryRawImageUrl(id: string, relPath: string): string {
  return '/api/lib/raw?id=' + encodeURIComponent(id) + '&path=' + encodeURIComponent(relPath);
}

export interface LibraryImageResult {
  ok: boolean;
  content?: string;
  mime?: string;
  size?: number;
}

// the desktop has no /api/lib/raw server: an image travels as base64 and the
// app turns it into a data: URL
export async function readLibraryImage(id: string, relPath: string): Promise<LibraryImageResult> {
  if (!isTauri()) return { ok: false };
  try {
    return await invoke<LibraryImageResult>('read_library_image', { id, path: relPath });
  } catch {
    return { ok: false };
  }
}

export function anyRawImageUrl(absPath: string): string {
  return '/api/anyraw?path=' + encodeURIComponent(absPath);
}

