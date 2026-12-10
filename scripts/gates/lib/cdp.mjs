// Shared harness for the CDP gates: spawns headless Chrome, connects over the
// DevTools protocol and exposes a small promise API (ev/send/close) plus a
// shadow-DOM-wide query helper and a check/finish reporting pair.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';

export const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export function findChrome() {
  if (process.env.CHROME) return process.env.CHROME;
  const candidates = [
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  ];
  for (const candidate of candidates) if (fs.existsSync(candidate)) return candidate;
  throw new Error('Chrome not found. Set CHROME=<path to chrome.exe>.');
}

// Opens `url` in headless Chrome and returns a CDP client once the page shows up.
// Pass spawnChrome: false to attach to an app that was started elsewhere (for
// example the packaged Tauri exe with WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS).
export async function openPage({ url, port, matchUrl = '', spawnChrome = true, profileName }) {
  let proc = null;
  if (spawnChrome) {
    proc = spawn(
      findChrome(),
      [
        '--headless=new',
        `--remote-debugging-port=${port}`,
        `--user-data-dir=${path.join(os.tmpdir(), profileName ?? `matan-gate-chrome-${port}`)}`,
        '--window-size=1500,950',
        url,
      ],
      { detached: true, stdio: 'ignore' }
    );
  }
  let page = null;
  const deadline = Date.now() + 60_000;
  while (Date.now() < deadline) {
    const list = await fetch(`http://127.0.0.1:${port}/json/list`)
      .then((r) => r.json())
      .catch(() => []);
    page = list.filter(
      (t) =>
        t.type === 'page' &&
        !t.url.startsWith('chrome-extension') &&
        !t.url.startsWith('devtools://') &&
        t.url.includes(matchUrl)
    )[0];
    if (page) break;
    await sleep(500);
  }
  if (!page) {
    if (proc) proc.kill();
    throw new Error(`No CDP page on port ${port} (url contains "${matchUrl}").`);
  }

  const ws = new WebSocket(page.webSocketDebuggerUrl);
  let id = 0;
  const pending = new Map();
  const send = (method, params = {}) =>
    new Promise((resolve) => {
      id += 1;
      pending.set(id, resolve);
      ws.send(JSON.stringify({ id, method, params }));
    });
  ws.onmessage = (event) => {
    const msg = JSON.parse(event.data);
    if (msg.id && pending.has(msg.id)) {
      pending.get(msg.id)(msg);
      pending.delete(msg.id);
    }
  };
  await new Promise((resolve) => (ws.onopen = resolve));
  await send('Runtime.enable');

  // findAll must survive a transient page reload (vite full-reload): every
  // evaluation re-establishes it first if the page lost it. All gate
  // expressions are single expressions or IIFEs, so the wrapper is safe.
  const findAllGuard = `if (!window.findAll) {
    window.findAll = (sel, root) => {
      const found = [];
      const walk = (node) => {
        found.push(...Array.from(node.querySelectorAll(sel)));
        for (const el of node.querySelectorAll('*')) if (el.shadowRoot) walk(el.shadowRoot);
      };
      walk(root || document);
      return found;
    };
  }`;

  const ev = (expression) =>
    send('Runtime.evaluate', {
      expression: `(function () { ${findAllGuard} return (${expression}); })()`,
      returnByValue: true,
      awaitPromise: true,
    }).then((response) => {
      if (response.result?.exceptionDetails) {
        throw new Error(
          'Page threw: ' +
            (response.result.exceptionDetails.exception?.description ?? response.result.exceptionDetails.text)
        );
      }
      return response.result.result.value;
    });

  const close = () => {
    try {
      ws.close();
    } catch {}
    try {
      proc?.kill();
    } catch {}
  };
  return { send, ev, close };
}

const failures = [];

export function check(name, condition, detail) {
  if (condition) {
    console.log(`  PASS ${name}`);
  } else {
    failures.push(name);
    console.error(`  FAIL ${name}${detail !== undefined ? ' :: ' + JSON.stringify(detail) : ''}`);
  }
}

export function finish(gateName) {
  if (failures.length) {
    console.error(`${gateName}: ${failures.length} check(s) failed`);
    process.exitCode = 1;
  } else {
    console.log(`${gateName}: OK`);
  }
}
