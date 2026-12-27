import { spawn } from 'node:child_process';
import fs from 'fs';
import path from 'path';

const MAX_DIFF_BYTES = 2 * 1024 * 1024;
const MAX_STATUS_BYTES = 1024 * 1024;
const LOCAL_TIMEOUT_MS = 15_000;
const REMOTE_TIMEOUT_MS = 60_000;

function readEnvGitHubToken() {
  const token = String(process.env.MATAN_GITHUB_TOKEN || process.env.GITHUB_TOKEN || '').trim();
  return token;
}

export function sanitizeRemoteUrl(raw) {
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
    return trimmed.replace(/\/\/[^/@\s]+@/, '//');
  }
}

export function redactSecrets(text, token) {
  let out = String(text || '');
  if (token) {
    out = out.split(token).join('***');
    const b64 = Buffer.from(`x-access-token:${token}`, 'utf8').toString('base64');
    out = out.split(b64).join('***');
  }
  out = out.replace(/(\bhttps?:\/\/)[^/@\s]+@/gi, '$1***@');
  out = out.replace(/(AUTHORIZATION:\s*basic\s+)[A-Za-z0-9+/=]+/gi, '$1***');
  return out;
}

export function normalizeCloneUrl(input) {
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

  const bare = raw.match(/^([A-Za-z0-9][A-Za-z0-9_.-]*)\/([A-Za-z0-9][A-Za-z0-9_.-]*?)(?:\.git)?$/);
  if (bare && !bare[1].includes('..') && !bare[2].includes('..')) {
    return {
      ok: true,
      url: `https://github.com/${bare[1]}/${bare[2]}.git`,
      repoName: bare[2],
      isGitHub: true,
    };
  }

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

  let parsed;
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
  if (segments.length < 2 || segments.some((s) => s === '.' || s === '..')) {
    return { ok: false, errorCode: 'invalid_url', message: 'Repository URL must include owner and repository name' };
  }
  const repoName = segments[segments.length - 1].replace(/\.git$/i, '');
  if (!repoName) {
    return { ok: false, errorCode: 'invalid_url', message: 'Repository URL is missing a repository name' };
  }
  return {
    ok: true,
    url: parsed.toString().replace(/\/$/, ''),
    repoName,
    isGitHub: host === 'github.com' || host.endsWith('.github.com'),
  };
}

export function isValidBranchName(branch) {
  const b = String(branch || '').trim();
  if (!b) return true;
  if (b.length > 200) return false;
  if (b.startsWith('-') || b.startsWith('/') || b.endsWith('/') || b.endsWith('.') || b.endsWith('.lock')) {
    return false;
  }
  if (b.includes('..') || b.includes('//') || b.includes('@{')) return false;
  if (/[\s~^:?*\[\\\0-\x1f\x7f]/.test(b)) return false;
  return true;
}

function isGitHubHttpsUrl(url) {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return (
      parsed.protocol === 'https:' &&
      (parsed.hostname.toLowerCase() === 'github.com' || parsed.hostname.toLowerCase().endsWith('.github.com'))
    );
  } catch {
    return false;
  }
}

function buildGitEnv(options = {}) {
  const env = {
    ...process.env,
    GIT_TERMINAL_PROMPT: '0',
    LC_ALL: 'C',
  };
  const token = options.token || '';
  if (options.useToken && token) {
    const b64 = Buffer.from(`x-access-token:${token}`, 'utf8').toString('base64');
    env.GIT_CONFIG_COUNT = '1';
    env.GIT_CONFIG_KEY_0 = 'http.https://github.com/.extraheader';
    env.GIT_CONFIG_VALUE_0 = `AUTHORIZATION: basic ${b64}`;
  }
  return env;
}

function runGit(args, options = {}) {
  const {
    cwd,
    input,
    timeoutMs = LOCAL_TIMEOUT_MS,
    maxBytes = MAX_STATUS_BYTES,
    useToken = false,
    token = '',
  } = options;
  return new Promise((resolve) => {
    let stdoutChunks = [];
    let stderrChunks = [];
    let stdoutLen = 0;
    let stderrLen = 0;
    let truncated = false;
    let settled = false;

    const finish = (result) => {
      if (settled) return;
      settled = true;
      resolve(result);
    };

    let child;
    try {
      child = spawn('git', args, {
        cwd: cwd || undefined,
        env: buildGitEnv({ useToken, token }),
        shell: false,
        windowsHide: true,
        stdio: ['pipe', 'pipe', 'pipe'],
      });
    } catch (err) {
      finish({
        code: -1,
        stdout: '',
        stderr: redactSecrets(String(err?.message || err), token),
        spawnError: err,
        truncated: false,
      });
      return;
    }

    const timer = setTimeout(() => {
      try {
        child.kill('SIGTERM');
      } catch {
        // ignore
      }
      finish({
        code: -2,
        stdout: Buffer.concat(stdoutChunks).toString('utf8'),
        stderr: 'Git command timed out',
        timedOut: true,
        truncated,
      });
    }, timeoutMs);

    child.stdout.on('data', (chunk) => {
      if (stdoutLen < maxBytes) {
        const remaining = maxBytes - stdoutLen;
        if (chunk.length <= remaining) {
          stdoutChunks.push(chunk);
          stdoutLen += chunk.length;
        } else {
          stdoutChunks.push(chunk.subarray(0, remaining));
          stdoutLen += remaining;
          truncated = true;
        }
      } else {
        truncated = true;
      }
    });

    child.stderr.on('data', (chunk) => {
      if (stderrLen < 128 * 1024) {
        const remaining = 128 * 1024 - stderrLen;
        stderrChunks.push(chunk.length <= remaining ? chunk : chunk.subarray(0, remaining));
        stderrLen += Math.min(chunk.length, remaining);
      }
    });

    child.on('error', (err) => {
      clearTimeout(timer);
      finish({
        code: -1,
        stdout: '',
        stderr: redactSecrets(String(err?.message || err), token),
        spawnError: err,
        truncated: false,
      });
    });

    child.on('close', (code) => {
      clearTimeout(timer);
      finish({
        code: typeof code === 'number' ? code : -1,
        stdout: Buffer.concat(stdoutChunks).toString('utf8'),
        stderr: redactSecrets(Buffer.concat(stderrChunks).toString('utf8').trim(), token),
        truncated,
      });
    });

    if (input !== undefined && input !== null) {
      try {
        child.stdin.write(String(input), 'utf8');
      } catch {
        // ignore broken pipe
      }
    }
    try {
      child.stdin.end();
    } catch {
      // ignore
    }
  });
}

function classifyGitError(result) {
  if (result.spawnError && result.spawnError.code === 'ENOENT') return 'git_missing';
  const text = `${result.stderr || ''}\n${result.stdout || ''}`.toLowerCase();
  if (result.timedOut) return 'network';
  if (text.includes('not a git repository')) return 'not_git';
  if (
    text.includes('authentication failed') ||
    text.includes('could not read username') ||
    text.includes('permission denied (publickey)') ||
    text.includes('invalid username or password') ||
    text.includes('repository not found') ||
    text.includes('http 401') ||
    text.includes('http 403') ||
    text.includes('terminal prompts disabled')
  ) {
    return 'auth_failed';
  }
  if (
    text.includes('conflict') ||
    text.includes('automatic merge failed') ||
    text.includes('non-fast-forward') ||
    text.includes('fetch first')
  ) {
    return 'conflict';
  }
  if (
    text.includes('would be overwritten by merge') ||
    text.includes('cannot pull with rebase') ||
    text.includes('please commit your changes or stash them')
  ) {
    return 'dirty_pull';
  }
  if (
    text.includes('could not resolve host') ||
    text.includes('unable to access') ||
    text.includes('failed to connect') ||
    text.includes('connection timed out') ||
    text.includes('network is unreachable')
  ) {
    return 'network';
  }
  if (
    text.includes('no configured push destination') ||
    text.includes('no remote configured') ||
    text.includes('does not appear to be a git repository')
  ) {
    return 'no_remote';
  }
  if (text.includes('nothing to commit')) return 'no_changes';
  return 'failed';
}

function classifyXY(xy) {
  const x = xy[0] || '.';
  const y = xy[1] || '.';
  const staged = x !== '.' && x !== '?';
  const unstaged = y !== '.';
  if (x === 'U' || y === 'U' || (x === 'A' && y === 'A') || (x === 'D' && y === 'D')) {
    return { status: 'conflicted', staged, unstaged };
  }
  if (x === 'R' || y === 'R') return { status: 'renamed', staged, unstaged };
  if (x === 'C' || y === 'C') return { status: 'copied', staged, unstaged };
  if (x === 'D' || y === 'D') return { status: 'deleted', staged, unstaged };
  if (x === 'A') return { status: 'added', staged, unstaged };
  return { status: 'modified', staged, unstaged };
}

function parseStatusPorcelainV2(rawOutput) {
  let branch = '';
  let upstream = '';
  let ahead = 0;
  let behind = 0;
  let detached = false;
  const files = [];

  if (!rawOutput) return { branch, upstream, ahead, behind, detached, files };
  const tokens = rawOutput.split('\0');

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
    if (entry.startsWith('# ')) continue;
    if (entry.startsWith('? ')) {
      const filePath = entry.slice(2).replace(/\\/g, '/').replace(/^\/+/, '');
      if (filePath) {
        files.push({ path: filePath, status: 'untracked', staged: false, unstaged: true, xy: '??' });
      }
      continue;
    }
    if (entry.startsWith('1 ')) {
      const parts = entry.split(' ');
      if (parts.length >= 9) {
        const xy = parts[1];
        const filePath = parts.slice(8).join(' ').replace(/\\/g, '/').replace(/^\/+/, '');
        if (filePath) files.push({ path: filePath, xy, ...classifyXY(xy) });
      }
      continue;
    }
    if (entry.startsWith('2 ')) {
      const parts = entry.split(' ');
      if (parts.length >= 10) {
        const xy = parts[1];
        const filePath = parts.slice(9).join(' ').replace(/\\/g, '/').replace(/^\/+/, '');
        const next = tokens[i + 1];
        let origPath;
        if (next) {
          origPath = next.replace(/\\/g, '/').replace(/^\/+/, '');
          i += 1;
        }
        if (filePath) files.push({ path: filePath, origPath, xy, ...classifyXY(xy) });
      }
      continue;
    }
    if (entry.startsWith('u ')) {
      const parts = entry.split(' ');
      if (parts.length >= 11) {
        const xy = parts[1];
        const filePath = parts.slice(10).join(' ').replace(/\\/g, '/').replace(/^\/+/, '');
        if (filePath) {
          files.push({ path: filePath, status: 'conflicted', staged: true, unstaged: true, xy });
        }
      }
    }
  }
  return { branch, upstream, ahead, behind, detached, files };
}

function isPathInsideRoot(realRoot, relPath) {
  if (!relPath || typeof relPath !== 'string') return null;
  if (relPath.includes('\0') || path.isAbsolute(relPath)) return null;
  const cleaned = relPath.replace(/\\/g, '/').replace(/^\/+/, '');
  if (!cleaned || cleaned.startsWith('../') || cleaned === '..') return null;
  const candidate = path.resolve(realRoot, cleaned);
  if (candidate !== realRoot && !candidate.startsWith(realRoot + path.sep)) return null;
  if (fs.existsSync(candidate)) {
    try {
      const realTarget = fs.realpathSync(candidate);
      if (realTarget !== realRoot && !realTarget.startsWith(realRoot + path.sep)) return null;
      return { rel: cleaned, abs: realTarget };
    } catch {
      return null;
    }
  }
  // Deleted files won't exist on disk — verify nearest existing parent stays inside root
  let parent = path.dirname(candidate);
  while (parent !== realRoot && !fs.existsSync(parent)) {
    const next = path.dirname(parent);
    if (next === parent) return null;
    parent = next;
  }
  try {
    const realParent = fs.realpathSync(parent);
    if (realParent !== realRoot && !realParent.startsWith(realRoot + path.sep)) return null;
  } catch {
    return null;
  }
  return { rel: cleaned, abs: candidate };
}

async function resolveRepoRoot(dirPath) {
  let realDir;
  try {
    realDir = fs.realpathSync(dirPath);
    if (!fs.statSync(realDir).isDirectory()) {
      return { ok: false, isRepo: false, errorCode: 'invalid_path', message: 'Library directory not found' };
    }
  } catch {
    return { ok: false, isRepo: false, errorCode: 'invalid_path', message: 'Library directory not found' };
  }

  const probe = await runGit(['rev-parse', '--show-toplevel'], { cwd: realDir });
  if (probe.spawnError && probe.spawnError.code === 'ENOENT') {
    return { ok: false, isRepo: false, errorCode: 'git_missing', message: 'Git is not installed on this system' };
  }
  if (probe.code !== 0) {
    return { ok: true, isRepo: false };
  }
  const top = probe.stdout.trim();
  if (!top) return { ok: true, isRepo: false };
  let realRoot = top;
  try {
    realRoot = fs.realpathSync(top);
  } catch {
    // keep git output
  }
  return { ok: true, isRepo: true, realRoot, realDir };
}

async function getRemoteInfo(realRoot) {
  const originRes = await runGit(['remote', 'get-url', 'origin'], { cwd: realRoot });
  if (originRes.code === 0 && originRes.stdout.trim()) {
    const rawUrl = originRes.stdout.trim();
    return { remoteName: 'origin', rawUrl, remoteUrl: sanitizeRemoteUrl(rawUrl) };
  }
  const listRes = await runGit(['remote'], { cwd: realRoot });
  const first = listRes.stdout
    .split(/\r?\n/)
    .map((s) => s.trim())
    .find(Boolean);
  if (!first) return { remoteName: '', rawUrl: '', remoteUrl: '' };
  const urlRes = await runGit(['remote', 'get-url', '--', first], { cwd: realRoot });
  const rawUrl = urlRes.code === 0 ? urlRes.stdout.trim() : '';
  return { remoteName: first, rawUrl, remoteUrl: sanitizeRemoteUrl(rawUrl) };
}

export async function getLibraryGitStatusForDir(dirPath, opts = {}) {
  const repo = await resolveRepoRoot(dirPath);
  if (!repo.ok) {
    return {
      ok: false,
      isRepo: false,
      ahead: 0,
      behind: 0,
      files: [],
      hasChanges: false,
      dirtyCount: 0,
      conflictCount: 0,
      errorCode: repo.errorCode,
      message: repo.message,
    };
  }
  if (!repo.isRepo) {
    return {
      ok: true,
      isRepo: false,
      ahead: 0,
      behind: 0,
      files: [],
      hasChanges: false,
      dirtyCount: 0,
      conflictCount: 0,
    };
  }

  const remote = await getRemoteInfo(repo.realRoot);
  const token = readEnvGitHubToken();

  if (opts.fetchRemote && remote.remoteName) {
    const useToken = Boolean(token && isGitHubHttpsUrl(remote.rawUrl));
    await runGit(['fetch', '--quiet', '--', remote.remoteName], {
      cwd: repo.realRoot,
      timeoutMs: REMOTE_TIMEOUT_MS,
      useToken,
      token,
    });
  }

  const statusRes = await runGit(
    ['status', '--porcelain=v2', '--branch', '-z', '--untracked-files=all'],
    { cwd: repo.realRoot, maxBytes: MAX_STATUS_BYTES },
  );
  if (statusRes.code !== 0) {
    return {
      ok: false,
      isRepo: true,
      rootPath: repo.realRoot,
      ahead: 0,
      behind: 0,
      files: [],
      hasChanges: false,
      dirtyCount: 0,
      conflictCount: 0,
      errorCode: classifyGitError(statusRes),
      message: statusRes.stderr || 'git status failed',
    };
  }

  const parsed = parseStatusPorcelainV2(statusRes.stdout);
  // Filter to files relative to library root when library is a subdirectory of a repo
  const relPrefix = path.relative(repo.realRoot, repo.realDir).replace(/\\/g, '/');
  const files = parsed.files
    .map((file) => {
      if (!relPrefix || relPrefix === '.') return file;
      const prefix = `${relPrefix}/`;
      if (!file.path.startsWith(prefix)) return null;
      return {
        ...file,
        path: file.path.slice(prefix.length),
        origPath: file.origPath?.startsWith(prefix) ? file.origPath.slice(prefix.length) : file.origPath,
      };
    })
    .filter(Boolean);

  const conflictCount = files.filter((f) => f.status === 'conflicted').length;

  return {
    ok: true,
    isRepo: true,
    rootPath: repo.realRoot,
    branch: parsed.branch || 'HEAD',
    upstream: parsed.upstream || undefined,
    remoteName: remote.remoteName || undefined,
    remoteUrl: remote.remoteUrl || undefined,
    ahead: parsed.ahead,
    behind: parsed.behind,
    files,
    hasChanges: files.length > 0,
    dirtyCount: files.length,
    conflictCount,
    detached: parsed.detached || undefined,
  };
}

export async function getLibraryGitDiffForDir(dirPath, relPath, isBufferLikelyBinary) {
  const repo = await resolveRepoRoot(dirPath);
  if (!repo.ok || !repo.isRepo) {
    return {
      ok: false,
      path: String(relPath || ''),
      original: '',
      modified: '',
      errorCode: repo.errorCode || 'not_git',
      message: repo.message || 'Not a Git repository',
    };
  }

  const safe = isPathInsideRoot(repo.realDir, relPath);
  if (!safe) {
    return {
      ok: false,
      path: String(relPath || ''),
      original: '',
      modified: '',
      errorCode: 'invalid_path',
      message: 'Path is outside the library directory',
    };
  }

  const repoRel = path.relative(repo.realRoot, safe.abs).replace(/\\/g, '/');
  if (!repoRel || repoRel.startsWith('..')) {
    return {
      ok: false,
      path: safe.rel,
      original: '',
      modified: '',
      errorCode: 'invalid_path',
      message: 'Path is outside the repository root',
    };
  }

  // Read HEAD version (empty if untracked or newly added)
  const headRes = await runGit(['show', `HEAD:${repoRel}`], {
    cwd: repo.realRoot,
    maxBytes: MAX_DIFF_BYTES,
  });
  const hasHead = headRes.code === 0;
  const original = hasHead ? headRes.stdout : '';

  // Read working tree version
  let modified = '';
  let exists = false;
  let binary = false;
  let truncated = Boolean(headRes.truncated);

  try {
    if (fs.existsSync(safe.abs) && fs.statSync(safe.abs).isFile()) {
      exists = true;
      const fd = fs.openSync(safe.abs, 'r');
      const st = fs.fstatSync(fd);
      const readLen = Math.min(st.size, MAX_DIFF_BYTES);
      const buf = Buffer.alloc(readLen);
      fs.readSync(fd, buf, 0, readLen, 0);
      fs.closeSync(fd);
      if (st.size > MAX_DIFF_BYTES) truncated = true;
      if (isBufferLikelyBinary ? isBufferLikelyBinary(buf) : buf.includes(0)) {
        binary = true;
      } else {
        modified = buf.toString('utf8');
      }
    }
  } catch {
    exists = false;
  }

  if (!binary && original && original.includes('\0')) {
    binary = true;
  }

  const status = !hasHead && exists ? 'untracked' : hasHead && !exists ? 'deleted' : 'modified';

  return {
    ok: true,
    path: safe.rel,
    status,
    original: binary ? '' : original,
    modified: binary ? '' : modified,
    binary,
    truncated,
  };
}

export async function commitLibraryGitForDir(dirPath, message, paths) {
  const cleanMsg = String(message || '').trim();
  if (!cleanMsg) {
    return { ok: false, errorCode: 'empty_message', message: 'Commit message is required' };
  }
  const repo = await resolveRepoRoot(dirPath);
  if (!repo.ok || !repo.isRepo) {
    return {
      ok: false,
      errorCode: repo.errorCode || 'not_git',
      message: repo.message || 'Not a Git repository',
    };
  }

  const rawPaths = Array.isArray(paths) ? paths : [];
  if (rawPaths.length === 0) {
    return { ok: false, errorCode: 'no_changes', message: 'No files selected to commit' };
  }

  const repoPaths = [];
  for (const raw of rawPaths) {
    const safe = isPathInsideRoot(repo.realDir, raw);
    if (!safe) {
      return { ok: false, errorCode: 'invalid_path', message: `Invalid path: ${raw}` };
    }
    const repoRel = path.relative(repo.realRoot, safe.abs).replace(/\\/g, '/');
    if (!repoRel || repoRel.startsWith('..')) {
      return { ok: false, errorCode: 'invalid_path', message: `Path outside repository: ${raw}` };
    }
    repoPaths.push(repoRel);
  }

  // Stage selected paths safely (handles additions, modifications, and deletions)
  const addRes = await runGit(['add', '-A', '--', ...repoPaths], { cwd: repo.realRoot });
  if (addRes.code !== 0) {
    return {
      ok: false,
      errorCode: classifyGitError(addRes),
      message: addRes.stderr || 'git add failed',
    };
  }

  // Pass commit message via stdin so no shell or arg injection is possible
  const commitRes = await runGit(['commit', '-F', '-', '--', ...repoPaths], {
    cwd: repo.realRoot,
    input: `${cleanMsg}\n`,
  });
  if (commitRes.code !== 0) {
    return {
      ok: false,
      errorCode: classifyGitError(commitRes),
      message: commitRes.stderr || commitRes.stdout.trim() || 'git commit failed',
      status: await getLibraryGitStatusForDir(dirPath),
    };
  }

  const hashRes = await runGit(['rev-parse', '--short', 'HEAD'], { cwd: repo.realRoot });
  const commitHash = hashRes.code === 0 ? hashRes.stdout.trim() : undefined;

  return {
    ok: true,
    commitHash,
    summary: commitRes.stdout.trim().split(/\r?\n/)[0] || '',
    status: await getLibraryGitStatusForDir(dirPath),
  };
}

export async function initLibraryGitForDir(dirPath) {
  const existing = await resolveRepoRoot(dirPath);
  if (existing.ok && existing.isRepo) {
    return {
      ok: true,
      summary: 'Repository already initialized',
      status: await getLibraryGitStatusForDir(dirPath),
    };
  }
  const res = await runGit(['init'], { cwd: dirPath });
  if (res.code !== 0) {
    return {
      ok: false,
      errorCode: classifyGitError(res),
      message: res.stderr || res.stdout.trim() || 'git init failed',
    };
  }
  return {
    ok: true,
    summary: res.stdout.trim().split(/\r?\n/).pop() || 'Initialized empty repository',
    status: await getLibraryGitStatusForDir(dirPath),
  };
}

export async function pullLibraryGitForDir(dirPath) {
  const repo = await resolveRepoRoot(dirPath);
  if (!repo.ok || !repo.isRepo) {
    return { ok: false, errorCode: repo.errorCode || 'not_git', message: repo.message || 'Not a Git repository' };
  }
  const remote = await getRemoteInfo(repo.realRoot);
  if (!remote.remoteName) {
    return { ok: false, errorCode: 'no_remote', message: 'No Git remote configured' };
  }
  const token = readEnvGitHubToken();
  const useToken = Boolean(token && isGitHubHttpsUrl(remote.rawUrl));
  const res = await runGit(['pull', '--ff-only'], {
    cwd: repo.realRoot,
    timeoutMs: REMOTE_TIMEOUT_MS,
    useToken,
    token,
  });
  const status = await getLibraryGitStatusForDir(dirPath);
  if (res.code !== 0) {
    return {
      ok: false,
      errorCode: classifyGitError(res),
      message: res.stderr || res.stdout.trim() || 'git pull failed',
      status,
    };
  }
  return {
    ok: true,
    summary: res.stdout.trim().split(/\r?\n/).pop() || 'Up to date',
    status,
  };
}

export async function pushLibraryGitForDir(dirPath) {
  const repo = await resolveRepoRoot(dirPath);
  if (!repo.ok || !repo.isRepo) {
    return { ok: false, errorCode: repo.errorCode || 'not_git', message: repo.message || 'Not a Git repository' };
  }
  const remote = await getRemoteInfo(repo.realRoot);
  if (!remote.remoteName) {
    return { ok: false, errorCode: 'no_remote', message: 'No Git remote configured' };
  }
  const statusBefore = await getLibraryGitStatusForDir(dirPath);
  const token = readEnvGitHubToken();
  const useToken = Boolean(token && isGitHubHttpsUrl(remote.rawUrl));
  const args = statusBefore.upstream
    ? ['push']
    : statusBefore.branch && statusBefore.branch !== 'HEAD' && isValidBranchName(statusBefore.branch)
      ? ['push', '--set-upstream', '--', remote.remoteName, statusBefore.branch]
      : ['push'];
  const res = await runGit(args, {
    cwd: repo.realRoot,
    timeoutMs: REMOTE_TIMEOUT_MS,
    useToken,
    token,
  });
  const status = await getLibraryGitStatusForDir(dirPath);
  if (res.code !== 0) {
    return {
      ok: false,
      errorCode: classifyGitError(res),
      message: res.stderr || res.stdout.trim() || 'git push failed',
      status,
    };
  }
  return {
    ok: true,
    summary: res.stderr.trim().split(/\r?\n/).pop() || res.stdout.trim() || 'Pushed',
    status,
  };
}

export async function cloneLibraryGitRepo(params) {
  const normalized = normalizeCloneUrl(params?.url);
  if (!normalized.ok) {
    return { ok: false, errorCode: normalized.errorCode, message: normalized.message };
  }
  const branch = String(params?.branch || '').trim();
  if (branch && !isValidBranchName(branch)) {
    return { ok: false, errorCode: 'invalid_branch', message: 'Invalid branch name' };
  }
  const rawTarget = String(params?.targetDir || '').trim();
  if (!rawTarget || rawTarget.includes('\0')) {
    return { ok: false, errorCode: 'invalid_path', message: 'Target directory is required' };
  }
  const targetAbs = path.resolve(rawTarget);
  if (fs.existsSync(targetAbs)) {
    try {
      const contents = fs.readdirSync(targetAbs);
      if (contents.length > 0) {
        return {
          ok: false,
          errorCode: 'target_exists',
          message: 'Target directory already exists and is not empty',
        };
      }
    } catch {
      return { ok: false, errorCode: 'invalid_path', message: 'Target directory is not accessible' };
    }
  } else {
    const parent = path.dirname(targetAbs);
    try {
      fs.mkdirSync(parent, { recursive: true });
    } catch (err) {
      return { ok: false, errorCode: 'invalid_path', message: String(err?.message || err) };
    }
  }

  const args = ['clone'];
  if (branch) {
    args.push('--branch', branch);
  }
  args.push('--', normalized.url, targetAbs);

  const token = readEnvGitHubToken();
  const useToken = Boolean(token && isGitHubHttpsUrl(normalized.url));
  const res = await runGit(args, {
    timeoutMs: REMOTE_TIMEOUT_MS,
    useToken,
    token,
  });
  if (res.code !== 0) {
    return {
      ok: false,
      errorCode: classifyGitError(res),
      message: res.stderr || res.stdout.trim() || 'git clone failed',
    };
  }
  const status = await getLibraryGitStatusForDir(targetAbs);
  return {
    ok: true,
    targetPath: targetAbs,
    repoName: normalized.repoName,
    status,
  };
}

export function handleGitRoutes(ctx, req, res, url) {
  const {
    json,
    readJson,
    readSettings,
    writeSettings,
    readLibrariesList,
    isBufferLikelyBinary,
    DEFAULT_JSON_LIMIT,
  } = ctx;

  if (url.pathname === '/api/lib/git/config' && req.method === 'GET') {
    const hasToken = Boolean(readEnvGitHubToken());
    json(res, 200, {
      hasToken,
      source: hasToken ? 'env' : 'none',
      canEdit: false,
    });
    return true;
  }

  if (url.pathname === '/api/lib/git/status' && req.method === 'GET') {
    const id = url.searchParams.get('id') || '';
    const fetchRemote = url.searchParams.get('fetch') === '1';
    const lib = readLibrariesList(readSettings).find((item) => item.id === id);
    if (!lib) {
      json(res, 404, {
        ok: false,
        isRepo: false,
        ahead: 0,
        behind: 0,
        files: [],
        hasChanges: false,
        dirtyCount: 0,
        conflictCount: 0,
        errorCode: 'invalid_path',
        message: 'Library not found',
      });
      return true;
    }
    getLibraryGitStatusForDir(lib.path, { fetchRemote }).then(
      (out) => json(res, 200, out),
      (err) =>
        json(res, 500, {
          ok: false,
          isRepo: false,
          ahead: 0,
          behind: 0,
          files: [],
          hasChanges: false,
          dirtyCount: 0,
          conflictCount: 0,
          errorCode: 'failed',
          message: redactSecrets(String(err?.message || err), readEnvGitHubToken()),
        }),
    );
    return true;
  }

  if (url.pathname === '/api/lib/git/diff' && req.method === 'GET') {
    const id = url.searchParams.get('id') || '';
    const relPath = url.searchParams.get('path') || '';
    const lib = readLibrariesList(readSettings).find((item) => item.id === id);
    if (!lib) {
      json(res, 404, {
        ok: false,
        path: relPath,
        original: '',
        modified: '',
        errorCode: 'invalid_path',
        message: 'Library not found',
      });
      return true;
    }
    getLibraryGitDiffForDir(lib.path, relPath, isBufferLikelyBinary).then(
      (out) => json(res, out.ok ? 200 : out.errorCode === 'invalid_path' ? 400 : 200, out),
      (err) =>
        json(res, 500, {
          ok: false,
          path: relPath,
          original: '',
          modified: '',
          errorCode: 'failed',
          message: String(err?.message || err),
        }),
    );
    return true;
  }

  if (url.pathname === '/api/lib/git/commit' && req.method === 'POST') {
    readJson(req, DEFAULT_JSON_LIMIT).then(async (body) => {
      if (!body || body.__tooLarge || !body.id) {
        json(res, 400, { ok: false, errorCode: 'invalid_path', message: 'Invalid request' });
        return;
      }
      const lib = readLibrariesList(readSettings).find((item) => item.id === body.id);
      if (!lib) {
        json(res, 404, { ok: false, errorCode: 'invalid_path', message: 'Library not found' });
        return;
      }
      const out = await commitLibraryGitForDir(lib.path, body.message, body.paths);
      json(res, out.ok ? 200 : 400, out);
    });
    return true;
  }

  if (url.pathname === '/api/lib/git/pull' && req.method === 'POST') {
    readJson(req, DEFAULT_JSON_LIMIT).then(async (body) => {
      if (!body || body.__tooLarge || !body.id) {
        json(res, 400, { ok: false, errorCode: 'invalid_path', message: 'Invalid request' });
        return;
      }
      const lib = readLibrariesList(readSettings).find((item) => item.id === body.id);
      if (!lib) {
        json(res, 404, { ok: false, errorCode: 'invalid_path', message: 'Library not found' });
        return;
      }
      const out = await pullLibraryGitForDir(lib.path);
      json(res, out.ok ? 200 : 400, out);
    });
    return true;
  }

  if (url.pathname === '/api/lib/git/push' && req.method === 'POST') {
    readJson(req, DEFAULT_JSON_LIMIT).then(async (body) => {
      if (!body || body.__tooLarge || !body.id) {
        json(res, 400, { ok: false, errorCode: 'invalid_path', message: 'Invalid request' });
        return;
      }
      const lib = readLibrariesList(readSettings).find((item) => item.id === body.id);
      if (!lib) {
        json(res, 404, { ok: false, errorCode: 'invalid_path', message: 'Library not found' });
        return;
      }
      const out = await pushLibraryGitForDir(lib.path);
      json(res, out.ok ? 200 : 400, out);
    });
    return true;
  }

  if (url.pathname === '/api/lib/git/init' && req.method === 'POST') {
    readJson(req, DEFAULT_JSON_LIMIT).then(async (body) => {
      if (!body || body.__tooLarge || !body.id) {
        json(res, 400, { ok: false, errorCode: 'invalid_path', message: 'Invalid request' });
        return;
      }
      const lib = readLibrariesList(readSettings).find((item) => item.id === body.id);
      if (!lib) {
        json(res, 404, { ok: false, errorCode: 'invalid_path', message: 'Library not found' });
        return;
      }
      const out = await initLibraryGitForDir(lib.path);
      json(res, out.ok ? 200 : 400, out);
    });
    return true;
  }

  if (url.pathname === '/api/lib/git/clone' && req.method === 'POST') {
    readJson(req, DEFAULT_JSON_LIMIT).then(async (body) => {
      if (!body || body.__tooLarge) {
        json(res, 400, { ok: false, errorCode: 'invalid_url', message: 'Invalid request' });
        return;
      }
      const cloneOut = await cloneLibraryGitRepo({
        url: body.url,
        targetDir: body.targetDir,
        branch: body.branch,
      });
      if (!cloneOut.ok) {
        json(res, 400, cloneOut);
        return;
      }
      const resolved = cloneOut.targetPath;
      let real;
      try {
        real = fs.realpathSync(resolved);
      } catch {
        real = resolved;
      }
      const settings = readSettings();
      const existing = Array.isArray(settings.libraries) ? settings.libraries : [];
      const duplicate = existing.find((item) => {
        if (!item || typeof item.path !== 'string') return false;
        try {
          return fs.realpathSync(item.path) === real;
        } catch {
          return path.resolve(item.path) === resolved;
        }
      });
      if (duplicate) {
        json(res, 200, {
          ok: true,
          library: {
            id: duplicate.id,
            name: duplicate.name || path.basename(duplicate.path),
            path: duplicate.path,
            exists: true,
            addedAt: Number(duplicate.addedAt) || Date.now(),
          },
          libraries: readLibrariesList(readSettings),
          duplicate: true,
          status: cloneOut.status,
        });
        return;
      }
      const name =
        String(body.name || '').trim() || cloneOut.repoName || path.basename(resolved) || resolved;
      const id = `lib-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
      const entry = { id, name, path: resolved, addedAt: Date.now() };
      settings.libraries = [...existing, entry];
      writeSettings(settings);
      json(res, 200, {
        ok: true,
        library: { ...entry, exists: true },
        libraries: readLibrariesList(readSettings),
        status: cloneOut.status,
      });
    });
    return true;
  }

  return false;
}
