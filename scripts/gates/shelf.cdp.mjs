// Gate (dev server): the extracted viewer-library-shelf — the tile grid mirrors
// the shell tile list, the search filter empties it, the clear button resets
// the filter, the sort buttons change the shell sort state, and the «open»
// action tile opens the book dialog.
//
// Prerequisite: a dev server on GATE_DEV_URL (default http://127.0.0.1:3000)
// with a non-empty library (the repo books, e.g. <repo>/books/analysis).
import { check, finish, openPage, sleep } from './lib/cdp.mjs';

const devUrl = process.env.GATE_DEV_URL ?? 'http://127.0.0.1:3000';
const port = Number(process.env.GATE_SHELF_PORT ?? 9328);

if (!(await fetch(devUrl).then(() => true).catch(() => false))) {
  console.error(`shelf: dev server not reachable at ${devUrl}. Start it with: npm run dev`);
  process.exit(1);
}

const { ev, close } = await openPage({ url: devUrl, port, matchUrl: new URL(devUrl).host });
try {
  await sleep(6000); // let the app boot and the library load
  // the persisted layout may land on a book: go back to the start screen
  await ev(`(() => { const v = document.querySelector('app-viewer'); v.screen = 'start'; v.requestUpdate(); return 'ok'; })()`);
  let tiles = -1;
  for (let i = 0; i < 60 && tiles < 0; i++) {
    await sleep(500);
    tiles = await ev(`document.querySelector('app-viewer')?.tiles?.length ?? -1`);
  }
  check('library loads its tiles', tiles > 0, { tiles });
  // let the shelf component finish its first render before inspecting the grid
  await ev(`(async () => { const shelf = window.findAll('viewer-library-shelf')[0]; await shelf?.updateComplete; return 'ok'; })()`);

  const grid = await ev(`(() => {
    const shelf = window.findAll('viewer-library-shelf')[0];
    const sr = shelf?.shadowRoot;
    const tiles = sr ? sr.querySelectorAll('.tile').length : 0;
    const actions = sr ? sr.querySelectorAll('.tile-action').length : 0;
    return { hasShelf: Boolean(shelf), tiles, actions, total: document.querySelector('app-viewer').tiles.length };
  })()`);
  check('shelf renders the tile grid (books + two action tiles)', grid.hasShelf && grid.tiles === grid.total + grid.actions && grid.actions === 2, grid);

  const filtered = await ev(`(async () => {
    const v = document.querySelector('app-viewer');
    const shelf = window.findAll('viewer-library-shelf')[0];
    const input = shelf?.shadowRoot?.querySelector('.library-search-input');
    input.value = 'zzz-no-match-xyz';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    await v.updateComplete;
    await new Promise((r) => setTimeout(r, 200));
    const bookTiles = window.findAll('viewer-library-shelf')[0].shadowRoot.querySelectorAll('.tile:not(.tile-action)').length;
    return { filter: v.libraryFilter, bookTiles, empty: window.findAll('.start-empty').length };
  })()`);
  check('search filter empties the grid and shows the empty state', filtered.filter === 'zzz-no-match-xyz' && filtered.bookTiles === 0 && filtered.empty === 1, filtered);

  const cleared = await ev(`(async () => {
    const v = document.querySelector('app-viewer');
    const clear = window.findAll('.toc-search-clear')[0];
    clear?.click();
    await v.updateComplete;
    await new Promise((r) => setTimeout(r, 200));
    return { filter: v.libraryFilter, bookTiles: window.findAll('viewer-library-shelf')[0].shadowRoot.querySelectorAll('.tile:not(.tile-action)').length, total: v.tiles.length };
  })()`);
  check('clear button resets the filter', cleared.filter === '' && cleared.bookTiles === cleared.total, cleared);

  const sorted = await ev(`(async () => {
    const v = document.querySelector('app-viewer');
    const btns = window.findAll('viewer-library-shelf')[0].shadowRoot.querySelectorAll('.library-sort-btn');
    btns[1].click(); // title
    await v.updateComplete;
    return { sort: v.librarySort, active: btns[1].className.includes('is-active') };
  })()`);
  check('sort button switches the shell sort state', sorted.sort === 'title' && sorted.active, sorted);

  const opened = await ev(`(async () => {
    const v = document.querySelector('app-viewer');
    const action = window.findAll('viewer-library-shelf')[0].shadowRoot.querySelector('.tile-action');
    action.click();
    await v.updateComplete;
    const open = v.bookOpen;
    v.bookOpen = false; // cleanup: close the dialog again
    await v.updateComplete;
    return { open };
  })()`);
  check('open tile opens the book dialog', opened.open === true, opened);
} catch (e) {
  check('no fatal error', false, String(e));
} finally {
  close();
}
finish('shelf');
