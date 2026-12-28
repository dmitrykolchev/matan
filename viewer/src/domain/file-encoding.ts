// Reading encodings for text documents: the file bytes are decoded with the
// selected encoding (TextDecoder supports the WHATWG labels below), and the
// choice is remembered per document path so the next open reads it the same way.

export interface EncodingOption {
  /** display name shown on the status bar button and in the picker */
  label: string;
  /** WHATWG encoding label accepted by TextDecoder */
  name: string;
}

export const TEXT_ENCODINGS: EncodingOption[] = [
  { label: 'UTF-8', name: 'utf-8' },
  { label: 'Windows-1251', name: 'windows-1251' },
  { label: 'Windows-1252', name: 'windows-1252' },
  { label: 'ISO-8859-2', name: 'iso-8859-2' },
  { label: 'KOI8-R', name: 'koi8-r' },
  { label: 'IBM-866', name: 'ibm866' },
  { label: 'UTF-16 LE', name: 'utf-16le' },
  { label: 'UTF-16 BE', name: 'utf-16be' },
];

export const DEFAULT_ENCODING_NAME = 'utf-8';

const supported = new Set(TEXT_ENCODINGS.map((e) => e.name));

export function isEncodingSupported(name: string): boolean {
  return supported.has(name);
}

export function encodingLabelFor(name: string): string {
  return TEXT_ENCODINGS.find((e) => e.name === name)?.label ?? name;
}

/** Decode raw file bytes with the given encoding label. */
export function decodeWithEncoding(bytes: Uint8Array, name: string): string {
  return new TextDecoder(isEncodingSupported(name) ? name : DEFAULT_ENCODING_NAME).decode(bytes);
}

const STORAGE_KEY = 'matanviewer_file_encodings_v1';

type EncodingMap = Record<string, string>;

function loadMap(): EncodingMap {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    const out: EncodingMap = {};
    for (const [key, value] of Object.entries(parsed as Record<string, unknown>)) {
      if (typeof value === 'string' && isEncodingSupported(value)) out[key] = value;
    }
    return out;
  } catch {
    return {};
  }
}

function saveMap(map: EncodingMap): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  } catch {
    // ignore storage quota errors
  }
}

/** The reading encoding saved for a document path, or the default (UTF-8). */
export function getFileEncoding(path: string): string {
  if (!path) return DEFAULT_ENCODING_NAME;
  return loadMap()[path] ?? DEFAULT_ENCODING_NAME;
}

/** Remember the reading encoding for a document path (utf-8 resets to default). */
export function setFileEncoding(path: string, name: string): void {
  if (!path || !isEncodingSupported(name)) return;
  const map = loadMap();
  if (name === DEFAULT_ENCODING_NAME) {
    delete map[path];
  } else {
    map[path] = name;
  }
  saveMap(map);
}
