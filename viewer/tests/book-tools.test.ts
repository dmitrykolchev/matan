import { describe, expect, it } from 'vitest';
import { buildBookCatalog, buildBookRefIndex, type BookFileContent } from '../src/domain/book-tools';

const SAMPLE_FILES: BookFileContent[] = [
  {
    file: 'contents.md',
    label: 'Оглавление',
    content: '# Математический анализ\n\n**Теорема 0.0.** Не должна попадать в каталог.\n',
  },
  {
    file: 'chapter_01.md',
    label: 'Глава 1. Множества',
    content: [
      '# Глава 1. Множества и функции',
      '',
      '## 1.3. Упорядоченные пары',
      '',
      '**Определение 1.4 (упорядоченная пара по Куратовскому).** *Упорядоченной парой* $(x, y)$ называется множество',
      '$$(x, y) := \\{\\{x\\}, \\{x, y\\}\\}.$$',
      '',
      '**Лемма 1.1.** Для любых $A, B \\subseteq X$ верно $\\mathbf{1}_{A \\cap B} = \\mathbf{1}_A \\mathbf{1}_B$.',
      '',
      '**Теорема 1.7 (теорема Кантора о мощности булеана).** Для любого множества $A$: $|A| < |\\mathcal{P}(A)|$.',
      '',
      '**Следствие 1.1.** $\\mathbb{Q}$ счётно.',
      '',
      '**Утверждение 1.2 (выбор для конечных семейств).** Для конечного семейства существует функция выбора.',
      '',
      '> **Замечание 1.5 (★, повышенный уровень).** Более строгое доказательство даётся позже.',
      '',
      '**Пример 1.5 (●).** Найдите область определения $f(x) = \\sqrt{1 - x^2}$.',
      '',
      '**Задача 1.5 (★).** Пусть $f : A \\to B$ — сюръекция. Постройте правый обратный.',
      '',
      '## Задачи для самостоятельной работы',
      '',
      '**Уровень ●**',
      '',
      'Упр. 1.1. Пусть $A = \\{1, 2\\}$. Запишите $\\mathcal{P}(A)$.',
      '',
      '**Уровень ◐**',
      '',
      'Упр. 1.7. Докажите критерий инъективности через образы подмножеств.',
      '',
      '**Уровень ★**',
      '',
      'Упр. 1.13. (Опирается на школьные сведения.) Найдите все непрерывные решения.',
      '',
      '## Литература к главе',
      '',
      '1. Зорич В. А.',
    ].join('\n'),
  },
  {
    file: 'chapter_en.md',
    label: 'Chapter 2. Limits',
    content: [
      '# Chapter 2. Limits',
      '',
      '## 2.1. Definition',
      '',
      '**Definition 2.1 (limit of sequence).** A sequence $(a_n)$ converges to $L$.',
      '',
      '**Theorem 2.1 (★, Bolzano-Weierstrass).** Every bounded sequence has a convergent subsequence.',
      '',
      'Ex. 2.1 (◐). Prove that $\\lim_{n\\to\\infty} 1/n = 0$.',
    ].join('\n'),
  },
  {
    file: 'appendix_B.md',
    label: 'Приложение Б',
    content: [
      '# Приложение Б. Ответы',
      '',
      '**Упр. 1.1.** $\\mathcal{P}(A) = \\{\\varnothing, \\{1\\}, \\{2\\}, \\{1, 2\\}\\}$.',
      '',
      '**Упр. 1.7.** Пусть $f$ инъективно...',
    ].join('\n'),
  },
];

describe('buildBookRefIndex', () => {
  it('indexes both bolded and unbolded exercises separately from Appendix B answers', () => {
    const index = buildBookRefIndex(SAMPLE_FILES);
    const exr17 = index.get('exr:1.7');
    const ans17 = index.get('ans:1.7');
    expect(exr17?.length).toBe(1);
    expect(exr17?.[0].file).toBe('chapter_01.md');
    expect(ans17?.length).toBe(1);
    expect(ans17?.[0].file).toBe('appendix_B.md');
  });

  it('ignores statements inside fenced code blocks', () => {
    const index = buildBookRefIndex([
      {
        file: 'guide.md',
        label: 'Guide',
        content: '```markdown\n**Теорема 9.9.** Пример разметки.\n```\n',
      },
    ]);
    expect(index.has('thm:9.9')).toBe(false);
  });
});

describe('buildBookCatalog', () => {
  it('extracts definitions, theorems, lemmas, corollaries, propositions, remarks, examples, problems, and exercises in order', () => {
    const items = buildBookCatalog(SAMPLE_FILES);
    expect(items.some((x) => x.file === 'contents.md' || x.file === 'appendix_B.md')).toBe(false);

    expect(items.map((x) => x.key)).toEqual([
      'def:1.4',
      'lem:1.1',
      'thm:1.7',
      'cor:1.1',
      'prop:1.2',
      'rem:1.5',
      'ex:1.5',
      'prob:1.5',
      'exr:1.1',
      'exr:1.7',
      'exr:1.13',
      'def:2.1',
      'thm:2.1',
      'exr:2.1',
    ]);
  });

  it('extracts inline and section-level difficulty markers (●, ◐, ★) accurately', () => {
    const items = buildBookCatalog(SAMPLE_FILES);
    const byKey = new Map(items.map((x) => [x.key, x]));

    expect(byKey.get('def:1.4')?.difficulty).toBeNull();
    expect(byKey.get('def:1.4')?.subtitle).toBe('упорядоченная пара по Куратовскому');
    expect(byKey.get('rem:1.5')?.difficulty).toBe('hard');
    expect(byKey.get('rem:1.5')?.subtitle).toBe('повышенный уровень');
    expect(byKey.get('ex:1.5')?.difficulty).toBe('basic');
    expect(byKey.get('ex:1.5')?.subtitle).toBe('');
    expect(byKey.get('prob:1.5')?.difficulty).toBe('hard');

    // Section-level difficulty lines (**Уровень ● / ◐ / ★**)
    expect(byKey.get('exr:1.1')?.difficulty).toBe('basic');
    expect(byKey.get('exr:1.7')?.difficulty).toBe('medium');
    expect(byKey.get('exr:1.13')?.difficulty).toBe('hard');
    expect(byKey.get('exr:1.13')?.excerpt).toContain('(Опирается на школьные сведения.)');

    // English entries
    expect(byKey.get('thm:2.1')?.difficulty).toBe('hard');
    expect(byKey.get('thm:2.1')?.subtitle).toBe('Bolzano-Weierstrass');
    expect(byKey.get('exr:2.1')?.difficulty).toBe('medium');
  });

  it('links Appendix B answers to corresponding exercises without creating duplicate catalog rows', () => {
    const items = buildBookCatalog(SAMPLE_FILES);
    const byKey = new Map(items.map((x) => [x.key, x]));

    expect(byKey.get('exr:1.1')?.answerEntry?.file).toBe('appendix_B.md');
    expect(byKey.get('exr:1.7')?.answerEntry?.line).toBe(5);
    expect(byKey.get('exr:1.13')?.answerEntry).toBeUndefined();
  });
});
