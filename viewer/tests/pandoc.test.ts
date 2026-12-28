import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { zipSync, strToU8 } from 'fflate';
import { describe, expect, it, vi } from 'vitest';
import {
  buildPandocOutputName,
  detectPandocFormatFromPath,
  detectPathSeparator,
  formatBytesCompact,
  formatPandocPathPlaceholder,
  getPathBaseName,
  getPathDirName,
  isAllowedPandocDownloadUrl,
  joinPlatformPath,
  normalizePlatformPath,
  PANDOC_RELEASE_ASSETS,
  PANDOC_VERSION,
  splitMarkdownIntoBook,
  stripKnownDocumentExtension,
} from '../src/domain/pandoc';
import {
  buildPandocExportArgs,
  buildPandocImportArgs,
  detectFormatFromExt,
  detectPandocPlatform,
  extractTarBufferSafe,
  extractZipBufferSafe,
  getPandocStatus,
  handlePandocRoutes,
  inlinePandocMedia,
  resolvePandocPaths,
  splitMarkdownIntoBookNode,
} from '../routes/pandoc.js';

vi.mock('node:child_process', () => ({
  execFile: vi.fn(),
}));

function makeTarHeader(name: string, size: number, typeflag = '0'): Buffer {
  const hdr = Buffer.alloc(512, 0);
  hdr.write(name, 0, 100, 'utf8');
  hdr.write('0000644\0', 100, 8, 'ascii');
  hdr.write('0000000\0', 108, 8, 'ascii');
  hdr.write('0000000\0', 116, 8, 'ascii');
  hdr.write(size.toString(8).padStart(11, '0') + '\0', 124, 12, 'ascii');
  hdr.write('00000000000\0', 136, 12, 'ascii');
  hdr.fill(0x20, 148, 156); // checksum placeholder
  hdr.write(typeflag, 156, 1, 'ascii');
  hdr.write('ustar\0', 257, 6, 'ascii');
  hdr.write('00', 263, 2, 'ascii');
  let sum = 0;
  for (let i = 0; i < 512; i++) sum += hdr[i];
  hdr.write(sum.toString(8).padStart(6, '0') + '\0 ', 148, 8, 'ascii');
  return hdr;
}

function buildTar(entries: Array<{ name: string; content?: string; typeflag?: string }>): Buffer {
  const chunks: Buffer[] = [];
  for (const e of entries) {
    const data = e.content ? Buffer.from(e.content, 'utf8') : Buffer.alloc(0);
    chunks.push(makeTarHeader(e.name, data.length, e.typeflag ?? '0'));
    if (data.length > 0) {
      chunks.push(data);
      const rem = data.length % 512;
      if (rem > 0) chunks.push(Buffer.alloc(512 - rem, 0));
    }
  }
  chunks.push(Buffer.alloc(1024, 0));
  return Buffer.concat(chunks);
}

describe('Pandoc domain helpers', () => {
  it('enforces pinned release manifest and strict HTTPS GitHub allowlist', () => {
    expect(PANDOC_VERSION).toBe('3.15');
    for (const asset of Object.values(PANDOC_RELEASE_ASSETS)) {
      expect(asset.sha256).toMatch(/^[a-f0-9]{64}$/);
      expect(isAllowedPandocDownloadUrl(asset.url)).toBe(true);
    }
    expect(isAllowedPandocDownloadUrl('https://objects.githubusercontent.com/pandoc.zip')).toBe(true);
    expect(isAllowedPandocDownloadUrl('http://github.com/jgm/pandoc/releases/download/3.15/a.zip')).toBe(false);
    expect(isAllowedPandocDownloadUrl('https://evil.example.com/pandoc.zip')).toBe(false);
    expect(isAllowedPandocDownloadUrl('not-a-url')).toBe(false);
  });

  it('detects all 6 supported formats and builds output names', () => {
    expect(detectPandocFormatFromPath('/tmp/report.DOCX')).toBe('docx');
    expect(detectPandocFormatFromPath('/tmp/book.epub')).toBe('epub');
    expect(detectPandocFormatFromPath('/tmp/notes.tex')).toBe('latex');
    expect(detectPandocFormatFromPath('/tmp/page.htm')).toBe('html');
    expect(detectPandocFormatFromPath('/tmp/doc.odt')).toBe('odt');
    expect(detectPandocFormatFromPath('/tmp/legacy.rtf')).toBe('rtf');
    expect(detectPandocFormatFromPath('/tmp/readme.md')).toBeNull();
    expect(detectFormatFromExt('paper.latex')).toBe('latex');

    expect(buildPandocOutputName('chapter_01.md', 'docx')).toBe('chapter_01.docx');
    expect(buildPandocOutputName('my:weird/name.md', 'epub')).toBe('my_weird_name.epub');
    expect(buildPandocOutputName('Курс 1. Введение', 'docx', { stripExtension: false })).toBe('Курс 1. Введение.docx');
    expect(buildPandocOutputName('Анализ 1.0', 'epub')).toBe('Анализ 1.0.epub');
    expect(buildPandocOutputName('draft.v2.md', 'odt')).toBe('draft.v2.odt');
    expect(buildPandocOutputName('notes.tex', 'html')).toBe('notes.html');
    expect(buildPandocOutputName('notes.v2', 'html', { stripExtension: true })).toBe('notes.html');
    expect(stripKnownDocumentExtension('report.v2.markdown')).toBe('report.v2');
    expect(stripKnownDocumentExtension('Анализ 1.0')).toBe('Анализ 1.0');
    expect(formatBytesCompact(1536)).toBe('1.5 KB');
    expect(formatBytesCompact(2 * 1024 * 1024)).toBe('2.0 MB');
  });

  it('normalizes and joins paths according to platform separators', () => {
    expect(detectPathSeparator(undefined, 'windows-x86_64')).toBe('\\');
    expect(detectPathSeparator('C:\\Books\\analysis', 'linux-amd64')).toBe('\\');
    expect(detectPathSeparator('/home/user/books', 'linux-amd64')).toBe('/');

    expect(normalizePlatformPath('C:/Books\\analysis/ch01.md', undefined, 'windows-x86_64')).toBe(
      'C:\\Books\\analysis\\ch01.md',
    );
    expect(normalizePlatformPath('C:\\Books\\analysis\\', undefined, 'windows-x86_64')).toBe(
      'C:\\Books\\analysis',
    );
    expect(normalizePlatformPath('/home/user/books/', undefined, 'linux-amd64')).toBe('/home/user/books');

    expect(joinPlatformPath('C:\\Books\\analysis', 'chapter_01.docx', 'windows-x86_64')).toBe(
      'C:\\Books\\analysis\\chapter_01.docx',
    );
    expect(joinPlatformPath('C:\\', 'book.epub', 'windows-x86_64')).toBe('C:\\book.epub');
    expect(joinPlatformPath('/home/user/books', 'chapter_01.docx', 'linux-amd64')).toBe(
      '/home/user/books/chapter_01.docx',
    );

    expect(getPathBaseName('C:\\Books\\analysis\\chapter_01.md')).toBe('chapter_01.md');
    expect(getPathBaseName('/home/user/books/chapter_01.md')).toBe('chapter_01.md');
    expect(getPathDirName('C:\\Books\\analysis\\chapter_01.md', 'windows-x86_64')).toBe('C:\\Books\\analysis');
    expect(getPathDirName('C:\\chapter_01.md', 'windows-x86_64')).toBe('C:\\');
    expect(getPathDirName('/home/user/books/chapter_01.md', 'linux-amd64')).toBe('/home/user/books');

    expect(formatPandocPathPlaceholder('dir', 'docx', 'windows-x86_64')).toContain('\\');
    expect(formatPandocPathPlaceholder('dir', 'docx', 'windows-x86_64')).not.toContain('/');
    expect(formatPandocPathPlaceholder('output', 'epub', 'windows-x86_64')).toMatch(/\.epub$/);
    expect(formatPandocPathPlaceholder('dir', 'docx', 'linux-amd64')).toContain('/');
    expect(formatPandocPathPlaceholder('dir', 'docx', 'linux-amd64')).not.toContain('\\');
  });

  it('splits Markdown into Matan book artifacts safely respecting code fences and images', () => {
    const md = [
      '# Chapter One',
      '',
      'Intro with image ![fig](media/pic1.png).',
      '',
      '## First Section',
      '',
      '```markdown',
      '# Not A Chapter',
      '![not-rewritten](media/fake.png)',
      '```',
      '',
      '# Chapter Two',
      '',
      'Repeat image ![fig2](media/pic1.png) and new ![fig3](./media/pic2.jpg).',
    ].join('\n');

    const res = splitMarkdownIntoBook(md, {
      title: 'Test Book',
      authors: 'Alice, Bob',
      language: 'en',
      splitLevel: 1,
    });

    expect(res.chapters).toHaveLength(2);
    expect(res.chapters[0].file).toBe('chapter_01.md');
    expect(res.chapters[0].content).toContain('# Not A Chapter');
    expect(res.chapters[0].content).toContain('![fig](images/img01.png)');
    expect(res.chapters[0].content).toContain('![not-rewritten](media/fake.png)');
    expect(res.chapters[0].sections).toEqual([{ name: 'First Section', href: 'chapter_01.md#first-section' }]);
    expect(res.chapters[1].content).toContain('images/img01.png');
    expect(res.chapters[1].content).toContain('images/img02.jpg');
    expect(res.bookYaml).toContain('title: Test Book');
    expect(res.bookYaml).toContain('  - Alice');
    expect(res.tocYaml).toContain('href: chapter_02.md');

    const nodeRes = splitMarkdownIntoBookNode(md, { title: 'Test Book', splitLevel: 0 });
    expect(nodeRes.chapters).toHaveLength(1);
  });
});

describe('Pandoc Node backend helpers', () => {
  it('builds safe argument arrays for import and export without shell strings', () => {
    const imp = buildPandocImportArgs({
      sourcePath: '/tmp/in file.docx',
      format: 'docx',
      mediaDir: '/tmp/out/media',
    });
    expect(imp).toContain('-f');
    expect(imp).toContain('docx');
    expect(imp).toContain('--extract-media=/tmp/out/media');
    expect(imp[imp.length - 1]).toBe('/tmp/in file.docx');

    const exp = buildPandocExportArgs({
      inputPath: '/tmp/in.md',
      outputPath: '/tmp/out.html',
      format: 'html',
      resourcePath: undefined,
      title: undefined,
      authors: undefined,
      language: undefined,
      toc: true,
      tocDepth: 2,
      numberSections: true,
      standalone: true,
      mathMode: 'katex',
    });
    expect(exp).toContain('--toc');
    expect(exp).toContain('--toc-depth=2');
    expect(exp).toContain('--number-sections');
    expect(exp).toContain('--katex');
    expect(exp).toContain('-s');
  });

  it('extracts safe zip entries and rejects path traversal', () => {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'matan-pd-zip-'));
    try {
      const okZip = Buffer.from(
        zipSync({ 'pandoc-3.15/bin/pandoc': strToU8('binary-stub') }),
      );
      extractZipBufferSafe(okZip, tmp);
      expect(fs.readFileSync(path.join(tmp, 'pandoc-3.15', 'bin', 'pandoc'), 'utf8')).toBe('binary-stub');

      const badZip = Buffer.from(
        zipSync({ '../evil.txt': strToU8('boom') }),
      );
      expect(() => extractZipBufferSafe(badZip, tmp)).toThrow();

      const absZip = Buffer.from(
        zipSync({ '/etc/evil.txt': strToU8('boom') }),
      );
      expect(() => extractZipBufferSafe(absZip, tmp)).toThrow();
    } finally {
      fs.rmSync(tmp, { recursive: true, force: true });
    }
  });

  it('extracts safe tar entries, skips symlinks, and rejects traversal', () => {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'matan-pd-tar-'));
    try {
      const tar = buildTar([
        { name: 'pandoc-3.15/bin/pandoc', content: 'elf-stub', typeflag: '0' },
        { name: 'pandoc-3.15/bin/link', content: '', typeflag: '2' },
      ]);
      extractTarBufferSafe(tar, tmp);
      expect(fs.readFileSync(path.join(tmp, 'pandoc-3.15', 'bin', 'pandoc'), 'utf8')).toBe('elf-stub');
      expect(fs.existsSync(path.join(tmp, 'pandoc-3.15', 'bin', 'link'))).toBe(false);

      const evilTar = buildTar([{ name: '../../escape.txt', content: 'boom', typeflag: '0' }]);
      expect(() => extractTarBufferSafe(evilTar, tmp)).toThrow();
    } finally {
      fs.rmSync(tmp, { recursive: true, force: true });
    }
  });

  it('rejects /api/pandoc/install without explicit confirmed: true', async () => {
    let statusCode = 0;
    let payload: { ok?: boolean } = {};
    const res = {} as any;
    const req = { method: 'POST' } as any;
    const handled = handlePandocRoutes(
      {
        json: (_res: any, code: number, data: Record<string, unknown>) => {
          statusCode = code;
          payload = data as { ok?: boolean };
        },
        readJson: async () => ({ confirmed: false }),
        DEFAULT_JSON_LIMIT: 1024 * 1024,
        BOOK_JSON_LIMIT: 4 * 1024 * 1024,
      },
      req,
      res,
      new URL('http://127.0.0.1:3000/api/pandoc/install'),
    );
    expect(handled).toBe(true);
    await new Promise((r) => setTimeout(r, 10));
    expect(statusCode).toBe(400);
    expect(payload.ok).toBe(false);
  });

  it('caches the --version probe per binary state', async () => {
    const { execFile } = await import('node:child_process');
    vi.mocked(execFile).mockImplementation(((_cmd: unknown, _args: unknown, _opts: unknown, cb?: (e: Error | null, stdout?: string, stderr?: string) => void) => {
      cb?.(null, 'pandoc 3.15\n', '');
    }) as never);
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'matan-pd-cache-'));
    try {
      const dataDir = path.join(tmp, 'data');
      const platform = detectPandocPlatform();
      const { binaryPath } = resolvePandocPaths(dataDir, platform);
      fs.mkdirSync(path.dirname(binaryPath), { recursive: true });
      fs.writeFileSync(binaryPath, 'stub-binary');
      const first = await getPandocStatus({ platform, dataDir });
      const second = await getPandocStatus({ platform, dataDir });
      expect(first.state).toBe('installed');
      expect(first.installedVersion).toBe('3.15');
      expect(second).toEqual(first);
      expect(vi.mocked(execFile)).toHaveBeenCalledTimes(1);
    } finally {
      fs.rmSync(tmp, { recursive: true, force: true });
    }
  });
});

describe('Pandoc preview (docx / odt)', () => {
  const PNG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

  it('inlines extracted media as data URLs under the caps', () => {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'matan-pd-prev-'));
    try {
      const mediaDir = path.join(tmp, 'media');
      fs.mkdirSync(path.join(mediaDir, 'sub'), { recursive: true });
      fs.writeFileSync(path.join(mediaDir, 'image1.png'), PNG);
      fs.writeFileSync(path.join(mediaDir, 'sub', 'my pic.png'), PNG);
      fs.writeFileSync(path.join(mediaDir, 'image.emf'), Buffer.from([0x01]));

      const md = [
        '![fig](media/image1.png)',
        '![fig2](media/sub/my%20pic.png)',
        '![fig3](media/image.emf)',
        '![missing](media/nope.png)',
      ].join('\n');
      const res = inlinePandocMedia(md, mediaDir);
      expect(res.embedded).toBe(2);
      expect(res.skipped).toBe(1); // the emf: unsupported type
      expect(res.markdown).toContain(`![fig](data:image/png;base64,${PNG.toString('base64')})`);
      expect(res.markdown).toContain(`![fig2](data:image/png;base64,${PNG.toString('base64')})`);
      expect(res.markdown).toContain('![fig3](media/image.emf)');
      expect(res.markdown).toContain('![missing](media/nope.png)');

      const tight = inlinePandocMedia(md, mediaDir, { imageMaxBytes: 3 });
      expect(tight.embedded).toBe(0);
      expect(tight.skipped).toBe(3); // both pngs over the cap + the emf
    } finally {
      fs.rmSync(tmp, { recursive: true, force: true });
    }
  });

  async function runPreview(body: Record<string, unknown>): Promise<{ code: number; payload: Record<string, unknown> }> {
    let code = 0;
    let payload: Record<string, unknown> = {};
    const handled = handlePandocRoutes(
      {
        json: (_res: unknown, statusCode: number, data: Record<string, unknown>) => {
          code = statusCode;
          payload = data;
        },
        readJson: async () => body,
        DEFAULT_JSON_LIMIT: 1024 * 1024,
        BOOK_JSON_LIMIT: 64 * 1024 * 1024,
      },
      { method: 'POST' } as never,
      {} as never,
      new URL('http://127.0.0.1:3000/api/pandoc/preview'),
    );
    expect(handled).toBe(true);
    await new Promise((r) => setTimeout(r, 20));
    return { code, payload };
  }

  it('converts uploaded bytes through the managed binary', async () => {
    const { execFile } = await import('node:child_process');
    vi.mocked(execFile).mockImplementation(((_cmd: unknown, args: unknown, _opts: unknown, cb?: (e: Error | null, stdout?: string, stderr?: string) => void) => {
      const argList = (args as string[]) || [];
      if (argList.includes('--version')) {
        cb?.(null, 'pandoc 3.15\n', '');
        return;
      }
      cb?.(null, '# Title\r\nText with ![fig](media/image1.png)\r\n', '');
    }) as never);

    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'matan-pd-prev-e2e-'));
    const prevDataDir = process.env.MATAN_DATA_DIR;
    process.env.MATAN_DATA_DIR = path.join(tmp, 'data');
    try {
      const platform = detectPandocPlatform();
      const { binaryPath } = resolvePandocPaths(process.env.MATAN_DATA_DIR, platform);
      fs.mkdirSync(path.dirname(binaryPath), { recursive: true });
      fs.writeFileSync(binaryPath, 'stub-binary');

      const { code, payload } = await runPreview({ fileName: 'report.docx', bytesBase64: PNG.toString('base64') });
      expect(code).toBe(200);
      expect(payload.ok).toBe(true);
      expect(payload.markdown).toBe('# Title\nText with ![fig](media/image1.png)\n');
      expect(payload.embeddedImages).toBe(0); // no media extracted by the stub run
    } finally {
      if (prevDataDir === undefined) delete process.env.MATAN_DATA_DIR;
      else process.env.MATAN_DATA_DIR = prevDataDir;
      fs.rmSync(tmp, { recursive: true, force: true });
    }
  });

  it('surfaces pandoc failures and rejects unsupported inputs', async () => {
    const { execFile } = await import('node:child_process');
    vi.mocked(execFile).mockImplementation(((_cmd: unknown, args: unknown, _opts: unknown, cb?: (e: Error | null, stdout?: string, stderr?: string) => void) => {
      const argList = (args as string[]) || [];
      if (argList.includes('--version')) {
        cb?.(null, 'pandoc 3.15\n', '');
        return;
      }
      cb?.(new Error('exit 1'), '', 'Failed to parse the document\n');
    }) as never);

    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'matan-pd-prev-err-'));
    const prevDataDir = process.env.MATAN_DATA_DIR;
    process.env.MATAN_DATA_DIR = path.join(tmp, 'data');
    try {
      const platform = detectPandocPlatform();
      const { binaryPath } = resolvePandocPaths(process.env.MATAN_DATA_DIR, platform);
      fs.mkdirSync(path.dirname(binaryPath), { recursive: true });
      fs.writeFileSync(binaryPath, 'stub-binary');

      const failed = await runPreview({ fileName: 'report.docx', bytesBase64: PNG.toString('base64') });
      expect(failed.code).toBe(400);
      expect(failed.payload.ok).toBe(false);
      expect(String(failed.payload.error)).toContain('Failed to parse the document');

      const badExt = await runPreview({ fileName: 'report.exe', bytesBase64: PNG.toString('base64') });
      expect(badExt.code).toBe(400);
      expect(String(badExt.payload.error)).toContain('Unsupported preview format');

      const empty = await runPreview({ fileName: 'report.docx', bytesBase64: '' });
      expect(empty.code).toBe(400);
      expect(String(empty.payload.error)).toContain('No file bytes');
    } finally {
      if (prevDataDir === undefined) delete process.env.MATAN_DATA_DIR;
      else process.env.MATAN_DATA_DIR = prevDataDir;
      fs.rmSync(tmp, { recursive: true, force: true });
    }
  });

  it('reports a clean error when pandoc is not installed', async () => {
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'matan-pd-prev-none-'));
    const prevDataDir = process.env.MATAN_DATA_DIR;
    process.env.MATAN_DATA_DIR = path.join(tmp, 'data'); // no binary created
    try {
      const { code, payload } = await runPreview({ fileName: 'notes.odt', bytesBase64: PNG.toString('base64') });
      expect(code).toBe(400);
      expect(payload.ok).toBe(false);
      expect(String(payload.error)).toContain('Pandoc is not installed');
    } finally {
      if (prevDataDir === undefined) delete process.env.MATAN_DATA_DIR;
      else process.env.MATAN_DATA_DIR = prevDataDir;
      fs.rmSync(tmp, { recursive: true, force: true });
    }
  });
});
