import { describe, expect, it } from 'vitest';
import {
  classifyFileKind,
  formatFileSize,
  isImageFile,
  isTextEditableFile,
  monacoLanguageForFile,
} from '../src/domain/file-types';
import {
  buildLazyLibraryRows,
  buildSearchLibraryRows,
  isLibraryDocPath,
  libraryDocLocationLabel,
  makeLibraryDocPath,
  parseLibraryDocPath,
  type LibraryTreeNode,
} from '../src/domain/libraries';
import {
  convertCsvToMarkdown,
  convertHexDumpToMarkdown,
  convertIpynbToMarkdown,
  convertJsonYamlToMarkdown,
  convertMediaToMarkdown,
  convertPeToMarkdown,
  convertZipToMarkdown,
  findMatchingBuiltIn,
  findMatchingCustomPlugin,
  MEDIA_PREVIEW_MAX_BYTES,
  normalizeExtensions,
  parseZipEocd,
  type ConverterConfigState,
} from '../src/domain/converters';

function buildSyntheticPe32Plus(): Uint8Array {
  const buf = new Uint8Array(512);
  const view = new DataView(buf.buffer);
  // DOS header "MZ" + e_lfanew = 0x80
  buf[0] = 0x4d;
  buf[1] = 0x5a;
  view.setUint32(0x3c, 0x80, true);
  // PE signature "PE\0\0"
  buf[0x80] = 0x50;
  buf[0x81] = 0x45;
  // COFF header at 0x84
  view.setUint16(0x84, 0x8664, true); // x64
  view.setUint16(0x86, 1, true); // 1 section
  view.setUint32(0x88, 1700000000, true); // timestamp
  view.setUint16(0x94, 0xf0, true); // size of optional header
  view.setUint16(0x96, 0x0022, true); // characteristics
  // Optional header PE32+ at 0x98
  view.setUint16(0x98, 0x020b, true); // PE32+
  view.setUint32(0xa8, 0x1000, true); // entry point RVA
  view.setBigUint64(0xb0, 0x140000000n, true); // image base
  view.setUint16(0xdc, 3, true); // console subsystem
  view.setUint32(0x104, 16, true); // number of RVA and sizes
  // First section header at 0x98 + 0xf0 = 0x188
  const secOff = 0x188;
  const secName = '.text';
  for (let i = 0; i < secName.length; i++) buf[secOff + i] = secName.charCodeAt(i);
  view.setUint32(secOff + 8, 0x400, true); // virtual size
  view.setUint32(secOff + 12, 0x1000, true); // virtual address
  view.setUint32(secOff + 16, 0x200, true); // raw size
  view.setUint32(secOff + 20, 0x200, true); // raw ptr
  view.setUint32(secOff + 36, 0x60000020, true); // code | execute | read
  return buf;
}

describe('file-types', () => {
  it('classifies markdown, code, images, convertible text, and binaries', () => {
    expect(classifyFileKind('docs/chapter_01.md')).toBe('markdown');
    expect(classifyFileKind('src/app.ts')).toBe('code');
    expect(classifyFileKind('Makefile')).toBe('code');
    expect(classifyFileKind('assets/diagram.svg')).toBe('image');
    expect(classifyFileKind('data/metrics.csv')).toBe('convertible-text');
    expect(classifyFileKind('config/app.yaml')).toBe('convertible-text');
    expect(classifyFileKind('bin/tool.exe')).toBe('convertible-binary');
    expect(classifyFileKind('raw/blob.dat')).toBe('binary');
  });

  it('respects custom plugin extensions', () => {
    const custom = new Set(['.xyz']);
    expect(classifyFileKind('sample.xyz', custom)).toBe('convertible-text');
    expect(isImageFile('photo.webp')).toBe(true);
    expect(isTextEditableFile('notes.py')).toBe(true);
    expect(monacoLanguageForFile('script.rs')).toBe('rust');
    expect(formatFileSize(1536)).toContain('KB');
  });
});

describe('libraries', () => {
  it('builds and parses library doc paths safely', () => {
    const docPath = makeLibraryDocPath('lib-1', 'docs/a.md');
    expect(isLibraryDocPath(docPath)).toBe(true);
    expect(parseLibraryDocPath(docPath)).toEqual({ libraryId: 'lib-1', relPath: 'docs/a.md' });
    expect(parseLibraryDocPath('/abs/file.md')).toBeNull();
  });

  it('round-trips library ids that contain the path delimiter', () => {
    const libraryId = 'lib-mxxpi2dg-IN1E:';
    const docPath = makeLibraryDocPath(libraryId, 'chapter_02.md');
    expect(parseLibraryDocPath(docPath)).toEqual({ libraryId, relPath: 'chapter_02.md' });
  });

  it('parses legacy ambiguous library paths with a colon-terminated id', () => {
    expect(parseLibraryDocPath('lib:lib-mxxpi2dg-IN1E:::chapter_02.md')).toEqual({
      libraryId: 'lib-mxxpi2dg-IN1E:',
      relPath: 'chapter_02.md',
    });
  });

  it('labels library documents with the library name, never the raw token', () => {
    // legacy colon-terminated id matches the stored id without the colon
    expect(
      libraryDocLocationLabel('lib:lib-mxxpi2dg-IN1E:::chapter_02.md', [
        { id: 'lib-mxxpi2dg-IN1E', name: 'Мой проект' },
      ]),
    ).toBe('Мой проект/chapter_02.md');
    // exact-id match still wins
    expect(
      libraryDocLocationLabel(makeLibraryDocPath('lib-x', 'a.md'), [
        { id: 'lib-x', name: 'X' },
      ]),
    ).toBe('X/a.md');
    // unknown library falls back to the id without the legacy colon artifact
    expect(libraryDocLocationLabel('lib:lib-mxxpi2dg-IN1E:::chapter_02.md', [])).toBe(
      'lib-mxxpi2dg-IN1E/chapter_02.md',
    );
    // non-library paths pass through unchanged
    expect(libraryDocLocationLabel('E:/books/a.md', [])).toBe('E:/books/a.md');
  });

  it('builds lazy rows from loaded folders only', () => {
    const nodes: LibraryTreeNode[] = [
      { path: 'docs', name: 'docs', kind: 'dir', size: 0, mtimeMs: 0, ext: '' },
      { path: 'docs/intro.md', name: 'intro.md', kind: 'file', size: 120, mtimeMs: 0, ext: '.md' },
      { path: 'data', name: 'data', kind: 'dir', size: 0, mtimeMs: 0, ext: '' },
      { path: 'data/a.csv', name: 'a.csv', kind: 'file', size: 80, mtimeMs: 0, ext: '.csv' },
    ];
    // only the root is loaded: both dirs keep their chevrons, no children yet
    const rootOnly = buildLazyLibraryRows(nodes, new Set(['']), new Set(['docs']));
    expect(rootOnly.rows.map((r) => r.path)).toEqual(['docs', 'data']);
    expect(rootOnly.rows[0].hasChildren).toBe(true);

    // docs expanded and loaded: its children appear; data was never fetched,
    // so it shows collapsed even though it is not in the collapsed set
    const expanded = buildLazyLibraryRows(nodes, new Set(['', 'docs']), new Set());
    expect(expanded.rows.map((r) => r.path)).toEqual(['docs', 'docs/intro.md', 'data']);
    expect(expanded.rows.find((r) => r.path === 'docs')?.collapsed).toBe(false);
    expect(expanded.rows.find((r) => r.path === 'data')?.collapsed).toBe(true);
  });

  it('builds search rows with ancestor folders expanded', () => {
    const matches: LibraryTreeNode[] = [
      { path: 'docs/sub/deep.md', name: 'deep.md', kind: 'file', size: 10, mtimeMs: 0, ext: '.md' },
      { path: 'docs/top.md', name: 'top.md', kind: 'file', size: 20, mtimeMs: 0, ext: '.md' },
    ];
    const { rows, matchCount } = buildSearchLibraryRows(matches);
    expect(matchCount).toBe(2);
    expect(rows.map((r) => r.path)).toEqual(['docs', 'docs/sub', 'docs/sub/deep.md', 'docs/top.md']);
    expect(rows.filter((r) => r.kind === 'dir').every((r) => r.collapsed === false)).toBe(true);
  });
});

// a minimal stored-method zip: one entry "hello.txt" with "hello world"
function buildSyntheticZip(): Uint8Array {
  const nameBytes = new TextEncoder().encode('hello.txt');
  const content = new TextEncoder().encode('hello world');
  const modTime = (12 << 11) | (30 << 5); // 12:30
  const modDate = (44 << 9) | (6 << 5) | 15; // 2024-06-15
  const buf = new Uint8Array(30 + content.length + 2 * nameBytes.length + 46 + 22);
  const dv = new DataView(buf.buffer);
  let p = 0;
  dv.setUint32(p, 0x04034b50, true); p += 4; // local file header
  dv.setUint16(p, 20, true); p += 2;
  dv.setUint16(p, 0, true); p += 2; // flags
  dv.setUint16(p, 0, true); p += 2; // method: stored
  dv.setUint16(p, modTime, true); p += 2;
  dv.setUint16(p, modDate, true); p += 2;
  dv.setUint32(p, 0, true); p += 4; // crc
  dv.setUint32(p, content.length, true); p += 4;
  dv.setUint32(p, content.length, true); p += 4;
  dv.setUint16(p, nameBytes.length, true); p += 2;
  dv.setUint16(p, 0, true); p += 2; // extra
  buf.set(nameBytes, p); p += nameBytes.length;
  buf.set(content, p); p += content.length;
  const cdStart = p;
  dv.setUint32(p, 0x02014b50, true); p += 4; // central directory entry
  dv.setUint16(p, 20, true); p += 2;
  dv.setUint16(p, 20, true); p += 2;
  dv.setUint16(p, 0, true); p += 2;
  dv.setUint16(p, 0, true); p += 2;
  dv.setUint16(p, modTime, true); p += 2;
  dv.setUint16(p, modDate, true); p += 2;
  dv.setUint32(p, 0, true); p += 4;
  dv.setUint32(p, content.length, true); p += 4;
  dv.setUint32(p, content.length, true); p += 4;
  dv.setUint16(p, nameBytes.length, true); p += 2;
  dv.setUint16(p, 0, true); p += 2; // extra
  dv.setUint16(p, 0, true); p += 2; // comment
  dv.setUint16(p, 0, true); p += 2; // disk
  dv.setUint16(p, 0, true); p += 2; // internal attrs
  dv.setUint32(p, 0, true); p += 4; // external attrs
  dv.setUint32(p, 0, true); p += 4; // local header offset
  buf.set(nameBytes, p); p += nameBytes.length;
  const cdSize = p - cdStart;
  dv.setUint32(p, 0x06054b50, true); p += 4; // EOCD
  dv.setUint16(p, 0, true); p += 2;
  dv.setUint16(p, 0, true); p += 2;
  dv.setUint16(p, 1, true); p += 2; // entries on this disk
  dv.setUint16(p, 1, true); p += 2; // total entries
  dv.setUint32(p, cdSize, true); p += 4;
  dv.setUint32(p, cdStart, true); p += 4;
  dv.setUint16(p, 0, true); p += 2; // comment length
  return buf;
}

describe('converters', () => {
  it('converts CSV with escaping and TSV auto-delimiter', () => {
    const csv = convertCsvToMarkdown({
      fileName: 'data.csv',
      extension: '.csv',
      size: 40,
      text: 'name,note\nalpha,"a|b,c"\nbeta,ok',
    });
    expect(csv.markdown).toContain('| name | note |');
    expect(csv.markdown).toContain('a\\|b,c');

    // date/time, grouped numbers and money amounts keep their spaces non-breaking
    const atoms = convertCsvToMarkdown({
      fileName: 'sales.csv',
      extension: '.csv',
      size: 60,
      text: 'date,amount\n21.12.2026 19:30,"1 500 ₽"\n2026-12-21 19:30:45,12345',
    });
    expect(atoms.markdown).toContain('21.12.2026\u00A019:30');
    expect(atoms.markdown).toContain('1\u00A0500\u00A0₽');
    expect(atoms.markdown).toContain('2026\u201112\u201121\u00A019:30:45');

    const tsv = convertCsvToMarkdown({
      fileName: 'data.tsv',
      extension: '.tsv',
      size: 20,
      text: 'col1\tcol2\n1\t2',
    });
    expect(tsv.markdown).toContain('| col1 | col2 |');
  });

  it('expands an ipynb notebook into markdown cells and outputs', () => {
    const notebook = {
      nbformat: 4,
      nbformat_minor: 5,
      metadata: { kernelspec: { name: 'python3', language: 'python' } },
      cells: [
        { cell_type: 'markdown', source: '# Заголовок\n\nТекст' },
        {
          cell_type: 'code',
          execution_count: 7,
          source: ['print("hi")\n'],
          outputs: [
            { output_type: 'stream', name: 'stdout', text: ['hi\n'] },
            { output_type: 'execute_result', data: { 'text/plain': ['42'] } },
            { output_type: 'display_data', data: { 'image/png': 'AAAA' } },
            { output_type: 'error', ename: 'ValueError', evalue: 'bad value' },
          ],
        },
        { cell_type: 'code', execution_count: null, source: '', outputs: [] },
      ],
    };
    const out = convertIpynbToMarkdown({
      fileName: 'nb.ipynb',
      extension: '.ipynb',
      size: 512,
      text: JSON.stringify(notebook),
    });
    expect(out.converterId).toBe('ipynb');
    expect(out.markdown).toContain('python3');
    expect(out.markdown).toContain('# Заголовок');
    expect(out.markdown).toContain('**[7]**');
    expect(out.markdown).toContain('```python');
    expect(out.markdown).toContain('hi');
    expect(out.markdown).toContain('data:image/png;base64,AAAA');
    expect(out.markdown).toContain('ValueError');
    expect(out.markdown).toContain('**[ ]**');
    expect(out.warnings).toHaveLength(0);

    const broken = convertIpynbToMarkdown({
      fileName: 'bad.ipynb',
      extension: '.ipynb',
      size: 8,
      text: '{oops',
    });
    expect(broken.warnings.length).toBeGreaterThan(0);

    const notNotebook = convertIpynbToMarkdown({
      fileName: 'plain.ipynb',
      extension: '.ipynb',
      size: 12,
      text: JSON.stringify({ hello: 1 }),
    });
    expect(notNotebook.summary).toContain('.ipynb');

    expect(classifyFileKind('nb.ipynb')).toBe('convertible-text');
    const config: ConverterConfigState = { disabledBuiltins: [], plugins: [] };
    expect(findMatchingBuiltIn('nb.ipynb', config, false)?.id).toBe('ipynb');
  });

  it('lists a synthetic zip via EOCD and tail-offset parsing', () => {
    const zip = buildSyntheticZip();
    // full-file parse
    const eocd = parseZipEocd(zip, 0);
    expect(eocd?.totalEntries).toBe(1);
    expect(eocd?.zip64).toBe(false);
    const cd = zip.subarray(eocd!.cdOffset, eocd!.cdOffset + eocd!.cdSize);
    const out = convertZipToMarkdown({
      fileName: 'a.zip',
      extension: '.zip',
      size: zip.length,
      tailOffset: 0,
      cdBytes: cd,
      cdTruncated: false,
      zip64: false,
    });
    expect(out.converterId).toBe('zip-list');
    expect(out.markdown).toContain('hello.txt');
    expect(out.markdown).toContain('stored');
    expect(out.markdown).toContain('2024\u201106\u201115\u00A012:30');
    expect(out.summary).toContain('1');
    // tail-only slice: EOCD must be found with a nonzero tailOffset
    const tail = zip.slice(zip.length - 40);
    const tailEocd = parseZipEocd(tail, zip.length - 40);
    expect(tailEocd?.totalEntries).toBe(1);
    expect(tailEocd?.cdOffset).toBe(eocd?.cdOffset);
    // garbage tail -> no EOCD
    expect(parseZipEocd(new Uint8Array([1, 2, 3]), 0)).toBeNull();

    expect(classifyFileKind('a.zip')).toBe('convertible-binary');
    const config: ConverterConfigState = { disabledBuiltins: [], plugins: [] };
    expect(findMatchingBuiltIn('a.zip', config, false)?.id).toBe('zip-list');
  });

  it('renders player markdown for audio/video and refuses oversized files', () => {
    const bytes = new Uint8Array([0x49, 0x44, 0x33, 0x04]);
    const audio = convertMediaToMarkdown({
      fileName: 'track.mp3',
      extension: '.mp3',
      size: bytes.length,
      bytes,
    });
    expect(audio.converterId).toBe('media-preview');
    expect(audio.markdown).toContain('![track.mp3](data:audio/mpeg;base64,');
    const video = convertMediaToMarkdown({
      fileName: 'clip.webm',
      extension: '.webm',
      size: bytes.length,
      bytes,
    });
    expect(video.markdown).toContain('data:video/webm;base64,');
    // oversized: info card without the data URL
    const big = convertMediaToMarkdown({
      fileName: 'huge.mp4',
      extension: '.mp4',
      size: MEDIA_PREVIEW_MAX_BYTES + 1,
      bytes,
    });
    expect(big.truncated).toBe(true);
    expect(big.markdown).not.toContain('base64,');
    expect(big.warnings.length).toBeGreaterThan(0);

    expect(classifyFileKind('track.mp3')).toBe('convertible-binary');
    const config: ConverterConfigState = { disabledBuiltins: [], plugins: [] };
    expect(findMatchingBuiltIn('track.mp3', config, false)?.id).toBe('media-preview');
    expect(findMatchingBuiltIn('clip.mov', config, false)?.id).toBe('media-preview');
  });

  it('dumps synthetic PE32+ headers and rejects invalid bytes', () => {
    const ok = convertPeToMarkdown({
      fileName: 'sample.exe',
      extension: '.exe',
      size: 512,
      bytes: buildSyntheticPe32Plus(),
    });
    expect(ok.markdown).toContain('PE32+');
    expect(ok.markdown).toContain('.text');

    const bad = convertPeToMarkdown({
      fileName: 'broken.exe',
      extension: '.exe',
      size: 16,
      bytes: new Uint8Array([1, 2, 3, 4]),
    });
    expect(bad.warnings.length).toBeGreaterThan(0);
  });

  it('formats paged hex dump with offset', () => {
    const bytes = new Uint8Array([0x41, 0x42, 0x43, 0x00, 0xff]);
    const out = convertHexDumpToMarkdown({
      fileName: 'blob.bin',
      extension: '.bin',
      size: 4101,
      offset: 4096,
      bytes,
    });
    expect(out.markdown).toContain('00001000');
    expect(out.markdown).toContain('41 42 43 00 FF');
    expect(out.markdown).toContain('ABC..');
  });

  it('renders structured JSON/YAML preview and falls back gracefully on invalid JSON', () => {
    const arr = convertJsonYamlToMarkdown({
      fileName: 'items.json',
      extension: '.json',
      size: 48,
      text: JSON.stringify([{ id: 1, name: 'one' }, { id: 2, name: 'two' }]),
    });
    expect(arr.markdown).toContain('| id | name |');

    const invalid = convertJsonYamlToMarkdown({
      fileName: 'bad.json',
      extension: '.json',
      size: 10,
      text: '{invalid}',
    });
    expect(invalid.warnings.length).toBeGreaterThan(0);

    const yaml = convertJsonYamlToMarkdown({
      fileName: 'cfg.yaml',
      extension: '.yaml',
      size: 24,
      text: 'title: Demo\ncount: 3',
    });
    expect(yaml.markdown).toContain('title');
    expect(yaml.markdown).toContain('Demo');

    const upperYaml = convertJsonYamlToMarkdown({
      fileName: 'CONFIG.YAML',
      extension: '.YAML',
      size: 20,
      text: 'a: 1\nb: hello',
    });
    expect(upperYaml.warnings).toEqual([]);
    expect(upperYaml.summary).toContain('YAML');

    const missingExtYaml = convertJsonYamlToMarkdown({
      fileName: 'app.yml',
      extension: '',
      size: 20,
      text: 'enabled: true',
    });
    expect(missingExtYaml.warnings).toEqual([]);
    expect(missingExtYaml.summary).toContain('YAML');

    const hetero = convertJsonYamlToMarkdown({
      fileName: 'steps.yaml',
      extension: '.yaml',
      size: 80,
      text: '- name: Build\n  run: echo "hi: there"\n- uses: actions/checkout@v4\n',
    });
    expect(hetero.markdown).not.toContain('undefined');
    expect(hetero.markdown).toContain('| Build |');
    expect(hetero.markdown).toContain('—');

    const nestedList = convertJsonYamlToMarkdown({
      fileName: 'nested.yaml',
      extension: '.yaml',
      size: 40,
      text: '- items:\n    - one\n    - two\n',
    });
    expect(nestedList.markdown).toContain('| items |');
    expect(nestedList.markdown).toContain('Array (2)');

    const blockScalar = convertJsonYamlToMarkdown({
      fileName: 'multi.yaml',
      extension: '.yaml',
      size: 90,
      text: '\uFEFFtitle: Doc\r\ndesc: |\r\n  First line\r\n  Second line\r\ntags: [a, b, c]\r\n',
    });
    expect(blockScalar.markdown).toContain('First line');
    expect(blockScalar.markdown).toContain('Second line');
    expect(blockScalar.markdown).toContain('`tags`');
    expect(blockScalar.markdown).toContain('`[0]` a');
    expect(blockScalar.markdown).toContain('`[2]` c');

    const folded = convertJsonYamlToMarkdown({
      fileName: 'folded.yaml',
      extension: '.yaml',
      size: 60,
      text: 'summary: >\n  Line one\n  Line two\nitems:\n  - x\n',
    });
    expect(folded.markdown).toContain('Line one Line two');
    expect(folded.markdown).toContain('`items`');

    const emptyComments = convertJsonYamlToMarkdown({
      fileName: 'empty.yaml',
      extension: '.yaml',
      size: 16,
      text: '# comment only\n---\n',
    });
    expect(emptyComments.warnings).toEqual([]);
    expect(emptyComments.summary).toContain('Объект (0 ключ.)');
  });

  it('prioritizes enabled custom plugins over built-ins and normalizes extensions', () => {
    expect(normalizeExtensions('csv, .TSV json')).toEqual(['.csv', '.tsv', '.json']);
    const cfg: ConverterConfigState = {
      disabledBuiltins: [],
      plugins: [
        {
          id: 'p1',
          name: 'Custom CSV',
          description: '',
          extensions: ['.csv'],
          mode: 'text',
          enabled: true,
          priority: 10,
          code: 'function convert(input) { return "# custom"; }',
          addedAt: 0,
        },
      ],
    };
    expect(findMatchingCustomPlugin('data.csv', cfg)?.id).toBe('p1');
    expect(findMatchingBuiltIn('data.csv', cfg, false)?.id).toBe('csv-tsv');
    expect(findMatchingBuiltIn('blob.bin', cfg, true)?.id).toBe('hex-dump');
  });
});

describe('converter source-line maps', () => {
  it('maps csv table rows to their source lines', () => {
    const text = 'a,b\nc,d\ne,f\n';
    const out = convertCsvToMarkdown({ fileName: 'd.csv', extension: '.csv', size: text.length, text });
    const map = out.lineMap!;
    const lines = out.markdown.split('\n');
    expect(map[lines.indexOf('| a | b |')]).toBe(1);
    expect(map[lines.indexOf('| c | d |')]).toBe(2);
    expect(map[lines.indexOf('| e | f |')]).toBe(3);
  });

  it('maps the embedded YAML source fence 1:1 to source lines', () => {
    const text = 'a: 1\nb: 2\n';
    const out = convertJsonYamlToMarkdown({ fileName: 'd.yaml', extension: '.yaml', size: text.length, text });
    const map = out.lineMap!;
    const lines = out.markdown.split('\n');
    expect(map[lines.lastIndexOf('a: 1')]).toBe(1);
    expect(map[lines.lastIndexOf('b: 2')]).toBe(2);
  });

  it('maps ipynb cells to monotonic source lines', () => {
    const nb = {
      cells: [
        { cell_type: 'code', source: ['print(1)\n'] },
        { cell_type: 'markdown', source: ['# Hi\n'] },
      ],
    };
    const text = JSON.stringify(nb, null, 2);
    const out = convertIpynbToMarkdown({ fileName: 'n.ipynb', extension: '.ipynb', size: text.length, text });
    const map = out.lineMap!;
    let prev = 0;
    for (const v of map) {
      if (v > 0) {
        expect(v).toBeGreaterThanOrEqual(prev);
        prev = v;
      }
    }
    expect(prev).toBeGreaterThan(0);
  });
});

describe('office document preview (docx / odt)', () => {
  it('classifies office documents as convertible binaries', () => {
    expect(classifyFileKind('report.docx')).toBe('convertible-binary');
    expect(classifyFileKind('notes.odt')).toBe('convertible-binary');
    expect(classifyFileKind('REPORT.DOCX')).toBe('convertible-binary');
  });

  it('matches the pandoc-doc converter and falls back to hex when disabled', () => {
    const config: ConverterConfigState = { disabledBuiltins: [], plugins: [] };
    expect(findMatchingBuiltIn('a.docx', config, true)?.id).toBe('pandoc-doc');
    expect(findMatchingBuiltIn('a.odt', config, true)?.id).toBe('pandoc-doc');
    const off: ConverterConfigState = { disabledBuiltins: ['pandoc-doc'], plugins: [] };
    expect(findMatchingBuiltIn('a.docx', off, true)?.id).toBe('hex-dump');
  });
});
