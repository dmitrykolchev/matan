// Sandboxed Web Worker runner for user-registered local JS converter plugins.
// Shadows network & storage globals, enforces a strict timeout, terminates hung
// workers, and validates/bounds the returned Markdown string.

import type { ConverterInput, ConverterOutput, CustomConverterPlugin } from './converters';

const PLUGIN_TIMEOUT_MS = 2500;
const MAX_PLUGIN_OUTPUT_CHARS = 1024 * 1024;

export interface PluginRunResult {
  ok: boolean;
  output?: ConverterOutput;
  error?: string;
}

const WORKER_BOOTSTRAP = `
'use strict';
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
  try {
    const exports = {};
    const module = { exports };
    const fn = new Function('module', 'exports', code + '\\n;return (typeof convert === "function" ? convert : (module.exports && (module.exports.convert || module.exports.default || (typeof module.exports === "function" ? module.exports : null))));');
    const convertFn = fn(module, exports);
    if (typeof convertFn !== 'function') {
      self.postMessage({ ok: false, error: 'Plugin must define a convert(input) function or export default/convert.' });
      return;
    }
    const raw = await convertFn(input);
    if (typeof raw === 'string') {
      self.postMessage({ ok: true, result: { markdown: raw } });
    } else if (raw && typeof raw === 'object' && typeof raw.markdown === 'string') {
      self.postMessage({
        ok: true,
        result: {
          markdown: raw.markdown,
          summary: typeof raw.summary === 'string' ? raw.summary : '',
          title: typeof raw.title === 'string' ? raw.title : '',
          warnings: Array.isArray(raw.warnings) ? raw.warnings.filter((w) => typeof w === 'string').slice(0, 10) : [],
        },
      });
    } else {
      self.postMessage({ ok: false, error: 'Plugin must return a Markdown string or { markdown, summary?, warnings? }.' });
    }
  } catch (err) {
    self.postMessage({ ok: false, error: err && err.message ? String(err.message) : String(err) });
  }
};
`;

export function runCustomConverterPlugin(
  plugin: CustomConverterPlugin,
  input: ConverterInput,
  timeoutMs = PLUGIN_TIMEOUT_MS,
): Promise<PluginRunResult> {
  return new Promise((resolve) => {
    if (typeof Worker === 'undefined' || typeof Blob === 'undefined' || typeof URL === 'undefined') {
      resolve({ ok: false, error: 'Web Worker API is unavailable in this environment.' });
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
      finish({ ok: false, error: `Plugin "${plugin.name}" timed out after ${timeoutMs} ms.` });
    }, timeoutMs);

    try {
      const blob = new Blob([WORKER_BOOTSTRAP], { type: 'text/javascript' });
      workerUrl = URL.createObjectURL(blob);
      worker = new Worker(workerUrl);
    } catch (err) {
      finish({ ok: false, error: err instanceof Error ? err.message : String(err) });
      return;
    }

    worker.onmessage = (ev: MessageEvent) => {
      const data = ev.data as {
        ok?: boolean;
        error?: string;
        result?: { markdown: string; summary?: string; title?: string; warnings?: string[] };
      };
      if (!data || !data.ok || !data.result) {
        finish({ ok: false, error: data?.error || 'Plugin returned an invalid response.' });
        return;
      }
      const md = data.result.markdown.length > MAX_PLUGIN_OUTPUT_CHARS
        ? data.result.markdown.slice(0, MAX_PLUGIN_OUTPUT_CHARS) + '\n\n> (Вывод плагина усечён до 1 МБ.)'
        : data.result.markdown;
      finish({
        ok: true,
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
      finish({ ok: false, error: ev.message || 'Plugin worker runtime error.' });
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

export const SAMPLE_PLUGIN_TEMPLATE = `// Пример локального JS-конвертера (выполняется в изолированном Web Worker).
// Определите функцию convert(input) и верните строку Markdown
// или объект { markdown, summary, warnings }.
// Доступные поля input: fileName, extension, size, offset, text, bytes (Uint8Array).

function convert(input) {
  const text = input.text || '';
  const lines = text.split(/\\r?\\n/);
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
`;
