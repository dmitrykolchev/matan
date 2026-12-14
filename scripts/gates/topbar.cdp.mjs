// Gate (dev server): the extracted viewer-topbar renders its mobile branch on a
// narrow viewport — the mobile icon cluster, the brand and the desktop branch's
// absence. Complements guide-en/newfeats (desktop interactions) after the
// app-viewer split (plan/6-split-app-viewer.md, step 2.1).
//
// Prerequisite: a dev server on GATE_DEV_URL (default http://127.0.0.1:3101),
// started with `npm run dev` from the repository root.
import { openPage, check, finish, sleep } from './lib/cdp.mjs';

const devUrl = process.env.GATE_DEV_URL ?? 'http://127.0.0.1:3101';
const port = Number(process.env.GATE_TOPBAR_PORT ?? 9315);

if (!(await fetch(devUrl).then(() => true).catch(() => false))) {
  console.error(`topbar: dev server not reachable at ${devUrl}. Start it with: npm run dev`);
  process.exit(1);
}

const { send, ev, close } = await openPage({
  url: devUrl,
  port,
  matchUrl: new URL(devUrl).host,
  profileName: `matan-gate-chrome-topbar-${port}`,
});
try {
  await sleep(5000); // let the app boot
  // desktop layout: the topbar host must hug its strip, not stretch to the
  // viewport height (base.css gives every host height: 100%, so the component
  // must neutralize it) — otherwise the shell column collapses to zero and the
  // screen below the topbar is empty
  const layout = await ev(`(() => {
    const v = document.querySelector('app-viewer');
    const tb = v.shadowRoot.querySelector('viewer-topbar');
    const start = v.shadowRoot.querySelector('.start-screen');
    return {
      tbHeight: tb ? Math.round(tb.getBoundingClientRect().height) : -1,
      startHeight: start ? Math.round(start.getBoundingClientRect().height) : -1,
    };
  })()`);
  check('topbar host hugs its content (not 100% of the viewport)', layout.tbHeight > 0 && layout.tbHeight < 120, layout);
  check('shell column gives the screen below the topbar real height', layout.startHeight > 200, layout);
  // 420px is below the 900px mobile breakpoint of the shell
  await send('Emulation.setDeviceMetricsOverride', { width: 420, height: 820, deviceScaleFactor: 1, mobile: true });
  await sleep(1500);
  const state = await ev(`(() => {
    const v = document.querySelector('app-viewer');
    const tb = v.shadowRoot.querySelector('viewer-topbar');
    const header = tb?.shadowRoot?.querySelector('.topbar');
    return {
      hasTopbar: Boolean(tb),
      isMobile: Boolean(header?.classList.contains('is-mobile')),
      btns: header ? header.querySelectorAll('.mobile-icon-btn').length : 0,
      brand: header?.querySelector('.brand-name')?.textContent ?? '',
    };
  })()`);
  check('viewer-topbar rendered', state.hasTopbar, state);
  check('mobile topbar branch active on narrow viewport', state.isMobile && state.btns >= 3, state);
  check('brand name kept', state.brand === 'Матан', state);
} catch (e) {
  check('no fatal error', false, String(e));
} finally {
  close();
}
finish('topbar');
