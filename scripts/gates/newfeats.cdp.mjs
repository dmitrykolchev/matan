// Gate (dev server): the study features work end to end — bookmarks, annotation
// categories/filters/search, editor image paste, editor diagnostics, library
// search and sort, metadata editing and study-notes export.
//
// Prerequisite: a dev server on GATE_DEV_URL (default http://127.0.0.1:3101)
// and an "analysis" book inside BOOKS_DIR (default <repo>/books); the
// "user-guide" book must be in the app's own library. The gate edits the
// guide book.yaml temporarily and restores it; the pasted image is deleted
// afterwards.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { check, finish, openPage, sleep } from './lib/cdp.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const devUrl = process.env.GATE_DEV_URL ?? 'http://127.0.0.1:3000';
const port = Number(process.env.GATE_DEV_PORT ?? 9312);
const booksDir = process.env.BOOKS_DIR ?? path.join(root, 'books');
const bookRoot = path.join(booksDir, 'analysis');
const pastedPng = path.join(bookRoot, 'images', 'pasted-test.png');
// 1×1 transparent PNG
const png =
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg==';

if (!fs.existsSync(bookRoot)) {
  console.error(`newfeats: needs ${bookRoot}. Open the analysis book once in the app, or set BOOKS_DIR.`);
  process.exit(1);
}
if (!(await fetch(devUrl).then(() => true).catch(() => false))) {
  console.error(`newfeats: dev server not reachable at ${devUrl}. Start it with: npm run dev`);
  process.exit(1);
}

const { ev, close } = await openPage({ url: devUrl, port, matchUrl: new URL(devUrl).host });
try {
  await sleep(6000);

  // open the analysis book
  await ev(`(async () => { document.querySelector('app-viewer').openBook(${JSON.stringify(bookRoot)}); return 'ok'; })()`);
  let rows = 0;
  for (let i = 0; i < 40 && rows === 0; i++) {
    await sleep(500);
    rows = await ev(`window.findAll('.toc-chapter').length`);
  }
  check('analysis book opens with a TOC', rows > 0, { rows });

  // bookmarks: add, list in the rail, remove. The section starts from a clean
  // in-memory state: an earlier run (or its export check) can leave a bookmark
  // behind in localStorage, and toggleBookmark would then not add a fresh one.
  const bookmarkAdd = await ev(`(async () => {
    const v = document.querySelector('app-viewer');
    v.railTab = 'bookmarks';
    v.bookmarks = [];
    v.toggleBookmark();
    await v.updateComplete;
    return { n: v.bookmarks.length, rail: window.findAll('.notes-rail-item').length };
  })()`);
  check('bookmark can be added and shown in the rail', bookmarkAdd.n === 1 && bookmarkAdd.rail >= 1, bookmarkAdd);
  const bookmarkRemove = await ev(`(async () => {
    const v = document.querySelector('app-viewer');
    v.toggleBookmark();
    await v.updateComplete;
    return v.bookmarks.length;
  })()`);
  check('bookmark can be removed', bookmarkRemove === 0, { left: bookmarkRemove });

  // annotation categories, filter, search
  const ann = await ev(`(async () => {
    const v = document.querySelector('app-viewer');
    v.railTab = 'notes';
    v.notesSearch = '';
    v.notesCategoryFilter = 'all';
    v.docAnnotations = [
      { id: 'a1', targetType: 'block', category: 'note', blockLine: 3, blockSnippet: 'Первое', markdown: 'note one', createdAt: 1, updatedAt: 1 },
      { id: 'a2', targetType: 'block', category: 'important', blockLine: 5, blockSnippet: 'Второе', markdown: 'exam point', createdAt: 2, updatedAt: 2 },
      { id: 'a3', targetType: 'block', category: 'question', blockLine: 7, blockSnippet: 'Третье', markdown: 'what is this', createdAt: 3, updatedAt: 3 },
    ];
    await v.updateComplete;
    const all = window.findAll('.notes-rail-item').length;
    v.notesCategoryFilter = 'important';
    await v.updateComplete;
    const important = window.findAll('.notes-rail-item').length;
    v.notesCategoryFilter = 'all';
    v.notesSearch = 'exam';
    await v.updateComplete;
    const searched = window.findAll('.notes-rail-item').length;
    return { all, important, searched };
  })()`);
  check('annotations render, filter by category and search', ann.all === 3 && ann.important === 1 && ann.searched === 1, ann);

  // editor: image paste from the clipboard
  await ev(`(async () => { document.querySelector('app-viewer').setMode('edit'); return 'ok'; })()`);
  await sleep(5000);
  await ev(`(async () => {
    const host = window.findAll('app-code-editor')[0].shadowRoot.querySelector('.editor-host');
    const bytes = Uint8Array.from(atob(${JSON.stringify(png)}), (c) => c.charCodeAt(0));
    const dt = new DataTransfer();
    dt.items.add(new File([bytes], 'pasted-test.png', { type: 'image/png' }));
    host.dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true }));
    return 'dispatched';
  })()`);
  await sleep(2500);
  const paste = await ev(`(() => {
    const v = document.querySelector('app-viewer');
    return { has: v.editorValue.includes('pasted-test') };
  })()`);
  check('pasted image lands in the editor markdown', paste.has === true, paste);
  check('pasted image is written to the book folder', fs.existsSync(pastedPng), { file: pastedPng });

  // editor diagnostics: the status bar shows one chip with the active math
  // issue; clicking it reveals the line and cycles to the next issue
  const diag = await ev(`(async () => {
    const v = document.querySelector('app-viewer');
    // $x{ is an inline math span left open by the blank line, $$y} closes a display
    // fence with one closing brace too many: three issues for the chip to cycle
    v.editorValue = atob('0JfQsNCz0L7Qu9C+0LLQvtC6CgokeHsKCiQkeX0KCtCi0LXQutGB0YIK');
    await v.updateComplete;
    const chips = window.findAll('.editor-diag');
    const warn = (chips[0]?.className ?? '').includes('is-warn');
    const text0 = (chips[0]?.textContent ?? '').replace(/\\s+/g, ' ').trim();
    chips[0].click();
    await v.updateComplete;
    const chips2 = window.findAll('.editor-diag');
    const text1 = (chips2[0]?.textContent ?? '').replace(/\\s+/g, ' ').trim();
    return { count: chips.length, warn, index: v.diagIndex, text0, text1 };
  })()`);
  check(
    'editor diagnostics show one warning chip and cycle through the issues',
    diag.count === 1 && diag.warn === true && diag.index === 1 && diag.text1.includes('2/3') && diag.text1 !== diag.text0,
    diag
  );

  // library: filter and sort
  const library = await ev(`(async () => {
    const v = document.querySelector('app-viewer');
    v.setMode('view');
    v.screen = 'start';
    v.libraryFilter = 'analysis';
    await v.updateComplete;
    const filtered = v.filteredAndSortedTiles().map((t) => t.name);
    v.libraryFilter = '';
    v.setLibrarySort('title');
    await v.updateComplete;
    const items = v.filteredAndSortedTiles().map((t) => ({ name: t.name, title: t.title || t.name }));
    return { filtered, items, lang: v.currentLang, sort: v.librarySort };
  })()`);
  // titles sort by the UI language's collation, not by folder name (the two
  // orders only coincide in some locales), so the expectation is recomputed
  // with the same comparator the app uses
  const titleSorted = [...library.items].sort((a, b) => a.title.localeCompare(b.title, library.lang));
  check(
    'library filter finds the book and title sort is alphabetical',
    library.filtered.length >= 1 &&
      library.items.length > 0 &&
      library.sort === 'title' &&
      JSON.stringify(library.items) === JSON.stringify(titleSorted),
    library
  );

  // metadata: edit the book.yaml of the library's user-guide copy where the
  // app actually keeps it (the library folder comes from the app settings and
  // may differ from BOOKS_DIR), verify on disk, restore. Saving closes the
  // editor (metaEditMode goes back to false), so the proof is the file content.
  const metaRoot = await ev(`(() => {
    const v = document.querySelector('app-viewer');
    const tile = v.tiles.find((t) => t.name === 'user-guide');
    return tile ? tile.root : null;
  })()`);
  check('the app library has the user-guide book', typeof metaRoot === 'string' && metaRoot.length > 0, { metaRoot });
  if (typeof metaRoot === 'string' && metaRoot.length > 0) {
    const metaYaml = path.join(metaRoot, 'book.yaml');
    const yamlBefore = fs.readFileSync(metaYaml, 'utf8');
    try {
      const metaEdit = await ev(`(async () => {
        const v = document.querySelector('app-viewer');
        const tile = v.tiles.find((t) => t.name === 'user-guide');
        v.openMeta(tile, true);
        await v.updateComplete;
        v.metaDraft = { ...v.metaDraft, description: 'meta-edit-test' };
        await v.saveMetaModal();
        await v.updateComplete;
        return { editMode: v.metaEditMode, notice: v.notice };
      })()`);
      await sleep(1500);
      const yamlSaved = fs.readFileSync(metaYaml, 'utf8').includes('meta-edit-test');
      check('book metadata edit is saved to book.yaml', yamlSaved === true, metaEdit);
    } finally {
      fs.writeFileSync(metaYaml, yamlBefore); // never leave the probe edit behind
    }
  } else {
    check('book metadata edit is saved to book.yaml', false, 'no user-guide tile in the app library');
  }

  // export: with notes + bookmark, then the empty case
  const exportFull = await ev(`(async () => {
    const v = document.querySelector('app-viewer');
    v.docAnnotations = [{ id: 'a1', targetType: 'block', category: 'note', blockLine: 3, blockSnippet: 'Первое', markdown: 'note one', createdAt: 1, updatedAt: 1 }];
    v.toggleBookmark();
    await v.exportStudyNotes();
    return v.notice;
  })()`);
  check('study notes export reports a result', typeof exportFull === 'string' && exportFull.length > 0, { exportFull });
  const exportEmpty = await ev(`(async () => {
    const v = document.querySelector('app-viewer');
    v.docAnnotations = [];
    v.bookmarks = [];
    await v.exportStudyNotes();
    return v.notice;
  })()`);
  check('empty study notes export reports the empty case', typeof exportEmpty === 'string' && exportEmpty.length > 0, { exportEmpty });
} catch (e) {
  check('no fatal error', false, String(e));
} finally {
  try {
    if (fs.existsSync(pastedPng)) fs.rmSync(pastedPng, { force: true });
  } catch {}
  close();
}
finish('newfeats');
