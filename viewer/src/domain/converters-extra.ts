import { gunzipSync } from 'fflate';
import { fileExtension, formatFileSize } from './file-types';
import { leadingTrimLines, MdLines } from './md-lines';
import type { ConverterInput, ConverterOutput } from './converters';

function escapeMd(value: string): string {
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

function fmtSize(bytes: number): string {
  return formatFileSize(bytes).replaceAll(' ', '\u00A0');
}

// ---------- 1. XML -> Structured Markdown ----------
interface XmlNode {
  tag: string;
  attrs: Record<string, string>;
  text: string;
  children: XmlNode[];
}

function parseXmlAttrs(raw: string): Record<string, string> {
  const attrs: Record<string, string> = {};
  const re = /([\w:.-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(raw))) {
    attrs[m[1]] = m[2] ?? m[3] ?? '';
  }
  return attrs;
}

function parseXmlLite(xml: string): { roots: XmlNode[]; warnings: string[]; nodeCount: number } {
  const warnings: string[] = [];
  const cleaned = xml
    .replace(/^\uFEFF/, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<\?[\s\S]*?\?>/g, '')
    .replace(/<!DOCTYPE[\s\S]*?>/gi, '');

  const roots: XmlNode[] = [];
  const stack: XmlNode[] = [];
  let nodeCount = 0;
  const maxNodes = 800;

  const tokenRe = /<(\/)?([\w:.-]+)([^>]*?)(\/)?>|([^<]+)/g;
  let m: RegExpExecArray | null;
  while ((m = tokenRe.exec(cleaned))) {
    if (m[5] !== undefined) {
      const txt = m[5].trim();
      if (txt && stack.length > 0) {
        const cur = stack[stack.length - 1];
        cur.text = cur.text ? `${cur.text} ${txt}` : txt;
      }
      continue;
    }
    const isClose = Boolean(m[1]);
    const tag = m[2];
    const attrStr = m[3] ?? '';
    const isSelfClose = Boolean(m[4]);

    if (isClose) {
      const idx = stack.map((n) => n.tag).lastIndexOf(tag);
      if (idx === -1) {
        warnings.push(`Непарный закрывающий тег </${tag}>.`);
      } else {
        stack.length = idx;
      }
      continue;
    }

    nodeCount++;
    if (nodeCount > maxNodes) {
      warnings.push(`Дерево XML усечено до ${maxNodes} узлов.`);
      break;
    }

    const node: XmlNode = {
      tag,
      attrs: parseXmlAttrs(attrStr),
      text: '',
      children: [],
    };
    if (stack.length > 0) stack[stack.length - 1].children.push(node);
    else roots.push(node);
    if (!isSelfClose) stack.push(node);
  }

  return { roots, warnings, nodeCount };
}

function renderXmlOutline(nodes: XmlNode[], depth = 0, out: string[] = [], limit = 250): string[] {
  for (const n of nodes) {
    if (out.length >= limit) break;
    const indent = '  '.repeat(depth);
    const attrPairs = Object.entries(n.attrs).slice(0, 6);
    const attrText = attrPairs.length
      ? ' ' + attrPairs.map(([k, v]) => `\`${escapeMd(k)}="${escapeMd(v.slice(0, 48))}"\``).join(' ')
      : '';
    const textPreview = n.text ? `: ${escapeMd(n.text.slice(0, 90))}${n.text.length > 90 ? '…' : ''}` : '';
    out.push(`${indent}- **\`<${escapeMd(n.tag)}>\`**${attrText}${textPreview}`);
    if (n.children.length > 0 && depth < 6) {
      renderXmlOutline(n.children, depth + 1, out, limit);
    }
  }
  return out;
}

export function convertXmlToMarkdown(input: ConverterInput): ConverterOutput {
  const raw = input.text ?? '';
  const { roots, warnings, nodeCount } = parseXmlLite(raw);
  const fence = escapeFence(raw);
  const rootName = roots[0]?.tag || '—';

  const outline = roots.length > 0 ? renderXmlOutline(roots) : ['*Пустой или нераспознанный XML.*'];
  const out = new MdLines();
  out.push(`# ${input.fileName}`);
  out.push('');
  out.push(`> Формат: \`XML\` · Корневой тег: \`${escapeMd(rootName)}\` · Узлов: **${nodeCount}** · Размер: **${fmtSize(input.size)}**`);
  out.push('');
  out.push('## Структура документа');
  out.push('');
  // the outline is a summary of element positions: no per-line source mapping
  out.pushAll(outline);
  out.push('');
  out.push('## Исходный XML');
  out.push('');
  out.push(`${fence}xml`);
  if (raw.length > 24000) {
    // the slice keeps the leading lines verbatim: line j maps to source j+1
    const body = raw.slice(0, 24000);
    const bodyLines = body.split('\n');
    out.pushAll(bodyLines, bodyLines.map((_, j) => j + 1));
    out.push('… (усечено)');
  } else {
    const body = raw.trim();
    const bodyLines = body.split('\n');
    const trimOffset = leadingTrimLines(raw);
    out.pushAll(bodyLines, bodyLines.map((_, j) => trimOffset + j + 1));
  }
  out.push(fence);

  return {
    converterId: 'xml',
    title: input.fileName,
    summary: `XML · <${rootName}> · ${nodeCount} узл.`,
    markdown: out.markdown,
    warnings,
    truncated: raw.length > 24000 || nodeCount > 800,
    lineMap: out.unmapped ? undefined : out.lineMap,
  };
}

// ---------- 2. TOML / INI -> Structured Markdown ----------
interface ConfigSection {
  name: string;
  isArray: boolean;
  /** source line (1-based) of the section header, for the scroll-sync map */
  line: number;
  entries: Array<{ key: string; value: string; type: string; line: number }>;
}

function classifyConfigValue(raw: string): { value: string; type: string } {
  const s = raw.trim();
  if (/^(true|false)$/i.test(s)) return { value: s.toLowerCase(), type: 'bool' };
  if (/^[+-]?\d[\d_]*(\.\d[\d_]*)?([eE][+-]?\d+)?$/.test(s)) return { value: s, type: 'number' };
  if (/^\d{4}-\d{2}-\d{2}/.test(s)) return { value: s, type: 'date' };
  if (s.startsWith('[') && s.endsWith(']')) return { value: s, type: 'array' };
  if (s.startsWith('{') && s.endsWith('}')) return { value: s, type: 'table' };
  if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
    return { value: s.slice(1, -1), type: 'string' };
  }
  return { value: s, type: 'string' };
}

function stripInlineComment(line: string): string {
  let inQ: string | null = null;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (inQ) {
      if (ch === inQ && line[i - 1] !== '\\') inQ = null;
      continue;
    }
    if (ch === '"' || ch === "'") inQ = ch;
    else if (ch === '#' || (ch === ';' && i === 0)) return line.slice(0, i);
  }
  return line;
}

export function convertTomlIniToMarkdown(input: ConverterInput): ConverterOutput {
  const ext = (input.extension || fileExtension(input.fileName)).toLowerCase();
  const label = ext === '.toml' ? 'TOML' : 'INI';
  const raw = input.text ?? '';
  const sections: ConfigSection[] = [{ name: '(корень)', isArray: false, line: 0, entries: [] }];
  let current = sections[0];
  let totalKeys = 0;

  const rawLines = raw.replace(/^\uFEFF/, '').split(/\r?\n/);
  for (let li = 0; li < rawLines.length; li++) {
    const lineNo = li + 1;
    const line = stripInlineComment(rawLines[li]).trim();
    if (!line) continue;
    const arrMatch = line.match(/^\[\[([^\]]+)\]\]$/);
    if (arrMatch) {
      current = { name: arrMatch[1].trim(), isArray: true, line: lineNo, entries: [] };
      sections.push(current);
      continue;
    }
    const secMatch = line.match(/^\[([^\]]+)\]$/);
    if (secMatch) {
      current = { name: secMatch[1].trim(), isArray: false, line: lineNo, entries: [] };
      sections.push(current);
      continue;
    }
    const eq = line.indexOf('=');
    const colon = ext !== '.toml' ? line.indexOf(':') : -1;
    const sep = eq > 0 ? eq : colon;
    if (sep > 0) {
      const key = line.slice(0, sep).trim();
      const valRaw = line.slice(sep + 1).trim();
      const { value, type } = classifyConfigValue(valRaw);
      current.entries.push({ key, value, type, line: lineNo });
      totalKeys++;
    }
  }

  const nonEmpty = sections.filter((s) => s.entries.length > 0 || s.name !== '(корень)');
  const out = new MdLines();
  out.push(`# ${input.fileName}`);
  out.push('');
  out.push(`> Формат: \`${label}\` · Секций: **${nonEmpty.length}** · Параметров: **${totalKeys}** · Размер: **${fmtSize(input.size)}**`);
  out.push('');

  for (const sec of nonEmpty) {
    out.push(`## ${sec.isArray ? `\`[[${escapeMd(sec.name)}]]\`` : `\`[${escapeMd(sec.name)}]\``}`, sec.line);
    out.push('');
    if (sec.entries.length === 0) {
      out.push('*Пустая секция*', sec.line);
      out.push('');
      continue;
    }
    out.push('| Ключ | Тип | Значение |');
    out.push('| --- | --- | --- |');
    for (const e of sec.entries.slice(0, 200)) {
      out.push(`| \`${escapeMd(e.key)}\` | \`${e.type}\` | \`${escapeMd(e.value.slice(0, 120))}\` |`, e.line);
    }
    out.push('');
  }

  const fence = escapeFence(raw);
  out.push('## Исходный файл');
  out.push('');
  out.push(`${fence}${ext === '.toml' ? 'toml' : 'ini'}`);
  if (raw.length > 24000) {
    const body = raw.slice(0, 24000);
    const bodyLines = body.split('\n');
    out.pushAll(bodyLines, bodyLines.map((_, j) => j + 1));
    out.push('… (усечено)');
  } else {
    const body = raw.trim();
    const bodyLines = body.split('\n');
    const trimOffset = leadingTrimLines(raw);
    out.pushAll(bodyLines, bodyLines.map((_, j) => trimOffset + j + 1));
  }
  out.push(fence);

  return {
    converterId: 'toml-ini',
    title: input.fileName,
    summary: `${label} · ${nonEmpty.length} секц. · ${totalKeys} ключ.`,
    markdown: out.markdown,
    warnings: [],
    truncated: raw.length > 24000,
    lineMap: out.unmapped ? undefined : out.lineMap,
  };
}

// ---------- 3. Archives: .tar, .tar.gz, .tgz, .gz, .7z ----------
interface TarEntry {
  name: string;
  size: number;
  type: string;
  mtime: string;
  isDir: boolean;
}

function readTarString(buf: Uint8Array, start: number, len: number): string {
  let end = start;
  const max = Math.min(buf.length, start + len);
  while (end < max && buf[end] !== 0) end++;
  return new TextDecoder('utf-8', { fatal: false }).decode(buf.subarray(start, end)).trim();
}

function readTarOctal(buf: Uint8Array, start: number, len: number): number {
  const s = readTarString(buf, start, len).replace(/[^\d]/g, '');
  return s ? parseInt(s, 8) : 0;
}

function parseTarEntries(tarBytes: Uint8Array, maxEntries = 500): { entries: TarEntry[]; truncated: boolean } {
  const entries: TarEntry[] = [];
  let truncated = false;
  let offset = 0;

  while (offset + 512 <= tarBytes.length) {
    // End of archive: two 512-byte zero blocks
    let allZero = true;
    for (let i = 0; i < 512; i++) {
      if (tarBytes[offset + i] !== 0) {
        allZero = false;
        break;
      }
    }
    if (allZero) break;
    if (entries.length >= maxEntries) {
      truncated = true;
      break;
    }

    const name = readTarString(tarBytes, offset, 100);
    const size = readTarOctal(tarBytes, offset + 124, 12);
    const mtimeSec = readTarOctal(tarBytes, offset + 136, 12);
    const typeFlag = tarBytes[offset + 156];
    const prefix = readTarString(tarBytes, offset + 345, 155);
    const fullName = prefix ? `${prefix}/${name}` : name;
    const isDir = typeFlag === 0x35 || fullName.endsWith('/');
    const typeLabel =
      isDir ? 'папка'
        : typeFlag === 0x32 ? 'symlink'
          : typeFlag === 0x31 ? 'hardlink'
            : 'файл';
    const mtime = mtimeSec > 0 ? new Date(mtimeSec * 1000).toISOString().replace('T', ' ').slice(0, 16) : '—';

    if (fullName && typeFlag !== 0x4c && typeFlag !== 0x78 && typeFlag !== 0x67) {
      entries.push({ name: fullName, size, type: typeLabel, mtime, isDir });
    }
    const blocks = Math.ceil(size / 512);
    offset += 512 + blocks * 512;
  }

  return { entries, truncated };
}

function formatTarMarkdown(fileName: string, kind: string, size: number, tarBytes: Uint8Array, extraNote?: string): ConverterOutput {
  const { entries, truncated } = parseTarEntries(tarBytes, 500);
  const dirs = entries.filter((e) => e.isDir).length;
  const files = entries.length - dirs;
  const totalUncomp = entries.reduce((sum, e) => sum + e.size, 0);
  const warnings: string[] = [];
  if (truncated) warnings.push('Показаны первые 500 записей архива.');

  const lines = [
    `# ${fileName} — ${kind}`,
    '',
    `> Записей: **${entries.length}** (папок ${dirs} · файлов ${files}) · Несжато всего: **${fmtSize(totalUncomp)}** · Размер архива: **${fmtSize(size)}**`,
    '',
  ];
  if (extraNote) lines.push(`> ${extraNote}`, '');

  if (entries.length === 0) {
    lines.push('*В архиве не найдено TAR-записей.*');
  } else {
    lines.push(
      '| Имя | Тип | Размер | Дата |',
      '| --- | --- | ---: | --- |',
      ...entries.map((e) => `| \`${escapeMd(e.name)}\` | ${e.type} | ${e.isDir ? '—' : fmtSize(e.size)} | ${e.mtime} |`),
    );
  }

  return {
    converterId: 'archive-list',
    title: fileName,
    summary: `${kind} · ${files} файл(ов)`,
    markdown: lines.join('\n'),
    warnings,
    truncated,
    totalSize: size,
  };
}

function convert7zHeader(input: ConverterInput): ConverterOutput {
  const bytes = input.bytes ?? new Uint8Array();
  const is7z =
    bytes.length >= 32 &&
    bytes[0] === 0x37 && bytes[1] === 0x7a && bytes[2] === 0xbc &&
    bytes[3] === 0xaf && bytes[4] === 0x27 && bytes[5] === 0x1c;

  if (!is7z) {
    return {
      converterId: 'archive-list',
      title: input.fileName,
      summary: 'Некорректная сигнатура 7z',
      markdown: `# ${input.fileName}\n\n> Файл не содержит сигнатуры 7z (\`37 7A BC AF 27 1C\`). Откройте Hex-дамп.`,
      warnings: ['Invalid 7z signature'],
    };
  }

  const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const major = bytes[6];
  const minor = bytes[7];
  const startHeaderCrc = dv.getUint32(8, true);
  const nextHeaderOffset = Number(dv.getBigUint64(12, true));
  const nextHeaderSize = Number(dv.getBigUint64(20, true));
  const nextHeaderCrc = dv.getUint32(28, true);

  return {
    converterId: 'archive-list',
    title: input.fileName,
    summary: `7z v${major}.${minor} · ${fmtSize(input.size)}`,
    markdown: [
      `# ${input.fileName} — Архив 7-Zip`,
      '',
      '| Параметр | Значение |',
      '| --- | --- |',
      `| Версия формата | \`${major}.${minor}\` |`,
      `| Размер архива | ${fmtSize(input.size)} |`,
      `| CRC заголовка | \`0x${startHeaderCrc.toString(16).toUpperCase().padStart(8, '0')}\` |`,
      `| Смещение Next Header | \`${nextHeaderOffset + 32}\` байт |`,
      `| Размер Next Header | ${fmtSize(nextHeaderSize)} |`,
      `| CRC Next Header | \`0x${nextHeaderCrc.toString(16).toUpperCase().padStart(8, '0')}\` |`,
      '',
      '> Архивы `.7z` используют сжатие LZMA/LZMA2 — полный список файлов доступен через внешний архиватор; здесь отображён заголовок контейнера.',
    ].join('\n'),
    warnings: [],
    totalSize: input.size,
  };
}

export function convertArchiveToMarkdown(input: ConverterInput): ConverterOutput {
  const lower = input.fileName.toLowerCase();
  const ext = (input.extension || fileExtension(input.fileName)).toLowerCase();
  const bytes = input.bytes ?? new Uint8Array();

  if (ext === '.7z') return convert7zHeader(input);
  if (ext === '.tar') {
    return formatTarMarkdown(input.fileName, 'TAR-архив', input.size, bytes);
  }

  // .gz / .tgz / .tar.gz
  const isTarGz = lower.endsWith('.tar.gz') || ext === '.tgz';
  if (bytes.length >= 2 && bytes[0] === 0x1f && bytes[1] === 0x8b) {
    try {
      const inflated = gunzipSync(bytes);
      // Detect TAR magic "ustar" at offset 257 or explicit .tar.gz/.tgz extension
      const hasUstar =
        inflated.length > 262 &&
        String.fromCharCode(...inflated.subarray(257, 262)) === 'ustar';
      if (isTarGz || hasUstar) {
        return formatTarMarkdown(
          input.fileName,
          'TAR.GZ-архив',
          input.size,
          inflated,
          `Распакованный поток: **${fmtSize(inflated.length)}**.`,
        );
      }
      const preview = new TextDecoder('utf-8', { fatal: false }).decode(inflated.subarray(0, 8000));
      const looksText = !/[\x00-\x08\x0e-\x1f]/.test(preview.slice(0, 512));
      const fence = escapeFence(preview);
      return {
        converterId: 'archive-list',
        title: input.fileName,
        summary: `GZIP · ${fmtSize(inflated.length)}`,
        markdown: [
          `# ${input.fileName} — GZIP`,
          '',
          `> Сжатый размер: **${fmtSize(input.size)}** · Распакованный: **${fmtSize(inflated.length)}**`,
          '',
          ...(looksText
            ? ['## Превью содержимого', '', `${fence}text`, preview, fence]
            : ['*Бинарные данные внутри GZIP-потока.*']),
        ].join('\n'),
        warnings: [],
        truncated: inflated.length > 8000,
        totalSize: input.size,
      };
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      return {
        converterId: 'archive-list',
        title: input.fileName,
        summary: 'Ошибка распаковки GZIP',
        markdown: `# ${input.fileName}\n\n> Не удалось распаковать GZIP-поток: \`${escapeMd(msg)}\``,
        warnings: [msg],
      };
    }
  }

  return {
    converterId: 'archive-list',
    title: input.fileName,
    summary: 'Неизвестный формат архива',
    markdown: `# ${input.fileName}\n\n> Сигнатура архива не распознана. Переключитесь на **Hex-дамп**.`,
    warnings: ['Unknown archive signature'],
  };
}

// ---------- 4. SQLite3 binary schema & row preview ----------
const SQLITE_MAGIC = 'SQLite format 3\0';

function readSqliteVarint(buf: Uint8Array, offset: number): { value: number; next: number } {
  let value = 0;
  let i = 0;
  while (i < 9 && offset + i < buf.length) {
    const b = buf[offset + i];
    if (i === 8) {
      value = value * 256 + b;
      return { value, next: offset + i + 1 };
    }
    value = value * 128 + (b & 0x7f);
    if ((b & 0x80) === 0) return { value, next: offset + i + 1 };
    i++;
  }
  return { value, next: offset + i };
}

function readSqliteSerialValue(
  buf: Uint8Array,
  serial: number,
  pos: number,
  dv: DataView,
): { text: string; next: number } {
  if (serial === 0) return { text: 'NULL', next: pos };
  if (serial === 1) return { text: String(pos < buf.length ? dv.getInt8(pos) : 0), next: pos + 1 };
  if (serial === 2) return { text: String(pos + 2 <= buf.length ? dv.getInt16(pos, false) : 0), next: pos + 2 };
  if (serial === 3) {
    if (pos + 3 > buf.length) return { text: '0', next: pos + 3 };
    let v = (buf[pos] << 16) | (buf[pos + 1] << 8) | buf[pos + 2];
    if (v & 0x800000) v -= 0x1000000;
    return { text: String(v), next: pos + 3 };
  }
  if (serial === 4) return { text: String(pos + 4 <= buf.length ? dv.getInt32(pos, false) : 0), next: pos + 4 };
  if (serial === 5) {
    if (pos + 6 > buf.length) return { text: '0', next: pos + 6 };
    const hi = dv.getInt16(pos, false);
    const lo = dv.getUint32(pos + 2, false);
    return { text: String(hi * 4294967296 + lo), next: pos + 6 };
  }
  if (serial === 6) {
    return { text: pos + 8 <= buf.length ? dv.getBigInt64(pos, false).toString() : '0', next: pos + 8 };
  }
  if (serial === 7) {
    return { text: pos + 8 <= buf.length ? String(dv.getFloat64(pos, false)) : '0', next: pos + 8 };
  }
  if (serial === 8) return { text: '0', next: pos };
  if (serial === 9) return { text: '1', next: pos };
  if (serial >= 12 && serial % 2 === 0) {
    const len = (serial - 12) / 2;
    return { text: `<BLOB ${len} B>`, next: pos + len };
  }
  if (serial >= 13 && serial % 2 === 1) {
    const len = (serial - 13) / 2;
    const end = Math.min(buf.length, pos + len);
    const str = new TextDecoder('utf-8', { fatal: false }).decode(buf.subarray(pos, end));
    return { text: str, next: pos + len };
  }
  return { text: '', next: pos };
}

function readSqliteTableRows(
  bytes: Uint8Array,
  pageSize: number,
  rootPage: number,
  maxRows: number,
  visited = new Set<number>(),
): string[][] {
  if (rootPage < 1 || visited.has(rootPage)) return [];
  visited.add(rootPage);
  const pageStart = (rootPage - 1) * pageSize;
  const headerOff = rootPage === 1 ? pageStart + 100 : pageStart;
  if (headerOff + 8 > bytes.length) return [];

  const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const pageType = bytes[headerOff];
  const cellCount = dv.getUint16(headerOff + 3, false);

  if (pageType === 0x05) {
    // Interior table B-tree page
    if (headerOff + 12 > bytes.length) return [];
    const rows: string[][] = [];
    const ptrBase = headerOff + 12;
    for (let i = 0; i < cellCount && rows.length < maxRows; i++) {
      if (ptrBase + i * 2 + 2 > bytes.length) break;
      const cellOff = pageStart + dv.getUint16(ptrBase + i * 2, false);
      if (cellOff + 4 > bytes.length) continue;
      const leftChild = dv.getUint32(cellOff, false);
      rows.push(...readSqliteTableRows(bytes, pageSize, leftChild, maxRows - rows.length, visited));
    }
    if (rows.length < maxRows) {
      const rightChild = dv.getUint32(headerOff + 8, false);
      rows.push(...readSqliteTableRows(bytes, pageSize, rightChild, maxRows - rows.length, visited));
    }
    return rows;
  }

  if (pageType !== 0x0d) return []; // Only leaf table B-tree pages carry row payloads

  const rows: string[][] = [];
  const ptrBase = headerOff + 8;
  for (let i = 0; i < cellCount && rows.length < maxRows; i++) {
    if (ptrBase + i * 2 + 2 > bytes.length) break;
    const cellOff = pageStart + dv.getUint16(ptrBase + i * 2, false);
    if (cellOff >= bytes.length) continue;
    const payloadInfo = readSqliteVarint(bytes, cellOff);
    const rowIdInfo = readSqliteVarint(bytes, payloadInfo.next);
    const recStart = rowIdInfo.next;
    const hdrSizeInfo = readSqliteVarint(bytes, recStart);
    const hdrEnd = Math.min(bytes.length, recStart + hdrSizeInfo.value);

    const serials: number[] = [];
    let sp = hdrSizeInfo.next;
    while (sp < hdrEnd && serials.length < 64) {
      const s = readSqliteVarint(bytes, sp);
      serials.push(s.value);
      sp = s.next;
    }

    const row: string[] = [];
    let vp = hdrEnd;
    for (const serial of serials) {
      const val = readSqliteSerialValue(bytes, serial, vp, dv);
      row.push(val.text);
      vp = val.next;
      if (vp > bytes.length + 1024) break;
    }
    rows.push(row);
  }
  return rows;
}

function parseSqlColumnNames(createSql: string): string[] {
  const open = createSql.indexOf('(');
  const close = createSql.lastIndexOf(')');
  if (open < 0 || close <= open) return [];
  const inner = createSql.slice(open + 1, close);
  const cols: string[] = [];
  let depth = 0;
  let cur = '';
  for (let i = 0; i < inner.length; i++) {
    const ch = inner[i];
    if (ch === '(') depth++;
    else if (ch === ')' && depth > 0) depth--;
    else if (ch === ',' && depth === 0) {
      cols.push(cur.trim());
      cur = '';
      continue;
    }
    cur += ch;
  }
  if (cur.trim()) cols.push(cur.trim());
  return cols
    .filter((c) => !/^(PRIMARY|FOREIGN|UNIQUE|CHECK|CONSTRAINT)\b/i.test(c))
    .map((c) => {
      const m = c.match(/^["`[\]]?([^"`[\]\s]+)["`[\]]?/);
      return m ? m[1] : c.split(/\s+/)[0];
    });
}

export function convertSqliteToMarkdown(input: ConverterInput): ConverterOutput {
  const bytes = input.bytes ?? new Uint8Array();
  const headerStr = bytes.length >= 16 ? String.fromCharCode(...bytes.subarray(0, 16)) : '';
  if (bytes.length < 100 || headerStr !== SQLITE_MAGIC) {
    return {
      converterId: 'sqlite-dump',
      title: input.fileName,
      summary: 'Некорректная сигнатура SQLite3',
      markdown: `# ${input.fileName}\n\n> Файл не начинается с сигнатуры \`SQLite format 3\\0\`. Переключитесь на **Hex-дамп**.`,
      warnings: ['Invalid SQLite3 magic header'],
    };
  }

  const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const rawPageSize = dv.getUint16(16, false);
  const pageSize = rawPageSize === 1 ? 65536 : rawPageSize;
  const dbPages = dv.getUint32(28, false);
  const encodingCode = dv.getUint32(56, false);
  const encoding = encodingCode === 1 ? 'UTF-8' : encodingCode === 2 ? 'UTF-16le' : encodingCode === 3 ? 'UTF-16be' : `#${encodingCode}`;

  const schemaRows = readSqliteTableRows(bytes, pageSize, 1, 200);
  const objects = schemaRows
    .map((r) => ({
      type: r[0] ?? '',
      name: r[1] ?? '',
      tblName: r[2] ?? '',
      rootPage: Number(r[3] ?? 0),
      sql: r[4] ?? '',
    }))
    .filter((o) => o.type && o.name);

  const tables = objects.filter((o) => o.type === 'table' && !o.name.startsWith('sqlite_'));
  const indexes = objects.filter((o) => o.type === 'index');
  const views = objects.filter((o) => o.type === 'view');

  const lines: string[] = [
    `# ${input.fileName} — SQLite3`,
    '',
    `> Размер страницы: **${pageSize} B** · Страниц: **${dbPages}** · Кодировка: \`${encoding}\` · Таблиц: **${tables.length}** · Индексов: **${indexes.length}** · Размер файла: **${fmtSize(input.size)}**`,
    '',
  ];

  if (tables.length === 0) {
    lines.push('*Пользовательских таблиц не найдено (или данные за пределами загруженного буфера).*');
  } else {
    lines.push('## Схема базы данных', '', '| Объект | Тип | Корневая стр. |', '| --- | --- | ---: |');
    for (const o of objects.filter((x) => !x.name.startsWith('sqlite_'))) {
      lines.push(`| \`${escapeMd(o.name)}\` | ${o.type} | ${o.rootPage || '—'} |`);
    }
    lines.push('');

    for (const tbl of tables.slice(0, 12)) {
      lines.push(`## Таблица \`${escapeMd(tbl.name)}\``, '');
      if (tbl.sql) {
        const fence = escapeFence(tbl.sql);
        lines.push(`${fence}sql`, tbl.sql.trim(), fence, '');
      }
      const cols = parseSqlColumnNames(tbl.sql);
      const sampleRows = tbl.rootPage > 0 ? readSqliteTableRows(bytes, pageSize, tbl.rootPage, 25) : [];
      if (sampleRows.length > 0) {
        const colCount = Math.max(cols.length, ...sampleRows.map((r) => r.length));
        const headers = Array.from({ length: colCount }, (_, i) => escapeMd(cols[i] || `col_${i + 1}`));
        lines.push(
          `| ${headers.join(' | ')} |`,
          `| ${headers.map(() => '---').join(' | ')} |`,
          ...sampleRows.map(
            (r) =>
              `| ${Array.from({ length: colCount }, (_, i) => escapeMd((r[i] ?? '').slice(0, 80))).join(' | ')} |`,
          ),
          '',
        );
      } else {
        lines.push('*Таблица пуста или расположена вне загруженного фрагмента.*', '');
      }
    }
  }

  return {
    converterId: 'sqlite-dump',
    title: input.fileName,
    summary: `SQLite3 · ${tables.length} табл. · ${views.length} view`,
    markdown: lines.join('\n'),
    warnings: bytes.length < input.size ? ['Файл прочитан не полностью; часть таблиц может быть недоступна.'] : [],
    totalSize: input.size,
  };
}

// ---------- 5. PDF metadata summary ----------
export function convertPdfMetaToMarkdown(input: ConverterInput): ConverterOutput {
  const bytes = input.bytes ?? new Uint8Array();
  const sample = new TextDecoder('latin1').decode(bytes.subarray(0, Math.min(bytes.length, 512 * 1024)));
  const versionMatch = sample.match(/^%PDF-(\d+\.\d+)/);
  const version = versionMatch ? versionMatch[1] : '?';
  const pageMatches = sample.match(/\/Type\s*\/Page\b(?!s)/g);
  const approxPages = pageMatches ? pageMatches.length : 0;

  const extractInfo = (key: string): string => {
    const re = new RegExp(`/${key}\\s*\\(([^()]{0,200})\\)`);
    const m = sample.match(re);
    return m ? m[1].replace(/\\([()\\])/g, '$1').trim() : '';
  };

  const title = extractInfo('Title');
  const author = extractInfo('Author');
  const creator = extractInfo('Creator');
  const producer = extractInfo('Producer');

  const lines: string[] = [
    `# ${input.fileName} — PDF`,
    '',
    '| Параметр | Значение |',
    '| --- | --- |',
    `| Версия PDF | \`${version}\` |`,
    `| Размер файла | ${fmtSize(input.size)} |`,
  ];
  if (approxPages > 0) lines.push(`| Страниц (оценка) | ~${approxPages} |`);
  if (title) lines.push(`| Заголовок | ${escapeMd(title)} |`);
  if (author) lines.push(`| Автор | ${escapeMd(author)} |`);
  if (creator) lines.push(`| Creator | ${escapeMd(creator)} |`);
  if (producer) lines.push(`| Producer | ${escapeMd(producer)} |`);

  return {
    converterId: 'pdf-preview',
    title: input.fileName,
    summary: `PDF ${version}${approxPages ? ` · ~${approxPages} стр.` : ''} · ${fmtSize(input.size)}`,
    markdown: lines.join('\n'),
    warnings: [],
    totalSize: input.size,
  };
}

// ---------- LaTeX (.tex) -> Markdown ----------
// The preview renders the result as Markdown with KaTeX, so headings, lists and
// math become their Markdown counterparts and formulas render natively.
// Structural arguments are matched with brace counting (they may nest), and
// verbatim-style environments are captured first as fenced code so their content
// survives comment stripping and inline formatting untouched.

const LATEX_MAX_OUTPUT = 200_000;

const LATEX_HEADINGS: Record<string, number> = {
  part: 1,
  chapter: 1,
  section: 2,
  subsection: 3,
  subsubsection: 4,
  paragraph: 5,
  subparagraph: 6,
};

// the balanced {…} argument starting at `from` (which must point at the opening
// brace); escaped braces (\{ \}) do not count
function latexBraceArg(text: string, from: number): { content: string; end: number } | null {
  if (text[from] !== '{') return null;
  let depth = 0;
  for (let i = from; i < text.length; i++) {
    const ch = text[i];
    if (ch === '\\') {
      i++;
      continue;
    }
    if (ch === '{') depth++;
    else if (ch === '}') {
      depth--;
      if (depth === 0) return { content: text.slice(from + 1, i), end: i + 1 };
    }
  }
  return null;
}

// replace `\cmd …{arg}` occurrences: the balanced argument is consumed with the
// match, fmt receives its content (and the match, for name-dependent output)
function latexReplaceBraced(s: string, re: RegExp, fmt: (content: string, match: string) => string): string {
  // the scanner advances lastIndex itself, so the pattern must be global;
  // without the flag exec restarts at 0 forever (infinite loop)
  const gre = re.global ? re : new RegExp(re.source, `${re.flags}g`);
  let out = '';
  let i = 0;
  gre.lastIndex = 0;
  let m: RegExpExecArray | null;
  while ((m = gre.exec(s))) {
    out += s.slice(i, m.index);
    const arg = latexBraceArg(s, m.index + m[0].length);
    if (!arg) {
      out += m[0];
      i = m.index + m[0].length;
      gre.lastIndex = i;
      continue;
    }
    out += fmt(arg.content, m[0]);
    i = arg.end;
    gre.lastIndex = i;
  }
  out += s.slice(i);
  return out;
}

// consume a run of balanced {…} and optional […] argument tokens starting at
// `from`; returns the index after the last consumed token
function latexSkipArgRun(s: string, from: number): number {
  let i = from;
  for (;;) {
    while (i < s.length && /\s/.test(s[i])) i++;
    const ch = s[i];
    if (ch === '[') {
      const close = s.indexOf(']', i);
      if (close === -1) return i;
      i = close + 1;
    } else if (ch === '{') {
      const arg = latexBraceArg(s, i);
      if (!arg) return i;
      i = arg.end;
    } else {
      return i;
    }
  }
}

function latexEscapeRe(name: string): string {
  return name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// collect \newcommand-style definitions: name -> parameter count and body
function latexCollectMacros(src: string): Map<string, { params: number; body: string }> {
  const macros = new Map<string, { params: number; body: string }>();
  const re = /\\(?:new|renew|provide)command(?![a-zA-Z])\s*\*?\s*/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(src))) {
    const start = m.index + m[0].length;
    const nameArg = latexBraceArg(src, start);
    if (!nameArg) {
      re.lastIndex = start;
      continue;
    }
    let j = nameArg.end;
    let params = 0;
    while (j < src.length && /\s/.test(src[j])) j++;
    if (src[j] === '[') {
      const close = src.indexOf(']', j);
      if (close !== -1) {
        params = parseInt(src.slice(j + 1, close), 10) || 0;
        j = close + 1;
      }
    }
    const bodyArg = latexBraceArg(src, j);
    const name = nameArg.content.trim();
    if (bodyArg && name.startsWith('\\')) macros.set(name, { params, body: bodyArg.content });
    re.lastIndex = bodyArg ? bodyArg.end : nameArg.end;
  }
  return macros;
}

// remove `\cmd` together with its whole argument run: definitions and setup
// commands carry {…}/[…] tokens in any order (\newcommand{\x}[1]{…},
// \newtheorem{a}{b}[section]) that must not leak into the preview
function latexStripCommand(s: string, re: RegExp): string {
  const gre = re.global ? re : new RegExp(re.source, `${re.flags}g`);
  let out = '';
  let i = 0;
  let m: RegExpExecArray | null;
  while ((m = gre.exec(s))) {
    out += s.slice(i, m.index);
    i = latexSkipArgRun(s, m.index + m[0].length);
    gre.lastIndex = i;
  }
  out += s.slice(i);
  return out;
}

// the body of `\begin{env}…\end{env}` starting after the opening tag, with
// nesting counted; null when the environment is never closed
function latexMatchEnv(text: string, bodyStart: number, env: string): { body: string; end: number } | null {
  // env may contain `*` (align*, equation*…): escape regex metacharacters
  const safe = env.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp(`\\\\(?:begin|end)\\{${safe}\\}`, 'g');
  re.lastIndex = bodyStart;
  let depth = 1;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m[0].startsWith('\\end')) {
      depth--;
      if (depth === 0) return { body: text.slice(bodyStart, m.index), end: m.index + m[0].length };
    } else {
      depth++;
    }
  }
  return null;
}

function latexSplitItems(body: string): string[] {
  const idxs: number[] = [];
  const re = /\\item\b/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(body))) idxs.push(m.index);
  if (idxs.length === 0) {
    const trimmed = body.trim();
    return trimmed ? [trimmed] : [];
  }
  const items: string[] = [];
  for (let i = 0; i < idxs.length; i++) {
    const end = i + 1 < idxs.length ? idxs[i + 1] : body.length;
    items.push(body.slice(idxs[i] + 5, end).replace(/^\s*\n/, ''));
  }
  return items;
}

// inline LaTeX -> inline Markdown (kept language-neutral; the preview renders
// the $…$ / $$…$$ math with KaTeX)
function latexInline(s: string): string {
  let out = s;
  out = out.replace(/\\\(\s*([\s\S]*?)\s*\\\)/g, (_m, inner: string) => `$${inner.trim()}$`);
  // display math: keep the indentation of the source line — a column-0 fence
  // inside a list item breaks the markdown structure (the formula drops out
  // of the item and the next fence swallows prose into a bogus math block)
  out = out.replace(/(^|\n)([ \t]*)\\\[([\s\S]*?)\\\]/g, (_m, nl: string, indent: string, inner: string) => {
    const body = inner
      .split('\n')
      .map((line) => indent + line.trim())
      .join('\n');
    return `${nl}${indent}$$\n${body}\n${indent}$$`;
  });
  out = out.replace(/\\\[([\s\S]*?)\\\]/g, (_m, inner: string) => `$$\n${inner.trim()}\n$$`);
  // protect math spans: escaped braces, $ and commands inside math must survive
  // the inline formatting untouched
  const math: string[] = [];
  out = out.replace(/\$\$[\s\S]*?\$\$|\$[^$\n]+\$/g, (m) => {
    math.push(m);
    return `\u0000M${math.length - 1}\u0000`;
  });
  out = latexReplaceBraced(out, /\\textbf(?![a-zA-Z])\s*/, (c) => `**${c}**`);
  out = latexReplaceBraced(out, /\\textit(?![a-zA-Z])\s*/, (c) => `*${c}*`);
  out = latexReplaceBraced(out, /\\emph(?![a-zA-Z])\s*/, (c) => `*${c}*`);
  // \text outside math keeps its content verbatim
  out = latexReplaceBraced(out, /\\text(?![a-zA-Z])\s*/, (c) => c);
  // inverse of the exporter's glyph mapping: show the original markers
  out = out.replace(/\\textcircled\{\\scriptsize\\textbullet\}/g, '◐');
  out = out.replace(/\\textbullet/g, '●');
  out = out.replace(/\\qedsymbol/g, '∎');
  out = out.replace(/\\blacksquare/g, '■');
  out = out.replace(/---/g, '—').replace(/--/g, '–');
  out = out.replace(/``/g, '«').replace(/''/g, '»');
  out = out.replace(/\\(?:dots|ldots|cdots)/g, '…');
  out = out.replace(/\\label\{[^}]*\}/g, '');
  out = out.replace(/\\(?:cite|citep|citet|parencite|footcite)\{([^}]*)\}/g, (_m, keys: string) => `[${keys}]`);
  out = out.replace(/\\(?:ref|eqref|autoref|pageref)\{([^}]*)\}/g, (_m, key: string) => key);
  out = out.replace(/\\footnote\{([^}]*)\}/g, (_m, note: string) => ` (${note})`);
  out = out.replace(/\\([%$&#_{}])/g, '$1');
  out = out.replace(/~/g, ' ');
  out = out.replace(/\u0000M(\d+)\u0000/g, (_m, idx: string) => math[Number(idx)] ?? '');
  return out.trim();
}

// one pass over the known environments; unknown ones stay verbatim so nothing
// is silently lost
function convertLatexEnvs(src: string, depth: number): string {
  let out = '';
  let i = 0;
  const beginRe = /\\begin\{([a-zA-Z*]+)\}/g;
  let m: RegExpExecArray | null;
  while ((m = beginRe.exec(src))) {
    out += src.slice(i, m.index);
    const env = m[1];
    const match = latexMatchEnv(src, m.index + m[0].length, env);
    if (!match) {
      out += m[0];
      i = m.index + m[0].length;
      beginRe.lastIndex = i;
      continue;
    }
    out += renderLatexEnv(env, match.body, depth);
    i = match.end;
    beginRe.lastIndex = i;
  }
  out += src.slice(i);
  return out;
}

function renderLatexEnv(env: string, body: string, depth: number): string {
  const indent = '  '.repeat(depth);
  switch (env) {
    case 'itemize':
      return latexSplitItems(body)
        .map((it) => `${indent}- ${convertLatexEnvs(latexInline(it), depth + 1)}`)
        .join('\n');
    case 'enumerate':
      return latexSplitItems(body)
        .map((it, idx) => `${indent}${idx + 1}. ${convertLatexEnvs(latexInline(it), depth + 1)}`)
        .join('\n');
    case 'description':
      return latexSplitItems(body)
        .map((it) => {
          const dm = it.match(/^\s*\[([^\]]*)\]\s*/);
          if (dm) {
            return `${indent}- **${dm[1].trim()}**: ${convertLatexEnvs(latexInline(it.slice(dm[0].length)), depth + 1)}`;
          }
          return `${indent}- ${convertLatexEnvs(latexInline(it), depth + 1)}`;
        })
        .join('\n');
    case 'equation':
    case 'equation*':
    case 'gather':
    case 'gather*':
    case 'displaymath':
    case 'multline':
    case 'multline*':
    case 'align':
    case 'align*':
      return `$$\n${body.trim()}\n$$`;
    case 'cases':
    case 'cases*':
    case 'dcases':
    case 'dcases*':
    case 'rcases':
    case 'rcases*':
    case 'array':
    case 'matrix':
    case 'pmatrix':
    case 'bmatrix':
    case 'Bmatrix':
    case 'vmatrix':
    case 'Vmatrix':
    case 'smallmatrix':
    case 'aligned':
    case 'alignedat':
    case 'split':
    case 'subarray':
      // KaTeX renders these natively: keep the environment intact so the `&`
      // alignment and `\\` row breaks stay inside a math block — flattening
      // them leaves bare `&`/`\\` that KaTeX rejects
      return `\\begin{${env}}${body}\\end{${env}}`;
    default:
      // figure/table/quote/proof/…: keep the content, drop the markers
      return convertLatexEnvs(body, depth);
  }
}

export function convertLatexToMarkdown(input: ConverterInput): ConverterOutput {
  const warnings: string[] = [];
  // exporters occasionally embed stray NUL markers in .tex sources: drop them
  // so the preview renders clean text
  const text = (input.text ?? '').replaceAll('\u0000', '');
  if (!text.trim()) {
    return {
      converterId: 'latex-text',
      title: input.fileName,
      summary: 'LaTeX · пустой исходник',
      markdown: '',
      warnings: [
        input.size > 0
          ? `Исходник не читается: файл ${fmtSize(input.size)}, но текст пуст — проверьте кодировку или откройте редактором.`
          : 'Файл пуст.',
      ],
      totalSize: input.size,
    };
  }

  // 1. verbatim-style environments become fenced code first: their content must
  //    survive comment stripping and inline formatting untouched
  const codeBlocks: string[] = [];
  let work = text.replace(
    /\\begin\{(verbatim|lstlisting)\}(\[[^\]]*\])?([\s\S]*?)\\end\{\1\}|\\begin\{minted\}(\[[^\]]*\])?\{[^}]*\}([\s\S]*?)\\end\{minted\}/g,
    (m, env1: string | undefined, _opt1: string | undefined, body1: string | undefined, _opt2: string | undefined, _lang: string | undefined, body2: string | undefined) => {
      const body = env1 !== undefined ? body1 ?? '' : body2 ?? '';
      const fence = escapeFence(body);
      const idx = codeBlocks.push(`${fence}\n${body.replace(/\s+$/, '')}\n${fence}`) - 1;
      void m;
      return `\u0000CODE${idx}\u0000`;
    },
  );

  // 2. comments (an unescaped % to the end of the line)
  work = work.replace(/(?<!\\)%.*$/gm, '');

  // 3. preamble and no-content commands (user macros are collected first so
  // their uses can be expanded after the definitions are dropped)
  const macros = latexCollectMacros(work);
  work = latexReplaceBraced(work, /\\(?:documentclass|usepackage|input|include|bibliography|bibliographystyle|graphicspath)(?![a-zA-Z])(?:\[[^\]]*\])?\s*/, () => '');
  work = latexReplaceBraced(work, /\\(?:title|author|date)(?![a-zA-Z])(?:\[[^\]]*\])?\s*/, () => '');
  work = work.replace(/\\begin\{document\}|\\end\{document\}/g, '');
  work = work.replace(/\\(?:maketitle|tableofcontents|newpage|clearpage|centering|normalsize|small|large|Large|raggedright|frenchspacing|medskip|bigskip|smallskip|hrule|vfill|hfill|noindent)(?![a-zA-Z])/g, '');
  // engine conditionals and font selection from the exporter preamble carry no content
  work = latexStripCommand(work, /\\set(?:main|sans|mono)font(?![a-zA-Z])\s*/);
  work = work.replace(/\\(?:ifluatex|ifxetex|ifpdf|iftrue|iffalse|else|fi)(?![a-zA-Z])/g, '');
  // command definitions consume their arguments so the body stays clean
  work = latexStripCommand(work, /\\(?:new|renew|provide)command(?![a-zA-Z])\s*\*?\s*/);
  work = latexReplaceBraced(work, /\\def(?![a-zA-Z])\s*\\[a-zA-Z@]+\s*/, () => '');
  work = latexStripCommand(work, /\\DeclareMathOperator(?![a-zA-Z])\s*/);
  // package setup commands carry options, never content
  work = latexStripCommand(
    work,
    /\\(?:pgfplotsset|theoremstyle|newtheorem|setlength|setcounter|addtocounter|hypersetup|AtBeginDocument|AtEndDocument|PassOptionsToPackage|RequirePackage|DeclareOption|vspace|hspace|includegraphics|setstretch)(?![a-zA-Z])\s*/,
  );

  // 4. headings with brace-matched arguments
  work = latexReplaceBraced(
    work,
    /\\(part|chapter|section|subsection|subsubsection|paragraph|subparagraph)(?![a-zA-Z])\*?\s*(?:\[[^\]]*\])?\s*/,
    (content, match) => {
      const name = /\\([a-z]+)/.exec(match)?.[1] ?? 'section';
      return `${'#'.repeat(LATEX_HEADINGS[name] ?? 2)} ${content.trim()}`;
    },
  );

  // 4b. expand user macros: zero-parameter ones inline, one-parameter ones
  // with their argument substituted into #1; the body stays LaTeX so math
  // contexts render through KaTeX
  for (const [name, def] of macros) {
    const nameRe = latexEscapeRe(name);
    if (def.params === 0) {
      // function replacement: macro bodies may contain $ patterns
      work = work.replace(new RegExp(`${nameRe}(?![a-zA-Z])`, 'g'), () => def.body);
    } else if (def.params === 1) {
      work = latexReplaceBraced(work, new RegExp(`${nameRe}(?![a-zA-Z])\\s*`), (c) => def.body.replaceAll('#1', c));
    }
  }

  // 5. environments (lists, math, …), then inline formatting
  work = convertLatexEnvs(work, 0);
  work = latexInline(work);

  // 6. truncation guard, then restore the fenced code blocks
  let truncated = false;
  if (work.length > LATEX_MAX_OUTPUT) {
    work = work.slice(0, LATEX_MAX_OUTPUT);
    truncated = true;
    warnings.push('Превью усечено до 200 КБ — откройте исходник для полного текста.');
  }
  const markdown = work.replace(/\u0000CODE(\d+)\u0000/g, (_m, idx: string) => codeBlocks[Number(idx)] ?? '');

  const headingCount = (markdown.match(/^#{1,6} /gm) ?? []).length;
  const mathCount = Math.floor((markdown.match(/\$/g) ?? []).length / 2);
  return {
    converterId: 'latex-text',
    title: input.fileName,
    summary: `LaTeX · ${headingCount} заголовков · ${mathCount} формул · ${fmtSize(input.size)}`,
    markdown,
    warnings,
    truncated,
    totalSize: input.size,
  };
}
