// Git & GitHub helpers for local Libraries: types, porcelain v2 status parser,
// status map builders for the tree view, and strict URL/branch/redaction helpers.

import type { FileLibrary } from './libraries';

export type GitFileStatusKind =
  | 'modified'
  | 'added'
  | 'deleted'
  | 'renamed'
  | 'copied'
  | 'untracked'
  | 'conflicted';

export type LibraryGitErrorCode =
  | 'not_git'
  | 'git_missing'
  | 'auth_failed'
  | 'conflict'
  | 'network'
  | 'dirty_pull'
  | 'invalid_url'
  | 'invalid_branch'
  | 'invalid_path'
  | 'no_remote'
  | 'no_changes'
  | 'empty_message'
  | 'target_exists'
  | 'disabled'
  | 'failed';

export interface LibraryGitFile {
  path: string;
  origPath?: string;
  status: GitFileStatusKind;
  staged: boolean;
  unstaged: boolean;
  xy: string;
}

export interface LibraryGitStatus {
  ok: boolean;
  isRepo: boolean;
  rootPath?: string;
  branch?: string;
  upstream?: string;
  remoteName?: string;
  remoteUrl?: string;
  ahead: number;
  behind: number;
  files: LibraryGitFile[];
  hasChanges: boolean;
  dirtyCount: number;
  conflictCount: number;
  detached?: boolean;
  errorCode?: LibraryGitErrorCode;
  message?: string;
}

export interface LibraryGitDiff {
  ok: boolean;
  path: string;
  status?: GitFileStatusKind;
  original: string;
  modified: string;
  binary?: boolean;
  truncated?: boolean;
  errorCode?: LibraryGitErrorCode;
  message?: string;
}

export interface LibraryGitActionResult {
  ok: boolean;
  summary?: string;
  commitHash?: string;
  status?: LibraryGitStatus;
  errorCode?: LibraryGitErrorCode;
  message?: string;
}

export interface LibraryGitCloneResult {
  ok: boolean;
  library?: FileLibrary;
  libraries?: FileLibrary[];
  duplicate?: boolean;
  status?: LibraryGitStatus;
  errorCode?: LibraryGitErrorCode;
  message?: string;
}

export interface LibraryGitConfigStatus {
  hasToken: boolean;
  source: 'env' | 'settings' | 'none';
  canEdit: boolean;
}

export interface GitStatusBadgeMeta {
  letter: 'M' | 'U' | 'A' | 'D' | 'R' | 'C' | '!';
  cssClass: string;
  titleKey: string;
}

export interface NormalizedGitCloneUrl {
  ok: boolean;
  url?: string;
  repoName?: string;
  isGitHub?: boolean;
  errorCode?: LibraryGitErrorCode;
  message?: string;
}

export function emptyGitStatus(isRepo = false): LibraryGitStatus {
  return {
    ok: true,
    isRepo,
    ahead: 0,
    behind: 0,
    files: [],
    hasChanges: false,
    dirtyCount: 0,
    conflictCount: 0,
  };
}

function classifyXY(xy: string): {
  status: GitFileStatusKind;
  staged: boolean;
  unstaged: boolean;
} {
  const x = xy[0] || '.';
  const y = xy[1] || '.';
  const staged = x !== '.' && x !== '?';
  const unstaged = y !== '.';

  if (x === 'U' || y === 'U' || (x === 'A' && y === 'A') || (x === 'D' && y === 'D')) {
    return { status: 'conflicted', staged, unstaged };
  }
  if (x === 'R' || y === 'R') {
    return { status: 'renamed', staged, unstaged };
  }
  if (x === 'C' || y === 'C') {
    return { status: 'copied', staged, unstaged };
  }
  if (x === 'D' || y === 'D') {
    return { status: 'deleted', staged, unstaged };
  }
  if (x === 'A') {
    return { status: 'added', staged, unstaged };
  }
  return { status: 'modified', staged, unstaged };
}

function normalizeGitPath(raw: string): string {
  return String(raw || '').replace(/\\/g, '/').replace(/^\/+/, '');
}

/**
 * Parses `git status --porcelain=v2 --branch -z` (also works on newline-separated output).
 */
export function parseGitStatusPorcelainV2(rawOutput: string): {
  branch: string;
  upstream: string;
  ahead: number;
  behind: number;
  detached: boolean;
  files: LibraryGitFile[];
} {
  let branch = '';
  let upstream = '';
  let ahead = 0;
  let behind = 0;
  let detached = false;
  const files: LibraryGitFile[] = [];

  if (!rawOutput) {
    return { branch, upstream, ahead, behind, detached, files };
  }

  const useNul = rawOutput.includes('\0');
  const tokens = useNul ? rawOutput.split('\0') : rawOutput.split(/\r?\n/);

  for (let i = 0; i < tokens.length; i++) {
    const entry = tokens[i];
    if (!entry) continue;

    if (entry.startsWith('# branch.head ')) {
      const head = entry.slice('# branch.head '.length).trim();
      if (head === '(detached)') {
        detached = true;
        branch = 'HEAD';
      } else {
        branch = head;
      }
      continue;
    }
    if (entry.startsWith('# branch.upstream ')) {
      upstream = entry.slice('# branch.upstream '.length).trim();
      continue;
    }
    if (entry.startsWith('# branch.ab ')) {
      const m = entry.match(/\+(\d+)\s+-(\d+)/);
      if (m) {
        ahead = Number(m[1]) || 0;
        behind = Number(m[2]) || 0;
      }
      continue;
    }
    if (entry.startsWith('# ')) {
      continue;
    }

    // Untracked file: `? <path>`
    if (entry.startsWith('? ')) {
      const filePath = normalizeGitPath(entry.slice(2));
      if (filePath) {
        files.push({
          path: filePath,
          status: 'untracked',
          staged: false,
          unstaged: true,
          xy: '??',
        });
      }
      continue;
    }

    // Ordinary changed entry: `1 <XY> <sub> <mH> <mI> <mW> <hH> <hI> <path>`
    if (entry.startsWith('1 ')) {
      const parts = entry.split(' ');
      if (parts.length >= 9) {
        const xy = parts[1];
        const filePath = normalizeGitPath(parts.slice(8).join(' '));
        const info = classifyXY(xy);
        if (filePath) {
          files.push({ path: filePath, xy, ...info });
        }
      }
      continue;
    }

    // Renamed or copied entry: `2 <XY> <sub> <mH> <mI> <mW> <hH> <hI> <X><score> <path><sep><origPath>`
    if (entry.startsWith('2 ')) {
      const parts = entry.split(' ');
      if (parts.length >= 10) {
        const xy = parts[1];
        const rest = parts.slice(9).join(' ');
        let filePath = rest;
        let origPath: string | undefined;
        if (useNul) {
          filePath = normalizeGitPath(rest);
          const next = tokens[i + 1];
          if (next) {
            origPath = normalizeGitPath(next);
            i += 1;
          }
        } else {
          const tabIdx = rest.indexOf('\t');
          if (tabIdx >= 0) {
            filePath = normalizeGitPath(rest.slice(0, tabIdx));
            origPath = normalizeGitPath(rest.slice(tabIdx + 1));
          } else {
            filePath = normalizeGitPath(rest);
          }
        }
        const info = classifyXY(xy);
        if (filePath) {
          files.push({ path: filePath, origPath, xy, ...info });
        }
      }
      continue;
    }

    // Unmerged entry: `u <XY> <sub> <m1> <m2> <m3> <mW> <h1> <h2> <h3> <path>`
    if (entry.startsWith('u ')) {
      const parts = entry.split(' ');
      if (parts.length >= 11) {
        const xy = parts[1];
        const filePath = normalizeGitPath(parts.slice(10).join(' '));
        if (filePath) {
          files.push({
            path: filePath,
            status: 'conflicted',
            staged: true,
            unstaged: true,
            xy,
          });
        }
      }
    }
  }

  return { branch, upstream, ahead, behind, detached, files };
}

/**
 * Builds lookup maps for fast O(1) badge rendering in `viewer-library-tree`.
 */
export function buildGitStatusMaps(files: LibraryGitFile[]): {
  fileStatuses: Map<string, GitFileStatusKind>;
  dirChanges: Set<string>;
} {
  const fileStatuses = new Map<string, GitFileStatusKind>();
  const dirChanges = new Set<string>();

  for (const file of files) {
    const clean = normalizeGitPath(file.path).replace(/\/+$/, '');
    if (!clean) continue;
    fileStatuses.set(clean, file.status);
    const parts = clean.split('/');
    for (let i = 1; i < parts.length; i++) {
      dirChanges.add(parts.slice(0, i).join('/'));
    }
  }

  return { fileStatuses, dirChanges };
}

export function gitStatusBadgeMeta(status: GitFileStatusKind): GitStatusBadgeMeta {
  switch (status) {
    case 'untracked':
      return { letter: 'U', cssClass: 'is-untracked', titleKey: 'libraryGit.statusUntracked' };
    case 'added':
      return { letter: 'A', cssClass: 'is-added', titleKey: 'libraryGit.statusAdded' };
    case 'deleted':
      return { letter: 'D', cssClass: 'is-deleted', titleKey: 'libraryGit.statusDeleted' };
    case 'renamed':
      return { letter: 'R', cssClass: 'is-renamed', titleKey: 'libraryGit.statusRenamed' };
    case 'copied':
      return { letter: 'C', cssClass: 'is-copied', titleKey: 'libraryGit.statusCopied' };
    case 'conflicted':
      return { letter: '!', cssClass: 'is-conflicted', titleKey: 'libraryGit.statusConflicted' };
    case 'modified':
    default:
      return { letter: 'M', cssClass: 'is-modified', titleKey: 'libraryGit.statusModified' };
  }
}

export function groupGitFiles(files: LibraryGitFile[]): Array<{
  key: 'conflicted' | 'modified' | 'added' | 'deleted' | 'renamed' | 'untracked';
  files: LibraryGitFile[];
}> {
  const buckets = {
    conflicted: [] as LibraryGitFile[],
    modified: [] as LibraryGitFile[],
    added: [] as LibraryGitFile[],
    deleted: [] as LibraryGitFile[],
    renamed: [] as LibraryGitFile[],
    untracked: [] as LibraryGitFile[],
  };
  for (const file of files) {
    if (file.status === 'conflicted') buckets.conflicted.push(file);
    else if (file.status === 'deleted') buckets.deleted.push(file);
    else if (file.status === 'added') buckets.added.push(file);
    else if (file.status === 'renamed' || file.status === 'copied') buckets.renamed.push(file);
    else if (file.status === 'untracked') buckets.untracked.push(file);
    else buckets.modified.push(file);
  }
  return (
    [
      { key: 'conflicted', files: buckets.conflicted },
      { key: 'modified', files: buckets.modified },
      { key: 'added', files: buckets.added },
      { key: 'renamed', files: buckets.renamed },
      { key: 'deleted', files: buckets.deleted },
      { key: 'untracked', files: buckets.untracked },
    ] as const
  ).filter((g) => g.files.length > 0);
}

/**
 * Strips embedded credentials (user:pass@) from HTTP(S)/SSH URLs before showing in UI.
 */
export function sanitizeRemoteUrl(raw: string): string {
  const trimmed = String(raw || '').trim();
  if (!trimmed) return '';
  try {
    const parsed = new URL(trimmed);
    if (parsed.username || parsed.password) {
      parsed.username = '';
      parsed.password = '';
    }
    return parsed.toString().replace(/\/$/, '');
  } catch {
    // Handle SCP-style git@github.com:owner/repo.git
    return trimmed.replace(/\/\/[^/@\s]+@/, '//');
  }
}

/**
 * Validates and normalizes a clone URL or bare `owner/repo` shorthand.
 * Strictly blocks flags (`-...`), `file://`, `ext::`, whitespace, and control chars.
 */
export function normalizeGitCloneUrl(input: string): NormalizedGitCloneUrl {
  const raw = String(input || '').trim();
  if (!raw) {
    return { ok: false, errorCode: 'invalid_url', message: 'Repository URL is empty' };
  }
  if (raw.startsWith('-') || /[\s\0-\x1f\x7f]/.test(raw)) {
    return { ok: false, errorCode: 'invalid_url', message: 'Invalid characters in repository URL' };
  }

  const lower = raw.toLowerCase();
  if (
    lower.startsWith('file:') ||
    lower.startsWith('ext:') ||
    lower.startsWith('git::') ||
    lower.startsWith('http:') ||
    lower.startsWith('ftp:') ||
    lower.startsWith('javascript:') ||
    lower.startsWith('data:')
  ) {
    return { ok: false, errorCode: 'invalid_url', message: 'Unsupported repository protocol' };
  }

  // Bare GitHub shorthand: owner/repo
  const bare = raw.match(/^([A-Za-z0-9][A-Za-z0-9_.-]*)\/([A-Za-z0-9][A-Za-z0-9_.-]*?)(?:\.git)?$/);
  if (bare && !bare[1].includes('..') && !bare[2].includes('..')) {
    const owner = bare[1];
    const repo = bare[2];
    return {
      ok: true,
      url: `https://github.com/${owner}/${repo}.git`,
      repoName: repo,
      isGitHub: true,
    };
  }

  // SCP-style SSH: git@github.com:owner/repo(.git)
  const scp = raw.match(/^git@([A-Za-z0-9.-]+):([A-Za-z0-9_.-]+)\/([A-Za-z0-9_.-]+?)(?:\.git)?$/);
  if (scp && !scp[2].includes('..') && !scp[3].includes('..')) {
    const host = scp[1].toLowerCase();
    return {
      ok: true,
      url: `git@${host}:${scp[2]}/${scp[3]}.git`,
      repoName: scp[3],
      isGitHub: host === 'github.com' || host.endsWith('.github.com'),
    };
  }

  // Standard https:// or ssh:// URL
  let parsed: URL;
  try {
    parsed = new URL(raw);
  } catch {
    return { ok: false, errorCode: 'invalid_url', message: 'Malformed repository URL' };
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'ssh:') {
    return { ok: false, errorCode: 'invalid_url', message: 'Only https:// and ssh:// URLs are allowed' };
  }
  if (parsed.username && parsed.password) {
    return { ok: false, errorCode: 'invalid_url', message: 'Do not embed passwords or tokens in the URL' };
  }
  const host = parsed.hostname.toLowerCase();
  if (!host) {
    return { ok: false, errorCode: 'invalid_url', message: 'Repository URL is missing a host' };
  }
  const segments = parsed.pathname.split('/').filter(Boolean);
  if (segments.length < 2) {
    return { ok: false, errorCode: 'invalid_url', message: 'Repository URL must include owner and repository name' };
  }
  if (segments.some((s) => s === '.' || s === '..')) {
    return { ok: false, errorCode: 'invalid_url', message: 'Invalid repository path' };
  }
  const repoName = segments[segments.length - 1].replace(/\.git$/i, '');
  if (!repoName) {
    return { ok: false, errorCode: 'invalid_url', message: 'Repository URL is missing a repository name' };
  }

  const normalized = parsed.toString().replace(/\/$/, '');
  return {
    ok: true,
    url: normalized,
    repoName,
    isGitHub: host === 'github.com' || host.endsWith('.github.com'),
  };
}

/**
 * Validates a Git branch name (rejects leading '-', '..', control chars, whitespace, etc.).
 */
export function isValidBranchName(branch: string): boolean {
  const b = String(branch || '').trim();
  if (!b) return true; // optional empty branch means default
  if (b.length > 200) return false;
  if (b.startsWith('-') || b.startsWith('/') || b.endsWith('/') || b.endsWith('.') || b.endsWith('.lock')) {
    return false;
  }
  if (b.includes('..') || b.includes('//') || b.includes('@{')) return false;
  if (/[\s~^:?*\[\\\0-\x1f\x7f]/.test(b)) return false;
  return true;
}

export function detectDiffLanguage(filePath: string): string {
  const ext = String(filePath || '').split('.').pop()?.toLowerCase() || '';
  switch (ext) {
    case 'md':
    case 'markdown':
    case 'mdx':
      return 'markdown';
    case 'yaml':
    case 'yml':
      return 'yaml';
    case 'json':
    case 'jsonc':
      return 'json';
    case 'ts':
    case 'mts':
    case 'cts':
    case 'tsx':
      return 'typescript';
    case 'js':
    case 'mjs':
    case 'cjs':
    case 'jsx':
      return 'javascript';
    case 'css':
    case 'scss':
    case 'less':
      return 'css';
    case 'html':
    case 'htm':
    case 'xml':
    case 'svg':
      return 'html';
    case 'py':
      return 'python';
    case 'rs':
      return 'rust';
    case 'sh':
    case 'bash':
    case 'zsh':
      return 'shell';
    case 'toml':
    case 'ini':
      return 'ini';
    default:
      return 'plaintext';
  }
}
