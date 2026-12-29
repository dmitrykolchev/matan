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
// manager): force demoOpen=false, click Close as a fallback; retry in case the
// background update check re-opens it asynchronously
const closeDialogs = async () => {
  for (let i = 0; i < 5; i++) {
    const open = await ev(`document.querySelector('app-viewer')?.demoOpen === true`);
    if (!open) break;
    await ev(`document.querySelector('app-viewer').demoOpen = false`);
    await ev(`(() => {
      const btn = window.findAll('button').find((b) => b.textContent.trim() === 'Close');
      if (btn) btn.click();
      return 'ok';
    })()`);
    await sleep(400);
  }
};
const shotClean = async (name) => {
  await closeDialogs();
  await shot(name);
};

try {
  await sleep(6000); // let the app boot
  const v = `document.querySelector('app-viewer')`;

  // start screen (library), any auto dialog closed first
  await shotClean('site-start.png');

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
  await shotClean('site-reader.png');

  // view / split / editor modes
  await ev(`${v}.setMode('split')`);
  await sleep(1500);
  await shotClean('site-split.png');
  await ev(`${v}.setMode('edit')`);
  await sleep(1500);
  await shotClean('site-editor.png');
  await ev(`${v}.setMode('view')`);
  await sleep(800);

  // settings dialog
  await ev(`${v}.settingsOpen = true`);
  await sleep(1200);
  await shotClean('site-settings.png');
  await ev(`${v}.settingsOpen = false`);
  await sleep(500);

  // statements and problems catalog
  await ev(`${v}.catalogOpen = true`);
  await sleep(1500);
  await shotClean('site-catalog.png');
  await ev(`${v}.catalogOpen = false`);
  await sleep(500);

  // LaTeX formula builder with a sample formula
  await ev(`${v}.latexBuilderInitial = '\\\\frac{-b \\\\pm \\\\sqrt{b^2 - 4ac}}{2a}'`);
  await ev(`${v}.latexBuilderOpen = true`);
  await sleep(1500);
  await shotClean('site-latex.png');
  await ev(`${v}.latexBuilderOpen = false`);
  await sleep(400);

  // chemistry builder (SMILES / Molfile)
  await ev(`${v}.chemistryBuilderOpen = true`);
  await sleep(1500);
  await shotClean('site-chemistry.png');
  await ev(`${v}.chemistryBuilderOpen = false`);
  await sleep(400);

  // rendered blocks from the demo book: mermaid, SMILES, plot, CSV converter
  const demo = path.join(root, 'tmp', 'demo-book');
  await ev(`${v}.openBook(${JSON.stringify(demo)})`);
  await sleep(2500);
  await ev(`${v}.openBookFile('chapter_01.md', 'mermaid-flowchart')`);
  await sleep(2000);
  await shotClean('site-mermaid.png');
  await ev(`${v}.openBookFile('chapter_01.md', 'smiles-structures')`);
  await sleep(3000);
  await shotClean('site-smiles.png');
  await ev(`${v}.openBookFile('chapter_01.md', 'function-plot')`);
  await sleep(1500);
  await shotClean('site-plot.png');
  // CSV converter view: connect the demo folder as a library, open data.csv
  // through the converter (book files always open as markdown, so a library
  // entry is required for the convertible-text view)
  const demoPath = demo.replace(/\\/g, '/');
  await ev(`(async () => {
    const viewer = document.querySelector('app-viewer');
    let lib = viewer.libraries.find((l) => l.name === 'Site shots demo');
    if (!lib) {
      await viewer.libraryController.saveDialog({ id: '', name: 'Site shots demo', path: ${JSON.stringify(demoPath)} });
      lib = viewer.libraries.find((l) => l.name === 'Site shots demo');
    }
    if (lib) await viewer.openLibraryFile(lib.id, 'data.csv', 'data.csv', 0);
    return lib ? lib.id : 'missing';
  })()`);
  await sleep(2500);
  await shotClean('site-convert.png');

  // interactive whiteboard
  await ev(`${v}.toggleWhiteboard()`);
  await sleep(1500);
  await shotClean('site-whiteboard.png');
} finally {
  close();
}
console.log('site-shots: done');