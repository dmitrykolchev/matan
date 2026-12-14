// Gate (dev server): the extracted viewer-mobile-sheet — the bottom sheet with
// the nav/view/study/app groups, the close-then-act ordering (mode switch), the
// zoom step, and the close via the header button and the backdrop.
// Complements sidebar.cdp after the app-viewer split (plan/6-split-app-viewer.md, step 2.3).
//
// Prerequisite: a dev server on GATE_DEV_URL (default http://127.0.0.1:3101),
// started with `npm run dev` from the repository root.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { openPage, check, finish, sleep } from './lib/cdp.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const guide = path.join(root, 'examples', 'user-guide-en');
const devUrl = process.env.GATE_DEV_URL ?? 'http://127.0.0.1:3101';
const port = Number(process.env.GATE_MOBILE_PORT ?? 9317);

if (!(await fetch(devUrl).then(() => true).catch(() => false))) {
  console.error(`mobilesheet: dev server not reachable at ${devUrl}. Start it with: npm run dev`);
  process.exit(1);
}

const { send, ev, close } = await openPage({
  url: devUrl,
  port,
  matchUrl: new URL(devUrl).host,
  profileName: `matan-gate-chrome-mobilesheet-${port}`,
});
try {
  await sleep(6000); // let the app boot
  await ev(`(async () => { document.querySelector('app-viewer').openBook(${JSON.stringify(guide)}); return 'ok'; })()`);
  // the persisted layout may keep the sidebar closed (a previous run ended on
  // the mobile branch); open it explicitly so the check is deterministic
  await ev(`(() => { const v = document.querySelector('app-viewer'); v.sidebarOpen = true; v.requestUpdate(); return 'ok'; })()`);
  let rows = 0;
  for (let i = 0; i < 60 && rows === 0; i++) {
    await sleep(500);
    rows = await ev(`window.findAll('.toc-chapter').length`);
  }
  check('book opens (TOC rendered)', rows > 0, { rows });

  // desktop: no sheet at all
  const desktop = await ev(`(() => Boolean(document.querySelector('app-viewer').shadowRoot.querySelector('viewer-mobile-sheet')))()`);
  check('desktop: no mobile sheet', desktop === false, { desktop });

  // mobile: open the sheet via the topbar menu button
  await send('Emulation.setDeviceMetricsOverride', { width: 420, height: 820, deviceScaleFactor: 1, mobile: true });
  await sleep(1500);
  await ev(`(() => {
    const tb = document.querySelector('app-viewer').shadowRoot.querySelector('viewer-topbar');
    tb.shadowRoot.querySelector('.mobile-icon-btn[aria-expanded]').click();
    return 'ok';
  })()`);
  let sheetRows = 0;
  for (let i = 0; i < 20 && sheetRows === 0; i++) {
    await sleep(400);
    sheetRows = await ev(`window.findAll('.mobile-sheet-btn').length`);
  }
  check('mobile: sheet opens from the topbar menu button', sheetRows > 0, { sheetRows });

  const shape = await ev(`(() => {
    const v = document.querySelector('app-viewer');
    const ms = v.shadowRoot.querySelector('viewer-mobile-sheet');
    const sheet = ms?.shadowRoot?.querySelector('.mobile-sheet');
    const cs = sheet ? getComputedStyle(sheet) : null;
    return {
      hostDisplay: ms ? getComputedStyle(ms).display : '',
      position: cs?.position,
      zIndex: cs?.zIndex,
      sections: ms?.shadowRoot?.querySelectorAll('.mobile-sheet-section-title').length ?? 0,
      buttons: ms?.shadowRoot?.querySelectorAll('.mobile-sheet-btn').length ?? 0,
      zoom: (ms?.shadowRoot?.querySelector('.mobile-zoom-val')?.textContent ?? '').trim(),
    };
  })()`);
  check('sheet is a fixed overlay (z-index 48)', shape.position === 'fixed' && shape.zIndex === '48', shape);
  check('host is display:contents', shape.hostDisplay === 'contents', shape);
  check('four groups render with buttons and the zoom value', shape.sections === 4 && shape.buttons > 10 && /%$/.test(shape.zoom), shape);

  // zoom step: the sheet stays open, the scale goes up
  const zoomed = await ev(`(async () => {
    const ms = document.querySelector('app-viewer').shadowRoot.querySelector('viewer-mobile-sheet');
    ms.shadowRoot.querySelectorAll('.mobile-step-btn')[1].click(); // zoom in
    await new Promise((r) => setTimeout(r, 400));
    return {
      scale: document.querySelector('app-viewer').readerScale,
      stillOpen: Boolean(document.querySelector('app-viewer').shadowRoot.querySelector('viewer-mobile-sheet')),
    };
  })()`);
  check('zoom step raises the scale and keeps the sheet open', zoomed.scale > 100 && zoomed.stillOpen, zoomed);

  // mode switch: closes the sheet first, then applies the mode
  const mode = await ev(`(async () => {
    const ms = document.querySelector('app-viewer').shadowRoot.querySelector('viewer-mobile-sheet');
    ms.shadowRoot.querySelectorAll('.mobile-mode-btn')[1].click(); // split
    await new Promise((r) => setTimeout(r, 500));
    const v = document.querySelector('app-viewer');
    return { mode: v.mode, sheetGone: !v.shadowRoot.querySelector('viewer-mobile-sheet'), menuOpen: v.mobileMenuOpen };
  })()`);
  check('mode button closes the sheet and applies the mode', mode.mode === 'split' && mode.sheetGone && !mode.menuOpen, mode);

  // reopen, then the header close button
  await ev(`(() => {
    const tb = document.querySelector('app-viewer').shadowRoot.querySelector('viewer-topbar');
    tb.shadowRoot.querySelector('.mobile-icon-btn[aria-expanded]').click();
    return 'ok';
  })()`);
  await sleep(800);
  const closed = await ev(`(async () => {
    const v = document.querySelector('app-viewer');
    v.shadowRoot.querySelector('viewer-mobile-sheet').shadowRoot.querySelector('.outline-close-btn').click();
    await new Promise((r) => setTimeout(r, 400));
    return { sheetGone: !v.shadowRoot.querySelector('viewer-mobile-sheet'), menuOpen: v.mobileMenuOpen };
  })()`);
  check('header close button hides the sheet', closed.sheetGone && !closed.menuOpen, closed);

  // reopen, then the backdrop click closes the overlays
  await ev(`(() => {
    const tb = document.querySelector('app-viewer').shadowRoot.querySelector('viewer-topbar');
    tb.shadowRoot.querySelector('.mobile-icon-btn[aria-expanded]').click();
    return 'ok';
  })()`);
  await sleep(800);
  const backdrop = await ev(`(async () => {
    const v = document.querySelector('app-viewer');
    const bd = v.shadowRoot.querySelector('.mobile-backdrop');
    if (!bd) return { backdrop: false };
    bd.click();
    await new Promise((r) => setTimeout(r, 400));
    return { backdrop: true, sheetGone: !v.shadowRoot.querySelector('viewer-mobile-sheet'), menuOpen: v.mobileMenuOpen };
  })()`);
  check('backdrop click closes the sheet', backdrop.backdrop && backdrop.sheetGone && !backdrop.menuOpen, backdrop);

  await send('Emulation.clearDeviceMetricsOverride');
} catch (e) {
  check('no fatal error', false, String(e));
} finally {
  close();
}
finish('mobilesheet');
