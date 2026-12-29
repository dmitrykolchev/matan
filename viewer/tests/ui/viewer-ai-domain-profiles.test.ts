// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { store } from '../../src/state/store';
import '../../src/components/viewer/viewer-ai-domain-profiles/viewer-ai-domain-profiles';
import '../../src/components/viewer/viewer-ai-drawer/viewer-ai-drawer';
import '../../src/components/viewer/viewer-rewrite-diff/viewer-rewrite-diff';
import type { ViewerAiDomainProfiles } from '../../src/components/viewer/viewer-ai-domain-profiles/viewer-ai-domain-profiles';
import type { ViewerAiDrawer } from '../../src/components/viewer/viewer-ai-drawer/viewer-ai-drawer';
import type { ViewerRewriteDiff } from '../../src/components/viewer/viewer-rewrite-diff/viewer-rewrite-diff';

async function flush(el: HTMLElement & { updateComplete: Promise<boolean> }) {
  await el.updateComplete;
  await new Promise((r) => setTimeout(r, 0));
  await el.updateComplete;
}

describe('viewer-ai-domain-profiles & adapted AI surfaces', () => {
  beforeEach(() => {
    store.resetAiDomainProfiles();
    store.setLanguage('ru');
  });

  afterEach(() => {
    document.body.innerHTML = '';
    store.resetAiDomainProfiles();
  });

  it('renders 4 built-in presets, protects them as read-only, and duplicates to edit', async () => {
    const el = document.createElement('viewer-ai-domain-profiles') as ViewerAiDomainProfiles;
    el.lang = 'ru';
    document.body.appendChild(el);
    await flush(el);

    const cards = el.shadowRoot!.querySelectorAll('.dp-profile-card');
    expect(cards.length).toBe(4);
    expect(el.shadowRoot!.querySelector('.dp-readonly-banner')).not.toBeNull();

    const dupBtn = el.shadowRoot!.querySelector('.dp-readonly-banner app-button') as HTMLElement;
    dupBtn.click();
    await flush(el);

    expect(store.getAiDomainProfilesState().customProfiles.length).toBe(1);
    expect(el.shadowRoot!.querySelectorAll('.dp-profile-card').length).toBe(5);
    expect(el.shadowRoot!.querySelector('.dp-readonly-banner')).toBeNull();

    // Switch to Chat actions tab and add a new custom action
    const tabs = Array.from(el.shadowRoot!.querySelectorAll<HTMLButtonElement>('.dp-tab'));
    const actionsTab = tabs.find((b) => b.textContent?.includes('Действия чата'))!;
    actionsTab.click();
    await flush(el);

    const beforeCount = el.shadowRoot!.querySelectorAll('.dp-item-card').length;
    const addBtn = el.shadowRoot!.querySelector('.dp-list-head app-button') as HTMLElement;
    addBtn.click();
    await flush(el);

    expect(el.shadowRoot!.querySelectorAll('.dp-item-card').length).toBe(beforeCount + 1);
  });

  it('updates AI drawer quick actions and Rewrite Diff goals live when active profile changes', async () => {
    const drawer = document.createElement('viewer-ai-drawer') as ViewerAiDrawer;
    drawer.open = true;
    drawer.editing = false;
    drawer.documentTitle = 'Test';
    drawer.documentText = 'Content';
    document.body.appendChild(drawer);
    await flush(drawer);

    expect(drawer.shadowRoot!.querySelector('.ai-domain-badge')?.textContent?.trim()).toBe(
      'Математика'
    );

    const custom = store.duplicateAiDomainProfile('chemistry', 'Моя химия');
    custom.quickActions = custom.quickActions.map((a) => ({ ...a, enabled: false }));
    store.upsertCustomAiDomainProfile(custom);
    store.setActiveAiDomainProfile(custom.id);
    await flush(drawer);

    expect(drawer.shadowRoot!.querySelector('.ai-domain-badge')?.textContent?.trim()).toBe(
      'Моя химия'
    );
    expect(drawer.shadowRoot!.querySelector('.ai-actions-empty')).not.toBeNull();

    const diff = document.createElement('viewer-rewrite-diff') as ViewerRewriteDiff;
    diff.open = true;
    diff.lang = 'ru';
    diff.originalText = 'H2 + O2 -> H2O';
    diff.initialProposedText = '2H2 + O2 -> 2H2O';
    document.body.appendChild(diff);
    await flush(diff);

    const goalButtons = Array.from(diff.shadowRoot!.querySelectorAll('.rd-goal-btn'));
    expect(goalButtons.some((b) => b.textContent?.includes('Баланс и точность'))).toBe(true);
  });
});
