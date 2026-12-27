import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { buildTheoremDependencyGraph } from '../src/domain/theorem-graph';
import { applyChapterRenumbering } from '../src/domain/book-lint';
import { searchLibraryContent } from '../server.js';

const tempDirs: string[] = [];

function makeTempDir(prefix: string): string {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), prefix));
  tempDirs.push(dir);
  return dir;
}

afterEach(() => {
  while (tempDirs.length > 0) {
    const dir = tempDirs.pop()!;
    try {
      fs.rmSync(dir, { recursive: true, force: true });
    } catch {
      // ignore cleanup errors
    }
  }
});

describe('P2: Theorem Dependency Graph', () => {
  it('builds edges, skips self-citations and code spans, and emits Mermaid flowchart', () => {
    const graph = buildTheoremDependencyGraph([
      {
        file: 'chapter_01.md',
        label: 'Chapter 1',
        content: [
          '**Лемма 1.1.** Базовый факт. Не ссылаемся на `теорема 1.1` в коде.',
          '',
          '**Теорема 1.1.** Следует из лемма 1.1 и самой себя (теорема 1.1).',
          '',
          '```md',
          'Фейковая ссылка: лемма 1.2.',
          '```',
          '',
          '**Лемма 1.2.** Независимый факт.',
        ].join('\n'),
      },
    ]);

    expect(graph.nodes.length).toBe(3);
    expect(graph.edges).toEqual([{ from: 'thm:1.1', to: 'lem:1.1' }]);
    expect(graph.cycleKeys).toEqual([]);
    expect(graph.mermaidSpec).toContain('flowchart LR');
    expect(graph.mermaidSpec).toContain('-->');
    expect(graph.mermaidSpec).not.toContain('classDef cycle');
  });

  it('detects mutual citation cycles and highlights cycle nodes', () => {
    const graph = buildTheoremDependencyGraph([
      {
        file: 'chapter_01.md',
        label: 'Chapter 1',
        content: [
          '**Теорема 1.1.** По теорема 1.2 получаем утверждение.',
          '',
          '**Теорема 1.2.** Выводится из теорема 1.1.',
        ].join('\n'),
      },
    ]);

    expect(graph.edges.length).toBe(2);
    expect(graph.cycleKeys.sort()).toEqual(['thm:1.1', 'thm:1.2']);
    expect(graph.nodes.every((n) => n.inCycle)).toBe(true);
    expect(graph.mermaidSpec).toContain('classDef cycle');
  });

  it('filters nodes to the requested file when filterFile is provided', () => {
    const graph = buildTheoremDependencyGraph(
      [
        { file: 'ch1.md', label: 'Chapter 1', content: '**Теорема 1.1.** Из ch1.' },
        { file: 'ch2.md', label: 'Chapter 2', content: '**Теорема 2.1.** По теорема 1.1.' },
      ],
      { filterFile: 'ch1.md' },
    );

    expect(graph.nodes.map((n) => n.file)).toEqual(['ch1.md']);
    expect(graph.edges).toEqual([]);
  });
});

describe('P2: Auto-renumbering quick fix', () => {
  it('fixes numbering gaps and duplicates and updates prose references without touching code', () => {
    const input = [
      '**Теорема 1.2 (первая).** Текст.',
      '',
      '**Теорема 1.5 (вторая).** Ссылка на теорема 1.2.',
      '',
      '**Теорема 1.5 (дубль).** Проверка `теорема 1.5` в инлайн-коде.',
      '',
      '```md',
      'Не менять: теорема 1.2 и теорема 1.5.',
      '```',
      '',
      'В прозе снова упоминается теорема 1.5 и теорема 1.2.',
    ].join('\r\n');

    const result = applyChapterRenumbering(input);
    expect(result.changed).toBe(true);
    expect(result.content).toContain('\r\n');
    expect(result.content).toContain('**Теорема 1.1 (первая).**');
    expect(result.content).toContain('**Теорема 1.2 (вторая).**');
    expect(result.content).toContain('**Теорема 1.3 (дубль).**');
    expect(result.content).toContain('`теорема 1.5`');
    expect(result.content).toContain('Не менять: теорема 1.2 и теорема 1.5.');
    expect(result.content).toContain('В прозе снова упоминается теорема 1.2 и теорема 1.1.');
    expect(result.replacements.length).toBeGreaterThanOrEqual(3);
  });

  it('returns changed: false when numbering is already sequential', () => {
    const input = '**Лемма 1.1.** Один.\n\n**Лемма 1.2.** Два.\n';
    const result = applyChapterRenumbering(input);
    expect(result.changed).toBe(false);
    expect(result.content).toBe(input);
    expect(result.replacements).toEqual([]);
  });
});

describe('P2: Full-text library search (Node)', () => {
  it('finds matching text lines with snippets while skipping binary, node_modules, and symlinks', () => {
    const libRoot = makeTempDir('matan-lib-search-');
    const outsideDir = makeTempDir('matan-lib-outside-');

    fs.mkdirSync(path.join(libRoot, 'docs'), { recursive: true });
    fs.mkdirSync(path.join(libRoot, 'node_modules', 'pkg'), { recursive: true });

    fs.writeFileSync(
      path.join(libRoot, 'docs', 'chapter.md'),
      'Введение\nДоказательство теоремы Больцано — Вейерштрасса.\nКонец главы.',
      'utf8',
    );
    fs.writeFileSync(
      path.join(libRoot, 'node_modules', 'pkg', 'ignored.md'),
      'Больцано внутри node_modules не должен попасть в выдачу.',
      'utf8',
    );
    fs.writeFileSync(
      path.join(libRoot, 'binary.bin'),
      Buffer.concat([Buffer.alloc(64, 0), Buffer.from('Больцано')]),
    );

    const secretFile = path.join(outsideDir, 'secret.md');
    fs.writeFileSync(secretFile, 'Больцано снаружи корня.', 'utf8');
    try {
      fs.symlinkSync(secretFile, path.join(libRoot, 'escape.md'));
    } catch {
      // symlink creation may be restricted in some environments
    }

    const res = searchLibraryContent(libRoot, 'больцано');
    expect(res.ok).toBe(true);
    expect(res.total).toBe(1);
    expect(res.matches).toHaveLength(1);
    expect(res.matches[0].path).toBe('docs/chapter.md');
    expect(res.matches[0].line).toBe(2);
    expect(res.matches[0].snippet).toContain('Больцано');

    const empty = searchLibraryContent(libRoot, '   ');
    expect(empty).toEqual({ ok: true, matches: [], total: 0, truncated: false });

    const missing = searchLibraryContent(path.join(libRoot, 'non-existent'), 'test');
    expect(missing).toEqual({ ok: false, matches: [], total: 0, truncated: false });
  });
});
