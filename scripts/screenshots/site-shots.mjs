// Captures the site screenshots of the Matan Viewer web build in the default
// Cyberpunk (Chrome Violet) theme into site/src/images. Prerequisite: the dev
// server on DEV_URL (default http://127.0.0.1:3000), started with `npm run dev`
// at the repository root. Fresh Chrome profile per run, so the app boots with
// its default theme (cyberpunk + chromeViolet) and the first-launch demo dialog.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { openPage, sleep } from '../gates/lib/cdp.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const out = path.join(root, 'site', 'src', 'images');
const devUrl = process.env.DEV_URL ?? 'http://127.0.0.1:3000';
const port = Number(process.env.SHOTS_CDP_PORT ?? 9317);
// the English guide book: English content without embedded light-theme
// screenshots in chapters 8–9 (pure math, formulas and callouts)
const guide = path.join(root, 'examples', 'user-guide-en');

if (!(await fetch(devUrl).then(() => true).catch(() => false))) {
  console.error(`site-shots: dev server not reachable at ${devUrl}. Start it with: npm run dev`);
  process.exit(1);
}

fs.mkdirSync(out, { recursive: true });
const { send, ev, close } = await openPage({
  url: devUrl,
  port,
  matchUrl: new URL(devUrl).host,
  profileName: `matan-site-shots-${Date.now()}`,
});

await send('Page.enable');
const shot = async (name) => {
  const res = await send('Page.captureScreenshot', { format: 'png' });
  const data = res?.result?.data;
  if (!data) throw new Error(`captureScreenshot failed: ${JSON.stringify(res?.error ?? res)}`);
  fs.writeFileSync(path.join(out, name), Buffer.from(data, 'base64'));
  console.log('shot', name);
};

// close any auto-opened dialog (the demo dialog doubles as the starter-books
// manager in 'manage' mode): force demoOpen=false, click Close as a fallback
const closeDialogs = () =>
  ev(`(() => {
    const v = document.querySelector('app-viewer');
    if (v) v.demoOpen = false;
    const btn = window.findAll('button').find((b) => b.textContent.trim() === 'Close');
    if (btn) btn.click();
    return 'ok';
  })()`);

try {
  await sleep(6000); // let the app boot
  const v = `document.querySelector('app-viewer')`;

  // start screen (library), any auto dialog closed first
  await closeDialogs();
  await sleep(600);
  await shot('site-start.png');

  // first launch: the demo-books dialog, forced open
  await ev(`${v}.demoOpen = true`);
  await sleep(1200);
  await shot('site-demo.png');
  await ev(`${v}.demoOpen = false`);
  await sleep(400);

  // reader with an English chapter (formulas, callouts, contents)
  await ev(`${v}.openBook(${JSON.stringify(guide)})`);
  await sleep(4000);
  await ev(`${v}.openBookFile('chapter_08.md')`);
  await sleep(2500);
  await shot('site-reader.png');

  // view / split / editor modes
  await ev(`${v}.setMode('split')`);
  await sleep(1500);
  await shot('site-split.png');
  await ev(`${v}.setMode('edit')`);
  await sleep(1500);
  await shot('site-editor.png');
  await ev(`${v}.setMode('view')`);
  await sleep(800);

  // settings dialog
  await ev(`${v}.settingsOpen = true`);
  await sleep(1200);
  await shot('site-settings.png');
  await ev(`${v}.settingsOpen = false`);
  await sleep(500);

  // statements and problems catalog
  await ev(`${v}.catalogOpen = true`);
  await sleep(1500);
  await shot('site-catalog.png');
  await ev(`${v}.catalogOpen = false`);
  await sleep(500);

  // interactive whiteboard (close auto dialogs first)
  await closeDialogs();
  await sleep(400);
  await ev(`${v}.toggleWhiteboard()`);
  await sleep(1500);
  await shot('site-whiteboard.png');
} finally {
  close();
}
console.log('site-shots: done');