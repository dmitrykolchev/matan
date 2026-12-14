// Gate (dev server): the extracted viewer-meta-modal — the tile's info button
// opens the card in the portal, the edit form renders with the draft inputs,
// a field change reaches the shell draft state, cancel returns to the card and
// the header close resets both flags.
//
// Prerequisite: a dev server on GATE_DEV_URL (default http://127.0.0.1:3000)
// with a non-empty library (the repo books, e.g. <repo>/books/analysis).
import { check, finish, openPage, sleep } from './lib/cdp.mjs';

const devUrl = process.env.GATE_DEV_URL ?? 'http://127.0.0.1:3000';
const port = Number(process.env.GATE_METAMODAL_PORT ?? 9329);

if (!(await fetch(devUrl).then(() => true).catch(() => false))) {
  console.error(`metamodal: dev server not reachable at ${devUrl}. Start it with: npm run dev`);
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

  // the open modal lives in the portal: walk the portal layers to app-modal
  const opened = await ev(`(async () => {
    const v = document.querySelector('app-viewer');
    const shelf = window.findAll('viewer-library-shelf')[0];
    const btn = shelf.shadowRoot.querySelector('.tile .tile-footer-btn');
    btn.click();
    await v.updateComplete;
    // app-modal mounts its portal layer on its own update cycle: poll for it
    let modals = [];
    for (let i = 0; i < 20 && modals.length === 0; i++) {
      await new Promise((r) => setTimeout(r, 100));
      const portal = document.querySelector('app-modal-portal');
      modals = [...(portal?.shadowRoot?.querySelectorAll('.portal-shadow-host') ?? [])].flatMap(
        (h) => [...(h.shadowRoot?.querySelectorAll('app-modal') ?? [])]
      );
    }
    return { metaOpen: v.metaOpen, modals: modals.length, webLibrary: v.webLibrary };
  })()`);
  check('tile info button opens the meta modal in the portal', opened.metaOpen === true && opened.modals === 1, opened);

  const card = await ev(`(() => {
    const portal = document.querySelector('app-modal-portal');
    const modal = [...(portal?.shadowRoot?.querySelectorAll('.portal-shadow-host') ?? [])]
      .flatMap((h) => [...(h.shadowRoot?.querySelectorAll('app-modal') ?? [])])[0];
    const fields = modal?.querySelectorAll('.meta-list dd')?.length ?? 0;
    const title = modal?.querySelector('.meta-list dd')?.textContent ?? '';
    return { fields, title, hasCard: Boolean(modal?.querySelector('.meta-card')) };
  })()`);
  check('the card renders the metadata field list', card.hasCard && card.fields > 0 && card.title.length > 0, card);

  // edit mode: the form renders the draft inputs
  const form = await ev(`(async () => {
    const v = document.querySelector('app-viewer');
    if (v.webLibrary) return { skipped: true };
    v.openMeta(v.tiles[0], true);
    await v.updateComplete;
    const portal = document.querySelector('app-modal-portal');
    const modal = [...(portal?.shadowRoot?.querySelectorAll('.portal-shadow-host') ?? [])]
      .flatMap((h) => [...(h.shadowRoot?.querySelectorAll('app-modal') ?? [])])[0];
    return {
      editMode: v.metaEditMode,
      hasForm: Boolean(modal?.querySelector('.meta-edit-form')),
      inputs: modal?.querySelectorAll('app-input').length ?? 0,
      textarea: modal?.querySelectorAll('textarea').length ?? 0,
    };
  })()`);
  check('edit mode renders the draft form', form.skipped || (form.editMode === true && form.hasForm && form.inputs === 9 && form.textarea === 1), form);

  // a field change reaches the shell draft state through the meta-field event
  const field = await ev(`(async () => {
    const v = document.querySelector('app-viewer');
    if (v.webLibrary) return { skipped: true };
    const portal = document.querySelector('app-modal-portal');
    const modal = [...(portal?.shadowRoot?.querySelectorAll('.portal-shadow-host') ?? [])]
      .flatMap((h) => [...(h.shadowRoot?.querySelectorAll('app-modal') ?? [])])[0];
    const inputs = modal.querySelectorAll('app-input');
    inputs[0].dispatchEvent(new CustomEvent('change', { detail: { value: 'Gate Title' }, bubbles: true, composed: true }));
    inputs[2].dispatchEvent(new CustomEvent('change', { detail: { value: 'Иванов, Петров' }, bubbles: true, composed: true }));
    await v.updateComplete;
    return { title: v.metaDraft.title, authors: v.metaAuthorsText };
  })()`);
  check('field changes reach the shell draft state', field.skipped || (field.title === 'Gate Title' && field.authors === 'Иванов, Петров'), field);

  // cancel returns to the card without saving
  const cancel = await ev(`(async () => {
    const v = document.querySelector('app-viewer');
    if (v.webLibrary) return { skipped: true };
    const portal = document.querySelector('app-modal-portal');
    const modal = [...(portal?.shadowRoot?.querySelectorAll('.portal-shadow-host') ?? [])]
      .flatMap((h) => [...(h.shadowRoot?.querySelectorAll('app-modal') ?? [])])[0];
    modal.querySelectorAll('[slot="footer"]')[0].click(); // cancel
    await v.updateComplete;
    return { editMode: v.metaEditMode, hasCard: Boolean(modal.querySelector('.meta-card')) };
  })()`);
  check('cancel returns to the card', cancel.skipped || (cancel.editMode === false && cancel.hasCard), cancel);

  // the header close resets both flags
  const closed = await ev(`(async () => {
    const v = document.querySelector('app-viewer');
    const portal = document.querySelector('app-modal-portal');
    const modal = [...(portal?.shadowRoot?.querySelectorAll('.portal-shadow-host') ?? [])]
      .flatMap((h) => [...(h.shadowRoot?.querySelectorAll('app-modal') ?? [])])[0];
    modal.shadowRoot.querySelector('.close-btn').click();
    await v.updateComplete;
    await new Promise((r) => setTimeout(r, 250)); // the portal layer is removed after the close animation
    return { metaOpen: v.metaOpen, metaEditMode: v.metaEditMode, layers: portal?.shadowRoot?.querySelectorAll('.portal-layer').length ?? -1 };
  })()`);
  check('header close resets the modal flags', closed.metaOpen === false && closed.metaEditMode === false && closed.layers === 0, closed);
} catch (e) {
  check('no fatal error', false, String(e));
} finally {
  close();
}
finish('metamodal');
