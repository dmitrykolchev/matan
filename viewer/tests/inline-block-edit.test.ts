import { describe, expect, it } from 'vitest';
import {
  editableBlockKindForType,
  extractSourceLineRange,
  replaceSourceLineRange,
} from '../src/domain/inline-block-edit';
import { parseMarkdownBlocks } from '../src/components/common/markdown';

describe('inline-block-edit domain helpers', () => {
  it('maps supported markdown block types to editable kinds', () => {
    expect(editableBlockKindForType('p')).toBe('paragraph');
    expect(editableBlockKindForType('h1')).toBe('heading');
    expect(editableBlockKindForType('h6')).toBe('heading');
    expect(editableBlockKindForType('quote')).toBe('quote');
    expect(editableBlockKindForType('ul')).toBe('list');
    expect(editableBlockKindForType('ol')).toBe('list');
    expect(editableBlockKindForType('checklist')).toBe('list');
    expect(editableBlockKindForType('code')).toBeNull();
    expect(editableBlockKindForType('hr')).toBeNull();
    expect(editableBlockKindForType('math')).toBeNull();
  });

  it('extracts 1-based inclusive line ranges normalized to LF', () => {
    const src = 'Line 1\r\nLine 2\r\nLine 3\r\nLine 4';
    expect(extractSourceLineRange(src, 2, 3)).toBe('Line 2\nLine 3');
    expect(extractSourceLineRange(src, 1, 1)).toBe('Line 1');
    expect(extractSourceLineRange(src, 0, 2)).toBe('');
    expect(extractSourceLineRange(src, 3, 2)).toBe('');
    expect(extractSourceLineRange(src, 9, 10)).toBe('');
  });

  it('replaces a line range while preserving CRLF line endings', () => {
    const src = '# Title\r\n\r\nFirst line\r\nSecond line\r\n\r\nAfter';
    const target = {
      kind: 'paragraph' as const,
      startLine: 3,
      endLine: 4,
      source: 'First line\nSecond line',
    };
    const res = replaceSourceLineRange(src, target, 'Updated\nBlock\nLines');
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.next).toBe('# Title\r\n\r\nUpdated\r\nBlock\r\nLines\r\n\r\nAfter');
    }
  });

  it('deletes a block cleanly when replacement is empty and collapses adjacent blank line', () => {
    const src = '# Title\n\nTo remove\n\nAfter';
    const res = replaceSourceLineRange(
      src,
      { kind: 'paragraph', startLine: 3, endLine: 3, source: 'To remove' },
      '   \n',
    );
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.next).toBe('# Title\n\nAfter');
    }
  });

  it('returns conflict when current source no longer matches expected snapshot', () => {
    const src = '# Title\n\nModified externally\n\nAfter';
    const res = replaceSourceLineRange(
      src,
      { kind: 'paragraph', startLine: 3, endLine: 3, source: 'Original text' },
      'My edit',
    );
    expect(res).toEqual({ ok: false, reason: 'conflict' });
  });

  it('returns invalid-range for invalid line bounds', () => {
    const res = replaceSourceLineRange(
      'One',
      { kind: 'paragraph', startLine: 0, endLine: 1, source: 'One' },
      'Two',
    );
    expect(res).toEqual({ ok: false, reason: 'invalid-range' });
  });

  it('populates accurate endLine values via parseMarkdownBlocks', () => {
    const md = [
      '# Heading',
      '',
      'Line one',
      'Line two',
      '',
      '- item A',
      '- item B',
      '  - nested',
      '',
      '> quote line 1',
      '> quote line 2',
    ].join('\n');

    const blocks = parseMarkdownBlocks(md);
    expect(blocks).toHaveLength(4);
    expect(blocks[0]).toMatchObject({ type: 'h1', startLine: 1, endLine: 1 });
    expect(blocks[1]).toMatchObject({ type: 'p', startLine: 3, endLine: 4 });
    expect(blocks[2]).toMatchObject({ type: 'ul', startLine: 6, endLine: 8 });
    expect(blocks[3]).toMatchObject({ type: 'quote', startLine: 10, endLine: 11 });
  });
});
