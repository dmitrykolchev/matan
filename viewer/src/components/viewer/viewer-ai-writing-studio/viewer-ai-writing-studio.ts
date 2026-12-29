import { LitElement, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { store } from '../../../state/store';
import { getTranslation, type TranslationType } from '../../../i18n';
import type { SupportedLang } from '../../../types';
import {
  EMPTY_AI_SERVER_STATUS,
  getAiReadiness,
  resolveEffectiveAiConfig,
  type AiReadinessState,
  type AiServerStatus,
} from '../../../domain/ai';
import { streamAiChat, type AiChatStream } from '../../../domain/api';
import type { AiDomainProfile } from '../../../domain/ai-domain-profiles';
import { emptyMeta, type BookMeta } from '../../../domain/book-meta';
import type { Toc } from '../../../domain/toc';
import {
  buildChapterSummaryPrompts,
  buildFullChapterDraftPrompts,
  buildSectionDraftPrompts,
  cloneBookPlan,
  composeBookWritingContext,
  countDraftWords,
  emptyBookPlan,
  estimateReadingMinutes,
  getChapterPlan,
  makePlanId,
  parseSummaryResponse,
  setChapterPlan,
  type BookContextPrefs,
  type BookPlan,
  type WritingBlockKind,
  type WritingLength,
} from '../../../domain/book-plan';
import {
  iconAlertTriangle,
  iconArrowRight,
  iconBookOpen,
  iconCheck,
  iconChevronDown,
  iconChevronUp,
  iconCopy,
  iconCpu,
  iconEdit,
  iconFilePlus,
  iconGitCompare,
  iconLayers,
  iconPlus,
  iconRefreshCw,
  iconSave,
  iconSettings,
  iconSparkles,
  iconSquare,
  iconTrash,
} from '../../common/icons';
import '../../common/app-markdown/app-markdown';
import '../../common/app-select/app-select';
import type { SelectChangeDetail } from '../../common/app-select/app-select';
import { renderDomainIcon } from '../viewer-ai-domain-profiles/viewer-ai-domain-profiles';
import styles from './viewer-ai-writing-studio.css';

type WriteMode = 'section' | 'chapter';
type DraftViewMode = 'rendered' | 'raw';
type StudioPhase = 'idle' | 'preparing' | 'thinking' | 'writing';

interface SuggestedTerm {
  term: string;
  symbol?: string;
  definition: string;
}

@customElement('viewer-ai-writing-studio')
export class ViewerAiWritingStudio extends LitElement {
  static styles = styles;

  @property({ type: Boolean }) open = false;
  @property({ type: Boolean }) canEdit = false;
  @property({ type: Boolean }) webLibrary = false;
  @property({ type: String }) bookKey = '';
  @property({ attribute: false }) bookMeta: BookMeta = emptyMeta();
  @property({ attribute: false }) toc: Toc | null = null;
  @property({ attribute: false }) bookPlan: BookPlan = emptyBookPlan();
  @property({ type: String }) currentChapterFile = '';
  @property({ type: String }) currentChapterTitle = '';
  @property({ type: String }) documentText = '';
  @property({ type: String }) nextChapterFile = '';
  @property({ attribute: false }) serverStatus: AiServerStatus = { ...EMPTY_AI_SERVER_STATUS };

  // Storybook / preview helpers
  @property({ type: String }) initialDraftText = '';
  @property({ type: String }) initialSummaryText = '';

  @state() private currentLang: SupportedLang = store.customization.language;
  @state() private aiConfig = store.getAiConfig();
  @state() private activeDomainProfile: AiDomainProfile = store.getActiveAiDomainProfile(
    store.customization.language
  );
  @state() private writeMode: WriteMode = 'section';
  @state() private contextOpen = false;
  @state() private selectedSectionKey = '';
  @state() private sectionTitle = '';
  @state() private sectionBullets = '';
  @state() private blockKind: WritingBlockKind = 'explain';
  @state() private length: WritingLength = 'medium';
  @state() private extraNotes = '';

  @state() private generating = false;
  @state() private phase: StudioPhase = 'idle';
  @state() private elapsedMs = 0;
  @state() private draftText = '';
  @state() private draftReasoning = '';
  @state() private thinkingOpen = false;
  @state() private draftView: DraftViewMode = 'rendered';
  @state() private copied = false;

  @state() private summaryDraft = '';
  @state() private summaryGenerating = false;
  @state() private suggestedTerms: SuggestedTerm[] = [];

  @state() private toastText = '';
  @state() private toastError = false;

  private unsubscribeStore?: () => void;
  private activeStream: AiChatStream | null = null;
  private summaryStream: AiChatStream | null = null;
  private elapsedTimer: number | null = null;
  private toastTimer: number | null = null;
  private copyTimer: number | null = null;
  private lastSyncedFile = '';

  connectedCallback() {
    super.connectedCallback();
    this.currentLang = store.customization.language;
    this.aiConfig = store.getAiConfig();
    this.activeDomainProfile = store.getActiveAiDomainProfile(this.currentLang);
    this.unsubscribeStore = store.subscribe(() => {
      this.currentLang = store.customization.language;
      this.aiConfig = store.getAiConfig();
      this.activeDomainProfile = store.getActiveAiDomainProfile(this.currentLang);
    });
    if (this.initialDraftText) {
      this.draftText = this.initialDraftText;
    }
    this.syncFromChapterPlan(true);
    if (this.initialSummaryText) {
      this.summaryDraft = this.initialSummaryText;
    }
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.unsubscribeStore?.();
    this.activeStream?.cancel();
    this.summaryStream?.cancel();
    this.stopElapsedTimer();
    if (this.toastTimer) window.clearTimeout(this.toastTimer);
    if (this.copyTimer) window.clearTimeout(this.copyTimer);
  }

  protected updated(changed: Map<string, unknown>) {
    if (changed.has('currentChapterFile') || changed.has('bookPlan')) {
      const fileChanged = this.currentChapterFile !== this.lastSyncedFile;
      if (fileChanged) {
        this.syncFromChapterPlan(true);
      } else if (!this.summaryGenerating && !this.summaryDraft.trim()) {
        const cp = getChapterPlan(this.bookPlan, this.currentChapterFile);
        if (cp.summary) this.summaryDraft = cp.summary;
      }
    }
    if (changed.has('initialDraftText') && this.initialDraftText && !this.generating) {
      this.draftText = this.initialDraftText;
    }
    if (changed.has('initialSummaryText') && this.initialSummaryText && !this.summaryGenerating) {
      this.summaryDraft = this.initialSummaryText;
    }
  }

  private emit(name: string, detail?: unknown) {
    this.dispatchEvent(new CustomEvent(name, { detail, bubbles: true, composed: true }));
  }

  private showToast(text: string, isError = false) {
    this.toastText = text;
    this.toastError = isError;
    if (this.toastTimer) window.clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => {
      this.toastText = '';
      this.toastError = false;
    }, 3200);
  }

  private startElapsedTimer(startedAt: number) {
    this.stopElapsedTimer();
    this.elapsedMs = 0;
    this.elapsedTimer = window.setInterval(() => {
      this.elapsedMs = Date.now() - startedAt;
    }, 120);
  }

  private stopElapsedTimer() {
    if (this.elapsedTimer !== null) {
      window.clearInterval(this.elapsedTimer);
      this.elapsedTimer = null;
    }
  }

  private formatDuration(ms: number): string {
    const sec = Math.max(0.1, ms / 1000);
    return `${sec.toFixed(1)} ${this.currentLang === 'en' ? 's' : 'с'}`;
  }

  private syncFromChapterPlan(resetSelection: boolean) {
    this.lastSyncedFile = this.currentChapterFile;
    const cp = getChapterPlan(this.bookPlan, this.currentChapterFile);
    this.summaryDraft = cp.summary || '';
    this.suggestedTerms = [];
    if (resetSelection) {
      const first = cp.sections[0];
      if (first) {
        this.selectedSectionKey = first.key;
        this.sectionTitle = first.title;
        this.sectionBullets = first.bullets.join('\n');
      } else {
        this.selectedSectionKey = '__custom__';
        this.sectionTitle = '';
        this.sectionBullets = '';
      }
    }
  }

  private handleSectionPick(key: string) {
    this.selectedSectionKey = key;
    if (key === '__custom__') {
      this.sectionTitle = '';
      this.sectionBullets = '';
      return;
    }
    const cp = getChapterPlan(this.bookPlan, this.currentChapterFile);
    const sec = cp.sections.find((s) => s.key === key);
    if (sec) {
      this.sectionTitle = sec.title;
      this.sectionBullets = sec.bullets.join('\n');
    }
  }

  private updateContextPref<K extends keyof BookContextPrefs>(key: K, value: BookContextPrefs[K]) {
    const next = cloneBookPlan(this.bookPlan);
    next.contextPrefs[key] = value;
    next.updatedAt = Date.now();
    this.emit('save-book-plan', { plan: next });
  }

  private parseBullets(): string[] {
    return this.sectionBullets
      .split(/\r?\n/)
      .map((line) => line.replace(/^[-*•]\s*/, '').trim())
      .filter(Boolean);
  }

  private isDocEffectivelyEmpty(): boolean {
    const trimmed = this.documentText.trim();
    if (!trimmed) return true;
    return countDraftWords(trimmed) <= 25;
  }

  private friendlyErrorMessage(code: string | undefined, message: string | undefined, t: TranslationType): string {
    if (code === 'missing_key') return t.ai.friendlyMissingKeyTitle;
    if (code === 'invalid_url') return t.ai.friendlyInvalidUrlTitle;
    if (code === 'proxy_unavailable') return t.ai.friendlyProxyTitle;
    if (code === 'rate_limited') return t.ai.errorRateLimit;
    if (code === 'timeout') return t.ai.errorTimeout;
    if (code === 'auth_error') return t.ai.testAuthError;
    return t.ai.errorGeneric.replace('{msg}', message || 'HTTP error');
  }

  private async generateDraft() {
    if (this.generating) return;
    const t = getTranslation(this.currentLang);
    const readiness = getAiReadiness(this.aiConfig, this.serverStatus);
    if (readiness !== 'ready') {
      this.showToast(t.studio.aiNotConfigured, true);
      return;
    }

    const eff = resolveEffectiveAiConfig(this.aiConfig, this.serverStatus);
    const cp = getChapterPlan(this.bookPlan, this.currentChapterFile);
    const ctx = composeBookWritingContext({
      language: this.currentLang,
      meta: this.bookMeta,
      toc: this.toc,
      plan: this.bookPlan,
      currentChapterFile: this.currentChapterFile,
      currentChapterTitle: this.currentChapterTitle || this.currentChapterFile,
      currentChapterText: this.documentText,
      maxContextChars: eff.maxContextChars,
    });

    const prompts =
      this.writeMode === 'chapter'
        ? buildFullChapterDraftPrompts({
            language: this.currentLang,
            context: ctx,
            chapterTitle: this.currentChapterTitle || this.currentChapterFile || 'Chapter',
            goal: cp.goal,
            targetWords: cp.targetWords,
            sections: cp.sections.map((s) => ({ title: s.title, bullets: s.bullets })),
            extraNotes: this.extraNotes,
            domainProfile: this.activeDomainProfile,
          })
        : buildSectionDraftPrompts({
            language: this.currentLang,
            context: ctx,
            sectionTitle: this.sectionTitle,
            bullets: this.parseBullets(),
            blockKind: this.blockKind,
            length: this.length,
            extraNotes: this.extraNotes,
            domainProfile: this.activeDomainProfile,
          });

    const startedAt = Date.now();
    this.generating = true;
    this.phase = 'preparing';
    this.draftText = '';
    this.draftReasoning = '';
    this.thinkingOpen = false;
    this.startElapsedTimer(startedAt);

    let accText = '';
    let accReasoning = '';
    let flushPending = false;
    const scheduleFlush = () => {
      if (flushPending) return;
      flushPending = true;
      window.requestAnimationFrame(() => {
        flushPending = false;
        this.draftText = accText;
        this.draftReasoning = accReasoning;
      });
    };

    const stream = streamAiChat({
      baseUrl: eff.baseUrl,
      model: eff.model,
      temperature: eff.temperature,
      maxTokens: this.writeMode === 'chapter' ? Math.max(eff.maxTokens, 3200) : eff.maxTokens,
      reasoningEffort: eff.reasoningEffort,
      messages: [
        { role: 'system', content: prompts.system },
        { role: 'user', content: prompts.user },
      ],
      onReasoning: (chunk) => {
        accReasoning += chunk;
        if (!accText) this.phase = 'thinking';
        scheduleFlush();
      },
      onDelta: (chunk) => {
        accText += chunk;
        this.phase = 'writing';
        scheduleFlush();
      },
    });
    this.activeStream = stream;

    try {
      const res = await stream.result;
      if (res.code === 'canceled') {
        this.draftText = accText;
        this.draftReasoning = accReasoning;
        return;
      }
      if (!res.ok) {
        this.draftText = accText;
        this.draftReasoning = accReasoning;
        this.showToast(this.friendlyErrorMessage(res.code, res.message, t), true);
        return;
      }
      this.draftText = res.content || accText;
      this.draftReasoning = (res.reasoning || accReasoning).trim();
    } finally {
      this.stopElapsedTimer();
      this.generating = false;
      this.phase = 'idle';
      this.activeStream = null;
    }
  }

  private stopDraft() {
    this.activeStream?.cancel();
  }

  private async copyDraft() {
    if (!this.draftText.trim() || !navigator.clipboard) return;
    await navigator.clipboard.writeText(this.draftText);
    this.copied = true;
    if (this.copyTimer) window.clearTimeout(this.copyTimer);
    this.copyTimer = window.setTimeout(() => {
      this.copied = false;
    }, 1500);
  }

  private async generateSummary() {
    if (this.summaryGenerating) return;
    const t = getTranslation(this.currentLang);
    if (!this.documentText.trim()) {
      this.showToast(t.studio.summaryNeedText, true);
      return;
    }
    const readiness = getAiReadiness(this.aiConfig, this.serverStatus);
    if (readiness !== 'ready') {
      this.showToast(t.studio.aiNotConfigured, true);
      return;
    }

    const eff = resolveEffectiveAiConfig(this.aiConfig, this.serverStatus);
    const prompts = buildChapterSummaryPrompts({
      language: this.currentLang,
      chapterTitle: this.currentChapterTitle || this.currentChapterFile || 'Chapter',
      chapterText: this.documentText,
      existingGlossary: this.bookPlan.glossary,
      maxContextChars: eff.maxContextChars,
      domainProfile: this.activeDomainProfile,
    });

    this.summaryGenerating = true;
    this.suggestedTerms = [];
    let acc = '';
    const stream = streamAiChat({
      baseUrl: eff.baseUrl,
      model: eff.model,
      temperature: 0.25,
      maxTokens: Math.min(eff.maxTokens, 1600),
      reasoningEffort: 'low',
      messages: [
        { role: 'system', content: prompts.system },
        { role: 'user', content: prompts.user },
      ],
      onDelta: (chunk) => {
        acc += chunk;
      },
    });
    this.summaryStream = stream;

    try {
      const res = await stream.result;
      if (res.code === 'canceled') return;
      if (!res.ok) {
        this.showToast(this.friendlyErrorMessage(res.code, res.message, t), true);
        return;
      }
      const parsed = parseSummaryResponse(res.content || acc);
      if (parsed.summary) {
        this.summaryDraft = parsed.summary;
      }
      const existing = new Set(this.bookPlan.glossary.map((g) => g.term.trim().toLowerCase()));
      this.suggestedTerms = parsed.suggestedTerms.filter(
        (item) => !existing.has(item.term.trim().toLowerCase())
      );
    } finally {
      this.summaryGenerating = false;
      this.summaryStream = null;
    }
  }

  private saveSummary() {
    if (!this.currentChapterFile) return;
    const t = getTranslation(this.currentLang);
    const next = setChapterPlan(this.bookPlan, this.currentChapterFile, {
      summary: this.summaryDraft.trim(),
      summaryUpdatedAt: Date.now(),
    });
    this.emit('save-book-plan', { plan: next });
    this.showToast(t.studio.summarySaved);
  }

  private addSuggestedTerm(term: SuggestedTerm) {
    const t = getTranslation(this.currentLang);
    const next = cloneBookPlan(this.bookPlan);
    const norm = term.term.trim().toLowerCase();
    if (!next.glossary.some((g) => g.term.trim().toLowerCase() === norm)) {
      next.glossary.push({
        id: makePlanId('term'),
        term: term.term.trim(),
        ...(term.symbol ? { symbol: term.symbol } : {}),
        definition: term.definition.trim(),
      });
      next.updatedAt = Date.now();
      this.emit('save-book-plan', { plan: next });
      this.showToast(t.studio.termAdded);
    }
    this.suggestedTerms = this.suggestedTerms.filter(
      (item) => item.term.trim().toLowerCase() !== norm
    );
  }

  private renderReadinessNotice(readiness: AiReadinessState, t: TranslationType) {
    if (readiness === 'ready') return nothing;
    return html`
      <div class="studio-banner" role="status">
        <div class="studio-banner-head">
          ${iconAlertTriangle(14)}
          <span>${t.studio.aiNotConfigured}</span>
        </div>
        <div class="studio-banner-actions">
          <button
            type="button"
            class="studio-btn is-accent"
            @click="${() => this.emit('open-settings', { section: 'ai' })}"
          >
            ${iconSettings(12)}
            <span>${t.studio.openAiSettings}</span>
          </button>
          <button
            type="button"
            class="studio-btn"
            @click="${() => this.emit('refresh-ai-status')}"
          >
            ${iconRefreshCw(12)}
            <span>${t.ai.refreshStatus}</span>
          </button>
        </div>
      </div>
    `;
  }

  render() {
    const t = getTranslation(this.currentLang);
    const readiness = getAiReadiness(this.aiConfig, this.serverStatus);
    const eff = resolveEffectiveAiConfig(this.aiConfig, this.serverStatus);
    const cp = getChapterPlan(this.bookPlan, this.currentChapterFile);
    const prefs = this.bookPlan.contextPrefs;

    const ctxPreview = composeBookWritingContext({
      language: this.currentLang,
      meta: this.bookMeta,
      toc: this.toc,
      plan: this.bookPlan,
      currentChapterFile: this.currentChapterFile,
      currentChapterTitle: this.currentChapterTitle || this.currentChapterFile,
      currentChapterText: this.documentText,
      maxContextChars: eff.maxContextChars,
    });

    const draftWords = countDraftWords(this.draftText);
    const draftMinutes = estimateReadingMinutes(draftWords);
    const showFillEmpty = this.canEdit && this.isDocEffectivelyEmpty() && Boolean(this.draftText.trim());
    const hasChapter = Boolean(this.currentChapterFile);

    const phaseLabel =
      this.phase === 'preparing'
        ? t.studio.phasePreparing
        : this.phase === 'thinking'
          ? t.studio.phaseThinking
          : t.studio.phaseWriting;

    const blockOptions: Array<{ value: WritingBlockKind; label: string }> = [
      { value: 'explain', label: t.studio.blockExplain },
      { value: 'proof', label: t.studio.blockProof },
      { value: 'example', label: t.studio.blockExample },
      { value: 'exercise', label: t.studio.blockExercise },
      { value: 'intro', label: t.studio.blockIntro },
      { value: 'scene', label: t.studio.blockScene },
      { value: 'free', label: t.studio.blockFree },
    ];

    const lengthOptions: Array<{ value: WritingLength; label: string }> = [
      { value: 'short', label: t.studio.lengthShort },
      { value: 'medium', label: t.studio.lengthMedium },
      { value: 'detailed', label: t.studio.lengthDetailed },
    ];

    return html`
      <div class="studio-scroll">
        ${this.renderReadinessNotice(readiness, t)}

        <div
          class="studio-toast ${this.toastText ? (this.toastError ? 'is-error' : '') : 'is-empty'}"
          role="status"
          aria-live="polite"
          title="${this.toastText || ''}"
        >${this.toastText || '\u00a0'}</div>

        <div class="studio-domain-bar">
          <span class="studio-domain-label">${t.ai.domainProfilesTitle}:</span>
          <button
            type="button"
            class="studio-domain-badge"
            title="${t.ai.domainBadgeTitle}"
            @click="${() => this.emit('open-settings', { section: 'ai' })}"
          >
            ${renderDomainIcon(this.activeDomainProfile.icon, 11)}
            <span>${this.activeDomainProfile.name}</span>
          </button>
        </div>

        ${!hasChapter
          ? html`<div class="studio-banner is-info">${t.studio.noDocOpenWrite}</div>`
          : html`
              <div class="studio-chapter-bar">
                <div class="studio-chapter-info">
                  <span class="studio-chapter-title">${this.currentChapterTitle || this.currentChapterFile}</span>
                  <span class="studio-chapter-file">${this.currentChapterFile}</span>
                </div>
                <button
                  type="button"
                  class="studio-btn"
                  @click="${() => this.emit('open-book-builder', { tab: 'plan' })}"
                >
                  ${iconBookOpen(12)}
                  <span>${t.studio.openPlanStudio}</span>
                </button>
              </div>
            `}

        ${this.webLibrary
          ? html`<div class="studio-banner is-info">${t.studio.readOnlyNote}</div>`
          : nothing}

        <!-- Context layers -->
        <section class="studio-card">
          <button
            type="button"
            class="studio-card-toggle"
            aria-expanded="${this.contextOpen ? 'true' : 'false'}"
            @click="${() => {
              this.contextOpen = !this.contextOpen;
            }}"
          >
            <span class="studio-card-toggle-left">
              ${iconLayers(13)}
              <span>${t.studio.contextToggle}</span>
            </span>
            <span class="studio-card-toggle-right">
              <span class="studio-token-badge ${ctxPreview.truncated ? 'is-truncated' : ''}">
                ${t.studio.contextTokensEst.replace('{n}', ctxPreview.approxTokens.toLocaleString())}${ctxPreview.truncated
                  ? ` · ${t.studio.contextTruncated}`
                  : ''}
              </span>
              ${this.contextOpen ? iconChevronUp(13) : iconChevronDown(13)}
            </span>
          </button>
          ${this.contextOpen
            ? html`
                <div class="studio-card-body">
                  <div class="studio-layers-grid">
                    <label class="studio-check">
                      <input
                        type="checkbox"
                        .checked="${prefs.includeStyle}"
                        @change="${(e: Event) =>
                          this.updateContextPref('includeStyle', (e.target as HTMLInputElement).checked)}"
                      />
                      <span>${t.studio.contextLayerStyle}</span>
                    </label>
                    <label class="studio-check">
                      <input
                        type="checkbox"
                        .checked="${prefs.includeGlossary}"
                        @change="${(e: Event) =>
                          this.updateContextPref('includeGlossary', (e.target as HTMLInputElement).checked)}"
                      />
                      <span>${t.studio.contextLayerGlossary}</span>
                    </label>
                    <label class="studio-check">
                      <input
                        type="checkbox"
                        .checked="${prefs.includeEntities}"
                        @change="${(e: Event) =>
                          this.updateContextPref('includeEntities', (e.target as HTMLInputElement).checked)}"
                      />
                      <span>${t.studio.contextLayerEntities}</span>
                    </label>
                    <label class="studio-check">
                      <input
                        type="checkbox"
                        .checked="${prefs.includeTocMap}"
                        @change="${(e: Event) =>
                          this.updateContextPref('includeTocMap', (e.target as HTMLInputElement).checked)}"
                      />
                      <span>${t.studio.contextLayerToc}</span>
                    </label>
                    <label class="studio-check">
                      <input
                        type="checkbox"
                        .checked="${prefs.includePrevSummaries}"
                        @change="${(e: Event) =>
                          this.updateContextPref('includePrevSummaries', (e.target as HTMLInputElement).checked)}"
                      />
                      <span>${t.studio.contextLayerSummaries}</span>
                    </label>
                    <label class="studio-check">
                      <input
                        type="checkbox"
                        .checked="${prefs.includeCurrentPlan}"
                        @change="${(e: Event) =>
                          this.updateContextPref('includeCurrentPlan', (e.target as HTMLInputElement).checked)}"
                      />
                      <span>${t.studio.contextLayerPlan}</span>
                    </label>
                    <label class="studio-check">
                      <input
                        type="checkbox"
                        .checked="${prefs.includeCurrentText}"
                        @change="${(e: Event) =>
                          this.updateContextPref('includeCurrentText', (e.target as HTMLInputElement).checked)}"
                      />
                      <span>${t.studio.contextLayerCurrent}</span>
                    </label>
                  </div>
                  <div class="studio-limit-row">
                    <span>${t.studio.contextSummariesLimit}</span>
                    <input
                      type="number"
                      class="studio-num-input"
                      min="1"
                      max="20"
                      .value="${String(prefs.prevSummariesLimit)}"
                      @change="${(e: Event) => {
                        const raw = Number((e.target as HTMLInputElement).value);
                        const clamped = Math.max(1, Math.min(20, Math.round(raw || 4)));
                        this.updateContextPref('prevSummariesLimit', clamped);
                      }}"
                    />
                  </div>
                </div>
              `
            : nothing}
        </section>

        <!-- Mode switch -->
        <div class="studio-segmented" role="tablist">
          <button
            type="button"
            role="tab"
            class="studio-seg-btn ${this.writeMode === 'section' ? 'is-active' : ''}"
            aria-selected="${this.writeMode === 'section'}"
            @click="${() => {
              this.writeMode = 'section';
            }}"
          >
            ${t.studio.writeModeSection}
          </button>
          <button
            type="button"
            role="tab"
            class="studio-seg-btn ${this.writeMode === 'chapter' ? 'is-active' : ''}"
            aria-selected="${this.writeMode === 'chapter'}"
            @click="${() => {
              this.writeMode = 'chapter';
            }}"
          >
            ${t.studio.writeModeChapter}
          </button>
        </div>

        <!-- Generation form -->
        <section class="studio-card">
          <div class="studio-card-body">
            ${this.writeMode === 'section'
              ? html`
                  <div class="studio-field">
                    <label class="studio-field-label">${t.studio.sectionPickLabel}</label>
                    <app-select
                      size="sm"
                      .options="${[
                        ...cp.sections.map((sec) => ({ value: sec.key, label: sec.title })),
                        { value: '__custom__', label: t.studio.sectionCustomOption },
                      ]}"
                      .value="${this.selectedSectionKey || '__custom__'}"
                      @change="${(e: CustomEvent<SelectChangeDetail>) =>
                        this.handleSectionPick(e.detail.value)}"
                    ></app-select>
                  </div>

                  <div class="studio-field">
                    <input
                      type="text"
                      class="studio-input"
                      .value="${this.sectionTitle}"
                      placeholder="${t.studio.sectionTitlePlaceholder}"
                      @input="${(e: Event) => {
                        this.sectionTitle = (e.target as HTMLInputElement).value;
                      }}"
                    />
                  </div>

                  <div class="studio-field">
                    <textarea
                      class="studio-textarea"
                      rows="3"
                      .value="${this.sectionBullets}"
                      placeholder="${t.studio.sectionBulletsPlaceholder}"
                      @input="${(e: Event) => {
                        this.sectionBullets = (e.target as HTMLTextAreaElement).value;
                      }}"
                    ></textarea>
                  </div>

                  <div class="studio-grid-2">
                    <div class="studio-field">
                      <label class="studio-field-label">${t.studio.blockKindLabel}</label>
                      <app-select
                        size="sm"
                        .options="${blockOptions}"
                        .value="${this.blockKind}"
                        @change="${(e: CustomEvent<SelectChangeDetail>) => {
                          this.blockKind = e.detail.value as WritingBlockKind;
                        }}"
                      ></app-select>
                    </div>
                    <div class="studio-field">
                      <label class="studio-field-label">${t.studio.lengthLabel}</label>
                      <app-select
                        size="sm"
                        .options="${lengthOptions}"
                        .value="${this.length}"
                        @change="${(e: CustomEvent<SelectChangeDetail>) => {
                          this.length = e.detail.value as WritingLength;
                        }}"
                      ></app-select>
                    </div>
                  </div>
                `
              : html`
                  ${cp.goal || cp.sections.length > 0
                    ? html`
                        <div class="studio-plan-summary">
                          ${cp.goal ? html`<p class="studio-plan-goal">${cp.goal}</p>` : nothing}
                          ${cp.sections.length > 0
                            ? html`
                                <ul class="studio-plan-list">
                                  ${cp.sections.map((s) => html`<li>${s.title}</li>`)}
                                </ul>
                              `
                            : nothing}
                        </div>
                      `
                    : html`
                        <div class="studio-empty-plan">
                          <span>${t.studio.chapterPlanEmpty}</span>
                          <button
                            type="button"
                            class="studio-btn is-accent"
                            @click="${() => this.emit('open-book-builder', { tab: 'toc' })}"
                          >
                            ${iconBookOpen(12)}
                            <span>${t.studio.openPlanStudio}</span>
                          </button>
                        </div>
                      `}
                `}

            <div class="studio-field">
              <label class="studio-field-label">${t.studio.extraNotesLabel}</label>
              <textarea
                class="studio-textarea"
                rows="2"
                .value="${this.extraNotes}"
                placeholder="${t.studio.extraNotesPlaceholder}"
                @input="${(e: Event) => {
                  this.extraNotes = (e.target as HTMLTextAreaElement).value;
                }}"
              ></textarea>
            </div>

            ${this.generating
              ? html`
                  <button
                    type="button"
                    class="studio-primary-btn is-stop"
                    @click="${() => this.stopDraft()}"
                  >
                    ${iconSquare(11)}
                    <span>${t.studio.stopBtn}</span>
                  </button>
                `
              : html`
                  <button
                    type="button"
                    class="studio-primary-btn"
                    ?disabled="${readiness !== 'ready'}"
                    @click="${() => void this.generateDraft()}"
                  >
                    ${iconSparkles(14)}
                    <span>
                      ${this.writeMode === 'chapter'
                        ? t.studio.generateChapterBtn
                        : t.studio.generateSectionBtn}
                    </span>
                  </button>
                `}
          </div>
        </section>

        <!-- Draft preview -->
        ${this.generating || this.draftText.trim() || this.draftReasoning.trim()
          ? html`
              <section class="studio-card">
                <div class="studio-card-head">
                  <span class="studio-card-head-title">
                    ${iconEdit(13)}
                    <span>${t.studio.draftPreviewTitle}</span>
                  </span>
                  <div class="studio-draft-meta">
                    ${draftWords > 0
                      ? html`
                          <span>
                            ${t.studio.draftStats
                              .replace('{w}', String(draftWords))
                              .replace('{m}', String(draftMinutes))}
                          </span>
                        `
                      : nothing}
                    <div class="studio-view-toggle">
                      <button
                        type="button"
                        class="studio-view-btn ${this.draftView === 'rendered' ? 'is-active' : ''}"
                        @click="${() => {
                          this.draftView = 'rendered';
                        }}"
                      >
                        ${t.studio.draftRenderedToggle}
                      </button>
                      <button
                        type="button"
                        class="studio-view-btn ${this.draftView === 'raw' ? 'is-active' : ''}"
                        @click="${() => {
                          this.draftView = 'raw';
                        }}"
                      >
                        ${t.studio.draftRawToggle}
                      </button>
                    </div>
                  </div>
                </div>
                <div class="studio-card-body">
                  ${this.generating
                    ? html`
                        <div class="studio-live-bar">
                          ${iconCpu(13)}
                          <span>${phaseLabel}</span>
                          <span class="studio-live-timer">${this.formatDuration(this.elapsedMs)}</span>
                        </div>
                      `
                    : nothing}

                  ${this.draftReasoning.trim() && eff.showThinking
                    ? html`
                        <div class="studio-thinking-card">
                          <button
                            type="button"
                            class="studio-thinking-toggle"
                            @click="${() => {
                              this.thinkingOpen = !this.thinkingOpen;
                            }}"
                          >
                            <span>${t.ai.thinkingSectionTitle}</span>
                            ${this.thinkingOpen ? iconChevronUp(12) : iconChevronDown(12)}
                          </button>
                          ${this.thinkingOpen
                            ? html`<div class="studio-thinking-body">${this.draftReasoning}</div>`
                            : nothing}
                        </div>
                      `
                    : nothing}

                  ${this.draftView === 'rendered'
                    ? html`
                        <div class="studio-draft-rendered">
                          <app-markdown .content="${this.draftText}"></app-markdown>
                        </div>
                      `
                    : html`
                        <textarea
                          class="studio-draft-raw"
                          .value="${this.draftText}"
                          @input="${(e: Event) => {
                            this.draftText = (e.target as HTMLTextAreaElement).value;
                          }}"
                        ></textarea>
                      `}

                  ${!this.generating && this.draftText.trim()
                    ? html`
                        <div class="studio-draft-actions">
                          ${this.canEdit
                            ? html`
                                <button
                                  type="button"
                                  class="studio-btn is-accent"
                                  @click="${() =>
                                    this.emit('insert-into-doc', { markdown: this.draftText })}"
                                >
                                  ${iconEdit(12)}
                                  <span>${t.studio.actionInsertCursor}</span>
                                </button>
                                <button
                                  type="button"
                                  class="studio-btn"
                                  @click="${() =>
                                    this.emit('append-to-doc', { markdown: this.draftText })}"
                                >
                                  ${iconPlus(12)}
                                  <span>${t.studio.actionAppendEnd}</span>
                                </button>
                                ${showFillEmpty
                                  ? html`
                                      <button
                                        type="button"
                                        class="studio-btn is-accent"
                                        @click="${() =>
                                          this.emit('fill-empty-doc', { markdown: this.draftText })}"
                                      >
                                        ${iconFilePlus(12)}
                                        <span>${t.studio.actionFillEmpty}</span>
                                      </button>
                                    `
                                  : nothing}
                                <button
                                  type="button"
                                  class="studio-btn"
                                  @click="${() => {
                                    const evt =
                                      this.writeMode === 'chapter'
                                        ? 'compare-full-doc'
                                        : 'compare-in-doc';
                                    this.emit(evt, { markdown: this.draftText });
                                  }}"
                                >
                                  ${iconGitCompare(12)}
                                  <span>${t.studio.actionCompareDiff}</span>
                                </button>
                              `
                            : nothing}
                          <button
                            type="button"
                            class="studio-btn"
                            @click="${() => void this.copyDraft()}"
                          >
                            ${this.copied ? iconCheck(12) : iconCopy(12)}
                            <span>${this.copied ? t.studio.actionCopied : t.studio.actionCopy}</span>
                          </button>
                          <button
                            type="button"
                            class="studio-btn is-danger"
                            @click="${() => {
                              this.draftText = '';
                              this.draftReasoning = '';
                            }}"
                          >
                            ${iconTrash(12)}
                            <span>${t.studio.actionDiscard}</span>
                          </button>
                        </div>
                      `
                    : nothing}
                </div>
              </section>
            `
          : nothing}

        <!-- Chapter summary (book memory) -->
        ${hasChapter
          ? html`
              <section class="studio-card">
                <div class="studio-card-head">
                  <span class="studio-card-head-title">
                    ${iconBookOpen(13)}
                    <span>${t.studio.summarySectionTitle}</span>
                  </span>
                </div>
                <div class="studio-card-body">
                  <textarea
                    class="studio-textarea"
                    rows="3"
                    .value="${this.summaryDraft}"
                    placeholder="${t.studio.summaryPlaceholder}"
                    @input="${(e: Event) => {
                      this.summaryDraft = (e.target as HTMLTextAreaElement).value;
                    }}"
                  ></textarea>

                  <div class="studio-row-actions">
                    <button
                      type="button"
                      class="studio-btn is-accent"
                      ?disabled="${this.summaryGenerating || readiness !== 'ready'}"
                      @click="${() => void this.generateSummary()}"
                    >
                      ${iconSparkles(12)}
                      <span>
                        ${this.summaryGenerating
                          ? t.studio.summaryGenerating
                          : t.studio.summaryGenerateBtn}
                      </span>
                    </button>
                    <button
                      type="button"
                      class="studio-btn"
                      @click="${() => this.saveSummary()}"
                    >
                      ${iconSave(12)}
                      <span>${t.studio.summarySaveBtn}</span>
                    </button>
                    ${this.nextChapterFile
                      ? html`
                          <button
                            type="button"
                            class="studio-btn studio-next-btn"
                            @click="${() =>
                              this.emit('open-next-chapter', { file: this.nextChapterFile })}"
                          >
                            <span>${t.studio.nextChapterBtn}</span>
                            ${iconArrowRight(12)}
                          </button>
                        `
                      : nothing}
                  </div>

                  ${this.suggestedTerms.length > 0
                    ? html`
                        <div class="studio-terms-box">
                          <div class="studio-terms-title">${t.studio.suggestedTermsTitle}</div>
                          ${this.suggestedTerms.map(
                            (term) => html`
                              <div class="studio-term-item">
                                <span class="studio-term-text">
                                  <strong>${term.term}</strong>${term.symbol ? ` (${term.symbol})` : ''}:
                                  ${term.definition}
                                </span>
                                <button
                                  type="button"
                                  class="studio-chip-btn"
                                  @click="${() => this.addSuggestedTerm(term)}"
                                >
                                  ${t.studio.addTermBtn}
                                </button>
                              </div>
                            `
                          )}
                        </div>
                      `
                    : nothing}
                </div>
              </section>
            `
          : nothing}
      </div>
    `;
  }
}
