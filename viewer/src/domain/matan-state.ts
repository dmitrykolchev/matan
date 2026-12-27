// Per-library persistent state of the desktop shell: the library's `.matan/`
// folder holds what cannot live inside the document itself — structured
// annotations (notes) in state.json and the scratchpad texts as Markdown
// files under .matan/scratchpad/. The folder appears on the first write. The
// browser and the web server keep the old localStorage behaviour; this module
// only activates inside Tauri.

import { invoke } from '@tauri-apps/api/core';
import { parseLibraryDocPath } from './libraries';
import type { TextAnnotation } from './annotations';
import type { FileViewState } from './file-state';

// the scratchpad document key prefix of a library file on the desktop shell;
// the key carries the library id and the document's library-relative path
export const MATAN_SCRATCHPAD_PREFIX = 'matan:';

interface MatanCache {
  libraryId: string;
  annotations: Record<string, TextAnnotation[]>;
  scratchpads: Map<string, string>;
  fileStates: Record<string, FileViewState>;
  lastFile: string | null;
  loaded: boolean;
  saveTimer: ReturnType<typeof setTimeout> | null;
}

const caches = new Map<string, MatanCache>();
const scratchTimers = new Map<string, ReturnType<typeof setTimeout>>();

export function matanStateAvailable(): boolean {
  return typeof (window as any).__TAURI_INTERNALS__ !== 'undefined';
}

// the library context of a document file, when the document lives in a library
export function matanDocContext(
  docFile: string | null | undefined
): { libraryId: string; relPath: string } | null {
  if (!docFile) return null;
  return parseLibraryDocPath(docFile);
}

function loadedCache(libraryId: string): MatanCache | null {
  const cache = caches.get(libraryId);
  return cache && cache.loaded ? cache : null;
}

export function buildMatanScratchpadKey(libraryId: string, relPath: string): string {
  return `${MATAN_SCRATCHPAD_PREFIX}${libraryId}::${relPath}`;
}

export function parseMatanScratchpadKey(docKey: string): { libraryId: string; relPath: string } | null {
  if (!docKey.startsWith(MATAN_SCRATCHPAD_PREFIX)) return null;
  const body = docKey.slice(MATAN_SCRATCHPAD_PREFIX.length);
  const sep = body.indexOf('::');
  if (sep <= 0) return null;
  return { libraryId: body.slice(0, sep), relPath: body.slice(sep + 2) };
}

// loads the .matan state of a library once and migrates the legacy
// localStorage entries of its documents (annotations, scratchpad drafts) onto
// the disk; safe to call repeatedly and from any document-open path
export async function ensureMatanState(libraryId: string): Promise<void> {
  if (!matanStateAvailable() || !libraryId || caches.has(libraryId)) return;
  const cache: MatanCache = {
    libraryId,
    annotations: {},
    scratchpads: new Map(),
    fileStates: {},
    lastFile: null,
    loaded: false,
    saveTimer: null,
  };
  caches.set(libraryId, cache);
  try {
    const state = (await invoke('read_matan_state', { id: libraryId })) as
      | { annotations?: unknown; fileStates?: unknown; lastFile?: unknown }
      | null;
    const ann = state && typeof state === 'object' ? state.annotations : null;
    if (ann && typeof ann === 'object') {
      for (const [rel, items] of Object.entries(ann as Record<string, unknown>)) {
        if (Array.isArray(items)) cache.annotations[rel] = items as TextAnnotation[];
      }
    }
    const fileStates = state && typeof state === 'object' ? state.fileStates : null;
    if (fileStates && typeof fileStates === 'object') {
      for (const [rel, item] of Object.entries(fileStates as Record<string, unknown>)) {
        if (item && typeof item === 'object') cache.fileStates[rel] = item as FileViewState;
      }
    }
    const lastFile = state && typeof state === 'object' ? state.lastFile : null;
    if (typeof lastFile === 'string') cache.lastFile = lastFile;
  } catch {
    // unreadable disk state: keep working from memory
  }
  cache.loaded = true;
  migrateLegacyEntries(cache);
}

const ANNOTATIONS_PREFIX = 'matanviewer_annotations:';
const SCRATCHPAD_PREFIX = 'matanviewer_scratchpad:';

// moves the old localStorage entries of this library's documents into the
// cache and drops them; the disk write follows through the regular schedulers
function migrateLegacyEntries(cache: MatanCache) {
  const marker = `:lib:${cache.libraryId}::`;
  const removed: string[] = [];
  let annotationsMoved = false;
  const scratchMoved: Array<[string, string]> = [];
  try {
    for (let i = localStorage.length - 1; i >= 0; i--) {
      const key = localStorage.key(i);
      if (!key) continue;
      const isAnn = key.startsWith(ANNOTATIONS_PREFIX);
      const isScratch = !isAnn && key.startsWith(SCRATCHPAD_PREFIX);
      if (!isAnn && !isScratch) continue;
      const body = key.slice((isAnn ? ANNOTATIONS_PREFIX : SCRATCHPAD_PREFIX).length);
      const at = body.indexOf(marker);
      if (at < 0) continue;
      const rel = body.slice(at + marker.length);
      if (!rel) continue;
      if (key.startsWith('matanviewer_annotations:')) {
        try {
          const parsed = JSON.parse(localStorage.getItem(key) ?? 'null');
          if (Array.isArray(parsed) && parsed.length > 0 && !cache.annotations[rel]) {
            cache.annotations[rel] = parsed as TextAnnotation[];
            annotationsMoved = true;
          }
        } catch {
          // broken payload: drop it rather than keep it
        }
        removed.push(key);
      } else if (isScratch) {
        let text = '';
        try {
          const parsed = JSON.parse(localStorage.getItem(key) ?? 'null') as { text?: unknown } | null;
          if (parsed && typeof parsed.text === 'string') text = parsed.text;
        } catch {
          // broken payload: drop it
        }
        if (text.trim() && !cache.scratchpads.has(rel)) {
          cache.scratchpads.set(rel, text);
          scratchMoved.push([rel, text]);
        }
        removed.push(key);
      }
    }
  } catch {
    return;
  }
  for (const key of removed) {
    try {
      localStorage.removeItem(key);
    } catch {
      // ignore storage errors
    }
  }
  if (annotationsMoved) scheduleSave(cache);
  for (const [rel, text] of scratchMoved) void writeScratchpadFile(cache.libraryId, rel, text);
}

function scheduleSave(cache: MatanCache) {
  if (cache.saveTimer !== null) clearTimeout(cache.saveTimer);
  cache.saveTimer = setTimeout(() => {
    cache.saveTimer = null;
    void flushMatanState(cache);
  }, 300);
}

function flushMatanState(cache: MatanCache) {
  void invoke('write_matan_state', {
    id: cache.libraryId,
    state: {
      annotations: cache.annotations,
      fileStates: cache.fileStates,
      lastFile: cache.lastFile,
    },
  }).catch(() => {
    // disk unwritable: the in-memory state stays authoritative for the session
  });
}

export function getMatanAnnotations(libraryId: string, relPath: string): TextAnnotation[] {
  return loadedCache(libraryId)?.annotations[relPath] ?? [];
}

export function setMatanAnnotations(libraryId: string, relPath: string, items: TextAnnotation[]) {
  const cache = loadedCache(libraryId);
  if (!cache) return;
  if (items.length === 0) delete cache.annotations[relPath];
  else cache.annotations[relPath] = items;
  scheduleSave(cache);
}

export function getMatanFileState(libraryId: string, relPath: string): FileViewState | null {
  return loadedCache(libraryId)?.fileStates[relPath] ?? null;
}

export function setMatanFileState(libraryId: string, relPath: string, state: FileViewState) {
  const cache = loadedCache(libraryId);
  if (!cache) return;
  cache.fileStates[relPath] = state;
  scheduleSave(cache);
}

export function getMatanLastFile(libraryId: string): string | null {
  return loadedCache(libraryId)?.lastFile ?? null;
}

export function setMatanLastFile(libraryId: string, relPath: string) {
  const cache = loadedCache(libraryId);
  if (!cache) return;
  cache.lastFile = relPath;
  scheduleSave(cache);
}

export function getMatanScratchpad(libraryId: string, relPath: string): string {
  return loadedCache(libraryId)?.scratchpads.get(relPath) ?? '';
}

export function setMatanScratchpad(libraryId: string, relPath: string, text: string) {
  const cache = loadedCache(libraryId);
  if (!cache) return;
  if (text.trim()) cache.scratchpads.set(relPath, text);
  else cache.scratchpads.delete(relPath);
  const key = `${libraryId}\u0000${relPath}`;
  const existing = scratchTimers.get(key);
  if (existing !== undefined) clearTimeout(existing);
  scratchTimers.set(
    key,
    setTimeout(() => {
      scratchTimers.delete(key);
      void writeScratchpadFile(libraryId, relPath, text);
    }, 300)
  );
}

async function writeScratchpadFile(libraryId: string, relPath: string, text: string) {
  try {
    await invoke('write_matan_scratchpad', { id: libraryId, rel: relPath, text });
  } catch {
    // disk unwritable: the in-memory text stays for the session
  }
}
