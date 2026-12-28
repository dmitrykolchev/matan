// Built-in FB2 viewer converter (src/domain/fb2.ts): FictionBook 2.0 → readable
// Markdown preview — metadata header, section headings, epigraph/poem/cite
// blockquotes, tables, bounded data-URL images, inline formatting.
import { describe, expect, it } from 'vitest';
import { convertFb2ToMarkdown } from '../src/domain/fb2';
import { findMatchingBuiltIn } from '../src/domain/converters';

const FB2 = `<?xml version="1.0" encoding="utf-8"?>
<FictionBook xmlns="http://www.gribuser.ru/xml/fictionbook/2.0" xmlns:l="http://www.w3.org/1999/xlink">
  <description>
    <title-info>
      <book-title>Танцы &amp; волки</book-title>
      <author><first-name>Георгий</first-name><last-name>Ланской</last-name></author>
      <genre>фэнтези</genre>
    </title-info>
    <annotation><p>Краткая аннотация книги.</p></annotation>
  </description>
  <body>
    <section>
      <title><p>Часть первая</p></title>
      <epigraph><p>Откупорься, земля!</p><p class="text-author">Из песни</p></epigraph>
      <section>
        <title><p>Юлия</p></title>
        <p>Обычный <strong>вечер</strong> и <em>лёгкий</em> ветер, <style name="value">смута</style>.</p>
        <p>Ссылка <a l:href="https://example.com">тут</a>.</p>
        <image l:href="#img1"/>
        <poem><stanza><v>Первая строка</v><v>Вторая строка</v></stanza></poem>
        <table>
          <tr><th>Имя</th><th>Роль</th></tr>
          <tr><td>Юлия</td><td>ведьма</td></tr>
        </table>
        <section>
          <title><p>Подглава</p></title>
          <p>Глубже.</p>
        </section>
      </section>
    </section>
    <section>
      <title><p>Часть вторая</p></title>
      <p>Финал.</p>
    </section>
  </body>
  <binary content-type="image/png" id="img1">iVBORw0KGgo=</binary>
</FictionBook>`;

function run(text: string) {
  return convertFb2ToMarkdown({ fileName: 'book.fb2', extension: '.fb2', size: text.length, text });
}

describe('FB2 viewer converter', () => {
  it('renders metadata, headings, quotes, table, image and inline formatting', () => {
    const out = run(FB2);
    expect(out.converterId).toBe('fb2');
    expect(out.title).toBe('book.fb2');
    expect(out.summary).toContain('FB2');
    const md = out.markdown;
    expect(md).toContain('# Танцы & волки');
    expect(md).toContain('**Георгий Ланской**');
    expect(md).toContain('*Жанр: фэнтези*');
    expect(md).toContain('> Краткая аннотация книги.');
    expect(md).toContain('## Часть первая');
    expect(md).toContain('### Юлия');
    expect(md).toContain('#### Подглава');
    expect(md).toContain('## Часть вторая');
    expect(md).toContain('> Откупорься, земля!');
    expect(md).toContain('> *— Из песни*');
    expect(md).toContain('> Первая строка');
    expect(md).toContain('> Вторая строка');
    expect(md).toContain('| Имя | Роль |');
    expect(md).toContain('| Юлия | ведьма |');
    expect(md).toContain('![Танцы & волки](data:image/png;base64,iVBORw0KGgo=)');
    expect(md).toContain('**вечер**');
    expect(md).toContain('*лёгкий*');
    expect(md).toContain('[тут](https://example.com)');
    expect(out.warnings).toEqual([]);
  });

  it('records the source line every converted block derives from', () => {
    // fixture lines: 5 book-title, 6 author, 9 annotation, 12/15/25 sections,
    // 14 epigraph p, 20 poem v, 23 table tr
    const out = run(FB2);
    const map = out.lineMap!;
    const lines = out.markdown.split('\n');
    expect(map[lines.indexOf('# Танцы & волки')]).toBe(5);
    expect(map[lines.indexOf('**Георгий Ланской**')]).toBe(6);
    expect(map[lines.indexOf('> Краткая аннотация книги.')]).toBe(9);
    expect(map[lines.indexOf('## Часть первая')]).toBe(12);
    expect(map[lines.indexOf('> Откупорься, земля!')]).toBe(14);
    expect(map[lines.indexOf('### Юлия')]).toBe(15);
    expect(map[lines.indexOf('Обычный **вечер** и *лёгкий* ветер, смута.')]).toBe(17);
    expect(map[lines.indexOf('> Первая строка')]).toBe(20);
    expect(map[lines.indexOf('| Юлия | ведьма |')]).toBe(23);
    expect(map[lines.indexOf('#### Подглава')]).toBe(25);
    expect(map[lines.indexOf('## Часть вторая')]).toBe(31);
  });

  it('matches .fb2 through the built-in registry and respects disabling', () => {
    const config = { disabledBuiltins: [] as string[], plugins: [] };
    const found = findMatchingBuiltIn('book.fb2', config as never, false);
    expect(found?.id).toBe('fb2');
    const disabled = findMatchingBuiltIn('book.fb2', {
      disabledBuiltins: ['fb2'],
      plugins: [],
    } as never, false);
    expect(disabled).toBeNull();
  });

  it('unwraps line-broken base64 so embedded images stay a single data URL', () => {
    // FB2 generators wrap long binary payloads over several lines: the spaces
    // and newlines are formatting only and must not leak into the data URL
    const wrapped = 'iVBORw0KGgo=\nAAAA BBBB\n\tCCCC';
    const out = run(FB2.replace('iVBORw0KGgo=', wrapped));
    const line = out.markdown.split('\n').find((l) => l.includes('data:')) ?? '';
    expect(line).toContain('data:image/png;base64,iVBORw0KGgo=AAAABBBBCCCC');
    expect(/base64,[^)]*\s/.test(line)).toBe(false);
  });

  it('skips oversized images with a warning instead of embedding them', () => {
    const big = 'A'.repeat(400_001);
    const text = FB2.replace('iVBORw0KGgo=', big);
    const out = run(text);
    expect(out.markdown).not.toContain('base64,AAAA');
    expect(out.warnings.join(' ')).toContain('пропущено: 1');
  });

  it('does not crash on non-FB2 content', () => {
    const out = run('просто текст без xml');
    expect(out.converterId).toBe('fb2');
    expect(out.warnings.join(' ')).toContain('FictionBook');
    expect(out.markdown).toContain('# book.fb2');
  });
});