import { LitElement, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { store } from '../../../state/store';
import { getTranslation, type TranslationType } from '../../../i18n';
import type { SupportedLang } from '../../../types';
import {
  EMPTY_AI_SERVER_STATUS,
  buildRewriteDiffSystemPrompt,
  buildRewriteDiffUserPrompt,
  getAiReadiness,
  resolveEffectiveAiConfig,
  stripOuterMarkdownFence,
  writeStoredTranslateLang,
  TRANSLATE_LANGUAGES,
  type AiReadinessState,
  type AiRewriteGoal,
  type AiServerStatus,
} from '../../../domain/ai';
import { streamAiChat, type AiChatStream } from '../../../domain/api';
import {
  getEnabledRewriteGoals,
  type AiDomainProfile,
} from '../../../domain/ai-domain-profiles';
import { computeLineDiff, summarizeDiffStats } from '../../../domain/text-diff';
import '../../common/app-monaco-diff/app-monaco-diff';
import {
  iconAlertTriangle,
  iconCheck,
  iconChevronDown,
  iconChevronUp,
  iconCopy,
  iconCpu,
  iconGitCompare,
  iconRefreshCw,
  iconRotateCw,
  iconSettings,
  iconSquare,
  iconX,
} from '../../common/icons';
import '../../common/app-markdown/app-markdown';
import styles from './viewer-rewrite-diff.css';

export type RewriteDiffViewMode = 'diff' | 'split' | 'rendered';
type StreamingPhase = 'idle' | 'connecting' | 'thinking' | 'answering';

export interface RewriteDiffAcceptDetail {
  text: string;
  range: {
    startLine: number;
    startColumn: number;
    endLine: number;
    endColumn: number;
  };
}

@customElement('viewer-rewrite-diff')
export class ViewerRewriteDiff extends LitElement {
  static styles = styles;

  @property({ type: Boolean }) open = false;
  @property() lang: SupportedLang = 'en';
  @property({ type: String }) documentTitle = '';
  @property({ type: String }) documentContext = '';
  @property({ type: String }) originalText = '';
  @property({ type: Number }) startLine = 1;
  @property({ type: Number }) startColumn = 1;
  @property({ type: Number }) endLine = 1;
  @property({ type: Number }) endColumn = 1;
  @property({ type: Boolean }) isParagraphFallback = false;
  @property({ type: String }) goal: AiRewriteGoal = 'polish';
  // translate mode: when set (a language code), the goal buttons are replaced
  // by a target-language picker and the run produces a translation
  @property({ type: String }) translateTo = '';
  @property({ type: Number }) requestNonce = 0;
  @property({ attribute: false }) serverStatus: AiServerStatus = { ...EMPTY_AI_SERVER_STATUS };
  // base theme hint for the embedded Monaco diff editors (the document's live
  // theme tokens stay the source of truth, like every other editor surface)
  @property({ type: String, reflect: true }) theme: 'dark' | 'light' = 'dark';
  // word wrap of the diff panes follows the app editor's setting
  @property({ type: String }) wordWrap: 'on' | 'off' = 'on';
  @property({ type: String }) initialProposedText: string | undefined = undefined;
  @property({ type: String }) initialReasoning: string | undefined = undefined;
  @property({ type: Boolean }) mockStreaming = false;

  @state() private aiConfig = store.getAiConfig();
  @state() private activeDomainProfile: AiDomainProfile = store.getActiveAiDomainProfile(
    store.customization.language
  );
  @state() private activeGoal: AiRewriteGoal = 'polish';
  @state() private activeTranslateLang = '';
  @state() private customInstruction = '';
  @state() private viewMode: RewriteDiffViewMode = 'diff';
  @state() private proposedText = '';
  @state() private reasoning = '';
  @state() private streaming = false;
  @state() private phase: StreamingPhase = 'idle';
  @state() private elapsedMs = 0;
  @state() private thinkingOpen = false;
  @state() private errorMessage = '';
  @state() private usedModel = '';
  @state() private copied = false;

  private activeStream: AiChatStream | null = null;
  private elapsedTimer: number | null = null;
  private copyTimer: number | null = null;
  private unsubscribeStore?: () => void;
  private onWindowKeydown = (e: KeyboardEvent) => {
    if (!this.open) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      this.handleReject();
      return;
    }
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      if (this.canAccept) {
        e.preventDefault();
        e.stopPropagation();
        this.handleAccept();
      }
    }
  };

  connectedCallback() {
    super.connectedCallback();
    this.aiConfig = store.getAiConfig();
    this.activeDomainProfile = store.getActiveAiDomainProfile(this.lang);
    this.activeGoal = this.resolveInitialGoal(this.goal);
    this.activeTranslateLang = this.translateTo || '';
    this.unsubscribeStore = store.subscribe(() => {
      this.aiConfig = store.getAiConfig();
      this.activeDomainProfile = store.getActiveAiDomainProfile(this.lang);
      this.activeGoal = this.resolveInitialGoal(this.activeGoal);
    });
    window.addEventListener('keydown', this.onWindowKeydown);
    this.syncFromProps(true);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.unsubscribeStore?.();
    window.removeEventListener('keydown', this.onWindowKeydown);
    this.stopElapsedTimer();
    if (this.copyTimer) window.clearTimeout(this.copyTimer);
    this.activeStream?.cancel();
    this.activeStream = null;
  }

  protected updated(changed: Map<string, unknown>) {
    if (changed.has('lang')) {
      this.activeDomainProfile = store.getActiveAiDomainProfile(this.lang);
      this.activeGoal = this.resolveInitialGoal(this.activeGoal);
    }
    if (changed.has('goal')) {
      this.activeGoal = this.resolveInitialGoal(this.goal);
    }
    if (changed.has('translateTo')) {
      this.activeTranslateLang = this.translateTo || '';
    }
    if (
      changed.has('open') ||
      changed.has('requestNonce') ||
      changed.has('initialProposedText') ||
      changed.has('initialReasoning')
    ) {
      this.syncFromProps(false);
    }
  }

  private syncFromProps(initial: boolean) {
    if (!this.open) {
      this.activeStream?.cancel();
      this.activeStream = null;
      this.stopElapsedTimer();
      this.streaming = false;
      return;
    }

    if (typeof this.initialProposedText === 'string') {
      this.activeStream?.cancel();
      this.activeStream = null;
      this.stopElapsedTimer();
      this.proposedText = stripOuterMarkdownFence(this.initialProposedText, this.originalText);
      this.reasoning = this.initialReasoning || '';
      this.streaming = this.mockStreaming;
      this.phase = this.mockStreaming ? 'answering' : 'idle';
      this.errorMessage = '';
      return;
    }

    if (this.mockStreaming) {
      this.proposedText = '';
      this.reasoning = this.initialReasoning || '';
      this.streaming = true;
      this.phase = 'thinking';
      this.thinkingOpen = Boolean(this.initialReasoning);
      this.errorMessage = '';
      return;
    }

    if (initial || this.requestNonce > 0 || !this.streaming) {
      void this.runRewrite();
    }
  }

  private get canAccept(): boolean {
    if (this.streaming) return false;
    const clean = this.proposedText.trim();
    if (!clean) return false;
    return this.normalizedDiffChanged;
  }

  private get normalizedDiffChanged(): boolean {
    const a = this.originalText.replace(/\r\n/g, '\n');
    const b = this.proposedText.replace(/\r\n/g, '\n');
    return a !== b;
  }

  private emit(name: string, detail?: unknown) {
    this.dispatchEvent(new CustomEvent(name, { detail, bubbles: true, composed: true }));
  }

  private startElapsedTimer(startedAt: number) {
    this.stopElapsedTimer();
    this.elapsedMs = 0;
    this.elapsedTimer = window.setInterval(() => {
      this.elapsedMs = Date.now() - startedAt;
    }, 100);
  }

  private stopElapsedTimer() {
    if (this.elapsedTimer !== null) {
      window.clearInterval(this.elapsedTimer);
      this.elapsedTimer = null;
    }
  }

  private formatDuration(ms: number): string {
    const sec = Math.max(0.1, ms / 1000);
    return `${sec.toFixed(1)} ${this.lang === 'en' ? 's' : 'с'}`;
  }

  private resolveInitialGoal(candidate?: AiRewriteGoal): AiRewriteGoal {
    const enabled = getEnabledRewriteGoals(this.activeDomainProfile);
    if (candidate === 'custom') return 'custom';
    if (candidate && enabled.some((g) => g.id === candidate)) {
      return candidate;
    }
    return enabled[0]?.id ?? 'custom';
  }

  private selectGoal(goal: AiRewriteGoal) {
    if (this.streaming) return;
    this.activeGoal = goal;
    void this.runRewrite();
  }

  private selectTranslateLang(code: string) {
    if (this.streaming) return;
    this.activeTranslateLang = code;
    writeStoredTranslateLang(code);
    void this.runRewrite();
  }

  private stopStreaming() {
    this.activeStream?.cancel();
  }

  private handleReject() {
    this.activeStream?.cancel();
    this.emit('reject');
  }

  private handleAccept() {
    if (!this.canAccept) return;
    const lineSep = this.originalText.includes('\r\n') ? '\r\n' : '\n';
    const text = this.proposedText.replace(/\r?\n/g, lineSep);
    this.emit('accept', {
      text,
      range: {
        startLine: this.startLine,
        startColumn: this.startColumn,
        endLine: this.endLine,
        endColumn: this.endColumn,
      },
    } satisfies RewriteDiffAcceptDetail);
  }

  private copyProposed() {
    if (!this.proposedText.trim() || !navigator.clipboard) return;
    void navigator.clipboard.writeText(this.proposedText).then(() => {
      this.copied = true;
      if (this.copyTimer) window.clearTimeout(this.copyTimer);
      this.copyTimer = window.setTimeout(() => {
        this.copied = false;
      }, 1500);
    });
  }

  public async runRewrite() {
    if (!this.originalText.trim()) return;
    const t = getTranslation(this.lang);
    const readiness = getAiReadiness(this.aiConfig, this.serverStatus);
    if (readiness !== 'ready') {
      this.errorMessage = '';
      this.streaming = false;
      this.phase = 'idle';
      return;
    }

    this.activeStream?.cancel();
    const eff = resolveEffectiveAiConfig(this.aiConfig, this.serverStatus);
    const custom = this.customInstruction.trim();
    const enabledGoals = getEnabledRewriteGoals(this.activeDomainProfile);
    const firstGoalId = enabledGoals[0]?.id;
    const effectiveGoal: AiRewriteGoal =
      custom && (!firstGoalId || this.activeGoal === firstGoalId || this.activeGoal === 'polish')
        ? 'custom'
        : this.resolveInitialGoal(this.activeGoal);

    const systemPrompt = buildRewriteDiffSystemPrompt({
      language: this.lang,
      documentTitle: this.documentTitle,
      documentContext: this.documentContext,
      goal: effectiveGoal,
      customInstruction: custom,
      maxContextChars: eff.maxContextChars,
      extraInstructions: eff.systemPromptExtra,
      translateTo: this.activeTranslateLang,
      domainProfile: this.activeDomainProfile,
    });

    const userPrompt = buildRewriteDiffUserPrompt({
      language: this.lang,
      selectedText: this.originalText,
      goal: effectiveGoal,
      customInstruction: custom,
      translateTo: this.activeTranslateLang,
    });

    const startedAt = Date.now();
    this.streaming = true;
    this.phase = 'connecting';
    this.errorMessage = '';
    this.proposedText = '';
    this.reasoning = '';
    this.usedModel = eff.model;
    this.startElapsedTimer(startedAt);

    let accContent = '';
    let accReasoning = '';
    let rafPending = false;

    const flush = () => {
      rafPending = false;
      this.proposedText = stripOuterMarkdownFence(accContent, this.originalText);
      this.reasoning = accReasoning;
    };

    const scheduleFlush = () => {
      if (!rafPending) {
        rafPending = true;
        window.requestAnimationFrame(flush);
      }
    };

    const stream = streamAiChat({
      baseUrl: eff.baseUrl,
      model: eff.model,
      temperature: Math.min(eff.temperature, 0.55),
      maxTokens: eff.maxTokens,
      reasoningEffort: eff.reasoningEffort,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
      onReasoning: (chunk) => {
        accReasoning += chunk;
        if (!accContent) {
          this.phase = 'thinking';
          if (eff.showThinking) this.thinkingOpen = true;
        }
        scheduleFlush();
      },
      onDelta: (delta) => {
        accContent += delta;
        this.phase = 'answering';
        scheduleFlush();
      },
    });
    this.activeStream = stream;

    try {
      const res = await stream.result;
      if (this.activeStream !== stream) return;

      if (res.code === 'canceled') {
        this.proposedText = stripOuterMarkdownFence(accContent, this.originalText);
        this.reasoning = accReasoning.trim();
        return;
      }

      if (!res.ok || !res.content) {
        if (res.code === 'missing_key' || res.code === 'missing_model' || res.code === 'missing_url' || res.code === 'invalid_url' || res.code === 'proxy_unavailable') {
          this.emit('refresh-ai-status');
        }
        this.errorMessage =
          res.code === 'rate_limited'
            ? t.ai.errorRateLimit
            : res.code === 'timeout'
              ? t.ai.errorTimeout
              : res.code === 'auth_error'
                ? t.ai.testAuthError
                : t.ai.errorGeneric.replace('{msg}', res.message || 'HTTP error');
        return;
      }

      this.proposedText = stripOuterMarkdownFence(res.content || accContent, this.originalText);
      this.reasoning = (res.reasoning || accReasoning).trim();
      this.usedModel = res.model || eff.model;
      this.thinkingOpen = false;
    } finally {
      if (this.activeStream === stream) {
        this.stopElapsedTimer();
        this.streaming = false;
        this.phase = 'idle';
        this.activeStream = null;
      }
    }
  }

  private renderReadinessBanner(readiness: AiReadinessState, t: TranslationType) {
    if (readiness === 'ready') return nothing;
    const eff = resolveEffectiveAiConfig(this.aiConfig, this.serverStatus);
    let title = t.ai.friendlyUnconfiguredTitle;
    let body = t.ai.friendlyUnconfiguredBody;
    let steps = t.ai.friendlyUnconfiguredSteps;

    if (readiness === 'missing-key') {
      title = t.ai.friendlyMissingKeyTitle;
      body = t.ai.friendlyMissingKeyBody.replace('{url}', eff.baseUrl);
      steps = t.ai.friendlyMissingKeySteps;
    } else if (readiness === 'invalid-url') {
      title = t.ai.friendlyInvalidUrlTitle;
      body = t.ai.friendlyInvalidUrlBody;
      steps = '';
    } else if (readiness === 'proxy-unavailable') {
      title = t.ai.friendlyProxyTitle;
      body = t.ai.friendlyProxyBody;
      steps = '';
    }

    return html`
      <div class="rd-setup-card" role="status">
        <div class="rd-setup-head">
          ${iconAlertTriangle(15)}
          <span>${title}</span>
        </div>
        <p class="rd-setup-body">${body}</p>
        ${steps ? html`<p class="rd-setup-steps">${steps}</p>` : nothing}
        <div class="rd-setup-actions">
          <button
            type="button"
            class="rd-setup-btn"
            @click="${() => this.emit('open-settings', { section: 'ai' })}"
          >
            ${iconSettings(13)}
            <span>${t.ai.openSettings}</span>
          </button>
          <button
            type="button"
            class="rd-btn is-ghost"
            @click="${() => this.emit('refresh-ai-status')}"
          >
            ${iconRefreshCw(13)}
            <span>${t.ai.refreshStatus}</span>
          </button>
        </div>
      </div>
    `;
  }

  render() {
    if (!this.open) return nothing;
    const t = getTranslation(this.lang);
    const eff = resolveEffectiveAiConfig(this.aiConfig, this.serverStatus);
    const readiness = getAiReadiness(this.aiConfig, this.serverStatus);

    const hasProposed = Boolean(this.proposedText.trim());
    const diffTarget = hasProposed ? this.proposedText : this.originalText;
    const diffLines = computeLineDiff(
      this.originalText,
      diffTarget,
      this.startLine
    );
    const stats = summarizeDiffStats(diffLines);

    const lineBadge =
      this.endLine > this.startLine
        ? t.ai.rewriteLinesRange
            .replace('{from}', String(this.startLine))
            .replace('{to}', String(this.endLine))
        : t.ai.rewriteLinesSingle.replace('{line}', String(this.startLine));

    const targetLabel = this.isParagraphFallback
      ? t.ai.rewriteTargetParagraph
      : t.ai.rewriteTargetSelection;

    const goals = getEnabledRewriteGoals(this.activeDomainProfile);

    const phaseLabel =
      this.phase === 'connecting'
        ? t.ai.phaseConnecting
        : this.phase === 'thinking'
          ? t.ai.phaseThinking
          : t.ai.phaseAnswering;

    return html`
      <header class="rd-header">
        <div class="rd-title-block">
          <div class="rd-title-row">
            ${iconGitCompare(15)}
            <span>${t.ai.rewriteDiffTitle}</span>
          </div>
          <div class="rd-meta">
            <span>${targetLabel}</span>
            <span aria-hidden="true">·</span>
            <span>${lineBadge}</span>
            ${hasProposed && stats.changed
              ? html`
                  <span aria-hidden="true">·</span>
                  <span class="rd-stat-add">+${stats.added}</span>
                  <span class="rd-stat-del">-${stats.removed}</span>
                `
              : nothing}
            ${this.usedModel || (readiness === 'ready' && eff.model)
              ? html`
                  <span aria-hidden="true">·</span>
                  <span>${this.usedModel || eff.model}</span>
                `
              : nothing}
          </div>
        </div>

        <div class="rd-header-right">
          <div class="rd-segmented" role="tablist" aria-label="${t.ai.rewriteDiffTitle}">
            <button
              type="button"
              role="tab"
              class="rd-seg-btn ${this.viewMode === 'diff' ? 'is-active' : ''}"
              aria-selected="${this.viewMode === 'diff'}"
              @click="${() => (this.viewMode = 'diff')}"
            >
              ${t.ai.rewriteViewDiff}
            </button>
            <button
              type="button"
              role="tab"
              class="rd-seg-btn ${this.viewMode === 'split' ? 'is-active' : ''}"
              aria-selected="${this.viewMode === 'split'}"
              @click="${() => (this.viewMode = 'split')}"
            >
              ${t.ai.rewriteViewSplit}
            </button>
            <button
              type="button"
              role="tab"
              class="rd-seg-btn ${this.viewMode === 'rendered' ? 'is-active' : ''}"
              aria-selected="${this.viewMode === 'rendered'}"
              @click="${() => (this.viewMode = 'rendered')}"
            >
              ${t.ai.rewriteViewRendered}
            </button>
          </div>
          <button
            type="button"
            class="rd-icon-btn"
            title="${t.ai.rewriteRejectBtn}"
            aria-label="${t.ai.rewriteRejectBtn}"
            @click="${() => this.handleReject()}"
          >
            ${iconX(15)}
          </button>
        </div>
      </header>

      <div class="rd-controls">
        <div class="rd-goals">
          ${this.activeTranslateLang
            ? html`
                <label class="rd-lang-label" for="rd-lang-select">${t.ai.translateToLabel}</label>
                <select
                  id="rd-lang-select"
                  class="rd-lang-select"
                  .value="${this.activeTranslateLang}"
                  ?disabled="${this.streaming}"
                  @change="${(e: Event) =>
                    this.selectTranslateLang((e.target as HTMLSelectElement).value)}"
                >
                  ${TRANSLATE_LANGUAGES.map(
                    (lang) => html`
                      <option value="${lang.code}" ?selected="${lang.code === this.activeTranslateLang}">
                        ${lang.label}
                      </option>
                    `
                  )}
                </select>
              `
            : goals.length === 0
              ? html`
                  <span class="rd-goals-empty">${t.ai.domainNoGoalsHint}</span>
                  <button
                    type="button"
                    class="rd-goal-btn"
                    @click="${() => this.emit('open-settings', { section: 'ai' })}"
                  >
                    ${iconSettings(12)}
                    <span>${t.ai.domainOpenProfileSettings}</span>
                  </button>
                `
              : goals.map(
                  (g) => html`
                    <button
                      type="button"
                      class="rd-goal-btn ${this.activeGoal === g.id ? 'is-active' : ''}"
                      ?disabled="${this.streaming}"
                      title="${g.instruction}"
                      @click="${() => this.selectGoal(g.id)}"
                    >
                      ${g.label}
                    </button>
                  `
                )}
        </div>
        <div class="rd-custom-row">
          <input
            type="text"
            class="rd-custom-input"
            .value="${this.customInstruction}"
            placeholder="${t.ai.rewriteCustomPlaceholder}"
            ?disabled="${this.streaming}"
            @input="${(e: Event) => {
              this.customInstruction = (e.target as HTMLInputElement).value;
            }}"
            @keydown="${(e: KeyboardEvent) => {
              if (e.key === 'Enter' && !this.streaming) {
                e.preventDefault();
                void this.runRewrite();
              }
            }}"
          />
          ${this.streaming
            ? html`
                <button
                  type="button"
                  class="rd-run-btn is-stop"
                  @click="${() => this.stopStreaming()}"
                >
                  ${iconSquare(11)}
                  <span>${t.ai.stopBtn}</span>
                </button>
              `
            : html`
                <button
                  type="button"
                  class="rd-run-btn"
                  @click="${() => void this.runRewrite()}"
                >
                  ${iconRotateCw(12)}
                  <span>${t.ai.rewriteRunBtn}</span>
                </button>
              `}
        </div>
      </div>

      <div class="rd-body">
        ${this.renderReadinessBanner(readiness, t)}

        ${this.streaming
          ? html`
              <div class="rd-live-bar" role="status">
                ${iconCpu(14)}
                <span>${phaseLabel}</span>
                ${!hasProposed ? html`<span aria-hidden="true">·</span><span>${t.ai.rewriteWaitingHint}</span>` : nothing}
                <span class="rd-live-timer">${this.formatDuration(this.elapsedMs)}</span>
              </div>
            `
          : nothing}

        ${this.errorMessage
          ? html`<div class="rd-error-card" role="alert">${this.errorMessage}</div>`
          : nothing}

        ${this.reasoning && eff.showThinking
          ? html`
              <div class="rd-thinking-card">
                <button
                  type="button"
                  class="rd-thinking-toggle"
                  @click="${() => (this.thinkingOpen = !this.thinkingOpen)}"
                >
                  <span class="rd-thinking-left">
                    ${iconCpu(13)}
                    <span>${this.streaming && this.phase === 'thinking' ? t.ai.thinkingLiveTitle : t.ai.thinkingSectionTitle}</span>
                  </span>
                  ${this.thinkingOpen ? iconChevronUp(13) : iconChevronDown(13)}
                </button>
                ${this.thinkingOpen
                  ? html`<div class="rd-thinking-body">${this.reasoning}</div>`
                  : nothing}
              </div>
            `
          : nothing}

        ${hasProposed && !this.streaming && !this.normalizedDiffChanged
          ? html`<div class="rd-note-banner">${t.ai.rewriteNoChanges}</div>`
          : nothing}

        ${this.viewMode === 'diff' || this.viewMode === 'split'
          ? html`
              <div
                class="rd-diff-host"
                role="region"
                aria-label="${this.viewMode === 'diff' ? t.ai.rewriteViewDiff : t.ai.rewriteViewSplit}"
              >
                <app-monaco-diff
                  .original="${this.originalText}"
                  .modified="${diffTarget}"
                  .sideBySide="${this.viewMode === 'split'}"
                  .wordWrap="${this.wordWrap}"
                  .theme="${this.theme}"
                ></app-monaco-diff>
              </div>
            `
          : html`
                <div class="rd-rendered-grid">
                  <div class="rd-rendered-card">
                    <div class="rd-rendered-head">${t.ai.rewriteBeforeLabel}</div>
                    <div class="rd-rendered-body">
                      <app-markdown .content="${this.originalText}"></app-markdown>
                    </div>
                  </div>
                  <div class="rd-rendered-card is-proposed">
                    <div class="rd-rendered-head">${t.ai.rewriteAfterLabel}</div>
                    <div class="rd-rendered-body">
                      <app-markdown
                        .content="${hasProposed ? this.proposedText : this.originalText}"
                      ></app-markdown>
                    </div>
                  </div>
                </div>
              `}
      </div>

      <footer class="rd-footer">
        <div class="rd-footer-left">
          <button
            type="button"
            class="rd-btn is-ghost"
            ?disabled="${!hasProposed}"
            @click="${() => this.copyProposed()}"
          >
            ${this.copied ? iconCheck(13) : iconCopy(13)}
            <span>${this.copied ? t.ai.copiedAnswer : t.ai.copyAnswer}</span>
          </button>
        </div>
        <div class="rd-footer-right">
          <button
            type="button"
            class="rd-btn"
            @click="${() => this.handleReject()}"
          >
            ${iconX(13)}
            <span>${t.ai.rewriteRejectBtn}</span>
          </button>
          <button
            type="button"
            class="rd-btn is-accept"
            ?disabled="${!this.canAccept}"
            @click="${() => this.handleAccept()}"
          >
            ${iconCheck(13)}
            <span>${t.ai.rewriteAcceptBtn}</span>
          </button>
        </div>
      </footer>
    `;
  }
}
