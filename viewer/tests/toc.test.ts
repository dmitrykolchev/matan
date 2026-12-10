import { describe, expect, it } from 'vitest'
import { bookTitle, headingSlug, plainHeadingText, stableBookKey } from '../src/domain/toc'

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
