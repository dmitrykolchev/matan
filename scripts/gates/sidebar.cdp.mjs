// Gate (dev server): the extracted viewer-sidebar renders and behaves — the TOC
// (parts, chapters, sections), the reading progress, the TOC filter (empty state
// and clear), part collapse/expand, chapter open + active marking on desktop,
// and the fixed-overlay branch with its close button on a narrow viewport.
// Complements guide-en (TOC anchors) after the app-viewer split
// (plan/6-split-app-viewer.md, step 2.2).
//
// Prerequisite: a dev server on GATE_DEV_URL (default http://127.0.0.1:3101),
// started with `npm run dev` from the repository root.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { openPage, check, finish, sleep } from './lib/cdp.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const guide = path.join(root, 'examples', 'user-guide-en');
const devUrl = process.env.GATE_DEV_URL ?? 'http://127.0.0.1:3101';
const port = Number(process.env.GATE_SIDEBAR_PORT ?? 9316);

if (!(await fetch(devUrl).then(() => true).catch(() => false))) {
  console.error(`sidebar: dev server not reachable at ${devUrl}. Start it with: npm run dev`);
  process.exit(1);
}

const { send, ev, close } = await openPage({
  url: devUrl,
  port,
  matchUrl: new URL(devUrl).host,
  profileName: `matan-gate-chrome-sidebar-${port}`,
});

// state probe: everything a failure needs to explain itself
const probe = `(() => {
  const v = document.querySelector('app-viewer');
  const sb = v?.shadowRoot?.querySelector('viewer-sidebar');
  return {
    screen: v?.screen,
    tocParts: v?.toc?.parts?.length ?? null,
    sidebarOpen: v?.sidebarOpen,
    notice: v?.shadowRoot?.querySelector('viewer-shell-overlays')?.shadowRoot?.querySelector('.app-notice')?.textContent ?? '',
    sidebar: Boolean(sb),
    chapters: sb ? sb.shadowRoot.querySelectorAll('.toc-chapter').length : 0,
  };
})()`;

try {
  await sleep(6000); // let the app boot
  await ev(`(async () => { document.querySelector('app-viewer').openBook(${JSON.stringify(guide)}); return 'ok'; })()`);

  // ---- desktop branch -------------------------------------------------------
  let rows = 0;
  for (let i = 0; i < 40 && rows === 0; i++) {
    await sleep(500);
    rows = await ev(`window.findAll('.toc-chapter').length`);
  }
  check('sidebar TOC chapters render', rows > 0, { rows, ...(await ev(probe)) });

  const shape = await ev(`(() => {
    const v = document.querySelector('app-viewer');
    const sb = v.shadowRoot.querySelector('viewer-sidebar');
    const aside = sb?.shadowRoot?.querySelector('.sidebar');
    const cs = sb ? getComputedStyle(sb) : null;
    return {
      hostDisplay: cs?.display,
      parts: sb?.shadowRoot?.querySelectorAll('.toc-part').length ?? 0,
      sections: sb?.shadowRoot?.querySelectorAll('.toc-section').length ?? 0,
      progress: Boolean(sb?.shadowRoot?.querySelector('.book-progress')),
      filter: Boolean(sb?.shadowRoot?.querySelector('.toc-search-input')),
      contents: sb?.shadowRoot?.querySelectorAll('.toc-contents').length ?? 0,
      width: aside?.getBoundingClientRect().width ?? 0,
    };
  })()`);
  check('host is display:contents (aside stays a .body flex item)', shape.hostDisplay === 'contents', shape);
  check(
    'parts, sections, progress, filter, contents row render',
    shape.parts > 0 && shape.sections > 0 && shape.progress && shape.filter && shape.contents > 0,
    shape
  );
  check('sidebar keeps its 300px width', Math.abs(shape.width - 300) < 2, shape);

  const filtered = await ev(`(async () => {
    const sb = document.querySelector('app-viewer').shadowRoot.querySelector('viewer-sidebar');
    const input = sb.shadowRoot.querySelector('.toc-search-input');
    input.value = 'zzz-no-such-chapter';
    input.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
    await new Promise((r) => setTimeout(r, 300));
    const empty = sb.shadowRoot.querySelectorAll('.toc-empty').length;
    const clear = sb.shadowRoot.querySelector('.toc-search-clear');
    if (clear) clear.click();
    await new Promise((r) => setTimeout(r, 300));
    return { empty, restored: sb.shadowRoot.querySelectorAll('.toc-chapter').length };
  })()`);
  check('filter shows the empty state and clear restores rows', filtered.empty === 1 && filtered.restored === rows, filtered);

  const collapsed = await ev(`(async () => {
    const sb = document.querySelector('app-viewer').shadowRoot.querySelector('viewer-sidebar');
    const part = sb.shadowRoot.querySelector('.toc-part');
    part.click();
    await new Promise((r) => setTimeout(r, 300));
    const isCollapsed = sb.shadowRoot.querySelector('.toc-part').classList.contains('is-collapsed');
    sb.shadowRoot.querySelector('.toc-part').click();
    await new Promise((r) => setTimeout(r, 300));
    const expanded = !sb.shadowRoot.querySelector('.toc-part').classList.contains('is-collapsed');
    return { isCollapsed, expanded };
  })()`);
  check('part collapse/expand toggles', collapsed.isCollapsed && collapsed.expanded, collapsed);

  const opened = await ev(`(async () => {
    const v = document.querySelector('app-viewer');
    const sb = v.shadowRoot.querySelector('viewer-sidebar');
    sb.shadowRoot.querySelector('.toc-chapter').click();
    await new Promise((r) => setTimeout(r, 2500));
    return {
      doc: v.doc ? v.doc.file : null,
      active: Array.from(sb.shadowRoot.querySelectorAll('.toc-chapter')).some((el) => el.classList.contains('is-active')),
    };
  })()`);
  check('chapter click opens the document', Boolean(opened.doc) && opened.doc !== 'contents.md', opened);
  check('opened chapter row is marked active', opened.active, opened);

  // ---- mobile branch (420px: the sidebar is a fixed overlay, opened by the
  // topbar toggle; the close button inside it hides it again) ---------------
  await send('Emulation.setDeviceMetricsOverride', { width: 420, height: 820, deviceScaleFactor: 1, mobile: true });
  await sleep(1500);
  await ev(`(() => {
    const tb = document.querySelector('app-viewer').shadowRoot.querySelector('viewer-topbar');
    tb.shadowRoot.querySelectorAll('.mobile-icon-btn')[0].click();
    return 'ok';
  })()`);
  let mobileRows = 0;
  for (let i = 0; i < 20 && mobileRows === 0; i++) {
    await sleep(500);
    mobileRows = await ev(`window.findAll('.toc-chapter').length`);
  }
  check('mobile: sidebar TOC renders', mobileRows > 0, { mobileRows, ...(await ev(probe)) });

  const mobile = await ev(`(() => {
    const v = document.querySelector('app-viewer');
    const sb = v.shadowRoot.querySelector('viewer-sidebar');
    const aside = sb?.shadowRoot?.querySelector('.sidebar');
    const cs = aside ? getComputedStyle(aside) : null;
    return {
      position: cs?.position,
      zIndex: cs?.zIndex,
      close: Boolean(sb?.shadowRoot?.querySelector('.outline-close-btn')),
    };
  })()`);
  check('mobile: sidebar is a fixed overlay above the backdrop', mobile.position === 'fixed' && mobile.zIndex === '46', mobile);
  check('mobile: close button rendered', mobile.close, mobile);

  const closed = await ev(`(async () => {
    const v = document.querySelector('app-viewer');
    v.shadowRoot.querySelector('viewer-sidebar').shadowRoot.querySelector('.outline-close-btn').click();
    await new Promise((r) => setTimeout(r, 500));
    return { sidebarGone: !v.shadowRoot.querySelector('viewer-sidebar'), sidebarOpen: v.sidebarOpen };
  })()`);
  check('mobile: close button hides the sidebar', closed.sidebarGone && closed.sidebarOpen === false, closed);
} catch (e) {
  check('no fatal error', false, String(e));
} finally {
  close();
}
finish('sidebar');
