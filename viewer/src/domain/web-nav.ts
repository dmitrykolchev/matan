import type { NavEntrySource, NavHistoryEntry } from './nav-history';

/**
 * A snapshot of one navigation-history entry, encoded into the browser history
 * (the history state object and the URL hash) by the web build. The Tauri build
 * keeps the stack in memory only and never touches this module.
 */
export interface WebNavSnapshot {
  kind: 'book' | 'external';
  file: string;
  /** the book the file belongs to, so a state can switch books on popstate */
  root?: string;
  anchor?: string;
  line?: number;
  annId?: string;
  source?: NavEntrySource;
  /** the OS opened the file itself: it opens in focus mode */
  zen?: boolean;
}

export function webNavSnapshotFromEntry(entry: NavHistoryEntry, root?: string): WebNavSnapshot {
  const snapshot: WebNavSnapshot = { kind: entry.kind, file: entry.file };
  if (entry.kind === 'book' && root) snapshot.root = root;
  if (entry.anchor) snapshot.anchor = entry.anchor;
  if (typeof entry.line === 'number' && entry.line > 0) snapshot.line = entry.line;
  if (entry.annId) snapshot.annId = entry.annId;
  if (entry.source) snapshot.source = entry.source;
  return snapshot;
}

export function isWebNavSnapshot(value: unknown): value is WebNavSnapshot {
  if (!value || typeof value !== 'object') return false;
  const candidate = value as Partial<WebNavSnapshot>;
  return (
    (candidate.kind === 'book' || candidate.kind === 'external') &&
    typeof candidate.file === 'string' &&
    candidate.file.length > 0
  );
}

/**
 * The stack index carried by a history state object: the fast path of popstate
 * restores the entry the state was pushed for, without matching it against the
 * (possibly refined) stack contents. Null when the state is foreign or the
 * index is unusable — the caller falls back to content matching.
 */
export function webNavStateNavIndex(value: unknown): number | null {
  if (!isWebNavSnapshot(value)) return null;
  const navIndex = (value as { navIndex?: unknown }).navIndex;
  return typeof navIndex === 'number' && Number.isInteger(navIndex) && navIndex >= 0 ? navIndex : null;
}

/**
 * The hash of a place: `#kind=book&file=…&root=…&anchor=…&line=…&ann=…&src=…`.
 * Only the fields of the snapshot are encoded; labels stay out of the URL —
 * they are interface strings and are rebuilt when the place opens.
 */
export function encodeWebNavHash(snapshot: WebNavSnapshot): string {
  const params = new URLSearchParams();
  params.set('kind', snapshot.kind);
  params.set('file', snapshot.file);
  if (snapshot.root) params.set('root', snapshot.root);
  if (snapshot.anchor) params.set('anchor', snapshot.anchor);
  if (snapshot.line) params.set('line', String(snapshot.line));
  if (snapshot.annId) params.set('ann', snapshot.annId);
  if (snapshot.source) params.set('src', snapshot.source);
  if (snapshot.zen) params.set('zen', '1');
  return `#${params.toString()}`;
}

export function decodeWebNavHash(hash: string): WebNavSnapshot | null {
  const raw = hash.startsWith('#') ? hash.slice(1) : hash;
  if (!raw) return null;
  let params: URLSearchParams;
  try {
    params = new URLSearchParams(raw);
  } catch {
    return null;
  }
  const file = params.get('file');
  const kind = params.get('kind');
  if (!file || (kind !== 'book' && kind !== 'external')) return null;
  const snapshot: WebNavSnapshot = { kind, file };
  const root = params.get('root');
  if (root) snapshot.root = root;
  const anchor = params.get('anchor');
  if (anchor) snapshot.anchor = anchor;
  const line = Number(params.get('line'));
  if (Number.isFinite(line) && line > 0) snapshot.line = line;
  const ann = params.get('ann');
  if (ann) snapshot.annId = ann;
  // the source only steers the matching of a restored place; a hand-made hash
  // with an unknown source falls back to the plain anchor comparison
  const src = params.get('src');
  if (src) snapshot.source = src as NavEntrySource;
  if (params.get('zen') === '1') snapshot.zen = true;
  return snapshot;
}