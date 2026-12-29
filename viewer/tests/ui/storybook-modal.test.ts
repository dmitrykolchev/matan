// @vitest-environment happy-dom
import { describe, expect, it, afterEach } from 'vitest';
import {
  STORYBOOK_ENTRIES,
  type ViewerStorybookModal,
} from '../../src/components/viewer/viewer-storybook-modal/viewer-storybook-modal';

afterEach(() => {
  document.body.innerHTML = '';
});

describe('<viewer-storybook-modal>', () => {
  it('registers all 30 component stories and switches the active stage', async () => {
    expect(STORYBOOK_ENTRIES).toHaveLength(30);
    const ids = STORYBOOK_ENTRIES.map((e) => e.id);
    expect(ids).toContain('library-info');
    expect(ids).toContain('smiles');
    expect(ids).toContain('chemistry-builder');
    expect(ids).toContain('chemistry-settings');
    expect(ids).toContain('ai-drawer');
    expect(ids).toContain('ai-domain-profiles');
    expect(ids).toContain('ai-writing-studio');
    expect(ids).toContain('csv-editor');
    expect(ids).toContain('library-dialog');
    expect(ids).toContain('git-modal');
    expect(ids).toContain('pandoc-modal');
    expect(ids).toContain('markdown-blocks-editor');
    expect(ids).toContain('rewrite-diff');
    expect(ids).toContain('file-diff-modal');
    expect(ids).toContain('shortcuts-modal');
    expect(ids).toContain('about-modal');
    expect(ids).toContain('problems-panel');
    expect(ids).toContain('book-catalog');
    expect(ids).toContain('ref-modal');
    expect(ids).toContain('tabs-bar');
    expect(ids).toContain('empty-workspace');
    expect(ids).toContain('snippets-panel');
    expect(ids).toContain('slides-overlay');
    expect(ids).toContain('inline-block-editor');
    expect(ids).toContain('storybook-modal');

    const el = document.createElement('viewer-storybook-modal') as ViewerStorybookModal;
    el.lang = 'en';
    el.open = true;
    document.body.appendChild(el);
    await el.updateComplete;

    // app-modal portals itself into app-modal-portal's nested .portal-shadow-host shadowRoot
    // after app-modal and app-modal-portal finish their own Lit update cycles.
    await new Promise((r) => setTimeout(r, 0));
    const portal = document.querySelector('app-modal-portal') as (HTMLElement & { updateComplete?: Promise<boolean> }) | null;
    if (portal?.updateComplete) await portal.updateComplete;
    const hosts = portal?.shadowRoot?.querySelectorAll('.portal-shadow-host') ?? [];
    const modal = hosts[hosts.length - 1]?.shadowRoot?.querySelector('app-modal') ?? null;
    expect(modal).toBeTruthy();

    const navButtons = Array.from(modal!.querySelectorAll<HTMLButtonElement>('button.sb-item'));
    expect(navButtons).toHaveLength(30);

    const shortcutsBtn = navButtons.find((b) => b.textContent?.includes('Shortcuts Modal'));
    expect(shortcutsBtn).toBeTruthy();
    shortcutsBtn!.click();
    await el.updateComplete;

    const title = modal!.querySelector('.sb-title');
    expect(title?.textContent?.trim()).toBe('Shortcuts Modal');
  });
});
