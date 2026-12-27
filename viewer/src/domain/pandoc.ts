// Shared domain model, pinned release manifest, format registry, and Matan
// book splitter for Pandoc-based document import and export.

import { headingSlug } from './toc';

export const PANDOC_VERSION = '3.15';
export const PANDOC_RELEASE_BASE = `https://github.com/jgm/pandoc/releases/download/${PANDOC_VERSION}`;
export const PANDOC_MAX_ARCHIVE_BYTES = 160 * 1024 * 1024; // 160 MiB safety cap

export type PandocFormatId = 'docx' | 'epub' | 'latex' | 'html' | 'odt' | 'rtf';
export type PandocPlatformKey =
  | 'windows-x86_64'
  | 'macos-x86_64'
  | 'macos-arm64'
  | 'linux-amd64'
  | 'linux-arm64';
export type PandocInstallState = 'missing' | 'installing' | 'installed' | 'error';
export type PandocInstallStage =
  | 'downloading'
  | 'verifying'
  | 'extracting'
  | 'checking'
  | 'done'
  | 'cancelled'
  | 'error';
export type PandocImportMode = 'single' | 'book';
export type PandocExportScope = 'document' | 'book';
export type PandocMathMode = 'native' | 'mathjax' | 'katex' | 'plain';

export interface PandocFormatSpec {
  id: PandocFormatId;
  label: string;
  extension: string;
  extensions: string[];
  pandocFrom: string;
  pandocTo: string;
  supportsStandalone: boolean;
  supportsMathMode: boolean;
}

export const PANDOC_FORMATS: readonly PandocFormatSpec[] = [
  {
    id: 'docx',
    label: 'Microsoft Word (.docx)',
    extension: '.docx',
    extensions: ['.docx'],
    pandocFrom: 'docx',
    pandocTo: 'docx',
    supportsStandalone: true,
    supportsMathMode: false,
  },
  {
    id: 'epub',
    label: 'EPUB e-book (.epub)',
    extension: '.epub',
    extensions: ['.epub'],
    pandocFrom: 'epub',
    pandocTo: 'epub',
    supportsStandalone: true,
    supportsMathMode: true,
  },
  {
    id: 'latex',
    label: 'LaTeX (.tex)',
    extension: '.tex',
    extensions: ['.tex', '.ltx', '.latex'],
    pandocFrom: 'latex',
    pandocTo: 'latex',
    supportsStandalone: true,
    supportsMathMode: false,
  },
  {
    id: 'html',
    label: 'HTML (.html)',
    extension: '.html',
    extensions: ['.html', '.htm'],
    pandocFrom: 'html',
    pandocTo: 'html5',
    supportsStandalone: true,
    supportsMathMode: true,
  },
  {
    id: 'odt',
    label: 'OpenDocument (.odt)',
    extension: '.odt',
    extensions: ['.odt'],
    pandocFrom: 'odt',
    pandocTo: 'odt',
    supportsStandalone: true,
    supportsMathMode: false,
  },
  {
    id: 'rtf',
    label: 'Rich Text Format (.rtf)',
    extension: '.rtf',
    extensions: ['.rtf'],
    pandocFrom: 'rtf',
    pandocTo: 'rtf',
    supportsStandalone: true,
    supportsMathMode: false,
  },
] as const;

export const PANDOC_FORMAT_IDS: readonly PandocFormatId[] = PANDOC_FORMATS.map((f) => f.id);

export interface PandocReleaseAsset {
  platform: PandocPlatformKey;
  filename: string;
  archiveType: 'zip' | 'tar.gz';
  url: string;
  sha256: string;
  approxBytes: number;
  binaryRelPath: string;
}

export const PANDOC_RELEASE_ASSETS: Record<PandocPlatformKey, PandocReleaseAsset> = {
  'windows-x86_64': {
    platform: 'windows-x86_64',
    filename: `pandoc-${PANDOC_VERSION}-windows-x86_64.zip`,
    archiveType: 'zip',
    url: `${PANDOC_RELEASE_BASE}/pandoc-${PANDOC_VERSION}-windows-x86_64.zip`,
    sha256: 'e2a4ef90759932b574f4e4afcf624b7f8b9b14cbba8744e86266a9096d351247',
    approxBytes: 38 * 1024 * 1024,
    binaryRelPath: 'pandoc.exe',
  },
  'macos-x86_64': {
    platform: 'macos-x86_64',
    filename: `pandoc-${PANDOC_VERSION}-x86_64-macOS.zip`,
    archiveType: 'zip',
    url: `${PANDOC_RELEASE_BASE}/pandoc-${PANDOC_VERSION}-x86_64-macOS.zip`,
    sha256: '90e0c66d00fb4dd2333c11d26498f57093548a68e58a1d0f5ffe874dd8624ca8',
    approxBytes: 34 * 1024 * 1024,
    binaryRelPath: 'pandoc',
  },
  'macos-arm64': {
    platform: 'macos-arm64',
    filename: `pandoc-${PANDOC_VERSION}-arm64-macOS.zip`,
    archiveType: 'zip',
    url: `${PANDOC_RELEASE_BASE}/pandoc-${PANDOC_VERSION}-arm64-macOS.zip`,
    sha256: '71b87dae3a842e217588afcc2a263562eed7e97c262b15793721d7a687f17903',
    approxBytes: 28 * 1024 * 1024,
    binaryRelPath: 'pandoc',
  },
  'linux-amd64': {
    platform: 'linux-amd64',
    filename: `pandoc-${PANDOC_VERSION}-linux-amd64.tar.gz`,
    archiveType: 'tar.gz',
    url: `${PANDOC_RELEASE_BASE}/pandoc-${PANDOC_VERSION}-linux-amd64.tar.gz`,
    sha256: 'b1b952cf00581713d9141f571b1855bc40fc766061ea97e51bba6f48efa0ddac',
    approxBytes: 36 * 1024 * 1024,
    binaryRelPath: 'pandoc',
  },
  'linux-arm64': {
    platform: 'linux-arm64',
    filename: `pandoc-${PANDOC_VERSION}-linux-arm64.tar.gz`,
    archiveType: 'tar.gz',
    url: `${PANDOC_RELEASE_BASE}/pandoc-${PANDOC_VERSION}-linux-arm64.tar.gz`,
    sha256: '715e5137b7594c243c4f5462ebae6d62d9d3f5bfa826f4ae833ade5e40a07052',
    approxBytes: 34 * 1024 * 1024,
    binaryRelPath: 'pandoc',
  },
};

export interface PandocStatus {
  ok: boolean;
  state: PandocInstallState;
  pinnedVersion: string;
  installedVersion: string;
  platform: string;
  supported: boolean;
  binaryPath: string;
  installDir: string;
  assetUrl: string;
  assetFilename: string;
  approxBytes: number;
  sha256: string;
  error: string;
}

export interface PandocInstallProgress {
  stage: PandocInstallStage;
  downloadedBytes: number;
  totalBytes: number;
  message: string;
  status?: PandocStatus;
}

export interface PandocImportRequest {
  sourcePath: string;
  format?: PandocFormatId | 'auto';
  mode: PandocImportMode;
  targetDir: string;
  outputName?: string;
  splitLevel?: 0 | 1 | 2;
  title?: string;
  authors?: string;
  language?: string;
  mediaSubdir?: string;
}

export interface PandocImportResult {
  ok: boolean;
  mode: PandocImportMode;
  outputPath: string;
  createdFiles: string[];
  chapterCount: number;
  imageCount: number;
  warnings: string[];
  error?: string;
}

export interface PandocExportChapterInput {
  path: string;
  title?: string;
  markdown?: string;
}

export interface PandocExportRequest {
  scope: PandocExportScope;
  format: PandocFormatId;
  outputPath: string;
  sourcePath?: string;
  markdown?: string;
  bookRoot?: string;
  chapters?: PandocExportChapterInput[];
  title?: string;
  authors?: string;
  language?: string;
  toc?: boolean;
  tocDepth?: number;
  numberSections?: boolean;
  standalone?: boolean;
  mathMode?: PandocMathMode;
}

export interface PandocExportResult {
  ok: boolean;
  outputPath: string;
  bytes: number;
  warnings: string[];
  error?: string;
}

export const EMPTY_PANDOC_STATUS: PandocStatus = {
  ok: true,
  state: 'missing',
  pinnedVersion: PANDOC_VERSION,
  installedVersion: '',
  platform: 'unknown',
  supported: false,
  binaryPath: '',
  installDir: '',
  assetUrl: '',
  assetFilename: '',
  approxBytes: 0,
  sha256: '',
  error: '',
};

const ALLOWED_DOWNLOAD_HOSTS = new Set([
  'github.com',
  'objects.githubusercontent.com',
  'release-assets.githubusercontent.com',
]);

export function isAllowedPandocDownloadUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;
    return ALLOWED_DOWNLOAD_HOSTS.has(parsed.hostname.toLowerCase());
  } catch {
    return false;
  }
}

export function isValidPandocFormat(value: string): value is PandocFormatId {
  return PANDOC_FORMAT_IDS.includes(value as PandocFormatId);
}

export function getPandocFormat(id: PandocFormatId): PandocFormatSpec {
  return PANDOC_FORMATS.find((f) => f.id === id) ?? PANDOC_FORMATS[0];
}

export function detectPandocFormatFromPath(filePath: string): PandocFormatId | null {
  const lower = String(filePath || '').trim().toLowerCase();
  for (const spec of PANDOC_FORMATS) {
    if (spec.extensions.some((ext) => lower.endsWith(ext))) {
      return spec.id;
    }
  }
  return null;
}

const KNOWN_DOC_EXTENSIONS = /\.(md|markdown|mdx|txt|docx|epub|tex|ltx|latex|html|htm|odt|rtf|fb2)$/i;

export function detectPathSeparator(samplePath?: string, platform?: string): '\\' | '/' {
  // a concrete path sample decides first; an explicit platform key decides when
  // there is no sample (never let the host navigator override it); otherwise the
  // host navigator is the last resort
  const sample = String(samplePath || '').trim();
  if (sample) {
    if (/^[A-Za-z]:([\\/]|$)/.test(sample) || sample.startsWith('\\\\')) return '\\';
    if (sample.includes('\\') && !sample.includes('/')) return '\\';
    if (sample.startsWith('/')) return '/';
  }
  if (platform) {
    const p = platform.trim().toLowerCase();
    if (/^win/.test(p)) return '\\';
    if (/^(mac|linux)/.test(p)) return '/';
  }
  const nav = (globalThis as { navigator?: { platform?: string; userAgent?: string; userAgentData?: { platform?: string } } }).navigator;
  const navPlat = nav?.userAgentData?.platform || nav?.platform || nav?.userAgent || '';
  if (/\bwin/i.test(navPlat)) return '\\';
  return '/';
}

export function normalizePlatformPath(rawPath: string, sep?: '\\' | '/', platform?: string): string {
  const s = String(rawPath || '').trim();
  if (!s) return '';
  const targetSep = sep ?? detectPathSeparator(s, platform);
  let out = s.replace(/[\\/]+/g, targetSep);
  if (targetSep === '\\') {
    if (out.length > 3 && out.endsWith('\\')) out = out.replace(/\\+$/, '');
  } else if (out.length > 1 && out.endsWith('/')) {
    out = out.replace(/\/+$/, '');
  }
  return out;
}

export function joinPlatformPath(dir: string, name: string, platform?: string): string {
  const cleanName = String(name || '').trim().replace(/^[\\/]+/, '');
  const rawDir = String(dir || '').trim();
  if (!rawDir) return cleanName;
  const sep = detectPathSeparator(rawDir, platform);
  const normDir = normalizePlatformPath(rawDir, sep, platform);
  if (!cleanName) return normDir;
  const normName = cleanName.replace(/[\\/]+/g, sep);
  if (normDir.endsWith(sep)) return `${normDir}${normName}`;
  return `${normDir}${sep}${normName}`;
}

export function getPathBaseName(rawPath: string): string {
  const s = String(rawPath || '').trim().replace(/[\\/]+$/, '');
  if (!s) return '';
  const parts = s.split(/[\\/]/);
  return parts[parts.length - 1] || '';
}

export function getPathDirName(rawPath: string, platform?: string): string {
  const s = String(rawPath || '').trim().replace(/[\\/]+$/, '');
  if (!s) return '';
  const sep = detectPathSeparator(s, platform);
  const lastIdx = Math.max(s.lastIndexOf('/'), s.lastIndexOf('\\'));
  if (lastIdx < 0) return '';
  if (lastIdx === 0) return sep;
  if (lastIdx === 2 && /^[A-Za-z]:/.test(s)) return s.slice(0, 3);
  return normalizePlatformPath(s.slice(0, lastIdx), sep, platform);
}

export function stripKnownDocumentExtension(name: string): string {
  return String(name || '').trim().replace(KNOWN_DOC_EXTENSIONS, '');
}

export function buildPandocOutputName(
  baseName: string,
  format: PandocFormatId,
  options?: { stripExtension?: boolean },
): string {
  const spec = getPandocFormat(format);
  const cleaned = String(baseName || 'document')
    .replace(/[\\/:*?"<>|]+/g, '_')
    .trim();
  const stemRaw =
    options?.stripExtension === false
      ? cleaned
      : options?.stripExtension === true
        ? cleaned.replace(/\.[^.]+$/, '')
        : stripKnownDocumentExtension(cleaned);
  const stem = stemRaw.replace(/[. ]+$/, '').trim() || 'document';
  return `${stem}${spec.extension}`;
}

export function formatPandocPathPlaceholder(
  kind: 'source' | 'dir' | 'output',
  format: PandocFormatId = 'docx',
  platform?: string,
): string {
  const isWin = detectPathSeparator(undefined, platform) === '\\';
  const ext = getPandocFormat(format).extension;
  if (kind === 'dir') {
    return isWin ? 'C:\\Users\\user\\Books\\project' : '/home/user/books/project';
  }
  if (kind === 'output') {
    return isWin ? `C:\\Users\\user\\Documents\\output${ext}` : `/home/user/documents/output${ext}`;
  }
  return isWin ? 'C:\\Users\\user\\Documents\\document.docx' : '/home/user/documents/document.docx';
}

export function formatBytesCompact(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  if (bytes < 1024) return `${Math.round(bytes)} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export interface SplitChapter {
  file: string;
  title: string;
  content: string;
  sections: Array<{ name: string; href: string }>;
}

export interface SplitBookOptions {
  title: string;
  authors?: string;
  language?: string;
  splitLevel?: 0 | 1 | 2;
  mediaDirName?: string;
  coverRelPath?: string;
}

export interface SplitBookResult {
  bookYaml: string;
  tocYaml: string;
  chapters: SplitChapter[];
  /** Mapping of original image path (normalized posix) to new relative path (`images/imgNN.ext`). */
  mediaMap: Record<string, string>;
}

function escapeYamlScalar(value: string): string {
  const s = String(value || '').replace(/\r?\n/g, ' ').trim();
  if (!s) return '""';
  if (/[:#[\]{}&*!|>'"%@`,?]/.test(s) || /^\s|\s$/.test(s)) {
    return `"${s.replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"`;
  }
  return s;
}

function normalizeImageRef(raw: string): string {
  return String(raw || '')
    .trim()
    .replace(/\\/g, '/')
    .replace(/^\.\//, '');
}

/**
 * Splits Pandoc-generated Markdown into Matan book artifacts (`book.yaml`,
 * `toc.yaml`, `chapter_NN.md` chapters) while respecting fenced code blocks
 * and rewriting extracted image references to `images/imgNN.<ext>`.
 */
export function splitMarkdownIntoBook(
  markdown: string,
  options: SplitBookOptions,
): SplitBookResult {
  const splitLevel = options.splitLevel ?? 1;
  const mediaDirName = (options.mediaDirName || 'images').replace(/^\/+|\/+$/g, '') || 'images';
  const lines = String(markdown || '').replace(/\r\n/g, '\n').split('\n');

  const mediaMap: Record<string, string> = {};
  let imgCounter = 0;

  const rewriteMediaLinks = (line: string): string => {
    return line.replace(/!\[([^\]]*)\]\(([^)\s]+)(\s+"[^"]*")?\)/g, (full, alt, rawSrc, titlePart) => {
      if (/^(https?:|data:)/i.test(rawSrc)) return full;
      const norm = normalizeImageRef(rawSrc);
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
  };

  interface RawChapter {
    title: string;
    lines: string[];
  }

  const rawChapters: RawChapter[] = [];
  let current: RawChapter | null = null;
  let inFence = false;
  let fenceChar = '';
  let fenceLen = 0;

  const flushCurrent = () => {
    if (!current) return;
    while (current.lines.length > 0 && !current.lines[current.lines.length - 1].trim()) {
      current.lines.pop();
    }
    rawChapters.push(current);
    current = null;
  };

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    const fenceMatch = /^(`{3,}|~{3,})/.exec(trimmed);
    if (fenceMatch) {
      const marker = fenceMatch[1];
      if (!inFence) {
        inFence = true;
        fenceChar = marker[0];
        fenceLen = marker.length;
      } else if (marker[0] === fenceChar && marker.length >= fenceLen) {
        inFence = false;
        fenceChar = '';
        fenceLen = 0;
      }
      if (!current) current = { title: options.title || 'Chapter 1', lines: [] };
      current.lines.push(rawLine);
      continue;
    }

    if (!inFence && splitLevel > 0) {
      const hMatch = /^(#{1,6})\s+(.+?)\s*#*$/.exec(rawLine);
      if (hMatch && hMatch[1].length <= splitLevel) {
        const headingTitle = hMatch[2].trim();
        if (current && current.lines.some((l) => l.trim().length > 0)) {
          flushCurrent();
        } else if (current) {
          current = null;
        }
        current = { title: headingTitle, lines: [`# ${headingTitle}`, ''] };
        continue;
      }
    }

    const rewritten = inFence ? rawLine : rewriteMediaLinks(rawLine);
    if (!current) {
      current = { title: options.title || 'Chapter 1', lines: [] };
    }
    current.lines.push(rewritten);
  }
  flushCurrent();

  if (rawChapters.length === 0) {
    rawChapters.push({
      title: options.title || 'Chapter 1',
      lines: [`# ${options.title || 'Chapter 1'}`, ''],
    });
  }

  const chapters: SplitChapter[] = rawChapters.map((ch, idx) => {
    const file = `chapter_${String(idx + 1).padStart(2, '0')}.md`;
    const sections: Array<{ name: string; href: string }> = [];
    const seenSlugs = new Set<string>();
    let secFence = false;
    let secMarker = '';
    for (const line of ch.lines) {
      const t = line.trim();
      const fm = /^(`{3,}|~{3,})/.exec(t);
      if (fm) {
        if (!secFence) {
          secFence = true;
          secMarker = fm[1][0];
        } else if (fm[1][0] === secMarker) {
          secFence = false;
          secMarker = '';
        }
        continue;
      }
      if (secFence) continue;
      const hm = /^##\s+(.+?)\s*#*$/.exec(line);
      if (!hm) continue;
      const secTitle = hm[1].trim();
      const slug = headingSlug(secTitle);
      if (!slug || seenSlugs.has(slug)) continue;
      seenSlugs.add(slug);
      sections.push({ name: secTitle, href: `${file}#${slug}` });
    }
    const content = ch.lines.join('\n').trimEnd() + '\n';
    return { file, title: ch.title, content, sections };
  });

  const bookLines: string[] = [`title: ${escapeYamlScalar(options.title || 'Imported Book')}`];
  const authorList = String(options.authors || '')
    .split(',')
    .map((a) => a.trim())
    .filter(Boolean);
  if (authorList.length > 0) {
    bookLines.push('authors:');
    for (const a of authorList) {
      bookLines.push(`  - ${escapeYamlScalar(a)}`);
    }
  }
  if (options.language) {
    bookLines.push(`language: ${escapeYamlScalar(options.language)}`);
  }
  if (options.coverRelPath) {
    bookLines.push(`cover: ${escapeYamlScalar(options.coverRelPath)}`);
  } else {
    const firstMedia = Object.values(mediaMap)[0];
    if (firstMedia) {
      bookLines.push(`cover: ${escapeYamlScalar(firstMedia)}`);
    }
  }
  const bookYaml = `${bookLines.join('\n')}\n`;

  const tocLines: string[] = [
    `- name: ${escapeYamlScalar(options.title || 'Imported Book')}`,
    '  items:',
  ];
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
  const tocYaml = `${tocLines.join('\n')}\n`;

  return { bookYaml, tocYaml, chapters, mediaMap };
}
