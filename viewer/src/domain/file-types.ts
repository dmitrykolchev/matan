// Shared file-type classifier, badge labels, Monaco language mapping, and size formatting.

export type FileViewKind = 'markdown' | 'code' | 'image' | 'convertible-text' | 'convertible-binary' | 'binary';

export const IMAGE_EXTENSIONS = new Set([
  '.png', '.jpg', '.jpeg', '.gif', '.webp', '.svg', '.bmp', '.ico', '.avif',
]);

export const MARKDOWN_EXTENSIONS = new Set([
  '.md', '.markdown', '.mdx',
]);

export const CONVERTIBLE_TEXT_EXTENSIONS = new Set([
  '.csv', '.tsv', '.json', '.jsonc', '.yaml', '.yml', '.ipynb',
  '.xml', '.toml', '.ini', '.cfg', '.conf', '.tex', '.fb2',
]);

export const CONVERTIBLE_BINARY_EXTENSIONS = new Set([
  '.exe', '.dll', '.sys', '.ocx', '.cpl', '.scr', '.zip',
  '.pdf', '.db', '.sqlite', '.sqlite3',
  '.tar', '.gz', '.tgz', '.7z',
  // office documents: previewed through the managed Pandoc binary
  '.docx', '.odt',
  // playable media: the converter renders a native player instead of a hex dump
  '.mp3', '.wav', '.ogg', '.oga', '.m4a', '.aac', '.flac', '.opus',
  '.mp4', '.m4v', '.webm', '.mov', '.ogv',
]);

export const TEXT_EDIT_EXTENSIONS = new Set([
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

const EXT_TO_MONACO_LANG: Record<string, string> = {
  '.md': 'markdown',
  '.markdown': 'markdown',
  '.mdx': 'markdown',
  '.js': 'javascript',
  '.mjs': 'javascript',
  '.cjs': 'javascript',
  '.jsx': 'javascript',
  '.ts': 'typescript',
  '.mts': 'typescript',
  '.cts': 'typescript',
  '.tsx': 'typescript',
  '.json': 'json',
  '.jsonc': 'json',
  '.ipynb': 'json',
  '.yaml': 'yaml',
  '.yml': 'yaml',
  '.xml': 'xml',
  '.svg': 'xml',
  '.html': 'html',
  '.htm': 'html',
  '.css': 'css',
  '.scss': 'scss',
  '.less': 'less',
  '.py': 'python',
  '.rs': 'rust',
  '.go': 'go',
  '.java': 'java',
  '.kt': 'kotlin',
  '.cs': 'csharp',
  '.c': 'c',
  '.h': 'c',
  '.cpp': 'cpp',
  '.cc': 'cpp',
  '.cxx': 'cpp',
  '.hpp': 'cpp',
  '.sh': 'shell',
  '.bash': 'shell',
  '.zsh': 'shell',
  '.ps1': 'powershell',
  '.bat': 'bat',
  '.cmd': 'bat',
  '.sql': 'sql',
  '.graphql': 'graphql',
  '.gql': 'graphql',
  '.lua': 'lua',
  '.rb': 'ruby',
  '.php': 'php',
  '.swift': 'swift',
  '.dart': 'dart',
  '.ini': 'ini',
  '.cfg': 'ini',
  '.conf': 'ini',
  '.toml': 'ini',
  '.env': 'ini',
  '.csv': 'plaintext',
  '.tsv': 'plaintext',
  '.txt': 'plaintext',
  '.log': 'plaintext',
  '.tex': 'plaintext',
  '.bib': 'plaintext',
  '.rst': 'restructuredtext',
  '.adoc': 'plaintext',
};

const EXT_BADGE: Record<string, string> = {
  '.md': 'MD',
  '.markdown': 'MD',
  '.mdx': 'MDX',
  '.ts': 'TS',
  '.tsx': 'TSX',
  '.js': 'JS',
  '.jsx': 'JSX',
  '.mjs': 'MJS',
  '.cjs': 'CJS',
  '.py': 'PY',
  '.rs': 'RS',
  '.go': 'GO',
  '.java': 'JVM',
  '.kt': 'KT',
  '.cs': 'C#',
  '.c': 'C',
  '.h': 'H',
  '.cpp': 'C++',
  '.hpp': 'HPP',
  '.css': 'CSS',
  '.scss': 'SCSS',
  '.html': 'HTML',
  '.xml': 'XML',
  '.svg': 'SVG',
  '.json': 'JSON',
  '.jsonc': 'JSON',
  '.ipynb': 'IPYNB',
  '.yaml': 'YAML',
  '.yml': 'YAML',
  '.toml': 'TOML',
  '.ini': 'INI',
  '.csv': 'CSV',
  '.tsv': 'TSV',
  '.sql': 'SQL',
  '.sh': 'SH',
  '.ps1': 'PS1',
  '.txt': 'TXT',
  '.log': 'LOG',
  '.exe': 'PE',
  '.dll': 'DLL',
  '.sys': 'SYS',
  '.zip': 'ZIP',
  '.tar': 'TAR',
  '.gz': 'GZ',
  '.tgz': 'TGZ',
  '.7z': '7Z',
  '.pdf': 'PDF',
  '.db': 'DB',
  '.sqlite': 'SQLITE',
  '.sqlite3': 'SQLITE',
  '.png': 'PNG',
  '.jpg': 'JPG',
  '.jpeg': 'JPG',
  '.gif': 'GIF',
  '.webp': 'WEBP',
  '.bmp': 'BMP',
  '.ico': 'ICO',
  '.avif': 'AVIF',
};

export function fileExtension(filePath: string): string {
  const raw = String(filePath || '');
  // scheme URLs carry a query and a fragment that are not part of the name;
  // local paths may legally contain # and ? (e.g. "Аудит #1.md"), so for
  // them those characters stay filename characters
  const clean = /^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(raw) ? raw.split(/[?#]/)[0] : raw;
  const base = clean.split(/[\\/]/).pop() || '';
  const dot = base.lastIndexOf('.');
  if (dot <= 0) return '';
  return base.slice(dot).toLowerCase();
}

export function fileBaseName(filePath: string): string {
  const clean = String(filePath || '').replace(/\\/g, '/').replace(/\/+$/, '');
  return clean.split('/').pop() || filePath;
}

export function isMarkdownFile(filePath: string): boolean {
  return MARKDOWN_EXTENSIONS.has(fileExtension(filePath));
}

export function isImageFile(filePath: string): boolean {
  return IMAGE_EXTENSIONS.has(fileExtension(filePath));
}

export function isTextEditableFile(filePath: string): boolean {
  const ext = fileExtension(filePath);
  if (TEXT_EDIT_EXTENSIONS.has(ext)) return true;
  const base = fileBaseName(filePath).toLowerCase();
  return TEXT_EDIT_BASENAMES.has(base);
}

export function classifyFileKind(filePath: string, customPluginExts?: Set<string>, detectedBinary?: boolean): FileViewKind {
  const ext = fileExtension(filePath);
  if (isImageFile(filePath)) return 'image';
  if (isMarkdownFile(filePath)) return 'markdown';
  if (customPluginExts && ext && customPluginExts.has(ext)) {
    return detectedBinary || CONVERTIBLE_BINARY_EXTENSIONS.has(ext) ? 'convertible-binary' : 'convertible-text';
  }
  if (CONVERTIBLE_TEXT_EXTENSIONS.has(ext)) return 'convertible-text';
  if (CONVERTIBLE_BINARY_EXTENSIONS.has(ext)) return 'convertible-binary';
  if (detectedBinary) return 'binary';
  if (isTextEditableFile(filePath)) return 'code';
  if (/\.(bin|dat|so|dylib|o|a|lib|class|wasm|pdf|zip|gz|tar|7z|rar|mp3|mp4|wav|ogg|mov|avi|db|sqlite|sqlite3|ttf|otf|woff|woff2)$/i.test(filePath)) {
    return 'binary';
  }
  return 'code';
}

export function monacoLanguageForFile(filePath: string): string {
  const ext = fileExtension(filePath);
  if (ext && EXT_TO_MONACO_LANG[ext]) return EXT_TO_MONACO_LANG[ext];
  // monaco has no makefile language: the basename maps to plaintext instead of
  // a dead language id
  if (fileBaseName(filePath).toLowerCase() === 'dockerfile') return 'dockerfile';
  return 'plaintext';
}

export function fileBadgeLabel(filePath: string): string {
  const ext = fileExtension(filePath);
  if (ext && EXT_BADGE[ext]) return EXT_BADGE[ext];
  if (ext) return ext.slice(1, 5).toUpperCase();
  const base = fileBaseName(filePath).toLowerCase();
  if (base === 'makefile') return 'MK';
  if (base === 'dockerfile') return 'DKR';
  return 'FILE';
}

export function formatFileSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(bytes < 10 * 1024 ? 1 : 0)} KB`;
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

export function imageMimeForFile(filePath: string): string {
  const ext = fileExtension(filePath);
  switch (ext) {
    case '.png': return 'image/png';
    case '.jpg':
    case '.jpeg': return 'image/jpeg';
    case '.gif': return 'image/gif';
    case '.webp': return 'image/webp';
    case '.svg': return 'image/svg+xml';
    case '.bmp': return 'image/bmp';
    case '.ico': return 'image/x-icon';
    case '.avif': return 'image/avif';
    default: return 'application/octet-stream';
  }
}
