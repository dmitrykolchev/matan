// release updates: at startup the app asks GitHub for the latest release of the
// repository, at most once a day (the time of the check lives in settings.json).
// One request a day is far inside the anonymous API limit of 60 requests an hour
// that the book downloads share, and api.github.com sends the CORS header, so
// both the Tauri webview and the browser dev mode can fetch it. The app cannot
// replace its own installer from the webview, so the dialog leads to the release
// page, where the installer for the platform is downloaded.

export const RELEASES_URL = 'https://github.com/dmitrykolchev/matan/releases/latest';
export const DAY_MS = 24 * 60 * 60 * 1000;

export interface LatestRelease {
  version: string;
  name: string;
}

// "1.3.4" and "v1.3.4" → [1, 3, 4]; a part that is not a number counts as 0
export function parseVersion(text: string): number[] {
  return (text || '')
    .replace(/^v/i, '')
    .split('.')
    .map((part) => parseInt(part, 10) || 0);
}

// > 0 when a is newer than b, < 0 when older, 0 when the same
export function compareVersions(a: string, b: string): number {
  const x = parseVersion(a);
  const y = parseVersion(b);
  const n = Math.max(x.length, y.length);
  for (let i = 0; i < n; i++) {
    const d = (x[i] ?? 0) - (y[i] ?? 0);
    if (d !== 0) return d < 0 ? -1 : 1;
  }
  return 0;
}

// the latest release of the repository; null when GitHub is unreachable, the
// endpoint answers 404 when the repository has no releases
export async function fetchLatestRelease(): Promise<LatestRelease | null> {
  try {
    const res = await fetch('https://api.github.com/repos/dmitrykolchev/matan/releases/latest', {
      headers: { Accept: 'application/vnd.github+json' },
    });
    if (!res.ok) return null;
    const body = await res.json();
    const tag = String(body.tag_name ?? '');
    if (!tag) return null;
    return { version: tag.replace(/^v/i, ''), name: String(body.name ?? tag) };
  } catch {
    return null;
  }
}
