// Gate (dev server): the extracted viewer-ref-popover — the cross-reference
// hover preview shows from the shell's focus-hover path, the pointer-enter
// intent cancels the pending hide, open-full opens the reference modal and
// clears the popover, Escape closes the modal and hides the popover.
//
// Prerequisite: a dev server on GATE_DEV_URL (default http://127.0.0.1:3000)
// and an "analysis" book inside BOOKS_DIR (default <repo>/books).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { check, finish, openPage, sleep } from './lib/cdp.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const devUrl = process.env.GATE_DEV_URL ?? 'http://127.0.0.1:3000';
const port = Number(process.env.GATE_REFPOP_PORT ?? 9327);
const booksDir = process.env.BOOKS_DIR ?? path.join(root, 'books');
const book = path.join(booksDir, 'analysis');

if (!fs.existsSync(book)) {
  console.error(`refpop: needs ${book}. Open the analysis book once in the app, or set BOOKS_DIR.`);
  process.exit(1);
}
if (!(await fetch(devUrl).then(() => true).catch(() => false))) {
  console.error(`refpop: dev server not reachable at ${devUrl}. Start it with: npm run dev`);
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

  // the focus-hover path shows the popover immediately (no 150ms delay)
  const shown = await ev(`(async () => {
    const v = document.querySelector('app-viewer');
    await v.ensureBookCorpus();
    const keys = [...v.knownRefKeys];
    if (!keys.length) return { keys: 0 };
    v.handleRefHover({ key: keys[0], fromFocus: true, rect: { left: 200, top: 200, right: 300, bottom: 224 } });
    await v.updateComplete;
    const host = window.findAll('viewer-ref-popover')[0];
    const title = host?.shadowRoot?.querySelector('.ref-hover-title')?.textContent ?? '';
    return { keys: keys.length, hasPopover: Boolean(host), title, expected: v.hoverRef?.entry?.title ?? '' };
  })()`);
  check(
    'hover popover renders from the focus path with the entry title',
    shown.keys > 0 && shown.hasPopover && shown.title === shown.expected && shown.title.length > 0,
    shown
  );

  // pointer-enter on the popover cancels the pending hide timer
  const cancel = await ev(`(async () => {
    const v = document.querySelector('app-viewer');
    v.handleRefHoverLeave(); // arms the 180ms hide timer
    const armed = v.hoverHideTimer !== null;
    const host = window.findAll('viewer-ref-popover')[0];
    host?.shadowRoot?.querySelector('.ref-hover-popover')?.dispatchEvent(new PointerEvent('pointerenter'));
    await new Promise((r) => setTimeout(r, 350));
    return { armed, stillThere: window.findAll('viewer-ref-popover').length > 0 };
  })()`);
  check('pointer-enter cancels the pending hide', cancel.armed && cancel.stillThere, cancel);

  // open-full opens the reference modal and clears the popover
  const openFull = await ev(`(async () => {
    const v = document.querySelector('app-viewer');
    const host = window.findAll('viewer-ref-popover')[0];
    host?.shadowRoot?.querySelector('.ref-hover-btn')?.click();
    await v.updateComplete;
    return { refEntry: Boolean(v.refEntry), hoverCleared: v.hoverRef === null, gone: window.findAll('viewer-ref-popover').length === 0 };
  })()`);
  check('open-full opens the reference modal and clears the popover', openFull.refEntry && openFull.hoverCleared && openFull.gone, openFull);

  // Escape closes the modal; a second Escape hides a freshly shown popover
  const escape = await ev(`(async () => {
    const v = document.querySelector('app-viewer');
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await v.updateComplete;
    const modalClosed = v.refEntry === null && v.refMissingKey === null;
    const keys = [...v.knownRefKeys];
    v.handleRefHover({ key: keys[0], fromFocus: true, rect: { left: 200, top: 200, right: 300, bottom: 224 } });
    await v.updateComplete;
    const shownAgain = window.findAll('viewer-ref-popover').length === 1;
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    await v.updateComplete;
    return { modalClosed, shownAgain, hidden: v.hoverRef === null && window.findAll('viewer-ref-popover').length === 0 };
  })()`);
  check('Escape closes the modal and hides the popover', escape.modalClosed && escape.shownAgain && escape.hidden, escape);
} catch (e) {
  check('no fatal error', false, String(e));
} finally {
  close();
}
finish('refpop');
