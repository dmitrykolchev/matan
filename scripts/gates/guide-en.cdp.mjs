// Gate (dev server): the English guide book renders correctly — the whole TOC,
// book metadata matching the app version, KaTeX, cross-reference chips,
// screenshot images and TOC anchors.
//
// Prerequisite: a dev server on GATE_DEV_URL (default http://127.0.0.1:3101),
// started with `npm run dev` from the repository root.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { check, finish, openPage, sleep } from './lib/cdp.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const guide = path.join(root, 'examples', 'user-guide-en');
const devUrl = process.env.GATE_DEV_URL ?? 'http://127.0.0.1:3000';
const port = Number(process.env.GATE_DEV_PORT ?? 9311);

if (!(await fetch(devUrl).then(() => true).catch(() => false))) {
  console.error(`guide-en: dev server not reachable at ${devUrl}. Start it with: npm run dev`);
  process.exit(1);
}

const { ev, close } = await openPage({ url: devUrl, port, matchUrl: new URL(devUrl).host });
try {
  await sleep(6000); // let the app boot

  await ev(`(async () => { document.querySelector('app-viewer').openBook(${JSON.stringify(guide)}); return 'ok'; })()`);

  let rows = 0;
  for (let i = 0; i < 40 && rows === 0; i++) {
    await sleep(500);
    rows = await ev(`window.findAll('.toc-chapter').length`);
  }

  // every chapter-level entry of the TOC (a file link without an #anchor)
  const expectedChapters = (
    fs.readFileSync(path.join(guide, 'toc.yaml'), 'utf8').match(/href:\s*[^\s#]+\.md\s*$/gm) ?? []
  ).length;
  const meta = await ev(`(() => {
    const v = document.querySelector('app-viewer');
    return { title: v.bookMeta.title, language: v.bookMeta.language, version: v.bookMeta.version };
  })()`);
  const appVersion = JSON.parse(
    fs.readFileSync(path.join(root, 'viewer', 'package.json'), 'utf8')
  ).version;

  check('TOC renders every chapter', rows === expectedChapters, { rows, expectedChapters });
  check('guide metadata is English and titled', meta.language === 'en' && meta.title.length > 0, meta);
  check('guide version matches the app', meta.version === appVersion, { guide: meta.version, app: appVersion });

  const ch8 = await ev(`(async () => {
    const v = document.querySelector('app-viewer');
    v.openBookFile('chapter_08.md');
    await new Promise((r) => setTimeout(r, 2500));
    return { katex: window.findAll('.katex').length, refs: window.findAll('[data-ref]').length };
  })()`);
  check('chapter 8 renders KaTeX and reference chips', ch8.katex > 0 && ch8.refs > 0, ch8);

  const ch1 = await ev(`(async () => {
    const v = document.querySelector('app-viewer');
    v.openBookFile('chapter_01.md');
    await new Promise((r) => setTimeout(r, 2500));
    const imgs = window.findAll('img');
    return { imgs: imgs.length, data: imgs.filter((i) => i.src.startsWith('data:')).length };
  })()`);
  check('chapter 1 screenshots load as data URLs', ch1.imgs > 0 && ch1.data === ch1.imgs, ch1);

  const anchor = await ev(`(async () => {
    const v = document.querySelector('app-viewer');
    v.openBookFile('chapter_01.md', '11-demo-books');
    await new Promise((r) => setTimeout(r, 1800));
    const heads = window.findAll('app-markdown')[0].shadowRoot.querySelectorAll('h1,h2,h3');
    return Array.from(heads).slice(0, 4).map((h) => h.textContent.trim());
  })()`);
  check('TOC anchor jumps into the chapter', anchor.some((h) => h.startsWith('1.1.')), anchor);
} catch (e) {
  check('no fatal error', false, String(e));
} finally {
  close();
}
finish('guide-en');
