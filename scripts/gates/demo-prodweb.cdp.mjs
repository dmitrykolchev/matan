// Gate (production web build): the demo-book import through the /api/zip proxy
// downloads every demo book byte-identical to the repository. Spins up its own
// production server (viewer/server.js --prod) on GATE_PROD_PORT (default 3000)
// with an isolated library folder, so nothing of the user's is touched.
//
// Prerequisite: `npm run build` has been run (dist/ exists) and the network is
// available (the demo books are downloaded from GitHub).
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';
import { check, finish, openPage, sleep } from './lib/cdp.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const port = Number(process.env.GATE_PROD_PORT ?? 9313);
const prodPort = Number(process.env.GATE_PROD_WEB_PORT ?? 3210);
const prodUrl = `http://127.0.0.1:${prodPort}`;
const lib = fs.mkdtempSync(path.join(os.tmpdir(), 'matan-gate-demo-'));
const settingsPath = path.join(root, 'viewer', 'dev-settings.json');

if (!fs.existsSync(path.join(root, 'viewer', 'dist', 'index.html'))) {
  console.error('demo-prodweb: viewer/dist is missing. Run: npm run build');
  process.exit(1);
}
const settingsBackup = fs.existsSync(settingsPath) ? fs.readFileSync(settingsPath, 'utf8') : null;

// point the dev settings at the isolated library and reset the demo flag
const st = settingsBackup ? JSON.parse(settingsBackup) : {};
st.demoAsked = false;
st.booksDir = lib;
st.bookRoot = lib;
fs.writeFileSync(settingsPath, JSON.stringify(st));

const server = spawn('node', [path.join(root, 'viewer', 'server.js'), '--prod'], {
  detached: true,
  stdio: 'ignore',
  env: { ...process.env, HOST: '127.0.0.1', PORT: String(prodPort), MATAN_WEB_LIBRARY: '0' },
});

let clicked = 'none';
try {
  const { ev, close } = await openPage({ url: prodUrl, port, matchUrl: `127.0.0.1:${prodPort}` });
  try {
    await sleep(9000);
    const demoOpen = await ev(`document.querySelector('app-viewer').demoOpen`);
    check('demo import dialog is offered on first run', demoOpen === true, { demoOpen });

    clicked = await ev(`(() => {
      let btn = null;
      const walk = (r) => {
        r.querySelectorAll('app-button').forEach((b) => { if (b.innerText.includes('Загрузить демо-книги')) btn = b; });
        [...r.querySelectorAll('*')].forEach((e) => { if (e.shadowRoot) walk(e.shadowRoot); });
      };
      walk(document);
      if (btn) btn.click();
      return btn ? btn.innerText.trim() : 'none';
    })()`);
    check('demo button is found and clicked', clicked !== 'none', { clicked });

    let done = false;
    for (let i = 0; i < 240 && !done; i++) {
      await sleep(1000);
      const parsed = await ev(`(() => {
        const v = document.querySelector('app-viewer');
        return { open: v.demoOpen, busy: v.demoBusy };
      })()`);
      done = parsed.open === false && parsed.busy === false;
    }
    check('demo import finishes', done);

    const books = fs.existsSync(lib) ? fs.readdirSync(lib).filter((n) => fs.statSync(path.join(lib, n)).isDirectory()) : [];
    check('demo books are downloaded', books.length >= 2, { books });

    // every downloaded file must be byte-identical to the repository copy
    const diffs = [];
    let compared = 0;
    for (const name of books) {
      const dir = path.join(lib, name);
      for (const file of fs.readdirSync(dir)) {
        const full = path.join(dir, file);
        if (!fs.statSync(full).isFile()) continue;
        const repo = path.join(root, 'examples', name, file);
        if (!fs.existsSync(repo)) {
          diffs.push({ name, file, note: 'not in repo' });
          continue;
        }
        compared++;
        const a = fs.readFileSync(repo);
        const b = fs.readFileSync(full);
        let diff = 0;
        for (let i = 0; i < Math.min(a.length, b.length); i++) if (a[i] !== b[i]) diff++;
        // U+FFFD only means something in text files; binaries are compared by length + bytes
        const isText = /\.(md|yaml|yml)$/i.test(file);
        const fffd = isText ? (b.toString('utf8').match(/\uFFFD/g) ?? []).length : 0;
        if (a.length !== b.length || diff !== 0 || fffd !== 0) diffs.push({ name, file, aLen: a.length, bLen: b.length, diff, fffd });
      }
    }
    check(`all ${compared} downloaded files match the repository byte for byte`, compared > 0 && diffs.length === 0, diffs);
  } catch (e) {
    check('no fatal error', false, String(e));
  } finally {
    close();
  }
} finally {
  try {
    server.kill();
  } catch {}
  // restore the user's dev settings and drop the isolated library
  try {
    if (settingsBackup === null) fs.rmSync(settingsPath, { force: true });
    else fs.writeFileSync(settingsPath, settingsBackup);
  } catch {}
  try {
    fs.rmSync(lib, { recursive: true, force: true });
  } catch {}
}
finish('demo-prodweb');
