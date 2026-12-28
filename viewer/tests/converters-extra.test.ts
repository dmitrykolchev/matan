import { gzipSync } from 'fflate';
import { describe, expect, it } from 'vitest';
import {
  convertArchiveToMarkdown,
  convertLatexToMarkdown,
  convertPdfMetaToMarkdown,
  convertSqliteToMarkdown,
  convertTomlIniToMarkdown,
  convertXmlToMarkdown,
} from '../src/domain/converters-extra';
import { parseCsvTable, serializeCsvTable } from '../src/domain/converters';
import { classifyFileKind } from '../src/domain/file-types';

function makeSyntheticTar(fileName: string, content: string): Uint8Array {
  const payload = new TextEncoder().encode(content);
  const dataBlocks = Math.ceil(payload.length / 512);
  const buf = new Uint8Array(512 + dataBlocks * 512 + 1024);
  const enc = new TextEncoder();
  buf.set(enc.encode(fileName), 0);
  // octal size at offset 124 (12 bytes)
  const sizeOct = payload.length.toString(8).padStart(11, '0') + '\0';
  buf.set(enc.encode(sizeOct), 124);
  buf[156] = 0x30; // regular file
  buf.set(enc.encode('ustar\0'), 257);
  buf.set(payload, 512);
  return buf;
}

describe('converters-extra', () => {
  it('classifies new convertible extensions', () => {
    expect(classifyFileKind('data.xml')).toBe('convertible-text');
    expect(classifyFileKind('Cargo.toml')).toBe('convertible-text');
    expect(classifyFileKind('settings.ini')).toBe('convertible-text');
    expect(classifyFileKind('book.fb2')).toBe('convertible-text');
    expect(classifyFileKind('paper.pdf')).toBe('convertible-binary');
    expect(classifyFileKind('app.sqlite')).toBe('convertible-binary');
    expect(classifyFileKind('bundle.tar.gz')).toBe('convertible-binary');
    expect(classifyFileKind('archive.7z')).toBe('convertible-binary');
  });

  it('maps the embedded XML source fence 1:1 to source lines', () => {
    const text = '<a>\n  <b/>\n</a>\n';
    const out = convertXmlToMarkdown({ fileName: 'a.xml', extension: '.xml', size: text.length, text });
    const map = out.lineMap!;
    const lines = out.markdown.split('\n');
    expect(map[lines.lastIndexOf('  <b/>')]).toBe(2);
    expect(map[lines.lastIndexOf('</a>')]).toBe(3);
  });

  it('maps toml section headers and entry rows to their source lines', () => {
    const text = '[server]\nport = 8080\nhost = "x"\n';
    const out = convertTomlIniToMarkdown({ fileName: 'a.toml', extension: '.toml', size: text.length, text });
    const map = out.lineMap!;
    const lines = out.markdown.split('\n');
    expect(map[lines.findIndex((l) => l.startsWith('## `['))]).toBe(1);
    expect(map[lines.findIndex((l) => l.includes('| `port`'))]).toBe(2);
    expect(map[lines.findIndex((l) => l.includes('| `host`'))]).toBe(3);
  });

  it('converts XML and TOML/INI cleanly', () => {
    const xml = convertXmlToMarkdown({
      fileName: 'book.xml',
      extension: '.xml',
      size: 64,
      text: '<?xml version="1.0"?><book id="1"><title>Matan</title></book>',
    });
    expect(xml.converterId).toBe('xml');
    expect(xml.markdown).toContain('<book>');
    expect(xml.markdown).toContain('Matan');

    const toml = convertTomlIniToMarkdown({
      fileName: 'Cargo.toml',
      extension: '.toml',
      size: 64,
      text: '[package]\nname = "demo"\nedition = 2021\n[features]\ndefault = true',
    });
    expect(toml.converterId).toBe('toml-ini');
    expect(toml.markdown).toContain('[package]');
    expect(toml.markdown).toContain('number');
    expect(toml.markdown).toContain('bool');
  });

  it('lists TAR, TAR.GZ via fflate, and 7z header', () => {
    const tar = makeSyntheticTar('hello.txt', 'hi there');
    const tarOut = convertArchiveToMarkdown({
      fileName: 'sample.tar',
      extension: '.tar',
      size: tar.length,
      bytes: tar,
    });
    expect(tarOut.markdown).toContain('hello.txt');

    const tgz = gzipSync(tar);
    const tgzOut = convertArchiveToMarkdown({
      fileName: 'sample.tar.gz',
      extension: '.gz',
      size: tgz.length,
      bytes: tgz,
    });
    expect(tgzOut.summary).toContain('TAR.GZ');
    expect(tgzOut.markdown).toContain('hello.txt');

    const header7z = new Uint8Array(32);
    header7z.set([0x37, 0x7a, 0xbc, 0xaf, 0x27, 0x1c, 0x00, 0x04]);
    const sevenOut = convertArchiveToMarkdown({
      fileName: 'data.7z',
      extension: '.7z',
      size: 1024,
      bytes: header7z,
    });
    expect(sevenOut.summary).toContain('7z v0.4');
  });

  it('parses SQLite magic and rejects invalid files gracefully', () => {
    const bad = convertSqliteToMarkdown({
      fileName: 'bad.db',
      extension: '.db',
      size: 16,
      bytes: new Uint8Array([1, 2, 3, 4]),
    });
    expect(bad.warnings.length).toBeGreaterThan(0);

    const db = new Uint8Array(4096);
    db.set(new TextEncoder().encode('SQLite format 3\0'), 0);
    const dv = new DataView(db.buffer);
    dv.setUint16(16, 4096, false);
    dv.setUint32(28, 1, false);
    dv.setUint32(56, 1, false);
    db[100] = 0x0d; // leaf table B-tree page with 0 cells
    const ok = convertSqliteToMarkdown({
      fileName: 'empty.sqlite',
      extension: '.sqlite',
      size: db.length,
      bytes: db,
    });
    expect(ok.summary).toContain('SQLite3');
    expect(ok.markdown).toContain('UTF-8');
  });

  it('converts LaTeX documents to Markdown with KaTeX math', () => {
    expect(classifyFileKind('paper.tex')).toBe('convertible-text');

    const tex = [
      '\\documentclass{article}',
      '\\usepackage{amsmath}',
      '\\newtheorem{theorem}{Теорема}[section]',
      '\\newcommand{\\norm}[1]{\\left\\lVert #1 \\right\\rVert}',
      '\\newcommand{\\RR}{\\mathbb{R}}',
      '\\begin{document}',
      '\\section{Limits}',
      'For $x \\in \\RR$ the norm $\\norm{v}$ works',
      'The limit \\(\\lim_{x \\to 0} \\frac{1}{x}\\) exists % comment',
      '\\[ \\int_0^1 x\\,dx = \\frac{1}{2} \\]',
      '\\begin{itemize}',
      '\\item \\textbf{bold} item',
      '\\item second',
      '\\end{itemize}',
      '\\begin{enumerate}',
      '\\item first',
      '\\item second',
      '\\end{enumerate}',
      '\\begin{equation} e = mc^2 \\end{equation}',
      '\\begin{verbatim} a % b \\end{verbatim}',
      '\\end{document}',
    ].join('\n\x00');
    const out = convertLatexToMarkdown({
      fileName: 'notes.tex',
      extension: '.tex',
      size: tex.length,
      text: tex,
    });
    expect(out.converterId).toBe('latex-text');
    expect(out.markdown).toContain('## Limits');
    expect(out.markdown).toContain('$\\lim_{x \\to 0} \\frac{1}{x}$');
    expect(out.markdown).toContain('$$');
    expect(out.markdown).toContain('- **bold** item');
    expect(out.markdown).toContain('1. first');
    expect(out.markdown).toContain('2. second');
    expect(out.markdown).toContain('e = mc^2');
    // verbatim content survives comment stripping untouched
    expect(out.markdown).toContain('a % b');
    expect(out.markdown).not.toContain('% comment');
    expect(out.markdown).not.toContain('\\documentclass');
    expect(out.markdown).not.toContain('\\newtheorem');
    expect(out.markdown).not.toContain('\\norm');
    expect(out.markdown).toContain('$x \\in \\mathbb{R}$');
    expect(out.markdown).toContain('$\\left\\lVert v \\right\\rVert$');
    expect(out.markdown).not.toContain('\u0000');
    expect(out.summary).toContain('LaTeX');
  });

  it('preserves display math indentation inside list items', () => {
    const tex = [
      '\\begin{itemize}',
      '\\item две группы \\emph{изоморфны}, если существует биекция:',
      '  \\[\\forall x, y \\in M : \\varphi(x \\ast y) = \\varphi(y) \\ast \\varphi(x).\\]',
      '\\end{itemize}',
    ].join('\n');
    const out = convertLatexToMarkdown({
      fileName: 'frag.tex',
      extension: '.tex',
      size: tex.length,
      text: tex,
    });
    // all three fence lines keep the item's indent: a column-0 fence breaks
    // the list and lets the next fence swallow following prose into a
    // bogus math block (KaTeX then renders the prose as an error)
    expect(out.markdown).toContain('  $$\n  \\forall x, y \\in M');
    expect(out.markdown).toMatch(/\n {2}\$\$/);
    expect(out.markdown).not.toMatch(/^\$\$/m);
  });

  it('keeps cases environments intact for KaTeX', () => {
    const tex = [
      '\\begin{document}',
      '\\[',
      'h(x) = \\begin{cases} f(x), & x \\in M, \\\\ x, & x \\in A. \\end{cases}',
      '\\]',
      '\\end{document}',
    ].join('\n');
    const out = convertLatexToMarkdown({
      fileName: 'cases.tex',
      extension: '.tex',
      size: tex.length,
      text: tex,
    });
    // the environment must survive: flattening it leaves bare `&` and `\\`
    // that KaTeX rejects with an error
    expect(out.markdown).toContain('\\begin{cases} f(x), & x \\in M, \\\\ x, & x \\in A. \\end{cases}');
    expect(out.markdown).toContain('$$');
  });

  it('strips engine conditionals and restores mapped glyphs', () => {
    const tex = [
      '\\documentclass{article}',
      '\\usepackage{iftex}',
      '\\ifluatex',
      '  \\usepackage{fontspec}',
      '  \\setmainfont{Times New Roman}',
      '\\else',
      '  \\ifxetex',
      '    \\setmainfont{Times New Roman}',
      '\\else',
      '  \\usepackage[T2A,T1]{fontenc}',
      '\\fi',
      '\\fi',
      '\\begin{document}',
      'Шкала: \\textbullet базовый, \\textcircled{\\scriptsize\\textbullet} средний, $\\bigstar$ высокий.',
      'Доказано. \\qedsymbol',
      '\\end{document}',
    ].join('\n');
    const out = convertLatexToMarkdown({ fileName: 'g.tex', extension: '.tex', size: tex.length, text: tex });
    // exporter preamble conditionals and font selection must not leak into the preview
    expect(out.markdown).not.toMatch(/\\(?:ifluatex|ifxetex|setmainfont|fontspec)\b/);
    expect(out.markdown).not.toMatch(/\\(?:else|fi)\b/);
    // exporter glyph mapping is inverted back to the original markers
    expect(out.markdown).toContain('●');
    expect(out.markdown).toContain('◐');
    expect(out.markdown).toContain('∎');
  });

  it('extracts PDF metadata summary and roundtrips CSV table serialization', () => {
    const pdfBytes = new TextEncoder().encode(
      '%PDF-1.7\n1 0 obj\n<< /Title (Calculus Notes) /Author (Alice) /Type /Page >>\nendobj',
    );
    const pdfOut = convertPdfMetaToMarkdown({
      fileName: 'notes.pdf',
      extension: '.pdf',
      size: pdfBytes.length,
      bytes: pdfBytes,
    });
    expect(pdfOut.summary).toContain('PDF 1.7');
    expect(pdfOut.markdown).toContain('Calculus Notes');
    expect(pdfOut.markdown).toContain('Alice');

    const rawCsv = 'name,score\nAlice,95\n"Bob, Jr.",82';
    const table = parseCsvTable(rawCsv, '.csv');
    expect(table.headers).toEqual(['name', 'score']);
    expect(table.rows).toHaveLength(2);
    expect(serializeCsvTable(table.headers, table.rows, table.delimiter)).toBe(rawCsv);
  });
});
