// @vitest-environment happy-dom
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { html } from 'lit';
import '../../src/components/common/app-toolbar-button/app-toolbar-button';
import type { AppToolbarButton } from '../../src/components/common/app-toolbar-button/app-toolbar-button';
import { portalManager } from '../../src/components/common/app-modal-portal/app-modal-portal';

type ToolbarButtonTestHost = {
  evaluateContent(): void;
};

function rect(left: number, right: number): DOMRect {
  return {
    left,
    right,
    top: 100,
    bottom: 128,
    width: right - left,
    height: 28,
    x: left,
    y: 100,
    toJSON: () => {},
  } as DOMRect;
}

async function openMenu(left: number, right: number): Promise<HTMLElement> {
  const el = document.createElement('app-toolbar-button') as AppToolbarButton;
  el.innerHTML = '<span>100%</span><app-menu-item value="reset" label="Reset"></app-menu-item>';
  document.body.appendChild(el);
  await el.updateComplete;

  (el as unknown as ToolbarButtonTestHost).evaluateContent();
  await el.updateComplete;

  const button = el.shadowRoot!.querySelector('button')!;
  button.getBoundingClientRect = () => rect(left, right);
  button.click();
  await el.updateComplete;

  const portal = document.querySelector('app-modal-portal');
  const hosts = Array.from(portal?.shadowRoot?.querySelectorAll('.portal-shadow-host') ?? []);
  const popover = hosts
    .map((host) => host.shadowRoot?.querySelector<HTMLElement>('.popover-menu'))
    .find((menu) => Boolean(menu));
  expect(popover).toBeTruthy();
  return popover!;
}

const globalCss = readFileSync(resolve(process.cwd(), 'src/index.css'), 'utf8');

function expectDocumentOverflowRule(): void {
  const rule = globalCss.match(
    /html\.is-doc-scroll\.has-open-portal,\s*html\.is-doc-scroll\.has-open-portal body\s*\{([^}]+)\}/,
  );
  expect(rule?.[1]).toContain('overflow-y: visible !important');
}

afterEach(() => {
  document.body.innerHTML = '';
  document.documentElement.classList.remove('has-open-portal', 'is-doc-scroll');
});

describe('toolbar dropdown horizontal position', () => {
  it('aligns the menu to the button left edge when right alignment would overflow', async () => {
    const popover = await openMenu(20, 100);
    expect(popover.getAttribute('style')).toContain('left: 20px');
    expect(popover.getAttribute('style')).toContain('right: auto');
  });

  it('keeps right alignment for a button with enough room on the left', async () => {
    const popover = await openMenu(600, 700);
    expect(popover.getAttribute('style')).toContain('left: auto');
    expect(popover.getAttribute('style')).toContain(`right: ${window.innerWidth - 700}px`);
  });

  it('lets the menu use the full work area below the button without an artificial cap', async () => {
    const popover = await openMenu(600, 700);
    const match = /max-height: (\d+)px/.exec(popover.getAttribute('style') ?? '');
    expect(match).toBeTruthy();
    // the fixture button sits at top 100 / bottom 128; the menu may stretch to
    // the bottom of the screen (minus the 12px margin) instead of stopping at 480px
    const expected = Math.max(100, window.innerHeight - 128 - 12);
    expect(Number(match![1])).toBe(expected);
  });

  it('keeps document overflow visible when a popup opens in focus mode', async () => {
    document.documentElement.classList.add('is-doc-scroll');
    await openMenu(20, 100);

    expect(document.documentElement.classList.contains('has-open-portal')).toBe(true);
    expectDocumentOverflowRule();
  });

  it('keeps modal scroll interception without changing document overflow', async () => {
    document.documentElement.classList.add('is-doc-scroll');
    const handle = portalManager.mountTemplate({
      kind: 'modal',
      template: html`<div>Modal</div>`,
    });
    await new Promise((resolve) => setTimeout(resolve, 30));

    expect(document.documentElement.classList.contains('has-open-portal')).toBe(true);
    expectDocumentOverflowRule();

    const layer = document.querySelector('app-modal-portal')?.shadowRoot?.querySelector<HTMLElement>('.portal-layer');
    expect(layer).toBeTruthy();
    const event = new WheelEvent('wheel', { deltaY: 100, cancelable: true });
    layer!.dispatchEvent(event);
    expect(event.defaultPrevented).toBe(true);
    handle.close();
  });
});
