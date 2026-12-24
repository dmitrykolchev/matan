import { describe, expect, it } from 'vitest'
import type { TemplateResult } from 'lit'
import {
  extractMarkdownBlocksSlice,
  isSafeImageSrc,
  mediaKindForSrc,
  parseMarkdownBlocks,
  renderInlineMarkdown,
} from '../src/components/common/markdown'

/** Flattened text of a rendered inline result: literal strings of templates
 * interleaved with plain string values (nested templates are traversed,
 * directives skipped). No DOM needed — lit templates are inert until rendered. */
function partText(part: unknown): string {
  if (typeof part === 'string') return part
  if (Array.isArray(part)) return part.map(partText).join('')
  if (part && typeof part === 'object' && Array.isArray((part as TemplateResult).strings)) {
    const tpl = part as TemplateResult
    const strings = tpl.strings
    const values = (tpl.values ?? []) as unknown[]
    let out = ''
    for (let i = 0; i < strings.length; i++) {
      out += strings[i]
      if (i < values.length) out += partText(values[i])
    }
    return out
  }
  return ''
}

function partsText(parts: (string | TemplateResult)[]): string {
  return parts.map(partText).join('')
}

describe('footnote definitions', () => {
  it('parses a single-line definition', () => {
    const blocks = parseMarkdownBlocks('Text[^1]\n\n[^1]: The definition text')
    expect(blocks.map((b) => b.type)).toEqual(['p', 'footnote'])
    const fn = blocks[1]
    expect(fn.label).toBe('1')
    expect(fn.blocks?.length).toBe(1)
    expect(fn.blocks?.[0].type).toBe('p')
    expect(fn.blocks?.[0].text).toBe('The definition text')
  })

  it('parses named labels', () => {
    const blocks = parseMarkdownBlocks('[^источник]: Голышев, 1989')
    expect(blocks).toHaveLength(1)
    expect(blocks[0].type).toBe('footnote')
    expect(blocks[0].label).toBe('источник')
    expect(blocks[0].blocks?.[0].text).toBe('Голышев, 1989')
  })

  it('joins multi-line definitions into one paragraph', () => {
    const blocks = parseMarkdownBlocks('[^1]: first line\ncontinued line')
    expect(blocks[0].type).toBe('footnote')
    expect(blocks[0].blocks).toHaveLength(1)
    expect(blocks[0].blocks?.[0].text).toBe('first line continued line')
  })

  it('keeps indented continuation paragraphs separate', () => {
    const src = ['[^1]: first paragraph', '', '    second paragraph', '    still second'].join('\n')
    const blocks = parseMarkdownBlocks(src)
    expect(blocks).toHaveLength(1)
    expect(blocks[0].type).toBe('footnote')
    expect(blocks[0].blocks?.map((b) => b.text)).toEqual([
      'first paragraph',
      'second paragraph still second',
    ])
  })

  it('stops the definition at a non-indented line after a blank line (and parses 4-space indented line as code block)', () => {
    const src = ['[^1]: definition text', '', 'Normal paragraph after', '', '    indented again'].join('\n')
    const blocks = parseMarkdownBlocks(src)
    expect(blocks.map((b) => b.type)).toEqual(['footnote', 'p', 'code'])
    expect(blocks[0].blocks?.[0].text).toBe('definition text')
    expect(blocks[1].text).toBe('Normal paragraph after')
    expect(blocks[2].text).toBe('indented again')
  })

  it('joins lazy continuation lines into the first paragraph', () => {
    const blocks = parseMarkdownBlocks('[^1]: First\nmore words.')
    expect(blocks.map((b) => b.type)).toEqual(['footnote'])
    expect(blocks[0].blocks?.map((b) => b.text)).toEqual(['First more words.'])
  })

  it('lets a heading interrupt a lazy continuation', () => {
    const blocks = parseMarkdownBlocks('[^1]: note\n# Заголовок')
    expect(blocks.map((b) => b.type)).toEqual(['footnote', 'h1'])
    expect(blocks[0].blocks?.[0].text).toBe('note')
  })

  it('lets a lazy line not swallow the next definition', () => {
    const blocks = parseMarkdownBlocks('[^1]: one\n[^2]: two')
    expect(blocks.map((b) => b.type)).toEqual(['footnote', 'footnote'])
    expect(blocks.map((b) => b.label)).toEqual(['1', '2'])
  })

  it('allows cmark-gfm lazy continuation on paragraphs inside a footnote definition', () => {
    const blocks = parseMarkdownBlocks('[^1]: First\n\n    Second.\nThird.')
    expect(blocks.map((b) => b.type)).toEqual(['footnote'])
    expect(blocks[0].blocks?.map((b) => b.text)).toEqual(['First', 'Second. Third.'])
  })

  it('breaks a running paragraph before a definition', () => {
    const blocks = parseMarkdownBlocks('Text before\n[^1]: the note')
    expect(blocks.map((b) => b.type)).toEqual(['p', 'footnote'])
    expect(blocks[0].text).toBe('Text before')
  })

  it('ignores labels with spaces (plain text)', () => {
    const blocks = parseMarkdownBlocks('[^foo bar]: not a footnote')
    expect(blocks).toHaveLength(1)
    expect(blocks[0].type).toBe('p')
  })

  it('parses inline markup inside definitions', () => {
    const blocks = parseMarkdownBlocks('[^1]: see **Приложение** and $x^2$')
    expect(blocks[0].type).toBe('footnote')
    expect(blocks[0].blocks?.[0].text).toBe('see **Приложение** and $x^2$')
  })

  it('keeps source line numbers for annotation targeting', () => {
    const blocks = parseMarkdownBlocks('para\n\n[^1]: note')
    expect(blocks[0].startLine).toBe(1)
    expect(blocks[1].startLine).toBe(3)
  })
})

describe('footnote references', () => {
  it('leaves [^label] refs inside paragraph text at parse level', () => {
    const blocks = parseMarkdownBlocks('Sentence with a ref[^1] here.')
    expect(blocks[0].type).toBe('p')
    expect(blocks[0].text).toContain('[^1]')
  })

  it('renders a superscript link to the definition', () => {
    const parts = renderInlineMarkdown('Sentence[^1] tail')
    const refPart = parts.find((p) => partText(p).includes('footnote-ref'))
    expect(refPart).toBeDefined()
    const markup = partText(refPart!)
    expect(markup).toContain('class="footnote-ref"')
    expect(markup).toContain('id="fnref-1"')
    expect(markup).toContain('href="#fn-1"')
    expect(markup).toContain('>1</a>')
  })

  it('binds trailing punctuation into a nowrap span', () => {
    const parts = renderInlineMarkdown('Слово[^1].')
    const refPart = parts.find((p) => partText(p).includes('footnote-ref'))
    expect(refPart).toBeDefined()
    // the pair is wrapped nowrap and carries the period with it
    expect(partText(refPart!)).toContain('prose-nowrap')
    expect(partText(refPart!)).toContain('.')
  })

  it('does not treat links without a caret as footnotes', () => {
    const parts = renderInlineMarkdown('[обычная ссылка](https://example.com)')
    expect(partsText(parts)).not.toContain('footnote-ref')
  })

  it('renders footnote refs inside bold spans', () => {
    const parts = renderInlineMarkdown('**жирный[^2] текст**')
    const text = partsText(parts)
    expect(text).toContain('footnote-ref')
    expect(text).toContain('жирный')
    expect(text).toContain('текст')
  })
})

describe('no regressions', () => {
  it('keeps ordinary blocks intact around footnotes', () => {
    const src = ['# Заголовок', '', 'Текст[^1].', '', '## Примечания', '', '[^1]: Комментарий', ''].join('\n')
    const blocks = parseMarkdownBlocks(src)
    expect(blocks.map((b) => b.type)).toEqual(['h1', 'p', 'h2', 'footnote'])
  })

  it('keeps math and bold rendering', () => {
    const parts = renderInlineMarkdown('$x^2$ и **жирный**')
    const text = partsText(parts)
    expect(text).toContain('math-inline')
    expect(text).toContain('жирный')
  })
})

describe('escaped dollar sign', () => {
  it('renders \\$ as a literal dollar without opening a math span', () => {
    const parts = renderInlineMarkdown('От 5\\$ до 10\\$ цены.')
    const text = partsText(parts)
    expect(text).toContain('5$ до 10$')
    expect(text).not.toContain('math-inline')
  })

  it('escaped dollar survives next to a code span', () => {
    const text = partsText(renderInlineMarkdown('Цена 5\\$ и знак `$`.'))
    expect(text).toContain('5$')
    expect(text).toContain('<code>$</code>')
    expect(text).not.toContain('math-inline')
  })

  it('a single escaped dollar renders literally', () => {
    const text = partsText(renderInlineMarkdown('Стоимость 5\\$.'))
    expect(text).toContain('5$')
    expect(text).not.toContain('math-inline')
  })

  it('real math still renders next to escaped dollars', () => {
    const text = partsText(renderInlineMarkdown('$x^2$ и 5\\$'))
    expect(text).toContain('math-inline')
    expect(text).toContain('5$')
  })

  it('display math blocks are unaffected', () => {
    const blocks = parseMarkdownBlocks('$$\nx^2\n$$')
    expect(blocks[0].type).toBe('math')
  })

  it('an escaped dollar inside bold stays literal', () => {
    const text = partsText(renderInlineMarkdown('**50\\$ — цена**'))
    expect(text).toContain('50$')
    expect(text).not.toContain('math-inline')
  })
})

describe('mermaid markdown extension', () => {
  it('parses ```mermaid blocks via the markdown fence extension', () => {
    const src = [
      '# Граф',
      '',
      '```mermaid',
      'flowchart LR',
      '  A[Вход] --> B[Выход]',
      '```',
      '',
      'После диаграммы.',
    ].join('\n')

    const blocks = parseMarkdownBlocks(src)
    expect(blocks.map((b) => b.type)).toEqual(['h1', 'mermaid', 'p'])
    expect(blocks[1].startLine).toBe(3)
    expect(blocks[1].mermaid?.ok).toBe(true)
    expect(blocks[1].mermaid?.kind).toBe('flowchart')
  })

  it('parses sequenceDiagram and stateDiagram fences inside blockquotes too', () => {
    const src = [
      '> ```mermaid',
      '> sequenceDiagram',
      '>   A->>B: ping',
      '> ```',
      '',
      '```mmd',
      'stateDiagram-v2',
      '  [*] --> Ready',
      '```',
    ].join('\n')

    const blocks = parseMarkdownBlocks(src)
    expect(blocks.map((b) => b.type)).toEqual(['quote', 'mermaid'])
    expect(blocks[0].blocks?.[0].type).toBe('mermaid')
    expect(blocks[0].blocks?.[0].mermaid?.kind).toBe('sequence')
    expect(blocks[1].mermaid?.kind).toBe('state')
  })
})

describe('extractMarkdownBlocksSlice', () => {
  it('preserves inline and display KaTeX formulas verbatim across covered blocks', () => {
    const src = [
      '**Теорема 1.1.** Пусть $x_n \\to a$ и $y_n \\to b$.',
      '',
      '$$',
      '\\lim_{n \\to \\infty} (x_n + y_n) = a + b',
      '$$',
      '',
      'Доказательство следует из $|(x_n + y_n) - (a + b)| \\le |x_n - a| + |y_n - b|$.',
      '',
      'Следующий абзац.',
    ].join('\n')
    const blocks = parseMarkdownBlocks(src)
    expect(blocks.map((b) => b.startLine)).toEqual([1, 3, 7, 9])

    const slice = extractMarkdownBlocksSlice(src, blocks, [1, 3, 7])
    expect(slice).toContain('$x_n \\to a$')
    expect(slice).toContain('$$\n\\lim_{n \\to \\infty} (x_n + y_n) = a + b\n$$')
    expect(slice).toContain('$|(x_n + y_n) - (a + b)| \\le |x_n - a| + |y_n - b|$')
    expect(slice).not.toContain('Следующий абзац.')
  })

  it('normalizes CRLF files and handles unsorted/duplicate lines and blockquotes with math', () => {
    const src = [
      '# Заголовок',
      '',
      '> **Замечание.** Формула:',
      '> $$',
      '> \\sum_{k=1}^n k = \\frac{n(n+1)}{2}',
      '> $$',
      '',
      'Финальный абзац с $e^{i\\pi} + 1 = 0$.',
    ].join('\r\n')
    const blocks = parseMarkdownBlocks(src)
    const quoteSlice = extractMarkdownBlocksSlice(src, blocks, [3, 3])
    expect(quoteSlice).not.toContain('\r')
    expect(quoteSlice).toContain('> \\sum_{k=1}^n k = \\frac{n(n+1)}{2}')
    expect(quoteSlice).not.toContain('Финальный абзац')

    const tailSlice = extractMarkdownBlocksSlice(src, blocks, [8])
    expect(tailSlice).toBe('Финальный абзац с $e^{i\\pi} + 1 = 0$.')
  })

  it('extracts a single standalone display math block accurately', () => {
    const src = ['До.', '', '\\[', '\\int_0^1 x^2\\,dx = \\frac{1}{3}', '\\]', '', 'После.'].join('\n')
    const blocks = parseMarkdownBlocks(src)
    expect(extractMarkdownBlocksSlice(src, blocks, [3])).toBe('\\[\n\\int_0^1 x^2\\,dx = \\frac{1}{3}\n\\]')
    expect(extractMarkdownBlocksSlice(src, blocks, [])).toBe('')
  })
})

describe('GFM emphasis, escapes, entities, and code', () => {
  it('supports nested emphasis, underscores, and triple asterisks', () => {
    const text = partsText(renderInlineMarkdown('**жирный *с курсивом* внутри** и _подчёрк_ и __двойной__ и ***оба***'))
    expect(text).toContain('<strong>жирный ')
    expect(text).toContain('<em>с курсивом</em>')
    expect(text).toContain('<em>подчёрк</em>')
    expect(text).toContain('<strong>двойной</strong>')
    expect(text).toContain('<em><strong>оба</strong></em>')
  })

  it('keeps single tilde literal and renders double tilde strikethrough', () => {
    const text = partsText(renderInlineMarkdown('примерно ~10 и ~20, а ~~удалено~~.'))
    expect(text).toContain('~10 и ~20')
    expect(text).toContain('<del>удалено</del>')
  })

  it('unescapes CommonMark backslash escapes and HTML entities', () => {
    const text = partsText(renderInlineMarkdown('\\*не курсив\\* \\_не\\_ \\\\слеш &mdash; &copy;'))
    expect(text).toContain('*не курсив* _не_ \\слеш')
    expect(text).toContain('—')
    expect(text).toContain('©')
    expect(text).not.toContain('<em>')
  })

  it('supports multi-backtick inline code spans and tilde/long fenced blocks', () => {
    const inline = partsText(renderInlineMarkdown('``код с `внутри` и $x$``'))
    expect(inline).toContain('<code>код с `внутри` и $x$</code>')
    expect(inline).not.toContain('math-inline')

    const src = ['~~~ts', 'const a = 1;', '~~~', '', '````md', '```', 'nested', '```', '````'].join('\n')
    const blocks = parseMarkdownBlocks(src)
    expect(blocks.map((b) => b.type)).toEqual(['code', 'code'])
    expect(blocks[0].lang).toBe('ts')
    expect(blocks[0].text).toBe('const a = 1;')
    expect(blocks[1].text).toContain('```')
  })

  it('supports ATX closing hashes and setext headings', () => {
    const blocks = parseMarkdownBlocks('# Заголовок #\n\nПодзаголовок\n---')
    expect(blocks.map((b) => b.type)).toEqual(['h1', 'h2'])
    expect(blocks[0].text).toBe('Заголовок')
    expect(blocks[1].text).toBe('Подзаголовок')
  })
})

describe('GFM tables with math and code pipes', () => {
  it('keeps | inside inline math and inline code without splitting cells', () => {
    const src = [
      '| Формула | Код | Описание |',
      '| :--- | :---: | ---: |',
      '| $|x_n - a| < \\varepsilon$ | `a || b` | Модуль |',
      '| $\\|v\\|$ | `x\\|y` | Норма |',
    ].join('\n')
    const blocks = parseMarkdownBlocks(src)
    expect(blocks).toHaveLength(1)
    expect(blocks[0].type).toBe('table')
    expect(blocks[0].header?.map((c) => c.align)).toEqual(['left', 'center', 'right'])
    expect(blocks[0].rows?.[0]).toHaveLength(3)
    expect(blocks[0].rows?.[0][0].text).toBe('$|x_n - a| < \\varepsilon$')
    expect(blocks[0].rows?.[0][1].text).toBe('`a || b`')
    expect(blocks[0].rows?.[0][2].text).toBe('Модуль')
    expect(blocks[0].rows?.[1][0].text).toBe('$\\|v\\|$')
    expect(blocks[0].rows?.[1][2].text).toBe('Норма')

    const renderedMathCell = partsText(
      renderInlineMarkdown(blocks[0].rows![0][0].text, 0, { inlineNodes: blocks[0].rows![0][0].inline })
    )
    expect(renderedMathCell).toContain('math-inline')
    expect(renderedMathCell).not.toContain('\uE000')
  })

  it('supports pipe tables without outer pipes and pads short rows', () => {
    const src = ['A | B | C', '--- | --- | ---', '1 | 2'].join('\n')
    const blocks = parseMarkdownBlocks(src)
    expect(blocks[0].type).toBe('table')
    expect(blocks[0].header?.map((c) => c.text)).toEqual(['A', 'B', 'C'])
    expect(blocks[0].rows?.[0].map((c) => c.text)).toEqual(['1', '2', ''])
  })
})

describe('GFM lists and multi-block items', () => {
  it('supports +, 1), task lists with *, and preserves extra blocks inside list items', () => {
    const src = [
      '+ первый',
      '',
      '  второй абзац внутри',
      '',
      '  ```js',
      '  x = 1',
      '  ```',
      '',
      '1) один',
      '2) два',
      '',
      '* [x] готово',
      '* [ ] план',
    ].join('\n')
    const blocks = parseMarkdownBlocks(src)
    expect(blocks.map((b) => b.type)).toEqual(['ul', 'ol', 'checklist'])
    expect(blocks[0].items?.[0].text).toBe('первый')
    expect(blocks[0].items?.[0].extraBlocks?.map((b) => b.type)).toEqual(['p', 'code'])
    expect(blocks[2].items?.map((i) => i.checked)).toEqual([true, false])
  })
})

describe('reference links, autolinks, balanced URLs, and safe inline HTML', () => {
  it('resolves reference links across the document case-insensitively', async () => {
    const { getParsedLinkDefinitions } = await import('../src/components/common/markdown')
    const src = ['Смотри [Теорию][WikiRef] и [ещё раз][wikiref].', '', '[WIKIREF]: https://en.wikipedia.org/wiki/Limit_(mathematics) "Предел"'].join('\n')
    const blocks = parseMarkdownBlocks(src)
    expect(blocks).toHaveLength(1)
    const defs = getParsedLinkDefinitions(blocks)
    expect(defs?.get('wikiref')?.url).toBe('https://en.wikipedia.org/wiki/Limit_(mathematics)')
    const rendered = partsText(renderInlineMarkdown(blocks[0].text || '', 0, { definitions: defs, inlineNodes: blocks[0].inline }))
    expect(rendered).toContain('href="https://en.wikipedia.org/wiki/Limit_(mathematics)"')
    expect(rendered).toContain('Теорию')
  })

  it('supports angle and bare URL autolinks while keeping mailto blocked', () => {
    const text = partsText(renderInlineMarkdown('Сайт <https://example.com> и https://github.com/test и user@example.com'))
    expect(text).toContain('href="https://example.com"')
    expect(text).toContain('href="https://github.com/test"')
    expect(text).not.toContain('mailto:')
  })

  it('supports balanced parentheses in inline links', () => {
    const text = partsText(renderInlineMarkdown('[Предел](https://en.wikipedia.org/wiki/Limit_(mathematics))'))
    expect(text).toContain('href="https://en.wikipedia.org/wiki/Limit_(mathematics)"')
  })

  it('renders only <br>, <sup>, <sub>, <kbd> as HTML elements and escapes everything else', () => {
    const safe = partsText(renderInlineMarkdown('H<sub>2</sub>O и x<sup>2</sup><br><kbd>Ctrl</kbd>'))
    expect(safe).toContain('<sub>2</sub>')
    expect(safe).toContain('<sup>2</sup>')
    expect(safe).toContain('<br />')
    expect(safe).toContain('<kbd>Ctrl</kbd>')

    const templateStrings = (parts: unknown[]): string =>
      parts
        .map((p) => {
          if (p && typeof p === 'object' && Array.isArray((p as TemplateResult).strings)) {
            const tpl = p as TemplateResult
            return tpl.strings.join('') + templateStrings((tpl.values ?? []) as unknown[])
          }
          return ''
        })
        .join('')
    const unsafeParts = renderInlineMarkdown('<script>alert(1)</script> <img src=x onerror=y>')
    const rawHtml = templateStrings(unsafeParts)
    expect(rawHtml).not.toContain('<script>')
    expect(rawHtml).not.toContain('<img ')
  })

  it('keeps standalone \\(...\\) display math separate from inline \\(...\\) in paragraphs', () => {
    const src = ['\\(x^2 + 1 = 0\\)', '', '\\(x\\) положительно и \\(y\\) тоже.'].join('\n')
    const blocks = parseMarkdownBlocks(src)
    expect(blocks.map((b) => b.type)).toEqual(['math', 'p'])
    expect(blocks[0].text).toBe('x^2 + 1 = 0')
    const inline = partsText(renderInlineMarkdown(blocks[1].text || '', 0, { inlineNodes: blocks[1].inline }))
    expect(inline).toContain('math-inline')
    expect(inline).toContain('положительно')
  })
})

describe('media in markdown', () => {
  it('detects audio/video by data mime and by extension', () => {
    expect(mediaKindForSrc('data:audio/mpeg;base64,AAA')).toBe('audio')
    expect(mediaKindForSrc('data:video/mp4;base64,AAA')).toBe('video')
    expect(mediaKindForSrc('media/track.mp3')).toBe('audio')
    expect(mediaKindForSrc('https://x.example/clip.webm')).toBe('video')
    expect(mediaKindForSrc('clip.MOV?v=1')).toBe('video')
    expect(mediaKindForSrc('pic.png')).toBeNull()
    expect(mediaKindForSrc('no-extension')).toBeNull()
  })

  it('accepts data: media srcs but not other data types', () => {
    expect(isSafeImageSrc('data:audio/mpeg;base64,x')).toBe(true)
    expect(isSafeImageSrc('data:video/webm;base64,x')).toBe(true)
    expect(isSafeImageSrc('data:text/html,<script>alert(1)</script>')).toBe(false)
  })

  it('accepts the app library raw image endpoint', () => {
    expect(isSafeImageSrc('/api/lib/raw?id=x&path=images%2Fpic.png')).toBe(true)
    expect(isSafeImageSrc('/api/elsewhere?id=x')).toBe(false)
  })

  it('renders audio and video players for image-style media refs', () => {
    // books resolve relative media to data: URLs before rendering; external
    // http(s) refs reach the renderer as-is
    const audio = partsText(renderInlineMarkdown('Слушай ![трек](https://x.example/track.mp3)'))
    expect(audio).toContain('<audio')
    expect(audio).toContain('https://x.example/track.mp3')
    const video = partsText(renderInlineMarkdown('![клип](https://x.example/clip.mp4)'))
    expect(video).toContain('<video')
    expect(video).toContain('clip.mp4')
    // plain images stay images
    const img = partsText(renderInlineMarkdown('![pic](https://x.example/pic.png)'))
    expect(img).toContain('<img')
    expect(img).not.toContain('<audio')
  })
})

describe('latex code fences', () => {
  it('parses a ```latex fence as a math block, exactly like $$ blocks', () => {
    const blocks = parseMarkdownBlocks('```latex\n\\int_0^1 x\\,dx = \\tfrac{1}{2}\n```')
    expect(blocks.map((b) => b.type)).toEqual(['math'])
    expect(blocks[0].text).toContain('\\int_0^1')
  })

  it('keeps other languages as code blocks', () => {
    const blocks = parseMarkdownBlocks('```python\nprint(1)\n```')
    expect(blocks.map((b) => b.type)).toEqual(['code'])
    expect(blocks[0].lang).toBe('python')
  })
})