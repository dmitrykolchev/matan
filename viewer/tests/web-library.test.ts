import fs from 'fs';
import os from 'os';
import path from 'path';
import { fileURLToPath } from 'url';
import { zipSync } from 'fflate';
import { beforeEach, describe, expect, it } from 'vitest';

import {
  isValidLibraryId,
  listLibraryBooks,
  resolveLibraryZipPath,
  startServer,
} from '../server.js';
import { importLocalZipBook } from '../src/domain/api';
import {
  getWebLibraryBook,
  isLocalZipWebRoot,
  isWebLibraryRoot,
  listWebLibraryEntries,
  listWebLibraryMarkdown,
  localZipBookId,
  putWebLibraryBook,
  readWebLibraryBinary,
  readWebLibraryFile,
  removeWebLibraryBook,
  resetWebLibraryMemoryStore,
  webLibraryIdFromRoot,
  webLibraryRoot,
} from '../src/domain/web-library-storage';

const here = path.dirname(fileURLToPath(import.meta.url));
const viewerDir = path.resolve(here, '..');

// The real <repo>/library folder is untracked local state: it differs per
// machine and does not exist in a fresh clone, so the server tests build a
// hermetic fixture instead — one zip+yaml pair with a cover, one coverless
// pair, and a stray non-zip file that must be ignored.
const TINY_PNG = Uint8Array.from(
  Buffer.from(
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
    'base64'
  )
);

function createFixtureLibrary(): string {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'matan-library-test-'));
  fs.writeFileSync(path.join(dir, 'alpha.yaml'), 'title: Alpha Book\n');
  fs.writeFileSync(path.join(dir, 'alpha.zip'), zipSync({ 'cover.png': TINY_PNG }));
  fs.writeFileSync(path.join(dir, 'beta.zip'), Buffer.from('beta is not a real zip'));
  fs.writeFileSync(path.join(dir, 'notes.txt'), 'must be ignored by the listing');
  return dir;
}

describe('web library server helpers', () => {
  it('validates library IDs strictly and rejects traversal', () => {
    expect(isValidLibraryId('analysis')).toBe(true);
    expect(isValidLibraryId('user-guide-en')).toBe(true);
    expect(isValidLibraryId('book_01.v2')).toBe(true);

    expect(isValidLibraryId('')).toBe(false);
    expect(isValidLibraryId('.')).toBe(false);
    expect(isValidLibraryId('..')).toBe(false);
    expect(isValidLibraryId('../secret')).toBe(false);
    expect(isValidLibraryId('sub/book')).toBe(false);
    expect(isValidLibraryId('sub\\book')).toBe(false);
    expect(isValidLibraryId('a..b')).toBe(false);
  });

  it('resolves existing zip paths inside libraryDir and rejects missing/traversal', () => {
    const dir = createFixtureLibrary();
    try {
      const resolved = resolveLibraryZipPath(dir, 'alpha');
      expect(resolved).toBeTruthy();
      expect(resolved!.endsWith(`${path.sep}alpha.zip`)).toBe(true);

      expect(resolveLibraryZipPath(dir, 'does-not-exist')).toBeNull();
      expect(resolveLibraryZipPath(dir, '../viewer/package')).toBeNull();
      expect(resolveLibraryZipPath('', 'alpha')).toBeNull();
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });

  it('lists curated zip + yaml pairs from library folder', () => {
    const dir = createFixtureLibrary();
    try {
      const books = listLibraryBooks(dir);
      expect(books.map((b) => b.id)).toEqual(['alpha', 'beta']);

      const alpha = books.find((b) => b.id === 'alpha')!;
      expect(alpha.zipFile).toBe('alpha.zip');
      expect(alpha.zipSize).toBeGreaterThan(0);
      expect(alpha.metaYaml).toContain('title:');
      expect(alpha.hasCover).toBe(true);

      const beta = books.find((b) => b.id === 'beta')!;
      expect(beta.metaYaml).toBe('');
      expect(beta.hasCover).toBe(false);
    } finally {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  });
});

describe('web library HTTP server', () => {
  it('serves library endpoints and blocks local/write APIs in webLibrary mode', async () => {
    const libraryDir = createFixtureLibrary();
    const srv = await startServer({
      distDir: path.join(viewerDir, 'dist'),
      root: '',
      booksDir: '',
      libraryDir,
      webLibrary: true,
      port: 0,
      host: '127.0.0.1',
    });

    const baseUrl = `http://127.0.0.1:${srv.port}`;
    try {
      const cfgRes = await fetch(`${baseUrl}/api/config`);
      expect(cfgRes.status).toBe(200);
      const cfg = (await cfgRes.json()) as {
        webLibrary: boolean;
        root: string;
        booksDir: string;
        platform: string;
      };
      expect(cfg.webLibrary).toBe(true);
      expect(cfg.root).toBe('');
      expect(cfg.booksDir).toBe('');
      const expectedPlatform =
        process.platform === 'win32'
          ? 'windows'
          : process.platform === 'darwin'
            ? 'macos'
            : process.platform === 'linux'
              ? 'linux'
              : 'unknown';
      expect(cfg.platform).toBe(expectedPlatform);

      const listRes = await fetch(`${baseUrl}/api/library`);
      expect(listRes.status).toBe(200);
      const catalog = (await listRes.json()) as Array<{
        id: string;
        zipSize: number;
        metaYaml: string;
        hasCover: boolean;
      }>;
      expect(catalog.map((b) => b.id)).toEqual(['alpha', 'beta']);

      const zipRes = await fetch(`${baseUrl}/api/library/book?id=alpha`);
      expect(zipRes.status).toBe(200);
      expect(zipRes.headers.get('content-type')).toContain('application/zip');
      const zipBuf = await zipRes.arrayBuffer();
      expect(zipBuf.byteLength).toBe(fs.statSync(path.join(libraryDir, 'alpha.zip')).size);

      const badIdRes = await fetch(`${baseUrl}/api/library/book?id=../etc/passwd`);
      expect(badIdRes.status).toBe(400);

      const missingRes = await fetch(`${baseUrl}/api/library/book?id=missing-book`);
      expect(missingRes.status).toBe(404);

      // alpha carries a cover inside its zip; beta does not
      const coverRes = await fetch(`${baseUrl}/api/library/cover?id=alpha`);
      expect(coverRes.status).toBe(200);
      expect(coverRes.headers.get('content-type')).toMatch(/^image\//);

      const noCoverRes = await fetch(`${baseUrl}/api/library/cover?id=beta`);
      expect(noCoverRes.status).toBe(404);

      const blockedPaths = [
        '/api/books',
        '/api/booksdir',
        '/api/file?path=toc.yaml',
        '/api/anyfile?path=/etc/passwd',
        '/api/book',
        '/api/bookroot',
        '/api/openfiles',
        '/api/demoasked',
        '/api/updatecheck',
      ];
      for (const p of blockedPaths) {
        const r = await fetch(`${baseUrl}${p}`);
        expect(r.status).toBe(403);
      }
    } finally {
      await new Promise<void>((resolve) => srv.server.close(() => resolve()));
      fs.rmSync(libraryDir, { recursive: true, force: true });
    }
  });
});

describe('web library client storage (memory fallback)', () => {
  beforeEach(() => {
    resetWebLibraryMemoryStore();
  });

  it('handles web-lib root prefixes cleanly', () => {
    const r = webLibraryRoot('analysis');
    expect(r).toBe('web-lib:analysis');
    expect(isWebLibraryRoot(r)).toBe(true);
    expect(isWebLibraryRoot('/tmp/book')).toBe(false);
    expect(webLibraryIdFromRoot(r)).toBe('analysis');
  });

  it('stores books, injects sidecar metaYaml fallback, reads text/binary files, and deletes', async () => {
    const svgText = '<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"></svg>';
    await putWebLibraryBook(
      'sample',
      [
        { path: './toc.yaml', content: '- name: Intro\n  href: chapter_01.md\n' },
        { path: 'chapter_01.md', content: '# Intro\nHello math.' },
        { path: 'notes/extra.markdown', content: 'Extra notes' },
        { path: 'cover.png', content: 'iVBORw0KGgo=', encoding: 'base64' },
        { path: 'images/diagram.svg', content: svgText },
      ],
      {
        name: 'Sample Book',
        zipSize: 1234,
        metaYaml: 'title: Sample Book\nauthors:\n  - Author A\n',
      }
    );

    const book = await getWebLibraryBook('sample');
    expect(book).not.toBeNull();
    expect(book!.cover).toBe('cover.png');

    // Sidecar metaYaml used as book.yaml when absent from zip
    const bookYaml = await readWebLibraryFile('sample', 'book.yaml');
    expect(bookYaml.ok).toBe(true);
    expect(bookYaml.content).toContain('title: Sample Book');

    const ch1 = await readWebLibraryFile('sample', 'chapter_01.md');
    expect(ch1.ok).toBe(true);
    expect(ch1.content).toContain('Hello math.');

    // Binary image (base64 stored) and SVG stored as text (encoded cleanly to base64)
    const coverBin = await readWebLibraryBinary('sample', 'cover.png');
    expect(coverBin.ok).toBe(true);
    expect(coverBin.content).toBe('iVBORw0KGgo=');

    const svgBin = await readWebLibraryBinary('sample', 'images/diagram.svg');
    expect(svgBin.ok).toBe(true);
    expect(Buffer.from(svgBin.content!, 'base64').toString('utf8')).toBe(svgText);

    // Non-binary read of base64 file fails gracefully
    const coverAsText = await readWebLibraryFile('sample', 'cover.png');
    expect(coverAsText.ok).toBe(false);

    const mdList = await listWebLibraryMarkdown('sample');
    expect(mdList).toEqual(['chapter_01.md', 'notes/extra.markdown']);

    const entries = await listWebLibraryEntries(webLibraryRoot('sample'));
    expect(entries).toEqual([
      {
        name: 'Sample Book',
        root: 'web-lib:sample',
        current: true,
        cover: 'cover.png',
      },
    ]);

    await removeWebLibraryBook('sample');
    expect(await getWebLibraryBook('sample')).toBeNull();
    expect(await listWebLibraryEntries('')).toEqual([]);
  });

  it('imports local book archives (.zip/.mbk/.matan) into isolated local web-lib storage and validates marker', async () => {
    const id1 = localZipBookId('analysis.zip');
    expect(id1.startsWith('local-')).toBe(true);
    expect(id1).not.toBe('analysis');
    expect(isLocalZipWebRoot(webLibraryRoot(id1))).toBe(true);
    expect(isLocalZipWebRoot(webLibraryRoot('analysis'))).toBe(false);
    // the canonical book archive extensions map to the same library id
    expect(localZipBookId('analysis.mbk')).toBe(id1);
    expect(localZipBookId('analysis.matan')).toBe(id1);

    const emptyRes = await importLocalZipBook('empty.zip', new Uint8Array(0));
    expect(emptyRes.ok).toBe(false);

    const noMarkerZip = zipSync({
      'random.md': Buffer.from('# Not a textbook'),
    });
    const badRes = await importLocalZipBook('notes.zip', noMarkerZip);
    expect(badRes).toEqual({ ok: false, message: 'MISSING_MARKER' });

    const validZip = zipSync({
      'my-book/book.yaml': Buffer.from('title: Custom Local Book\nauthors:\n  - Reader\n'),
      'my-book/toc.yaml': Buffer.from('- name: "Часть I"\n  items:\n    - name: "Глава 1"\n      href: chapter_01.md\n'),
      'my-book/chapter_01.md': Buffer.from('# Глава 1\nТеорема.'),
      'my-book/cover.png': TINY_PNG,
    });
    const okRes = await importLocalZipBook('analysis.zip', validZip);
    expect(okRes.ok).toBe(true);
    expect(okRes.name).toBe('Custom Local Book');
    expect(okRes.root).toBe(webLibraryRoot(id1));

    // a .mbk archive imports through the same path as the legacy .zip
    const mbkRes = await importLocalZipBook('analysis.mbk', validZip);
    expect(mbkRes.ok).toBe(true);
    expect(mbkRes.root).toBe(webLibraryRoot(id1));
    const noMarkerMbk = await importLocalZipBook('notes.mbk', noMarkerZip);
    expect(noMarkerMbk).toEqual({ ok: false, message: 'MISSING_MARKER' });

    const stored = await getWebLibraryBook(id1);
    expect(stored?.sourceKind).toBe('local-zip');
    expect(stored?.cover).toBe('cover.png');

    const ch = await readWebLibraryFile(id1, 'chapter_01.md');
    expect(ch.ok).toBe(true);
    expect(ch.content).toContain('Теорема.');

    const entries = await listWebLibraryEntries(okRes.root!);
    expect(entries.some((e) => e.root === okRes.root && e.name === 'Custom Local Book' && e.current)).toBe(true);
  });
});
