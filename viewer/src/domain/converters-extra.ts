import { gunzipSync } from 'fflate';
import { fileExtension, formatFileSize } from './file-types';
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
  const lines = [
    `# ${input.fileName}`,
    '',
    `> Формат: \`XML\` · Корневой тег: \`${escapeMd(rootName)}\` · Узлов: **${nodeCount}** · Размер: **${fmtSize(input.size)}**`,
    '',
    '## Структура документа',
    '',
    ...outline,
    '',
    '## Исходный XML',
    '',
    `${fence}xml`,
    raw.length > 24000 ? raw.slice(0, 24000) + '\n… (усечено)' : raw.trim(),
    fence,
  ];

  return {
    converterId: 'xml',
    title: input.fileName,
    summary: `XML · <${rootName}> · ${nodeCount} узл.`,
    markdown: lines.join('\n'),
    warnings,
    truncated: raw.length > 24000 || nodeCount > 800,
  };
}

// ---------- 2. TOML / INI -> Structured Markdown ----------
interface ConfigSection {
  name: string;
  isArray: boolean;
  entries: Array<{ key: string; value: string; type: string }>;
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
  const sections: ConfigSection[] = [{ name: '(корень)', isArray: false, entries: [] }];
  let current = sections[0];
  let totalKeys = 0;

  for (const rawLine of raw.replace(/^\uFEFF/, '').split(/\r?\n/)) {
    const line = stripInlineComment(rawLine).trim();
    if (!line) continue;
    const arrMatch = line.match(/^\[\[([^\]]+)\]\]$/);
    if (arrMatch) {
      current = { name: arrMatch[1].trim(), isArray: true, entries: [] };
      sections.push(current);
      continue;
    }
    const secMatch = line.match(/^\[([^\]]+)\]$/);
    if (secMatch) {
      current = { name: secMatch[1].trim(), isArray: false, entries: [] };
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
      current.entries.push({ key, value, type });
      totalKeys++;
    }
  }

  const nonEmpty = sections.filter((s) => s.entries.length > 0 || s.name !== '(корень)');
  const lines: string[] = [
    `# ${input.fileName}`,
    '',
    `> Формат: \`${label}\` · Секций: **${nonEmpty.length}** · Параметров: **${totalKeys}** · Размер: **${fmtSize(input.size)}**`,
    '',
  ];

  for (const sec of nonEmpty) {
    lines.push(`## ${sec.isArray ? `\`[[${escapeMd(sec.name)}]]\`` : `\`[${escapeMd(sec.name)}]\``}`, '');
    if (sec.entries.length === 0) {
      lines.push('*Пустая секция*', '');
      continue;
    }
    lines.push('| Ключ | Тип | Значение |', '| --- | --- | --- |');
    for (const e of sec.entries.slice(0, 200)) {
      lines.push(`| \`${escapeMd(e.key)}\` | \`${e.type}\` | \`${escapeMd(e.value.slice(0, 120))}\` |`);
    }
    lines.push('');
  }

  const fence = escapeFence(raw);
  lines.push(
    '## Исходный файл',
    '',
    `${fence}${ext === '.toml' ? 'toml' : 'ini'}`,
    raw.length > 24000 ? raw.slice(0, 24000) + '\n… (усечено)' : raw.trim(),
    fence,
  );

  return {
    converterId: 'toml-ini',
    title: input.fileName,
    summary: `${label} · ${nonEmpty.length} секц. · ${totalKeys} ключ.`,
    markdown: lines.join('\n'),
    warnings: [],
    truncated: raw.length > 24000,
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
