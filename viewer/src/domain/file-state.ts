// Per-file state of project files: editor, viewer, split-pane and converter
// settings are stored per file, so every file of a project keeps its own
// configuration. On the desktop shell the state lives in the project's `.matan/`
// folder (state.json, next to the annotations and scratchpad drafts); the
// browser and the web server keep it in localStorage, like the rest of the
// per-library state. A file with no saved state inherits the settings of the
// previously opened file; with no previous state either, the app defaults stay.

import {
  ensureMatanState,
  getMatanFileState,
  getMatanLastFile,
  matanStateAvailable,
  setMatanFileState,
  setMatanLastFile,
} from './matan-state';

export type FileViewMode = 'view' | 'edit' | 'split';
export type FileReaderWidth = 'narrow' | 'standard' | 'wide';
export type FileToggle = 'on' | 'off';

export interface FileViewState {
  editor?: { mode?: FileViewMode; lineNumbers?: FileToggle; wordWrap?: FileToggle };
  viewer?: { scale?: number; width?: FileReaderWidth };
  pane?: { ratio?: number; swapped?: boolean; scrollSync?: boolean };
  converter?: { disabledBuiltins?: string[]; plugins?: unknown[] };
}

const WEB_FILE_STATE_KEY = 'matanviewer_filestate_v1';

interface WebFileStateStore {
  lastFile: string | null;
  states: Record<string, FileViewState>;
}

function readWebStore(): WebFileStateStore {
  try {
    const raw = window.localStorage.getItem(WEB_FILE_STATE_KEY);
    if (!raw) return { lastFile: null, states: {} };
    const parsed = JSON.parse(raw) as Partial<WebFileStateStore>;
    const states: Record<string, FileViewState> = {};
    if (parsed.states && typeof parsed.states === 'object') {
      for (const [rel, state] of Object.entries(parsed.states)) {
        if (state && typeof state === 'object') states[rel] = state;
      }
    }
    return {
      lastFile: typeof parsed.lastFile === 'string' ? parsed.lastFile : null,
      states,
    };
  } catch {
    return { lastFile: null, states: {} };
  }
}

function writeWebStore(store: WebFileStateStore) {
  try {
    window.localStorage.setItem(WEB_FILE_STATE_KEY, JSON.stringify(store));
  } catch {
    // ignore storage quota errors
  }
}

// the pending web store per library: mutations accumulate on it and the flush
// is debounced, so a burst of setting changes writes once
const pendingStores = new Map<string, WebFileStateStore>();
const webSaveTimers = new Map<string, ReturnType<typeof setTimeout>>();

// the in-memory view of a library's store: pending mutations win over the
// persisted snapshot, so a read right after a write stays consistent
function peekWebStore(libraryId: string): WebFileStateStore {
  return pendingStores.get(libraryId) ?? readWebStore();
}

function mutateWebStore(libraryId: string, mutate: (store: WebFileStateStore) => void) {
  let store = pendingStores.get(libraryId);
  if (!store) {
    store = readWebStore();
    pendingStores.set(libraryId, store);
  }
  mutate(store);
  const existing = webSaveTimers.get(libraryId);
  if (existing !== undefined) clearTimeout(existing);
  webSaveTimers.set(
    libraryId,
    setTimeout(() => {
      webSaveTimers.delete(libraryId);
      writeWebStore(store);
    }, 300)
  );
}

// loads the per-file state store of a library (desktop: .matan/state.json)
export async function ensureFileStates(libraryId: string): Promise<void> {
  if (!libraryId) return;
  if (matanStateAvailable()) await ensureMatanState(libraryId);
}

// the saved state of one file, or null when the file has none
export function getFileState(libraryId: string, relPath: string): FileViewState | null {
  if (!libraryId || !relPath) return null;
  if (matanStateAvailable()) return getMatanFileState(libraryId, relPath);
  return peekWebStore(libraryId).states[relPath] ?? null;
}

// the saved state of the previously opened file of the library, or null
export function getPreviousFileState(libraryId: string): FileViewState | null {
  if (!libraryId) return null;
  if (matanStateAvailable()) {
    const last = getMatanLastFile(libraryId);
    return last ? getMatanFileState(libraryId, last) : null;
  }
  const store = peekWebStore(libraryId);
  return store.lastFile ? (store.states[store.lastFile] ?? null) : null;
}

// saves the state of one file and remembers it as the last opened one
export function setFileState(libraryId: string, relPath: string, state: FileViewState): void {
  if (!libraryId || !relPath) return;
  if (matanStateAvailable()) {
    setMatanFileState(libraryId, relPath, state);
    return;
  }
  mutateWebStore(libraryId, (store) => {
    store.states[relPath] = state;
  });
}

export function setLastOpenedFile(libraryId: string, relPath: string): void {
  if (!libraryId || !relPath) return;
  if (matanStateAvailable()) {
    setMatanLastFile(libraryId, relPath);
    return;
  }
  mutateWebStore(libraryId, (store) => {
    store.lastFile = relPath;
  });
}