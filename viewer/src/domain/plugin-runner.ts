// Sandboxed Web Worker runner for user-registered local JS converter plugins.
// Shadows network & storage globals, enforces a strict timeout, terminates hung
// workers, and validates/bounds the returned Markdown string.

import type { ConverterInput, ConverterOutput, CustomConverterPlugin } from './converters';

const PLUGIN_TIMEOUT_MS = 2500;
const MAX_PLUGIN_OUTPUT_CHARS = 1024 * 1024;

export interface PluginLogEntry {
  level: 'log' | 'info' | 'warn' | 'error';
  text: string;
}

export interface PluginRunResult {
  ok: boolean;
  output?: ConverterOutput;
  error?: string;
  logs: PluginLogEntry[];
  durationMs: number;
}

export interface PluginTemplate {
  id: string;
  labelRu: string;
  labelEn: string;
  exts: string;
  mode: 'text' | 'binary';
  code: string;
}

const WORKER_BOOTSTRAP = `
'use strict';
const _logs = [];
const _maxLogs = 100;
const _fmtArg = (a) => {
  if (typeof a === 'string') return a;
  if (a instanceof Error) return a.stack || a.message || String(a);
  try { return JSON.stringify(a); } catch { return String(a); }
};
const _pushLog = (level, args) => {
  if (_logs.length >= _maxLogs) return;
  const text = Array.prototype.map.call(args, _fmtArg).join(' ').slice(0, 600);
  _logs.push({ level, text });
};
try {
  const _console = {
    log: (...args) => _pushLog('log', args),
    info: (...args) => _pushLog('info', args),
    warn: (...args) => _pushLog('warn', args),
    error: (...args) => _pushLog('error', args),
  };
  Object.defineProperty(self, 'console', { value: _console, configurable: false });
} catch {}

const _deny = () => { throw new Error('Access blocked in converter sandbox'); };
try { Object.defineProperty(self, 'fetch', { value: _deny, configurable: false }); } catch {}
try { Object.defineProperty(self, 'XMLHttpRequest', { value: _deny, configurable: false }); } catch {}
try { Object.defineProperty(self, 'WebSocket', { value: _deny, configurable: false }); } catch {}
try { Object.defineProperty(self, 'EventSource', { value: _deny, configurable: false }); } catch {}
try { Object.defineProperty(self, 'importScripts', { value: _deny, configurable: false }); } catch {}
try { Object.defineProperty(self, 'indexedDB', { value: undefined, configurable: false }); } catch {}
try { Object.defineProperty(self, 'caches', { value: undefined, configurable: false }); } catch {}

self.onmessage = async (event) => {
  const { code, input } = event.data || {};
  const _t0 = (typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now();
  const _elapsed = () => Math.max(0, Math.round((((typeof performance !== 'undefined' && performance.now) ? performance.now() : Date.now()) - _t0) * 10) / 10);
  try {
    const exports = {};
    const module = { exports };
    const fn = new Function('module', 'exports', code + '\\n;return (typeof convert === "function" ? convert : (module.exports && (module.exports.convert || module.exports.default || (typeof module.exports === "function" ? module.exports : null))));');
    const convertFn = fn(module, exports);
    if (typeof convertFn !== 'function') {
      self.postMessage({ ok: false, error: 'Plugin must define a convert(input) function or export default/convert.', logs: _logs, durationMs: _elapsed() });
      return;
    }
    const raw = await convertFn(input);
    const durationMs = _elapsed();
    if (typeof raw === 'string') {
      self.postMessage({ ok: true, result: { markdown: raw }, logs: _logs, durationMs });
    } else if (raw && typeof raw === 'object' && typeof raw.markdown === 'string') {
      self.postMessage({
        ok: true,
        result: {
          markdown: raw.markdown,
          summary: typeof raw.summary === 'string' ? raw.summary : '',
          title: typeof raw.title === 'string' ? raw.title : '',
          warnings: Array.isArray(raw.warnings) ? raw.warnings.filter((w) => typeof w === 'string').slice(0, 10) : [],
        },
        logs: _logs,
        durationMs,
      });
    } else {
      self.postMessage({ ok: false, error: 'Plugin must return a Markdown string or { markdown, summary?, warnings? }.', logs: _logs, durationMs });
    }
  } catch (err) {
    self.postMessage({ ok: false, error: err && err.message ? String(err.message) : String(err), logs: _logs, durationMs: _elapsed() });
  }
};
`;

export function runCustomConverterPlugin(
  plugin: CustomConverterPlugin,
  input: ConverterInput,
  timeoutMs = PLUGIN_TIMEOUT_MS,
): Promise<PluginRunResult> {
  return new Promise((resolve) => {
    const startedAt = typeof performance !== 'undefined' ? performance.now() : Date.now();
    const elapsed = () => Math.max(0, Math.round(((typeof performance !== 'undefined' ? performance.now() : Date.now()) - startedAt) * 10) / 10);

    if (typeof Worker === 'undefined' || typeof Blob === 'undefined' || typeof URL === 'undefined') {
      resolve({ ok: false, error: 'Web Worker API is unavailable in this environment.', logs: [], durationMs: elapsed() });
      return;
    }

    let worker: Worker | null = null;
    let workerUrl = '';
    let settled = false;

    const cleanup = () => {
      window.clearTimeout(timer);
      if (worker) {
        worker.terminate();
        worker = null;
      }
      if (workerUrl) {
        URL.revokeObjectURL(workerUrl);
        workerUrl = '';
      }
    };

    const finish = (res: PluginRunResult) => {
      if (settled) return;
      settled = true;
      cleanup();
      resolve(res);
    };

    const timer = window.setTimeout(() => {
      finish({ ok: false, error: `Plugin "${plugin.name}" timed out after ${timeoutMs} ms.`, logs: [], durationMs: elapsed() });
    }, timeoutMs);

    try {
      const blob = new Blob([WORKER_BOOTSTRAP], { type: 'text/javascript' });
      workerUrl = URL.createObjectURL(blob);
      worker = new Worker(workerUrl);
    } catch (err) {
      finish({ ok: false, error: err instanceof Error ? err.message : String(err), logs: [], durationMs: elapsed() });
      return;
    }

    worker.onmessage = (ev: MessageEvent) => {
      const data = ev.data as {
        ok?: boolean;
        error?: string;
        logs?: PluginLogEntry[];
        durationMs?: number;
        result?: { markdown: string; summary?: string; title?: string; warnings?: string[] };
      };
      const logs = Array.isArray(data?.logs)
        ? data.logs.filter((l): l is PluginLogEntry => Boolean(l && typeof l.text === 'string'))
        : [];
      const durationMs = typeof data?.durationMs === 'number' ? data.durationMs : elapsed();
      if (!data || !data.ok || !data.result) {
        finish({ ok: false, error: data?.error || 'Plugin returned an invalid response.', logs, durationMs });
        return;
      }
      const md = data.result.markdown.length > MAX_PLUGIN_OUTPUT_CHARS
        ? data.result.markdown.slice(0, MAX_PLUGIN_OUTPUT_CHARS) + '\n\n> (Вывод плагина усечён до 1 МБ.)'
        : data.result.markdown;
      finish({
        ok: true,
        logs,
        durationMs,
        output: {
          converterId: plugin.id,
          title: data.result.title || input.fileName,
          summary: data.result.summary || plugin.name,
          markdown: md,
          warnings: data.result.warnings ?? [],
          truncated: data.result.markdown.length > MAX_PLUGIN_OUTPUT_CHARS,
        },
      });
    };

    worker.onerror = (ev) => {
      finish({ ok: false, error: ev.message || 'Plugin worker runtime error.', logs: [], durationMs: elapsed() });
    };

    worker.postMessage({
      code: plugin.code,
      input: {
        fileName: input.fileName,
        extension: input.extension,
        size: input.size,
        offset: input.offset ?? 0,
        text: input.text,
        bytes: input.bytes ? new Uint8Array(input.bytes) : undefined,
      },
    });
  });
}

export const PLUGIN_TEMPLATES: PluginTemplate[] = [
  {
    id: 'table-lines',
    labelRu: 'Таблица строк',
    labelEn: 'Lines Table',
    exts: '.txt, .dat',
    mode: 'text',
    code: `// Пример локального JS-конвертера (изолированный Web Worker).
// Определите функцию convert(input) и верните строку Markdown или { markdown, summary, warnings }.
function convert(input) {
  const text = input.text || '';
  const lines = text.split(/\\r?\\n/);
  console.log('Обработано строк:', lines.length);
  const rows = lines.slice(0, 100).map((line, i) => \`| \${i + 1} | \${line.replace(/\\|/g, '\\\\|')} |\`);
  return {
    summary: \`\${lines.length} строк\`,
    markdown: [
      \`# \${input.fileName}\`,
      '',
      '| № | Содержимое |',
      '| ---: | --- |',
      ...rows,
    ].join('\\n'),
  };
}
`,
  },
  {
    id: 'log-parser',
    labelRu: 'Парсер логов',
    labelEn: 'Log Parser',
    exts: '.log',
    mode: 'text',
    code: `// Подсчёт уровней ERROR / WARN / INFO и вывод последних записей.
function convert(input) {
  const lines = (input.text || '').split(/\\r?\\n/).filter(Boolean);
  let errors = 0, warns = 0, infos = 0;
  for (const line of lines) {
    if (/\\b(ERROR|FATAL)\\b/i.test(line)) errors++;
    else if (/\\bWARN/i.test(line)) warns++;
    else if (/\\bINFO\\b/i.test(line)) infos++;
  }
  console.info('Stats:', { errors, warns, infos });
  if (errors > 0) console.warn('Найдены ошибки:', errors);
  const tail = lines.slice(-60).map((l) => \`- \\\`\${l.replace(/\`/g, "'")}\\\`\`);
  return {
    summary: \`E:\${errors} W:\${warns} I:\${infos}\`,
    markdown: [
      \`# Лог: \${input.fileName}\`,
      '',
      \`| Уровень | Кол-во |\`,
      \`| --- | ---: |\`,
      \`| ERROR/FATAL | **\${errors}** |\`,
      \`| WARN | **\${warns}** |\`,
      \`| INFO | **\${infos}** |\`,
      '',
      '## Последние строки',
      '',
      ...tail,
    ].join('\\n'),
  };
}
`,
  },
  {
    id: 'kv-parser',
    labelRu: 'Ключ = Значение',
    labelEn: 'Key = Value',
    exts: '.env, .properties',
    mode: 'text',
    code: `// Преобразование пар key=value (пропуская комментарии #).
function convert(input) {
  const rows = [];
  for (const raw of (input.text || '').split(/\\r?\\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith('#') || line.startsWith(';')) continue;
    const eq = line.indexOf('=');
    if (eq > 0) {
      const k = line.slice(0, eq).trim();
      const v = line.slice(eq + 1).trim();
      rows.push(\`| \\\`\${k}\\\` | \\\`\${v.replace(/\\|/g, '\\\\|')}\\\` |\`);
    }
  }
  console.log('Найдено параметров:', rows.length);
  return {
    summary: \`\${rows.length} пар\`,
    markdown: [
      \`# \${input.fileName}\`,
      '',
      '| Ключ | Значение |',
      '| --- | --- |',
      ...rows,
    ].join('\\n'),
  };
}
`,
  },
  {
    id: 'binary-magic',
    labelRu: 'Инспектор заголовка',
    labelEn: 'Binary Header',
    exts: '.bin, .dat',
    mode: 'binary',
    code: `// Анализ первых 64 байт бинарного файла (HEX + ASCII).
function convert(input) {
  const bytes = input.bytes || new Uint8Array();
  const head = bytes.subarray(0, 64);
  const hex = Array.from(head, (b) => b.toString(16).toUpperCase().padStart(2, '0')).join(' ');
  const ascii = Array.from(head, (b) => (b >= 32 && b < 127 ? String.fromCharCode(b) : '.')).join('');
  console.log('Размер буфера:', bytes.length, 'байт');
  return {
    summary: \`\${bytes.length} B · header\`,
    markdown: [
      \`# \${input.fileName}\`,
      '',
      \`> Размер: **\${input.size}** B\`,
      '',
      '## HEX (первые 64 B)',
      '',
      '\`\`\`text',
      hex,
      '\`\`\`',
      '',
      '## ASCII',
      '',
      '\`\`\`text',
      ascii,
      '\`\`\`',
    ].join('\\n'),
  };
}
`,
  },
];

export const SAMPLE_PLUGIN_TEMPLATE = PLUGIN_TEMPLATES[0].code;
