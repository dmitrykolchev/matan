// Node backend for managed Pandoc installation, removal, import, and export.
// Always downloads and pins the official jgm/pandoc release inside the app data
// directory (never searches system PATH). All subprocess calls use execFile with
// argument arrays (no shell interpolation), HTTPS downloads enforce an allowlist
// of GitHub Release hosts plus mandatory SHA-256 verification before extraction,
// and archive extractors reject path traversal and symlinks.

import { execFile } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import zlib from 'node:zlib';
import { unzipSync } from 'fflate';

export const PANDOC_VERSION = '3.15';
export const PANDOC_RELEASE_BASE = `https://github.com/jgm/pandoc/releases/download/${PANDOC_VERSION}`;
export const PANDOC_MAX_ARCHIVE_BYTES = 160 * 1024 * 1024;
const PANDOC_EXEC_TIMEOUT_MS = 120_000;
const PANDOC_MAX_BUFFER = 32 * 1024 * 1024;
const MAX_REDIRECTS = 6;

const ALLOWED_DOWNLOAD_HOSTS = new Set([
  'github.com',
  'objects.githubusercontent.com',
  'release-assets.githubusercontent.com',
]);

export const PANDOC_FORMATS = new Map([
  ['docx', { id: 'docx', ext: '.docx', exts: ['.docx'], from: 'docx', to: 'docx', math: false }],
  ['epub', { id: 'epub', ext: '.epub', exts: ['.epub'], from: 'epub', to: 'epub', math: true }],
  ['latex', { id: 'latex', ext: '.tex', exts: ['.tex', '.ltx', '.latex'], from: 'latex', to: 'latex', math: false }],
  ['html', { id: 'html', ext: '.html', exts: ['.html', '.htm'], from: 'html', to: 'html5', math: true }],
  ['odt', { id: 'odt', ext: '.odt', exts: ['.odt'], from: 'odt', to: 'odt', math: false }],
  ['rtf', { id: 'rtf', ext: '.rtf', exts: ['.rtf'], from: 'rtf', to: 'rtf', math: false }],
]);

export const PANDOC_RELEASE_ASSETS = {
  'windows-x86_64': {
    platform: 'windows-x86_64',
    filename: `pandoc-${PANDOC_VERSION}-windows-x86_64.zip`,
    archiveType: 'zip',
    url: `${PANDOC_RELEASE_BASE}/pandoc-${PANDOC_VERSION}-windows-x86_64.zip`,
    sha256: 'e2a4ef90759932b574f4e4afcf624b7f8b9b14cbba8744e86266a9096d351247',
    approxBytes: 38 * 1024 * 1024,
    binaryName: 'pandoc.exe',
  },
  'macos-x86_64': {
    platform: 'macos-x86_64',
    filename: `pandoc-${PANDOC_VERSION}-x86_64-macOS.zip`,
    archiveType: 'zip',
    url: `${PANDOC_RELEASE_BASE}/pandoc-${PANDOC_VERSION}-x86_64-macOS.zip`,
    sha256: '90e0c66d00fb4dd2333c11d26498f57093548a68e58a1d0f5ffe874dd8624ca8',
    approxBytes: 34 * 1024 * 1024,
    binaryName: 'pandoc',
  },
  'macos-arm64': {
    platform: 'macos-arm64',
    filename: `pandoc-${PANDOC_VERSION}-arm64-macOS.zip`,
    archiveType: 'zip',
    url: `${PANDOC_RELEASE_BASE}/pandoc-${PANDOC_VERSION}-arm64-macOS.zip`,
    sha256: '71b87dae3a842e217588afcc2a263562eed7e97c262b15793721d7a687f17903',
    approxBytes: 28 * 1024 * 1024,
    binaryName: 'pandoc',
  },
  'linux-amd64': {
    platform: 'linux-amd64',
    filename: `pandoc-${PANDOC_VERSION}-linux-amd64.tar.gz`,
    archiveType: 'tar.gz',
    url: `${PANDOC_RELEASE_BASE}/pandoc-${PANDOC_VERSION}-linux-amd64.tar.gz`,
    sha256: 'b1b952cf00581713d9141f571b1855bc40fc766061ea97e51bba6f48efa0ddac',
    approxBytes: 36 * 1024 * 1024,
    binaryName: 'pandoc',
  },
  'linux-arm64': {
    platform: 'linux-arm64',
    filename: `pandoc-${PANDOC_VERSION}-linux-arm64.tar.gz`,
    archiveType: 'tar.gz',
    url: `${PANDOC_RELEASE_BASE}/pandoc-${PANDOC_VERSION}-linux-arm64.tar.gz`,
    sha256: '715e5137b7594c243c4f5462ebae6d62d9d3f5bfa826f4ae833ade5e40a07052',
    approxBytes: 34 * 1024 * 1024,
    binaryName: 'pandoc',
  },
};

let activeInstallAbort = null;
let lastInstallError = '';

export function detectPandocPlatform(platform = process.platform, arch = process.arch) {
  if (platform === 'win32' && arch === 'x64') return 'windows-x86_64';
  if (platform === 'darwin' && arch === 'x64') return 'macos-x86_64';
  if (platform === 'darwin' && arch === 'arm64') return 'macos-arm64';
  if (platform === 'linux' && arch === 'x64') return 'linux-amd64';
  if (platform === 'linux' && arch === 'arm64') return 'linux-arm64';
  return 'unknown';
}

export function isAllowedPandocDownloadUrl(rawUrl) {
  try {
    const parsed = new URL(String(rawUrl || ''));
    if (parsed.protocol !== 'https:') return false;
    return ALLOWED_DOWNLOAD_HOSTS.has(parsed.hostname.toLowerCase());
  } catch {
    return false;
  }
}

export function resolvePandocDataDir() {
  if (process.env.MATAN_DATA_DIR && process.env.MATAN_DATA_DIR.trim()) {
    return path.resolve(process.env.MATAN_DATA_DIR.trim());
  }
  if (process.platform === 'win32') {
    const base = process.env.LOCALAPPDATA || process.env.APPDATA || path.join(os.homedir(), 'AppData', 'Local');
    return path.join(base, 'matan-viewer');
  }
  if (process.platform === 'darwin') {
    return path.join(os.homedir(), 'Library', 'Application Support', 'matan-viewer');
  }
  const xdg = process.env.XDG_DATA_HOME || path.join(os.homedir(), '.local', 'share');
  return path.join(xdg, 'matan-viewer');
}

export function resolvePandocPaths(dataDir = resolvePandocDataDir(), platformKey = detectPandocPlatform()) {
  const asset = PANDOC_RELEASE_ASSETS[platformKey] || null;
  const binaryName = asset ? asset.binaryName : (process.platform === 'win32' ? 'pandoc.exe' : 'pandoc');
  const rootDir = path.join(dataDir, 'pandoc');
  const installDir = path.join(rootDir, PANDOC_VERSION);
  const binaryPath = path.join(installDir, binaryName);
  const metaPath = path.join(installDir, 'install-meta.json');
  return { rootDir, installDir, binaryPath, metaPath, binaryName, asset };
}

function runExecFile(cmd, args, opts = {}) {
  return new Promise((resolve) => {
    execFile(
      cmd,
      args,
      {
        timeout: opts.timeout ?? PANDOC_EXEC_TIMEOUT_MS,
        maxBuffer: opts.maxBuffer ?? PANDOC_MAX_BUFFER,
        cwd: opts.cwd,
        windowsHide: true,
      },
      (error, stdout, stderr) => {
        resolve({
          ok: !error,
          stdout: String(stdout || ''),
          stderr: String(stderr || ''),
          error: error ? (error.message || String(error)) : '',
        });
      },
    );
  });
}

function parsePandocVersionOutput(text) {
  const m = /pandoc\s+([0-9]+(?:\.[0-9]+)+)/i.exec(String(text || ''));
  return m ? m[1] : '';
}

// The `--version` probe launches the ~150 MB pandoc binary and is slow; the
// status is polled every time settings or the import/export dialogs open, so
// the probe result is cached per binary, keyed by (mtimeMs, size). A reinstall
// changes the file and misses the cache; removal deletes the binary and
// returns "missing" before the cache is consulted.
const probeCache = new Map();

export async function getPandocStatus(opts = {}) {
  const platform = opts.platform ?? detectPandocPlatform();
  const dataDir = opts.dataDir ?? resolvePandocDataDir();
  const { installDir, binaryPath, asset } = resolvePandocPaths(dataDir, platform);

  const base = {
    ok: true,
    state: 'missing',
    pinnedVersion: PANDOC_VERSION,
    installedVersion: '',
    platform,
    supported: Boolean(asset),
    binaryPath: '',
    installDir,
    assetUrl: asset?.url ?? '',
    assetFilename: asset?.filename ?? '',
    approxBytes: asset?.approxBytes ?? 0,
    sha256: asset?.sha256 ?? '',
    error: lastInstallError,
  };

  if (!asset) {
    return { ...base, state: 'error', error: `Unsupported platform: ${platform}` };
  }
  if (activeInstallAbort) {
    return { ...base, state: 'installing', error: '' };
  }
  if (!fs.existsSync(binaryPath)) {
    return base;
  }

  let stat = null;
  try {
    stat = fs.statSync(binaryPath);
  } catch {
    stat = null;
  }
  const cached = probeCache.get(binaryPath);
  if (cached && stat && cached.mtimeMs === stat.mtimeMs && cached.size === stat.size) {
    return cached.status;
  }

  const probe = await runExecFile(binaryPath, ['--version'], { timeout: 10_000 });
  const status = probe.ok
    ? {
        ...base,
        state: 'installed',
        installedVersion: parsePandocVersionOutput(probe.stdout) || PANDOC_VERSION,
        binaryPath,
        error: '',
      }
    : {
        ...base,
        state: 'error',
        binaryPath,
        error: probe.stderr.trim() || probe.error || 'Failed to execute pandoc --version',
      };
  probeCache.set(binaryPath, {
    mtimeMs: stat ? stat.mtimeMs : 0,
    size: stat ? stat.size : 0,
    status,
  });
  return status;
}

function sanitizeArchiveEntryPath(rawPath) {
  const s = String(rawPath || '').replace(/\\/g, '/');
  if (!s || s.includes('\0')) return null;
  if (s.startsWith('/') || /^[a-zA-Z]:/.test(s)) return null;
  const parts = s.split('/').filter(Boolean);
  if (parts.length === 0) return null;
  if (parts.some((p) => p === '..' || p === '.')) return null;
  return parts.join('/');
}

function assertInsideRoot(destRoot, candidate) {
  const resolvedRoot = path.resolve(destRoot);
  const resolvedCand = path.resolve(candidate);
  const prefix = resolvedRoot.endsWith(path.sep) ? resolvedRoot : resolvedRoot + path.sep;
  if (resolvedCand !== resolvedRoot && !resolvedCand.startsWith(prefix)) {
    throw new Error(`Archive path escapes destination: ${candidate}`);
  }
}

export function extractZipBufferSafe(buf, destDir) {
  const root = path.resolve(destDir);
  fs.mkdirSync(root, { recursive: true });
  const files = unzipSync(new Uint8Array(buf.buffer, buf.byteOffset, buf.byteLength));
  const written = [];
  for (const [entryName, data] of Object.entries(files)) {
    if (entryName.endsWith('/')) continue;
    const safeRel = sanitizeArchiveEntryPath(entryName);
    if (!safeRel) {
      throw new Error(`Unsafe zip entry path: ${entryName}`);
    }
    const target = path.join(root, safeRel);
    assertInsideRoot(root, target);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, Buffer.from(data.buffer, data.byteOffset, data.byteLength));
    written.push(safeRel);
  }
  return written;
}

export function extractTarBufferSafe(tarBuf, destDir) {
  const root = path.resolve(destDir);
  fs.mkdirSync(root, { recursive: true });
  const written = [];
  let offset = 0;
  let longName = '';

  while (offset + 512 <= tarBuf.length) {
    const header = tarBuf.subarray(offset, offset + 512);
    offset += 512;

    // Two consecutive zero blocks mark end-of-archive
    let allZero = true;
    for (let i = 0; i < 512; i++) {
      if (header[i] !== 0) {
        allZero = false;
        break;
      }
    }
    if (allZero) break;

    const readStr = (start, len) => {
      const slice = header.subarray(start, start + len);
      const nul = slice.indexOf(0);
      return slice.subarray(0, nul >= 0 ? nul : len).toString('utf8').trim();
    };

    const nameField = readStr(0, 100);
    const sizeOct = readStr(124, 12).replace(/[^0-7]/g, '');
    const size = sizeOct ? parseInt(sizeOct, 8) : 0;
    const typeFlag = String.fromCharCode(header[156] || 0);
    const prefix = readStr(345, 155);
    const entryName = longName || (prefix ? `${prefix}/${nameField}` : nameField);
    longName = '';

    const dataStart = offset;
    const dataEnd = dataStart + size;
    const padded = Math.ceil(size / 512) * 512;
    if (dataEnd > tarBuf.length) {
      throw new Error('Truncated tar archive');
    }
    offset += padded;

    // GNU LongLink name block
    if (typeFlag === 'L') {
      const raw = tarBuf.subarray(dataStart, dataEnd);
      const nul = raw.indexOf(0);
      longName = raw.subarray(0, nul >= 0 ? nul : raw.length).toString('utf8').trim();
      continue;
    }
    // Skip PAX extended headers, symlinks, hardlinks, devices, FIFOs
    if (typeFlag === 'x' || typeFlag === 'g' || typeFlag === '1' || typeFlag === '2' || typeFlag === '3' || typeFlag === '4' || typeFlag === '6') {
      continue;
    }
    if (typeFlag === '5') {
      const safeDir = sanitizeArchiveEntryPath(entryName);
      if (safeDir) {
        const targetDir = path.join(root, safeDir);
        assertInsideRoot(root, targetDir);
        fs.mkdirSync(targetDir, { recursive: true });
      }
      continue;
    }
    if (typeFlag !== '0' && typeFlag !== '\0') {
      continue;
    }

    const safeRel = sanitizeArchiveEntryPath(entryName);
    if (!safeRel) {
      throw new Error(`Unsafe tar entry path: ${entryName}`);
    }
    const target = path.join(root, safeRel);
    assertInsideRoot(root, target);
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, tarBuf.subarray(dataStart, dataEnd));
    written.push(safeRel);
  }
  return written;
}

function findFileRecursive(dir, filename) {
  let entries;
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    return null;
  }
  for (const entry of entries) {
    if (entry.isSymbolicLink()) continue;
    const full = path.join(dir, entry.name);
    if (entry.isFile() && entry.name.toLowerCase() === filename.toLowerCase()) {
      return full;
    }
    if (entry.isDirectory()) {
      const hit = findFileRecursive(full, filename);
      if (hit) return hit;
    }
  }
  return null;
}

async function fetchWithAllowedRedirects(initialUrl, signal) {
  let currentUrl = initialUrl;
  for (let i = 0; i <= MAX_REDIRECTS; i++) {
    if (!isAllowedPandocDownloadUrl(currentUrl)) {
      throw new Error(`Disallowed download URL: ${currentUrl}`);
    }
    const res = await fetch(currentUrl, {
      method: 'GET',
      redirect: 'manual',
      signal,
      headers: { 'User-Agent': `matan-viewer/${PANDOC_VERSION}` },
    });
    if (res.status >= 300 && res.status < 400) {
      const loc = res.headers.get('location');
      if (!loc) throw new Error('Redirect without Location header');
      currentUrl = new URL(loc, currentUrl).toString();
      continue;
    }
    if (!res.ok) {
      throw new Error(`Download failed: HTTP ${res.status}`);
    }
    return res;
  }
  throw new Error('Too many redirects while downloading Pandoc');
}

async function performPandocInstall(sendEvent) {
  const platform = detectPandocPlatform();
  const dataDir = resolvePandocDataDir();
  const { rootDir, installDir, binaryPath, metaPath, binaryName, asset } = resolvePandocPaths(dataDir, platform);

  if (!asset) {
    const err = `Unsupported platform: ${platform}`;
    lastInstallError = err;
    const status = await getPandocStatus({ platform, dataDir });
    sendEvent({ stage: 'error', downloadedBytes: 0, totalBytes: 0, message: err, status });
    return;
  }

  const abort = new AbortController();
  activeInstallAbort = abort;
  lastInstallError = '';

  const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'matan-pandoc-'));
  const archivePath = path.join(tmpRoot, asset.filename);
  const extractDir = path.join(tmpRoot, 'extracted');

  try {
    sendEvent({
      stage: 'downloading',
      downloadedBytes: 0,
      totalBytes: asset.approxBytes,
      message: asset.filename,
    });

    const res = await fetchWithAllowedRedirects(asset.url, abort.signal);
    const contentLength = Number(res.headers.get('content-length') || 0);
    if (contentLength > PANDOC_MAX_ARCHIVE_BYTES) {
      throw new Error('Archive exceeds maximum allowed size');
    }
    const totalBytes = contentLength > 0 ? contentLength : asset.approxBytes;
    const hash = crypto.createHash('sha256');
    const outStream = fs.createWriteStream(archivePath);
    let downloadedBytes = 0;
    let lastEmit = 0;

    if (!res.body) {
      throw new Error('Empty response body from GitHub');
    }
    const reader = res.body.getReader();
    try {
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        const buf = Buffer.from(value.buffer, value.byteOffset, value.byteLength);
        downloadedBytes += buf.length;
        if (downloadedBytes > PANDOC_MAX_ARCHIVE_BYTES) {
          throw new Error('Downloaded archive exceeded size limit');
        }
        hash.update(buf);
        if (!outStream.write(buf)) {
          await new Promise((r) => outStream.once('drain', r));
        }
        const now = Date.now();
        if (now - lastEmit > 120) {
          lastEmit = now;
          sendEvent({
            stage: 'downloading',
            downloadedBytes,
            totalBytes,
            message: asset.filename,
          });
        }
      }
    } finally {
      await new Promise((resolve) => outStream.end(resolve));
    }

    sendEvent({
      stage: 'verifying',
      downloadedBytes,
      totalBytes: downloadedBytes,
      message: 'SHA-256',
    });

    const actualSha = hash.digest('hex').toLowerCase();
    if (asset.sha256 && actualSha !== asset.sha256.toLowerCase()) {
      throw new Error(`SHA-256 mismatch (expected ${asset.sha256.slice(0, 12)}…, got ${actualSha.slice(0, 12)}…)`);
    }

    sendEvent({
      stage: 'extracting',
      downloadedBytes,
      totalBytes: downloadedBytes,
      message: asset.filename,
    });

    const archiveBuf = fs.readFileSync(archivePath);
    if (asset.archiveType === 'zip') {
      extractZipBufferSafe(archiveBuf, extractDir);
    } else {
      const tarBuf = zlib.gunzipSync(archiveBuf);
      extractTarBufferSafe(tarBuf, extractDir);
    }

    const foundBin = findFileRecursive(extractDir, binaryName);
    if (!foundBin) {
      throw new Error(`Could not locate ${binaryName} inside archive`);
    }

    fs.mkdirSync(rootDir, { recursive: true });
    const stagingDir = path.join(rootDir, `.staging-${Date.now()}`);
    fs.mkdirSync(stagingDir, { recursive: true });
    const stagedBin = path.join(stagingDir, binaryName);
    fs.copyFileSync(foundBin, stagedBin);
    if (process.platform !== 'win32') {
      fs.chmodSync(stagedBin, 0o755);
    }

    sendEvent({
      stage: 'checking',
      downloadedBytes,
      totalBytes: downloadedBytes,
      message: `${binaryName} --version`,
    });

    const check = await runExecFile(stagedBin, ['--version'], { timeout: 15_000 });
    if (!check.ok) {
      fs.rmSync(stagingDir, { recursive: true, force: true });
      throw new Error(check.stderr.trim() || check.error || 'Pandoc self-check failed');
    }
    const detectedVersion = parsePandocVersionOutput(check.stdout) || PANDOC_VERSION;

    fs.writeFileSync(
      path.join(stagingDir, 'install-meta.json'),
      JSON.stringify(
        {
          pinnedVersion: PANDOC_VERSION,
          installedVersion: detectedVersion,
          platform,
          sha256: actualSha,
          installedAt: new Date().toISOString(),
        },
        null,
        2,
      ),
      'utf8',
    );

    if (fs.existsSync(installDir)) {
      fs.rmSync(installDir, { recursive: true, force: true });
    }
    fs.renameSync(stagingDir, installDir);

    activeInstallAbort = null;
    const status = await getPandocStatus({ platform, dataDir });
    sendEvent({
      stage: 'done',
      downloadedBytes,
      totalBytes: downloadedBytes,
      message: `Pandoc ${detectedVersion}`,
      status,
    });
  } catch (err) {
    activeInstallAbort = null;
    const cancelled = abort.signal.aborted;
    const msg = cancelled ? 'Installation cancelled' : (err instanceof Error ? err.message : String(err));
    if (!cancelled) lastInstallError = msg;
    const status = await getPandocStatus({ platform, dataDir });
    sendEvent({
      stage: cancelled ? 'cancelled' : 'error',
      downloadedBytes: 0,
      totalBytes: asset.approxBytes,
      message: msg,
      status: { ...status, state: cancelled ? 'missing' : 'error', error: cancelled ? '' : msg },
    });
  } finally {
    activeInstallAbort = null;
    try {
      fs.rmSync(tmpRoot, { recursive: true, force: true });
    } catch {
      // ignore temp cleanup errors
    }
    // Suppress unused variable warning for metaPath/binaryPath references
    void metaPath;
    void binaryPath;
  }
}

export function headingSlugSimple(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .trim()
    .replace(/\s+/g, '-');
}

function escapeYamlScalar(value) {
  const s = String(value || '').replace(/\r?\n/g, ' ').trim();
  if (!s) return '""';
  if (/[:#[\]{}&*!|>'"%@`,?]/.test(s) || /^\s|\s$/.test(s)) {
    return `"${s.replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"`;
  }
  return s;
}

export function splitMarkdownIntoBookNode(markdown, options = {}) {
  const splitLevel = options.splitLevel ?? 1;
  const mediaDirName = String(options.mediaDirName || 'images').replace(/^\/+|\/+$/g, '') || 'images';
  const bookTitle = String(options.title || 'Imported Book').trim() || 'Imported Book';
  const lines = String(markdown || '').replace(/\r\n/g, '\n').split('\n');
  const mediaMap = {};
  let imgCounter = 0;

  const rewriteMediaLinks = (line) =>
    line.replace(/!\[([^\]]*)\]\(([^)\s]+)(\s+"[^"]*")?\)/g, (full, alt, rawSrc, titlePart) => {
      if (/^(https?:|data:)/i.test(rawSrc)) return full;
      const norm = String(rawSrc || '').trim().replace(/\\/g, '/').replace(/^\.\//, '');
      if (!norm) return full;
      let mapped = mediaMap[norm];
      if (!mapped) {
        imgCounter += 1;
        const dotIdx = norm.lastIndexOf('.');
        const ext = dotIdx >= 0 ? norm.slice(dotIdx).toLowerCase().replace(/[^.a-z0-9]/g, '') : '.png';
        const safeExt = ext && ext.length <= 6 ? ext : '.png';
        mapped = `${mediaDirName}/img${String(imgCounter).padStart(2, '0')}${safeExt}`;
        mediaMap[norm] = mapped;
      }
      return `![${alt}](${mapped}${titlePart || ''})`;
    });

  const rawChapters = [];
  let current = null;
  let inFence = false;
  let fenceChar = '';
  let fenceLen = 0;

  const flush = () => {
    if (!current) return;
    while (current.lines.length > 0 && !current.lines[current.lines.length - 1].trim()) {
      current.lines.pop();
    }
    rawChapters.push(current);
    current = null;
  };

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    const fm = /^(`{3,}|~{3,})/.exec(trimmed);
    if (fm) {
      const marker = fm[1];
      if (!inFence) {
        inFence = true;
        fenceChar = marker[0];
        fenceLen = marker.length;
      } else if (marker[0] === fenceChar && marker.length >= fenceLen) {
        inFence = false;
        fenceChar = '';
        fenceLen = 0;
      }
      if (!current) current = { title: bookTitle, lines: [] };
      current.lines.push(rawLine);
      continue;
    }
    if (!inFence && splitLevel > 0) {
      const hm = /^(#{1,6})\s+(.+?)\s*#*$/.exec(rawLine);
      if (hm && hm[1].length <= splitLevel) {
        const headingTitle = hm[2].trim();
        if (current && current.lines.some((l) => l.trim().length > 0)) {
          flush();
        } else {
          current = null;
        }
        current = { title: headingTitle, lines: [`# ${headingTitle}`, ''] };
        continue;
      }
    }
    const rewritten = inFence ? rawLine : rewriteMediaLinks(rawLine);
    if (!current) current = { title: bookTitle, lines: [] };
    current.lines.push(rewritten);
  }
  flush();

  if (rawChapters.length === 0) {
    rawChapters.push({ title: bookTitle, lines: [`# ${bookTitle}`, ''] });
  }

  const chapters = rawChapters.map((ch, idx) => {
    const file = `chapter_${String(idx + 1).padStart(2, '0')}.md`;
    const sections = [];
    const seen = new Set();
    let sf = false;
    let sc = '';
    for (const line of ch.lines) {
      const fm = /^(`{3,}|~{3,})/.exec(line.trim());
      if (fm) {
        if (!sf) {
          sf = true;
          sc = fm[1][0];
        } else if (fm[1][0] === sc) {
          sf = false;
          sc = '';
        }
        continue;
      }
      if (sf) continue;
      const hm = /^##\s+(.+?)\s*#*$/.exec(line);
      if (!hm) continue;
      const name = hm[1].trim();
      const slug = headingSlugSimple(name);
      if (!slug || seen.has(slug)) continue;
      seen.add(slug);
      sections.push({ name, href: `${file}#${slug}` });
    }
    return { file, title: ch.title, content: ch.lines.join('\n').trimEnd() + '\n', sections };
  });

  const bookLines = [`title: ${escapeYamlScalar(bookTitle)}`];
  const authors = String(options.authors || '').split(',').map((a) => a.trim()).filter(Boolean);
  if (authors.length > 0) {
    bookLines.push('authors:');
    for (const a of authors) bookLines.push(`  - ${escapeYamlScalar(a)}`);
  }
  if (options.language) bookLines.push(`language: ${escapeYamlScalar(options.language)}`);
  const firstMedia = Object.values(mediaMap)[0];
  if (firstMedia) bookLines.push(`cover: ${escapeYamlScalar(firstMedia)}`);

  const tocLines = [`- name: ${escapeYamlScalar(bookTitle)}`, '  items:'];
  for (const ch of chapters) {
    tocLines.push(`    - name: ${escapeYamlScalar(ch.title)}`);
    tocLines.push(`      href: ${escapeYamlScalar(ch.file)}`);
    if (ch.sections.length > 0) {
      tocLines.push('      items:');
      for (const sec of ch.sections) {
        tocLines.push(`        - name: ${escapeYamlScalar(sec.name)}`);
        tocLines.push(`          href: ${escapeYamlScalar(sec.href)}`);
      }
    }
  }

  return {
    bookYaml: `${bookLines.join('\n')}\n`,
    tocYaml: `${tocLines.join('\n')}\n`,
    chapters,
    mediaMap,
  };
}

export function detectFormatFromExt(filePath) {
  const ext = path.extname(String(filePath || '')).toLowerCase();
  for (const spec of PANDOC_FORMATS.values()) {
    if (spec.exts.includes(ext)) return spec.id;
  }
  return null;
}

export function buildPandocImportArgs({ sourcePath, format, mediaDir }) {
  const spec = PANDOC_FORMATS.get(format);
  if (!spec) throw new Error(`Unsupported import format: ${format}`);
  return [
    '-f', spec.from,
    '-t', 'markdown-raw_html+tex_math_dollars+pipe_tables+fenced_code_blocks+backtick_code_blocks',
    '--wrap=none',
    `--extract-media=${mediaDir}`,
    sourcePath,
  ];
}

export function buildPandocExportArgs({
  inputPath,
  outputPath,
  format,
  resourcePath,
  title,
  authors,
  language,
  toc,
  tocDepth,
  numberSections,
  standalone = true,
  mathMode = 'native',
}) {
  const spec = PANDOC_FORMATS.get(format);
  if (!spec) throw new Error(`Unsupported export format: ${format}`);
  const args = [
    '-f', 'markdown+tex_math_dollars+pipe_tables+fenced_code_blocks+backtick_code_blocks',
    '-t', spec.to,
    '-o', outputPath,
  ];
  if (standalone) args.push('-s');
  if (resourcePath) args.push(`--resource-path=${resourcePath}`);
  if (toc) {
    args.push('--toc');
    const depth = Number.isInteger(tocDepth) && tocDepth >= 1 && tocDepth <= 6 ? tocDepth : 3;
    args.push(`--toc-depth=${depth}`);
  }
  if (numberSections) args.push('--number-sections');
  if (spec.math) {
    if (mathMode === 'mathjax') args.push('--mathjax');
    else if (mathMode === 'katex') args.push('--katex');
    else if (mathMode === 'native') args.push('--mathml');
  }
  if (title) args.push('-M', `title=${String(title).trim()}`);
  if (authors) {
    for (const a of String(authors).split(',').map((s) => s.trim()).filter(Boolean)) {
      args.push('-M', `author=${a}`);
    }
  }
  if (language) args.push('-M', `lang=${String(language).trim()}`);
  args.push(inputPath);
  return args;
}

function collectPandocWarnings(stderr) {
  return String(stderr || '')
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean)
    .slice(0, 50);
}

function copyMappedMedia(tempDir, targetDir, mediaMap) {
  const realTemp = fs.realpathSync(tempDir);
  const tempPrefix = realTemp.endsWith(path.sep) ? realTemp : realTemp + path.sep;
  let copied = 0;

  for (const [origRel, destRel] of Object.entries(mediaMap)) {
    const safeOrig = sanitizeArchiveEntryPath(origRel);
    const safeDest = sanitizeArchiveEntryPath(destRel);
    if (!safeOrig || !safeDest) continue;
    const candidate = path.resolve(realTemp, safeOrig);
    let realSrc;
    try {
      realSrc = fs.realpathSync(candidate);
    } catch {
      continue;
    }
    if (!realSrc.startsWith(tempPrefix)) continue;
    let st;
    try {
      st = fs.statSync(realSrc);
    } catch {
      continue;
    }
    if (!st.isFile()) continue;
    const destAbs = path.join(targetDir, safeDest);
    assertInsideRoot(targetDir, destAbs);
    fs.mkdirSync(path.dirname(destAbs), { recursive: true });
    fs.copyFileSync(realSrc, destAbs);
    copied += 1;
  }
  return copied;
}

async function handleImport(body) {
  const mode = body.mode === 'book' ? 'book' : 'single';
  const fail = (error) => ({
    ok: false,
    mode,
    outputPath: '',
    createdFiles: [],
    chapterCount: 0,
    imageCount: 0,
    warnings: [],
    error,
  });

  const status = await getPandocStatus();
  if (status.state !== 'installed' || !status.binaryPath) {
    return fail('Pandoc is not installed');
  }

  const rawSource = String(body.sourcePath || '').trim();
  const rawTargetDir = String(body.targetDir || '').trim();
  if (!rawSource || !rawTargetDir) {
    return fail('sourcePath and targetDir are required');
  }

  let realSource;
  try {
    realSource = fs.realpathSync(path.resolve(rawSource));
    if (!fs.statSync(realSource).isFile()) return fail('Source path is not a file');
  } catch {
    return fail('Source file does not exist');
  }

  const requestedFormat = String(body.format || 'auto').toLowerCase();
  const format = requestedFormat === 'auto' ? detectFormatFromExt(realSource) : requestedFormat;
  if (!format || !PANDOC_FORMATS.has(format)) {
    return fail(`Unsupported import format: ${requestedFormat}`);
  }

  const targetDir = path.resolve(rawTargetDir);
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'matan-pandoc-imp-'));
  const mediaDir = path.join(tmpDir, 'media');
  fs.mkdirSync(mediaDir, { recursive: true });

  try {
    const args = buildPandocImportArgs({
      sourcePath: realSource,
      format,
      mediaDir,
    });
    const res = await runExecFile(status.binaryPath, args, { cwd: tmpDir });
    if (!res.ok) {
      return fail(res.stderr.trim() || res.error || 'Pandoc import failed');
    }
    const warnings = collectPandocWarnings(res.stderr);
    const stem = path.basename(realSource, path.extname(realSource));
    const mediaSubdir = String(body.mediaSubdir || 'images').replace(/[^a-zA-Z0-9_-]/g, '') || 'images';

    // Rewrite absolute temp media dir prefixes Pandoc may emit into relative paths
    const normMediaDir = mediaDir.replace(/\\/g, '/');
    const cleanedMd = res.stdout.replace(
      new RegExp(normMediaDir.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '/?', 'g'),
      'media/',
    );

    if (mode === 'book') {
      const bookTitle = String(body.title || stem).trim() || stem;
      const splitLevel = body.splitLevel === 0 || body.splitLevel === 2 ? body.splitLevel : 1;
      const split = splitMarkdownIntoBookNode(cleanedMd, {
        title: bookTitle,
        authors: body.authors,
        language: body.language,
        splitLevel,
        mediaDirName: mediaSubdir,
      });
      fs.mkdirSync(targetDir, { recursive: true });
      const createdFiles = [];
      fs.writeFileSync(path.join(targetDir, 'book.yaml'), split.bookYaml, 'utf8');
      createdFiles.push('book.yaml');
      fs.writeFileSync(path.join(targetDir, 'toc.yaml'), split.tocYaml, 'utf8');
      createdFiles.push('toc.yaml');
      for (const ch of split.chapters) {
        fs.writeFileSync(path.join(targetDir, ch.file), ch.content, 'utf8');
        createdFiles.push(ch.file);
      }
      const imageCount = copyMappedMedia(tmpDir, targetDir, split.mediaMap);
      return {
        ok: true,
        mode: 'book',
        outputPath: targetDir,
        createdFiles,
        chapterCount: split.chapters.length,
        imageCount,
        warnings,
      };
    }

    // single Markdown file mode
    fs.mkdirSync(targetDir, { recursive: true });
    const rawOutName = String(body.outputName || `${stem}.md`).trim();
    const safeOutName = (path.basename(rawOutName).replace(/[\\/:*?"<>|]+/g, '_') || `${stem}.md`);
    const fileName = safeOutName.toLowerCase().endsWith('.md') ? safeOutName : `${safeOutName}.md`;
    const outPath = path.join(targetDir, fileName);
    assertInsideRoot(targetDir, outPath);

    const mediaMap = {};
    let idx = 0;
    const finalMd = cleanedMd.replace(/\r\n/g, '\n').replace(/!\[([^\]]*)\]\(([^)\s]+)(\s+"[^"]*")?\)/g, (full, alt, rawSrc, titlePart) => {
      if (/^(https?:|data:)/i.test(rawSrc)) return full;
      const norm = String(rawSrc || '').trim().replace(/\\/g, '/').replace(/^\.\//, '');
      if (!norm) return full;
      let mapped = mediaMap[norm];
      if (!mapped) {
        idx += 1;
        const ext = path.extname(norm).toLowerCase().replace(/[^.a-z0-9]/g, '') || '.png';
        mapped = `${mediaSubdir}/${path.basename(fileName, '.md')}_img${String(idx).padStart(2, '0')}${ext}`;
        mediaMap[norm] = mapped;
      }
      return `![${alt}](${mapped}${titlePart || ''})`;
    });

    fs.writeFileSync(outPath, finalMd.trimEnd() + '\n', 'utf8');
    const imageCount = copyMappedMedia(tmpDir, targetDir, mediaMap);
    return {
      ok: true,
      mode: 'single',
      outputPath: outPath,
      createdFiles: [fileName],
      chapterCount: 1,
      imageCount,
      warnings,
    };
  } catch (err) {
    return fail(err instanceof Error ? err.message : String(err));
  } finally {
    try {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    } catch {
      // ignore cleanup errors
    }
  }
}

async function handleExport(body) {
  const outputPath = path.resolve(String(body.outputPath || '').trim() || 'export.out');
  const fail = (error) => ({
    ok: false,
    outputPath,
    bytes: 0,
    warnings: [],
    error,
  });

  if (!String(body.outputPath || '').trim()) {
    return fail('outputPath is required');
  }

  const status = await getPandocStatus();
  if (status.state !== 'installed' || !status.binaryPath) {
    return fail('Pandoc is not installed');
  }

  const format = String(body.format || '').toLowerCase();
  if (!PANDOC_FORMATS.has(format)) {
    return fail(`Unsupported export format: ${format}`);
  }

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'matan-pandoc-exp-'));
  try {
    let inputPath = '';
    let resourcePath = '';

    if (body.scope === 'book') {
      const bookRoot = body.bookRoot ? fs.realpathSync(path.resolve(String(body.bookRoot))) : '';
      const chapters = Array.isArray(body.chapters) ? body.chapters : [];
      const parts = [];
      for (const ch of chapters) {
        if (typeof ch.markdown === 'string') {
          parts.push(ch.markdown.trimEnd());
        } else if (bookRoot && ch.path) {
          const safe = sanitizeArchiveEntryPath(String(ch.path));
          if (!safe) continue;
          const abs = path.join(bookRoot, safe);
          try {
            const realCh = fs.realpathSync(abs);
            const prefix = bookRoot.endsWith(path.sep) ? bookRoot : bookRoot + path.sep;
            if (!realCh.startsWith(prefix)) continue;
            parts.push(fs.readFileSync(realCh, 'utf8').trimEnd());
          } catch {
            // skip unreadable chapter
          }
        }
      }
      if (parts.length === 0) return fail('No chapters available for export');
      inputPath = path.join(tmpDir, 'combined.md');
      fs.writeFileSync(inputPath, parts.join('\n\n') + '\n', 'utf8');
      resourcePath = bookRoot || tmpDir;
    } else if (typeof body.markdown === 'string') {
      inputPath = path.join(tmpDir, 'document.md');
      fs.writeFileSync(inputPath, body.markdown, 'utf8');
      resourcePath = body.sourcePath ? path.dirname(path.resolve(String(body.sourcePath))) : (body.bookRoot ? path.resolve(String(body.bookRoot)) : tmpDir);
    } else if (body.sourcePath) {
      inputPath = fs.realpathSync(path.resolve(String(body.sourcePath)));
      resourcePath = path.dirname(inputPath);
    } else {
      return fail('Provide markdown or sourcePath');
    }

    fs.mkdirSync(path.dirname(outputPath), { recursive: true });
    const args = buildPandocExportArgs({
      inputPath,
      outputPath,
      format,
      resourcePath,
      title: body.title,
      authors: body.authors,
      language: body.language,
      toc: Boolean(body.toc),
      tocDepth: body.tocDepth,
      numberSections: Boolean(body.numberSections),
      standalone: body.standalone !== false,
      mathMode: body.mathMode || 'native',
    });

    const res = await runExecFile(status.binaryPath, args, { cwd: resourcePath || tmpDir });
    if (!res.ok) {
      return fail(res.stderr.trim() || res.error || 'Pandoc export failed');
    }
    const st = fs.statSync(outputPath);
    return {
      ok: true,
      outputPath,
      bytes: st.size,
      warnings: collectPandocWarnings(res.stderr),
    };
  } catch (err) {
    return fail(err instanceof Error ? err.message : String(err));
  } finally {
    try {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    } catch {
      // ignore cleanup errors
    }
  }
}

// ---------------------------------------------------------------------------
// Preview: convert an office document (docx/odt) to markdown in memory for the
// file converter view. The bytes arrive from the client (library archives and
// browser-local files have no path on disk), are written into a temp dir, run
// through the managed pandoc binary, and the extracted media is inlined as data
// URLs under size caps so the markdown renders without extra files.
// ---------------------------------------------------------------------------

export const PANDOC_PREVIEW_MAX_BYTES = 20 * 1024 * 1024;
const PANDOC_PREVIEW_IMAGE_MAX_BYTES = 2 * 1024 * 1024;
const PANDOC_PREVIEW_MEDIA_TOTAL_CHARS = 8 * 1024 * 1024;

const PANDOC_PREVIEW_MIME_BY_EXT = new Map([
  ['.png', 'image/png'],
  ['.jpg', 'image/jpeg'],
  ['.jpeg', 'image/jpeg'],
  ['.gif', 'image/gif'],
  ['.webp', 'image/webp'],
  ['.svg', 'image/svg+xml'],
  ['.bmp', 'image/bmp'],
  ['.avif', 'image/avif'],
]);

function listMediaFiles(mediaDir, depth = 0) {
  if (depth > 8) return [];
  let entries;
  try {
    entries = fs.readdirSync(mediaDir, { withFileTypes: true });
  } catch {
    return [];
  }
  const out = [];
  for (const entry of entries) {
    const abs = path.join(mediaDir, entry.name);
    if (entry.isDirectory()) {
      for (const nested of listMediaFiles(abs, depth + 1)) {
        out.push({ rel: `${entry.name}/${nested.rel}`, abs: nested.abs });
      }
    } else if (entry.isFile()) {
      out.push({ rel: entry.name, abs });
    }
  }
  return out;
}

/** Replace every `media/<rel>` reference in the markdown with a data URL.
 *  Images over the per-file cap, past the total budget, or of an unsupported
 *  type are skipped (counted); both the raw and percent-encoded reference
 *  forms are handled. */
export function inlinePandocMedia(markdown, mediaDir, opts = {}) {
  const imageMaxBytes = opts.imageMaxBytes ?? PANDOC_PREVIEW_IMAGE_MAX_BYTES;
  const totalMaxChars = opts.totalMaxChars ?? PANDOC_PREVIEW_MEDIA_TOTAL_CHARS;
  let out = String(markdown || '').replace(/\r\n/g, '\n');
  let embedded = 0;
  let skipped = 0;
  let totalChars = 0;
  // longest references first so a nested name never gets replaced inside its parent
  const files = listMediaFiles(mediaDir).sort((a, b) => b.rel.length - a.rel.length);
  for (const file of files) {
    const mime = PANDOC_PREVIEW_MIME_BY_EXT.get(path.extname(file.rel).toLowerCase());
    if (!mime) {
      skipped += 1;
      continue;
    }
    let buf;
    try {
      buf = fs.readFileSync(file.abs);
    } catch {
      skipped += 1;
      continue;
    }
    const b64 = buf.toString('base64');
    if (buf.length > imageMaxBytes || totalChars + b64.length > totalMaxChars) {
      skipped += 1;
      continue;
    }
    const dataUrl = `data:${mime};base64,${b64}`;
    const raw = `media/${file.rel}`;
    const encoded = `media/${file.rel.split('/').map(encodeURIComponent).join('/')}`;
    if (!out.includes(raw) && !out.includes(encoded)) continue;
    out = out.split(raw).join(dataUrl).split(encoded).join(dataUrl);
    totalChars += dataUrl.length;
    embedded += 1;
  }
  return { markdown: out, embedded, skipped };
}

async function handlePreview(body) {
  const fail = (error) => ({ ok: false, markdown: '', warnings: [], embeddedImages: 0, skippedImages: 0, error });
  const fileName = String(body.fileName || '').trim();
  const format = detectFormatFromExt(fileName);
  if (!format) return fail(`Unsupported preview format: ${fileName || '(empty name)'}`);
  const rawB64 = String(body.bytesBase64 || '');
  if (!rawB64) return fail('No file bytes provided');
  const bytes = Buffer.from(rawB64, 'base64');
  if (!bytes.length) return fail('Empty file');
  if (bytes.length > PANDOC_PREVIEW_MAX_BYTES) return fail('File exceeds the preview size limit');

  const status = await getPandocStatus();
  if (status.state !== 'installed' || !status.binaryPath) {
    return fail('Pandoc is not installed');
  }

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'matan-pandoc-prev-'));
  const mediaDir = path.join(tmpDir, 'media');
  try {
    fs.mkdirSync(mediaDir, { recursive: true });
    const safeName = path.basename(fileName).replace(/[\\/:*?"<>|]+/g, '_') || `preview${path.extname(fileName)}`;
    const sourcePath = path.join(tmpDir, safeName);
    fs.writeFileSync(sourcePath, bytes);

    const args = buildPandocImportArgs({ sourcePath, format, mediaDir });
    const res = await runExecFile(status.binaryPath, args, { cwd: tmpDir });
    const warnings = collectPandocWarnings(res.stderr);
    if (!res.ok) {
      return { ...fail(res.stderr.trim() || res.error || 'Pandoc preview failed'), warnings };
    }

    // Rewrite the absolute temp media dir prefix Pandoc emits into relative paths
    const normMediaDir = mediaDir.replace(/\\/g, '/');
    const cleaned = res.stdout.replace(
      new RegExp(normMediaDir.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '/?', 'g'),
      'media/',
    );
    const inline = inlinePandocMedia(cleaned, mediaDir);
    return {
      ok: true,
      markdown: inline.markdown,
      warnings,
      embeddedImages: inline.embedded,
      skippedImages: inline.skipped,
    };
  } catch (err) {
    return fail(err instanceof Error ? err.message : String(err));
  } finally {
    try {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    } catch {
      // ignore cleanup errors
    }
  }
}

export function handlePandocRoutes(ctx, req, res, url) {
  const { json, readJson, DEFAULT_JSON_LIMIT, BOOK_JSON_LIMIT } = ctx;

  if (url.pathname === '/api/pandoc/status' && req.method === 'GET') {
    void getPandocStatus().then((status) => json(res, 200, status));
    return true;
  }

  if (url.pathname === '/api/pandoc/install' && req.method === 'POST') {
    readJson(req, DEFAULT_JSON_LIMIT).then((body) => {
      if (!body || body.__tooLarge || body.confirmed !== true) {
        json(res, 400, { ok: false, error: 'Explicit user confirmation required' });
        return;
      }
      if (activeInstallAbort) {
        json(res, 409, { ok: false, error: 'Installation already in progress' });
        return;
      }
      res.writeHead(200, {
        'Content-Type': 'text/event-stream; charset=utf-8',
        'Cache-Control': 'no-cache',
        Connection: 'keep-alive',
      });
      const sendEvent = (payload) => {
        if (!res.writableEnded) {
          res.write(`data: ${JSON.stringify(payload)}\n\n`);
        }
      };
      void performPandocInstall(sendEvent).finally(() => {
        if (!res.writableEnded) res.end();
      });
    });
    return true;
  }

  if (url.pathname === '/api/pandoc/cancel' && req.method === 'POST') {
    if (activeInstallAbort) {
      activeInstallAbort.abort();
      json(res, 200, { ok: true, cancelled: true });
    } else {
      json(res, 200, { ok: true, cancelled: false });
    }
    return true;
  }

  if (url.pathname === '/api/pandoc' && req.method === 'DELETE') {
    if (activeInstallAbort) {
      activeInstallAbort.abort();
    }
    const { rootDir } = resolvePandocPaths();
    try {
      if (fs.existsSync(rootDir)) {
        fs.rmSync(rootDir, { recursive: true, force: true });
      }
      lastInstallError = '';
    } catch (err) {
      json(res, 500, {
        ok: false,
        state: 'error',
        error: err instanceof Error ? err.message : String(err),
      });
      return true;
    }
    void getPandocStatus().then((status) => json(res, 200, status));
    return true;
  }

  if (url.pathname === '/api/pandoc/import' && req.method === 'POST') {
    readJson(req, DEFAULT_JSON_LIMIT).then((body) => {
      if (!body || body.__tooLarge) {
        json(res, body?.__tooLarge ? 413 : 400, { ok: false, error: 'Invalid request' });
        return;
      }
      void handleImport(body).then((out) => json(res, out.ok ? 200 : 400, out));
    });
    return true;
  }

  if (url.pathname === '/api/pandoc/export' && req.method === 'POST') {
    readJson(req, BOOK_JSON_LIMIT).then((body) => {
      if (!body || body.__tooLarge) {
        json(res, body?.__tooLarge ? 413 : 400, { ok: false, error: 'Invalid request' });
        return;
      }
      void handleExport(body).then((out) => json(res, out.ok ? 200 : 400, out));
    });
    return true;
  }

  if (url.pathname === '/api/pandoc/preview' && req.method === 'POST') {
    readJson(req, BOOK_JSON_LIMIT).then((body) => {
      if (!body || body.__tooLarge) {
        json(res, body?.__tooLarge ? 413 : 400, { ok: false, error: 'Invalid request' });
        return;
      }
      void handlePreview(body).then((out) => json(res, out.ok ? 200 : 400, out));
    });
    return true;
  }

  return false;
}
