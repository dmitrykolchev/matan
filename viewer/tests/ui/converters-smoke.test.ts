// @vitest-environment happy-dom
import { describe, expect, it } from 'vitest';
import { runBuiltInConverter } from '../../src/domain/converters';

describe('YAML and CSV converter smoke', () => {
  it('converts CSV text into markdown table preview', () => {
    const out = runBuiltInConverter('csv-tsv', {
      fileName: 'data.csv',
      extension: '.csv',
      size: 64,
      text: 'name,value\nalpha,1\nbeta,2\n',
    });
    expect(out.markdown).toContain('| name | value |');
    expect(out.markdown).toContain('| alpha | 1 |');
    expect(out.markdown).toContain('| beta | 2 |');
  });

  it('converts YAML text into structured markdown preview', () => {
    const out = runBuiltInConverter('json-yaml', {
      fileName: 'book.yaml',
      extension: '.yaml',
      size: 64,
      text: 'title: Matan\nlanguage: ru\n',
    });
    expect(out.markdown).toContain('title');
    expect(out.markdown).toContain('Matan');
    expect(out.markdown).toContain('language');
  });
});
