import { spawn } from 'node:child_process';
import dns from 'node:dns/promises';
import fs from 'fs';
import http from 'http';
import net from 'node:net';
import path from 'path';
import { fileURLToPath } from 'url';
import { unzipSync } from 'fflate';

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
const MAX_BINARY_SLICE_BYTES = 512 * 1024;

function isEditableTextFile(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  if (TEXT_EDIT_EXTENSIONS.has(ext)) return true;
  const base = path.basename(filePath).toLowerCase();
  return TEXT_EDIT_BASENAMES.has(base);
}

function isBufferLikelyBinary(buf) {
  const checkLen = Math.min(buf.length, 4096);
  for (let i = 0; i < checkLen; i++) {
    if (buf[i] === 0) return true;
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

    const WEB_LIBRARY_DISABLED_PATHS = new Set([
      '/api/zip',
      '/api/books',
      '/api/booksdir',
      '/api/bookroot',
      '/api/bookremove',
      '/api/book',
      '/api/bookfile',
      '/api/bookbinary',
      '/api/bookimage',
      '/api/bookmd',
      '/api/anyfile',
      '/api/anybinary',
      '/api/file',
      '/api/openfiles',
      '/api/startupfile',
      '/api/demoasked',
      '/api/updatecheck',
      '/api/libraries',
      '/api/lib/tree',
      '/api/lib/search',
      '/api/lib/file',
      '/api/lib/binary',
      '/api/lib/open',
      '/api/lib/raw',
      '/api/anyraw',
    ]);

    const server = http.createServer((req, res) => {
      const url = new URL(req.url, 'http://127.0.0.1');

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
        });
        return;
      }

      const isLoopback = (r) =>
        ['127.0.0.1', '::1', '::ffff:127.0.0.1'].includes(r.socket.remoteAddress ?? '');

      if (url.pathname === '/api/ai/status' && req.method === 'GET') {
        const srv = resolveAiServerConfig();
        json(res, 200, {
          ok: true,
          proxyAvailable: true,
          hasServerKey: Boolean(srv.apiKey),
          defaultBaseUrl: srv.defaultBaseUrl,
          defaultModel: srv.defaultModel,
        });
        return;
      }

      if (url.pathname === '/api/ai/test' && req.method === 'POST') {
        readJson(req, DEFAULT_JSON_LIMIT).then(async (body) => {
          if (!body || body.__tooLarge) {
            json(res, body?.__tooLarge ? 413 : 400, { ok: false, code: 'invalid_request', message: 'Invalid request body' });
            return;
          }
          const srv = resolveAiServerConfig();
          const requestedUrl = String(body.baseUrl || srv.defaultBaseUrl || '').trim();
          const requestedModel = String(body.model || srv.defaultModel || '').trim();
          // loopback AI endpoints are allowed for requests that come from the
          // server machine itself (the owner's own Ollama / LM Studio), also in
          // the web library mode; remote requesters stay blocked from loopback
          const allowPrivateAndLoopback = isLoopback(req);
          const check = await validateAiUpstreamBaseUrl(requestedUrl, { allowPrivateAndLoopback });
          if (!check.ok) {
            json(res, check.code === 'unreachable' ? 502 : 400, {
              ok: false,
              code: check.code,
              message: check.message,
              hasServerKey: Boolean(srv.apiKey),
            });
            return;
          }
          if (!check.isLocal && !srv.apiKey) {
            json(res, 400, {
              ok: false,
              code: 'missing_key',
              message: 'MATAN_AI_API_KEY is not set on the server',
              hasServerKey: false,
              isLocal: false,
            });
            return;
          }

          const headers = { Accept: 'application/json' };
          if (srv.apiKey && (check.protocol === 'https:' || check.isLocal)) {
            headers.Authorization = `Bearer ${srv.apiKey}`;
          }
          const startedAt = Date.now();
          try {
            const upstream = await fetch(`${check.baseUrl}/models`, {
              method: 'GET',
              headers,
              redirect: 'manual',
              signal: AbortSignal.timeout(10000),
            });
            const latencyMs = Date.now() - startedAt;
            const contentType = String(upstream.headers.get('content-type') || '');
            if (upstream.status === 401 || upstream.status === 403) {
              json(res, 200, {
                ok: false,
                code: 'auth_error',
                message: `Provider rejected credentials (HTTP ${upstream.status})`,
                latencyMs,
                hasServerKey: Boolean(srv.apiKey),
                isLocal: check.isLocal,
              });
              return;
            }
            if (!upstream.ok) {
              json(res, 200, {
                ok: false,
                code: 'upstream_error',
                message: `Provider responded with HTTP ${upstream.status}`,
                latencyMs,
                hasServerKey: Boolean(srv.apiKey),
                isLocal: check.isLocal,
              });
              return;
            }
            if (!contentType.includes('json')) {
              json(res, 200, {
                ok: false,
                code: 'invalid_response',
                message: 'Provider did not return JSON (check the /v1 path in Base URL)',
                latencyMs,
                hasServerKey: Boolean(srv.apiKey),
                isLocal: check.isLocal,
              });
              return;
            }
            const data = await upstream.json().catch(() => null);
            const rawList = Array.isArray(data?.data) ? data.data : Array.isArray(data?.models) ? data.models : [];
            const models = rawList
              .map((m) => (typeof m?.id === 'string' ? m.id : typeof m?.name === 'string' ? m.name : ''))
              .filter(Boolean)
              .slice(0, 80);
            const modelFound = !requestedModel || models.length === 0 || models.includes(requestedModel);
            json(res, 200, {
              ok: true,
              latencyMs,
              modelsCount: rawList.length,
              models,
              modelFound,
              hasServerKey: Boolean(srv.apiKey),
              isLocal: check.isLocal,
            });
          } catch (err) {
            json(res, 200, {
              ok: false,
              code: 'unreachable',
              message: sanitizeAiErrorText(err?.message || 'Could not reach AI provider'),
              hasServerKey: Boolean(srv.apiKey),
              isLocal: check.isLocal,
            });
          }
        });
        return;
      }

      if (url.pathname === '/api/ai/chat' && req.method === 'POST') {
        // the larger limit leaves room for base64 image attachments
        readJson(req, EDIT_JSON_LIMIT).then(async (body) => {
          if (!body || body.__tooLarge) {
            json(res, body?.__tooLarge ? 413 : 400, { ok: false, code: 'invalid_request', message: 'Invalid request body' });
            return;
          }
          const srv = resolveAiServerConfig();
          const requestedUrl = String(body.baseUrl || srv.defaultBaseUrl || '').trim();
          const requestedModel = String(body.model || srv.defaultModel || '').trim();
          // loopback AI endpoints are allowed for requests that come from the
          // server machine itself (the owner's own Ollama / LM Studio), also in
          // the web library mode; remote requesters stay blocked from loopback
          const allowPrivateAndLoopback = isLoopback(req);
          const check = await validateAiUpstreamBaseUrl(requestedUrl, { allowPrivateAndLoopback });
          if (!check.ok) {
            json(res, check.code === 'unreachable' ? 502 : 400, {
              ok: false,
              code: check.code,
              message: check.message,
            });
            return;
          }
          if (!requestedModel) {
            json(res, 400, { ok: false, code: 'missing_model', message: 'Model name is not configured' });
            return;
          }
          if (!check.isLocal && !srv.apiKey) {
            json(res, 400, {
              ok: false,
              code: 'missing_key',
              message: 'MATAN_AI_API_KEY is not set on the server',
            });
            return;
          }

          const rawMessages = Array.isArray(body.messages) ? body.messages : [];
          const messages = rawMessages
            .slice(-40)
            .filter(
              (m) =>
                m &&
                (m.role === 'system' || m.role === 'user' || m.role === 'assistant') &&
                (typeof m.content === 'string'
                  ? m.content.trim().length > 0
                  : Array.isArray(m.content) && m.content.length > 0)
            )
            .map((m) => ({
              role: m.role,
              // plain text is capped; part arrays (text + image_url) pass through
              content:
                typeof m.content === 'string' ? m.content.slice(0, 140000) : m.content,
            }));
          if (!messages.length) {
            json(res, 400, { ok: false, code: 'invalid_request', message: 'Messages array is empty' });
            return;
          }

          const rawTemp = Number(body.temperature);
          const temperature = Number.isFinite(rawTemp) ? Math.max(0, Math.min(1.5, rawTemp)) : 0.3;
          const rawMaxTokens = Number(body.maxTokens);
          // 0 means Auto (let the upstream model pick its own output cap);
          // positive values are clamped up to 32768 so reasoning models have headroom
          const hasExplicitMaxTokens = rawMaxTokens !== 0;
          const maxTokens =
            hasExplicitMaxTokens && Number.isFinite(rawMaxTokens)
              ? Math.max(64, Math.min(32768, Math.round(rawMaxTokens)))
              : 8192;
          const rawEffort = String(body.reasoningEffort || '').trim().toLowerCase();
          const reasoningEffort =
            rawEffort === 'low' || rawEffort === 'medium' || rawEffort === 'high' ? rawEffort : '';

          const wantsStream = body.stream === true;
          const headers = {
            'Content-Type': 'application/json',
            Accept: wantsStream ? 'text/event-stream' : 'application/json',
          };
          if (srv.apiKey && (check.protocol === 'https:' || check.isLocal)) {
            headers.Authorization = `Bearer ${srv.apiKey}`;
          }

          const upstreamPayload = {
            model: requestedModel,
            messages,
            temperature,
            ...(hasExplicitMaxTokens ? { max_tokens: maxTokens } : {}),
            ...(reasoningEffort ? { reasoning_effort: reasoningEffort } : {}),
            ...(wantsStream ? { stream: true } : {}),
          };

          try {
            // streaming: the upstream SSE body is piped through as it arrives;
            // a client disconnect aborts the upstream generation, and a missing
            // response head within 45s counts as a timeout
            const upstreamController = new AbortController();
            const connectTimer = setTimeout(() => upstreamController.abort(), 45000);
            res.on('close', () => {
              clearTimeout(connectTimer);
              if (!res.writableFinished) upstreamController.abort();
            });
            const upstream = await fetch(`${check.baseUrl}/chat/completions`, {
              method: 'POST',
              headers,
              body: JSON.stringify(upstreamPayload),
              redirect: 'manual',
              signal: wantsStream ? upstreamController.signal : AbortSignal.timeout(120000),
            });
            clearTimeout(connectTimer);
            const contentType = String(upstream.headers.get('content-type') || '');
            if (upstream.status === 401 || upstream.status === 403) {
              json(res, 502, {
                ok: false,
                code: 'auth_error',
                message: `Provider rejected credentials (HTTP ${upstream.status})`,
              });
              return;
            }
            if (upstream.status === 429) {
              json(res, 429, {
                ok: false,
                code: 'rate_limited',
                message: 'Provider rate limit exceeded',
              });
              return;
            }
            if (!upstream.ok) {
              let detail = `HTTP ${upstream.status}`;
              if (contentType.includes('json')) {
                const errData = await upstream.json().catch(() => null);
                const msg = errData?.error?.message || errData?.message;
                if (typeof msg === 'string' && msg.trim()) detail = sanitizeAiErrorText(msg);
              }
              json(res, 502, {
                ok: false,
                code: upstream.status === 404 ? 'not_found' : 'upstream_error',
                message: detail,
              });
              return;
            }
            if (wantsStream && !contentType.includes('json')) {
              // SSE passthrough: the OpenAI-style stream is forwarded byte for
              // byte; the renderer parses the data lines itself
              res.writeHead(200, {
                'Content-Type': 'text/event-stream; charset=utf-8',
                'Cache-Control': 'no-cache, no-transform',
                Connection: 'keep-alive',
              });
              try {
                for await (const chunk of upstream.body) {
                  res.write(chunk);
                }
              } catch {
                // the client went away or the upstream broke mid-stream
              }
              res.end();
              return;
            }
            if (!contentType.includes('json')) {
              json(res, 502, {
                ok: false,
                code: 'invalid_response',
                message: 'Provider returned non-JSON response (check Base URL)',
              });
              return;
            }
            const data = await upstream.json().catch(() => null);
            const rawContent = extractChatContent(data);
            const rawReasoning = extractChatReasoning(data);
            const content = rawContent || rawReasoning;
            if (!content) {
              json(res, 502, {
                ok: false,
                code: 'empty_response',
                message: 'Provider returned an empty response',
              });
              return;
            }
            json(res, 200, {
              ok: true,
              content,
              ...(rawContent && rawReasoning ? { reasoning: rawReasoning } : {}),
              model: typeof data?.model === 'string' && data.model ? data.model : requestedModel,
              usage: data?.usage ?? null,
            });
          } catch (err) {
            const isTimeout = err && (err.name === 'TimeoutError' || err.name === 'AbortError');
            json(res, 502, {
              ok: false,
              code: isTimeout ? 'timeout' : 'unreachable',
              message: isTimeout ? 'AI provider request timed out' : sanitizeAiErrorText(err?.message || 'Could not reach AI provider'),
            });
          }
        });
        return;
      }

      if (url.pathname === '/api/library' && req.method === 'GET') {
        if (!isWebLibrary) {
          json(res, 404, { ok: false, message: 'web library mode is not active' });
          return;
        }
        json(res, 200, listLibraryBooks(libraryDir, coverCache));
        return;
      }

      if (url.pathname === '/api/library/book' && req.method === 'GET') {
        if (!isWebLibrary) {
          json(res, 404, { ok: false, message: 'web library mode is not active' });
          return;
        }
        const id = url.searchParams.get('id') || '';
        if (!isValidLibraryId(id)) {
          json(res, 400, { ok: false, message: 'invalid book id' });
          return;
        }
        const zipPath = resolveLibraryZipPath(libraryDir, id);
        if (!zipPath) {
          json(res, 404, { ok: false, message: 'book not found' });
          return;
        }
        try {
          const st = fs.statSync(zipPath);
          res.writeHead(200, {
            'Content-Type': 'application/zip',
            'Content-Length': String(st.size),
            'Cache-Control': 'public, max-age=60',
          });
          fs.createReadStream(zipPath).pipe(res);
        } catch {
          json(res, 404, { ok: false, message: 'book not readable' });
        }
        return;
      }

      if (url.pathname === '/api/library/cover' && req.method === 'GET') {
        if (!isWebLibrary) {
          json(res, 404, { ok: false, message: 'web library mode is not active' });
          return;
        }
        const id = url.searchParams.get('id') || '';
        if (!isValidLibraryId(id)) {
          json(res, 400, { ok: false, message: 'invalid book id' });
          return;
        }
        const zipPath = resolveLibraryZipPath(libraryDir, id);
        if (!zipPath) {
          json(res, 404, { ok: false, message: 'book not found' });
          return;
        }
        const base = path.resolve(libraryDir);
        let metaYaml = '';
        for (const ext of ['.yaml', '.yml']) {
          const yc = safeJoin(base, `${id}${ext}`);
          if (yc && fs.existsSync(yc)) {
            try {
              metaYaml = fs.readFileSync(yc, 'utf8');
              break;
            } catch {
              // ignore
            }
          }
        }
        const cover = extractLibraryCover(zipPath, metaYaml, coverCache);
        if (!cover) {
          res.writeHead(404);
          res.end();
          return;
        }
        res.writeHead(200, {
          'Content-Type': cover.mime,
          'Content-Length': String(cover.bytes.length),
          'Cache-Control': 'public, max-age=300',
        });
        res.end(cover.bytes);
        return;
      }

      if (isWebLibrary && WEB_LIBRARY_DISABLED_PATHS.has(url.pathname)) {
        json(res, 403, { ok: false, message: 'disabled in web library mode' });
        return;
      }

      // the by-absolute-path endpoints read and write anywhere on the disk: they
      // answer loopback clients only. The server binds 127.0.0.1 by default, but
      // a forwarded/proxied port must not turn them into a network file API
      if (
        (url.pathname === '/api/anyfile' ||
          url.pathname === '/api/anybinary' ||
          url.pathname === '/api/anyraw' ||
          url.pathname === '/api/libraries' ||
          url.pathname.startsWith('/api/lib/')) &&
        !isLoopback(req)
      ) {
        json(res, 403, { ok: false });
        return;
      }

      if (url.pathname === '/api/libraries') {
        if (req.method === 'GET') {
          json(res, 200, readLibrariesList(readSettings));
          return;
        }
        if (req.method === 'POST') {
          readJson(req, DEFAULT_JSON_LIMIT).then((body) => {
            if (!body || body.__tooLarge) {
              json(res, body?.__tooLarge ? 413 : 400, { ok: false, message: 'invalid request' });
              return;
            }
            const rawPath = String(body.path || '').trim();
            if (!rawPath || !isDirExists(rawPath)) {
              json(res, 400, { ok: false, message: 'directory does not exist' });
              return;
            }
            const resolved = path.resolve(rawPath);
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
              });
              return;
            }
            const name = String(body.name || '').trim() || path.basename(resolved) || resolved;
            const id = `lib-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
            const entry = { id, name, path: resolved, addedAt: Date.now() };
            settings.libraries = [...existing, entry];
            writeSettings(settings);
            json(res, 200, {
              ok: true,
              library: { ...entry, exists: true },
              libraries: readLibrariesList(readSettings),
            });
          });
          return;
        }
        if (req.method === 'PATCH') {
          readJson(req, DEFAULT_JSON_LIMIT).then((body) => {
            if (!body || body.__tooLarge || !body.id) {
              json(res, 400, { ok: false, message: 'invalid request' });
              return;
            }
            const settings = readSettings();
            const list = Array.isArray(settings.libraries) ? settings.libraries : [];
            const idx = list.findIndex((item) => item && item.id === body.id);
            if (idx < 0) {
              json(res, 404, { ok: false, message: 'library not found' });
              return;
            }
            const next = { ...list[idx] };
            if (typeof body.name === 'string' && body.name.trim()) {
              next.name = body.name.trim();
            }
            if (typeof body.path === 'string' && body.path.trim()) {
              if (!isDirExists(body.path.trim())) {
                json(res, 400, { ok: false, message: 'directory does not exist' });
                return;
              }
              next.path = path.resolve(body.path.trim());
            }
            list[idx] = next;
            settings.libraries = list;
            writeSettings(settings);
            json(res, 200, { ok: true, libraries: readLibrariesList(readSettings) });
          });
          return;
        }
        if (req.method === 'DELETE') {
          const id = url.searchParams.get('id') || '';
          const settings = readSettings();
          const list = Array.isArray(settings.libraries) ? settings.libraries : [];
          settings.libraries = list.filter((item) => item && item.id !== id);
          writeSettings(settings);
          json(res, 200, { ok: true, libraries: readLibrariesList(readSettings) });
          return;
        }
        json(res, 405, { ok: false });
        return;
      }

      if (url.pathname === '/api/lib/tree' && req.method === 'GET') {
        const id = url.searchParams.get('id') || '';
        const dir = url.searchParams.get('dir') || '';
        const lib = readLibrariesList(readSettings).find((item) => item.id === id);
        if (!lib) {
          json(res, 404, { ok: false, nodes: [], truncated: false, totalFiles: 0 });
          return;
        }
        const out = scanLibraryDir(lib.path, dir);
        // the root listing also carries the library-wide file count for the badge
        if (!String(dir).replace(/\\/g, '/').replace(/^\/+/, '')) {
          out.totalFiles = countLibraryFiles(lib.path);
        }
        json(res, 200, out);
        return;
      }

      if (url.pathname === '/api/lib/search' && req.method === 'GET') {
        const id = url.searchParams.get('id') || '';
        const q = url.searchParams.get('q') || '';
        const lib = readLibrariesList(readSettings).find((item) => item.id === id);
        if (!lib) {
          json(res, 404, { ok: false, matches: [], total: 0, truncated: false });
          return;
        }
        json(res, 200, searchLibrary(lib.path, q));
        return;
      }

      if (url.pathname === '/api/lib/file') {
        if (req.method === 'GET') {
          const id = url.searchParams.get('id') || '';
          const rel = url.searchParams.get('path') || '';
          const lib = readLibrariesList(readSettings).find((item) => item.id === id);
          if (!lib) {
            json(res, 404, { ok: false });
            return;
          }
          const abs = resolveLibraryFileSafe(lib.path, rel);
          if (!abs || !fs.existsSync(abs) || fs.statSync(abs).isDirectory()) {
            json(res, 404, { ok: false });
            return;
          }
          try {
            const st = fs.statSync(abs);
            const readLen = Math.min(st.size, MAX_TEXT_READ_BYTES);
            const buf = Buffer.alloc(readLen);
            if (readLen > 0) {
              const fd = fs.openSync(abs, 'r');
              try {
                fs.readSync(fd, buf, 0, readLen, 0);
              } finally {
                fs.closeSync(fd);
              }
            }
            const isBinary = isBufferLikelyBinary(buf);
            if (isBinary) {
              json(res, 200, { ok: true, isBinary: true, content: '', size: st.size, mtimeMs: st.mtimeMs });
              return;
            }
            json(res, 200, {
              ok: true,
              isBinary: false,
              content: buf.toString('utf-8'),
              size: st.size,
              mtimeMs: st.mtimeMs,
              truncated: st.size > MAX_TEXT_READ_BYTES,
            });
          } catch {
            json(res, 500, { ok: false });
          }
          return;
        }
        if (req.method === 'PUT') {
          readJson(req, EDIT_JSON_LIMIT).then((body) => {
            if (!body || body.__tooLarge) {
              json(res, body?.__tooLarge ? 413 : 400, { ok: false });
              return;
            }
            const lib = readLibrariesList(readSettings).find((item) => item.id === body.id);
            if (!lib) {
              json(res, 404, { ok: false });
              return;
            }
            const rel = String(body.path || '');
            if (!rel || !isEditableTextFile(rel)) {
              json(res, 403, { ok: false, message: 'file type is read-only' });
              return;
            }
            const abs = resolveLibraryFileSafe(lib.path, rel);
            if (!abs) {
              json(res, 403, { ok: false });
              return;
            }
            try {
              // the «new file» action must never clobber an existing file
              if (body.createOnly && fs.existsSync(abs)) {
                json(res, 409, { ok: false, message: 'file already exists' });
                return;
              }
              fs.mkdirSync(path.dirname(abs), { recursive: true });
              fs.writeFileSync(abs, typeof body.content === 'string' ? body.content : '', 'utf-8');
              const st = fs.statSync(abs);
              json(res, 200, { ok: true, size: st.size, mtimeMs: st.mtimeMs });
            } catch {
              json(res, 500, { ok: false });
            }
          });
          return;
        }
        json(res, 405, { ok: false });
        return;
      }

      if (url.pathname === '/api/lib/binary' && req.method === 'GET') {
        const id = url.searchParams.get('id') || '';
        const rel = url.searchParams.get('path') || '';
        const lib = readLibrariesList(readSettings).find((item) => item.id === id);
        if (!lib) {
          json(res, 404, { ok: false });
          return;
        }
        const abs = resolveLibraryFileSafe(lib.path, rel);
        if (!abs || !fs.existsSync(abs) || fs.statSync(abs).isDirectory()) {
          json(res, 404, { ok: false });
          return;
        }
        const offset = Number(url.searchParams.get('offset') || 0);
        const length = Number(url.searchParams.get('length') || MAX_BINARY_SLICE_BYTES);
        try {
          json(res, 200, readFileSliceBase64(abs, offset, length));
        } catch {
          json(res, 500, { ok: false });
        }
        return;
      }

      if (url.pathname === '/api/lib/raw' && req.method === 'GET') {
        const id = url.searchParams.get('id') || '';
        const rel = url.searchParams.get('path') || '';
        const lib = readLibrariesList(readSettings).find((item) => item.id === id);
        if (!lib) {
          json(res, 404, { ok: false });
          return;
        }
        const abs = resolveLibraryFileSafe(lib.path, rel);
        if (!abs || !fs.existsSync(abs) || fs.statSync(abs).isDirectory()) {
          json(res, 404, { ok: false });
          return;
        }
        const ext = path.extname(abs).toLowerCase();
        const mime = IMAGE_MIME_MAP.get(ext);
        if (!mime) {
          json(res, 415, { ok: false });
          return;
        }
        try {
          const buf = fs.readFileSync(abs);
          res.writeHead(200, {
            'Content-Type': mime,
            'Content-Length': String(buf.length),
            'X-Content-Type-Options': 'nosniff',
            'Content-Security-Policy': "default-src 'none'; img-src data:; style-src 'unsafe-inline'; sandbox",
          });
          res.end(buf);
        } catch {
          json(res, 500, { ok: false });
        }
        return;
      }

      // create a folder inside a library (the tree's «new folder» action):
      // the parent must exist and the name must be free, nothing is overwritten
      if (url.pathname === '/api/lib/mkdir' && req.method === 'POST') {
        readJson(req, DEFAULT_JSON_LIMIT).then((body) => {
          if (!body || body.__tooLarge) {
            json(res, body?.__tooLarge ? 413 : 400, { ok: false, code: 'invalid_request', message: 'Invalid request body' });
            return;
          }
          const lib = readLibrariesList(readSettings).find((item) => item.id === body.id);
          if (!lib) {
            json(res, 404, { ok: false });
            return;
          }
          const abs = resolveLibraryFileSafe(lib.path, String(body.dir || ''));
          if (!abs) {
            json(res, 403, { ok: false });
            return;
          }
          try {
            if (fs.existsSync(abs)) {
              json(res, 409, { ok: false, message: 'folder already exists' });
              return;
            }
            fs.mkdirSync(abs);
            json(res, 200, { ok: true });
          } catch {
            json(res, 500, { ok: false });
          }
        });
        return;
      }

      // rename a library entry (file or folder): the new name lives in the same
      // folder, the target name must be free, nothing is overwritten
      if (url.pathname === '/api/lib/rename' && req.method === 'POST') {
        readJson(req, DEFAULT_JSON_LIMIT).then((body) => {
          if (!body || body.__tooLarge) {
            json(res, body?.__tooLarge ? 413 : 400, { ok: false, code: 'invalid_request', message: 'Invalid request body' });
            return;
          }
          const lib = readLibrariesList(readSettings).find((item) => item.id === body.id);
          if (!lib) {
            json(res, 404, { ok: false });
            return;
          }
          const from = String(body.from || '');
          const name = String(body.name || '').trim();
          if (!from || !name || name.includes('/') || name.includes('\\')) {
            json(res, 400, { ok: false, message: 'invalid name' });
            return;
          }
          const srcAbs = resolveLibraryFileSafe(lib.path, from);
          if (!srcAbs || !fs.existsSync(srcAbs)) {
            json(res, 404, { ok: false });
            return;
          }
          const relFrom = from.replace(/\\/g, '/').replace(/^\/+/, '');
          const slash = relFrom.lastIndexOf('/');
          const parentRel = slash > 0 ? relFrom.slice(0, slash) : '';
          const toRel = parentRel ? `${parentRel}/${name}` : name;
          if (toRel === relFrom) {
            json(res, 409, { ok: false, message: 'same name' });
            return;
          }
          const dstAbs = resolveLibraryFileSafe(lib.path, toRel);
          if (!dstAbs || fs.existsSync(dstAbs)) {
            json(res, 409, { ok: false, message: 'target already exists' });
            return;
          }
          try {
            fs.renameSync(srcAbs, dstAbs);
            json(res, 200, { ok: true, to: toRel });
          } catch {
            json(res, 500, { ok: false });
          }
        });
        return;
      }

      // move a library entry (file or folder) into another folder: the target
      // folder must exist, the landing path must be free, a folder never lands
      // inside its own subtree
      if (url.pathname === '/api/lib/move' && req.method === 'POST') {
        readJson(req, DEFAULT_JSON_LIMIT).then((body) => {
          if (!body || body.__tooLarge) {
            json(res, body?.__tooLarge ? 413 : 400, { ok: false, code: 'invalid_request', message: 'Invalid request body' });
            return;
          }
          const lib = readLibrariesList(readSettings).find((item) => item.id === body.id);
          if (!lib) {
            json(res, 404, { ok: false });
            return;
          }
          const from = String(body.from || '');
          const dir = String(body.dir || '').replace(/\\/g, '/').replace(/^\/+/, '');
          if (!from) {
            json(res, 400, { ok: false, message: 'invalid path' });
            return;
          }
          const relFrom = from.replace(/\\/g, '/').replace(/^\/+/, '');
          const srcAbs = resolveLibraryFileSafe(lib.path, relFrom);
          if (!srcAbs || !fs.existsSync(srcAbs)) {
            json(res, 404, { ok: false });
            return;
          }
          const dirAbs = dir ? resolveLibraryFileSafe(lib.path, dir) : resolveLibraryFileSafe(lib.path, '.');
          if (!dirAbs || !fs.existsSync(dirAbs) || !fs.statSync(dirAbs).isDirectory()) {
            json(res, 400, { ok: false, message: 'target folder is missing' });
            return;
          }
          const base = relFrom.split('/').pop();
          const toRel = dir ? `${dir}/${base}` : base;
          if (toRel === relFrom) {
            json(res, 409, { ok: false, message: 'same location' });
            return;
          }
          if (fs.statSync(srcAbs).isDirectory() && toRel.startsWith(relFrom + '/')) {
            json(res, 400, { ok: false, message: 'cannot move a folder into itself' });
            return;
          }
          const dstAbs = resolveLibraryFileSafe(lib.path, toRel);
          if (!dstAbs || fs.existsSync(dstAbs)) {
            json(res, 409, { ok: false, message: 'target already exists' });
            return;
          }
          try {
            fs.renameSync(srcAbs, dstAbs);
            json(res, 200, { ok: true, to: toRel });
          } catch {
            json(res, 500, { ok: false });
          }
        });
        return;
      }

      // delete a library file: the file is removed from disk for good; folders
      // are not deletable through this endpoint
      if (url.pathname === '/api/lib/delete' && req.method === 'POST') {
        readJson(req, DEFAULT_JSON_LIMIT).then((body) => {
          if (!body || body.__tooLarge) {
            json(res, body?.__tooLarge ? 413 : 400, { ok: false, code: 'invalid_request', message: 'Invalid request body' });
            return;
          }
          const lib = readLibrariesList(readSettings).find((item) => item.id === body.id);
          if (!lib) {
            json(res, 404, { ok: false });
            return;
          }
          const from = String(body.from || '');
          if (!from) {
            json(res, 400, { ok: false, message: 'invalid path' });
            return;
          }
          const abs = resolveLibraryFileSafe(lib.path, from);
          if (!abs || !fs.existsSync(abs) || fs.statSync(abs).isDirectory()) {
            json(res, 404, { ok: false });
            return;
          }
          try {
            fs.rmSync(abs);
            json(res, 200, { ok: true });
          } catch {
            json(res, 500, { ok: false });
          }
        });
        return;
      }

      // open a library folder in the system file manager (the server runs on the
      // machine that holds the files, like the desktop reveal command)
      if (url.pathname === '/api/lib/open' && req.method === 'GET') {
        const id = url.searchParams.get('id') || '';
        const dir = url.searchParams.get('dir') || '';
        const lib = readLibrariesList(readSettings).find((item) => item.id === id);
        if (!lib) {
          json(res, 404, { ok: false });
          return;
        }
        const abs = resolveLibraryFileSafe(lib.path, dir || '.');
        if (!abs || !fs.existsSync(abs) || !fs.statSync(abs).isDirectory()) {
          json(res, 404, { ok: false });
          return;
        }
        const spawned = (() => {
          if (process.platform === 'win32') return spawn('explorer', [abs]);
          if (process.platform === 'darwin') return spawn('open', [abs]);
          return spawn('xdg-open', [abs]);
        })();
        spawned.on('error', () => {});
        spawned.unref();
        json(res, 200, { ok: true });
        return;
      }

      if (url.pathname === '/api/anyraw' && req.method === 'GET') {
        const p = url.searchParams.get('path') || '';
        if (!p || !fs.existsSync(p) || fs.statSync(p).isDirectory()) {
          json(res, 404, { ok: false });
          return;
        }
        const ext = path.extname(p).toLowerCase();
        const mime = IMAGE_MIME_MAP.get(ext);
        if (!mime) {
          json(res, 415, { ok: false });
          return;
        }
        try {
          const buf = fs.readFileSync(p);
          res.writeHead(200, {
            'Content-Type': mime,
            'Content-Length': String(buf.length),
            'X-Content-Type-Options': 'nosniff',
            'Content-Security-Policy': "default-src 'none'; img-src data:; style-src 'unsafe-inline'; sandbox",
          });
          res.end(buf);
        } catch {
          json(res, 500, { ok: false });
        }
        return;
      }

      // the archive of a branch: codeload.github.com answers without the CORS
      // header for the app origin, so a webview fetch is blocked and the dev mode
      // downloads the archive here (node has no CORS). The host is fixed, so the
      // endpoint never turns into a general fetch proxy
      if (url.pathname === '/api/zip' && req.method === 'GET') {
        const target = url.searchParams.get('url') || '';
        let host = '';
        try {
          host = new URL(target).host;
        } catch {
          host = '';
        }
        if (host !== 'codeload.github.com' && host !== 'api.github.com' && host !== 'raw.githubusercontent.com') {
          json(res, 400, { ok: false, message: 'недопустимый адрес архива' });
          return;
        }
        fetch(target)
          .then(async (up) => {
            if (!up.ok) {
              json(res, 502, { ok: false, message: `архив не загружен (HTTP ${up.status})` });
              return;
            }
            const buf = Buffer.from(await up.arrayBuffer());
            res.writeHead(200, { 'Content-Type': 'application/octet-stream', 'Content-Length': String(buf.length) });
            res.end(buf);
          })
          .catch((e) => json(res, 502, { ok: false, message: String(e) }));
        return;
      }

      // the books library: subfolders of the library folder with the book marker,
      // plus the current book when it lives outside the library
      if (url.pathname === '/api/books') {
        json(res, 200, listBooks());
        return;
      }

      if (url.pathname === '/api/booksdir' && req.method === 'POST') {
        readJson(req).then((body) => {
          const dir = (body && body.path) || '';
          if (!dir) {
            json(res, 400, { ok: false, message: 'папка книг не указана' });
            return;
          }
          try {
            fs.mkdirSync(dir, { recursive: true });
            booksDir = dir;
            const settings = readSettings();
            settings.booksDir = dir;
            writeSettings(settings);
            json(res, 200, { ok: true, root: dir });
          } catch (e) {
            json(res, 400, { ok: false, message: String(e) });
          }
        });
        return;
      }

      // the version of the app in dev mode: the version field of package.json,
      // the same source the Tauri package info uses
      if (url.pathname === '/api/version') {
        json(res, 200, { version: appVersion() });
        return;
      }

      // update check: the time of the last version check (unix ms), the same single
      // key as settings.json of the app
      if (url.pathname === '/api/updatecheck') {
        if (req.method === 'GET') {
          json(res, 200, { at: Number(readSettings().updateCheckAt) || 0 });
          return;
        }
        if (req.method === 'POST') {
          readJson(req).then((body) => {
            const settings = readSettings();
            settings.updateCheckAt = Number(body && body.at) || 0;
            writeSettings(settings);
            json(res, 200, { at: settings.updateCheckAt });
          });
          return;
        }
      }

      // first launch: has the reader already been asked to download the demo books,
      // the same single key as the settings.json of the app
      if (url.pathname === '/api/demoasked') {
        if (req.method === 'GET') {
          json(res, 200, { asked: readSettings().demoAsked === true });
          return;
        }
        if (req.method === 'POST') {
          readJson(req).then((body) => {
            const settings = readSettings();
            settings.demoAsked = body && body.asked === true;
            writeSettings(settings);
            json(res, 200, { asked: settings.demoAsked });
          });
          return;
        }
      }

      // take a book out of the library list: the files on disk stay, the entry
      // goes into removedBooks and the remembered book is dropped, same behavior
      // as the app's remove_book
      if (url.pathname === '/api/bookremove' && req.method === 'POST') {
        readJson(req).then((body) => {
          const book = bookBase((body && body.root) || '');
          if (!book) {
            json(res, 400, { ok: false, message: 'книга не указана' });
            return;
          }
          const settings = readSettings();
          const removed = settings.removedBooks || [];
          if (!removed.includes(book)) removed.push(book);
          settings.removedBooks = removed;
          settings.knownBooks = (settings.knownBooks || []).filter((dir) => dir !== book);
          writeSettings(settings);
          json(res, 200, listBooks());
        });
        return;
      }


      // just downloaded); the folder is normalized by bookBase as in the app
      if (url.pathname === '/api/bookroot' && req.method === 'POST') {
        readJson(req).then((body) => {
          const book = bookBase((body && body.root) || '');
          if (!book) {
            json(res, 400, { ok: false, message: 'не папка книги' });
            return;
          }
          root = book;
          const settings = readSettings();
          settings.bookRoot = book;
          // opening a book that was taken out of the list brings it back: the
          // removal covers the list, not the files
          settings.removedBooks = (settings.removedBooks || []).filter((dir) => dir !== book);
          writeSettings(settings);
          remember(book);
          json(res, 200, { ok: true, root: book });
        });
        return;
      }

      // write a downloaded book into the library: booksDir/<name>/<file>, the layout
      // the renderer's paths expect (the markdown, the cover, the images)
      if (url.pathname === '/api/book' && req.method === 'POST') {
        readJson(req, BOOK_JSON_LIMIT).then((body) => {
          if (body && body.__tooLarge) {
            json(res, 413, { ok: false, message: 'payload too large' });
            return;
          }
          if (!booksDir) {
            json(res, 400, { ok: false, message: 'папка книг не указана' });
            return;
          }
          const name = sanitizeName(body && body.name);
          if (!name) {
            json(res, 400, { ok: false, message: 'имя книги не подходит для папки' });
            return;
          }
          const base = path.join(booksDir, name);
          let written = 0;
          for (const file of (body && body.files) || []) {
            const target = safeJoin(base, file.path);
            if (!target) {
              json(res, 400, { ok: false, message: 'файл вне книги: ' + file.path });
              return;
            }
            fs.mkdirSync(path.dirname(target), { recursive: true });
            // a base64 file (an image, the cover) is decoded, text files are written as they are
            const bytes = file.encoding === 'base64' ? Buffer.from(file.content, 'base64') : file.content;
            fs.writeFileSync(target, bytes);
            written += 1;
          }
          const settings = readSettings();
          if (Array.isArray(settings.removedBooks) && settings.removedBooks.includes(base)) {
            settings.removedBooks = settings.removedBooks.filter((dir) => dir !== base);
            writeSettings(settings);
          }
          json(res, 200, { ok: true, root: base, name, written });
        });
        return;
      }

      // the start screen reads and updates metadata (title, chapter count, cover, book.yaml)
      // of any book in the library, not only the opened one, so the book folder is per call
      if (url.pathname === '/api/bookfile') {
        if (req.method === 'PUT') {
          readJson(req, EDIT_JSON_LIMIT).then((body) => {
            if (!body || body.__tooLarge) {
              json(res, body?.__tooLarge ? 413 : 400, { ok: false });
              return;
            }
            const dir = bookBase(String(body.root || ''));
            const rel = String(body.path || '');
            const ext = path.extname(rel).toLowerCase();
            const allowedExt = new Set(['.yaml', '.yml', '.md', '.markdown', '.txt']);
            const p = dir && allowedExt.has(ext) ? safeJoin(dir, rel) : null;
            if (!p) {
              json(res, 400, { ok: false });
              return;
            }
            fs.mkdirSync(path.dirname(p), { recursive: true });
            fs.writeFileSync(p, String(body.content ?? ''), 'utf8');
            const st = fs.statSync(p);
            json(res, 200, { ok: true, size: st.size, mtimeMs: st.mtimeMs });
          });
          return;
        }
        const dir = bookBase(url.searchParams.get('root') || '');
        const p = dir ? safeJoin(dir, url.searchParams.get('path') || '') : null;
        if (!p || !fs.existsSync(p) || fs.statSync(p).isDirectory()) {
          json(res, 200, { ok: false });
          return;
        }
        const st = fs.statSync(p);
        json(res, 200, { ok: true, content: fs.readFileSync(p, 'utf-8'), size: st.size, mtimeMs: st.mtimeMs });
        return;
      }

      if (url.pathname === '/api/bookbinary') {
        const dir = bookBase(url.searchParams.get('root') || '');
        const p = dir ? safeJoin(dir, url.searchParams.get('path') || '') : null;
        const found = p && fs.existsSync(p) && !fs.statSync(p).isDirectory();
        json(res, 200, found
          ? { ok: true, content: fs.readFileSync(p).toString('base64'), size: fs.statSync(p).size }
          : { ok: false });
        return;
      }

      if (url.pathname === '/api/bookimage' && req.method === 'POST') {
        readJson(req, EDIT_JSON_LIMIT).then((body) => {
          if (!body || body.__tooLarge) {
            json(res, body?.__tooLarge ? 413 : 400, { ok: false, message: 'payload too large' });
            return;
          }
          // the image lands in the images/ folder that matches its target: for a
          // library file that is the folder holding the file, otherwise the open
          // book's folder
          const libId = String(body.libraryId || '');
          let base = null;
          if (libId) {
            const lib = readLibrariesList(readSettings).find((item) => item.id === libId);
            if (lib) base = resolveLibraryFileSafe(lib.path, String(body.dir || '') || '.');
          }
          if (!base || !fs.existsSync(base) || !fs.statSync(base).isDirectory()) {
            base = bookBase(root) || root;
          }
          if (!base || !fs.existsSync(base)) {
            json(res, 400, { ok: false, message: 'папка книги не найдена' });
            return;
          }
          const rawName = String(body.filename || 'image.png');
          const ext = path.extname(rawName).toLowerCase();
          const allowedExt = new Set(['.png', '.jpg', '.jpeg', '.gif', '.webp', '.svg']);
          if (!allowedExt.has(ext)) {
            json(res, 400, { ok: false, message: 'неподдерживаемый формат изображения' });
            return;
          }
          const rawStem = path.basename(rawName, ext);
          const cleanedStem = sanitizeName(rawStem)
            .replace(/[^a-zA-Zа-яА-ЯёЁ0-9_-]/g, '-')
            .replace(/^-+|-+$/g, '');
          const stem = cleanedStem || 'image';

          const rawContent = String(body.content || '');
          const base64Part = rawContent.includes(';base64,') ? rawContent.split(';base64,')[1] : rawContent;
          const bytes = Buffer.from(base64Part.trim(), 'base64');
          if (!bytes.length) {
            json(res, 400, { ok: false, message: 'пустое изображение' });
            return;
          }

          const imagesDir = path.join(base, 'images');
          fs.mkdirSync(imagesDir, { recursive: true });
          let candidate = `${stem}${ext}`;
          let idx = 2;
          while (fs.existsSync(path.join(imagesDir, candidate)) && idx < 1000) {
            candidate = `${stem}-${idx}${ext}`;
            idx += 1;
          }
          const rel = `images/${candidate}`;
          const target = safeJoin(base, rel);
          if (!target) {
            json(res, 400, { ok: false, message: 'недопустимый путь' });
            return;
          }
          fs.writeFileSync(target, bytes);
          json(res, 200, { ok: true, path: rel, name: candidate, size: bytes.length });
        });
        return;
      }

      // the markdown files of the opened book (book-relative paths, sorted): the
      // renderer builds the book-wide search and cross-reference corpus over every
      // markdown file in the folder and its subfolders, not only top-level chapters
      if (url.pathname === '/api/bookmd') {
        const base = bookBase(root);
        const files = [];
        if (base && fs.existsSync(base)) {
          collectMarkdownFiles(base, base, files);
          files.sort();
        }
        json(res, 200, files);
        return;
      }

      // a binary file by its absolute path (the book archive): the bytes as base64,
      if (url.pathname === '/api/anybinary') {
        const p = url.searchParams.get('path') || '';
        const found = p && fs.existsSync(p) && !fs.statSync(p).isDirectory();
        if (!found) {
          json(res, 200, { ok: false });
          return;
        }
        const hasOffset = url.searchParams.has('offset') || url.searchParams.has('length');
        try {
          if (hasOffset) {
            const offset = Number(url.searchParams.get('offset') || 0);
            const length = Number(url.searchParams.get('length') || MAX_BINARY_SLICE_BYTES);
            json(res, 200, readFileSliceBase64(p, offset, length));
            return;
          }
          const st = fs.statSync(p);
          if (st.size > MAX_BINARY_FULL_BYTES) {
            json(res, 200, { ok: false, size: st.size, tooLarge: true });
            return;
          }
          json(res, 200, { ok: true, content: fs.readFileSync(p).toString('base64'), size: st.size, mtimeMs: st.mtimeMs });
        } catch {
          json(res, 200, { ok: false });
        }
        return;
      }

      if (url.pathname === '/api/anyfile') {
        if (req.method === 'GET') {
          const p = url.searchParams.get('path') || '';
          if (!p || !fs.existsSync(p) || fs.statSync(p).isDirectory()) {
            json(res, 200, { ok: false });
            return;
          }
          try {
            const st = fs.statSync(p);
            const readLen = Math.min(st.size, MAX_TEXT_READ_BYTES);
            const buf = Buffer.alloc(readLen);
            if (readLen > 0) {
              const fd = fs.openSync(p, 'r');
              try {
                fs.readSync(fd, buf, 0, readLen, 0);
              } finally {
                fs.closeSync(fd);
              }
            }
            const isBinary = isBufferLikelyBinary(buf);
            json(res, 200, {
              ok: true,
              isBinary,
              content: isBinary ? '' : buf.toString('utf-8'),
              size: st.size,
              mtimeMs: st.mtimeMs,
              truncated: st.size > MAX_TEXT_READ_BYTES,
            });
          } catch {
            json(res, 200, { ok: false });
          }
          return;
        }
        if (req.method === 'PUT') {
          readJson(req, EDIT_JSON_LIMIT).then((body) => {
            if (!body || body.__tooLarge) {
              json(res, body?.__tooLarge ? 413 : 400, { ok: false });
              return;
            }
            const file = body.path || '';
            if (!file || !isEditableTextFile(file)) {
              json(res, 200, { ok: false });
              return;
            }
            try {
              fs.mkdirSync(path.dirname(file), { recursive: true });
              fs.writeFileSync(file, (body && body.content) || '', 'utf-8');
              const st = fs.statSync(file);
              json(res, 200, { ok: true, size: st.size, mtimeMs: st.mtimeMs });
            } catch {
              json(res, 200, { ok: false });
            }
          });
          return;
        }
        json(res, 405, { ok: false });
        return;
      }

      // the dev-mode stand-in for the file association: the app is "started with" a
      // file, the renderer takes it once. POST sets the path, GET takes it
      if (url.pathname === '/api/startupfile') {
        if (req.method === 'POST') {
          readJson(req).then((body) => {
            startup = (body && body.path) || '';
            json(res, 200, { ok: true });
          });
          return;
        }
        const taken = startup;
        startup = '';
        json(res, 200, { path: taken || null });
        return;
      }

      // the list of files the reader has opened; the browser side has no native
      // dialog, so the app adds the typed path with the same action the Tauri
      // picker performs. The freshest file is first, the list is capped at 20
      if (url.pathname === '/api/openfiles') {
        const openList = () =>
          (readSettings().openFiles || []).map((p) => ({
            path: p,
            name: path.basename(p),
            // the file is not on disk any more: the row says so and cannot open it
            missing: !(fs.existsSync(p) && fs.statSync(p).isFile()),
          }));
        if (req.method === 'GET') {
          json(res, 200, openList());
          return;
        }
        if (req.method === 'POST') {
          readJson(req).then((body) => {
            const settings = readSettings();
            const list = (settings.openFiles || []).filter((p) => p !== (body && body.path));
            if (body && body.action === 'add') {
              list.unshift((body && body.path) || '');
              list.splice(20);
            }
            settings.openFiles = list;
            writeSettings(settings);
            json(res, 200, openList());
          });
          return;
        }
        json(res, 405, { ok: false });
        return;
      }

      if (url.pathname === '/api/file') {
        if (req.method === 'GET') {
          const p = safeJoin(root, url.searchParams.get('path') || '');
          if (!p) {
            json(res, 403, { ok: false });
            return;
          }
          if (!fs.existsSync(p) || fs.statSync(p).isDirectory()) {
            json(res, 404, { ok: false });
            return;
          }
          const st = fs.statSync(p);
          json(res, 200, { ok: true, content: fs.readFileSync(p, 'utf-8'), size: st.size, mtimeMs: st.mtimeMs });
          return;
        }
        if (req.method === 'PUT') {
          readJson(req, EDIT_JSON_LIMIT).then((body) => {
            if (!body || body.__tooLarge) {
              json(res, body?.__tooLarge ? 413 : 400, { ok: false });
              return;
            }
            try {
              const { path: rel, content } = body;
              const p = safeJoin(root, rel);
              if (!p) {
                json(res, 403, { ok: false });
                return;
              }
              fs.mkdirSync(path.dirname(p), { recursive: true });
              fs.writeFileSync(p, typeof content === 'string' ? content : '', 'utf-8');
              const st = fs.statSync(p);
              json(res, 200, { ok: true, size: st.size, mtimeMs: st.mtimeMs });
            } catch {
              json(res, 400, { ok: false });
            }
          });
          return;
        }
        json(res, 405, { ok: false });
        return;
      }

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
