// Multi-library directory types, virtual document path helpers, tree builder,
// and UI preference persistence (active library & collapsed folders).

export interface FileLibrary {
  id: string;
  name: string;
  path: string;
  exists: boolean;
  addedAt: number;
}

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

const LIB_DOC_PREFIX = 'lib:';
const LIB_DOC_SEP = '::';

export function makeLibraryDocPath(libraryId: string, relPath: string): string {
  const norm = String(relPath || '').replace(/\\/g, '/').replace(/^\/+/, '');
  return `${LIB_DOC_PREFIX}${libraryId}${LIB_DOC_SEP}${norm}`;
}

export function isLibraryDocPath(docPath: string): boolean {
  return String(docPath || '').startsWith(LIB_DOC_PREFIX) && String(docPath || '').includes(LIB_DOC_SEP);
}

export function parseLibraryDocPath(docPath: string): { libraryId: string; relPath: string } | null {
  if (!isLibraryDocPath(docPath)) return null;
  const body = docPath.slice(LIB_DOC_PREFIX.length);
  const sepIdx = body.indexOf(LIB_DOC_SEP);
  if (sepIdx <= 0) return null;
  const libraryId = body.slice(0, sepIdx);
  const relPath = body.slice(sepIdx + LIB_DOC_SEP.length);
  if (!libraryId || !relPath) return null;
  return { libraryId, relPath };
}

export function buildVisibleLibraryRows(
  nodes: LibraryTreeNode[],
  filter: string,
  collapsedDirs: Set<string>,
): { rows: LibraryDisplayRow[]; matchCount: number } {
  const query = filter.trim().toLowerCase();
  const dirHasChildren = new Set<string>();
  for (const node of nodes) {
    const slash = node.path.lastIndexOf('/');
    if (slash > 0) {
      dirHasChildren.add(node.path.slice(0, slash));
    }
  }

  if (query) {
    const matchedFiles = nodes.filter(
      (n) =>
        n.kind === 'file' &&
        (n.name.toLowerCase().includes(query) || n.path.toLowerCase().includes(query)),
    );
    const neededDirs = new Set<string>();
    for (const file of matchedFiles) {
      const parts = file.path.split('/');
      for (let i = 1; i < parts.length; i++) {
        neededDirs.add(parts.slice(0, i).join('/'));
      }
    }
    const matchedSet = new Set(matchedFiles.map((f) => f.path));
    const rows: LibraryDisplayRow[] = [];
    for (const node of nodes) {
      if (node.kind === 'dir' && neededDirs.has(node.path)) {
        rows.push({
          ...node,
          depth: node.path.split('/').length - 1,
          collapsed: false,
          hasChildren: true,
        });
      } else if (node.kind === 'file' && matchedSet.has(node.path)) {
        rows.push({
          ...node,
          depth: node.path.split('/').length - 1,
        });
      }
    }
    return { rows, matchCount: matchedFiles.length };
  }

  const rows: LibraryDisplayRow[] = [];
  let fileCount = 0;
  for (const node of nodes) {
    const parts = node.path.split('/');
    let hidden = false;
    for (let i = 1; i < parts.length; i++) {
      const ancestor = parts.slice(0, i).join('/');
      if (collapsedDirs.has(ancestor)) {
        hidden = true;
        break;
      }
    }
    if (hidden) continue;
    if (node.kind === 'file') fileCount++;
    rows.push({
      ...node,
      depth: parts.length - 1,
      collapsed: node.kind === 'dir' ? collapsedDirs.has(node.path) : undefined,
      hasChildren: node.kind === 'dir' ? dirHasChildren.has(node.path) : undefined,
    });
  }
  return { rows, matchCount: fileCount };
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
// when there is one, otherwise every folder collapsed (first level only)
export function initialCollapsedDirs(libraryId: string, nodes: LibraryTreeNode[]): string[] {
  if (!libraryId) return [];
  try {
    if (window.localStorage.getItem(COLLAPSED_DIRS_PREFIX + libraryId) !== null) {
      return loadCollapsedDirs(libraryId);
    }
  } catch {
    // storage unreadable: fall through to the default
  }
  return nodes.filter((n) => n.kind === 'dir').map((n) => n.path);
}

export function saveCollapsedDirs(libraryId: string, dirs: string[]): void {
  if (!libraryId) return;
  try {
    window.localStorage.setItem(COLLAPSED_DIRS_PREFIX + libraryId, JSON.stringify(dirs));
  } catch {
    // ignore storage errors
  }
}
