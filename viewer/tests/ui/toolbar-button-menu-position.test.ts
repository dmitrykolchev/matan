// @vitest-environment happy-dom
import { afterEach, describe, expect, it } from 'vitest';
import '../../src/components/common/app-toolbar-button/app-toolbar-button';
import type { AppToolbarButton } from '../../src/components/common/app-toolbar-button/app-toolbar-button';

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

afterEach(() => {
  document.body.innerHTML = '';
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
});
