import { describe, expect, it } from 'vitest';
import { unzipSync } from 'fflate';
import {
  exportBookToHtml,
  exportBookToZip,
  exportDocumentToHtml,
  exportMarkdownToLatex,
} from '../src/domain/book-export.ts';
import { entriesToBook, isBookArchiveName, zipBookName } from '../src/domain/book-zip.ts';

describe('book-zip', () => {
  it('recognizes the book archive extensions (.mbk/.matan canonical, .zip legacy)', () => {
    expect(isBookArchiveName('book.mbk')).toBe(true);
    expect(isBookArchiveName('book.matan')).toBe(true);
    expect(isBookArchiveName('book.zip')).toBe(true);
    expect(isBookArchiveName('  book.MBK  ')).toBe(true);
    expect(isBookArchiveName('book.md')).toBe(false);
    expect(isBookArchiveName('book.zipx')).toBe(false);
    expect(isBookArchiveName('book')).toBe(false);
  });

  it('derives the library name from the archive name', () => {
    expect(zipBookName('books/analysis.mbk')).toBe('analysis');
    expect(zipBookName('books\\analysis.matan')).toBe('analysis');
    expect(zipBookName('analysis.zip')).toBe('analysis');
    expect(zipBookName('analysis.md')).toBe('analysis.md');
  });
});

describe('book-export', () => {
  it('exports a standalone HTML document with KaTeX MathML and inline plot SVG', () => {
    const md = [
      '# Пределы',
      '',
      'Формула: $$\\lim_{n\\to\\infty} a_n = A$$',
      '',
      '```plot',
      'x: [-3, 3]',
      'y: [-2, 2]',
      'grid: true',
      'f(x) = x^2',
      '```',
      '',
      '> [!NOTE] Заметка',
      '> Важно!',
    ].join('\n');

    const html = exportDocumentToHtml(md, { title: 'Анализ', theme: 'light' });
    expect(html).toContain('<!DOCTYPE html>');
    expect(html).toContain('<math');
    expect(html).toContain('<svg');
    expect(html).toContain('callout-note');
    expect(html).toContain('Анализ');
  });

  it('exports multi-chapter book HTML with TOC links', () => {
    const html = exportBookToHtml(
      [
        { path: 'chapter_01.md', title: 'Глава 1', markdown: '# Введение\n\n## Раздел 1.1\n\nТекст $x + 1$.' },
        { path: 'chapter_02.md', title: 'Глава 2', markdown: '# Продолжение\n\nТекст.' },
      ],
      { title: 'Курс', theme: 'dark', macros: { '\\RR': '\\mathbb{R}' } },
    );
    expect(html).toContain('data-theme="dark"');
    expect(html).toContain('Глава 1');
    expect(html).toContain('Глава 2');
    expect(html).toContain('#ch-1');
    expect(html).toContain('#ch-2');
  });

  it('roundtrips book archive through exportBookToZip and entriesToBook', () => {
    const files = [
      { path: 'toc.yaml', content: 'title: Demo\n' },
      { path: 'chapter_01.md', content: '# Привет\n' },
    ];
    const bytes = exportBookToZip('Demo Book', files);
    const restored = entriesToBook(unzipSync(bytes));
    expect(restored.marker).toBe(true);
    expect(restored.files.map((f) => f.path).sort()).toEqual(['chapter_01.md', 'toc.yaml']);
    expect(restored.files.find((f) => f.path === 'chapter_01.md')?.content).toBe('# Привет\n');
  });

  it('exports Markdown to LaTeX with theorem environments, formulas, callouts, and plots', () => {
    const md = [
      '# Глава 1',
      '',
      '**Определение 1.1 (предел).** Число $a \\in \\RR$.',
      '',
      '**Теорема 1.1.** Предел единственен.',
      '',
      '$$a = b$$',
      '',
      '- Первый пункт',
      '- Второй пункт',
      '',
      '```plot',
      'x: [0, 5]',
      'y: [0, 5]',
      'f(x) = x',
      '```',
    ].join('\n');

    const tex = exportMarkdownToLatex(md, {
      title: 'Лекция 1',
      language: 'ru',
      preambleMacros: '\\newcommand{\\RR}{\\mathbb{R}}',
    });
    expect(tex).toContain('\\documentclass[12pt,a4paper]{article}');
    expect(tex).toContain('\\newcommand{\\RR}{\\mathbb{R}}');
    expect(tex).toContain('\\begin{definition}');
    expect(tex).toContain('\\begin{theorem}');
    expect(tex).toContain('\\[');
    expect(tex).toContain('\\begin{itemize}');
    expect(tex).toContain('\\begin{tikzpicture}');
  });

  it('restores nested placeholders in bold and links with math (no NUL leaks)', () => {
    const md = '**жирный $\\forall$ текст** и [$\\exists$](https://example.com)';
    const tex = exportMarkdownToLatex(md, { title: 'T', language: 'ru' });
    expect(tex).not.toContain('\u0000');
    expect(tex).toContain('\\textbf{жирный $\\forall$ текст}');
    expect(tex).toContain('\\href{https://example.com}{$\\exists$}');
    const html = exportDocumentToHtml(md, { title: 'T', theme: 'light' });
    expect(html).not.toContain('\u0000');
    expect(html).toContain('<strong>жирный');
    expect(html).toContain('example.com');
  });

  it('maps difficulty-scale and proof glyphs to LaTeX equivalents', () => {
    const md = '**Шкала**: ● базовый, ◐ средний, ★ высокий.\n\n**Задача 1.1 (★).** Докажите. ∎';
    const tex = exportMarkdownToLatex(md, { title: 'T', language: 'ru' });
    // raw Unicode glyphs are missing from most text fonts — none may survive
    expect([...tex].some((c) => '★●◐■∎'.includes(c))).toBe(false);
    expect(tex).toContain('\\textbullet');
    expect(tex).toContain('\\textcircled{\\scriptsize\\textbullet}');
    expect(tex).toContain('$\\bigstar$');
    expect(tex).toContain('\\qedsymbol');
    // glyphs inside bold stashes are mapped too
    expect(tex).toContain('\\textbf{Шкала}');
    expect(tex).toContain('\\textbf{Задача 1.1 ($\\bigstar$).}');
  });

  it('uses an engine-aware font preamble for Cyrillic', () => {
    const tex = exportMarkdownToLatex('текст', { title: 'T', language: 'ru' });
    // Unicode engines get fontspec + a Cyrillic-capable family, pdfLaTeX the T2A path
    expect(tex).toContain('\\usepackage{iftex}');
    expect(tex).toContain('\\usepackage{fontspec}');
    expect(tex).toContain('\\setmainfont{Times New Roman}');
    expect(tex).toContain('\\usepackage[T2A,T1]{fontenc}');
    expect(tex).toContain('\\usepackage[russian]{babel}');
  });

  it('picks babel by document content, not UI language', () => {
    // english UI exporting a Russian document: russian babel is required for
    // pdfLaTeX (english babel leaves T1 current and Cyrillic glyphs fail)
    expect(exportMarkdownToLatex('Текст на русском', { title: 'T', language: 'en' })).toContain('\\usepackage[russian]{babel}');
    expect(exportMarkdownToLatex('Plain English text', { title: 'T', language: 'en' })).toContain('\\usepackage[english]{babel}');
    expect(exportMarkdownToLatex('Plain English text', { title: 'T', language: 'ru' })).toContain('\\usepackage[russian]{babel}');
  });

  it('converts ```latex fences as display math, exactly like $$ blocks', () => {
    const md = '```latex\n\\int_0^1 x\\,dx = \\tfrac{1}{2}\n```';
    // LaTeX export: display math, not a verbatim block
    const tex = exportMarkdownToLatex(md, { title: 'T', language: 'ru' });
    expect(tex).toContain('\\[');
    expect(tex).toContain('\\int_0^1 x\\,dx = \\tfrac{1}{2}');
    expect(tex).not.toContain('\\begin{verbatim}');
    // HTML export: KaTeX math block, not a code block (CSS mentions both
    // class names, so assert on the markup itself)
    const html = exportDocumentToHtml(md, { title: 'T', theme: 'light' });
    expect(html).toContain('<div class="math-block">');
    expect(html).not.toContain('<pre class="code-block">');
  });
});
