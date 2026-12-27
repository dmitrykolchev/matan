// @vitest-environment happy-dom
import { afterEach, describe, expect, it } from 'vitest';
import '../../src/components/viewer/viewer-file-diff-modal/viewer-file-diff-modal';
import type { ViewerFileDiffModal } from '../../src/components/viewer/viewer-file-diff-modal/viewer-file-diff-modal';
import type { CompareFileRef } from '../../src/domain/file-compare';
import type { AppMonacoDiff } from '../../src/components/common/app-monaco-diff/app-monaco-diff';

afterEach(() => {
  document.body.innerHTML = '';
});

async function flush(el: HTMLElement): Promise<Element> {
  await (el as unknown as { updateComplete: Promise<boolean> }).updateComplete;
  await new Promise((r) => setTimeout(r, 0));
  await (el as unknown as { updateComplete: Promise<boolean> }).updateComplete;
  const portal = document.querySelector('app-modal-portal') as (HTMLElement & { updateComplete?: Promise<boolean> }) | null;
  if (portal?.updateComplete) await portal.updateComplete;
  const hosts = portal?.shadowRoot?.querySelectorAll('.portal-shadow-host') ?? [];
  const modal = hosts[hosts.length - 1]?.shadowRoot?.querySelector('app-modal') ?? null;
  return modal ?? el.shadowRoot!.querySelector('app-modal') ?? el;
}

const LEFT: CompareFileRef = {
  id: 'a.md',
  label: 'a.md',
  path: 'a.md',
  kind: 'tab',
  language: 'markdown',
  content: 'line 1\nline 2\n',
};

const RIGHT: CompareFileRef = {
  id: 'b.md',
  label: 'b.md',
  path: 'b.md',
  kind: 'active',
  dirty: true,
  language: 'markdown',
  content: 'line 1\nline 2 modified\nline 3\n',
};

describe('viewer-file-diff-modal', () => {
  it('renders both pickers, stats badge, and swaps sides', async () => {
    const el = document.createElement('viewer-file-diff-modal') as ViewerFileDiffModal;
    el.lang = 'ru';
    el.candidates = [LEFT, RIGHT];
    el.initialLeft = LEFT;
    el.initialRight = RIGHT;
    el.open = true;
    document.body.appendChild(el);
    const root = await flush(el);

    expect(root.querySelector('#fdm-select-left')).not.toBeNull();
    expect(root.querySelector('#fdm-select-right')).not.toBeNull();
    expect(root.querySelector('[data-testid="fdm-stats"]')?.textContent).toContain('+2');
    expect(root.querySelector('[data-testid="fdm-stats"]')?.textContent).toContain('−1');
    expect(root.querySelector('app-monaco-diff')).not.toBeNull();

    const swapBtn = root.querySelector<HTMLButtonElement>('[data-action="swap"]')!;
    swapBtn.click();
    await flush(el);

    expect((root.querySelector('#fdm-select-left') as HTMLSelectElement).value).toBe('b.md');
    expect((root.querySelector('#fdm-select-right') as HTMLSelectElement).value).toBe('a.md');
  });

  it('toggles diff mode and whitespace comparison', async () => {
    const wsA: CompareFileRef = { ...LEFT, id: 'w1.txt', label: 'w1.txt', content: '  hello  \n' };
    const wsB: CompareFileRef = { ...LEFT, id: 'w2.txt', label: 'w2.txt', content: 'hello\n' };
    const el = document.createElement('viewer-file-diff-modal') as ViewerFileDiffModal;
    el.lang = 'en';
    el.candidates = [wsA, wsB];
    el.initialLeft = wsA;
    el.initialRight = wsB;
    el.open = true;
    document.body.appendChild(el);
    const root = await flush(el);

    const diffBtn = root.querySelector<HTMLButtonElement>('[data-mode="diff"]')!;
    diffBtn.click();
    await flush(el);
    expect(diffBtn.classList.contains('is-active')).toBe(true);
    expect((root.querySelector('app-monaco-diff') as AppMonacoDiff | null)?.sideBySide).toBe(false);

    const wsBtn = root.querySelector<HTMLButtonElement>('[data-toggle="whitespace"]')!;
    wsBtn.click();
    await flush(el);
    expect(wsBtn.classList.contains('is-active')).toBe(true);
    expect(root.querySelector('.fdm-status')?.textContent).toContain('Files are identical');
  });

  it('displays error in fixed status bar when resolveFile fails', async () => {
    const remote: CompareFileRef = {
      id: 'missing.md',
      label: 'missing.md',
      path: 'missing.md',
      kind: 'chapter',
    };
    const el = document.createElement('viewer-file-diff-modal') as ViewerFileDiffModal;
    el.lang = 'ru';
    el.candidates = [LEFT, remote];
    el.initialLeft = LEFT;
    el.initialRight = remote;
    el.resolveFile = async () => ({ ok: false, error: 'Файл не найден' });
    el.open = true;
    document.body.appendChild(el);
    const root = await flush(el);

    const status = root.querySelector('.fdm-status');
    expect(status?.classList.contains('is-error')).toBe(true);
    expect(status?.textContent).toContain('Файл не найден');
    expect(root.querySelector('app-monaco-diff')).toBeNull();
  });

  it('rejects binary text loaded via resolveFile', async () => {
    const bin: CompareFileRef = {
      id: 'data.bin',
      label: 'data.bin',
      path: 'data.bin',
      kind: 'external',
    };
    const el = document.createElement('viewer-file-diff-modal') as ViewerFileDiffModal;
    el.lang = 'en';
    el.candidates = [LEFT, bin];
    el.initialLeft = LEFT;
    el.initialRight = bin;
    el.resolveFile = async () => ({ ok: true, content: '\0'.repeat(64) });
    el.open = true;
    document.body.appendChild(el);
    const root = await flush(el);

    const status = root.querySelector('.fdm-status');
    expect(status?.classList.contains('is-error')).toBe(true);
    expect(status?.textContent).toContain('Binary');
  });
});
