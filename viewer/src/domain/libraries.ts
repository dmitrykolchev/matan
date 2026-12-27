// Multi-library directory types, virtual document path helpers, tree builder,
// and UI preference persistence (active library & collapsed folders).

export interface FileLibrary {
  id: string;
  name: string;
  path: string;
  exists: boolean;
  // the folder carries a .git marker: the project is integrated with git
  isGit?: boolean;
  addedAt: number;
}

export type FileManagerPlatform = 'windows' | 'macos' | 'linux' | 'unknown';

export interface LibraryTreeNode {
  path: string;
  name: string;
  kind: 'dir' | 'file';
  size: number;
  mtimeMs: number;
  ext: string;
}

export interface LibraryTreeResult {
  ok: boolean;
  nodes: LibraryTreeNode[];
  truncated: boolean;
  totalFiles: number;
}

export interface LibrarySearchResult {
  ok: boolean;
  matches: LibraryTreeNode[];
  total: number;
  truncated: boolean;
}

export interface LibraryDisplayRow {
  path: string;
  name: string;
  kind: 'dir' | 'file';
  depth: number;
  size: number;
  mtimeMs: number;
  ext: string;
  collapsed?: boolean;
  hasChildren?: boolean;
}

export interface LibraryEntryMeta {
  ok: boolean;
  name: string;
  path: string;
  absPath?: string;
  kind: 'dir' | 'file';
  isRoot?: boolean;
  isSymlink?: boolean;
  size: number;
  mtimeMs: number;
  birthtimeMs?: number;
  atimeMs?: number;
  readonly?: boolean;
  permissions?: string;
  ext: string;
  mime?: string;
  isBinary?: boolean;
  encoding?: string;
  lines?: number;
  words?: number;
  chars?: number;
  directFiles?: number;
  directDirs?: number;
  totalFiles?: number;
  totalDirs?: number;
  totalSize?: number;
  truncated?: boolean;
}

const LIB_DOC_PREFIX = 'lib:';
const LIB_DOC_SEP = '::';

export function makeLibraryDocPath(libraryId: string, relPath: string): string {
  const norm = String(relPath || '').replace(/\\/g, '/').replace(/^\/+/, '');
  // Library ids are stored as opaque strings and may contain ':' (including a
  // trailing colon). Percent-encoding the id keeps the '::' separator unique.
  return `${LIB_DOC_PREFIX}${encodeURIComponent(String(libraryId || ''))}${LIB_DOC_SEP}${norm}`;
}

export function isLibraryDocPath(docPath: string): boolean {
  return String(docPath || '').startsWith(LIB_DOC_PREFIX) && String(docPath || '').includes(LIB_DOC_SEP);
}

export function parseLibraryDocPath(docPath: string): { libraryId: string; relPath: string } | null {
  if (!isLibraryDocPath(docPath)) return null;
  const body = docPath.slice(LIB_DOC_PREFIX.length);
  let sepIdx = body.indexOf(LIB_DOC_SEP);
  if (sepIdx <= 0) return null;
  const rawId = body.slice(0, sepIdx);
  let relPath = body.slice(sepIdx + LIB_DOC_SEP.length);
  let libraryId = rawId;

  if (rawId.includes('%')) {
    // New unambiguous format: the id was percent-encoded by makeLibraryDocPath.
    try {
      libraryId = decodeURIComponent(rawId);
    } catch {
      return null;
    }
  } else {
    // Legacy paths stored the raw id. A raw id ending in ':' merges with the
    // separator into a longer colon run; the real separator is its last two
    // colons, so the trailing colon belongs to the library id.
    let runEnd = sepIdx;
    while (body[runEnd] === ':') runEnd++;
    const runLen = runEnd - sepIdx;
    if (runLen > LIB_DOC_SEP.length) {
      sepIdx = runEnd - LIB_DOC_SEP.length;
      relPath = body.slice(sepIdx + LIB_DOC_SEP.length);
      libraryId = body.slice(0, sepIdx);
    }
  }

  if (!libraryId || !relPath) return null;
  return { libraryId, relPath };
}

/**
 * Human-readable location label for the topbar: library documents show the
 * library name and their relative path, never the internal virtual lib: token.
 * Legacy ids may end with a colon — they are matched and displayed without it
 * (a trailing colon would collide with the '/' separator). Non-library paths
 * are returned unchanged.
 */
export function libraryDocLocationLabel(
  docPath: string,
  libraries: Array<{ id: string; name: string }>,
): string {
  const lib = parseLibraryDocPath(docPath);
  if (!lib) return docPath;
  const rawId = lib.libraryId.replace(/:+$/, '');
  const name = libraries.find((l) => l.id === lib.libraryId || l.id === rawId)?.name;
  const label = name ?? rawId;
  return lib.relPath ? `${label}/${lib.relPath}` : label;
}

// rows of the lazy tree: only the folders present in `loadedDirs` have their
// children in `nodes` (the client fetches a folder when it is expanded); a
// folder that was not loaded yet keeps its chevron, so it can be opened
export function buildLazyLibraryRows(
  nodes: LibraryTreeNode[],
  loadedDirs: Set<string>,
  collapsedDirs: Set<string>,
): { rows: LibraryDisplayRow[] } {
  const byParent = new Map<string, LibraryTreeNode[]>();
  for (const node of nodes) {
    const slash = node.path.lastIndexOf('/');
    const parent = slash > 0 ? node.path.slice(0, slash) : '';
    const bucket = byParent.get(parent);
    if (bucket) bucket.push(node);
    else byParent.set(parent, [node]);
  }

  const rows: LibraryDisplayRow[] = [];
  const walk = (dir: string, depth: number) => {
    const children = byParent.get(dir);
    if (!children) return;
    for (const node of children) {
      if (node.kind === 'dir') {
        const loaded = loadedDirs.has(node.path);
        // a folder whose children were never fetched shows as collapsed: the
        // "expanded but empty" state would look like a broken folder
        const collapsed = !loaded || collapsedDirs.has(node.path);
        rows.push({
          ...node,
          depth,
          collapsed,
          // an unloaded folder may hold anything: show the chevron until it is
          // loaded and proven empty
          hasChildren: loaded ? (byParent.get(node.path)?.length ?? 0) > 0 : true,
        });
        if (!collapsed && loaded) walk(node.path, depth + 1);
      } else {
        rows.push({ ...node, depth });
      }
    }
  };
  walk('', 0);
  return { rows };
}

// rows of a server-side search: the matching files with their ancestor folders
// (expanded), ordered depth-first by path
export function buildSearchLibraryRows(matches: LibraryTreeNode[]): {
  rows: LibraryDisplayRow[];
  matchCount: number;
} {
  const sorted = [...matches].sort((a, b) => a.path.localeCompare(b.path));
  const rows: LibraryDisplayRow[] = [];
  const seenDirs = new Set<string>();
  for (const node of sorted) {
    const parts = node.path.split('/');
    for (let i = 1; i < parts.length; i++) {
      const dir = parts.slice(0, i).join('/');
      if (seenDirs.has(dir)) continue;
      seenDirs.add(dir);
      rows.push({
        path: dir,
        name: parts[i - 1],
        kind: 'dir',
        depth: i - 1,
        size: 0,
        mtimeMs: 0,
        ext: '',
        collapsed: false,
        hasChildren: true,
      });
    }
    rows.push({ ...node, depth: parts.length - 1 });
  }
  return { rows, matchCount: sorted.length };
}

const ACTIVE_LIB_KEY = 'matanviewer_active_library_v1';
const COLLAPSED_DIRS_PREFIX = 'matanviewer_lib_collapsed_v1_';

export function loadActiveLibraryId(): string {
  try {
    return window.localStorage.getItem(ACTIVE_LIB_KEY) || '';
  } catch {
    return '';
  }
}

export function saveActiveLibraryId(id: string): void {
  try {
    if (id) window.localStorage.setItem(ACTIVE_LIB_KEY, id);
    else window.localStorage.removeItem(ACTIVE_LIB_KEY);
  } catch {
    // ignore storage errors
  }
}

export function loadCollapsedDirs(libraryId: string): string[] {
  if (!libraryId) return [];
  try {
    const raw = window.localStorage.getItem(COLLAPSED_DIRS_PREFIX + libraryId);
    const parsed = raw ? (JSON.parse(raw) as unknown) : [];
    return Array.isArray(parsed) ? parsed.filter((s): s is string => typeof s === 'string') : [];
  } catch {
    return [];
  }
}

// the collapsed set for a freshly opened library: the reader's saved choice
// when there is one, otherwise every top-level folder collapsed. The lazy tree
// only knows the root entries at this point, so the default is built from the
// root folder paths.
export function initialCollapsedDirs(libraryId: string, rootDirPaths: string[]): string[] {
  if (!libraryId) return [];
  try {
    if (window.localStorage.getItem(COLLAPSED_DIRS_PREFIX + libraryId) !== null) {
      return loadCollapsedDirs(libraryId);
    }
  } catch {
    // storage unreadable: fall through to the default
  }
  return [...rootDirPaths];
}

export function saveCollapsedDirs(libraryId: string, dirs: string[]): void {
  if (!libraryId) return;
  try {
    window.localStorage.setItem(COLLAPSED_DIRS_PREFIX + libraryId, JSON.stringify(dirs));
  } catch {
    // ignore storage errors
  }
}

const INFO_PANEL_OPEN_KEY = 'matanviewer_lib_info_open_v1';

export function loadLibraryInfoOpen(): boolean {
  try {
    return window.localStorage.getItem(INFO_PANEL_OPEN_KEY) === '1';
  } catch {
    return false;
  }
}

export function saveLibraryInfoOpen(open: boolean): void {
  try {
    window.localStorage.setItem(INFO_PANEL_OPEN_KEY, open ? '1' : '0');
  } catch {
    // ignore storage errors
  }
}
