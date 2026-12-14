// Gate (dev server): the extracted document modals — the book search modal
// (query wiring and the prompt state), the cross-reference modal (entry card,
// missing-key state, close) and the annotation composer (category picker,
// write/preview tabs, markdown wiring, close). The shell keeps the corpus
// search, the ref resolution and the annotation persistence; the gate drives
// the components through their events.
//
// Prerequisite: a dev server on GATE_DEV_URL (default http://127.0.0.1:3000)
// and an "analysis" book inside BOOKS_DIR (default <repo>/books).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { check, finish, openPage, sleep } from './lib/cdp.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const devUrl = process.env.GATE_DEV_URL ?? 'http://127.0.0.1:3000';
const port = Number(process.env.GATE_DOCMODALS_PORT ?? 9330);
const booksDir = process.env.BOOKS_DIR ?? path.join(root, 'books');
const book = path.join(booksDir, 'analysis');

if (!fs.existsSync(book)) {
  console.error(`docmodals: needs ${book}. Open the analysis book once in the app, or set BOOKS_DIR.`);
  process.exit(1);
}
if (!(await fetch(devUrl).then(() => true).catch(() => false))) {
  console.error(`docmodals: dev server not reachable at ${devUrl}. Start it with: npm run dev`);
  process.exit(1);
}

const { ev, close } = await openPage({ url: devUrl, port, matchUrl: new URL(devUrl).host });
try {
  await sleep(6000); // let the app boot
  await ev(`(async () => { document.querySelector('app-viewer').openBook(${JSON.stringify(book)}); return 'ok'; })()`);
  let rows = 0;
  for (let i = 0; i < 60 && rows === 0; i++) {
    await sleep(500);
    rows = await ev(`window.findAll('.toc-chapter').length`);
  }
  check('analysis book opens (TOC rendered)', rows > 0, { rows });

  // the cross-reference modal: a known key shows the entry card, an unknown
  // key shows the not-found state; the header close resets both flags
  const ref = await ev(`(async () => {
    const v = document.querySelector('app-viewer');
    await v.ensureBookCorpus();
    const keys = [...v.knownRefKeys];
    if (!keys.length) return { keys: 0 };
    await v.openRefModal(keys[0]);
    await v.updateComplete;
    await new Promise((r) => setTimeout(r, 250));
    const portal = document.querySelector('app-modal-portal');
    const modals = [...(portal?.shadowRoot?.querySelectorAll('.portal-shadow-host') ?? [])]
      .flatMap((h) => [...(h.shadowRoot?.querySelectorAll('app-modal') ?? [])]);
    const card = modals.find((m) => m.querySelector('.ref-meta'));
    const meta = card?.querySelector('.ref-meta')?.textContent ?? '';
    const hasMarkdown = Boolean(card?.querySelector('app-markdown'));
    card?.shadowRoot.querySelector('.close-btn')?.click();
    await v.updateComplete;
    await new Promise((r) => setTimeout(r, 250));
    const closed = v.refEntry === null && v.refMissingKey === null;
    await v.openRefModal('zzz-no-such-key');
    await v.updateComplete;
    await new Promise((r) => setTimeout(r, 250));
    const modals2 = [...(portal?.shadowRoot?.querySelectorAll('.portal-shadow-host') ?? [])]
      .flatMap((h) => [...(h.shadowRoot?.querySelectorAll('app-modal') ?? [])]);
    const missing = modals2.find((m) => m.querySelector('.search-empty'));
    missing?.shadowRoot.querySelector('.close-btn')?.click();
    await v.updateComplete;
    await new Promise((r) => setTimeout(r, 250));
    return { keys: keys.length, meta, hasMarkdown, closed, missingState: Boolean(missing), reset: v.refEntry === null && v.refMissingKey === null };
  })()`);
  check(
    'ref modal shows the entry card and the missing-key state, close resets',
    ref.keys > 0 && ref.meta.length > 0 && ref.hasMarkdown && ref.closed && ref.missingState && ref.reset,
    ref
  );

  // the book search modal: the query input reaches the shell state, the prompt
  // state shows for a short query, the header close resets the flag
  const search = await ev(`(async () => {
    const v = document.querySelector('app-viewer');
    await v.openBookSearch();
    await v.updateComplete;
    await new Promise((r) => setTimeout(r, 250));
    const portal = document.querySelector('app-modal-portal');
    const modals = [...(portal?.shadowRoot?.querySelectorAll('.portal-shadow-host') ?? [])]
      .flatMap((h) => [...(h.shadowRoot?.querySelectorAll('app-modal') ?? [])]);
    const modal = modals.find((m) => m.querySelector('.search-modal'));
    const input = modal?.querySelector('.search-modal-input');
    input.value = 'x';
    input.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    await v.updateComplete;
    const shortQuery = v.searchQuery;
    const prompt = Boolean(modal.querySelector('.search-empty'));
    input.value = 'теорема';
    input.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    await v.updateComplete;
    const longQuery = v.searchQuery;
    const resultRows = modal.querySelectorAll('.search-result-row').length;
    modal.shadowRoot.querySelector('.close-btn')?.click();
    await v.updateComplete;
    return { open: shortQuery === 'x' && longQuery === 'теорема', prompt, resultRows, closed: v.searchOpen === false };
  })()`);
  check(
    'search modal wires the query input and the close',
    search.open && search.prompt && search.closed,
    search
  );

  // the annotation composer: the category picker, the tabs and the markdown
  // textarea reach the shell modal state; the header close resets it
  const ann = await ev(`(async () => {
    const v = document.querySelector('app-viewer');
    await v.openAnnotationComposer({ targetType: 'block', category: 'note', blockLine: 3, blockSnippet: 'snippet' });
    await v.updateComplete;
    await new Promise((r) => setTimeout(r, 250));
    const portal = document.querySelector('app-modal-portal');
    const modals = [...(portal?.shadowRoot?.querySelectorAll('.portal-shadow-host') ?? [])]
      .flatMap((h) => [...(h.shadowRoot?.querySelectorAll('app-modal') ?? [])]);
    const modal = modals.find((m) => m.querySelector('.ann-modal'));
    const catBtns = modal?.querySelectorAll('.ann-cat-btn') ?? [];
    catBtns[1]?.click(); // important
    await v.updateComplete;
    const category = v.annotationModal?.category;
    const tabs = modal.querySelectorAll('.ann-modal-tab');
    tabs[1]?.click(); // preview
    await v.updateComplete;
    const preview = Boolean(modal.querySelector('.ann-modal-preview'));
    tabs[0]?.click(); // write
    await v.updateComplete;
    const ta = modal.querySelector('.ann-composer-textarea');
    ta.value = 'test markdown';
    ta.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    await v.updateComplete;
    const markdown = v.annotationModal?.markdown;
    modal.shadowRoot.querySelector('.close-btn')?.click();
    await v.updateComplete;
    return { hasModal: Boolean(modal), catBtns: catBtns.length, category, preview, markdown, closed: v.annotationModal === null };
  })()`);
  check(
    'annotation composer wires category, tabs, markdown and close',
    ann.hasModal && ann.catBtns === 3 && ann.category === 'important' && ann.preview && ann.markdown === 'test markdown' && ann.closed,
    ann
  );

  // the footer buttons: Cancel and Save must both close the dialog (regression:
  // a swapped template left the portal copy of app-modal open)
  const ann2 = await ev(`(async () => {
    const v = document.querySelector('app-viewer');
    await v.openAnnotationComposer({ targetType: 'block', category: 'note', blockLine: 4, blockSnippet: 'snippet2' });
    await v.updateComplete;
    await new Promise((r) => setTimeout(r, 250));
    const portal = document.querySelector('app-modal-portal');
    const modals = [...(portal?.shadowRoot?.querySelectorAll('.portal-shadow-host') ?? [])]
      .flatMap((h) => [...(h.shadowRoot?.querySelectorAll('app-modal') ?? [])]);
    const modal = modals.find((m) => m.querySelector('.ann-modal'));
    [...modal.querySelectorAll('app-button')].find((b) => b.variant === 'secondary').click(); // Cancel
    await v.updateComplete;
    await new Promise((r) => setTimeout(r, 300));
    const cancelClosed = v.annotationModal === null && !modal.open;
    await v.openAnnotationComposer({ targetType: 'block', category: 'note', blockLine: 5, blockSnippet: 'snippet3' });
    await v.updateComplete;
    await new Promise((r) => setTimeout(r, 250));
    const modal2 = modals.find((m) => m.querySelector('.ann-modal'));
    const reopened = Boolean(modal2.querySelector('.ann-modal'));
    const ta = modal2.querySelector('.ann-composer-textarea');
    ta.value = 'cancel-save test';
    ta.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    await v.updateComplete;
    [...modal2.querySelectorAll('app-button')].find((b) => b.variant === 'primary').click(); // Save
    await v.updateComplete;
    await new Promise((r) => setTimeout(r, 300));
    return { cancelClosed, saveClosed: v.annotationModal === null && !modal2.open, reopened };
  })()`);
  check('annotation modal closes via Cancel and Save', ann2.cancelClosed && ann2.saveClosed && ann2.reopened, ann2);
} catch (e) {
  check('no fatal error', false, String(e));
} finally {
  close();
}
finish('docmodals');
