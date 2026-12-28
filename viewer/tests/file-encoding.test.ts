// @vitest-environment happy-dom
import { beforeEach, describe, expect, it } from 'vitest';
import {
  decodeWithEncoding,
  DEFAULT_ENCODING_NAME,
  encodingLabelFor,
  getFileEncoding,
  isEncodingSupported,
  setFileEncoding,
  TEXT_ENCODINGS,
} from '../src/domain/file-encoding';

describe('file-encoding', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('decodes bytes with the selected label and falls back to utf-8', () => {
    // «Привет» in windows-1251
    const cp1251 = new Uint8Array([0xcf, 0xf0, 0xe8, 0xe2, 0xe5, 0xf2]);
    expect(decodeWithEncoding(cp1251, 'windows-1251')).toBe('Привет');
    // utf-8 bytes decode with the default label
    const utf8 = new TextEncoder().encode('Привет');
    expect(decodeWithEncoding(utf8, DEFAULT_ENCODING_NAME)).toBe('Привет');
    // an unknown label falls back to utf-8 instead of throwing
    expect(decodeWithEncoding(utf8, 'not-an-encoding')).toBe('Привет');
  });

  it('remembers the reading encoding per path and resets on utf-8', () => {
    expect(getFileEncoding('a.txt')).toBe(DEFAULT_ENCODING_NAME);
    setFileEncoding('a.txt', 'windows-1251');
    expect(getFileEncoding('a.txt')).toBe('windows-1251');
    setFileEncoding('b.txt', 'koi8-r');
    expect(getFileEncoding('a.txt')).toBe('windows-1251');
    expect(getFileEncoding('b.txt')).toBe('koi8-r');
    setFileEncoding('a.txt', DEFAULT_ENCODING_NAME);
    expect(getFileEncoding('a.txt')).toBe(DEFAULT_ENCODING_NAME);
  });

  it('ignores unsupported names and empty paths', () => {
    setFileEncoding('a.txt', 'x-mystery');
    expect(getFileEncoding('a.txt')).toBe(DEFAULT_ENCODING_NAME);
    setFileEncoding('', 'windows-1251');
    expect(isEncodingSupported('windows-1251')).toBe(true);
    expect(isEncodingSupported('utf-16le')).toBe(true);
    expect(isEncodingSupported('utf-9')).toBe(false);
  });

  it('exposes display labels for every option', () => {
    for (const option of TEXT_ENCODINGS) {
      expect(encodingLabelFor(option.name)).toBe(option.label);
    }
    expect(encodingLabelFor('utf-8')).toBe('UTF-8');
    expect(encodingLabelFor('windows-1251')).toBe('Windows-1251');
  });
});
