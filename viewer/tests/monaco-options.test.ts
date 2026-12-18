import { describe, expect, it } from 'vitest';
import {
  MONACO_OPTION_DESCRIPTORS,
  editorOptionsTemplate,
  expandDottedOptions,
  parseEditorOptionsText,
  sanitizeEditorOptions,
  stripJsonComments,
} from '../src/domain/monaco-options';

describe('monaco-options domain module', () => {
  it('strips // and /* */ comments outside strings', () => {
    const text = '{ "a": 1 } // хвост\n{ "b": "http://x // not a comment" }';
    expect(stripJsonComments(text)).toBe('{ "a": 1 } \n{ "b": "http://x // not a comment" }');
    expect(stripJsonComments('/* блок */ "x"')).toBe(' "x"');
  });

  it('keeps whitelisted keys and rejects unknown, forbidden and mistyped ones', () => {
    const result = sanitizeEditorOptions({
      'unicodeHighlight.ambiguousCharacters': false,
      'unicodeHighlight.nonBasicASCII': false,
      tabSize: 2,
      renderWhitespace: 'boundary',
      cursorStyle: 'block',
      fontFamily: "'Fira Code', monospace",
      theme: 'vs-dark',
      unknownOption: 1,
      renderWhitespace2: 'none',
    });
    expect(result.options).toEqual({
      'unicodeHighlight.ambiguousCharacters': false,
      'unicodeHighlight.nonBasicASCII': false,
      tabSize: 2,
      renderWhitespace: 'boundary',
      cursorStyle: 'block',
      fontFamily: "'Fira Code', monospace",
    });
    expect(result.errors).toHaveLength(3);
    expect(result.errors.some((e) => e.includes('theme'))).toBe(true);
    expect(result.errors.some((e) => e.includes('unknownOption'))).toBe(true);
  });

  it('validates enum, integer bounds and boolean values', () => {
    const bad = sanitizeEditorOptions({ renderWhitespace: 'nope', tabSize: 99, insertSpaces: 'yes' });
    expect(bad.options).toEqual({});
    expect(bad.errors).toHaveLength(3);
    const good = sanitizeEditorOptions({ tabSize: 16, fontSize: 13, insertSpaces: true });
    expect(good.errors).toEqual([]);
    expect(good.options).toEqual({ tabSize: 16, fontSize: 13, insertSpaces: true });
  });

  it('rejects non-object input', () => {
    expect(sanitizeEditorOptions(null).errors).toHaveLength(1);
    expect(sanitizeEditorOptions('text').errors).toHaveLength(1);
  });

  it('parses the commented template and user JSONC alike', () => {
    for (const lang of ['ru', 'en'] as const) {
      const template = editorOptionsTemplate(lang);
      const result = parseEditorOptionsText(template, lang);
      expect(result.errors).toEqual([]);
      expect(result.options['unicodeHighlight.ambiguousCharacters']).toBe(false);
      expect(Object.keys(result.options)).toHaveLength(MONACO_OPTION_DESCRIPTORS.length);
    }
    const custom = parseEditorOptionsText(
      '{ // комментарий\n  "tabSize": 2,\n  /* блочный */ "insertSpaces": false\n}',
      'ru'
    );
    expect(custom.errors).toEqual([]);
    expect(custom.options).toEqual({ tabSize: 2, insertSpaces: false });
  });

  it('reports a parse failure instead of throwing', () => {
    const result = parseEditorOptionsText('{ broken', 'en');
    expect(result.options).toEqual({});
    expect(result.errors).toEqual(['Failed to parse JSON']);
  });

  it('expands dotted keys into Monaco nested options', () => {
    expect(
      expandDottedOptions({ 'unicodeHighlight.ambiguousCharacters': false, tabSize: 2 })
    ).toEqual({ unicodeHighlight: { ambiguousCharacters: false }, tabSize: 2 });
  });
});