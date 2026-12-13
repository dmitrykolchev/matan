import { describe, expect, it } from 'vitest'
import { bookTitle, headingSlug, parseContents, plainHeadingText, sectionDepth, stableBookKey } from '../src/domain/toc'
import { tocFromYaml } from '../src/domain/toc-yaml'

describe('bookTitle', () => {
  it('reads the first h1', () => {
    expect(bookTitle('# My Book\n\nsome text')).toBe('My Book')
  })
  it('is empty without an h1', () => {
    expect(bookTitle('## only h2')).toBe('')
  })
})

describe('plainHeadingText', () => {
  it('strips markdown markup', () => {
    expect(plainHeadingText('**Bold** and $x^2$ and `code`')).toBe('Bold and x^2 and code')
    expect(plainHeadingText('[link](https://x)')).toBe('link')
  })
})

describe('headingSlug', () => {
  it('matches the guide anchors', () => {
    expect(headingSlug('1.1. Демо-книги')).toBe('11-демо-книги')
    expect(headingSlug('Chapter 13. Creating a book')).toBe('chapter-13-creating-a-book')
  })
  it('drops formulas and markup', () => {
    expect(headingSlug('$x$ Title')).toBe('title')
    expect(headingSlug('**A** B')).toBe('a-b')
  })
})

describe('stableBookKey', () => {
  it('is stable for the same identity', () => {
    expect(stableBookKey('Book', ['b.md', 'a.md'])).toBe(stableBookKey('Book', ['a.md', 'b.md']))
  })
  it('changes with the title and stays an 8-char hex', () => {
    const a = stableBookKey('Book', ['a.md'])
    expect(stableBookKey('Other', ['a.md'])).not.toBe(a)
    expect(a).toMatch(/^[0-9a-f]{8}$/)
  })
})

describe('4-level TOC hierarchy & sectionDepth', () => {
  it('distinguishes sections from multi-part or sandwiched subsections without affecting trailing special sections', () => {
    const sections = [
      { number: '1.5', title: null, label: '1.5. Equinumerosity', anchor: '15' },
      { number: null, title: 'Boolean power set', label: 'Boolean power set', anchor: 'bool' },
      { number: '1.6', title: null, label: '1.6. Next lecture', anchor: '16' },
      { number: '1.6.1', title: null, label: '1.6.1. Subtopic', anchor: '161' },
      { number: null, title: 'Exercises', label: 'Exercises', anchor: 'ex' },
    ]
    expect(sections.map((s, i) => sectionDepth(s, i, sections))).toEqual([1, 2, 1, 2, 1])
  })

  it('parses indented subsections and 3-part numbers from contents.md', () => {
    const toc = parseContents([
      '# Textbook',
      '## Часть I. Введение',
      '### Глава 1. Начало',
      '- 1.1. Основы',
      '  - **Важное отступление**',
      '- 1.1.1. Детали',
      '- **Задачи**',
    ].join('\n'))
    const secs = toc.parts[0].chapters[0].sections
    expect(secs.map((s) => s.depth)).toEqual([1, 2, 2, 1])
  })

  it('flattens nested subsections inside toc.yaml with depth 2', () => {
    const toc = tocFromYaml([
      '- name: "Часть I"',
      '  items:',
      '    - name: "Глава 1"',
      '      href: chapter_01.md',
      '      items:',
      '        - name: "1.1. Раздел"',
      '          href: chapter_01.md#11',
      '          items:',
      '            - name: "Подраздел А"',
      '              href: chapter_01.md#sub-a',
    ].join('\n'))
    const secs = toc.parts[0].chapters[0].sections
    expect(secs.map((s) => ({ label: s.label, depth: s.depth }))).toEqual([
      { label: '1.1. Раздел', depth: 1 },
      { label: 'Подраздел А', depth: 2 },
    ])
  })
})
