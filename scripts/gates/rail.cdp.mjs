// Gate (dev server): the extracted viewer-rail — the outline/annotations/bookmarks
// tabs, the outline jump, the annotation controls through real clicks, the close
// button and the mobile fixed-overlay branch. Complements newfeats (which drives
// the rail state directly) after the app-viewer split
// (plan/6-split-app-viewer.md, step 2.4).
//
// Prerequisite: a dev server on GATE_DEV_URL (default http://127.0.0.1:3101),
// started with `npm run dev` from the repository root. Needs the `analysis` book
// inside BOOKS_DIR.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { openPage, check, finish, sleep } from './lib/cdp.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const book = path.join(root, 'books', 'analysis');
const devUrl = process.env.GATE_DEV_URL ?? 'http://127.0.0.1:3101';
const port = Number(process.env.GATE_RAIL_PORT ?? 9318);

if (!(await fetch(devUrl).then(() => true).catch(() => false))) {
  console.error(`rail: dev server not reachable at ${devUrl}. Start it with: npm run dev`);
  process.exit(1);
}

const { send, ev, close } = await openPage({
  url: devUrl,
  port,
  matchUrl: new URL(devUrl).host,
  profileName: `matan-gate-chrome-rail-${port}`,
});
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

  // inspect the rail shape
  await sleep(800);
  const shape = await ev(`(() => {
    const v = document.querySelector('app-viewer');
    const rail = v.shadowRoot.querySelector('viewer-rail');
    const aside = rail?.shadowRoot?.querySelector('.reader-outline');
    const cs = rail ? getComputedStyle(rail) : null;
    return {
      hasRail: Boolean(rail),
      hostDisplay: cs?.display,
      width: aside?.getBoundingClientRect().width ?? 0,
      tabs: rail?.shadowRoot?.querySelectorAll('.outline-tab-btn').length ?? 0,
      outlineItems: rail?.shadowRoot?.querySelectorAll('.outline-item').length ?? 0,
    };
  })()`);
  check('viewer-rail renders with its outline tab', shape.hasRail && shape.tabs >= 2 && shape.outlineItems > 0, shape);
  check('host is display:contents (aside stays a .content flex item)', shape.hostDisplay === 'contents', shape);
  check('rail keeps its width (default 250px from the shell state)', Math.abs(shape.width - 250) < 2, shape);

  // outline item click scrolls to the heading and marks the row active
  const jumped = await ev(`(async () => {
    const rail = document.querySelector('app-viewer').shadowRoot.querySelector('viewer-rail');
    rail.shadowRoot.querySelectorAll('.outline-item')[1].click();
    await new Promise((r) => setTimeout(r, 1200));
    return {
      active: rail.shadowRoot.querySelectorAll('.outline-item.is-active').length,
    };
  })()`);
  check('outline click activates the heading row', jumped.active >= 1, jumped);

  // annotations: seed them, switch to the notes tab, drive filter and search
  // through real clicks/typing inside the component
  const notes = await ev(`(async () => {
    const v = document.querySelector('app-viewer');
    v.railTab = 'notes';
    v.notesSearch = '';
    v.notesCategoryFilter = 'all';
    v.docAnnotations = [
      { id: 'g1', targetType: 'block', category: 'note', blockLine: 3, blockSnippet: 'Первое', markdown: 'note one', createdAt: 1, updatedAt: 1 },
      { id: 'g2', targetType: 'block', category: 'important', blockLine: 5, blockSnippet: 'Второе', markdown: 'exam point', createdAt: 2, updatedAt: 2 },
    ];
    await v.updateComplete;
    const rail = v.shadowRoot.querySelector('viewer-rail');
    const controls = rail.shadowRoot.querySelectorAll('.notes-filter-btn').length;
    const items = rail.shadowRoot.querySelectorAll('.notes-rail-item').length;
    const footer = Boolean(rail.shadowRoot.querySelector('.rail-export-btn'));
    // category filter through a real click
    rail.shadowRoot.querySelector('.notes-filter-btn.is-cat-important').click();
    await v.updateComplete;
    const filtered = v.notesCategoryFilter;
    const filteredItems = rail.shadowRoot.querySelectorAll('.notes-rail-item').length;
    // search through a real input event
    rail.shadowRoot.querySelector('.notes-filter-btn:not(.is-cat-important)').click();
    await v.updateComplete;
    const input = rail.shadowRoot.querySelector('.toc-search-input');
    input.value = 'exam';
    input.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    await v.updateComplete;
    const searched = v.notesSearch;
    const searchItems = rail.shadowRoot.querySelectorAll('.notes-rail-item').length;
    // clear through the clear button
    rail.shadowRoot.querySelector('.toc-search-clear').click();
    await v.updateComplete;
    return { controls, items, footer, filtered, filteredItems, searched, searchItems, cleared: v.notesSearch };
  })()`);
  check(
    'notes controls render and filter/search/reset work through clicks',
    notes.controls === 4 &&
      notes.items === 2 &&
      notes.footer &&
      notes.filtered === 'important' &&
      notes.filteredItems === 1 &&
      notes.searched === 'exam' &&
      notes.searchItems === 1 &&
      notes.cleared === '',
    notes
  );

  // bookmarks tab: empty state + export footer
  const bookmarks = await ev(`(async () => {
    const v = document.querySelector('app-viewer');
    v.railTab = 'bookmarks';
    v.bookmarks = [];
    await v.updateComplete;
    const rail = v.shadowRoot.querySelector('viewer-rail');
    return {
      empty: rail.shadowRoot.querySelectorAll('.notes-rail-empty').length,
      footer: Boolean(rail.shadowRoot.querySelector('.rail-export-btn')),
    };
  })()`);
  check('bookmarks tab shows the empty state with the export footer', bookmarks.empty === 1 && bookmarks.footer, bookmarks);

  // close button hides the rail (desktop branch: toggleOutline)
  const closed = await ev(`(async () => {
    const v = document.querySelector('app-viewer');
    v.shadowRoot.querySelector('viewer-rail').shadowRoot.querySelector('.outline-close-btn').click();
    await new Promise((r) => setTimeout(r, 500));
    return { railGone: !v.shadowRoot.querySelector('viewer-rail'), outlineOpen: v.outlineOpen };
  })()`);
  check('close button hides the rail', closed.railGone && closed.outlineOpen === false, closed);

  // mobile branch: the rail is a fixed overlay above the backdrop
  await send('Emulation.setDeviceMetricsOverride', { width: 420, height: 820, deviceScaleFactor: 1, mobile: true });
  await sleep(1500);
  await ev(`(() => { const v = document.querySelector('app-viewer'); v.outlineOpen = true; v.requestUpdate(); return 'ok'; })()`);
  await sleep(800);
  const mobile = await ev(`(() => {
    const rail = document.querySelector('app-viewer').shadowRoot.querySelector('viewer-rail');
    const aside = rail?.shadowRoot?.querySelector('.reader-outline');
    const cs = aside ? getComputedStyle(aside) : null;
    return { position: cs?.position, zIndex: cs?.zIndex };
  })()`);
  check('mobile: rail is a fixed overlay (z-index 46)', mobile.position === 'fixed' && mobile.zIndex === '46', mobile);

  const mobileClosed = await ev(`(async () => {
    const v = document.querySelector('app-viewer');
    v.shadowRoot.querySelector('viewer-rail').shadowRoot.querySelector('.outline-close-btn').click();
    await new Promise((r) => setTimeout(r, 500));
    return { railGone: !v.shadowRoot.querySelector('viewer-rail'), outlineOpen: v.outlineOpen };
  })()`);
  check('mobile: close button hides the rail', mobileClosed.railGone && mobileClosed.outlineOpen === false, mobileClosed);

  await send('Emulation.clearDeviceMetricsOverride');
} catch (e) {
  check('no fatal error', false, String(e));
} finally {
  close();
}
finish('rail');
