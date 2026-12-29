import { LitElement, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { store } from '../../../state/store';
import { getTranslation, type TranslationType } from '../../../i18n';
import type { SupportedLang } from '../../../types';
import {
  CHAPTER_SUMMARY_JSON_SCHEMA,
  DOMAIN_PROMPT_PLACEHOLDERS,
  WRITING_BLOCK_KINDS,
  cloneDomainProfile,
  makeDomainId,
  moveItemInArray,
  validateDomainProfile,
  type AiDomainActionDef,
  type AiDomainActionPlacement,
  type AiDomainIconId,
  type AiDomainProfile,
  type AiDomainRewriteGoalDef,
} from '../../../domain/ai-domain-profiles';
import type { WritingBlockKind } from '../../../domain/book-plan';
import {
  iconCalculator,
  iconChevronDown,
  iconChevronUp,
  iconCopy,
  iconFlask,
  iconLock,
  iconPlus,
  iconSparkles,
  iconTerminal,
  iconTrash,
  iconZap,
} from '../../common/icons';
import '../../common/app-button/app-button';
import styles from './viewer-ai-domain-profiles.css';

type EditorTab = 'general' | 'system' | 'actions' | 'rewrite' | 'writing';

export function renderDomainIcon(icon: AiDomainIconId, size = 14) {
  switch (icon) {
    case 'math':
      return iconCalculator(size);
    case 'physics':
      return iconZap(size);
    case 'chemistry':
      return iconFlask(size);
    case 'it':
      return iconTerminal(size);
    case 'custom':
    default:
      return iconSparkles(size);
  }
}

@customElement('viewer-ai-domain-profiles')
export class ViewerAiDomainProfiles extends LitElement {
  static styles = styles;

  @property() lang: SupportedLang = 'ru';
  /** Optional story override: pre-select a profile id on initial mount. */
  @property({ type: String }) initialSelectedId = '';
  /** Optional story override: pre-select an editor tab on initial mount. */
  @property({ type: String }) initialTab: EditorTab = 'general';

  @state() private profilesState = store.getAiDomainProfilesState();
  @state() private selectedId = '';
  @state() private activeTab: EditorTab = 'general';
  @state() private draft: AiDomainProfile | null = null;
  @state() private confirmDeleteProfileId = '';
  @state() private confirmDeleteActionId = '';
  @state() private confirmDeleteGoalId = '';
  @state() private statusKind: 'idle' | 'ok' | 'error' | 'info' = 'idle';
  @state() private statusText = '';

  private unsubscribeStore?: () => void;
  private statusTimer: number | null = null;
  private validationTimer: number | null = null;
  private lastFocusedFieldKey = '';

  connectedCallback() {
    super.connectedCallback();
    this.profilesState = store.getAiDomainProfilesState();
    this.activeTab = this.initialTab || 'general';
    const initialId = this.initialSelectedId || this.profilesState.activeId;
    this.selectedId = initialId;
    this.syncDraftFromSelected();
    this.unsubscribeStore = store.subscribe(() => {
      this.profilesState = store.getAiDomainProfilesState();
      const all = store.getAllAiDomainProfiles(this.lang);
      if (!all.some((p) => p.id === this.selectedId)) {
        this.selectedId = this.profilesState.activeId;
        this.syncDraftFromSelected();
      } else if (this.draft?.builtIn) {
        // Refresh built-in preset strings when UI language switches.
        this.syncDraftFromSelected();
      }
    });
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.unsubscribeStore?.();
    if (this.statusTimer) window.clearTimeout(this.statusTimer);
    if (this.validationTimer) window.clearTimeout(this.validationTimer);
  }

  protected updated(changed: Map<string, unknown>) {
    if (changed.has('lang')) {
      this.syncDraftFromSelected();
    }
    if (changed.has('initialSelectedId') && this.initialSelectedId) {
      this.selectedId = this.initialSelectedId;
      this.syncDraftFromSelected();
    }
    if (changed.has('initialTab') && this.initialTab) {
      this.activeTab = this.initialTab;
    }
  }

  private get allProfiles(): AiDomainProfile[] {
    return store.getAllAiDomainProfiles(this.lang);
  }

  private syncDraftFromSelected() {
    const found =
      this.allProfiles.find((p) => p.id === this.selectedId) ??
      this.allProfiles[0] ??
      null;
    if (found) {
      this.selectedId = found.id;
      this.draft = cloneDomainProfile(found);
    } else {
      this.draft = null;
    }
    this.confirmDeleteProfileId = '';
    this.confirmDeleteActionId = '';
    this.confirmDeleteGoalId = '';
  }

  private flashStatus(kind: 'ok' | 'error' | 'info', text: string, autoClearMs = 2400) {
    this.statusKind = kind;
    this.statusText = text;
    if (this.statusTimer) window.clearTimeout(this.statusTimer);
    if (autoClearMs > 0) {
      this.statusTimer = window.setTimeout(() => {
        this.statusKind = 'idle';
        this.statusText = '';
      }, autoClearMs);
    }
  }

  private selectProfile(id: string) {
    this.selectedId = id;
    this.syncDraftFromSelected();
  }

  private activateProfile(id: string, e?: Event) {
    e?.stopPropagation();
    store.setActiveAiDomainProfile(id);
    const t = getTranslation(this.lang);
    this.flashStatus('ok', t.ai.domainSavedStatus, 1800);
  }

  private handleCreateProfile() {
    const created = store.createCustomAiDomainProfile();
    this.selectedId = created.id;
    this.draft = cloneDomainProfile(created);
    this.activeTab = 'general';
    const t = getTranslation(this.lang);
    this.flashStatus('ok', t.ai.domainSavedStatus, 1800);
  }

  private handleDuplicateProfile(sourceId: string, e?: Event) {
    e?.stopPropagation();
    const duplicated = store.duplicateAiDomainProfile(sourceId);
    this.selectedId = duplicated.id;
    this.draft = cloneDomainProfile(duplicated);
    this.activeTab = 'general';
    const t = getTranslation(this.lang);
    this.flashStatus('info', duplicated.name, 2200);
  }

  private handleDeleteProfile(id: string) {
    if (this.confirmDeleteProfileId !== id) {
      this.confirmDeleteProfileId = id;
      return;
    }
    store.deleteCustomAiDomainProfile(id);
    this.confirmDeleteProfileId = '';
    this.selectedId = store.getAiDomainProfilesState().activeId;
    this.syncDraftFromSelected();
    const t = getTranslation(this.lang);
    this.flashStatus('ok', t.ai.domainSavedStatus, 1800);
  }

  private commitDraft(next: AiDomainProfile) {
    if (next.builtIn) return;
    this.draft = cloneDomainProfile(next);
    if (this.validationTimer) window.clearTimeout(this.validationTimer);
    const check = validateDomainProfile(next, this.lang);
    if (!check.valid) {
      // Soft debounce so typing intermediate states does not flicker errors.
      this.validationTimer = window.setTimeout(() => {
        this.flashStatus('error', check.errors[0], 0);
      }, 320);
      return;
    }
    store.upsertCustomAiDomainProfile(next);
    const t = getTranslation(this.lang);
    this.validationTimer = window.setTimeout(() => {
      this.flashStatus('ok', t.ai.domainSavedStatus, 1600);
    }, 180);
  }

  private insertPlaceholder(token: string) {
    if (!this.draft || this.draft.builtIn) return;
    const selector = this.lastFocusedFieldKey
      ? `[data-field-key="${this.lastFocusedFieldKey}"]`
      : 'textarea:not([readonly])';
    const el = this.shadowRoot?.querySelector<HTMLTextAreaElement>(selector);
    if (!el) return;
    const start = el.selectionStart ?? el.value.length;
    const end = el.selectionEnd ?? el.value.length;
    const nextVal = el.value.slice(0, start) + token + el.value.slice(end);
    el.value = nextVal;
    el.focus();
    const caret = start + token.length;
    el.setSelectionRange(caret, caret);
    el.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
  }

  private addQuickAction() {
    if (!this.draft || this.draft.builtIn) return;
    const isRu = this.lang !== 'en';
    const next = cloneDomainProfile(this.draft);
    const item: AiDomainActionDef = {
      id: makeDomainId('act'),
      label: isRu ? 'Новое действие' : 'New action',
      description: isRu ? 'Краткая подсказка' : 'Short description',
      promptTemplate: isRu
        ? 'Проанализируй {target} и выдели главное.'
        : 'Analyze the {target} and highlight the key points.',
      enabled: true,
      placement: 'both',
      wide: false,
    };
    next.quickActions.push(item);
    this.commitDraft(next);
  }

  private updateQuickAction(index: number, patch: Partial<AiDomainActionDef>) {
    if (!this.draft || this.draft.builtIn) return;
    const next = cloneDomainProfile(this.draft);
    if (!next.quickActions[index]) return;
    next.quickActions[index] = { ...next.quickActions[index], ...patch };
    this.commitDraft(next);
  }

  private moveQuickAction(index: number, dir: -1 | 1) {
    if (!this.draft || this.draft.builtIn) return;
    const next = cloneDomainProfile(this.draft);
    next.quickActions = moveItemInArray(next.quickActions, index, dir);
    this.commitDraft(next);
  }

  private deleteQuickAction(id: string) {
    if (!this.draft || this.draft.builtIn) return;
    if (this.confirmDeleteActionId !== id) {
      this.confirmDeleteActionId = id;
      return;
    }
    const next = cloneDomainProfile(this.draft);
    next.quickActions = next.quickActions.filter((a) => a.id !== id);
    this.confirmDeleteActionId = '';
    this.commitDraft(next);
  }

  private addRewriteGoal() {
    if (!this.draft || this.draft.builtIn) return;
    const isRu = this.lang !== 'en';
    const next = cloneDomainProfile(this.draft);
    const item: AiDomainRewriteGoalDef = {
      id: makeDomainId('goal'),
      label: isRu ? 'Новая цель' : 'New goal',
      instruction: isRu
        ? 'Главная цель: улучшить точность и ясность фрагмента.'
        : 'Primary goal: improve clarity and precision of the excerpt.',
      enabled: true,
    };
    next.rewriteGoals.push(item);
    this.commitDraft(next);
  }

  private updateRewriteGoal(index: number, patch: Partial<AiDomainRewriteGoalDef>) {
    if (!this.draft || this.draft.builtIn) return;
    const next = cloneDomainProfile(this.draft);
    if (!next.rewriteGoals[index]) return;
    next.rewriteGoals[index] = { ...next.rewriteGoals[index], ...patch };
    this.commitDraft(next);
  }

  private moveRewriteGoal(index: number, dir: -1 | 1) {
    if (!this.draft || this.draft.builtIn) return;
    const next = cloneDomainProfile(this.draft);
    next.rewriteGoals = moveItemInArray(next.rewriteGoals, index, dir);
    this.commitDraft(next);
  }

  private deleteRewriteGoal(id: string) {
    if (!this.draft || this.draft.builtIn) return;
    if (this.confirmDeleteGoalId !== id) {
      this.confirmDeleteGoalId = id;
      return;
    }
    const next = cloneDomainProfile(this.draft);
    next.rewriteGoals = next.rewriteGoals.filter((g) => g.id !== id);
    this.confirmDeleteGoalId = '';
    this.commitDraft(next);
  }

  private renderPlaceholderChips(t: TranslationType, readOnly: boolean) {
    return html`
      <div class="dp-placeholders">
        <span class="dp-placeholders-label">${t.ai.domainPlaceholdersLabel}</span>
        ${DOMAIN_PROMPT_PLACEHOLDERS.map(
          (token) => html`
            <button
              type="button"
              class="dp-ph-chip"
              ?disabled="${readOnly}"
              @mousedown="${(e: Event) => e.preventDefault()}"
              @click="${() => this.insertPlaceholder(token)}"
            >
              ${token}
            </button>
          `
        )}
      </div>
    `;
  }

  private renderGeneralTab(draft: AiDomainProfile, readOnly: boolean, t: TranslationType) {
    const iconOptions: Array<{ id: AiDomainIconId; label: string }> = [
      { id: 'math', label: t.ai.domainIconMath },
      { id: 'physics', label: t.ai.domainIconPhysics },
      { id: 'chemistry', label: t.ai.domainIconChemistry },
      { id: 'it', label: t.ai.domainIconIt },
      { id: 'custom', label: t.ai.domainIconCustom },
    ];
    const aOn = draft.quickActions.filter((a) => a.enabled).length;
    const gOn = draft.rewriteGoals.filter((g) => g.enabled).length;

    return html`
      <div class="dp-field">
        <label class="dp-label">${t.ai.domainNameLabel}</label>
        <input
          type="text"
          class="dp-input"
          .value="${draft.name}"
          placeholder="${t.ai.domainNamePlaceholder}"
          ?readonly="${readOnly}"
          @input="${(e: Event) => {
            const next = cloneDomainProfile(draft);
            next.name = (e.target as HTMLInputElement).value;
            this.commitDraft(next);
          }}"
        />
      </div>

      <div class="dp-field">
        <label class="dp-label">${t.ai.domainDescLabel}</label>
        <input
          type="text"
          class="dp-input"
          .value="${draft.description}"
          placeholder="${t.ai.domainDescPlaceholder}"
          ?readonly="${readOnly}"
          @input="${(e: Event) => {
            const next = cloneDomainProfile(draft);
            next.description = (e.target as HTMLInputElement).value;
            this.commitDraft(next);
          }}"
        />
      </div>

      <div class="dp-field">
        <label class="dp-label">${t.ai.domainIconLabel}</label>
        <div class="dp-icon-picker">
          ${iconOptions.map(
            (opt) => html`
              <button
                type="button"
                class="dp-icon-opt ${draft.icon === opt.id ? 'is-active' : ''}"
                ?disabled="${readOnly}"
                @click="${() => {
                  const next = cloneDomainProfile(draft);
                  next.icon = opt.id;
                  this.commitDraft(next);
                }}"
              >
                ${renderDomainIcon(opt.id, 13)}
                <span>${opt.label}</span>
              </button>
            `
          )}
        </div>
      </div>

      <div class="dp-stats">
        ${t.ai.domainStatsSummary
          .replace('{aOn}', String(aOn))
          .replace('{aTotal}', String(draft.quickActions.length))
          .replace('{gOn}', String(gOn))
          .replace('{gTotal}', String(draft.rewriteGoals.length))}
      </div>

      ${!readOnly
        ? html`
            <div class="dp-danger-zone">
              <app-button
                class="dp-confirm-btn"
                size="sm"
                variant="${this.confirmDeleteProfileId === draft.id ? 'danger' : 'outline'}"
                @click="${() => this.handleDeleteProfile(draft.id)}"
              >
                ${iconTrash(13)}
                <span>
                  ${this.confirmDeleteProfileId === draft.id
                    ? t.ai.domainConfirmDeleteBtn
                    : t.ai.domainDeleteProfileBtn}
                </span>
              </app-button>
              ${this.confirmDeleteProfileId === draft.id
                ? html`
                    <app-button
                      size="sm"
                      variant="secondary"
                      @click="${() => {
                        this.confirmDeleteProfileId = '';
                      }}"
                    >
                      ${t.ai.domainCancelBtn}
                    </app-button>
                  `
                : nothing}
            </div>
          `
        : nothing}
    `;
  }

  private renderSystemTab(draft: AiDomainProfile, readOnly: boolean, t: TranslationType) {
    const fields: Array<{
      key: keyof AiDomainProfile['systemPrompts'];
      label: string;
      compact?: boolean;
    }> = [
      { key: 'readerWithDoc', label: t.ai.domainPromptReaderDoc },
      { key: 'editorWithDoc', label: t.ai.domainPromptEditorDoc },
      { key: 'readerEmpty', label: t.ai.domainPromptReaderEmpty, compact: true },
      { key: 'editorEmpty', label: t.ai.domainPromptEditorEmpty, compact: true },
      { key: 'rewriteEditorRole', label: t.ai.domainPromptRewriteRole, compact: true },
    ];

    return html`
      <div class="dp-field-head">
        ${this.renderPlaceholderChips(t, readOnly)}
      </div>
      ${fields.map(
        (f) => html`
          <div class="dp-field">
            <label class="dp-label">${f.label}</label>
            <textarea
              class="dp-textarea ${f.compact ? 'is-compact' : ''}"
              data-field-key="sys-${f.key}"
              .value="${draft.systemPrompts[f.key]}"
              ?readonly="${readOnly}"
              @focus="${() => {
                this.lastFocusedFieldKey = `sys-${f.key}`;
              }}"
              @input="${(e: Event) => {
                const next = cloneDomainProfile(draft);
                next.systemPrompts[f.key] = (e.target as HTMLTextAreaElement).value;
                this.commitDraft(next);
              }}"
            ></textarea>
          </div>
        `
      )}
    `;
  }

  private renderActionsTab(draft: AiDomainProfile, readOnly: boolean, t: TranslationType) {
    return html`
      <div class="dp-list-head">
        ${this.renderPlaceholderChips(t, readOnly)}
        ${!readOnly
          ? html`
              <app-button size="sm" variant="secondary" @click="${() => this.addQuickAction()}">
                ${iconPlus(13)}
                <span>${t.ai.domainAddActionBtn}</span>
              </app-button>
            `
          : nothing}
      </div>

      ${draft.quickActions.length === 0
        ? html`<div class="dp-empty-box">${t.ai.domainEmptyActions}</div>`
        : draft.quickActions.map(
            (act, idx) => html`
              <div class="dp-item-card ${act.enabled ? '' : 'is-disabled'}">
                <div class="dp-item-top">
                  <label class="dp-toggle">
                    <input
                      type="checkbox"
                      .checked="${act.enabled}"
                      ?disabled="${readOnly}"
                      @change="${(e: Event) =>
                        this.updateQuickAction(idx, {
                          enabled: (e.target as HTMLInputElement).checked,
                        })}"
                    />
                    <span>${t.ai.domainEnabledLabel}</span>
                  </label>
                  <div class="dp-item-controls">
                    <button
                      type="button"
                      class="dp-mini-icon-btn"
                      title="${t.ai.domainMoveUp}"
                      aria-label="${t.ai.domainMoveUp}"
                      ?disabled="${readOnly || idx === 0}"
                      @click="${() => this.moveQuickAction(idx, -1)}"
                    >
                      ${iconChevronUp(13)}
                    </button>
                    <button
                      type="button"
                      class="dp-mini-icon-btn"
                      title="${t.ai.domainMoveDown}"
                      aria-label="${t.ai.domainMoveDown}"
                      ?disabled="${readOnly || idx === draft.quickActions.length - 1}"
                      @click="${() => this.moveQuickAction(idx, 1)}"
                    >
                      ${iconChevronDown(13)}
                    </button>
                    ${!readOnly
                      ? html`
                          <button
                            type="button"
                            class="dp-mini-icon-btn is-danger"
                            title="${this.confirmDeleteActionId === act.id
                              ? t.ai.domainConfirmDeleteBtn
                              : t.ai.domainDeleteItem}"
                            aria-label="${t.ai.domainDeleteItem}"
                            @click="${() => this.deleteQuickAction(act.id)}"
                          >
                            ${iconTrash(12)}
                          </button>
                        `
                      : nothing}
                  </div>
                </div>

                <div class="dp-grid-3">
                  <div class="dp-field">
                    <label class="dp-label">${t.ai.domainActionLabel}</label>
                    <input
                      type="text"
                      class="dp-input"
                      .value="${act.label}"
                      ?readonly="${readOnly}"
                      @input="${(e: Event) =>
                        this.updateQuickAction(idx, {
                          label: (e.target as HTMLInputElement).value,
                        })}"
                    />
                  </div>
                  <div class="dp-field">
                    <label class="dp-label">${t.ai.domainActionDesc}</label>
                    <input
                      type="text"
                      class="dp-input"
                      .value="${act.description}"
                      ?readonly="${readOnly}"
                      @input="${(e: Event) =>
                        this.updateQuickAction(idx, {
                          description: (e.target as HTMLInputElement).value,
                        })}"
                    />
                  </div>
                  <div class="dp-field">
                    <label class="dp-label">${t.ai.domainActionPlacement}</label>
                    <select
                      class="dp-select"
                      .value="${act.placement}"
                      ?disabled="${readOnly}"
                      @change="${(e: Event) =>
                        this.updateQuickAction(idx, {
                          placement: (e.target as HTMLSelectElement).value as AiDomainActionPlacement,
                        })}"
                    >
                      <option value="analyze">${t.ai.domainPlacementAnalyze}</option>
                      <option value="write">${t.ai.domainPlacementWrite}</option>
                      <option value="both">${t.ai.domainPlacementBoth}</option>
                    </select>
                  </div>
                </div>

                <label class="dp-toggle">
                  <input
                    type="checkbox"
                    .checked="${Boolean(act.wide)}"
                    ?disabled="${readOnly}"
                    @change="${(e: Event) =>
                      this.updateQuickAction(idx, {
                        wide: (e.target as HTMLInputElement).checked,
                      })}"
                  />
                  <span>${t.ai.domainActionWide}</span>
                </label>

                <div class="dp-field">
                  <label class="dp-label">${t.ai.domainActionPrompt}</label>
                  <textarea
                    class="dp-textarea is-compact"
                    data-field-key="act-${act.id}"
                    .value="${act.promptTemplate}"
                    ?readonly="${readOnly}"
                    @focus="${() => {
                      this.lastFocusedFieldKey = `act-${act.id}`;
                    }}"
                    @input="${(e: Event) =>
                      this.updateQuickAction(idx, {
                        promptTemplate: (e.target as HTMLTextAreaElement).value,
                      })}"
                  ></textarea>
                </div>
              </div>
            `
          )}
    `;
  }

  private renderRewriteTab(draft: AiDomainProfile, readOnly: boolean, t: TranslationType) {
    return html`
      <div class="dp-list-head">
        <span class="dp-placeholders-label">${t.ai.rewriteDiffTitle}</span>
        ${!readOnly
          ? html`
              <app-button size="sm" variant="secondary" @click="${() => this.addRewriteGoal()}">
                ${iconPlus(13)}
                <span>${t.ai.domainAddGoalBtn}</span>
              </app-button>
            `
          : nothing}
      </div>

      ${draft.rewriteGoals.length === 0
        ? html`<div class="dp-empty-box">${t.ai.domainEmptyGoals}</div>`
        : draft.rewriteGoals.map(
            (goal, idx) => html`
              <div class="dp-item-card ${goal.enabled ? '' : 'is-disabled'}">
                <div class="dp-item-top">
                  <label class="dp-toggle">
                    <input
                      type="checkbox"
                      .checked="${goal.enabled}"
                      ?disabled="${readOnly}"
                      @change="${(e: Event) =>
                        this.updateRewriteGoal(idx, {
                          enabled: (e.target as HTMLInputElement).checked,
                        })}"
                    />
                    <span>${t.ai.domainEnabledLabel}</span>
                  </label>
                  <div class="dp-item-controls">
                    <button
                      type="button"
                      class="dp-mini-icon-btn"
                      title="${t.ai.domainMoveUp}"
                      aria-label="${t.ai.domainMoveUp}"
                      ?disabled="${readOnly || idx === 0}"
                      @click="${() => this.moveRewriteGoal(idx, -1)}"
                    >
                      ${iconChevronUp(13)}
                    </button>
                    <button
                      type="button"
                      class="dp-mini-icon-btn"
                      title="${t.ai.domainMoveDown}"
                      aria-label="${t.ai.domainMoveDown}"
                      ?disabled="${readOnly || idx === draft.rewriteGoals.length - 1}"
                      @click="${() => this.moveRewriteGoal(idx, 1)}"
                    >
                      ${iconChevronDown(13)}
                    </button>
                    ${!readOnly
                      ? html`
                          <button
                            type="button"
                            class="dp-mini-icon-btn is-danger"
                            title="${this.confirmDeleteGoalId === goal.id
                              ? t.ai.domainConfirmDeleteBtn
                              : t.ai.domainDeleteItem}"
                            aria-label="${t.ai.domainDeleteItem}"
                            @click="${() => this.deleteRewriteGoal(goal.id)}"
                          >
                            ${iconTrash(12)}
                          </button>
                        `
                      : nothing}
                  </div>
                </div>

                <div class="dp-field">
                  <label class="dp-label">${t.ai.domainGoalLabel}</label>
                  <input
                    type="text"
                    class="dp-input"
                    .value="${goal.label}"
                    ?readonly="${readOnly}"
                    @input="${(e: Event) =>
                      this.updateRewriteGoal(idx, {
                        label: (e.target as HTMLInputElement).value,
                      })}"
                  />
                </div>

                <div class="dp-field">
                  <label class="dp-label">${t.ai.domainGoalInstruction}</label>
                  <textarea
                    class="dp-textarea is-compact"
                    .value="${goal.instruction}"
                    ?readonly="${readOnly}"
                    @input="${(e: Event) =>
                      this.updateRewriteGoal(idx, {
                        instruction: (e.target as HTMLTextAreaElement).value,
                      })}"
                  ></textarea>
                </div>
              </div>
            `
          )}
    `;
  }

  private renderWritingTab(draft: AiDomainProfile, readOnly: boolean, t: TranslationType) {
    const blockLabels: Record<WritingBlockKind, string> = {
      explain: t.studio.blockExplain,
      proof: t.studio.blockProof,
      example: t.studio.blockExample,
      exercise: t.studio.blockExercise,
      intro: t.studio.blockIntro,
      scene: t.studio.blockScene,
      free: t.studio.blockFree,
    };

    return html`
      <div class="dp-field">
        <label class="dp-label">${t.ai.domainWritingSectionRole}</label>
        <textarea
          class="dp-textarea"
          .value="${draft.writingPrompts.sectionRole}"
          ?readonly="${readOnly}"
          @input="${(e: Event) => {
            const next = cloneDomainProfile(draft);
            next.writingPrompts.sectionRole = (e.target as HTMLTextAreaElement).value;
            this.commitDraft(next);
          }}"
        ></textarea>
      </div>

      <div class="dp-field">
        <label class="dp-label">${t.ai.domainWritingChapterRole}</label>
        <textarea
          class="dp-textarea"
          .value="${draft.writingPrompts.chapterRole}"
          ?readonly="${readOnly}"
          @input="${(e: Event) => {
            const next = cloneDomainProfile(draft);
            next.writingPrompts.chapterRole = (e.target as HTMLTextAreaElement).value;
            this.commitDraft(next);
          }}"
        ></textarea>
      </div>

      <div class="dp-field">
        <label class="dp-label">${t.ai.domainWritingSummaryGuidance}</label>
        <textarea
          class="dp-textarea is-compact"
          .value="${draft.writingPrompts.summaryGuidance}"
          ?readonly="${readOnly}"
          @input="${(e: Event) => {
            const next = cloneDomainProfile(draft);
            next.writingPrompts.summaryGuidance = (e.target as HTMLTextAreaElement).value;
            this.commitDraft(next);
          }}"
        ></textarea>
      </div>

      <div class="dp-json-lock">
        <span>${t.ai.domainWritingJsonNote}</span>
        <code class="dp-json-code">${CHAPTER_SUMMARY_JSON_SCHEMA}</code>
      </div>

      <div class="dp-blocks-section">
        <span class="dp-label">${t.ai.domainWritingBlocksTitle}</span>
        <div class="dp-grid-2">
          ${WRITING_BLOCK_KINDS.map(
            (kind) => html`
              <div class="dp-field">
                <label class="dp-label">${blockLabels[kind]} (${kind})</label>
                <input
                  type="text"
                  class="dp-input"
                  .value="${draft.writingPrompts.blockKinds[kind]}"
                  ?readonly="${readOnly}"
                  @input="${(e: Event) => {
                    const next = cloneDomainProfile(draft);
                    next.writingPrompts.blockKinds[kind] = (e.target as HTMLInputElement).value;
                    this.commitDraft(next);
                  }}"
                />
              </div>
            `
          )}
        </div>
      </div>
    `;
  }

  render() {
    const t = getTranslation(this.lang);
    const profiles = this.allProfiles;
    const activeId = this.profilesState.activeId;
    const draft = this.draft;
    const readOnly = Boolean(draft?.builtIn);

    const tabs: Array<{ id: EditorTab; label: string }> = [
      { id: 'general', label: t.ai.domainTabGeneral },
      { id: 'system', label: t.ai.domainTabSystem },
      { id: 'actions', label: t.ai.domainTabActions },
      { id: 'rewrite', label: t.ai.domainTabRewrite },
      { id: 'writing', label: t.ai.domainTabWriting },
    ];

    return html`
      <div class="dp-root">
        <div class="dp-toolbar">
          <p class="dp-desc">${t.ai.domainProfilesDesc}</p>
          <div class="dp-toolbar-actions">
            <app-button size="sm" variant="primary" @click="${() => this.handleCreateProfile()}">
              ${iconPlus(13)}
              <span>${t.ai.domainCreateBtn}</span>
            </app-button>
            ${draft
              ? html`
                  <app-button
                    size="sm"
                    variant="outline"
                    @click="${() => this.handleDuplicateProfile(draft.id)}"
                  >
                    ${iconCopy(13)}
                    <span>${t.ai.domainDuplicateBtn}</span>
                  </app-button>
                `
              : nothing}
          </div>
        </div>

        <div
          class="dp-status-bar ${this.statusKind !== 'idle' ? `is-${this.statusKind}` : ''}"
          role="status"
          aria-live="polite"
          title="${this.statusText}"
        >
          ${this.statusText || '\u00a0'}
        </div>

        <div class="dp-profiles-grid" role="list">
          ${profiles.map((prof) => {
            const isActive = prof.id === activeId;
            const isSelected = draft?.id === prof.id;
            return html`
              <div
                class="dp-profile-card ${isSelected ? 'is-selected' : ''}"
                role="listitem"
                tabindex="0"
                @click="${() => this.selectProfile(prof.id)}"
                @keydown="${(e: KeyboardEvent) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.selectProfile(prof.id);
                  }
                }}"
              >
                <div class="dp-card-head">
                  <span class="dp-card-title-wrap">
                    <span class="dp-card-icon">${renderDomainIcon(prof.icon, 13)}</span>
                    <span class="dp-card-name" title="${prof.name}">${prof.name}</span>
                  </span>
                  <span class="dp-card-badges">
                    <span class="dp-badge">
                      ${prof.builtIn ? t.ai.domainBuiltInTag : t.ai.domainCustomTag}
                    </span>
                  </span>
                </div>
                <div class="dp-card-desc" title="${prof.description}">${prof.description}</div>
                <div class="dp-card-foot">
                  <button
                    type="button"
                    class="dp-activate-btn ${isActive ? 'is-active' : ''}"
                    ?disabled="${isActive}"
                    @click="${(e: Event) => this.activateProfile(prof.id, e)}"
                  >
                    ${isActive ? t.ai.domainActiveBadge : t.ai.domainActivateBtn}
                  </button>
                  <button
                    type="button"
                    class="dp-mini-icon-btn"
                    title="${t.ai.domainDuplicateBtn}"
                    aria-label="${t.ai.domainDuplicateBtn}"
                    @click="${(e: Event) => this.handleDuplicateProfile(prof.id, e)}"
                  >
                    ${iconCopy(12)}
                  </button>
                </div>
              </div>
            `;
          })}
        </div>

        ${draft
          ? html`
              <div class="dp-editor">
                ${readOnly
                  ? html`
                      <div class="dp-readonly-banner">
                        <span class="dp-readonly-copy">
                          ${iconLock(13)}
                          <span>${t.ai.domainBuiltInNotice}</span>
                        </span>
                        <app-button
                          size="sm"
                          variant="secondary"
                          @click="${() => this.handleDuplicateProfile(draft.id)}"
                        >
                          ${iconCopy(13)}
                          <span>${t.ai.domainDuplicateToEditBtn}</span>
                        </app-button>
                      </div>
                    `
                  : nothing}

                <div class="dp-tabs" role="tablist">
                  ${tabs.map(
                    (tab) => html`
                      <button
                        type="button"
                        role="tab"
                        class="dp-tab ${this.activeTab === tab.id ? 'is-active' : ''}"
                        aria-selected="${this.activeTab === tab.id}"
                        @click="${() => {
                          this.activeTab = tab.id;
                        }}"
                      >
                        ${tab.label}
                      </button>
                    `
                  )}
                </div>

                <div class="dp-tab-body">
                  ${this.activeTab === 'general'
                    ? this.renderGeneralTab(draft, readOnly, t)
                    : this.activeTab === 'system'
                      ? this.renderSystemTab(draft, readOnly, t)
                      : this.activeTab === 'actions'
                        ? this.renderActionsTab(draft, readOnly, t)
                        : this.activeTab === 'rewrite'
                          ? this.renderRewriteTab(draft, readOnly, t)
                          : this.renderWritingTab(draft, readOnly, t)}
                </div>
              </div>
            `
          : nothing}
      </div>
    `;
  }
}
