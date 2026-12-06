// Renderer API client. In the Tauri shell the file API is a set of Rust
// commands (get_config, read_file, write_file, choose_root); in the plain
// browser dev mode the same calls go over the local HTTP server (server.js),
// so the renderer code is identical in both modes.

import { invoke } from '@tauri-apps/api/core';

export interface BookConfig {
  root: string;
  contents: string;
  toc: string;
}

export interface FileResult {
  ok: boolean;
  content?: string;
  size?: number;
  mtimeMs?: number;
}

// Tauri injects __TAURI_INTERNALS__ into the webview; a plain browser has none
export function isTauri(): boolean {
  return typeof (window as any).__TAURI_INTERNALS__ !== 'undefined';
}

export async function fetchConfig(): Promise<BookConfig> {
  if (isTauri()) return invoke('get_config');
  const res = await fetch('/api/config');
  if (!res.ok) throw new Error('config unavailable');
  return res.json();
}

export async function readFile(path: string): Promise<FileResult> {
  if (isTauri()) return invoke('read_file', { path });
  const res = await fetch('/api/file?path=' + encodeURIComponent(path));
  if (!res.ok) return { ok: false };
  return res.json();
}

export async function writeFile(path: string, content: string): Promise<FileResult> {
  if (isTauri()) return invoke('write_file', { path, content });
  const res = await fetch('/api/file', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ path, content }),
  });
  if (!res.ok) return { ok: false };
  return res.json();
}

// native folder picker, resolves to the chosen book root (null on cancel)
export async function chooseBookRoot(): Promise<string | null> {
  if (!isTauri()) return null;
  return invoke('choose_root');
}

// menu items in the native menu bar emit "shortcut" events from Rust
export function onAppShortcut(handler: (name: string) => void): void {
  if (!isTauri()) return;
  void import('@tauri-apps/api/event').then(({ listen }) => {
    listen<string>('shortcut', (event) => handler(event.payload)).catch(() => undefined);
  });
}
