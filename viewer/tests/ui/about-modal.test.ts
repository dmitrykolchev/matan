// @vitest-environment happy-dom
import { describe, expect, it, afterEach } from 'vitest';
import '../../src/components/viewer/viewer-about-modal/viewer-about-modal';
import type { ViewerAboutModal } from '../../src/components/viewer/viewer-about-modal/viewer-about-modal';

async function getPortaledModal(el: ViewerAboutModal): Promise<Element | null> {
  await el.updateComplete;
  await new Promise((r) => setTimeout(r, 0));
  const portal = document.querySelector('app-modal-portal') as (HTMLElement & { updateComplete?: Promise<boolean> }) | null;
  if (portal?.updateComplete) await portal.updateComplete;
  const hosts = portal?.shadowRoot?.querySelectorAll('.portal-shadow-host') ?? [];
  return hosts[hosts.length - 1]?.shadowRoot?.querySelector('app-modal') ?? null;
}

afterEach(() => {
  document.body.innerHTML = '';
});

describe('<viewer-about-modal>', () => {
  it('renders all 4 welcome screen surfaces and toggles wireframe mode on click', async () => {
    const el = document.createElement('viewer-about-modal') as ViewerAboutModal;
    el.lang = 'ru';
    el.open = true;
    el.appVersion = '1.8.0';
    el.updateState = 'latest';
    document.body.appendChild(el);

    const modal = await getPortaledModal(el);
    expect(modal).toBeTruthy();

    const cards = Array.from(modal!.querySelectorAll<HTMLButtonElement>('button.surface-card'));
    expect(cards.map((c) => c.dataset.surface)).toEqual(['klein', 'mobius', 'torusWave', 'enneper']);
    expect(modal!.querySelector('.about-version-badge')?.textContent?.trim()).toBe('v1.8.0');
    expect(modal!.querySelector('.about-update-status')?.classList.contains('is-latest')).toBe(true);

    const klein = cards[0];
    expect(klein.getAttribute('aria-pressed')).toBe('false');
    klein.click();
    await el.updateComplete;
    expect(klein.getAttribute('aria-pressed')).toBe('true');
    expect(klein.classList.contains('is-wireframe')).toBe(true);
  });

  it('shows update available state and emits check-update and open-releases events', async () => {
    const el = document.createElement('viewer-about-modal') as ViewerAboutModal;
    el.lang = 'en';
    el.open = true;
    el.appVersion = '1.8.0';
    el.latestVersion = '1.9.0';
    el.updateState = 'new';
    document.body.appendChild(el);

    const events: string[] = [];
    el.addEventListener('about-check-update', () => events.push('check'));
    el.addEventListener('about-open-releases', () => events.push('releases'));

    const modal = await getPortaledModal(el);
    expect(modal).toBeTruthy();

    const status = modal!.querySelector('.about-update-status');
    expect(status?.classList.contains('is-new')).toBe(true);
    expect(status?.textContent).toContain('1.9.0');

    const checkBtn = modal!.querySelector<HTMLElement>('.about-check-btn');
    const releaseBtn = modal!.querySelector<HTMLElement>('.about-update-actions app-button:not(.about-check-btn)');
    expect(checkBtn).toBeTruthy();
    expect(releaseBtn).toBeTruthy();

    checkBtn!.click();
    releaseBtn!.click();
    expect(events).toEqual(['check', 'releases']);

    el.updateChecking = true;
    await el.updateComplete;
    expect(modal!.querySelector('.about-update-status')?.classList.contains('is-checking')).toBe(true);
  });
});
