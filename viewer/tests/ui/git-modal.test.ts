// @vitest-environment happy-dom
import { afterEach, describe, expect, it } from 'vitest';
import type { ViewerGitModal } from '../../src/components/viewer/viewer-git-modal/viewer-git-modal';
import {
  DEMO_GIT_DIFF,
  DEMO_GIT_STATUS,
  renderStory,
} from '../../src/components/viewer/viewer-git-modal/viewer-git-modal.story';
import '../../src/components/viewer/viewer-git-modal/viewer-git-modal';

afterEach(() => {
  document.body.innerHTML = '';
});

async function getPortalModal(): Promise<Element | null> {
  await new Promise((r) => setTimeout(r, 0));
  const portal = document.querySelector('app-modal-portal') as
    | (HTMLElement & { updateComplete?: Promise<boolean> })
    | null;
  if (portal?.updateComplete) await portal.updateComplete;
  const hosts = portal?.shadowRoot?.querySelectorAll('.portal-shadow-host') ?? [];
  return hosts[hosts.length - 1]?.shadowRoot?.querySelector('app-modal') ?? null;
}

describe('<viewer-git-modal>', () => {
  it('renders branch, remote, grouped files with checkboxes, and emits git-commit with checked paths', async () => {
    const el = document.createElement('viewer-git-modal') as ViewerGitModal;
    el.open = true;
    el.lang = 'en';
    el.libraryName = 'analysis-book';
    el.status = DEMO_GIT_STATUS;
    el.selectedFile = 'chapter_01.md';
    el.diff = DEMO_GIT_DIFF;
    document.body.appendChild(el);
    await el.updateComplete;

    const modal = await getPortalModal();
    expect(modal).toBeTruthy();
    expect(modal!.textContent).toContain('main');
    expect(modal!.textContent).toContain('https://github.com/example/analysis-book.git');
    expect(modal!.textContent).toContain('↑2 ↓1');

    const rows = Array.from(modal!.querySelectorAll('.git-file-row'));
    expect(rows).toHaveLength(3);

    // Uncheck the deleted file
    const checkboxes = Array.from(
      modal!.querySelectorAll<HTMLInputElement>('.git-file-row input[type="checkbox"]'),
    );
    expect(checkboxes.every((cb) => cb.checked)).toBe(true);
    checkboxes[1].click(); // second row in grouped order
    await el.updateComplete;

    let emittedSelect: string | undefined;
    el.addEventListener('git-select-file', (e: Event) => {
      emittedSelect = (e as CustomEvent<{ path: string }>).detail.path;
    });
    (rows[0] as HTMLElement).click();
    expect(emittedSelect).toBe('chapter_01.md');

    let commitDetail: { message: string; paths: string[] } | null = null;
    el.addEventListener('git-commit', (e: Event) => {
      commitDetail = (e as CustomEvent<{ message: string; paths: string[] }>).detail;
    });

    const msgInput = modal!.querySelector<HTMLTextAreaElement>('textarea.git-commit-input');
    expect(msgInput).toBeTruthy();
    msgInput!.value = 'Update chapter 1';
    msgInput!.dispatchEvent(new Event('input', { bubbles: true }));
    await el.updateComplete;

    const commitBtn = modal!.querySelector<HTMLElement>('.git-btn-commit');
    expect(commitBtn).toBeTruthy();
    commitBtn!.click();
    await el.updateComplete;

    expect(commitDetail).toBeTruthy();
    expect(commitDetail!.message).toBe('Update chapter 1');
    expect(commitDetail!.paths).toHaveLength(2);
  });

  it('shows non-repo empty state and fixed status bar error text', async () => {
    const el = document.createElement('viewer-git-modal') as ViewerGitModal;
    el.open = true;
    el.lang = 'en';
    el.status = {
      ok: true,
      isRepo: false,
      ahead: 0,
      behind: 0,
      files: [],
      hasChanges: false,
      dirtyCount: 0,
      conflictCount: 0,
    };
    el.noticeKind = 'error';
    el.noticeText = 'Authentication failed';
    document.body.appendChild(el);
    await el.updateComplete;

    const modal = await getPortalModal();
    expect(modal).toBeTruthy();
    expect(modal!.textContent).toContain('Not a Git repository');
    const bar = modal!.querySelector('.git-status-bar.is-error');
    expect(bar).toBeTruthy();
    expect(bar!.textContent).toContain('Authentication failed');
  });

  it('offers repository creation in the non-repo state and emits git-init', async () => {
    const el = document.createElement('viewer-git-modal') as ViewerGitModal;
    el.open = true;
    el.lang = 'en';
    el.status = {
      ok: true,
      isRepo: false,
      ahead: 0,
      behind: 0,
      files: [],
      hasChanges: false,
      dirtyCount: 0,
      conflictCount: 0,
    };
    let emittedInit = false;
    el.addEventListener('git-init', () => (emittedInit = true));
    document.body.appendChild(el);
    await el.updateComplete;

    const modal = await getPortalModal();
    const initBtn = modal!.querySelector<HTMLElement>('.git-btn-init');
    expect(initBtn).toBeTruthy();
    expect(initBtn!.textContent).toContain('Create repository');
    initBtn!.click();
    expect(emittedInit).toBe(true);

    // while busy the button is disabled: no double init
    el.busyAction = 'init';
    await el.updateComplete;
    expect((modal!.querySelector('.git-btn-init') as HTMLButtonElement).disabled).toBe(true);
  });

  it('keeps the diff editor mounted while the same file reloads', async () => {
    const el = document.createElement('viewer-git-modal') as ViewerGitModal;
    el.open = true;
    el.lang = 'en';
    el.libraryName = 'analysis-book';
    el.status = DEMO_GIT_STATUS;
    el.selectedFile = 'chapter_01.md';
    el.diff = DEMO_GIT_DIFF;
    el.diffLoading = true;
    document.body.appendChild(el);
    await el.updateComplete;

    const modal = await getPortalModal();
    expect(modal).toBeTruthy();
    expect(modal!.querySelector('app-monaco-diff')).toBeTruthy();
    const notice = modal!.querySelector('.git-diff-notice');
    expect(notice).toBeTruthy();
    expect(notice!.textContent).toContain('Loading diff');
  });

  it('uses unified Diff and Before / After modes without unmounting the editor', async () => {
    const el = document.createElement('viewer-git-modal') as ViewerGitModal;
    el.open = true;
    el.lang = 'en';
    el.status = DEMO_GIT_STATUS;
    el.selectedFile = 'chapter_01.md';
    el.diff = DEMO_GIT_DIFF;
    document.body.appendChild(el);
    await el.updateComplete;

    const modal = await getPortalModal();
    const diffBtn = modal!.querySelector<HTMLButtonElement>('[data-mode="diff"]')!;
    const splitBtn = modal!.querySelector<HTMLButtonElement>('[data-mode="split"]')!;
    expect(diffBtn.textContent).toContain('Diff');
    expect(splitBtn.textContent).toContain('Before / After');

    diffBtn.click();
    await el.updateComplete;
    expect(diffBtn.classList.contains('is-active')).toBe(true);
    expect(splitBtn.classList.contains('is-active')).toBe(false);
    expect(modal!.querySelector('app-monaco-diff')).toBeTruthy();
  });

  it('shows the diff line stats and the hunk navigation for a text diff', async () => {
    const el = document.createElement('viewer-git-modal') as ViewerGitModal;
    el.open = true;
    el.lang = 'en';
    el.libraryName = 'analysis-book';
    el.status = DEMO_GIT_STATUS;
    el.selectedFile = 'chapter_01.md';
    el.diff = DEMO_GIT_DIFF;
    document.body.appendChild(el);
    await el.updateComplete;

    const modal = await getPortalModal();
    expect(modal).toBeTruthy();
    // the demo diff replaces one line: +1 / −1
    const stats = modal!.querySelector('.git-diff-stats');
    expect(stats).toBeTruthy();
    expect(stats!.textContent).toContain('+1');
    expect(stats!.textContent).toContain('−1');
    const prev = modal!.querySelector<HTMLButtonElement>('[data-nav="prev"]');
    const next = modal!.querySelector<HTMLButtonElement>('[data-nav="next"]');
    expect(prev).toBeTruthy();
    expect(next).toBeTruthy();
    expect(prev!.disabled).toBe(false);
    expect(next!.disabled).toBe(false);
  });

  it('hides the stats and navigation without a text diff', async () => {
    const el = document.createElement('viewer-git-modal') as ViewerGitModal;
    el.open = true;
    el.lang = 'en';
    el.status = DEMO_GIT_STATUS;
    el.selectedFile = 'chapter_01.md';
    el.diff = { ...DEMO_GIT_DIFF, binary: true };
    document.body.appendChild(el);
    await el.updateComplete;

    const modal = await getPortalModal();
    expect(modal).toBeTruthy();
    expect(modal!.querySelector('.git-diff-stats')).toBeNull();
    expect(modal!.querySelector('[data-nav="prev"]')).toBeNull();
    expect(modal!.querySelector('[data-nav="next"]')).toBeNull();
  });

  it('provides a localized Close button in the footer', async () => {
    const el = document.createElement('viewer-git-modal') as ViewerGitModal;
    el.open = true;
    el.lang = 'ru';
    el.status = DEMO_GIT_STATUS;
    let closed = false;
    el.addEventListener('git-close', () => (closed = true));
    document.body.appendChild(el);
    await el.updateComplete;

    const modal = await getPortalModal();
    const closeBtn = modal!.querySelector<HTMLElement>('app-button[slot="footer"]')!;
    expect(closeBtn.textContent).toContain('Закрыть');
    closeBtn.click();
    expect(closed).toBe(true);
  });

  it('exports a valid Storybook story module', () => {
    const tpl = renderStory('ru', 'dark');
    expect(tpl).toBeTruthy();
  });
});
