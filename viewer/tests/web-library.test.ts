import path from 'path';
import { fileURLToPath } from 'url';
import { beforeEach, describe, expect, it } from 'vitest';

import {
  isValidLibraryId,
  listLibraryBooks,
  resolveLibraryZipPath,
  startServer,
} from '../server.js';
import {
  getWebLibraryBook,
  isWebLibraryRoot,
  listWebLibraryEntries,
  listWebLibraryMarkdown,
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
const repoDir = path.resolve(viewerDir, '..');
const libraryDir = path.join(repoDir, 'library');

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
    const resolved = resolveLibraryZipPath(libraryDir, 'analysis');
    expect(resolved).toBeTruthy();
    expect(resolved!.endsWith(`${path.sep}analysis.zip`)).toBe(true);

    expect(resolveLibraryZipPath(libraryDir, 'does-not-exist')).toBeNull();
    expect(resolveLibraryZipPath(libraryDir, '../viewer/package')).toBeNull();
    expect(resolveLibraryZipPath('', 'analysis')).toBeNull();
  });

  it('lists curated zip + yaml pairs from library folder', () => {
    const books = listLibraryBooks(libraryDir);
    const ids = books.map((b) => b.id);
    expect(ids).toEqual(['analysis', 'cover-book', 'shaposhnikov', 'user-guide', 'user-guide-en']);

    const analysis = books.find((b) => b.id === 'analysis')!;
    expect(analysis.zipFile).toBe('analysis.zip');
    expect(analysis.zipSize).toBeGreaterThan(0);
    expect(analysis.metaYaml).toContain('title:');
    expect(analysis.hasCover).toBe(true);
  });
});

describe('web library HTTP server', () => {
  it('serves library endpoints and blocks local/write APIs in webLibrary mode', async () => {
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
      const cfg = (await cfgRes.json()) as { webLibrary: boolean; root: string; booksDir: string };
      expect(cfg.webLibrary).toBe(true);
      expect(cfg.root).toBe('');
      expect(cfg.booksDir).toBe('');

      const listRes = await fetch(`${baseUrl}/api/library`);
      expect(listRes.status).toBe(200);
      const catalog = (await listRes.json()) as Array<{
        id: string;
        zipSize: number;
        metaYaml: string;
        hasCover: boolean;
      }>;
      expect(catalog.some((b) => b.id === 'analysis')).toBe(true);
      expect(catalog.some((b) => b.id === 'shaposhnikov')).toBe(true);

      const zipRes = await fetch(`${baseUrl}/api/library/book?id=analysis`);
      expect(zipRes.status).toBe(200);
      expect(zipRes.headers.get('content-type')).toContain('application/zip');
      const zipBuf = await zipRes.arrayBuffer();
      expect(zipBuf.byteLength).toBeGreaterThan(100);

      const badIdRes = await fetch(`${baseUrl}/api/library/book?id=../etc/passwd`);
      expect(badIdRes.status).toBe(400);

      const missingRes = await fetch(`${baseUrl}/api/library/book?id=missing-book`);
      expect(missingRes.status).toBe(404);

      const analysisEntry = catalog.find((b) => b.id === 'analysis');
      if (analysisEntry?.hasCover) {
        const coverRes = await fetch(`${baseUrl}/api/library/cover?id=analysis`);
        expect(coverRes.status).toBe(200);
        expect(coverRes.headers.get('content-type')).toMatch(/^image\//);
      }

      const shaposhnikovEntry = catalog.find((b) => b.id === 'shaposhnikov');
      if (shaposhnikovEntry && !shaposhnikovEntry.hasCover) {
        const noCoverRes = await fetch(`${baseUrl}/api/library/cover?id=shaposhnikov`);
        expect(noCoverRes.status).toBe(404);
      }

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
});
