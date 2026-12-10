import { describe, expect, it } from 'vitest'
import {
  buildNewBookFiles,
  extractChapterSections,
  getNewBookPresets,
  sanitizeChapterPath,
  slugifyFolderName,
  starterChapterMarkdown,
  suggestChapterLabel,
  suggestNextChapterFile,
  suggestPartLabel,
  tocToContentsMd,
} from '../src/domain/book-authoring'
import type { BookMeta } from '../src/domain/book-meta'
import type { Toc, TocPart } from '../src/domain/toc'

const meta = (over: Partial<BookMeta> = {}): BookMeta => ({
  title: 'T',
  subtitle: '',
  authors: [],
  language: 'ru',
  edition: '',
  version: '',
  license: '',
  description: '',
  cover: '',
  updated: '',
  ...over,
})

const part = (chapters: { file: string }[]): TocPart => ({
  label: 'P',
  chapters: chapters.map((c, i) => ({ id: `c-${i}`, label: '', file: c.file, sections: [] })),
})

describe('slugifyFolderName', () => {
  it('transliterates Russian titles', () => {
    expect(slugifyFolderName('Математический анализ')).toBe('matematicheskij-analiz')
    expect(slugifyFolderName('Щука')).toBe('shchuka')
  })
  it('keeps ascii letters, digits and separators', () => {
    expect(slugifyFolderName('Hello, World!')).toBe('hello-world')
    expect(slugifyFolderName('linear_algebra 2')).toBe('linear-algebra-2')
  })
  it('falls back when nothing usable remains', () => {
    expect(slugifyFolderName('')).toBe('new-book')
    expect(slugifyFolderName('  --  ')).toBe('new-book')
  })
})

describe('sanitizeChapterPath', () => {
  it('keeps markdown extensions untouched', () => {
    expect(sanitizeChapterPath('chapter_01.md')).toBe('chapter_01.md')
    expect(sanitizeChapterPath('a/b.markdown')).toBe('a/b.markdown')
  })
  it('adds .md when missing', () => {
    expect(sanitizeChapterPath('no-ext')).toBe('no-ext.md')
    expect(sanitizeChapterPath('./x')).toBe('x.md')
  })
  it('normalizes separators and strips traversal', () => {
    expect(sanitizeChapterPath('a\\b')).toBe('a/b.md')
    expect(sanitizeChapterPath('/leading/slash.md')).toBe('leading/slash.md')
    expect(sanitizeChapterPath('../escape.md')).toBe('escape.md')
    expect(sanitizeChapterPath('')).toBe('')
  })
})

describe('suggestNextChapterFile', () => {
  it('starts at chapter_01 for empty parts', () => {
    expect(suggestNextChapterFile([])).toBe('chapter_01.md')
  })
  it('continues after the highest number', () => {
    expect(suggestNextChapterFile([part([{ file: 'chapter_01.md' }, { file: 'chapter_03.md' }])])).toBe(
      'chapter_04.md'
    )
    expect(suggestNextChapterFile([part([{ file: 'chapter_05.md' }])])).toBe('chapter_06.md')
  })
  it('ignores non-numbered files when counting', () => {
    expect(suggestNextChapterFile([part([{ file: 'intro.md' }])])).toBe('chapter_01.md')
  })
})

describe('labels', () => {
  it('are localized', () => {
    expect(suggestChapterLabel(2, 'ru')).toBe('Глава 2. Новая глава')
    expect(suggestChapterLabel(2, 'en')).toBe('Chapter 2. New Chapter')
    expect(suggestPartLabel(3, 'ru')).toBe('Часть III. Новый раздел')
    expect(suggestPartLabel(11, 'en')).toBe('Part 11. New Part')
  })
})

describe('extractChapterSections', () => {
  it('collects ## and ### outside code fences', () => {
    const md = ['# Title', '## A', '### B', '```md', '## C', '```', '## 1.1. Limit'].join('\n')
    const sections = extractChapterSections(md)
    expect(sections.map((s) => s.label)).toEqual(['A', 'B', '1.1. Limit'])
    expect(sections[2].number).toBe('1.1')
  })
})

describe('tocToContentsMd', () => {
  it('keeps a custom intro above the TOC marker and retitles the h1', () => {
    const toc: Toc = { title: 'T', parts: [part([{ file: 'chapter_01.md' }])] }
    const existing = '# Old\n\nintro text\n\n## Оглавление\n\n- [old](old.md)\n'
    const out = tocToContentsMd(toc, meta({ title: 'New' }), existing, 'ru')
    expect(out.startsWith('# New\n')).toBe(true)
    expect(out).toContain('intro text')
    expect(out).toContain('## Оглавление')
    expect(out).toContain('- [chapter_01.md](chapter_01.md)')
  })
})

describe('starterChapterMarkdown', () => {
  it('falls back to an introduction heading', () => {
    const ch = { id: 'c', label: 'My Chapter', file: 'chapter_01.md', sections: [] }
    expect(starterChapterMarkdown(ch, 'ru')).toContain('# My Chapter')
    expect(starterChapterMarkdown(ch, 'ru')).toContain('## Введение')
    expect(starterChapterMarkdown(ch, 'en')).toContain('## Introduction')
  })
})

describe('buildNewBookFiles', () => {
  it('emits book.yaml, toc.yaml, contents.md, chapters and the cover', () => {
    const toc: Toc = { title: '', parts: [part([{ file: 'chapter_01' }])] }
    const files = buildNewBookFiles({
      meta: meta({ title: 'Book' }),
      toc,
      coverFile: { ext: 'png', base64: 'QQ==' },
      lang: 'ru',
    })
    const paths = files.map((f) => f.path)
    expect(paths).toEqual(['book.yaml', 'toc.yaml', 'contents.md', 'chapter_01.md', 'cover.png'])
    const cover = files.find((f) => f.path === 'cover.png')
    expect(cover?.encoding).toBe('base64')
    expect(cover?.content).toBe('QQ==')
    const chapter = files.find((f) => f.path === 'chapter_01.md')
    expect(chapter?.content).toContain('# chapter_01.md')
  })

  it('drops chapters without a usable file name', () => {
    const toc: Toc = { title: '', parts: [{ label: 'P', chapters: [{ id: 'x', label: 'L', file: '', sections: [] }] }] }
    const files = buildNewBookFiles({ meta: meta(), toc, lang: 'ru' })
    expect(files.map((f) => f.path)).toEqual(['book.yaml', 'toc.yaml', 'contents.md'])
  })
})

describe('getNewBookPresets', () => {
  it('offers course, reference and blank in both languages', () => {
    for (const lang of ['ru', 'en'] as const) {
      const presets = getNewBookPresets(lang)
      expect(presets.map((p) => p.id)).toEqual(['course', 'reference', 'blank'])
      expect(presets[0].parts.length).toBe(2)
      expect(presets[0].parts.reduce((sum, p) => sum + p.chapters.length, 0)).toBe(4)
    }
  })
})
