// Book metadata: the categories and tags fields of book.yaml — both the list
// form (`- item` lines) and the comma-separated scalar form, plus the canonical
// serialization shape (one item on a scalar line, several as a list).

import { describe, expect, it } from 'vitest';

import { emptyMeta, parseBookMeta, serializeBookMeta } from '../src/domain/book-meta';

describe('parseBookMeta categories and tags', () => {
  it('reads list-form categories and tags', () => {
    const meta = parseBookMeta(
      [
        'title: Test',
        'categories:',
        '  - "Математика"',
        '  - Анализы',
        'tags:',
        '  - университетский курс',
        '  - учебник',
        'language: ru',
      ].join('\n')
    );
    expect(meta.categories).toEqual(['Математика', 'Анализы']);
    expect(meta.tags).toEqual(['университетский курс', 'учебник']);
    expect(meta.language).toBe('ru');
  });

  it('reads the comma-separated scalar form', () => {
    const meta = parseBookMeta('categories: Математика, Физика\ntags: a, b');
    expect(meta.categories).toEqual(['Математика', 'Физика']);
    expect(meta.tags).toEqual(['a', 'b']);
  });

  it('leaves the fields empty when the book.yaml has none', () => {
    const meta = parseBookMeta('title: Test\nauthors: Someone');
    expect(meta.categories).toEqual([]);
    expect(meta.tags).toEqual([]);
  });
});

describe('serializeBookMeta categories and tags', () => {
  it('writes one item as a scalar line and several as a list', () => {
    const yaml = serializeBookMeta({
      ...emptyMeta(),
      title: 'Test',
      categories: ['Математика'],
      tags: ['курс', 'учебник'],
    });
    expect(yaml).toContain('categories: Математика\n');
    expect(yaml).toContain('tags:\n  - курс\n  - учебник\n');
  });

  it('round-trips through parseBookMeta', () => {
    const meta = {
      ...emptyMeta(),
      title: 'Курс',
      authors: ['Колчев Д. Ю.'],
      categories: ['Математика', 'Анализ'],
      tags: ['университетский курс', 'учебник'],
      language: 'ru',
    };
    expect(parseBookMeta(serializeBookMeta(meta))).toEqual(meta);
  });
});
