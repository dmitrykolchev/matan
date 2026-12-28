// Built-in file-to-Markdown converters (CSV/TSV, PE EXE/DLL dump, Hex dump,
// structured JSON & YAML preview) plus registry & persistence for local JS plugins.

import { fileExtension, formatFileSize } from './file-types';
import { leadingTrimLines, MdLines } from './md-lines';
import { convertFb2ToMarkdown } from './fb2';
import {
  convertArchiveToMarkdown,
  convertLatexToMarkdown,
  convertPdfMetaToMarkdown,
  convertSqliteToMarkdown,
  convertTomlIniToMarkdown,
  convertXmlToMarkdown,
} from './converters-extra';

export type BuiltInConverterId =
  | 'csv-tsv'
  | 'pe-dump'
  | 'hex-dump'
  | 'json-yaml'
  | 'ipynb'
  | 'zip-list'
  | 'media-preview'
  | 'xml'
  | 'toml-ini'
  | 'latex-text'
  | 'archive-list'
  | 'sqlite-dump'
  | 'pdf-preview'
  | 'fb2'
  | 'pandoc-doc';

export interface ConverterInput {
  fileName: string;
  extension: string;
  size: number;
  offset?: number;
  text?: string;
  bytes?: Uint8Array;
}

export interface ConverterOutput {
  converterId: string;
  title: string;
  summary: string;
  markdown: string;
  warnings: string[];
  truncated?: boolean;
  pageOffset?: number;
  pageLength?: number;
  totalSize?: number;
  /** source line (1-based) per markdown output line (index 0 = line 1);
   *  0 = unmapped (headings, meta, blank lines). Text converters record where
   *  each converted block came from so split-mode scroll sync can translate
   *  between editor lines and preview blocks. Omitted when unmappable. */
  lineMap?: number[];
}

export interface BuiltInConverterMeta {
  id: BuiltInConverterId;
  extensions: string[];
  mode: 'text' | 'binary';
  isFallback?: boolean;
}

export const BUILTIN_CONVERTERS: BuiltInConverterMeta[] = [
  { id: 'csv-tsv', extensions: ['.csv', '.tsv'], mode: 'text' },
  { id: 'ipynb', extensions: ['.ipynb'], mode: 'text' },
  { id: 'xml', extensions: ['.xml'], mode: 'text' },
  { id: 'toml-ini', extensions: ['.toml', '.ini', '.cfg', '.conf'], mode: 'text' },
  { id: 'latex-text', extensions: ['.tex'], mode: 'text' },
  { id: 'pe-dump', extensions: ['.exe', '.dll', '.sys', '.ocx', '.cpl', '.scr'], mode: 'binary' },
  { id: 'zip-list', extensions: ['.zip'], mode: 'binary' },
  { id: 'archive-list', extensions: ['.tar', '.gz', '.tgz', '.7z'], mode: 'binary' },
  { id: 'sqlite-dump', extensions: ['.db', '.sqlite', '.sqlite3'], mode: 'binary' },
  { id: 'pdf-preview', extensions: ['.pdf'], mode: 'binary' },
  { id: 'media-preview', extensions: ['.mp3', '.wav', '.ogg', '.oga', '.m4a', '.aac', '.flac', '.opus', '.mp4', '.m4v', '.webm', '.mov', '.ogv'], mode: 'binary' },
  { id: 'json-yaml', extensions: ['.json', '.jsonc', '.yaml', '.yml'], mode: 'text' },
  { id: 'fb2', extensions: ['.fb2'], mode: 'text' },
  // office documents: rendered by the managed Pandoc binary (async, outside
  // runBuiltInConverter — the controller calls the pandoc preview API itself)
  { id: 'pandoc-doc', extensions: ['.docx', '.odt'], mode: 'binary' },
  { id: 'hex-dump', extensions: ['*'], mode: 'binary', isFallback: true },
];

export interface CustomConverterPlugin {
  id: string;
  name: string;
  description: string;
  extensions: string[];
  mode: 'text' | 'binary';
  enabled: boolean;
  priority: number;
  code: string;
  addedAt: number;
}

export interface ConverterConfigState {
  disabledBuiltins: BuiltInConverterId[];
  plugins: CustomConverterPlugin[];
}

export const HEX_PAGE_SIZE = 4096;
export const PE_HEADER_READ_SIZE = 256 * 1024;
const CSV_MAX_ROWS = 500;
const CSV_MAX_COLS = 64;
const CONVERTER_STORAGE_KEY = 'matanviewer_converters_v1';

export function loadConverterConfig(): ConverterConfigState {
  try {
    const raw = window.localStorage.getItem(CONVERTER_STORAGE_KEY);
    if (!raw) return { disabledBuiltins: [], plugins: [] };
    const parsed = JSON.parse(raw) as Partial<ConverterConfigState>;
    return {
      disabledBuiltins: Array.isArray(parsed.disabledBuiltins)
        ? parsed.disabledBuiltins.filter((id): id is BuiltInConverterId => typeof id === 'string')
        : [],
      plugins: Array.isArray(parsed.plugins)
        ? parsed.plugins.filter(
            (p): p is CustomConverterPlugin =>
              Boolean(p && typeof p.id === 'string' && typeof p.name === 'string' && typeof p.code === 'string'),
          )
        : [],
    };
  } catch {
    return { disabledBuiltins: [], plugins: [] };
  }
}

export function saveConverterConfig(state: ConverterConfigState): void {
  try {
    window.localStorage.setItem(CONVERTER_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota errors
  }
}

export function normalizeExtensions(raw: string | string[]): string[] {
  const list = Array.isArray(raw) ? raw : String(raw || '').split(/[\s,;]+/);
  const out = new Set<string>();
  for (const item of list) {
    const clean = item.trim().toLowerCase();
    if (!clean) continue;
    if (clean === '*') {
      out.add('*');
      continue;
    }
    const withDot = clean.startsWith('.') ? clean : `.${clean}`;
    if (/^\.[a-z0-9._-]+$/.test(withDot)) out.add(withDot);
  }
  return Array.from(out);
}

export function getActiveCustomPluginExtensions(config: ConverterConfigState): Set<string> {
  const exts = new Set<string>();
  for (const p of config.plugins) {
    if (!p.enabled) continue;
    for (const ext of p.extensions) {
      if (ext !== '*') exts.add(ext.toLowerCase());
    }
  }
  return exts;
}

export function findMatchingCustomPlugin(
  filePath: string,
  config: ConverterConfigState,
): CustomConverterPlugin | null {
  const ext = fileExtension(filePath);
  const candidates = config.plugins
    .filter((p) => p.enabled && p.extensions.some((e) => e === '*' || e.toLowerCase() === ext))
    .sort((a, b) => (b.priority || 0) - (a.priority || 0));
  return candidates[0] ?? null;
}

export function findMatchingBuiltIn(
  filePath: string,
  config: ConverterConfigState,
  isBinary = false,
): BuiltInConverterMeta | null {
  const ext = fileExtension(filePath);
  const disabled = new Set(config.disabledBuiltins);
  for (const conv of BUILTIN_CONVERTERS) {
    if (conv.isFallback) continue;
    if (disabled.has(conv.id)) continue;
    if (conv.extensions.includes(ext)) return conv;
  }
  if (isBinary && !disabled.has('hex-dump')) {
    return BUILTIN_CONVERTERS.find((c) => c.id === 'hex-dump') ?? null;
  }
  return null;
}

function escapeMdCell(value: string): string {
  return String(value ?? '')
    .replace(/\r?\n/g, ' ↵ ')
    .replace(/\|/g, '\\|')
    .trim();
}

function escapeFence(text: string): string {
  const backticks = text.match(/`{3,}/g);
  const maxLen = backticks ? Math.max(...backticks.map((m) => m.length)) : 2;
  return '`'.repeat(Math.max(3, maxLen + 1));
}

// Dates, times, space-grouped numbers, money amounts and file sizes must not
// break across lines in narrow table cells: the spaces inside such tokens
// become non-breaking (U+00A0); date hyphens become non-breaking hyphens
// (U+2011) so ISO dates never split at a hyphen.
const NBSP_DATE_RE = /\d{1,4}[-./]\d{1,2}[-./]\d{1,4}(?:[,\s]+\d{1,2}:\d{2}(?::\d{2})?)?/g;
const NBSP_ATOM_RES: RegExp[] = [
  // 19:30:45 UTC
  /\d{1,2}:\d{2}(?::\d{2})? UTC/g,
  // 1 234 567 (space-grouped digits with an optional decimal tail)
  /\d{1,3}(?:[ \u00A0]\d{3})+(?:[.,]\d+)?/g,
  // 1 500 ₽ / 1200 руб. / 99,99 €
  /\d+(?:[.,]\d+)?[ \u00A0]?(?:₽|\$|€|руб(?:ль|ля)?|грн|USD|EUR)(?![a-zA-Zа-яА-Я])/gi,
  // 342 B / 1.5 KB / 1.25 MB
  /\d+(?:[.,]\d+)?[ \u00A0]?(?:KB|MB|GB|TB|B)\b/g,
];

function nbspAtoms(text: string): string {
  let out = text.replace(NBSP_DATE_RE, (m) => m.replaceAll(' ', '\u00A0').replaceAll('-', '\u2011'));
  for (const re of NBSP_ATOM_RES) out = out.replace(re, (m) => m.replaceAll(' ', '\u00A0'));
  return out;
}

// formatFileSize with a non-breaking space between the number and the unit
function nbspSize(bytes: number): string {
  return nbspAtoms(formatFileSize(bytes));
}

// ---------- 1. CSV / TSV -> Markdown table ----------
function detectCsvDelimiter(text: string, ext: string): string {
  if (ext === '.tsv') return '\t';
  const sample = text.split(/\r?\n/).slice(0, 10).filter((l) => l.trim().length > 0);
  if (sample.length === 0) return ',';
  const candidates = [',', ';', '\t', '|'];
  let best = ',';
  let bestScore = -1;
  for (const delim of candidates) {
    const counts = sample.map((line) => {
      let c = 0;
      let inQuotes = false;
      for (let i = 0; i < line.length; i++) {
        const ch = line[i];
        if (ch === '"') inQuotes = !inQuotes;
        else if (ch === delim && !inQuotes) c++;
      }
      return c;
    });
    const nonZero = counts.filter((c) => c > 0);
    if (nonZero.length === 0) continue;
    const avg = nonZero.reduce((a, b) => a + b, 0) / sample.length;
    const variance = counts.reduce((acc, c) => acc + Math.abs(c - avg), 0) / sample.length;
    const score = avg * 10 - variance;
    if (score > bestScore) {
      bestScore = score;
      best = delim;
    }
  }
  return best;
}

function parseCsvRows(
  text: string,
  delimiter: string,
  maxRows: number,
): { rows: string[][]; rowLines: number[]; truncated: boolean } {
  const rows: string[][] = [];
  // source line (1-based) where each parsed row starts: quoted fields may span
  // lines, so the row's first content char fixes its position
  const rowLines: number[] = [];
  let row: string[] = [];
  let field = '';
  let inQuotes = false;
  let truncated = false;
  let line = 1;
  let rowStart = 1;
  let rowFresh = true;
  const src = text.replace(/^\uFEFF/, '');

  for (let i = 0; i < src.length; i++) {
    const ch = src[i];
    if (inQuotes) {
      if (ch === '"') {
        if (src[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
        if (ch === '\n') line++;
      }
      continue;
    }
    if (ch === '"') {
      if (rowFresh) {
        rowStart = line;
        rowFresh = false;
      }
      inQuotes = true;
    } else if (ch === delimiter) {
      if (rowFresh) {
        rowStart = line;
        rowFresh = false;
      }
      row.push(field);
      field = '';
    } else if (ch === '\r' || ch === '\n') {
      if (ch === '\r' && src[i + 1] === '\n') i++;
      row.push(field);
      field = '';
      if (row.some((c) => c.length > 0)) {
        rows.push(row);
        rowLines.push(rowStart);
        if (rows.length >= maxRows + 1) {
          truncated = true;
          break;
        }
      }
      row = [];
      rowFresh = true;
      line++;
    } else {
      if (rowFresh) {
        rowStart = line;
        rowFresh = false;
      }
      field += ch;
    }
  }
  if (!truncated && (field.length > 0 || row.length > 0)) {
    row.push(field);
    if (row.some((c) => c.length > 0)) {
      rows.push(row);
      rowLines.push(rowStart);
    }
  }
  return { rows, rowLines, truncated };
}

export interface ParsedCsvTable {
  delimiter: string;
  headers: string[];
  rows: string[][];
  truncated: boolean;
}

export function parseCsvTable(text: string, ext: string, maxRows = 2000): ParsedCsvTable {
  const delimiter = detectCsvDelimiter(text, ext);
  const { rows: allRows, truncated } = parseCsvRows(text, delimiter, maxRows);
  if (allRows.length === 0) {
    return { delimiter, headers: [], rows: [], truncated: false };
  }
  const colCount = Math.min(CSV_MAX_COLS, Math.max(...allRows.map((r) => r.length)));
  const normalize = (r: string[]) => Array.from({ length: colCount }, (_, i) => r[i] ?? '');
  return {
    delimiter,
    headers: normalize(allRows[0]),
    rows: allRows.slice(1).map(normalize),
    truncated,
  };
}

export function serializeCsvTable(headers: string[], rows: string[][], delimiter: string): string {
  const escapeField = (val: string) => {
    const s = String(val ?? '');
    if (s.includes(delimiter) || s.includes('"') || s.includes('\n') || s.includes('\r')) {
      return `"${s.replace(/"/g, '""')}"`;
    }
    return s;
  };
  return [headers, ...rows].map((r) => r.map(escapeField).join(delimiter)).join('\n');
}

export function convertCsvToMarkdown(input: ConverterInput): ConverterOutput {
  const raw = input.text ?? '';
  const delim = detectCsvDelimiter(raw, input.extension);
  const delimLabel = delim === '\t' ? 'TAB' : delim;
  const { rows, rowLines, truncated } = parseCsvRows(raw, delim, CSV_MAX_ROWS);
  if (rows.length === 0) {
    return {
      converterId: 'csv-tsv',
      title: input.fileName,
      summary: `0 rows · ${delimLabel}`,
      markdown: `*Пустой файл таблицы (${delimLabel}).*`,
      warnings: [],
    };
  }
  const colCount = Math.min(CSV_MAX_COLS, Math.max(...rows.map((r) => r.length)));
  const colsTruncated = rows.some((r) => r.length > CSV_MAX_COLS);
  const warnings: string[] = [];
  if (truncated) warnings.push(`Показаны первые ${CSV_MAX_ROWS} строк таблицы.`);
  if (colsTruncated) warnings.push(`Показаны первые ${CSV_MAX_COLS} столбцов.`);

  const header = rows[0];
  const body = rows.slice(1);
  const pad = (r: string[]) =>
    Array.from({ length: colCount }, (_, i) => escapeMdCell(nbspAtoms(r[i] ?? ''))).join(' | ');

  const out = new MdLines();
  out.push(`# ${input.fileName}`);
  out.push('');
  out.push(
    `> Разделитель: \`${delimLabel}\` · Строк данных: **${body.length}${truncated ? '+' : ''}** · Столбцов: **${colCount}** · Размер: **${nbspSize(input.size)}**`,
  );
  out.push('');
  out.push(`| ${pad(header)} |`, rowLines[0]);
  out.push(`| ${Array.from({ length: colCount }, () => '---').join(' | ')} |`);
  for (let i = 0; i < body.length; i++) {
    out.push(`| ${pad(body[i])} |`, rowLines[i + 1]);
  }

  if (truncated) {
    out.push('');
    out.push(`> Таблица усечена до ${CSV_MAX_ROWS} строк. Переключитесь в «Код», чтобы просмотреть исходный файл целиком.`);
  }

  return {
    converterId: 'csv-tsv',
    title: input.fileName,
    summary: `${body.length}${truncated ? '+' : ''} × ${colCount} · ${delimLabel}`,
    markdown: out.markdown,
    warnings,
    truncated,
    lineMap: out.unmapped ? undefined : out.lineMap,
  };
}

// ---------- 2. PE (EXE / DLL) Header Dump ----------
const PE_MACHINE_NAMES: Record<number, string> = {
  0x014c: 'x86 (i386)',
  0x8664: 'x64 (AMD64)',
  0x01c0: 'ARM',
  0x01c4: 'ARMv7 Thumb-2',
  0xaa64: 'ARM64 (AArch64)',
  0x0200: 'IA-64 (Itanium)',
};

const PE_SUBSYSTEM_NAMES: Record<number, string> = {
  1: 'Native',
  2: 'Windows GUI',
  3: 'Windows CUI (Console)',
  5: 'OS/2 CUI',
  7: 'POSIX CUI',
  9: 'Windows CE GUI',
  10: 'EFI Application',
  11: 'EFI Boot Service Driver',
  12: 'EFI Runtime Driver',
  16: 'Windows Boot Application',
};

const PE_DIR_NAMES = [
  'Export Table',
  'Import Table',
  'Resource Table',
  'Exception Table',
  'Certificate Table',
  'Base Relocation',
  'Debug',
  'Architecture',
  'Global Ptr',
  'TLS Table',
  'Load Config',
  'Bound Import',
  'IAT',
  'Delay Import',
  'CLR Runtime (.NET)',
  'Reserved',
];

function hex32(v: number): string {
  return '0x' + (v >>> 0).toString(16).toUpperCase().padStart(8, '0');
}

function hex16(v: number): string {
  return '0x' + (v & 0xffff).toString(16).toUpperCase().padStart(4, '0');
}

function readAsciiZ(bytes: Uint8Array, offset: number, maxLen = 64): string {
  if (offset < 0 || offset >= bytes.length) return '';
  let out = '';
  const limit = Math.min(bytes.length, offset + maxLen);
  for (let i = offset; i < limit; i++) {
    const b = bytes[i];
    if (b === 0) break;
    out += b >= 32 && b < 127 ? String.fromCharCode(b) : '.';
  }
  return out;
}

function sectionFlagsText(ch: number): string {
  const flags: string[] = [];
  if (ch & 0x40000000) flags.push('R');
  if (ch & 0x80000000) flags.push('W');
  if (ch & 0x20000000) flags.push('X');
  if (ch & 0x00000020) flags.push('CODE');
  if (ch & 0x00000040) flags.push('IDATA');
  if (ch & 0x00000080) flags.push('UDATA');
  return flags.join(' ') || '—';
}

interface PeSection {
  name: string;
  virtualSize: number;
  virtualAddress: number;
  rawSize: number;
  rawPtr: number;
  characteristics: number;
}

function rvaToFileOffset(rva: number, sections: PeSection[]): number | null {
  for (const s of sections) {
    const span = Math.max(s.virtualSize, s.rawSize);
    if (rva >= s.virtualAddress && rva < s.virtualAddress + span) {
      return s.rawPtr + (rva - s.virtualAddress);
    }
  }
  return null;
}

export function convertPeToMarkdown(input: ConverterInput): ConverterOutput {
  const bytes = input.bytes ?? new Uint8Array();
  const warnings: string[] = [];

  if (bytes.length < 64 || bytes[0] !== 0x4d || bytes[1] !== 0x5a) {
    return {
      converterId: 'pe-dump',
      title: input.fileName,
      summary: `Не найден заголовок MZ · ${nbspSize(input.size)}`,
      markdown: [
        `# ${input.fileName}`,
        '',
        '> Файл не содержит корректной DOS-сигнатуры `MZ` (0x4D5A). Переключитесь на **Hex-дамп**, чтобы изучить байты.',
      ].join('\n'),
      warnings: ['Invalid DOS MZ signature'],
    };
  }

  const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const peOffset = dv.getUint32(0x3c, true);
  if (peOffset + 24 > bytes.length || dv.getUint32(peOffset, true) !== 0x00004550) {
    return {
      converterId: 'pe-dump',
      title: input.fileName,
      summary: `Не найден заголовок PE · ${nbspSize(input.size)}`,
      markdown: [
        `# ${input.fileName}`,
        '',
        `> Найдена DOS-сигнатура \`MZ\`, но по смещению \`${hex32(peOffset)}\` отсутствует корректная сигнатура \`PE\\0\\0\`.`,
      ].join('\n'),
      warnings: ['Invalid PE signature'],
    };
  }

  const coffOffset = peOffset + 4;
  const machine = dv.getUint16(coffOffset, true);
  const numSections = dv.getUint16(coffOffset + 2, true);
  const timestamp = dv.getUint32(coffOffset + 4, true);
  const sizeOfOpt = dv.getUint16(coffOffset + 16, true);
  const coffChars = dv.getUint16(coffOffset + 18, true);

  const isDll = (coffChars & 0x2000) !== 0;
  const machineName = PE_MACHINE_NAMES[machine] || `Unknown (${hex16(machine)})`;
  const tsDate = timestamp > 0 ? new Date(timestamp * 1000).toISOString().replace('T', ' ').slice(0, 19) + ' UTC' : '—';

  const optOffset = coffOffset + 20;
  let peFormat = 'Unknown';
  let entryRva = 0;
  let imageBase = '—';
  let subsystemName = '—';
  let numDirs = 0;
  let dirsOffset = 0;
  let isPePlus = false;

  if (sizeOfOpt >= 2 && optOffset + 2 <= bytes.length) {
    const magic = dv.getUint16(optOffset, true);
    if (magic === 0x10b) {
      peFormat = 'PE32 (32-bit)';
      if (optOffset + 96 <= bytes.length) {
        entryRva = dv.getUint32(optOffset + 16, true);
        imageBase = hex32(dv.getUint32(optOffset + 28, true));
        const subsys = dv.getUint16(optOffset + 68, true);
        subsystemName = PE_SUBSYSTEM_NAMES[subsys] || `Unknown (${subsys})`;
        numDirs = Math.min(16, dv.getUint32(optOffset + 92, true));
        dirsOffset = optOffset + 96;
      }
    } else if (magic === 0x20b) {
      peFormat = 'PE32+ (64-bit)';
      isPePlus = true;
      if (optOffset + 112 <= bytes.length) {
        entryRva = dv.getUint32(optOffset + 16, true);
        const low = dv.getUint32(optOffset + 24, true);
        const high = dv.getUint32(optOffset + 28, true);
        imageBase = `0x${high.toString(16).toUpperCase().padStart(8, '0')}${low.toString(16).toUpperCase().padStart(8, '0')}`;
        const subsys = dv.getUint16(optOffset + 68, true);
        subsystemName = PE_SUBSYSTEM_NAMES[subsys] || `Unknown (${subsys})`;
        numDirs = Math.min(16, dv.getUint32(optOffset + 108, true));
        dirsOffset = optOffset + 112;
      }
    }
  }

  const dataDirs: Array<{ name: string; rva: number; size: number }> = [];
  for (let i = 0; i < numDirs; i++) {
    const pos = dirsOffset + i * 8;
    if (pos + 8 > bytes.length) break;
    const rva = dv.getUint32(pos, true);
    const sz = dv.getUint32(pos + 4, true);
    if (rva > 0 || sz > 0) {
      dataDirs.push({ name: PE_DIR_NAMES[i] || `Dir #${i}`, rva, size: sz });
    }
  }

  const sections: PeSection[] = [];
  const secStart = optOffset + sizeOfOpt;
  for (let i = 0; i < Math.min(numSections, 96); i++) {
    const p = secStart + i * 40;
    if (p + 40 > bytes.length) {
      warnings.push('Таблица секций усечена в пределах загруженного префикса.');
      break;
    }
    const name = readAsciiZ(bytes, p, 8) || `(sec ${i})`;
    sections.push({
      name,
      virtualSize: dv.getUint32(p + 8, true),
      virtualAddress: dv.getUint32(p + 12, true),
      rawSize: dv.getUint32(p + 16, true),
      rawPtr: dv.getUint32(p + 20, true),
      characteristics: dv.getUint32(p + 36, true),
    });
  }

  const importedDlls: string[] = [];
  const importDir = numDirs > 1 && dirsOffset + 16 <= bytes.length
    ? { rva: dv.getUint32(dirsOffset + 8, true), size: dv.getUint32(dirsOffset + 12, true) }
    : null;
  if (importDir && importDir.rva > 0) {
    const impOff = rvaToFileOffset(importDir.rva, sections);
    if (impOff !== null) {
      for (let i = 0; i < 64; i++) {
        const entry = impOff + i * 20;
        if (entry + 20 > bytes.length) break;
        const nameRva = dv.getUint32(entry + 12, true);
        if (nameRva === 0) break;
        const nameOff = rvaToFileOffset(nameRva, sections);
        if (nameOff !== null && nameOff < bytes.length) {
          const dllName = readAsciiZ(bytes, nameOff, 128);
          if (dllName) importedDlls.push(dllName);
        }
      }
    }
  }

  const lines: string[] = [
    `# ${input.fileName} — Дамп PE`,
    '',
    '## Общая информация',
    '',
    '| Параметр | Значение |',
    '| --- | --- |',
    `| Формат | \`${peFormat}\` (${isDll ? 'DLL / библиотека' : 'исполняемый образ'}) |`,
    `| Архитектура | \`${machineName}\` |`,
    `| Подсистема | ${subsystemName} |`,
    `| Размер файла | ${nbspSize(input.size)} (${nbspAtoms(`${input.size.toLocaleString('en-US')} B`)}) |`,
    `| Смещение заголовка PE | \`${hex32(peOffset)}\` |`,
    `| Image Base | \`${imageBase}\` |`,
    `| Точка входа (RVA) | \`${hex32(entryRva)}\` |`,
    `| Временная метка | \`${nbspAtoms(tsDate)}\` |`,
    `| Число секций | ${numSections} |`,
    `| Характеристики COFF | \`${hex16(coffChars)}\` |`,
    '',
    '## Секции',
    '',
    '| Имя | Virtual Size | Virtual Addr | Raw Size | Raw Offset | Права |',
    '| --- | ---: | ---: | ---: | ---: | --- |',
    ...sections.map(
      (s) =>
        `| \`${escapeMdCell(s.name)}\` | \`${hex32(s.virtualSize)}\` | \`${hex32(s.virtualAddress)}\` | \`${hex32(s.rawSize)}\` | \`${hex32(s.rawPtr)}\` | \`${sectionFlagsText(s.characteristics)}\` |`,
    ),
  ];

  if (dataDirs.length > 0) {
    lines.push(
      '',
      '## Data Directories',
      '',
      '| Директория | RVA | Размер |',
      '| --- | ---: | ---: |',
      ...dataDirs.map((d) => `| ${d.name} | \`${hex32(d.rva)}\` | \`${hex32(d.size)}\` |`),
    );
  }

  if (importedDlls.length > 0) {
    lines.push('', '## Импортируемые библиотеки (в пределах префикса)', '');
    for (const dll of importedDlls) lines.push(`- \`${dll}\``);
  }

  return {
    converterId: 'pe-dump',
    title: input.fileName,
    summary: `${isPePlus ? 'PE32+' : 'PE32'} · ${machineName} · ${sections.length} секц.`,
    markdown: lines.join('\n'),
    warnings,
    totalSize: input.size,
  };
}

// ---------- 3. Hex Dump (paged) ----------
export function convertHexDumpToMarkdown(input: ConverterInput): ConverterOutput {
  const bytes = input.bytes ?? new Uint8Array();
  const baseOffset = input.offset ?? 0;
  const rows: string[] = [];

  for (let i = 0; i < bytes.length; i += 16) {
    const addr = (baseOffset + i).toString(16).toUpperCase().padStart(8, '0');
    const hexParts: string[] = [];
    let ascii = '';
    for (let j = 0; j < 16; j++) {
      if (i + j < bytes.length) {
        const b = bytes[i + j];
        hexParts.push(b.toString(16).toUpperCase().padStart(2, '0'));
        ascii += b >= 32 && b <= 126 ? String.fromCharCode(b) : '.';
      } else {
        hexParts.push('  ');
        ascii += ' ';
      }
      if (j === 7) hexParts.push('');
    }
    rows.push(`${addr}  ${hexParts.join(' ')}  |${ascii}|`);
  }

  const endOffset = baseOffset + bytes.length;
  const lines = [
    `# ${input.fileName} — Hex-дамп`,
    '',
    `> Диапазон: \`0x${baseOffset.toString(16).toUpperCase().padStart(8, '0')}\` — \`0x${endOffset.toString(16).toUpperCase().padStart(8, '0')}\` (${nbspAtoms(`${bytes.length} B`)} из ${nbspSize(input.size)})`,
    '',
    '```text',
    'OFFSET    00 01 02 03 04 05 06 07  08 09 0A 0B 0C 0D 0E 0F  |ASCII           |',
    '------------------------------------------------------------------------------',
    ...(rows.length ? rows : ['(пустой диапазон)']),
    '```',
  ];

  return {
    converterId: 'hex-dump',
    title: input.fileName,
    summary: `0x${baseOffset.toString(16).toUpperCase()}..0x${endOffset.toString(16).toUpperCase()} · ${nbspSize(input.size)}`,
    markdown: lines.join('\n'),
    warnings: [],
    pageOffset: baseOffset,
    pageLength: bytes.length,
    totalSize: input.size,
  };
}

// ---------- 4. Structured JSON & YAML preview ----------
function formatScalarForMd(val: unknown): string {
  if (val === undefined) return '—';
  if (val === null) return '`null`';
  if (typeof val === 'boolean') return `\`${val}\``;
  if (typeof val === 'number') return `\`${val}\``;
  if (typeof val === 'string') {
    const clipped = val.length > 120 ? val.slice(0, 117) + '…' : val;
    const esc = escapeMdCell(clipped);
    return esc ? nbspAtoms(esc) : '*""*';
  }
  if (Array.isArray(val)) return `Array (${val.length})`;
  if (typeof val === 'object') return `Object (${Object.keys(val as object).length})`;
  return escapeMdCell(String(val));
}

function renderStructuredValueMd(value: unknown, depth = 0): string[] {
  if (depth > 4) return [formatScalarForMd(value)];
  if (Array.isArray(value)) {
    if (value.length === 0) return ['*Пустой массив* `[]`'];
    const sample = value.slice(0, 200);
    const allObjects = sample.every((item) => item && typeof item === 'object' && !Array.isArray(item));
    if (allObjects) {
      const keySet = new Set<string>();
      for (const obj of sample as Array<Record<string, unknown>>) {
        for (const k of Object.keys(obj)) keySet.add(k);
        if (keySet.size >= 16) break;
      }
      const cols = Array.from(keySet).slice(0, 16);
      if (cols.length > 0) {
        const lines = [
          `| ${cols.map((c) => escapeMdCell(c)).join(' | ')} |`,
          `| ${cols.map(() => '---').join(' | ')} |`,
          ...sample.map(
            (item) =>
              `| ${cols.map((c) => formatScalarForMd((item as Record<string, unknown>)[c])).join(' | ')} |`,
          ),
        ];
        if (value.length > sample.length) {
          lines.push('', `> Показаны первые ${sample.length} из ${value.length} записей.`);
        }
        return lines;
      }
    }
    return sample.slice(0, 100).map((item, idx) => `- \`[${idx}]\` ${formatScalarForMd(item)}`);
  }

  if (value && typeof value === 'object') {
    const entries = Object.entries(value as Record<string, unknown>);
    if (entries.length === 0) return ['*Пустой объект* `{}`'];
    const scalars = entries.filter(([, v]) => v === null || typeof v !== 'object');
    const nested = entries.filter(([, v]) => v !== null && typeof v === 'object');
    const out: string[] = [];
    if (scalars.length > 0) {
      out.push('| Ключ | Значение |', '| --- | --- |');
      for (const [k, v] of scalars.slice(0, 200)) {
        out.push(`| \`${escapeMdCell(k)}\` | ${formatScalarForMd(v)} |`);
      }
    }
    for (const [k, v] of nested.slice(0, 40)) {
      const heading = '#'.repeat(Math.min(6, depth + 2));
      out.push('', `${heading} \`${escapeMdCell(k)}\``, '');
      out.push(...renderStructuredValueMd(v, depth + 1));
    }
    return out;
  }

  return [formatScalarForMd(value)];
}

function stripJsonComments(src: string): string {
  let out = '';
  let inStr = false;
  let escape = false;
  for (let i = 0; i < src.length; i++) {
    const ch = src[i];
    if (inStr) {
      out += ch;
      if (escape) escape = false;
      else if (ch === '\\') escape = true;
      else if (ch === '"') inStr = false;
      continue;
    }
    if (ch === '"') {
      inStr = true;
      out += ch;
      continue;
    }
    if (ch === '/' && src[i + 1] === '/') {
      while (i < src.length && src[i] !== '\n') i++;
      out += '\n';
      continue;
    }
    if (ch === '/' && src[i + 1] === '*') {
      i += 2;
      while (i < src.length && !(src[i] === '*' && src[i + 1] === '/')) i++;
      i++;
      continue;
    }
    out += ch;
  }
  return out;
}

function splitTopLevelFlow(inner: string): string[] {
  const parts: string[] = [];
  let cur = '';
  let depth = 0;
  let inQ: string | null = null;
  for (let i = 0; i < inner.length; i++) {
    const ch = inner[i];
    if (inQ) {
      cur += ch;
      if (ch === inQ && inner[i - 1] !== '\\') inQ = null;
      continue;
    }
    if (ch === '"' || ch === "'") {
      inQ = ch;
      cur += ch;
      continue;
    }
    if (ch === '[' || ch === '{') {
      depth++;
      cur += ch;
      continue;
    }
    if (ch === ']' || ch === '}') {
      depth = Math.max(0, depth - 1);
      cur += ch;
      continue;
    }
    if (ch === ',' && depth === 0) {
      if (cur.trim()) parts.push(cur.trim());
      cur = '';
      continue;
    }
    cur += ch;
  }
  if (cur.trim()) parts.push(cur.trim());
  return parts;
}

function findYamlMappingColon(text: string): number {
  let inQ: string | null = null;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQ) {
      if (ch === inQ && text[i - 1] !== '\\') inQ = null;
      continue;
    }
    if (ch === '"' || ch === "'") {
      inQ = ch;
      continue;
    }
    if (ch === ':' && (i === text.length - 1 || /\s/.test(text[i + 1]))) {
      return i;
    }
  }
  return -1;
}

function parseSimpleYamlScalar(raw: string): unknown {
  const s = raw.trim();
  if (s === '' || s === '~' || s === 'null') return null;
  if (s === 'true') return true;
  if (s === 'false') return false;
  if (/^-?\d+(\.\d+)?$/.test(s)) return Number(s);
  if (s.startsWith('"') && s.endsWith('"') && s.length >= 2) {
    return s.slice(1, -1).replace(/\\"/g, '"').replace(/\\\\/g, '\\').replace(/\\n/g, '\n');
  }
  if (s.startsWith("'") && s.endsWith("'") && s.length >= 2) {
    return s.slice(1, -1).replace(/''/g, "'");
  }
  if (s.startsWith('[') && s.endsWith(']')) {
    const inner = s.slice(1, -1).trim();
    if (!inner) return [];
    return splitTopLevelFlow(inner).map((item) => parseSimpleYamlScalar(item));
  }
  if (s.startsWith('{') && s.endsWith('}')) {
    const inner = s.slice(1, -1).trim();
    if (!inner) return {};
    const obj: Record<string, unknown> = {};
    for (const entry of splitTopLevelFlow(inner)) {
      const c = findYamlMappingColon(entry);
      if (c > 0) {
        const k = entry.slice(0, c).trim().replace(/^['"]|['"]$/g, '');
        const v = entry.slice(c + 1).trim();
        obj[k] = parseSimpleYamlScalar(v);
      }
    }
    return obj;
  }
  return s;
}

function isBlockScalarHeader(val: string): boolean {
  return /^[|>](?:[+-]?\d*|\d*[+-]?)$/.test(val.trim());
}

function parseSimpleYaml(text: string): unknown {
  const rawLines = text
    .replace(/^\uFEFF/, '')
    .split(/\r?\n/)
    .map((line) => {
      const expanded = line.replace(/^\t+/, (m) => '  '.repeat(m.length));
      let inQ: string | null = null;
      let clean = expanded;
      for (let i = 0; i < expanded.length; i++) {
        const ch = expanded[i];
        if (inQ) {
          if (ch === inQ && expanded[i - 1] !== '\\') inQ = null;
        } else if (ch === '"' || ch === "'") {
          inQ = ch;
        } else if (ch === '#' && (i === 0 || /\s/.test(expanded[i - 1]))) {
          clean = expanded.slice(0, i);
          break;
        }
      }
      return {
        raw: expanded,
        indent: clean.match(/^[ ]*/)?.[0].length ?? 0,
        text: clean.trim(),
      };
    });

  const isDocSep = (t: string) => t === '---' || t === '...';
  let idx = 0;
  const skipBlanks = () => {
    while (idx < rawLines.length && (rawLines[idx].text.length === 0 || isDocSep(rawLines[idx].text))) {
      idx++;
    }
  };

  const readBlockScalar = (parentIndent: number, header: string): string => {
    const folded = header.startsWith('>');
    const chomp = header.includes('-') ? 'strip' : header.includes('+') ? 'keep' : 'clip';
    const collected: string[] = [];
    let baseIndent: number | null = null;
    while (idx < rawLines.length) {
      const cur = rawLines[idx];
      if (cur.raw.trim().length === 0) {
        collected.push('');
        idx++;
        continue;
      }
      const lineIndent = cur.raw.match(/^[ ]*/)?.[0].length ?? 0;
      if (lineIndent <= parentIndent) break;
      if (baseIndent === null) baseIndent = lineIndent;
      collected.push(cur.raw.slice(Math.min(baseIndent, cur.raw.length)));
      idx++;
    }
    while (collected.length > 0 && chomp !== 'keep' && collected[collected.length - 1] === '') {
      collected.pop();
    }
    if (folded) {
      return collected
        .reduce<string[]>((acc, line) => {
          if (line === '') {
            acc.push('\n');
          } else if (acc.length === 0 || acc[acc.length - 1] === '\n') {
            acc.push(line);
          } else {
            acc[acc.length - 1] = `${acc[acc.length - 1]} ${line}`;
          }
          return acc;
        }, [])
        .join('')
        .trimEnd();
    }
    return collected.join('\n');
  };

  const isSeqLine = (t: string) => t === '-' || t.startsWith('- ');

  const parseNode = (minIndent: number): unknown => {
    skipBlanks();
    if (idx >= rawLines.length) return null;
    if (isSeqLine(rawLines[idx].text)) {
      const arr: unknown[] = [];
      const listIndent = rawLines[idx].indent;
      while (idx < rawLines.length) {
        skipBlanks();
        if (idx >= rawLines.length || rawLines[idx].indent !== listIndent || !isSeqLine(rawLines[idx].text)) {
          break;
        }
        const rest = rawLines[idx].text === '-' ? '' : rawLines[idx].text.slice(2).trim();
        idx++;
        const colon = rest ? findYamlMappingColon(rest) : -1;
        if (colon > 0 && !rest.startsWith('"') && !rest.startsWith("'") && !rest.startsWith('[') && !rest.startsWith('{')) {
          const obj: Record<string, unknown> = {};
          const k = rest.slice(0, colon).trim().replace(/^['"]|['"]$/g, '');
          const v = rest.slice(colon + 1).trim();
          if (isBlockScalarHeader(v)) {
            obj[k] = readBlockScalar(listIndent, v);
          } else if (v) {
            obj[k] = parseSimpleYamlScalar(v);
          } else {
            skipBlanks();
            obj[k] = idx < rawLines.length && rawLines[idx].indent > listIndent ? parseNode(rawLines[idx].indent) : null;
          }
          while (idx < rawLines.length) {
            skipBlanks();
            if (idx >= rawLines.length || rawLines[idx].indent <= listIndent) break;
            if (isSeqLine(rawLines[idx].text)) break;
            const subLine = rawLines[idx];
            const c = findYamlMappingColon(subLine.text);
            if (c <= 0) break;
            const sk = subLine.text.slice(0, c).trim().replace(/^['"]|['"]$/g, '');
            const sv = subLine.text.slice(c + 1).trim();
            idx++;
            if (isBlockScalarHeader(sv)) {
              obj[sk] = readBlockScalar(subLine.indent, sv);
            } else if (sv) {
              obj[sk] = parseSimpleYamlScalar(sv);
            } else {
              skipBlanks();
              obj[sk] = idx < rawLines.length && rawLines[idx].indent > subLine.indent ? parseNode(rawLines[idx].indent) : null;
            }
          }
          arr.push(obj);
        } else if (isBlockScalarHeader(rest)) {
          arr.push(readBlockScalar(listIndent, rest));
        } else if (!rest) {
          skipBlanks();
          arr.push(idx < rawLines.length && rawLines[idx].indent > listIndent ? parseNode(rawLines[idx].indent) : null);
        } else {
          arr.push(parseSimpleYamlScalar(rest));
        }
      }
      return arr;
    }

    const obj: Record<string, unknown> = {};
    while (idx < rawLines.length) {
      skipBlanks();
      if (idx >= rawLines.length || rawLines[idx].indent < minIndent) break;
      const line = rawLines[idx];
      if (isSeqLine(line.text)) break;
      const c = findYamlMappingColon(line.text);
      if (c <= 0) {
        idx++;
        continue;
      }
      const key = line.text.slice(0, c).trim().replace(/^['"]|['"]$/g, '');
      const rest = line.text.slice(c + 1).trim();
      idx++;
      if (isBlockScalarHeader(rest)) {
        obj[key] = readBlockScalar(line.indent, rest);
      } else if (!rest) {
        skipBlanks();
        if (idx < rawLines.length && rawLines[idx].indent > line.indent) {
          obj[key] = parseNode(rawLines[idx].indent);
        } else {
          obj[key] = null;
        }
      } else {
        obj[key] = parseSimpleYamlScalar(rest);
      }
    }
    return obj;
  };

  skipBlanks();
  if (idx >= rawLines.length) return {};
  return parseNode(rawLines[idx].indent);
}

export function convertJsonYamlToMarkdown(input: ConverterInput): ConverterOutput {
  const ext = (input.extension || fileExtension(input.fileName)).toLowerCase();
  const isYaml = ext === '.yaml' || ext === '.yml';
  const raw = input.text ?? '';
  const langTag = isYaml ? 'yaml' : 'json';
  const fence = escapeFence(raw);

  try {
    const parsed = isYaml
      ? parseSimpleYaml(raw)
      : JSON.parse(ext === '.jsonc' ? stripJsonComments(raw) : raw);
    const kind = Array.isArray(parsed)
      ? `Массив (${parsed.length})`
      : parsed && typeof parsed === 'object'
        ? `Объект (${Object.keys(parsed as object).length} ключ.)`
        : typeof parsed;
    const pretty = isYaml ? raw.trim() : JSON.stringify(parsed, null, 2);
    const out = new MdLines();
    out.push(`# ${input.fileName}`);
    out.push('');
    out.push(`> Формат: \`${langTag.toUpperCase()}\` · Структура: **${kind}** · Размер: **${nbspSize(input.size)}**`);
    out.push('');
    out.pushAll(renderStructuredValueMd(parsed));
    out.push('');
    out.push('## Исходное представление');
    out.push('');
    out.push(`${fence}${langTag}`);
    const body = pretty.length > 24000 ? pretty.slice(0, 24000) : pretty;
    const bodyLines = body.split('\n');
    if (isYaml) {
      // the YAML source is embedded verbatim (trimmed): every fence line maps
      // 1:1 to its source line, offset by the stripped leading blank lines
      const trimOffset = leadingTrimLines(raw);
      out.pushAll(bodyLines, bodyLines.map((_, j) => trimOffset + j + 1));
    } else {
      // reformatted JSON: output lines no longer correspond to source lines
      out.pushAll(bodyLines);
    }
    if (pretty.length > 24000) out.push('… (усечено)');
    out.push(fence);
    return {
      converterId: 'json-yaml',
      title: input.fileName,
      summary: `${langTag.toUpperCase()} · ${kind}`,
      markdown: out.markdown,
      warnings: [],
      truncated: pretty.length > 24000,
      lineMap: isYaml && !out.unmapped ? out.lineMap : undefined,
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return {
      converterId: 'json-yaml',
      title: input.fileName,
      summary: `Ошибка разбора ${langTag.toUpperCase()}`,
      markdown: [
        `# ${input.fileName}`,
        '',
        `> Не удалось разобрать ${langTag.toUpperCase()}: \`${escapeMdCell(message)}\``,
        '',
        `${fence}${langTag}`,
        raw.slice(0, 8000),
        fence,
      ].join('\n'),
      warnings: [message],
    };
  }
}

// ---------- 5. Jupyter notebook (.ipynb) -> Markdown ----------
const IPYNB_MAX_CELLS = 200;
const IPYNB_MAX_OUTPUT_CHARS = 8000;
const IPYNB_MAX_IMAGE_BASE64 = 1_500_000;
const IPYNB_MAX_IMAGES = 20;

function ipynbTextOf(value: unknown): string {
  if (Array.isArray(value)) return value.join('');
  return typeof value === 'string' ? value : '';
}

function ipynbOutputFence(text: string): string {
  const clipped =
    text.length > IPYNB_MAX_OUTPUT_CHARS
      ? text.slice(0, IPYNB_MAX_OUTPUT_CHARS) + '\n… (усечено)'
      : text;
  const fence = escapeFence(clipped);
  return `${fence}text\n${clipped.trimEnd() || '(пусто)'}\n${fence}`;
}

export function convertIpynbToMarkdown(input: ConverterInput): ConverterOutput {
  const raw = input.text ?? '';
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    const fence = escapeFence(raw.slice(0, 8000));
    return {
      converterId: 'ipynb',
      title: input.fileName,
      summary: 'Ошибка разбора JSON',
      markdown: [
        `# ${input.fileName}`,
        '',
        `> Не удалось разобрать notebook: \`${escapeMdCell(message)}\``,
        '',
        `${fence}json`,
        raw.slice(0, 8000),
        fence,
      ].join('\n'),
      warnings: [message],
    };
  }

  const obj = parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : null;
  if (!obj || !Array.isArray(obj.cells)) {
    const fence = escapeFence(raw.slice(0, 8000));
    return {
      converterId: 'ipynb',
      title: input.fileName,
      summary: 'Не формат .ipynb',
      markdown: [
        `# ${input.fileName}`,
        '',
        '> В файле нет массива `cells` — это не Jupyter notebook. Переключитесь в «Код», чтобы просмотреть исходник.',
        '',
        `${fence}json`,
        raw.slice(0, 8000),
        fence,
      ].join('\n'),
      warnings: ['no cells array'],
    };
  }

  const metadata =
    obj.metadata && typeof obj.metadata === 'object' ? (obj.metadata as Record<string, unknown>) : {};
  const kernelspec =
    metadata.kernelspec && typeof metadata.kernelspec === 'object'
      ? (metadata.kernelspec as Record<string, unknown>)
      : {};
  const kernelName = typeof kernelspec.name === 'string' ? kernelspec.name : '';
  const kernelLang =
    typeof kernelspec.language === 'string' ? kernelspec.language : 'python';
  const nbformat = typeof obj.nbformat === 'number' ? obj.nbformat : '?';
  const nbformatMinor = typeof obj.nbformat_minor === 'number' ? obj.nbformat_minor : 0;

  const cellsRaw = obj.cells as unknown[];
  const truncatedCells = cellsRaw.length > IPYNB_MAX_CELLS;
  const cells = truncatedCells ? cellsRaw.slice(0, IPYNB_MAX_CELLS) : cellsRaw;
  const warnings: string[] = [];
  let mdCount = 0;
  let codeCount = 0;
  let imageCount = 0;

  // approximate source line of each cell: the notebook JSON lists cells in
  // order and every cell object carries exactly one "cell_type" key, so the
  // nth occurrence is the nth cell (output text rarely contains the literal)
  const cellLines: number[] = [];
  {
    const re = /"cell_type"\s*:/g;
    let m: RegExpExecArray | null;
    let line = 1;
    let last = 0;
    let count = 0;
    while (count < cellsRaw.length && (m = re.exec(raw)) !== null) {
      line += (raw.slice(last, m.index).match(/\n/g) ?? []).length;
      last = m.index;
      cellLines.push(line);
      count++;
    }
  }

  const body = new MdLines();
  for (let ci = 0; ci < cells.length; ci++) {
    const cellRaw = cells[ci];
    if (!cellRaw || typeof cellRaw !== 'object') continue;
    const cellLine = cellLines[ci] ?? 0;
    const cell = cellRaw as Record<string, unknown>;
    const cellType = typeof cell.cell_type === 'string' ? cell.cell_type : 'code';
    const source = ipynbTextOf(cell.source);

    if (cellType === 'markdown') {
      mdCount++;
      if (source.trim()) {
        body.pushBlock(source.trimEnd(), cellLine);
        body.push('');
      }
      continue;
    }
    if (cellType !== 'code') {
      warnings.push(`Неизвестный тип ячейки: ${cellType}`);
      continue;
    }

    codeCount++;
    const exec = typeof cell.execution_count === 'number' ? cell.execution_count : null;
    body.push(exec === null ? '**[ ]** код (не выполнялся)' : `**[${exec}]**`, cellLine);
    body.push('');
    const codeFence = escapeFence(source);
    body.push(`${codeFence}${kernelLang}`, cellLine);
    body.push(source.trimEnd() || '# (пустая ячейка)', cellLine);
    body.push(codeFence, cellLine);
    body.push('');

    const outputs = Array.isArray(cell.outputs) ? (cell.outputs as unknown[]) : [];
    for (const outRaw of outputs) {
      if (!outRaw || typeof outRaw !== 'object') continue;
      const outObj = outRaw as Record<string, unknown>;
      const outType = typeof outObj.output_type === 'string' ? outObj.output_type : '';
      const data =
        outObj.data && typeof outObj.data === 'object' ? (outObj.data as Record<string, unknown>) : {};

      if (outType === 'stream') {
        const text = ipynbTextOf(data.text);
        if (text.trim()) {
          body.pushBlock(ipynbOutputFence(text), cellLine);
          body.push('');
        }
        continue;
      }
      if (outType === 'error') {
        const ename = typeof outObj.ename === 'string' ? outObj.ename : 'Error';
        const evalue = typeof outObj.evalue === 'string' ? outObj.evalue : '';
        body.push(`⚠ \`${escapeMdCell(ename)}\`: ${escapeMdCell(evalue.slice(0, 400))}`, cellLine);
        body.push('');
        continue;
      }

      const png = typeof data['image/png'] === 'string' ? (data['image/png'] as string) : '';
      const jpeg = typeof data['image/jpeg'] === 'string' ? (data['image/jpeg'] as string) : '';
      const svg = typeof data['image/svg+xml'] === 'string' ? (data['image/svg+xml'] as string) : '';
      const image = png || jpeg || svg;
      if (image && imageCount < IPYNB_MAX_IMAGES) {
        const mime = png ? 'image/png' : jpeg ? 'image/jpeg' : 'image/svg+xml';
        const clipped = image.slice(0, IPYNB_MAX_IMAGE_BASE64);
        body.push(`![вывод](data:${mime};base64,${clipped})`, cellLine);
        body.push('');
        imageCount++;
        if (image.length > IPYNB_MAX_IMAGE_BASE64) warnings.push('Изображение в выводе усечено.');
        continue;
      }
      if (image) {
        warnings.push(`Показаны первые ${IPYNB_MAX_IMAGES} изображений выводов.`);
        continue;
      }

      const plain = ipynbTextOf(data['text/plain']);
      if (plain.trim()) {
        body.pushBlock(ipynbOutputFence(plain), cellLine);
        body.push('');
        continue;
      }
      if (data['text/html']) warnings.push('HTML-вывод ячейки пропущен.');
    }
    body.push('---', cellLine);
    body.push('');
  }

  if (truncatedCells) warnings.push(`Показаны первые ${IPYNB_MAX_CELLS} ячеек из ${cellsRaw.length}.`);

  const header = [
    `# ${input.fileName} — Jupyter Notebook`,
    '',
    `> Ядро: \`${kernelName || kernelLang}\` · Формат: nbformat ${nbformat}.${nbformatMinor} · Ячеек: **${cellsRaw.length}** (markdown ${mdCount} · код ${codeCount}) · Размер: **${nbspSize(input.size)}**`,
    '',
  ];
  if (mdCount === 0 && codeCount === 0) {
    body.push('*В notebook нет ячеек.*');
  }

  // the header prepends four unmapped lines: shift the cell map by their count
  const out = new MdLines();
  out.pushAll(header);
  out.pushAll(body.markdown.split('\n'), body.lineMap);

  return {
    converterId: 'ipynb',
    title: input.fileName,
    summary: `${kernelName || kernelLang} · ${cellsRaw.length} ячеек`,
    markdown: out.markdown,
    warnings,
    truncated: truncatedCells,
    lineMap: !out.unmapped ? out.lineMap : undefined,
  };
}

// ---------- 6. ZIP archive listing ----------
// the central directory sits at the end of the archive, so the shell fetches
// the tail slice, locates the directory with parseZipEocd, fetches the
// directory slice and hands both to the converter
export const ZIP_TAIL_READ_SIZE = 256 * 1024;
export const ZIP_CD_MAX_BYTES = 512 * 1024;
const ZIP_MAX_ROWS = 500;

export interface ZipEocdInfo {
  cdOffset: number;
  cdSize: number;
  totalEntries: number;
  zip64: boolean;
}

interface ZipEntry {
  name: string;
  method: number;
  modTime: number;
  modDate: number;
  compSize: number;
  uncompSize: number;
  isDir: boolean;
}

export interface ZipConverterInput extends ConverterInput {
  tailOffset: number;
  cdBytes: Uint8Array;
  cdTruncated: boolean;
  zip64: boolean;
}

export function parseZipEocd(tail: Uint8Array, tailOffset: number): ZipEocdInfo | null {
  if (tail.length < 22) return null;
  const dv = new DataView(tail.buffer, tail.byteOffset, tail.byteLength);
  // the end-of-central-directory record is the last one: scan backwards
  for (let i = tail.length - 22; i >= 0; i--) {
    if (dv.getUint32(i, true) !== 0x06054b50) continue;
    let cdSize = dv.getUint32(i + 12, true);
    let cdOffset = dv.getUint32(i + 16, true);
    let totalEntries = dv.getUint16(i + 10, true);
    let zip64 = false;
    if (cdOffset === 0xffffffff || cdSize === 0xffffffff || totalEntries === 0xffff) {
      // ZIP64: the locator record sits 20 bytes before the EOCD
      const locator = i - 20;
      if (locator >= 0 && dv.getUint32(locator, true) === 0x07064b50) {
        const eocd64 = Number(dv.getBigUint64(locator + 8, true)) - tailOffset;
        if (eocd64 >= 0 && eocd64 + 56 <= tail.length) {
          totalEntries = Number(dv.getBigUint64(eocd64 + 24, true));
          cdSize = Number(dv.getBigUint64(eocd64 + 32, true));
          cdOffset = Number(dv.getBigUint64(eocd64 + 40, true));
          zip64 = true;
        }
      }
    }
    return { cdOffset, cdSize, totalEntries, zip64 };
  }
  return null;
}

function parseZipEntries(cd: Uint8Array, maxEntries: number): { entries: ZipEntry[]; truncated: boolean } {
  const dv = new DataView(cd.buffer, cd.byteOffset, cd.byteLength);
  const entries: ZipEntry[] = [];
  let truncated = false;
  let pos = 0;
  while (pos + 46 <= cd.length) {
    if (dv.getUint32(pos, true) !== 0x02014b50) {
      truncated = true;
      break;
    }
    if (entries.length >= maxEntries) {
      truncated = true;
      break;
    }
    const method = dv.getUint16(pos + 10, true);
    const modTime = dv.getUint16(pos + 12, true);
    const modDate = dv.getUint16(pos + 14, true);
    let compSize = dv.getUint32(pos + 20, true);
    let uncompSize = dv.getUint32(pos + 24, true);
    let localOffset = dv.getUint32(pos + 42, true);
    const nameLen = dv.getUint16(pos + 28, true);
    const extraLen = dv.getUint16(pos + 30, true);
    const commentLen = dv.getUint16(pos + 32, true);
    const name = new TextDecoder().decode(cd.subarray(pos + 46, pos + 46 + nameLen));
    // ZIP64 extra field carries the 64-bit sizes when a field is 0xFFFFFFFF
    if (compSize === 0xffffffff || uncompSize === 0xffffffff || localOffset === 0xffffffff) {
      const extraEnd = Math.min(pos + 46 + nameLen + extraLen, cd.length);
      let epos = pos + 46 + nameLen;
      while (epos + 4 <= extraEnd) {
        const id = dv.getUint16(epos, true);
        const size = dv.getUint16(epos + 2, true);
        if (id === 0x0001) {
          let vpos = epos + 4;
          if (uncompSize === 0xffffffff && vpos + 8 <= extraEnd) {
            uncompSize = Number(dv.getBigUint64(vpos, true));
            vpos += 8;
          }
          if (compSize === 0xffffffff && vpos + 8 <= extraEnd) {
            compSize = Number(dv.getBigUint64(vpos, true));
            vpos += 8;
          }
          break;
        }
        epos += 4 + size;
      }
    }
    entries.push({ name, method, modTime, modDate, compSize, uncompSize, isDir: name.endsWith('/') });
    pos += 46 + nameLen + extraLen + commentLen;
  }
  return { entries, truncated };
}

function dosDateTimeToIso(date: number, time: number): string {
  const year = ((date >> 9) & 0x7f) + 1980;
  const month = ((date >> 5) & 0x0f) || 1;
  const day = (date & 0x1f) || 1;
  const hour = (time >> 11) & 0x1f;
  const min = (time >> 5) & 0x3f;
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${year}-${pad(month)}-${pad(day)} ${pad(hour)}:${pad(min)}`;
}

export function convertZipToMarkdown(input: ZipConverterInput): ConverterOutput {
  const cdBytes = input.cdBytes ?? new Uint8Array(0);
  const { entries, truncated: rowsTruncated } = parseZipEntries(cdBytes, ZIP_MAX_ROWS);
  const warnings: string[] = [];
  if (input.cdTruncated) warnings.push('Центральный каталог усечён — показаны не все записи архива.');
  if (rowsTruncated) warnings.push(`Показаны первые ${ZIP_MAX_ROWS} записей.`);
  if (input.zip64) warnings.push('ZIP64-архив.');

  if (entries.length === 0) {
    return {
      converterId: 'zip-list',
      title: input.fileName,
      summary: '0 записей',
      markdown: [
        `# ${input.fileName} — ZIP-архив`,
        '',
        '*В архиве нет записей (или каталог не разобран).*',
      ].join('\n'),
      warnings,
    };
  }

  const dirs = entries.filter((e) => e.isDir).length;
  const files = entries.length - dirs;
  const totalUncomp = entries.reduce((sum, e) => sum + e.uncompSize, 0);
  const stored = entries.filter((e) => !e.isDir && e.method === 0).length;
  const deflate = entries.filter((e) => !e.isDir && e.method === 8).length;

  const lines = [
    `# ${input.fileName} — ZIP-архив`,
    '',
    `> Записей: **${entries.length}** (папок ${dirs} · файлов ${files}) · Stored: **${stored}** · Deflate: **${deflate}** · Без сжатия всего: **${nbspSize(totalUncomp)}** · Размер: **${nbspSize(input.size)}**`,
    '',
    '| Имя | Тип | Метод | Сжато | Несжато | Коэф. | Дата |',
    '| --- | --- | --- | ---: | ---: | ---: | --- |',
    ...entries.map((e) => {
      const ratio = e.isDir ? '—' : e.compSize > 0 ? `${(e.uncompSize / e.compSize).toFixed(2)}×` : '—';
      const method = e.isDir ? '—' : e.method === 0 ? 'stored' : e.method === 8 ? 'deflate' : `#${e.method}`;
      return `| \`${escapeMdCell(e.name)}\` | ${e.isDir ? 'папка' : 'файл'} | ${method} | ${e.isDir ? '—' : nbspSize(e.compSize)} | ${e.isDir ? '—' : nbspSize(e.uncompSize)} | ${ratio} | ${nbspAtoms(dosDateTimeToIso(e.modDate, e.modTime))} |`;
    }),
  ];

  return {
    converterId: 'zip-list',
    title: input.fileName,
    summary: `${files} файл(ов) · ${nbspSize(totalUncomp)}`,
    markdown: lines.join('\n'),
    warnings,
    truncated: rowsTruncated || input.cdTruncated,
    totalSize: input.size,
  };
}

// ---------- 7. Media preview (audio/video -> player markdown) ----------
// the converter emits the ![alt](data:mime;base64,…) reference the markdown
// renderer already turns into a native <audio>/<video> player
export const MEDIA_PREVIEW_MAX_BYTES = 20 * 1024 * 1024;

const MEDIA_MIME: Record<string, string> = {
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.ogg': 'audio/ogg',
  '.oga': 'audio/ogg',
  '.m4a': 'audio/mp4',
  '.aac': 'audio/aac',
  '.flac': 'audio/flac',
  '.opus': 'audio/ogg',
  '.mp4': 'video/mp4',
  '.m4v': 'video/mp4',
  '.webm': 'video/webm',
  '.mov': 'video/quicktime',
  '.ogv': 'video/ogg',
};
const MEDIA_VIDEO_EXTS = new Set(['.mp4', '.m4v', '.webm', '.mov', '.ogv']);

function bytesToBase64Local(bytes: Uint8Array): string {
  const chunk = 0x8000;
  let out = '';
  for (let i = 0; i < bytes.length; i += chunk) {
    out += String.fromCharCode(...bytes.subarray(i, i + chunk));
  }
  return btoa(out);
}

export function convertMediaToMarkdown(input: ConverterInput): ConverterOutput {
  const ext = input.extension.toLowerCase();
  const mime = MEDIA_MIME[ext] ?? 'application/octet-stream';
  const isVideo = MEDIA_VIDEO_EXTS.has(ext);
  const kind = isVideo ? 'Video' : 'Audio';
  const size = input.size || input.bytes?.length || 0;
  const tooLarge = size > MEDIA_PREVIEW_MAX_BYTES;
  const warnings: string[] = [];
  const lines = [
    `# ${input.fileName} — ${kind}`,
    '',
    `> MIME: \`${mime}\` · Размер: **${nbspSize(size)}**`,
    '',
  ];
  if (tooLarge) {
    warnings.push(`Файл больше лимита превью ${nbspSize(MEDIA_PREVIEW_MAX_BYTES)} — плеер недоступен.`);
    lines.push('*Файл слишком большой для воспроизведения на странице — содержимое доступно в Hex-дамп.*');
  } else {
    const alt = input.fileName.replace(/[[\]()]/g, '');
    const bytes = input.bytes ?? new Uint8Array(0);
    lines.push(`![${alt}](data:${mime};base64,${bytesToBase64Local(bytes)})`, '');
  }
  return {
    converterId: 'media-preview',
    title: input.fileName,
    summary: `${kind} · ${nbspSize(size)}`,
    markdown: lines.join('\n'),
    warnings,
    truncated: tooLarge,
  };
}

export function runBuiltInConverter(
  converterId: BuiltInConverterId,
  input: ConverterInput,
): ConverterOutput {
  switch (converterId) {
    case 'csv-tsv':
      return convertCsvToMarkdown(input);
    case 'ipynb':
      return convertIpynbToMarkdown(input);
    case 'pe-dump':
      return convertPeToMarkdown(input);
    case 'media-preview':
      return convertMediaToMarkdown(input);
    case 'zip-list':
      return convertZipToMarkdown({
        ...(input as ZipConverterInput),
        tailOffset: input.offset ?? 0,
        cdBytes: (input as ZipConverterInput).cdBytes ?? new Uint8Array(0),
        cdTruncated: true,
        zip64: false,
      });
    case 'json-yaml':
      return convertJsonYamlToMarkdown(input);
    case 'xml':
      return convertXmlToMarkdown(input);
    case 'toml-ini':
      return convertTomlIniToMarkdown(input);
    case 'latex-text':
      return convertLatexToMarkdown(input);
    case 'archive-list':
      return convertArchiveToMarkdown(input);
    case 'sqlite-dump':
      return convertSqliteToMarkdown(input);
    case 'pdf-preview':
      return convertPdfMetaToMarkdown(input);
    case 'fb2':
      return convertFb2ToMarkdown(input);
    case 'hex-dump':
    default:
      return convertHexDumpToMarkdown(input);
  }
}

export function base64ToBytes(b64: string): Uint8Array {
  if (!b64) return new Uint8Array();
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}
