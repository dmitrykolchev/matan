import { LitElement, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { createRef, ref } from 'lit/directives/ref.js';
import { store } from '../../../state/store';
import { getTranslation, TranslationType } from '../../../i18n';
import type { SupportedLang } from '../../../types';
import {
  EMPTY_AI_SERVER_STATUS,
  buildAiQuickActionPrompt,
  buildAiSystemPrompt,
  getAiReadiness,
  resolveEffectiveAiConfig,
  type AiChatMessage,
  type AiContextScope,
  type AiQuickActionId,
  type AiReadinessState,
  type AiServerStatus,
} from '../../../domain/ai';
import { streamAiChat, type AiChatStream } from '../../../domain/api';
import {
  iconAlertTriangle,
  iconBookOpen,
  iconCheck,
  iconCopy,
  iconDockBottom,
  iconHelpCircle,
  iconNotebookPen,
  iconPanelRight,
  iconRefreshCw,
  iconSend,
  iconSettings,
  iconSparkles,
  iconSquare,
  iconTrash,
  iconX,
} from '../../common/icons';
import '../../common/app-markdown/app-markdown';
import styles from './viewer-ai-drawer.css';

export interface AiSaveToNotesDetail {
  markdown: string;
  targetLine: number | null;
  snippet: string;
}

@customElement('viewer-ai-drawer')
export class ViewerAiDrawer extends LitElement {
  static styles = styles;

  @property({ type: Boolean }) open = false;
  @property({ type: String, reflect: true }) dock: 'side' | 'bottom' = 'side';
  @property({ type: Boolean }) mobile = false;
  @property({ attribute: false }) docKey: string | null = null;
  @property({ type: String }) documentTitle = '';
  @property({ type: String }) documentText = '';
  @property({ type: String }) selectedExcerpt = '';
  @property({ type: Number }) selectedLine: number | null = null;
  @property({ attribute: false }) serverStatus: AiServerStatus = { ...EMPTY_AI_SERVER_STATUS };
  @property({ type: String }) pendingAction: AiQuickActionId | '' = '';

  // Story / preview override props
  @property({ attribute: false }) initialMessages: AiChatMessage[] | null = null;

  @state() private currentLang: SupportedLang = store.customization.language;
  @state() private aiConfig = store.getAiConfig();
  @state() private scope: AiContextScope = 'document';
  @state() private messages: AiChatMessage[] = [];
  @state() private draftQuestion = '';
  @state() private loading = false;
  @state() private streamingId: string | null = null;
  @state() private copiedId: string | null = null;
  @state() private savedId: string | null = null;

  private threadByDoc = new Map<string, AiChatMessage[]>();
  private messagesEndRef = createRef<HTMLDivElement>();
  private inputRef = createRef<HTMLTextAreaElement>();
  private unsubscribeStore?: () => void;
  private copyTimer: number | null = null;
  private saveTimer: number | null = null;
  private activeStream: AiChatStream | null = null;

  connectedCallback() {
    super.connectedCallback();
    this.currentLang = store.customization.language;
    this.aiConfig = store.getAiConfig();
    this.unsubscribeStore = store.subscribe(() => {
      this.currentLang = store.customization.language;
      this.aiConfig = store.getAiConfig();
    });
    if (this.initialMessages && this.initialMessages.length) {
      this.messages = [...this.initialMessages];
    } else {
      this.loadThreadForDoc(this.docKey);
    }
    if (this.selectedExcerpt.trim()) {
      this.scope = 'selection';
    }
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    if (this.unsubscribeStore) this.unsubscribeStore();
    if (this.copyTimer) window.clearTimeout(this.copyTimer);
    if (this.saveTimer) window.clearTimeout(this.saveTimer);
    this.activeStream?.cancel();
  }

  protected updated(changed: Map<string, unknown>) {
    if (changed.has('docKey') && !this.initialMessages) {
      this.loadThreadForDoc(this.docKey);
    }
    if (changed.has('initialMessages') && this.initialMessages) {
      this.messages = [...this.initialMessages];
    }
    if (changed.has('selectedExcerpt')) {
      this.scope = this.selectedExcerpt.trim() ? 'selection' : 'document';
    }
    if (changed.has('pendingAction') && this.pendingAction) {
      const action = this.pendingAction;
      this.pendingAction = '';
      void this.runQuickAction(action);
    }
    if (changed.has('messages') || changed.has('loading')) {
      // during a stream the thread follows the growing answer without smooth
      // animation, which would lag behind the tokens
      this.scrollThreadToBottom(!this.loading);
    }
  }

  public focusInput() {
    window.setTimeout(() => {
      this.inputRef.value?.focus();
    }, 30);
  }

  public async triggerQuickAction(action: AiQuickActionId, forcedScope?: AiContextScope) {
    if (forcedScope) {
      this.scope = forcedScope;
    }
    await this.runQuickAction(action);
  }

  private threadKey(key: string | null): string {
    return key || '__general__';
  }

  private loadThreadForDoc(key: string | null) {
    const saved = this.threadByDoc.get(this.threadKey(key));
    this.messages = saved ? [...saved] : [];
  }

  private commitMessages(next: AiChatMessage[]) {
    this.messages = next;
    this.threadByDoc.set(this.threadKey(this.docKey), next);
  }

  private scrollThreadToBottom(smooth = true) {
    window.requestAnimationFrame(() => {
      const el = this.messagesEndRef.value;
      if (el && typeof el.scrollIntoView === 'function') {
        el.scrollIntoView({ block: 'end', behavior: smooth ? 'smooth' : 'auto' });
      }
    });
  }

  private emit(name: string, detail?: unknown) {
    this.dispatchEvent(new CustomEvent(name, { detail, bubbles: true, composed: true }));
  }

  private friendlyGuidanceNotice(readiness: AiReadinessState, t: TranslationType): string {
    const eff = resolveEffectiveAiConfig(this.aiConfig, this.serverStatus);
    switch (readiness) {
      case 'missing-key':
        return t.ai.friendlyMissingKeyBody.replace('{url}', eff.baseUrl || 'API') + ' ' + t.ai.friendlyMissingKeySteps;
      case 'invalid-url':
        return `${t.ai.friendlyInvalidUrlTitle}: ${t.ai.friendlyInvalidUrlBody}`;
      case 'proxy-unavailable':
        return `${t.ai.friendlyProxyTitle}: ${t.ai.friendlyProxyBody}`;
      case 'unconfigured':
      default:
        return t.ai.friendlyBlockedNotice;
    }
  }

  private appendNotice(text: string) {
    const noticeMsg: AiChatMessage = {
      id: `ai-notice-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      role: 'assistant',
      content: text,
      isNotice: true,
      createdAt: Date.now(),
    };
    this.commitMessages([...this.messages, noticeMsg]);
  }

  private async runQuickAction(action: AiQuickActionId) {
    const activeScope: AiContextScope =
      this.scope === 'selection' && this.selectedExcerpt.trim() ? 'selection' : 'document';
    const prompt = buildAiQuickActionPrompt(action, {
      language: this.currentLang,
      scope: activeScope,
    });
    await this.submitPrompt(prompt, action);
  }

  private async submitQuestion() {
    const q = this.draftQuestion.trim();
    if (!q || this.loading) return;
    this.draftQuestion = '';
    await this.submitPrompt(q);
  }

  private async submitPrompt(promptText: string, action?: AiQuickActionId) {
    if (this.loading) return;
    const t = getTranslation(this.currentLang);
    const readiness = getAiReadiness(this.aiConfig, this.serverStatus);
    const activeScope: AiContextScope =
      this.scope === 'selection' && this.selectedExcerpt.trim() ? 'selection' : 'document';

    const userMsg: AiChatMessage = {
      id: `ai-user-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      role: 'user',
      content: promptText,
      action,
      scope: activeScope,
      createdAt: Date.now(),
    };
    this.commitMessages([...this.messages, userMsg]);

    if (readiness !== 'ready') {
      this.appendNotice(this.friendlyGuidanceNotice(readiness, t));
      return;
    }

    const eff = resolveEffectiveAiConfig(this.aiConfig, this.serverStatus);
    const contextText =
      activeScope === 'selection' && this.selectedExcerpt.trim()
        ? this.selectedExcerpt.trim()
        : this.documentText;

    const systemPrompt = buildAiSystemPrompt({
      language: this.currentLang,
      documentTitle: this.documentTitle,
      scope: activeScope,
      contextText,
      maxContextChars: eff.maxContextChars,
    });

    const history = this.messages
      .filter((m) => !m.isNotice)
      .slice(-10)
      .map((m) => ({ role: m.role, content: m.content }));

    this.loading = true;
    const replyId = `ai-reply-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    let acc = '';
    let flushPending = false;
    // tokens arrive in bursts; the message list re-renders once per frame
    const flushDelta = () => {
      flushPending = false;
      if (!acc) return;
      this.streamingId = replyId;
      const existing = this.messages.find((m) => m.id === replyId);
      const next = existing
        ? this.messages.map((m) => (m.id === replyId ? { ...m, content: acc } : m))
        : [
            ...this.messages,
            {
              id: replyId,
              role: 'assistant' as const,
              content: acc,
              action,
              scope: activeScope,
              createdAt: Date.now(),
            },
          ];
      this.commitMessages(next);
    };
    const stream = streamAiChat({
      baseUrl: eff.baseUrl,
      model: eff.model,
      temperature: eff.temperature,
      maxTokens: eff.maxTokens,
      messages: [{ role: 'system', content: systemPrompt }, ...history],
      onDelta: (text) => {
        acc += text;
        if (!flushPending) {
          flushPending = true;
          window.requestAnimationFrame(flushDelta);
        }
      },
    });
    this.activeStream = stream;
    try {
      const res = await stream.result;

      if (res.code === 'canceled') {
        // the stop button: keep whatever text has already arrived
        flushDelta();
        return;
      }

      if (!res.ok || !res.content) {
        if (res.code === 'missing_key') {
          this.emit('refresh-ai-status');
          this.appendNotice(this.friendlyGuidanceNotice('missing-key', t));
          return;
        }
        if (res.code === 'missing_model' || res.code === 'missing_url') {
          this.appendNotice(this.friendlyGuidanceNotice('unconfigured', t));
          return;
        }
        if (res.code === 'invalid_url') {
          this.appendNotice(this.friendlyGuidanceNotice('invalid-url', t));
          return;
        }
        if (res.code === 'proxy_unavailable') {
          this.appendNotice(this.friendlyGuidanceNotice('proxy-unavailable', t));
          return;
        }
        const errMsg =
          res.code === 'rate_limited'
            ? t.ai.errorRateLimit
            : res.code === 'timeout'
              ? t.ai.errorTimeout
              : res.code === 'auth_error'
                ? t.ai.testAuthError
                : t.ai.errorGeneric.replace('{msg}', res.message || 'HTTP error');
        if (acc) {
          // a broken stream keeps the partial answer and explains the failure
          flushDelta();
          this.appendNotice(errMsg);
        } else {
          this.appendNotice(errMsg);
        }
        return;
      }

      flushDelta();
      const finalContent = res.content || acc;
      const existing = this.messages.find((m) => m.id === replyId);
      const replyMsg: AiChatMessage = {
        id: replyId,
        role: 'assistant',
        content: finalContent,
        action,
        scope: activeScope,
        model: res.model || eff.model,
        createdAt: existing?.createdAt ?? Date.now(),
      };
      this.commitMessages(
        existing
          ? this.messages.map((m) => (m.id === replyId ? replyMsg : m))
          : [...this.messages, replyMsg]
      );
    } finally {
      this.loading = false;
      this.streamingId = null;
      this.activeStream = null;
    }
  }

  private stopStreaming() {
    this.activeStream?.cancel();
  }

  private copyMessage(msg: AiChatMessage) {
    if (!navigator.clipboard) return;
    void navigator.clipboard.writeText(msg.content).then(() => {
      this.copiedId = msg.id;
      if (this.copyTimer) window.clearTimeout(this.copyTimer);
      this.copyTimer = window.setTimeout(() => {
        this.copiedId = null;
      }, 1500);
    });
  }

  private saveMessageToNotes(msg: AiChatMessage) {
    this.emit('save-to-notes', {
      markdown: msg.content,
      targetLine: this.selectedLine,
      snippet: this.selectedExcerpt.trim() || this.documentTitle,
    } satisfies AiSaveToNotesDetail);
    this.savedId = msg.id;
    if (this.saveTimer) window.clearTimeout(this.saveTimer);
    this.saveTimer = window.setTimeout(() => {
      this.savedId = null;
    }, 1800);
  }

  private clearConversation() {
    this.activeStream?.cancel();
    this.commitMessages([]);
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
      <div class="ai-setup-card" role="status">
        <div class="ai-setup-head">
          <span class="ai-setup-icon">${iconAlertTriangle(16)}</span>
          <span class="ai-setup-title">${title}</span>
        </div>
        <p class="ai-setup-body">${body}</p>
        ${steps ? html`<p class="ai-setup-steps">${steps}</p>` : nothing}
        <div class="ai-setup-actions">
          <button
            type="button"
            class="ai-setup-btn"
            @click="${() => this.emit('open-settings', { section: 'ai' })}"
          >
            ${iconSettings(14)}
            <span>${t.ai.openSettings}</span>
          </button>
          <button
            type="button"
            class="ai-setup-refresh"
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
    const t = getTranslation(this.currentLang);
    const eff = resolveEffectiveAiConfig(this.aiConfig, this.serverStatus);
    const readiness = getAiReadiness(this.aiConfig, this.serverStatus);
    const hasSelection = Boolean(this.selectedExcerpt.trim());
    const hasDoc = Boolean(this.documentText.trim());
    const statusLabel =
      readiness === 'ready'
        ? eff.model
        : readiness === 'missing-key'
          ? t.ai.statusMissingKey
          : readiness === 'invalid-url'
            ? t.ai.statusInvalidUrl
            : readiness === 'proxy-unavailable'
              ? t.ai.statusProxyUnavailable
              : t.ai.statusUnconfigured;

    const quickActions: Array<{ id: AiQuickActionId; label: string; desc: string }> = [
      { id: 'summarize', label: t.ai.actionSummarize, desc: t.ai.actionSummarizeDesc },
      { id: 'concepts', label: t.ai.actionConcepts, desc: t.ai.actionConceptsDesc },
      { id: 'explain', label: t.ai.actionExplain, desc: t.ai.actionExplainDesc },
      { id: 'questions', label: t.ai.actionQuestions, desc: t.ai.actionQuestionsDesc },
    ];

    return html`
      <header class="ai-header">
        <div class="ai-heading">
          <div class="ai-title-row">
            ${iconSparkles(16)}
            <span>${t.ai.title}</span>
            <span class="ai-pill ${readiness === 'ready' ? 'is-ready' : 'is-warn'}" title="${eff.baseUrl || statusLabel}">
              ${statusLabel}
            </span>
          </div>
          <p class="ai-subtitle">${t.ai.subtitle}</p>
        </div>
        <div class="ai-header-actions">
          ${!this.mobile
            ? html`
                <button
                  type="button"
                  class="ai-icon-btn"
                  title="${this.dock === 'side' ? t.ai.dockBottom : t.ai.dockSide}"
                  aria-label="${this.dock === 'side' ? t.ai.dockBottom : t.ai.dockSide}"
                  @click="${() => this.emit('toggle-dock')}"
                >
                  ${this.dock === 'side' ? iconDockBottom(15) : iconPanelRight(15)}
                </button>
              `
            : nothing}
          <button
            type="button"
            class="ai-icon-btn"
            title="${t.ai.openSettings}"
            aria-label="${t.ai.openSettings}"
            @click="${() => this.emit('open-settings', { section: 'ai' })}"
          >
            ${iconSettings(15)}
          </button>
          <button
            type="button"
            class="ai-icon-btn"
            title="${t.common.close}"
            aria-label="${t.common.close}"
            @click="${() => this.emit('close')}"
          >
            ${iconX(15)}
          </button>
        </div>
      </header>

      <div class="ai-context-bar">
        ${hasDoc || hasSelection
          ? html`
              <div class="ai-scope-row">
                <button
                  type="button"
                  class="ai-scope-btn ${!hasSelection || this.scope === 'document' ? 'is-active' : ''}"
                  ?disabled="${!hasDoc}"
                  @click="${() => {
                    this.scope = 'document';
                  }}"
                >
                  ${iconBookOpen(13)}
                  <span>${t.ai.contextDocument}</span>
                </button>
                ${hasSelection
                  ? html`
                      <button
                        type="button"
                        class="ai-scope-btn ${this.scope === 'selection' ? 'is-active' : ''}"
                        @click="${() => {
                          this.scope = 'selection';
                        }}"
                      >
                        ${iconSparkles(13)}
                        <span>${t.ai.contextSelection}</span>
                      </button>
                      <button
                        type="button"
                        class="ai-clear-sel"
                        title="${t.ai.clearSelection}"
                        @click="${() => {
                          this.scope = 'document';
                          this.emit('clear-selection');
                        }}"
                      >
                        ${iconX(12)}
                      </button>
                    `
                  : nothing}
              </div>
              ${this.scope === 'selection' && hasSelection
                ? html`<div class="ai-excerpt-preview">«${this.selectedExcerpt.trim().slice(0, 140)}${this.selectedExcerpt.trim().length > 140 ? '…' : ''}»</div>`
                : this.documentTitle
                  ? html`<div class="ai-doc-name">${this.documentTitle}</div>`
                  : nothing}
            `
          : html`<div class="ai-no-doc">${t.ai.noDocument}</div>`}
      </div>

      <div class="ai-actions-strip">
        ${quickActions.map(
          (act) => html`
            <button
              type="button"
              class="ai-quick-btn"
              title="${act.desc}"
              ?disabled="${this.loading}"
              @click="${() => void this.runQuickAction(act.id)}"
            >
              <span class="ai-quick-title">${act.label}</span>
              <span class="ai-quick-desc">${act.desc}</span>
            </button>
          `
        )}
      </div>

      <div class="ai-thread">
        ${this.renderReadinessBanner(readiness, t)}

        ${this.messages.length === 0
          ? html`
              <div class="ai-empty-state">
                <div class="ai-empty-icon">${iconHelpCircle(20)}</div>
                <div class="ai-empty-title">${t.ai.emptyThreadTitle}</div>
                <p class="ai-empty-desc">${t.ai.emptyThreadDesc}</p>
              </div>
            `
          : html`
              <div class="ai-messages-list">
                ${this.messages.map((msg) =>
                  msg.role === 'user'
                    ? html`
                        <div class="ai-msg is-user">
                          <div class="ai-msg-bubble">${msg.content}</div>
                        </div>
                      `
                    : html`
                        <div class="ai-msg is-assistant ${msg.isNotice ? 'is-notice' : ''}">
                          <div class="ai-msg-bubble">
                            ${msg.isNotice
                              ? html`
                                  <div class="ai-notice-text">${msg.content}</div>
                                  <button
                                    type="button"
                                    class="ai-inline-settings-btn"
                                    @click="${() => this.emit('open-settings', { section: 'ai' })}"
                                  >
                                    ${iconSettings(13)}
                                    <span>${t.ai.openSettings}</span>
                                  </button>
                                `
                              : html`<app-markdown .content="${msg.content}"></app-markdown>`}
                          </div>
                          ${!msg.isNotice
                            ? html`
                                <div class="ai-msg-footer">
                                  ${msg.model ? html`<span class="ai-msg-model">${msg.model}</span>` : nothing}
                                  <div class="ai-msg-tools">
                                    <button
                                      type="button"
                                      class="ai-tool-btn"
                                      @click="${() => this.copyMessage(msg)}"
                                    >
                                      ${this.copiedId === msg.id ? iconCheck(12) : iconCopy(12)}
                                      <span>${this.copiedId === msg.id ? t.ai.copiedAnswer : t.ai.copyAnswer}</span>
                                    </button>
                                    ${this.docKey
                                      ? html`
                                          <button
                                            type="button"
                                            class="ai-tool-btn"
                                            @click="${() => this.saveMessageToNotes(msg)}"
                                          >
                                            ${this.savedId === msg.id ? iconCheck(12) : iconNotebookPen(12)}
                                            <span>${this.savedId === msg.id ? t.ai.savedToNotes : t.ai.saveToNotes}</span>
                                          </button>
                                        `
                                      : nothing}
                                  </div>
                                </div>
                              `
                            : nothing}
                        </div>
                      `
                )}
                ${this.loading && !this.streamingId
                  ? html`
                      <div class="ai-msg is-assistant is-loading">
                        <div class="ai-msg-bubble">${t.ai.thinking}</div>
                      </div>
                    `
                  : nothing}
              </div>
            `}
        <div ${ref(this.messagesEndRef)}></div>
      </div>

      <footer class="ai-composer">
        <div class="ai-composer-row">
          <textarea
            ${ref(this.inputRef)}
            class="ai-textarea"
            rows="2"
            .value="${this.draftQuestion}"
            placeholder="${t.ai.inputPlaceholder}"
            ?disabled="${this.loading}"
            @input="${(e: Event) => {
              this.draftQuestion = (e.target as HTMLTextAreaElement).value;
            }}"
            @keydown="${(e: KeyboardEvent) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                void this.submitQuestion();
              }
            }}"
          ></textarea>
        </div>
        <div class="ai-composer-bar">
          <button
            type="button"
            class="ai-clear-btn"
            ?disabled="${this.messages.length === 0}"
            @click="${() => this.clearConversation()}"
          >
            ${iconTrash(13)}
            <span>${t.ai.clearChat}</span>
          </button>
          ${this.loading
            ? html`
                <button type="button" class="ai-send-btn is-stop" @click="${() => this.stopStreaming()}">
                  ${iconSquare(11)}
                  <span>${t.ai.stopBtn}</span>
                </button>
              `
            : html`
                <button
                  type="button"
                  class="ai-send-btn"
                  ?disabled="${!this.draftQuestion.trim()}"
                  @click="${() => void this.submitQuestion()}"
                >
                  ${iconSend(14)}
                  <span>${t.ai.sendBtn}</span>
                </button>
              `}
        </div>
      </footer>
    `;
  }
}
