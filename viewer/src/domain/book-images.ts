// Images a book ships next to its markdown: the cover and the pictures the
// markdown links to. The app origin (tauri://localhost in the Tauri shell, the
// vite dev-server in the browser) does not serve the book folder, so a relative
// image path like images/pic.png cannot be a plain <img src>: every image is read
// through the app file API as base64 and becomes a data: URL. The cache keeps one
// read per file, so re-opening a chapter costs nothing.
import { readBookBinary } from './api'

const MIME: Record<string, string> = {
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  gif: 'image/gif',
  webp: 'image/webp',
  svg: 'image/svg+xml',
  bmp: 'image/bmp',
  ico: 'image/x-icon',
  // media the ![alt](src) syntax plays: audio and video next to the markdown
  mp3: 'audio/mpeg',
  wav: 'audio/wav',
  ogg: 'audio/ogg',
  oga: 'audio/ogg',
  m4a: 'audio/mp4',
  aac: 'audio/aac',
  flac: 'audio/flac',
  opus: 'audio/ogg',
  mp4: 'video/mp4',
  m4v: 'video/mp4',
  webm: 'video/webm',
  mov: 'video/quicktime',
  ogv: 'video/ogg',
}

// a markdown image reference: ![alt](src)
const IMAGE_REF = /!\[[^\]]*\]\(([^)\s]+)\)/g

// a book-relative image path: no scheme, no leading slash, no parent folder, and
// the extension the app can read
function isBookImage(src: string): boolean {
  if (!src || src.includes('..') || src.startsWith('/') || src.includes(':')) return false;
  const ext = src.split('.').pop()?.toLowerCase() ?? '';
  return !!MIME[ext];
}

function mimeOf(src: string): string {
  const ext = src.split('.').pop()?.toLowerCase() ?? '';
  return MIME[ext] ?? 'application/octet-stream';
}

// root + file path -> data URL, bounded LRU cache (max 80 images to avoid unbounded RAM growth)
const MAX_CACHE_ENTRIES = 80;
const cache = new Map<string, string>();

export function clearBookImageCache(root?: string): void {
  if (!root) {
    cache.clear();
    return;
  }
  const prefix = `${root}#`;
  for (const key of cache.keys()) {
    if (key.startsWith(prefix)) cache.delete(key);
  }
}

async function dataUrl(root: string, path: string): Promise<string> {
  const key = `${root}#${path}`;
  const cached = cache.get(key);
  if (cached !== undefined) {
    // refresh LRU recency
    cache.delete(key);
    cache.set(key, cached);
    return cached;
  }
  // the book folder is passed per read, so the open book and any book of the
  // library go through the same call
  const res = await readBookBinary(root, path);
  const url = res.ok && res.content ? `data:${mimeOf(path)};base64,${res.content}` : '';
  if (url) {
    if (cache.size >= MAX_CACHE_ENTRIES) {
      const oldest = cache.keys().next().value;
      if (oldest !== undefined) cache.delete(oldest);
    }
    cache.set(key, url);
  }
  return url;
}

// the cover of a book for the start screen (cover.* in the book folder), '' when
// the book has no cover
export async function coverUrl(root: string, cover: string): Promise<string> {
  if (!root || !cover) return '';
  return dataUrl(root, cover);
}

// rewrite the markdown so every relative image/media reference (images plus
// audio/video for the ![alt](src) players) carries a data: URL: the renderer
// sees the final src, the canonical app-markdown component is unchanged.
// A file the book does not have keeps the original reference, so the renderer
// shows its alt text instead of a broken icon
export async function resolveImages(content: string, root: string): Promise<string> {
  if (!content || !root) return content;
  const srcs = new Set<string>();
  for (const match of content.matchAll(IMAGE_REF)) {
    const src = match[1];
    if (isBookImage(src)) srcs.add(src);
  }
  if (srcs.size === 0) return content;
  const srcList = Array.from(srcs);
  const resolvedList = await Promise.all(srcList.map((src) => dataUrl(root, src)));
  const urls = new Map<string, string>();
  srcList.forEach((src, idx) => urls.set(src, resolvedList[idx]));
  return content.replace(IMAGE_REF, (whole, src: string) => {
    const url = urls.get(src);
    return url ? whole.replace(`(${src})`, `(${url})`) : whole;
  });
}

// the same rewrite for a library file: its images live next to the file, outside
// the book folder, so the book binary API cannot serve them — the caller passes
// a loader that resolves one book-relative reference to a URL
export async function resolveLibraryImages(
  content: string,
  load: (relPath: string) => Promise<string>,
): Promise<string> {
  if (!content) return content;
  const srcs = new Set<string>();
  for (const match of content.matchAll(IMAGE_REF)) {
    const src = match[1];
    if (isBookImage(src)) srcs.add(src);
  }
  if (srcs.size === 0) return content;
  const srcList = Array.from(srcs);
  const resolvedList = await Promise.all(srcList.map((src) => load(src)));
  const urls = new Map<string, string>();
  srcList.forEach((src, idx) => urls.set(src, resolvedList[idx]));
  return content.replace(IMAGE_REF, (whole, src: string) => {
    const url = urls.get(src);
    return url ? whole.replace(`(${src})`, `(${url})`) : whole;
  });
}
