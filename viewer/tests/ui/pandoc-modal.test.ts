// @vitest-environment happy-dom
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  DEMO_PANDOC_STATUS_INSTALLED,
  DEMO_PANDOC_STATUS_MISSING,
} from '../../src/components/viewer/viewer-pandoc-modal/viewer-pandoc-modal.story';
import type { ViewerPandocModal } from '../../src/components/viewer/viewer-pandoc-modal/viewer-pandoc-modal';
import '../../src/components/viewer/viewer-pandoc-modal/viewer-pandoc-modal';

afterEach(() => {
  document.body.innerHTML = '';
});

async function getActiveModal(el: ViewerPandocModal): Promise<HTMLElement | null> {
  await el.updateComplete;
  await new Promise((r) => setTimeout(r, 0));
  const portal = document.querySelector('app-modal-portal') as (HTMLElement & { updateComplete?: Promise<boolean> }) | null;
  if (portal?.updateComplete) await portal.updateComplete;
  const hosts = portal?.shadowRoot?.querySelectorAll('.portal-shadow-host') ?? [];
  return (hosts[hosts.length - 1]?.shadowRoot?.querySelector('app-modal') as HTMLElement | null) ?? null;
}

describe('<viewer-pandoc-modal>', () => {
  it('renders install confirmation dialog and emits pandoc-install-confirm on click', async () => {
    const el = document.createElement('viewer-pandoc-modal') as ViewerPandocModal;
    el.lang = 'en';
    el.open = true;
    el.mode = 'install';
    el.status = DEMO_PANDOC_STATUS_MISSING;
    const onConfirm = vi.fn();
    el.addEventListener('pandoc-install-confirm', onConfirm);
    document.body.appendChild(el);

    const modal = await getActiveModal(el);
    expect(modal).toBeTruthy();
    expect(modal!.textContent).toContain('3.15');
    expect(modal!.textContent).toContain('github.com/jgm/pandoc');

    const buttons = Array.from(modal!.querySelectorAll<HTMLElement>('app-button'));
    const confirmBtn = buttons.find((b) => b.textContent?.includes('Download & Install'));
    expect(confirmBtn).toBeTruthy();
    confirmBtn!.click();
    expect(onConfirm).toHaveBeenCalledTimes(1);
  });

  it('switches import mode between single file and full book', async () => {
    const el = document.createElement('viewer-pandoc-modal') as ViewerPandocModal;
    el.lang = 'en';
    el.open = true;
    el.mode = 'import';
    el.status = DEMO_PANDOC_STATUS_INSTALLED;
    el.defaultTargetDir = '/tmp/books';
    document.body.appendChild(el);

    const modal = await getActiveModal(el);
    expect(modal).toBeTruthy();
    const segButtons = Array.from(modal!.querySelectorAll<HTMLButtonElement>('button.pd-seg-btn'));
    expect(segButtons).toHaveLength(2);
    segButtons[1].click();
    await el.updateComplete;
    const titleInput = modal!.querySelector('app-input[label="Book title"]');
    expect(titleInput).toBeTruthy();
  });

  it('renders export mode with document/book scope toggle', async () => {
    const el = document.createElement('viewer-pandoc-modal') as ViewerPandocModal;
    el.lang = 'en';
    el.open = true;
    el.mode = 'export';
    el.status = DEMO_PANDOC_STATUS_INSTALLED;
    el.hasDocument = true;
    el.hasBook = true;
    el.defaultTargetDir = '/tmp/books';
    el.defaultExportBaseName = 'chapter_01';
    document.body.appendChild(el);

    const modal = await getActiveModal(el);
    expect(modal).toBeTruthy();
    expect(modal!.textContent).toContain('Include table of contents (TOC)');
    expect(modal!.textContent).toContain('Number sections');
    expect(modal!.textContent).toContain('Export');
  });
});
