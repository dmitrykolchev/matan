// Gate (packaged app): the create-book wizard works end to end on the release
// build — typing reaches the wizard (the native input event must not leak out
// of app-input's shadow root), parts can be added, the native cover picker
// fills the preview and submitting creates and opens the book.
//
// Prerequisite: a built exe (npm run dist) and no running Matan Viewer (the
// app is a single instance). The book the gate creates is deleted afterwards.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn, execSync } from 'node:child_process';
import { check, finish, openPage, sleep } from './lib/cdp.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const exe = process.env.GATE_EXE ?? path.join(root, 'viewer', 'src-tauri', 'target', 'release', 'matan-viewer.exe');
const cover = process.env.GATE_COVER ?? path.join(root, 'examples', 'cover-book', 'cover.png');
const port = Number(process.env.GATE_PACKAGED_PORT ?? 9314);

if (!fs.existsSync(exe)) {
  console.error(`create-book: no packaged exe at ${exe}. Build it with: npm run dist`);
  process.exit(1);
}
if (!fs.existsSync(cover)) {
  console.error(`create-book: no cover image at ${cover}. Set GATE_COVER=<path>.`);
  process.exit(1);
}
// the app is a single-instance app: refuse to run next to a live instance
try {
  const list = execSync('tasklist /FI "IMAGENAME eq matan-viewer.exe" /NH', { encoding: 'utf8' });
  if (list.includes('matan-viewer.exe')) {
    console.error('create-book: Matan Viewer is running. Close it first (the app is a single instance).');
    process.exit(1);
  }
} catch {}

const proc = spawn(exe, [], {
  detached: true,
  stdio: 'ignore',
  env: { ...process.env, WEBVIEW2_ADDITIONAL_BROWSER_ARGUMENTS: `--remote-debugging-port=${port}` },
});

let createdRoot = null;
try {
  // attach to the WebView2 page of the running app
  const { ev, send, close } = await openPage({ url: 'about:blank', port, matchUrl: '', spawnChrome: false });
  try {
    await send('DOM.enable');
    await sleep(6000);

    // open the wizard and type through the native input element: the wizard
    // handler must receive the value (regression: the leaked native input event
    // used to crash the wizard and freeze every button)
    await ev(`(async () => { await document.querySelector('app-viewer').openCreateBook(); return 'ok'; })()`);
    const typed = await ev(`(async () => {
      const d = window.findAll('viewer-create-book-dialog')[0];
      const native = window.findAll('app-input', d.shadowRoot)[0].shadowRoot.querySelector('input');
      native.value = 'Probe Book';
      native.dispatchEvent(new Event('input', { bubbles: true }));
      await new Promise((r) => setTimeout(r, 200));
      return { title: d.bookTitle, folder: d.folderName };
    })()`);
    check('typing in the title reaches the wizard', typed.title === 'Probe Book' && typed.folder === 'probe-book', typed);

    // add a part with the real button, then the book must be submittable
    const added = await ev(`(async () => {
      const d = window.findAll('viewer-create-book-dialog')[0];
      const before = d.parts.length;
      const addPart = window.findAll('app-button', d.shadowRoot).find((b) => (b.textContent || '').includes('Добавить часть'));
      addPart.click();
      await new Promise((r) => setTimeout(r, 200));
      return { before, after: d.parts.length, canSubmit: d.canSubmit };
    })()`);
    check('adding a part keeps the wizard responsive', added.after === added.before + 1 && added.canSubmit === true, added);

    // the native file picker on the cover input fills the preview
    await ev(`(() => {
      const d = window.findAll('viewer-create-book-dialog')[0];
      d.shadowRoot.querySelector('input[type="file"]').id = 'gate-cover-input';
      return 'tagged';
    })()`);
    const doc = await send('DOM.getFlattenedDocument', { depth: -1, pierce: true });
    const node = doc.result.nodes.find((n) => n.attributes && n.attributes.includes('gate-cover-input'));
    check('cover file input is reachable in the flattened DOM', !!node);
    if (node) {
      await send('DOM.setFileInputFiles', { files: [cover], nodeId: node.nodeId });
    }
    const coverState = await ev(`(async () => {
      await new Promise((r) => setTimeout(r, 600));
      const d = window.findAll('viewer-create-book-dialog')[0];
      return { ext: d.coverFile ? d.coverFile.ext : null, preview: d.coverPreviewUrl.length };
    })()`);
    check('the picked cover shows in the preview', coverState.ext !== null && coverState.preview > 0, coverState);

    // submit: the book is created on disk and opened
    const submitted = await ev(`(async () => {
      const v = document.querySelector('app-viewer');
      const submitBtn = window.findAll('app-button').filter((b) => (b.textContent || '').includes('Создать и открыть'))[0];
      submitBtn.click();
      await new Promise((r) => setTimeout(r, 2500));
      return {
        screen: v.screen,
        rootPath: v.rootPath,
        docFile: v.doc ? v.doc.file : null,
        tile: (v.books || []).some((b) => b.name === 'probe-book'),
      };
    })()`);
    createdRoot = submitted.rootPath;
    check(
      'submitting creates the book, opens it and lists it on the start screen',
      submitted.docFile !== null && submitted.tile === true && !!submitted.rootPath,
      submitted
    );
  } catch (e) {
    check('no fatal error', false, String(e));
  } finally {
    close();
  }
} catch (e) {
  check('no fatal error', false, String(e));
} finally {
  try {
    proc.kill();
  } catch {}
  // never leave the probe book behind
  if (createdRoot && fs.existsSync(createdRoot)) {
    try {
      fs.rmSync(createdRoot, { recursive: true, force: true });
    } catch {}
  }
}
finish('create-book');
