import dns from 'node:dns/promises';
import fs from 'fs';
import http from 'http';
import net from 'node:net';
import path from 'path';
import { fileURLToPath } from 'url';
import { unzipSync } from 'fflate';
import { handleAiRoutes } from './routes/ai.js';
import { handleBookRoutes } from './routes/books.js';
import { handleGitRoutes } from './routes/git.js';
import { handleLibraryRoutes, handleWebLibraryRoutes } from './routes/libraries.js';
import { handlePandocRoutes } from './routes/pandoc.js';

// Local server for the viewer: serves the built renderer (dist) and a small file
// API restricted to the book root. Electron starts it in the main process; in
// dev mode `node server.js` runs it standalone for the vite dev-server proxy.
// In Web Library mode (`--web-library` or `<repo>/library` in web server mode),
// it serves a read-only curated library of `<id>.zip` + `<id>.yaml` books and
// keeps every user's reading state strictly client-local.

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.json': 'application/json',
  '.txt': 'text/plain; charset=utf-8',
};

const VALID_LIBRARY_ID = /^[A-Za-z0-9._-]+$/;
const COVER_EXTENSIONS = new Map([
  ['.jpg', 'image/jpeg'],
  ['.jpeg', 'image/jpeg'],
  ['.png', 'image/png'],
  ['.webp', 'image/webp'],
  ['.gif', 'image/gif'],
  ['.svg', 'image/svg+xml'],
]);

const IMAGE_MIME_MAP = new Map([
  ['.png', 'image/png'],
  ['.jpg', 'image/jpeg'],
  ['.jpeg', 'image/jpeg'],
  ['.gif', 'image/gif'],
  ['.webp', 'image/webp'],
  ['.svg', 'image/svg+xml'],
  ['.bmp', 'image/bmp'],
  ['.ico', 'image/x-icon'],
  ['.avif', 'image/avif'],
]);

const TEXT_EDIT_EXTENSIONS = new Set([
  '.md', '.markdown', '.mdx', '.txt', '.log',
  '.csv', '.tsv', '.json', '.jsonc', '.yaml', '.yml', '.ipynb',
  '.toml', '.ini', '.cfg', '.conf', '.env', '.xml',
  '.html', '.htm', '.css', '.scss', '.less', '.svg',
  '.js', '.mjs', '.cjs', '.ts', '.mts', '.cts', '.jsx', '.tsx',
  '.py', '.rs', '.go', '.java', '.kt', '.cs',
  '.c', '.cpp', '.cc', '.cxx', '.h', '.hpp',
  '.sh', '.bash', '.zsh', '.ps1', '.bat', '.cmd',
  '.sql', '.graphql', '.gql', '.lua', '.rb', '.php',
  '.swift', '.dart', '.vue', '.svelte', '.tex', '.bib', '.rst', '.adoc',
]);

const TEXT_EDIT_BASENAMES = new Set([
  'makefile', 'dockerfile', 'readme', 'license', 'changelog',
  '.gitignore', '.gitattributes', '.editorconfig', '.env', '.env.example',
]);

const SKIP_LIBRARY_DIRS = new Set([
  '.git', 'node_modules', 'dist', 'build', 'target',
  '.next', '.vite', '__pycache__', '.cache',
  // the desktop app's per-library state folder — never part of the tree
  '.matan',
]);

const MAX_TREE_NODES = 2500;
const MAX_SEARCH_MATCHES = 500;
const MAX_SEARCH_VISITED = 200000;
const MAX_TEXT_READ_BYTES = 4 * 1024 * 1024;
const MAX_BINARY_FULL_BYTES = 16 * 1024 * 1024;
// full bytes for the media/PDF/archive/SQLite converters (matches
// MEDIA_PREVIEW_MAX_BYTES in the renderer): the built-in PDF viewer renders the
// whole file, so a slice must never come back truncated
const MAX_BINARY_SLICE_BYTES = 20 * 1024 * 1024;

function isEditableTextFile(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  if (TEXT_EDIT_EXTENSIONS.has(ext)) return true;
  const base = path.basename(filePath).toLowerCase();
  return TEXT_EDIT_BASENAMES.has(base);
}

// a single stray NUL (export artifacts in text files) must not classify the
// file as binary: UTF-16 text carries ~50% NUL bytes, real binaries are dense,
// so only a meaningful share of NULs in the first 4 KiB counts
function isBufferLikelyBinary(buf) {
  const checkLen = Math.min(buf.length, 4096);
  let nuls = 0;
  for (let i = 0; i < checkLen; i++) {
    if (buf[i] === 0) {
      nuls++;
      if (nuls > 32) return true;
    }
  }
  return false;
}

function resolveLibraryFileSafe(libRoot, relPath) {
  if (!libRoot || typeof libRoot !== 'string') return null;
  let realRoot;
  try {
    realRoot = fs.realpathSync(libRoot);
    if (!fs.statSync(realRoot).isDirectory()) return null;
  } catch {
    return null;
  }
  const rel = String(relPath || '').replace(/\\/g, '/').replace(/^\/+/, '');
  if (!rel || path.isAbsolute(relPath || '')) return null;
  const candidate = path.resolve(realRoot, rel);
  if (candidate !== realRoot && !candidate.startsWith(realRoot + path.sep)) return null;
  if (fs.existsSync(candidate)) {
    try {
      const realTarget = fs.realpathSync(candidate);
      if (realTarget !== realRoot && !realTarget.startsWith(realRoot + path.sep)) return null;
      return realTarget;
    } catch {
      return null;
    }
  }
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
  return candidate;
}

// one directory listing: the tree is lazy, so the client asks for the folders
// the reader actually opens instead of downloading the whole library
function scanLibraryDir(libRoot, relDir) {
  const fail = { ok: false, nodes: [], truncated: false, totalFiles: 0 };
  let realRoot;
  try {
    realRoot = fs.realpathSync(libRoot);
    if (!fs.statSync(realRoot).isDirectory()) return fail;
  } catch {
    return fail;
  }
  const rel = String(relDir || '').replace(/\\/g, '/').replace(/^\/+/, '');
  const absDir = rel ? path.resolve(realRoot, rel) : realRoot;
  // the requested folder must stay inside the library root ('..' and friends)
  if (absDir !== realRoot && !absDir.startsWith(realRoot + path.sep)) return fail;
  try {
    if (!fs.statSync(absDir).isDirectory()) return fail;
  } catch {
    return fail;
  }

  let dirents;
  try {
    dirents = fs.readdirSync(absDir, { withFileTypes: true });
  } catch {
    return fail;
  }
  dirents.sort((a, b) => {
    const aDir = a.isDirectory() ? 0 : 1;
    const bDir = b.isDirectory() ? 0 : 1;
    if (aDir !== bDir) return aDir - bDir;
    return a.name.toLowerCase().localeCompare(b.name.toLowerCase());
  });

  const nodes = [];
  let totalFiles = 0;
  let truncated = false;
  for (const entry of dirents) {
    if (nodes.length >= MAX_TREE_NODES) {
      truncated = true;
      break;
    }
    if (entry.isSymbolicLink()) continue;
    if (entry.isDirectory()) {
      if (SKIP_LIBRARY_DIRS.has(entry.name)) continue;
      const nodeRel = rel ? `${rel}/${entry.name}` : entry.name;
      nodes.push({ path: nodeRel, name: entry.name, kind: 'dir', size: 0, mtimeMs: 0, ext: '' });
    } else if (entry.isFile()) {
      const nodeRel = rel ? `${rel}/${entry.name}` : entry.name;
      let size = 0;
      let mtimeMs = 0;
      try {
        const st = fs.statSync(path.join(absDir, entry.name));
        size = st.size;
        mtimeMs = st.mtimeMs;
      } catch {
        continue;
      }
      totalFiles++;
      nodes.push({
        path: nodeRel,
        name: entry.name,
        kind: 'file',
        size,
        mtimeMs,
        ext: path.extname(entry.name).toLowerCase(),
      });
    }
  }
  return { ok: true, nodes, truncated, totalFiles };
}

// library-wide file count for the sidebar badge: a metadata-only walk, the
// entries themselves never leave the server
function countLibraryFiles(libRoot) {
  let realRoot;
  try {
    realRoot = fs.realpathSync(libRoot);
  } catch {
    return 0;
  }
  let count = 0;
  let visited = 0;
  const stack = [realRoot];
  while (stack.length > 0 && count < 1000000 && visited < 500000) {
    const dir = stack.pop();
    let dirents;
    try {
      dirents = fs.readdirSync(dir, { withFileTypes: true });
    } catch {
      continue;
    }
    visited += dirents.length;
    for (const entry of dirents) {
      if (entry.isSymbolicLink()) continue;
      if (entry.isDirectory()) {
        if (!SKIP_LIBRARY_DIRS.has(entry.name)) stack.push(path.join(dir, entry.name));
      } else if (entry.isFile()) {
        count++;
      }
    }
  }
  return count;
}

// name/path search over the whole library: the walk stays server-side, only the
// matching files (capped) are returned
function searchLibrary(libRoot, query) {
  const fail = { ok: false, matches: [], total: 0, truncated: false };
  let realRoot;
  try {
    realRoot = fs.realpathSync(libRoot);
    if (!fs.statSync(realRoot).isDirectory()) return fail;
  } catch {
    return fail;
  }
  const q = String(query || '').trim().toLowerCase();
  if (!q) return { ok: true, matches: [], total: 0, truncated: false };

  const matches = [];
  let total = 0;
  let truncated = false;
  let visited = 0;
  const stack = [{ abs: realRoot, rel: '' }];
  while (stack.length > 0) {
    const { abs, rel } = stack.pop();
    let dirents;
    try {
      dirents = fs.readdirSync(abs, { withFileTypes: true });
    } catch {
      continue;
    }
    visited += dirents.length;
    if (visited > MAX_SEARCH_VISITED) {
      truncated = true;
      break;
    }
    for (const entry of dirents) {
      if (entry.isSymbolicLink()) continue;
      if (entry.isDirectory()) {
        if (SKIP_LIBRARY_DIRS.has(entry.name)) continue;
        stack.push({ abs: path.join(abs, entry.name), rel: rel ? `${rel}/${entry.name}` : entry.name });
      } else if (entry.isFile()) {
        const nodeRel = rel ? `${rel}/${entry.name}` : entry.name;
        if (!entry.name.toLowerCase().includes(q) && !nodeRel.toLowerCase().includes(q)) continue;
        total++;
        if (matches.length >= MAX_SEARCH_MATCHES) continue;
        let size = 0;
        let mtimeMs = 0;
        try {
          const st = fs.statSync(path.join(abs, entry.name));
          size = st.size;
          mtimeMs = st.mtimeMs;
        } catch {
          total--;
          continue;
        }
        matches.push({
          path: nodeRel,
          name: entry.name,
          kind: 'file',
          size,
          mtimeMs,
          ext: path.extname(entry.name).toLowerCase(),
        });
      }
    }
  }
  return { ok: true, matches, total, truncated };
}

const MAX_CONTENT_SEARCH_FILE_BYTES = 512 * 1024;
const CONTENT_SEARCH_SNIPPET_RADIUS = 60;

// full-text search across text files in a library directory with realpath confinement
export function searchLibraryContent(libRoot, query) {
  const fail = { ok: false, matches: [], total: 0, truncated: false };
  let realRoot;
  try {
    realRoot = fs.realpathSync(libRoot);
    if (!fs.statSync(realRoot).isDirectory()) return fail;
  } catch {
    return fail;
  }
  const q = String(query || '').trim().toLowerCase();
  if (!q) return { ok: true, matches: [], total: 0, truncated: false };

  const rootPrefix = realRoot.endsWith(path.sep) ? realRoot : realRoot + path.sep;
  const matches = [];
  let total = 0;
  let truncated = false;
  let visited = 0;
  const stack = [{ abs: realRoot, rel: '' }];

  while (stack.length > 0) {
    const { abs, rel } = stack.pop();
    let dirents;
    try {
      dirents = fs.readdirSync(abs, { withFileTypes: true });
    } catch {
      continue;
    }
    visited += dirents.length;
    if (visited > MAX_SEARCH_VISITED) {
      truncated = true;
      break;
    }
    for (const entry of dirents) {
      if (entry.isSymbolicLink()) continue;
      if (entry.isDirectory()) {
        if (SKIP_LIBRARY_DIRS.has(entry.name)) continue;
        stack.push({ abs: path.join(abs, entry.name), rel: rel ? `${rel}/${entry.name}` : entry.name });
      } else if (entry.isFile()) {
        const candidate = path.join(abs, entry.name);
        let realFile;
        let st;
        try {
          realFile = fs.realpathSync(candidate);
          if (realFile !== realRoot && !realFile.startsWith(rootPrefix)) continue;
          st = fs.statSync(realFile);
        } catch {
          continue;
        }
        if (!st.isFile() || st.size > MAX_CONTENT_SEARCH_FILE_BYTES) continue;
        let buf;
        try {
          buf = fs.readFileSync(realFile);
        } catch {
          continue;
        }
        if (isBufferLikelyBinary(buf)) continue;
        const text = buf.toString('utf8');
        const lower = text.toLowerCase();
        if (!lower.includes(q)) continue;

        const nodeRel = rel ? `${rel}/${entry.name}` : entry.name;
        const ext = path.extname(entry.name).toLowerCase();
        const lines = text.split(/\r?\n/);
        for (let i = 0; i < lines.length; i++) {
          const lineText = lines[i];
          const hitIdx = lineText.toLowerCase().indexOf(q);
          if (hitIdx < 0) continue;
          total++;
          if (matches.length >= MAX_SEARCH_MATCHES) {
            truncated = true;
            break;
          }
          const start = Math.max(0, hitIdx - CONTENT_SEARCH_SNIPPET_RADIUS);
          const end = Math.min(lineText.length, hitIdx + q.length + CONTENT_SEARCH_SNIPPET_RADIUS);
          const prefix = start > 0 ? '…' : '';
          const suffix = end < lineText.length ? '…' : '';
          const snippet = `${prefix}${lineText.slice(start, end).trim()}${suffix}`;
          matches.push({
            path: nodeRel,
            name: entry.name,
            kind: 'file',
            size: st.size,
            mtimeMs: st.mtimeMs,
            ext,
            line: i + 1,
            snippet,
          });
        }
        if (matches.length >= MAX_SEARCH_MATCHES) {
          truncated = true;
          break;
        }
      }
    }
    if (matches.length >= MAX_SEARCH_MATCHES) {
      truncated = true;
      break;
    }
  }
  return { ok: true, matches, total, truncated };
}

function readFileSliceBase64(filePath, offset, length) {
  const st = fs.statSync(filePath);
  const safeOffset = Math.max(0, Math.min(Number.isFinite(offset) ? Math.floor(offset) : 0, st.size));
  const maxLen = Math.min(
    Number.isFinite(length) && length > 0 ? Math.floor(length) : MAX_BINARY_FULL_BYTES,
    MAX_BINARY_SLICE_BYTES,
  );
  const toRead = Math.max(0, Math.min(maxLen, st.size - safeOffset));
  const buf = Buffer.alloc(toRead);
  if (toRead > 0) {
    const fd = fs.openSync(filePath, 'r');
    try {
      fs.readSync(fd, buf, 0, toRead, safeOffset);
    } finally {
      fs.closeSync(fd);
    }
  }
  return {
    ok: true,
    content: buf.toString('base64'),
    size: st.size,
    offset: safeOffset,
    length: toRead,
    mtimeMs: st.mtimeMs,
  };
}

function isDirExists(dirPath) {
  try {
    return Boolean(dirPath) && fs.existsSync(dirPath) && fs.statSync(dirPath).isDirectory();
  } catch {
    return false;
  }
}

// a project counts as git-integrated when its folder sits inside a git work
// tree: walk up looking for a .git marker (a directory for a normal repo, a
// file for a linked worktree or submodule)
function libHasGit(dirPath) {
  try {
    if (!dirPath || !fs.existsSync(dirPath)) return false;
    let cur = fs.realpathSync(dirPath);
    for (;;) {
      if (fs.existsSync(path.join(cur, '.git'))) return true;
      const parent = path.dirname(cur);
      if (parent === cur) return false;
      cur = parent;
    }
  } catch {
    return false;
  }
}

function readLibrariesList(readSettings) {
  const raw = readSettings().libraries;
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((item) => item && typeof item.id === 'string' && typeof item.path === 'string')
    .map((item) => ({
      id: item.id,
      name: String(item.name || path.basename(item.path) || item.path),
      path: item.path,
      exists: isDirExists(item.path),
      isGit: libHasGit(item.path),
      addedAt: Number(item.addedAt) || 0,
    }));
}


function json(res, status, obj) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(obj));
}

function loadLocalEnvFiles() {
  const dir = path.dirname(fileURLToPath(import.meta.url));
  const candidates = [path.resolve(dir, '..', '.env'), path.resolve(dir, '.env')];
  for (const envPath of candidates) {
    if (!fs.existsSync(envPath)) continue;
    try {
      const raw = fs.readFileSync(envPath, 'utf8');
      for (const line of raw.split(/\r?\n/)) {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith('#')) continue;
        const eqIdx = trimmed.indexOf('=');
        if (eqIdx <= 0) continue;
        const key = trimmed.slice(0, eqIdx).trim();
        if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(key)) continue;
        if (Object.prototype.hasOwnProperty.call(process.env, key) && process.env[key]) continue;
        let val = trimmed.slice(eqIdx + 1).trim();
        if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
          val = val.slice(1, -1);
        }
        process.env[key] = val;
      }
    } catch {
      // ignore unreadable .env file
    }
  }
}

loadLocalEnvFiles();

function resolveAiServerConfig() {
  const apiKey = String(process.env.MATAN_AI_API_KEY || process.env.OPENAI_API_KEY || '').trim();
  const defaultBaseUrl = normalizeAiBaseUrl(String(process.env.MATAN_AI_BASE_URL || ''));
  const defaultModel = String(process.env.MATAN_AI_MODEL || '').trim();
  return { apiKey, defaultBaseUrl, defaultModel };
}

export function normalizeAiBaseUrl(rawUrl) {
  const trimmed = String(rawUrl || '').trim();
  if (!trimmed) return '';
  let out = trimmed.replace(/\/+$/, '');
  out = out.replace(/\/chat\/completions$/i, '');
  out = out.replace(/\/models$/i, '');
  return out.replace(/\/+$/, '');
}

function isLoopbackHostName(host) {
  const clean = String(host || '').toLowerCase().replace(/^\[|\]$/g, '');
  return clean === 'localhost' || clean === '127.0.0.1' || clean === '::1';
}

function ipv4ToInt(ip) {
  const parts = ip.split('.').map(Number);
  if (parts.length !== 4 || parts.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) return null;
  return ((parts[0] << 24) >>> 0) + (parts[1] << 16) + (parts[2] << 8) + parts[3];
}

function isForbiddenIpv4(ip, allowLoopback) {
  const n = ipv4ToInt(ip);
  if (n === null) return true;
  const b0 = (n >>> 24) & 255;
  const b1 = (n >>> 16) & 255;
  // 0.0.0.0/8 unspecified
  if (b0 === 0) return true;
  // 169.254.0.0/16 link-local & cloud metadata
  if (b0 === 169 && b1 === 254) return true;
  // 127.0.0.0/8 loopback
  if (b0 === 127) return !allowLoopback;
  // 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16 private RFC1918
  if (b0 === 10) return true;
  if (b0 === 172 && b1 >= 16 && b1 <= 31) return true;
  if (b0 === 192 && b1 === 168) return true;
  // 100.64.0.0/10 CGNAT
  if (b0 === 100 && b1 >= 64 && b1 <= 127) return true;
  // multicast / reserved >= 224.0.0.0
  if (b0 >= 224) return true;
  return false;
}

export function isForbiddenIp(rawIp, { allowLoopback = false } = {}) {
  const ip = String(rawIp || '').trim().toLowerCase().replace(/^\[|\]$/g, '');
  const version = net.isIP(ip);
  if (version === 4) {
    return isForbiddenIpv4(ip, allowLoopback);
  }
  if (version === 6) {
    if (ip === '::' || ip === '0:0:0:0:0:0:0:0') return true;
    if (ip === '::1' || ip === '0:0:0:0:0:0:0:1') return !allowLoopback;
    if (ip.startsWith('::ffff:')) {
      return isForbiddenIpv4(ip.slice(7), allowLoopback);
    }
    // fe80::/10 link-local, fc00::/7 ULA, ff00::/8 multicast, fd00:ec2::254 AWS metadata
    const head = ip.split(':')[0] || '';
    const first = parseInt(head || '0', 16);
    if (!Number.isFinite(first)) return true;
    if ((first & 0xffc0) === 0xfe80) return true;
    if ((first & 0xfe00) === 0xfc00) return true;
    if ((first & 0xff00) === 0xff00) return true;
    return false;
  }
  return true;
}

export async function validateAiUpstreamBaseUrl(rawUrl, { allowPrivateAndLoopback = false } = {}) {
  const normalized = normalizeAiBaseUrl(rawUrl);
  if (!normalized) {
    return { ok: false, code: 'missing_url', message: 'Base URL is not configured' };
  }
  let parsed;
  try {
    parsed = new URL(normalized);
  } catch {
    return { ok: false, code: 'invalid_url', message: 'Invalid URL format' };
  }
  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    return { ok: false, code: 'invalid_url', message: 'Only http:// and https:// URLs are allowed' };
  }
  if (parsed.username || parsed.password) {
    return { ok: false, code: 'invalid_url', message: 'Credentials embedded in URL are not allowed' };
  }
  const hostname = parsed.hostname.toLowerCase().replace(/^\[|\]$/g, '');
  if (!hostname) {
    return { ok: false, code: 'invalid_url', message: 'Hostname is missing' };
  }
  if (
    hostname === 'metadata.google.internal' ||
    hostname === 'metadata.goog' ||
    hostname === '169.254.169.254' ||
    hostname === '0.0.0.0' ||
    hostname === '::'
  ) {
    return { ok: false, code: 'invalid_url', message: 'Disallowed upstream host' };
  }

  const isLocal = isLoopbackHostName(hostname);
  if (parsed.protocol === 'http:' && !(isLocal && allowPrivateAndLoopback)) {
    return {
      ok: false,
      code: 'invalid_url',
      message: isLocal
        ? 'Local HTTP endpoints are disabled in this server mode'
        : 'Remote AI providers must use https://',
    };
  }
  if (isLocal && !allowPrivateAndLoopback) {
    return { ok: false, code: 'invalid_url', message: 'Loopback AI endpoints are disabled in this server mode' };
  }

  const ipVer = net.isIP(hostname);
  if (ipVer !== 0) {
    if (isForbiddenIp(hostname, { allowLoopback: isLocal && allowPrivateAndLoopback })) {
      return { ok: false, code: 'invalid_url', message: 'Disallowed IP address range' };
    }
  } else {
    try {
      const records = await dns.lookup(hostname, { all: true });
      if (!records || records.length === 0) {
        return { ok: false, code: 'unreachable', message: 'Could not resolve AI provider hostname' };
      }
      for (const rec of records) {
        if (isForbiddenIp(rec.address, { allowLoopback: isLocal && allowPrivateAndLoopback })) {
          return { ok: false, code: 'invalid_url', message: 'Upstream host resolves to a restricted network range' };
        }
      }
    } catch {
      return { ok: false, code: 'unreachable', message: 'Could not resolve AI provider hostname' };
    }
  }

  return { ok: true, baseUrl: normalized, isLocal, protocol: parsed.protocol };
}

function sanitizeAiErrorText(raw) {
  return String(raw || '')
    .replace(/Bearer\s+[A-Za-z0-9._-]+/gi, 'Bearer [redacted]')
    .replace(/sk-[A-Za-z0-9_-]{8,}/g, '[redacted-key]')
    .slice(0, 320);
}

function extractTextLike(raw) {
  if (typeof raw === 'string') return raw;
  if (Array.isArray(raw)) {
    return raw
      .map((part) => {
        if (typeof part === 'string') return part;
        if (part && typeof part === 'object') {
          if (typeof part.text === 'string') return part.text;
          if (typeof part.content === 'string') return part.content;
          if (typeof part.summary === 'string') return part.summary;
        }
        return '';
      })
      .join('');
  }
  return '';
}

function extractChatContent(data) {
  const choice = data && Array.isArray(data.choices) ? data.choices[0] : null;
  return extractTextLike(choice?.message?.content).trim();
}

function extractChatReasoning(data) {
  const msg = data && Array.isArray(data.choices) ? data.choices[0]?.message : null;
  if (!msg || typeof msg !== 'object') return '';
  return (
    extractTextLike(msg.reasoning_content) ||
    extractTextLike(msg.reasoning) ||
    extractTextLike(msg.thinking) ||
    extractTextLike(msg.reasoning_details)
  ).trim();
}

// the version of the app in dev mode: the version field of package.json next to
// this file, the same source the Tauri package info reads in the app
function appVersion() {
  try {
    const file = path.join(path.dirname(fileURLToPath(import.meta.url)), 'package.json');
    return JSON.parse(fs.readFileSync(file, 'utf8')).version || '0.0.0';
  } catch {
    return '0.0.0';
  }
}

// join the requested relative path into the root, rejecting traversal outside
function safeJoin(root, rel) {
  if (!rel) return null;
  const p = path.normalize(path.join(root, rel));
  if (p !== root && !p.startsWith(root + path.sep)) return null;
  return p;
}

export function isValidLibraryId(id) {
  if (typeof id !== 'string') return false;
  if (!id || id === '.' || id === '..' || id.includes('..')) return false;
  return VALID_LIBRARY_ID.test(id);
}

// Strict allowlist for read-only webLibrary mode: every /api/* route or HTTP
// method not explicitly listed here is denied with 403 by default, preventing
// newly added local/write routes (such as /api/lib/mkdir or /api/lib/delete)
// from ever slipping through a drifting denylist.
export const WEB_LIBRARY_ALLOWED_ROUTES = new Map([
  ['/api/version', new Set(['GET'])],
  ['/api/config', new Set(['GET'])],
  ['/api/library', new Set(['GET'])],
  ['/api/library/book', new Set(['GET'])],
  ['/api/library/cover', new Set(['GET'])],
  ['/api/ai/status', new Set(['GET'])],
  ['/api/ai/test', new Set(['POST'])],
  ['/api/ai/chat', new Set(['POST'])],
]);

function normalizeApiPathname(pathname) {
  const collapsed = String(pathname || '').replace(/\/+/g, '/');
  if (collapsed.length > 1 && collapsed.endsWith('/')) {
    return collapsed.slice(0, -1);
  }
  return collapsed;
}

export function isWebLibraryApiAllowed(pathname, method = 'GET') {
  const normalized = normalizeApiPathname(pathname);
  const allowedMethods = WEB_LIBRARY_ALLOWED_ROUTES.get(normalized);
  if (!allowedMethods) return false;
  return allowedMethods.has(String(method || '').toUpperCase());
}

export function resolveLibraryZipPath(libraryDir, id) {
  if (!libraryDir || !isValidLibraryId(id)) return null;
  const base = path.resolve(libraryDir);
  if (!fs.existsSync(base)) return null;
  let realBase;
  try {
    realBase = fs.realpathSync(base);
  } catch {
    return null;
  }
  const candidate = safeJoin(base, `${id}.zip`);
  if (!candidate || !fs.existsSync(candidate)) return null;
  try {
    const realTarget = fs.realpathSync(candidate);
    if (!realTarget.startsWith(realBase + path.sep)) return null;
    if (!fs.statSync(realTarget).isFile()) return null;
    return realTarget;
  } catch {
    return null;
  }
}

function parseCoverField(metaYaml) {
  const m = String(metaYaml || '').match(/^cover\s*:\s*["']?([^"'\r\n#]+)["']?/m);
  if (!m) return '';
  const rel = m[1].trim().replace(/\\/g, '/').replace(/^\.\//, '');
  if (!rel || rel.includes('..') || rel.startsWith('/')) return '';
  return rel;
}

function extractLibraryCover(zipPath, metaYaml, coverCache) {
  let st;
  try {
    st = fs.statSync(zipPath);
  } catch {
    return null;
  }
  const preferredCover = parseCoverField(metaYaml).toLowerCase();
  const cacheKey = `${zipPath}:${st.mtimeMs}:${st.size}:${preferredCover}`;
  if (coverCache.has(cacheKey)) {
    return coverCache.get(cacheKey);
  }

  let extracted = null;
  try {
    const zipBytes = new Uint8Array(fs.readFileSync(zipPath));
    const defaultCandidates = new Set(COVER_NAMES);
    let picked = null;
    let pickedPriority = 99;

    const entries = unzipSync(zipBytes, {
      filter: (file) => {
        const norm = file.name.replace(/\\/g, '/');
        if (!norm || norm.endsWith('/') || norm.includes('__MACOSX')) return false;
        const segments = norm.split('/').filter(Boolean);
        // accept either top-level `<file>` or `<rootFolder>/<file>`
        if (segments.length > 3) return false;
        const rel = segments.length > 1 ? segments.slice(1).join('/') : segments[0];
        const lowerRel = rel.toLowerCase();
        const lowerBase = segments[segments.length - 1].toLowerCase();
        const lowerFull = norm.toLowerCase();
        if (preferredCover) {
          if (lowerRel === preferredCover || lowerFull === preferredCover || lowerBase === preferredCover) {
            return true;
          }
        }
        return defaultCandidates.has(lowerBase) || defaultCandidates.has(lowerRel);
      },
    });

    for (const [entryName, data] of Object.entries(entries)) {
      if (!data || !data.length) continue;
      const norm = entryName.replace(/\\/g, '/');
      const segments = norm.split('/').filter(Boolean);
      const rel = segments.length > 1 ? segments.slice(1).join('/').toLowerCase() : segments[0].toLowerCase();
      const base = segments[segments.length - 1].toLowerCase();
      const ext = path.extname(base);
      const mime = COVER_EXTENSIONS.get(ext);
      if (!mime) continue;
      let priority = 50;
      if (preferredCover && (rel === preferredCover || base === preferredCover || norm.toLowerCase() === preferredCover)) {
        priority = 0;
      } else {
        const idx = COVER_NAMES.indexOf(base);
        if (idx >= 0) priority = 10 + idx;
      }
      if (priority < pickedPriority) {
        pickedPriority = priority;
        picked = { mime, bytes: Buffer.from(data) };
      }
    }
    extracted = picked;
  } catch {
    extracted = null;
  }

  coverCache.set(cacheKey, extracted);
  return extracted;
}

export function listLibraryBooks(libraryDir, coverCache = new Map()) {
  if (!libraryDir) return [];
  const base = path.resolve(libraryDir);
  if (!fs.existsSync(base)) return [];
  let realBase;
  try {
    realBase = fs.realpathSync(base);
  } catch {
    return [];
  }
  let dirEntries = [];
  try {
    dirEntries = fs.readdirSync(realBase, { withFileTypes: true });
  } catch {
    return [];
  }
  const books = [];
  for (const entry of dirEntries) {
    if (!entry.isFile() && !entry.isSymbolicLink()) continue;
    if (!/\.zip$/i.test(entry.name)) continue;
    const id = entry.name.slice(0, -4);
    const zipPath = resolveLibraryZipPath(realBase, id);
    if (!zipPath) continue;
    let zipSize = 0;
    try {
      zipSize = fs.statSync(zipPath).size;
    } catch {
      continue;
    }
    let metaYaml = '';
    for (const ext of ['.yaml', '.yml']) {
      const yamlCandidate = safeJoin(realBase, `${id}${ext}`);
      if (yamlCandidate && fs.existsSync(yamlCandidate)) {
        try {
          const realYaml = fs.realpathSync(yamlCandidate);
          if (realYaml.startsWith(realBase + path.sep) && fs.statSync(realYaml).isFile()) {
            metaYaml = fs.readFileSync(realYaml, 'utf8');
            break;
          }
        } catch {
          // ignore unreadable yaml
        }
      }
    }
    const cover = extractLibraryCover(zipPath, metaYaml, coverCache);
    books.push({
      id,
      zipFile: `${id}.zip`,
      zipSize,
      metaYaml,
      hasCover: Boolean(cover),
    });
  }
  books.sort((a, b) => a.id.toLowerCase().localeCompare(b.id.toLowerCase()));
  return books;
}

// a book folder carries the book marker (toc.yaml or contents.md) and the chapters,
// the cover and the pictures next to them, same test as the Rust side of the app
function isBook(dir) {
  return (
    fs.existsSync(path.join(dir, 'toc.yaml')) ||
    fs.existsSync(path.join(dir, 'contents.md'))
  );
}

// normalize a folder the user can pick, or that stands around the app, into the
// book root the renderer's paths (toc.yaml, contents.md, chapter_01.md, images/…)
// are relative to: the book folder itself, a book subfolder of a repo, and the repo
// layout with the textbook in examples/analysis
function bookBase(dir) {
  if (!dir) return null;
  for (const candidate of [dir, path.join(dir, 'book'), path.join(dir, 'examples', 'analysis')]) {
    if (isBook(candidate)) return candidate;
  }
  return null;
}

// the cover image of a book: cover.* in the book folder, as the path the file API
// reads (cover.jpg is canonical, the other formats are accepted)
const COVER_NAMES = ['cover.jpg', 'cover.jpeg', 'cover.png', 'cover.webp'];

function coverRel(dir) {
  for (const name of COVER_NAMES) {
    if (fs.existsSync(path.join(dir, name))) return name;
  }
  return '';
}

// the library folder name is a folder name: strip the characters Windows forbids,
// refuse the dot entries, keep it short
function sanitizeName(raw) {
  const cleaned = String(raw || '')
    .trim()
    .replace(/[<>:"/\\|?*]/g, '')
    .replace(/[\x00-\x1f]/g, '')
    .trim()
    .replace(/[. ]+$/, '');
  if (!cleaned || cleaned === '.' || cleaned === '..') return '';
  return cleaned.slice(0, 60);
}

const DEFAULT_JSON_LIMIT = 2 * 1024 * 1024;
const EDIT_JSON_LIMIT = 16 * 1024 * 1024;
const BOOK_JSON_LIMIT = 64 * 1024 * 1024;

function readJson(req, maxBytes = DEFAULT_JSON_LIMIT) {
  return new Promise((resolve) => {
    const chunks = [];
    let size = 0;
    let settled = false;
    req.on('data', (c) => {
      if (settled) return;
      size += c.length;
      if (size > maxBytes) {
        settled = true;
        chunks.length = 0;
        req.destroy();
        resolve({ __tooLarge: true });
        return;
      }
      chunks.push(c);
    });
    req.on('end', () => {
      if (settled) return;
      settled = true;
      try {
        const text = Buffer.concat(chunks).toString('utf8');
        resolve(JSON.parse(text || '{}'));
      } catch {
        resolve(null);
      }
    });
    req.on('error', () => {
      if (!settled) {
        settled = true;
        resolve(null);
      }
    });
  });
}

function collectMarkdownFiles(base, dir, out) {
  let entries = [];
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    return;
  }
  for (const entry of entries) {
    if (entry.name.startsWith('.') || entry.name === 'node_modules') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      collectMarkdownFiles(base, full, out);
    } else if (entry.isFile() && /\.(md|markdown)$/i.test(entry.name)) {
      out.push(path.relative(base, full).split(path.sep).join('/'));
    }
  }
}

export function startServer({
  distDir,
  root = '',
  booksDir = '',
  libraryDir = '',
  webLibrary = false,
  port = 0,
  host = '127.0.0.1',
  viteMiddleware = null,
}) {
  return new Promise((resolve) => {
    const coverCache = new Map();
    const isWebLibrary = Boolean(webLibrary);
    // the file the "started" app was handed by the OS (the .md association); the
    // browser has no file association, so the dev-mode harness posts a path here
    let startup = '';
    // the dev-mode server persists the library folder next to the project (the app
    // itself writes into its own config dir); the saved choices win over the defaults
    const settingsPath = path.join(path.dirname(distDir), 'dev-settings.json');
    const readSettings = () => {
      if (isWebLibrary) return {};
      try {
        return JSON.parse(fs.readFileSync(settingsPath, 'utf-8'));
      } catch {
        return {};
      }
    };
    const writeSettings = (value) => {
      if (isWebLibrary) return;
      try {
        // atomic write: a concurrent request never sees a truncated settings file
        const tmp = settingsPath + '.tmp';
        fs.writeFileSync(tmp, JSON.stringify(value));
        fs.renameSync(tmp, settingsPath);
      } catch {
        // a settings file that cannot be written keeps the file API working
      }
    };
    const saved = readSettings();
    if (!isWebLibrary) {
      if (saved.booksDir) booksDir = saved.booksDir;
      if (saved.bookRoot) root = saved.bookRoot;
      // the default root is the repo folder around the project: the book is the
      // folder the marker lives in, normalized the same way as in the app
      root = bookBase(root) || root;
    } else {
      root = '';
      booksDir = '';
    }

    // the book the app starts on belongs to the library list, so the switcher can
    // return to it after a downloaded book becomes current (the Rust side does the same)
    const remember = (dir) => {
      if (isWebLibrary) return;
      const settings = readSettings();
      const list = settings.knownBooks || [];
      if (!list.includes(dir)) list.push(dir);
      settings.knownBooks = list;
      writeSettings(settings);
    };
    if (!isWebLibrary && isBook(root)) remember(root);

    // books the app has opened (a book folder picked outside the library is
    // remembered so the switcher can come back to it), same merge as the Rust side
    const known = () => (readSettings().knownBooks || []).map(String);
    // the books taken out of the list; the same key as the settings.json of the app
    const removedList = () => (readSettings().removedBooks || []).map(String);
    const listBooks = () => {
      const entries = [];
      const seen = new Set();
      const removed = removedList();
      const add = (dir) => {
        // a folder that is not a book root (a repo folder with examples/analysis,
        // a book subfolder) is normalized the same way as in the app
        const book = dir ? bookBase(dir) : null;
        if (!book || seen.has(book)) return;
        seen.add(book);
        if (removed.includes(book)) return;
        // a repository layout names the book by its own folder, not by the book/
        // subfolder inside it
        const base = path.basename(book);
        const name = base === 'book' && path.basename(path.dirname(book))
          ? path.basename(path.dirname(book))
          : base;
        entries.push({ name, root: book, current: book === root, cover: coverRel(book) });
      };
      if (booksDir && fs.existsSync(booksDir)) {
        for (const name of fs.readdirSync(booksDir)) add(path.join(booksDir, name));
      }
      for (const dir of known()) add(dir);
      add(root);
      entries.sort((a, b) => a.name.toLowerCase().localeCompare(b.name.toLowerCase()));
      return entries;
    };

    const isLoopback = (r) =>
      ['127.0.0.1', '::1', '::ffff:127.0.0.1'].includes(r.socket.remoteAddress ?? '');

    const routeCtx = {
      json,
      readJson,
      isLoopback,
      readSettings,
      writeSettings,
      readLibrariesList,
      isDirExists,
      libHasGit,
      scanLibraryDir,
      countLibraryFiles,
      searchLibrary,
      searchLibraryContent,
      resolveLibraryFileSafe,
      isEditableTextFile,
      isBufferLikelyBinary,
      readFileSliceBase64,
      remember,
      listBooks,
      bookBase,
      safeJoin,
      sanitizeName,
      collectMarkdownFiles,
      isWebLibrary,
      libraryDir,
      coverCache,
      listLibraryBooks,
      isValidLibraryId,
      resolveLibraryZipPath,
      extractLibraryCover,
      resolveAiServerConfig,
      validateAiUpstreamBaseUrl,
      sanitizeAiErrorText,
      extractChatContent,
      extractChatReasoning,
      getRoot: () => root,
      setRoot: (v) => { root = v; },
      getBooksDir: () => booksDir,
      setBooksDir: (v) => { booksDir = v; },
      getStartup: () => startup,
      setStartup: (v) => { startup = v; },
      IMAGE_MIME_MAP,
      MAX_TEXT_READ_BYTES,
      MAX_BINARY_FULL_BYTES,
      MAX_BINARY_SLICE_BYTES,
      DEFAULT_JSON_LIMIT,
      EDIT_JSON_LIMIT,
      BOOK_JSON_LIMIT,
    };

    const server = http.createServer((req, res) => {
      const url = new URL(req.url, 'http://127.0.0.1');
      const apiPath = normalizeApiPathname(url.pathname);

      // Fail-closed guard for read-only webLibrary mode: deny every /api/*
      // route or HTTP method not explicitly permitted by the allowlist.
      if (isWebLibrary && apiPath.startsWith('/api/') && !isWebLibraryApiAllowed(apiPath, req.method)) {
        json(res, 403, { ok: false, message: 'disabled in web library mode' });
        return;
      }

      if (url.pathname === '/api/version') {
        json(res, 200, { version: appVersion() });
        return;
      }

      if (url.pathname === '/api/config') {
        json(res, 200, {
          root,
          contents: 'contents.md',
          toc: 'toc.yaml',
          booksDir,
          webLibrary: isWebLibrary,
          platform:
            process.platform === 'win32'
              ? 'windows'
              : process.platform === 'darwin'
                ? 'macos'
                : process.platform === 'linux'
                  ? 'linux'
                  : 'unknown',
        });
        return;
      }

      if (handleAiRoutes(routeCtx, req, res, url)) return;
      if (handleWebLibraryRoutes(routeCtx, req, res, url)) return;

      // the by-absolute-path endpoints read and write anywhere on the disk: they
      // answer loopback clients only. The server binds 127.0.0.1 by default, but
      // a forwarded/proxied port must not turn them into a network file API
      if (
        (url.pathname === '/api/anyfile' ||
          url.pathname === '/api/anybinary' ||
          url.pathname === '/api/anyraw' ||
          url.pathname === '/api/libraries' ||
          url.pathname.startsWith('/api/lib/') ||
          url.pathname === '/api/pandoc' ||
          url.pathname.startsWith('/api/pandoc/')) &&
        !isLoopback(req)
      ) {
        json(res, 403, { ok: false });
        return;
      }

      if (handlePandocRoutes(routeCtx, req, res, url)) return;
      if (handleGitRoutes(routeCtx, req, res, url)) return;
      if (handleLibraryRoutes(routeCtx, req, res, url)) return;
      if (handleBookRoutes(routeCtx, req, res, url)) return;

      if (viteMiddleware) {
        viteMiddleware(req, res, () => {
          res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
          res.end('Not found');
        });
        return;
      }

      // static files from dist (renderer build); '/' is index.html
      const rel = url.pathname === '/' ? 'index.html' : decodeURIComponent(url.pathname.slice(1));
      const p = safeJoin(distDir, rel);
      if (!p || !fs.existsSync(p) || fs.statSync(p).isDirectory()) {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Not found');
        return;
      }
      res.writeHead(200, { 'Content-Type': MIME[path.extname(p).toLowerCase()] || 'application/octet-stream' });
      fs.createReadStream(p).pipe(res);
    });

    server.listen(port, host, () => {
      if (!isWebLibrary && host !== '127.0.0.1' && host !== '::1' && host !== 'localhost') {
        console.warn(
          `matan-viewer: serving on ${host} — the /api/anyfile and /api/anybinary endpoints stay loopback-only, but the book file API is exposed to the network`
        );
      }
      const handle = { port: server.address().port, server };
      // Electron can repoint the file root at a book folder chosen by the user
      handle.setRoot = (newRoot) => {
        root = newRoot;
      };
      resolve(handle);
    });
  });
}

// direct run: `node server.js` — the dev-mode file API on 127.0.0.1:3110 (the
// renderer is served by vite on 3101 and proxies /api here) plus the dist preview
// once the renderer is built. NODE_ENV=production (or the --prod flag, which every
// shell can pass) runs the built app as one process: the static renderer from dist
// and the file API, on the host PORT and HOST give
const selfPath = path.resolve(fileURLToPath(import.meta.url));
const isDirect = process.argv[1] && path.resolve(process.argv[1]) === selfPath;
if (isDirect) {
  const projectDir = path.dirname(selfPath);
  const useVite = process.argv.includes('--vite');
  const isProd = process.env.NODE_ENV === 'production' || process.argv.includes('--prod');
  const isWeb = useVite || isProd;
  const portFlagIdx = process.argv.indexOf('--port');
  const cliPort = portFlagIdx >= 0 ? Number(process.argv[portFlagIdx + 1]) : 0;
  const libFlagIdx = process.argv.indexOf('--library');
  const cliLibrary = libFlagIdx >= 0 ? String(process.argv[libFlagIdx + 1] || '') : '';
  const libraryDir = cliLibrary
    ? path.resolve(cliLibrary)
    : process.env.MATAN_LIBRARY_DIR
      ? path.resolve(process.env.MATAN_LIBRARY_DIR)
      : path.resolve(projectDir, '..', 'library');
  const webLibrary =
    process.argv.includes('--web-library') ||
    process.env.MATAN_WEB_LIBRARY === '1' ||
    (isWeb && process.env.MATAN_WEB_LIBRARY !== '0' && fs.existsSync(libraryDir));

  const envPort =
    useVite &&
    process.env.PORT &&
    process.env.PORT === process.env.NGINX_PORT &&
    process.env.DEFAULT_APP_PORT
      ? Number(process.env.DEFAULT_APP_PORT)
      : Number(process.env.PORT);
  const listenPort = cliPort || envPort || (isWeb ? 3000 : 3110);
  Promise.resolve()
    .then(async () => {
      if (!useVite) return null;
      const { createServer } = await import('vite');
      const vite = await createServer({
        root: projectDir,
        server: { middlewareMode: true, hmr: false, allowedHosts: true },
        appType: 'spa',
      });
      return vite.middlewares;
    })
    .then((viteMiddleware) =>
      startServer({
        distDir: path.join(projectDir, 'dist'),
        root: process.env.MATAN_ROOT || path.resolve(projectDir, '..'),
        booksDir: process.env.MATAN_BOOKS || path.resolve(projectDir, '..', 'books'),
        libraryDir,
        webLibrary,
        port: listenPort,
        host: process.env.HOST || (isWeb ? '0.0.0.0' : '127.0.0.1'),
        viteMiddleware,
      })
    )
    .then(({ port }) => {
      const displayHost = process.env.HOST || (isWeb ? '0.0.0.0' : '127.0.0.1');
      const modeLabel = webLibrary ? ' [Web Library]' : '';
      console.log(`Matan Viewer server${modeLabel} on http://${displayHost}:${port}`);
    });
}
