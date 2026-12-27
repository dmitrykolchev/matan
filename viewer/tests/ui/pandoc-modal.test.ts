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

  it('switches import mode between single file and full book with quick dirs and metadata grid', async () => {
    const el = document.createElement('viewer-pandoc-modal') as ViewerPandocModal;
    el.lang = 'en';
    el.open = true;
    el.mode = 'import';
    el.status = {
      ...DEMO_PANDOC_STATUS_INSTALLED,
      platform: 'windows-x86_64',
    };
    el.defaultTargetDir = 'C:\\Users\\demo\\Projects\\matan';
    el.quickDirs = [
      { label: 'Project folder', path: 'C:\\Users\\demo\\Projects\\matan' },
      { label: 'Books folder', path: 'C:\\Users\\demo\\Projects\\matan\\books' },
    ];
    document.body.appendChild(el);

    const modal = await getActiveModal(el);
    expect(modal).toBeTruthy();

    const chips = Array.from(modal!.querySelectorAll<HTMLButtonElement>('button.pd-quick-chip'));
    expect(chips).toHaveLength(2);
    expect(chips[0].classList.contains('is-active')).toBe(true);
    chips[1].click();
    await el.updateComplete;
    expect(chips[1].classList.contains('is-active')).toBe(true);

    const preview = modal!.querySelector('.pd-preview-val')?.textContent?.trim() ?? '';
    expect(preview).toContain('C:\\Users\\demo\\Projects\\matan\\books\\');
    expect(preview).not.toContain('/');

    const segButtons = Array.from(modal!.querySelectorAll<HTMLButtonElement>('button.pd-seg-btn'));
    expect(segButtons).toHaveLength(2);
    segButtons[1].click();
    await el.updateComplete;

    const titleInput = modal!.querySelector('app-input[label="Book title"]');
    const authorsLangGrid = modal!.querySelector('.pd-grid-authors-lang');
    expect(titleInput).toBeTruthy();
    expect(authorsLangGrid).toBeTruthy();
    expect(authorsLangGrid!.querySelectorAll('app-input')).toHaveLength(2);
  });

  it('shows export summary card, updates filename on scope switch, and preserves Windows separators', async () => {
    const el = document.createElement('viewer-pandoc-modal') as ViewerPandocModal;
    el.lang = 'en';
    el.open = true;
    el.mode = 'export';
    el.status = {
      ...DEMO_PANDOC_STATUS_INSTALLED,
      platform: 'windows-x86_64',
    };
    el.hasDocument = true;
    el.hasBook = true;
    el.defaultTargetDir = 'C:\\Books\\analysis';
    el.defaultExportDir = 'C:\\Books\\analysis';
    el.defaultExportBaseName = 'chapter_01';
    el.defaultDocTitle = 'Chapter 1. Limits';
    el.defaultDocPath = 'C:\\Books\\analysis\\chapter_01.md';
    el.defaultBookTitle = 'Analysis 1.0';
    el.defaultBookPath = 'C:\\Books\\analysis';
    el.defaultBookChapterCount = 5;
    document.body.appendChild(el);

    const modal = await getActiveModal(el);
    expect(modal).toBeTruthy();
    expect(modal!.textContent).toContain('Include table of contents (TOC)');
    expect(modal!.textContent).toContain('Number sections');
    expect(modal!.textContent).toContain('Export');

    const targetCard = modal!.querySelector('.pd-target-card');
    expect(targetCard).toBeTruthy();
    expect(targetCard!.textContent).toContain('Chapter 1. Limits');
    expect(targetCard!.textContent).toContain('C:\\Books\\analysis\\chapter_01.md');

    const outputInput = modal!.querySelector<HTMLElement & { value: string }>('app-input[label="Output file"]');
    expect(outputInput).toBeTruthy();
    expect(outputInput!.value).toBe('C:\\Books\\analysis\\chapter_01.docx');
    expect(outputInput!.value).not.toContain('/');

    const segButtons = Array.from(modal!.querySelectorAll<HTMLButtonElement>('button.pd-seg-btn'));
    expect(segButtons).toHaveLength(2);
    segButtons[1].click();
    await el.updateComplete;

    expect(targetCard!.textContent).toContain('Analysis 1.0');
    expect(targetCard!.textContent).toContain('5');
    expect(outputInput!.value).toBe('C:\\Books\\analysis\\Analysis 1.0.docx');
    expect(outputInput!.value).not.toContain('/');
  });
});
