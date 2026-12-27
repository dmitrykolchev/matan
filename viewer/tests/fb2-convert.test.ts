// FB2 → Matan book folder converter (scripts/fb2-to-matan.mjs): the generated
// book must parse with the viewer's own toc.yaml reader, every toc row must
// resolve to exactly one heading (numbered repeats included), images and the
// cover must land in the book folder, and --mbk must produce a valid archive.
import { describe, expect, it } from 'vitest'
import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { unzipSync } from 'fflate'
import { headingSlug } from '../src/domain/toc'
import { tocFromYaml } from '../src/domain/toc-yaml'

const SCRIPT = path.resolve(import.meta.dirname, '..', 'scripts', 'fb2-to-matan.mjs')

// a 1x1 transparent png, base64
const PNG =
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=='

const NESTED_FB2 = `<?xml version="1.0" encoding="utf-8"?>
<FictionBook xmlns="http://www.gribuser.ru/xml/fictionbook/2.0" lang="ru">
  <description>
    <title-info>
      <book-title>Test Book</book-title>
      <author><first-name>Иван</first-name><last-name>Петров</last-name></author>
      <annotation><p>An annotation with "quotes".</p></annotation>
    </title-info>
  </description>
  <body>
    <section>
      <title><p>Part One</p></title>
      <section>
        <title><p>Chapter One</p></title>
        <p>First paragraph with <strong>bold</strong> and <em>italic</em>.</p>
        <image l:href="#cover"/>
        <section>
          <title><p>Section A</p></title>
          <p>Section A text.</p>
        </section>
        <section>
          <title><p>Section A</p></title>
          <p>Duplicate title section.</p>
        </section>
      </section>
      <section>
        <title><p>Chapter Two</p></title>
        <epigraph><p>Epigraph line</p><cite>Author</cite></epigraph>
        <poem><stanza><v>line one</v><v>line two</v></stanza></poem>
        <table>
          <tr><td>h1</td><td>h2</td></tr>
          <tr><td>a</td><td>b</td></tr>
        </table>
        <p>Link: <a l:href="https://example.com">site</a>.</p>
      </section>
    </section>
    <section>
      <title><p>Standalone</p></title>
      <section>
        <title><p>Sub of standalone</p></title>
        <p>Deeper text.</p>
      </section>
    </section>
    <section>
      <title><p>Flat Leaf</p></title>
      <p>Leaf text.</p>
    </section>
    <binary content-type="image/png" id="cover">${PNG}</binary>
  </body>
</FictionBook>
`

const FLAT_FB2 = `<?xml version="1.0" encoding="utf-8"?>
<FictionBook xmlns="http://www.gribuser.ru/xml/fictionbook/2.0">
  <description>
    <title-info>
      <book-title>Flat Book</book-title>
      <author><first-name>Anna</first-name></author>
    </title-info>
  </description>
  <body>
    <section>
      <title><p>Only Section</p></title>
      <p>Flat body text.</p>
    </section>
  </body>
</FictionBook>
`

function convert(fixture: string, tag: string): string {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), `fb2-${tag}-`))
  const src = path.join(dir, `${tag}.fb2`)
  fs.writeFileSync(src, fixture, 'utf-8')
  const out = path.join(dir, `${tag}-book`)
  execFileSync(process.execPath, [SCRIPT, src, '--out', out, '--mbk'], { encoding: 'utf-8' })
  return out
}

const read = (out: string, name: string) => fs.readFileSync(path.join(out, name), 'utf-8')

function headingsOf(text: string): string[] {
  return [...text.matchAll(/^#{1,6} (.+)$/gm)].map((m) => m[1])
}

describe('fb2-to-matan converter', () => {
  it('maps nested sections to parts, chapters and numbered sections', () => {
    const out = convert(NESTED_FB2, 'nested')
    const toc = tocFromYaml(read(out, 'toc.yaml'))
    expect(toc.parts.map((p) => p.label)).toEqual(['Part One', 'Standalone', 'Flat Leaf'])

    const partOne = toc.parts[0]
    expect(partOne.chapters.map((c) => c.label)).toEqual(['Chapter One', 'Chapter Two'])
    expect(partOne.chapters[0].file).toBe('chapter_01.md')
    // the repeated «Section A» titles are numbered so each row is unique
    expect(partOne.chapters[0].sections.map((s) => s.label)).toEqual(['1.1. Section A', '1.2. Section A'])
    expect(partOne.chapters[1].sections).toEqual([])
    expect(toc.parts[1].chapters.map((c) => c.label)).toEqual(['Sub of standalone'])
    expect(toc.parts[2].chapters.map((c) => c.label)).toEqual(['Flat Leaf'])

    // every section row resolves to exactly one heading in its file
    for (const part of toc.parts) {
      for (const ch of part.chapters) {
        const slugs = headingsOf(read(out, ch.file)).map((h) => headingSlug(h))
        for (const sec of ch.sections) {
          expect(slugs.filter((s) => s === sec.anchor)).toHaveLength(1)
        }
      }
    }

    const chapterOne = read(out, 'chapter_01.md')
    expect(chapterOne).toContain('# Chapter One')
    expect(chapterOne).toContain('## 1.1. Section A')
    expect(chapterOne).toContain('## 1.2. Section A')
    expect(chapterOne).toContain('**bold**')
    expect(chapterOne).toContain('*italic*')
    expect(chapterOne).toContain('![](images/img01.png)')

    const chapterTwo = read(out, 'chapter_02.md')
    expect(chapterTwo).toContain('> Epigraph line')
    expect(chapterTwo).toContain('> *— Author*')
    expect(chapterTwo).toContain('> line one')
    expect(chapterTwo).toContain('| h1 | h2 |')
    expect(chapterTwo).toContain('[site](https://example.com)')

    // images and the cover
    expect(fs.readFileSync(path.join(out, 'images', 'img01.png')).length).toBeGreaterThan(0)
    const meta = read(out, 'book.yaml')
    expect(meta).toContain('title: "Test Book"')
    expect(meta).toContain('- "Иван Петров"')
    expect(meta).toContain('language: "ru"')
    expect(meta).toContain('cover: "images/img01.png"')
    expect(meta).toContain('description: "An annotation with \\"quotes\\"."')

    // CRLF, no BOM
    const raw = fs.readFileSync(path.join(out, 'toc.yaml'))
    expect(raw[0]).not.toBe(0xef)
    expect(read(out, 'toc.yaml')).toContain('\r\n')

    // --mbk archive: one root prefix, the marker inside
    const mbk = fs.readFileSync(`${out}.mbk`)
    const entries = Object.keys(unzipSync(new Uint8Array(mbk)))
    expect(entries.some((e) => e.endsWith('/toc.yaml') && e.startsWith('nested-book/'))).toBe(true)
  })

  it('keeps a flat book as one implicit part', () => {
    const out = convert(FLAT_FB2, 'flat')
    const toc = tocFromYaml(read(out, 'toc.yaml'))
    expect(toc.parts).toHaveLength(1)
    expect(toc.parts[0].label).toBe('Flat Book')
    expect(toc.parts[0].chapters.map((c) => c.label)).toEqual(['Only Section'])
    expect(read(out, 'chapter_01.md')).toContain('# Only Section')
    expect(read(out, 'chapter_01.md')).toContain('Flat body text.')
  })
})