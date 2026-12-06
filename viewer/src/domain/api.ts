// Renderer API client: the Electron main process starts a local HTTP server
// (server.js) that serves the built renderer and a small file API bound to the
// book root. Everything travels over same-origin fetch, no node integration.

export interface BookConfig {
  root: string;
  contents: string;
}

export interface FileResult {
  ok: boolean;
  content?: string;
  size?: number;
  mtimeMs?: number;
}

export async function fetchConfig(): Promise<BookConfig> {
  const res = await fetch('/api/config');
  if (!res.ok) throw new Error('config unavailable');
  return res.json();
}

export async function readFile(path: string): Promise<FileResult> {
  const res = await fetch('/api/file?path=' + encodeURIComponent(path));
  if (res.status === 404) return { ok: false };
  if (!res.ok) return { ok: false };
  return res.json();
}

export async function writeFile(path: string, content: string): Promise<FileResult> {
  const res = await fetch('/api/file', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ path, content }),
  });
  if (!res.ok) return { ok: false };
  return res.json();
}
