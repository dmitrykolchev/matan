import { describe, expect, it } from 'vitest';
import { classifyFileKind, fileExtension, isMarkdownFile } from '../src/domain/file-types';

describe('fileExtension', () => {
  it('keeps # and ? as filename characters in local paths', () => {
    // # is legal in Windows/Linux filenames: "Аудит #1.md" is markdown
    expect(fileExtension('Аудит #1.md')).toBe('.md');
    expect(fileExtension('books/x/notes#2.md')).toBe('.md');
    expect(isMarkdownFile('Аудит #1.md')).toBe(true);
    expect(classifyFileKind('Аудит #1.md')).toBe('markdown');
  });

  it('still strips query and fragment from scheme URLs', () => {
    expect(fileExtension('https://x.com/a.png?v=1')).toBe('.png');
    expect(fileExtension('https://x.com/a.md#sec')).toBe('.md');
  });

  it('keeps normal paths unchanged', () => {
    expect(fileExtension('folder/file.MD')).toBe('.md');
    expect(fileExtension('no-extension')).toBe('');
    expect(fileExtension('.gitignore')).toBe('');
  });
});
