// Gate (dev server): the extracted editor chrome works end to end —
// viewer-editor-toolbar (snippet buttons, Textbook and More dropdown menus,
// settings toggles) and viewer-editor-statusbar (stats + the OK diagnostics
// chip). The warning-chip cycling is covered by newfeats.cdp.
//
// Prerequisite: a dev server on GATE_DEV_URL (default http://127.0.0.1:3000)
// and an "analysis" book inside BOOKS_DIR (default <repo>/books).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { check, finish, openPage, sleep } from './lib/cdp.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const devUrl = process.env.GATE_DEV_URL ?? 'http://127.0.0.1:3000';
const port = Number(process.env.GATE_EDITOR_PORT ?? 9326);
const booksDir = process.env.BOOKS_DIR ?? path.join(root, 'books');
const book = path.join(booksDir, 'analysis');

if (!fs.existsSync(book)) {
  console.error(`editor: needs ${book}. Open the analysis book once in the app, or set BOOKS_DIR.`);
  process.exit(1);
}
if (!(await fetch(devUrl).then(() => true).catch(() => false))) {
  console.error(`editor: dev server not reachable at ${devUrl}. Start it with: npm run dev`);
  process.exit(1);
}

const { ev, close } = await openPage({ url: devUrl, port, matchUrl: new URL(devUrl).host });
try {
  await sleep(6000); // let the app boot
  await ev(`(async () => { document.querySelector('app-viewer').openBook(${JSON.stringify(book)}); return 'ok'; })()`);
  // the persisted layout is not trusted (a previous run may have closed the
  // panels); open the sidebar and the rail explicitly, then wait for the TOC
  await ev(`(() => { const v = document.querySelector('app-viewer'); v.sidebarOpen = true; v.outlineOpen = true; v.requestUpdate(); return 'ok'; })()`);
  let rows = 0;
  for (let i = 0; i < 60 && rows === 0; i++) {
    await sleep(500);
    rows = await ev(`window.findAll('.toc-chapter').length`);
  }
  check('analysis book opens (TOC rendered)', rows > 0, { rows });

  // switch to the editor and let Monaco settle
  await ev(`(async () => { document.querySelector('app-viewer').setMode('edit'); return 'ok'; })()`);
  await sleep(5000);

  // toolbar shape: one app-toolbar row with the full button set (the dropdown
  // marker lives on the internal button of app-toolbar-button)
  const shape = await ev(`(() => {
    const tb = window.findAll('viewer-editor-toolbar')[0];
    const row = tb?.shadowRoot?.querySelector('app-toolbar.editor-toolbar');
    const btns = row ? row.querySelectorAll('app-toolbar-button') : [];
    const dropdowns = Array.from(btns).filter(
      (b) => b.shadowRoot?.querySelector('button')?.getAttribute('aria-haspopup') === 'menu'
    );
    const sb = window.findAll('viewer-editor-statusbar')[0];
    return {
      hasToolbar: Boolean(row),
      buttons: btns.length,
      dropdowns: dropdowns.length,
      hasStatusbar: Boolean(sb),
    };
  })()`);
  check('editor toolbar renders with the full button set', shape.hasToolbar && shape.buttons === 13 && shape.dropdowns === 3, shape);
  check('editor statusbar renders', shape.hasStatusbar, shape);

  // H2 button inserts the heading snippet into the markdown
  const h2 = await ev(`(async () => {
    const v = document.querySelector('app-viewer');
    const tb = window.findAll('viewer-editor-toolbar')[0];
    const btn = tb.shadowRoot.querySelector('app-toolbar.editor-toolbar').querySelectorAll('app-toolbar-button')[0];
    btn.shadowRoot.querySelector('button').click();
    await v.updateComplete;
    await new Promise((r) => setTimeout(r, 300));
    return { value: v.editorValue.slice(0, 40) };
  })()`);
  check('H2 button inserts the heading snippet', h2.value.includes('## '), h2);

  // Textbook («Учебник») menu: the theorem snippet lands in the markdown. The
  // proof is the value delta plus the theorem number: the chapter text alone
  // must not change the outcome. The click goes to the internal button of
  // app-menu-item (the host click does not reach the handler).
  const textbook = await ev(`(async () => {
    const v = document.querySelector('app-viewer');
    const before = v.editorValue;
    const tb = window.findAll('viewer-editor-toolbar')[0];
    const btns = tb.shadowRoot.querySelector('app-toolbar.editor-toolbar').querySelectorAll('app-toolbar-button');
    btns[9].shadowRoot.querySelector('button').click(); // matan
    await new Promise((r) => setTimeout(r, 400));
    const items = window.findAll('app-menu-item').filter((i) => i.value === 'theorem' && i.getClientRects().length > 0);
    items[0]?.shadowRoot?.querySelector('button')?.click();
    await v.updateComplete;
    await new Promise((r) => setTimeout(r, 300));
    return { opened: items.length > 0, changed: v.editorValue !== before, has11: v.editorValue.includes('1.1') };
  })()`);
  check('Textbook menu inserts the theorem snippet', textbook.opened && textbook.changed && textbook.has11, textbook);

  // More menu: the horizontal rule lands in the markdown (value delta)
  const more = await ev(`(async () => {
    const v = document.querySelector('app-viewer');
    const before = v.editorValue;
    const tb = window.findAll('viewer-editor-toolbar')[0];
    const btns = tb.shadowRoot.querySelector('app-toolbar.editor-toolbar').querySelectorAll('app-toolbar-button');
    btns[10].shadowRoot.querySelector('button').click(); // more
    await new Promise((r) => setTimeout(r, 400));
    const items = window.findAll('app-menu-item').filter((i) => i.value === 'hr' && i.getClientRects().length > 0);
    items[0]?.shadowRoot?.querySelector('button')?.click();
    await v.updateComplete;
    await new Promise((r) => setTimeout(r, 300));
    return { opened: items.length > 0, changed: v.editorValue !== before };
  })()`);
  check('More menu inserts the horizontal rule', more.opened && more.changed, more);

  // settings menu: line numbers toggle flips the shell state and back
  const settings = await ev(`(async () => {
    const v = document.querySelector('app-viewer');
    const tb = window.findAll('viewer-editor-toolbar')[0];
    const btns = tb.shadowRoot.querySelector('app-toolbar.editor-toolbar').querySelectorAll('app-toolbar-button');
    const open = async () => {
      btns[12].shadowRoot.querySelector('button').click();
      await new Promise((r) => setTimeout(r, 400));
      return window.findAll('app-menu-item').filter((i) => i.value === 'line-numbers' && i.getClientRects().length > 0)[0];
    };
    const item1 = await open();
    item1?.shadowRoot?.querySelector('button')?.click();
    await v.updateComplete;
    const on = v.mdLineNumbers;
    const item2 = await open();
    item2?.shadowRoot?.querySelector('button')?.click();
    await v.updateComplete;
    return { on, off: v.mdLineNumbers };
  })()`);
  check('settings menu toggles line numbers and back', settings.on === 'on' && settings.off === 'off', settings);

  // statusbar: three stat spans and the OK chip on balanced math
  const status = await ev(`(async () => {
    const v = document.querySelector('app-viewer');
    v.editorValue = '# Title\\n\\nSome text with $x^2$ math.\\n';
    await v.updateComplete;
    await new Promise((r) => setTimeout(r, 300));
    const sb = window.findAll('viewer-editor-statusbar')[0];
    const chips = window.findAll('.editor-diag');
    return {
      stats: sb?.shadowRoot?.querySelectorAll('.editor-stats span').length ?? 0,
      chips: chips.length,
      ok: (chips[0]?.className ?? '').includes('is-ok'),
      warn: (chips[0]?.className ?? '').includes('is-warn'),
    };
  })()`);
  check('statusbar shows three stats and the OK chip', status.stats === 3 && status.chips === 1 && status.ok && !status.warn, status);

  // leave the editor quietly
  await ev(`(async () => { document.querySelector('app-viewer').setMode('view'); return 'ok'; })()`);
} catch (e) {
  check('no fatal error', false, String(e));
} finally {
  close();
}
finish('editor');
