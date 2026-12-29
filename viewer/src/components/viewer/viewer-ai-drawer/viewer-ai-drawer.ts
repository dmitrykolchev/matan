import { LitElement, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { createRef, ref } from 'lit/directives/ref.js';
import { store } from '../../../state/store';
import { getTranslation, TranslationType } from '../../../i18n';
import type { AiReasoningEffort, SupportedLang } from '../../../types';
import {
  EMPTY_AI_SERVER_STATUS,
  buildAiAttachmentSections,
  buildAiQuickActionPrompt,
  buildAiSystemPrompt,
  buildAiUserMessageContent,
  estimateAiContextStats,
  formatAiContextFragments,
  getAiReadiness,
  getPresetDefinition,
  loadStoredAiThread,
  resolveEffectiveAiConfig,
  saveStoredAiThread,
  type AiAttachment,
  type AiChatMessage,
  type AiContextFragment,
  type AiContextScope,
  type AiQuickActionId,
  type AiReadinessState,
  type AiServerStatus,
} from '../../../domain/ai';
import { streamAiChat, type AiChatStream, type AiMessageContent } from '../../../domain/api';
import {
  getVisibleQuickActions,
  type AiDomainProfile,
} from '../../../domain/ai-domain-profiles';
import { emptyMeta, type BookMeta } from '../../../domain/book-meta';
import { emptyBookPlan, type BookPlan } from '../../../domain/book-plan';
import type { Toc } from '../../../domain/toc';
import {
  iconAlertTriangle,
  iconBookOpen,
  iconCheck,
  iconChevronDown,
  iconChevronUp,
  iconCopy,
  iconCpu,
  iconDockBottom,
  iconEdit,
  iconGitCompare,
  iconHelpCircle,
  iconFileText,
  iconImage,
  iconMessageSquare,
  iconNotebookPen,
  iconPaperclip,
  iconPanelRight,
  iconPenTool,
  iconPlus,
  iconRefreshCw,
  iconReplace,
  iconRotateCw,
  iconSend,
  iconSettings,
  iconShieldCheck,
  iconSparkles,
  iconSquare,
  iconTrash,
  iconX,
} from '../../common/icons';
import '../../common/app-markdown/app-markdown';
import '../viewer-ai-writing-studio/viewer-ai-writing-studio';
import { renderDomainIcon } from '../viewer-ai-domain-profiles/viewer-ai-domain-profiles';
import styles from './viewer-ai-drawer.css';

export interface AiSaveToNotesDetail {
  markdown: string;
  targetLine: number | null;
  snippet: string;
}

export interface AiTextTransferDetail {
  markdown: string;
}

type StreamingPhase = 'idle' | 'connecting' | 'thinking' | 'answering';

@customElement('viewer-ai-drawer')
export class ViewerAiDrawer extends LitElement {
  static styles = styles;

  @property({ type: Boolean }) open = false;
  @property({ type: String, reflect: true }) dock: 'side' | 'bottom' = 'side';
  @property({ type: Boolean }) mobile = false;
  @property({ type: Boolean }) canEdit = false;
  @property({ type: Boolean }) editing = false;
  @property({ type: Boolean }) hasEditorSelection = false;
  @property({ attribute: false }) docKey: string | null = null;
  @property({ type: String }) documentTitle = '';
  @property({ type: String }) documentText = '';
  @property({ type: String }) selectedExcerpt = '';
  @property({ type: Number }) selectedLine: number | null = null;
  @property({ attribute: false }) contextFragments: AiContextFragment[] = [];
  @property({ attribute: false }) serverStatus: AiServerStatus = { ...EMPTY_AI_SERVER_STATUS };
  @property({ type: String }) pendingAction: AiQuickActionId | '' = '';

  // Writing studio props
  @property({ type: Boolean }) webLibrary = false;
  @property({ type: String }) bookKey = '';
  @property({ attribute: false }) bookMeta: BookMeta = emptyMeta();
  @property({ attribute: false }) toc: Toc | null = null;
  @property({ attribute: false }) bookPlan: BookPlan = emptyBookPlan();
  @property({ type: String }) currentChapterFile = '';
  @property({ type: String }) nextChapterFile = '';

  // Story / preview override props
  @property({ attribute: false }) initialMessages: AiChatMessage[] | null = null;

  @state() private currentLang: SupportedLang = store.customization.language;
  @state() private aiConfig = store.getAiConfig();
  @state() private activeDomainProfile: AiDomainProfile = store.getActiveAiDomainProfile(
    store.customization.language
  );
  @state() private drawerMode: 'chat' | 'write' = 'chat';
  @state() private scope: AiContextScope = 'document';
  @state() private actionStripTab: 'write' | 'analyze' = 'analyze';
  @state() private messages: AiChatMessage[] = [];
  @state() private draftQuestion = '';
  @state() private loading = false;
  @state() private streamingId: string | null = null;
  @state() private streamingPhase: StreamingPhase = 'idle';
  @state() private elapsedMs = 0;
  @state() private openThinkingIds: string[] = [];
  @state() private quickMenuOpen = false;
  @state() private copiedId: string | null = null;
  @state() private savedId: string | null = null;
  @state() private scratchSentId: string | null = null;
  @state() private insertedId: string | null = null;
  @state() private replacedId: string | null = null;
  @state() private excerptExpanded = false;
  @state() private expandedFragmentIds: string[] = [];
  // files attached to the assistant's context this session (documents inline
  // into the prompt, images go as multimodal parts); never persisted
  @state() private attachments: AiAttachment[] = [];
  @state() private attachError = '';

  private threadByDoc = new Map<string, AiChatMessage[]>();
  private userCollapsedThinking = new Set<string>();
  private messagesEndRef = createRef<HTMLDivElement>();
  private inputRef = createRef<HTMLTextAreaElement>();
  private attachInputRef = createRef<HTMLInputElement>();
  private unsubscribeStore?: () => void;
  private copyTimer: number | null = null;
  private saveTimer: number | null = null;
  private scratchTimer: number | null = null;
  private insertTimer: number | null = null;
  private replaceTimer: number | null = null;
  private elapsedTimer: number | null = null;
  private activeStream: AiChatStream | null = null;

  connectedCallback() {
    super.connectedCallback();
    this.currentLang = store.customization.language;
    this.aiConfig = store.getAiConfig();
    this.activeDomainProfile = store.getActiveAiDomainProfile(this.currentLang);
    this.actionStripTab = this.editing ? 'write' : 'analyze';
    this.unsubscribeStore = store.subscribe(() => {
      this.currentLang = store.customization.language;
      this.aiConfig = store.getAiConfig();
      this.activeDomainProfile = store.getActiveAiDomainProfile(this.currentLang);
    });
    if (this.initialMessages && this.initialMessages.length) {
      this.messages = [...this.initialMessages];
    } else {
      this.loadThreadForDoc(this.docKey);
    }
    if (this.effectiveExcerpt()) {
      this.scope = 'selection';
    }
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    if (this.unsubscribeStore) this.unsubscribeStore();
    if (this.copyTimer) window.clearTimeout(this.copyTimer);
    if (this.saveTimer) window.clearTimeout(this.saveTimer);
    if (this.scratchTimer) window.clearTimeout(this.scratchTimer);
    if (this.insertTimer) window.clearTimeout(this.insertTimer);
    if (this.replaceTimer) window.clearTimeout(this.replaceTimer);
    this.stopElapsedTimer();
    this.activeStream?.cancel();
  }

  protected updated(changed: Map<string, unknown>) {
    if (changed.has('docKey') && !this.initialMessages) {
      this.loadThreadForDoc(this.docKey);
    }
    if (changed.has('initialMessages') && this.initialMessages) {
      this.messages = [...this.initialMessages];
    }
    if (changed.has('editing')) {
      this.actionStripTab = this.editing ? 'write' : 'analyze';
    }
    if (changed.has('selectedExcerpt') || changed.has('contextFragments')) {
      this.scope = this.effectiveExcerpt() ? 'selection' : 'document';
      if (changed.has('selectedExcerpt') && this.contextFragments.length === 0) {
        this.excerptExpanded = false;
      }
      if (changed.has('contextFragments')) {
        const validIds = new Set(this.contextFragments.map((f) => f.id));
        this.expandedFragmentIds = this.expandedFragmentIds.filter((id) => validIds.has(id));
      }
    }
    if (changed.has('pendingAction') && this.pendingAction) {
      const action = this.pendingAction;
      this.pendingAction = '';
      this.drawerMode = 'chat';
      void this.runQuickAction(action);
    }
    if (changed.has('messages') || changed.has('loading')) {
      this.scrollThreadToBottom(!this.loading);
      if (this.streamingId && this.streamingPhase === 'thinking') {
        const liveThink = this.shadowRoot?.querySelector<HTMLElement>(
          `.ai-thinking-body[data-live-think="${this.streamingId}"]`
        );
        if (liveThink) {
          liveThink.scrollTop = liveThink.scrollHeight;
        }
      }
    }
  }

  public focusInput() {
    window.setTimeout(() => {
      this.inputRef.value?.focus();
    }, 30);
  }

  public showChatMode() {
    this.drawerMode = 'chat';
  }

  private effectiveExcerpt(): string {
    if (this.contextFragments.length > 0) {
      return formatAiContextFragments(this.contextFragments);
    }
    return this.selectedExcerpt.trim();
  }

  private toggleFragmentExpanded(id: string) {
    if (this.expandedFragmentIds.includes(id)) {
      this.expandedFragmentIds = this.expandedFragmentIds.filter((x) => x !== id);
    } else {
      this.expandedFragmentIds = [...this.expandedFragmentIds, id];
    }
  }

  public async triggerQuickAction(action: AiQuickActionId, forcedScope?: AiContextScope) {
    this.drawerMode = 'chat';
    if (forcedScope) {
      this.scope = forcedScope;
    }
    await this.runQuickAction(action);
  }

  private threadKey(key: string | null): string {
    return key || '__general__';
  }

  private loadThreadForDoc(key: string | null) {
    const tk = this.threadKey(key);
    const inMemory = this.threadByDoc.get(tk);
    if (inMemory) {
      this.messages = [...inMemory];
      return;
    }
    const persisted = loadStoredAiThread(tk);
    this.threadByDoc.set(tk, persisted);
    this.messages = [...persisted];
  }

  private commitMessages(next: AiChatMessage[], persist = true) {
    const tk = this.threadKey(this.docKey);
    this.messages = next;
    this.threadByDoc.set(tk, next);
    if (persist && !this.initialMessages) {
      saveStoredAiThread(tk, next);
    }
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
    this.commitMessages([...this.messages, noticeMsg], false);
  }

  private isThinkingExpanded(msg: AiChatMessage): boolean {
    if (this.userCollapsedThinking.has(msg.id)) {
      return this.openThinkingIds.includes(msg.id);
    }
    if (this.streamingId === msg.id && this.streamingPhase === 'thinking') {
      return true;
    }
    return this.openThinkingIds.includes(msg.id);
  }

  private toggleThinkingBox(msgId: string) {
    this.userCollapsedThinking.add(msgId);
    if (this.openThinkingIds.includes(msgId)) {
      this.openThinkingIds = this.openThinkingIds.filter((id) => id !== msgId);
    } else {
      this.openThinkingIds = [...this.openThinkingIds, msgId];
    }
  }

  private async runQuickAction(action: AiQuickActionId) {
    const activeScope: AiContextScope =
      this.scope === 'selection' && this.effectiveExcerpt() ? 'selection' : 'document';
    const prompt = buildAiQuickActionPrompt(action, {
      language: this.currentLang,
      scope: activeScope,
      documentTitle: this.documentTitle,
      domainProfile: this.activeDomainProfile,
    });
    await this.submitPrompt(prompt, action);
  }

  private async submitQuestion() {
    const q = this.draftQuestion.trim();
    if (!q || this.loading) return;
    this.draftQuestion = '';
    await this.submitPrompt(q);
  }

  private async regenerateFrom(targetMsg: AiChatMessage) {
    if (this.loading) return;
    const idx = this.messages.findIndex((m) => m.id === targetMsg.id);
    if (idx < 0) return;

    let userIdx = -1;
    for (let i = idx - 1; i >= 0; i--) {
      if (this.messages[i].role === 'user') {
        userIdx = i;
        break;
      }
    }
    if (userIdx < 0) return;

    const userMsg = this.messages[userIdx];
    if (userMsg.scope === 'selection' && this.effectiveExcerpt()) {
      this.scope = 'selection';
    } else if (userMsg.scope === 'document') {
      this.scope = 'document';
    }
    const truncated = this.messages.slice(0, userIdx);
    this.commitMessages(truncated, true);
    await this.submitPrompt(userMsg.content, userMsg.action);
  }

  private async submitPrompt(promptText: string, action?: AiQuickActionId) {
    if (this.loading) return;
    this.quickMenuOpen = false;
    const t = getTranslation(this.currentLang);
    const readiness = getAiReadiness(this.aiConfig, this.serverStatus);
    const activeScope: AiContextScope =
      this.scope === 'selection' && this.effectiveExcerpt() ? 'selection' : 'document';

    const userMsg: AiChatMessage = {
      id: `ai-user-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      role: 'user',
      content: promptText,
      action,
      scope: activeScope,
      ...(this.attachments.length
        ? { attachmentNames: this.attachments.map((a) => a.name) }
        : {}),
      createdAt: Date.now(),
    };
    this.commitMessages([...this.messages, userMsg], true);

    if (readiness !== 'ready') {
      this.appendNotice(this.friendlyGuidanceNotice(readiness, t));
      return;
    }

    const eff = resolveEffectiveAiConfig(this.aiConfig, this.serverStatus);
    const activeExcerpt = this.effectiveExcerpt();
    const baseContext =
      activeScope === 'selection' && activeExcerpt
        ? activeExcerpt
        : this.documentText;
    // text attachments ride along as labelled sections after the document text;
    // when the context budget runs out they are the part that gets cut
    const attachmentSections = buildAiAttachmentSections(this.attachments, this.currentLang);
    const contextText = attachmentSections ? `${baseContext}\n\n${attachmentSections}` : baseContext;

    const systemPrompt = buildAiSystemPrompt({
      language: this.currentLang,
      documentTitle: this.documentTitle,
      scope: activeScope,
      contextText,
      maxContextChars: eff.maxContextChars,
      extraInstructions: eff.systemPromptExtra,
      editing: this.editing,
      domainProfile: this.activeDomainProfile,
    });

    const history: Array<{ role: 'user' | 'assistant'; content: AiMessageContent }> = this.messages
      .filter((m) => !m.isNotice && (m.content.trim() || m.role === 'user'))
      .slice(-10)
      .map((m) => ({ role: m.role, content: m.content }));

    const startedAt = Date.now();
    this.loading = true;
    const replyId = `ai-reply-${startedAt}-${Math.random().toString(36).slice(2, 7)}`;
    this.streamingId = replyId;
    this.streamingPhase = 'connecting';
    this.startElapsedTimer(startedAt);

    // Insert immediate streaming placeholder so the assistant never looks frozen
    const placeholder: AiChatMessage = {
      id: replyId,
      role: 'assistant',
      content: '',
      reasoning: '',
      action,
      scope: activeScope,
      model: eff.model,
      createdAt: startedAt,
    };
    this.commitMessages([...this.messages, placeholder], false);

    // image attachments turn the last user message into OpenAI-style content
    // parts: the prompt text first, then one image_url part per image
    const imageAttachments = this.attachments.filter((a) => a.kind === 'image' && a.dataUrl);
    const requestMessages: Array<{ role: 'system' | 'user' | 'assistant'; content: AiMessageContent }> = [
      { role: 'system', content: systemPrompt },
      ...history,
    ];
    if (imageAttachments.length) {
      for (let i = requestMessages.length - 1; i >= 0; i--) {
        if (requestMessages[i].role === 'user') {
          const current = requestMessages[i].content;
          requestMessages[i] = {
            role: 'user',
            content: buildAiUserMessageContent(typeof current === 'string' ? current : '', imageAttachments),
          };
          break;
        }
      }
    }

    let accContent = '';
    let accReasoning = '';
    let flushPending = false;

    const applyStreamState = (persist = false) => {
      flushPending = false;
      const exists = this.messages.some((m) => m.id === replyId);
      const next = exists
        ? this.messages.map((m) =>
            m.id === replyId ? { ...m, content: accContent, reasoning: accReasoning || undefined } : m
          )
        : [
            ...this.messages,
            {
              ...placeholder,
              content: accContent,
              reasoning: accReasoning || undefined,
            },
          ];
      this.commitMessages(next, persist);
    };

    const scheduleFlush = () => {
      if (!flushPending) {
        flushPending = true;
        window.requestAnimationFrame(() => applyStreamState(false));
      }
    };

    const stream = streamAiChat({
      baseUrl: eff.baseUrl,
      model: eff.model,
      temperature: eff.temperature,
      maxTokens: eff.maxTokens,
      reasoningEffort: eff.reasoningEffort,
      messages: requestMessages,
      onReasoning: (chunk) => {
        accReasoning += chunk;
        if (!accContent) {
          this.streamingPhase = 'thinking';
        }
        scheduleFlush();
      },
      onDelta: (text) => {
        accContent += text;
        this.streamingPhase = 'answering';
        scheduleFlush();
      },
    });
    this.activeStream = stream;
    try {
      const res = await stream.result;

      if (res.code === 'canceled') {
        if (accContent.trim() || accReasoning.trim()) {
          applyStreamState(true);
        } else {
          this.commitMessages(this.messages.filter((m) => m.id !== replyId), false);
        }
        return;
      }

      if (!res.ok || !res.content) {
        // Remove empty placeholder before appending notice
        if (!accContent.trim() && !accReasoning.trim()) {
          this.commitMessages(this.messages.filter((m) => m.id !== replyId), false);
        } else {
          applyStreamState(true);
        }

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
        this.appendNotice(errMsg);
        return;
      }

      const finalContent = res.content || accContent;
      const finalReasoning = (res.reasoning || accReasoning).trim();
      const durationMs = res.durationMs ?? Date.now() - startedAt;
      const replyMsg: AiChatMessage = {
        id: replyId,
        role: 'assistant',
        content: finalContent,
        ...(finalReasoning ? { reasoning: finalReasoning } : {}),
        durationMs,
        action,
        scope: activeScope,
        model: res.model || eff.model,
        createdAt: startedAt,
      };
      this.commitMessages(
        this.messages.some((m) => m.id === replyId)
          ? this.messages.map((m) => (m.id === replyId ? replyMsg : m))
          : [...this.messages, replyMsg],
        true
      );
    } finally {
      this.stopElapsedTimer();
      this.loading = false;
      this.streamingId = null;
      this.streamingPhase = 'idle';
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
      snippet: this.effectiveExcerpt() || this.documentTitle,
    } satisfies AiSaveToNotesDetail);
    this.savedId = msg.id;
    if (this.saveTimer) window.clearTimeout(this.saveTimer);
    this.saveTimer = window.setTimeout(() => {
      this.savedId = null;
    }, 1800);
  }

  private sendToScratchpad(msg: AiChatMessage) {
    this.emit('send-to-scratchpad', { markdown: msg.content } satisfies AiTextTransferDetail);
    this.scratchSentId = msg.id;
    if (this.scratchTimer) window.clearTimeout(this.scratchTimer);
    this.scratchTimer = window.setTimeout(() => {
      this.scratchSentId = null;
    }, 1800);
  }

  private insertIntoDocument(msg: AiChatMessage) {
    this.emit('insert-into-doc', { markdown: msg.content } satisfies AiTextTransferDetail);
    this.insertedId = msg.id;
    if (this.insertTimer) window.clearTimeout(this.insertTimer);
    this.insertTimer = window.setTimeout(() => {
      this.insertedId = null;
    }, 1800);
  }

  private replaceSelectionInDocument(msg: AiChatMessage) {
    this.emit('replace-in-doc', { markdown: msg.content } satisfies AiTextTransferDetail);
    this.replacedId = msg.id;
    if (this.replaceTimer) window.clearTimeout(this.replaceTimer);
    this.replaceTimer = window.setTimeout(() => {
      this.replacedId = null;
    }, 1800);
  }

  private compareInDocument(msg: AiChatMessage) {
    this.emit('compare-in-doc', { markdown: msg.content } satisfies AiTextTransferDetail);
  }

  private clearConversation() {
    this.activeStream?.cancel();
    this.commitMessages([], true);
    this.attachments = [];
    this.attachError = '';
  }

  // attachment limits: image data URLs stay inside the request body cap, text
  // documents are sliced to a sane share of the context budget
  private static readonly ATTACH_IMAGE_EXTS = new Set(['png', 'jpg', 'jpeg', 'gif', 'webp']);
  private static readonly ATTACH_TEXT_EXTS = new Set([
    'md', 'markdown', 'txt', 'text', 'json', 'csv', 'tsv', 'yaml', 'yml', 'toml',
    'xml', 'html', 'htm', 'css', 'log', 'tex', 'py', 'js', 'ts', 'jsx', 'tsx',
    'go', 'rs', 'java', 'c', 'cpp', 'h', 'hpp', 'cs', 'rb', 'php', 'sh', 'sql',
  ]);
  private static readonly ATTACH_MAX_FILES = 8;
  private static readonly ATTACH_MAX_IMAGE_BYTES = 8 * 1024 * 1024;
  private static readonly ATTACH_MAX_TEXT_CHARS = 200000;

  private readFileAsDataUrl(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ''));
      reader.onerror = () => reject(reader.error ?? new Error('read failed'));
      reader.readAsDataURL(file);
    });
  }

  private readFileAsText(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ''));
      reader.onerror = () => reject(reader.error ?? new Error('read failed'));
      reader.readAsText(file);
    });
  }

  private async handleAttachFiles(files: File[]) {
    const t = getTranslation(this.currentLang);
    const next = [...this.attachments];
    let error = '';
    for (const file of files) {
      if (next.length >= ViewerAiDrawer.ATTACH_MAX_FILES) {
        error = t.ai.attachLimit;
        break;
      }
      const ext = (file.name.split('.').pop() || '').toLowerCase();
      const isImage =
        ViewerAiDrawer.ATTACH_IMAGE_EXTS.has(ext) ||
        (file.type.startsWith('image/') && !file.type.includes('svg'));
      const isText = !isImage && (ViewerAiDrawer.ATTACH_TEXT_EXTS.has(ext) || file.type.startsWith('text/'));
      if (!isImage && !isText) {
        error = t.ai.attachError;
        continue;
      }
      try {
        if (isImage) {
          if (file.size > ViewerAiDrawer.ATTACH_MAX_IMAGE_BYTES) {
            error = t.ai.attachTooLarge;
            continue;
          }
          next.push({
            id: `att-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            name: file.name,
            kind: 'image',
            mime: file.type || 'image/*',
            size: file.size,
            dataUrl: await this.readFileAsDataUrl(file),
          });
        } else {
          const text = await this.readFileAsText(file);
          next.push({
            id: `att-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            name: file.name,
            kind: 'text',
            mime: file.type || 'text/plain',
            size: file.size,
            text: text.slice(0, ViewerAiDrawer.ATTACH_MAX_TEXT_CHARS),
          });
        }
      } catch {
        error = t.ai.attachError;
      }
    }
    this.attachments = next;
    this.attachError = error;
  }

  private formatDuration(ms: number): string {
    const sec = Math.max(0.1, ms / 1000);
    return `${sec.toFixed(1)} ${this.currentLang === 'en' ? 's' : 'с'}`;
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

  private renderQuickPopover(t: TranslationType) {
    if (!this.quickMenuOpen) return nothing;
    const aiCfg = this.aiConfig;
    const eff = resolveEffectiveAiConfig(aiCfg, this.serverStatus);
    const profiles = aiCfg.profiles ?? [];
    const presetDef = getPresetDefinition(aiCfg.preset);
    const effortOptions: Array<{ value: AiReasoningEffort; label: string }> = [
      { value: 'auto', label: t.ai.effortAuto },
      { value: 'low', label: t.ai.effortLow },
      { value: 'medium', label: t.ai.effortMedium },
      { value: 'high', label: t.ai.effortHigh },
    ];

    return html`
      <div class="ai-popover-backdrop" @click="${() => (this.quickMenuOpen = false)}"></div>
      <div class="ai-quick-popover" role="dialog" aria-label="${t.ai.quickSwitchTitle}">
        <div class="ai-pop-head">
          <span class="ai-pop-title">${t.ai.quickSwitchTitle}</span>
          <button
            type="button"
            class="ai-pop-link"
            @click="${() => {
              this.quickMenuOpen = false;
              this.emit('open-settings', { section: 'ai' });
            }}"
          >
            ${iconSettings(12)}
            <span>${t.ai.allSettingsLink}</span>
          </button>
        </div>

        ${profiles.length > 0
          ? html`
              <div class="ai-pop-group">
                <div class="ai-pop-label">${t.ai.profilesTitle}</div>
                <div class="ai-pop-chips">
                  ${profiles.map(
                    (prof) => html`
                      <button
                        type="button"
                        class="ai-pop-chip ${aiCfg.activeProfileId === prof.id ? 'is-active' : ''}"
                        @click="${() => {
                          store.applyAiProfile(prof.id);
                          this.quickMenuOpen = false;
                        }}"
                      >
                        <span>${prof.name}</span>
                      </button>
                    `
                  )}
                </div>
              </div>
            `
          : nothing}

        ${presetDef.suggestedModels.length > 0
          ? html`
              <div class="ai-pop-group">
                <div class="ai-pop-label">${t.ai.modelLabel} (${presetDef.id})</div>
                <div class="ai-pop-chips">
                  ${presetDef.suggestedModels.map(
                    (modelId) => html`
                      <button
                        type="button"
                        class="ai-pop-chip is-mono ${eff.model === modelId ? 'is-active' : ''}"
                        @click="${() => store.setAiConfig({ model: modelId })}"
                      >
                        ${modelId}
                      </button>
                    `
                  )}
                </div>
              </div>
            `
          : nothing}

        <div class="ai-pop-group">
          <div class="ai-pop-row-head">
            <span class="ai-pop-label">${t.ai.temperatureLabel}</span>
            <span class="ai-pop-val">${eff.temperature.toFixed(2)}</span>
          </div>
          <input
            type="range"
            class="ai-pop-range"
            min="0"
            max="1.5"
            step="0.05"
            .value="${String(eff.temperature)}"
            @input="${(e: Event) =>
              store.setAiConfig({ temperature: Number((e.target as HTMLInputElement).value) })}"
          />
        </div>

        <div class="ai-pop-group">
          <div class="ai-pop-label">${t.ai.reasoningEffortLabel}</div>
          <div class="ai-pop-chips">
            ${effortOptions.map(
              (opt) => html`
                <button
                  type="button"
                  class="ai-pop-chip ${eff.reasoningEffort === opt.value ? 'is-active' : ''}"
                  @click="${() => store.setAiConfig({ reasoningEffort: opt.value })}"
                >
                  ${opt.label}
                </button>
              `
            )}
          </div>
        </div>

        <label class="ai-pop-toggle">
          <input
            type="checkbox"
            .checked="${eff.showThinking}"
            @change="${(e: Event) =>
              store.setAiConfig({ showThinking: (e.target as HTMLInputElement).checked })}"
          />
          <span>${t.ai.showThinkingLabel}</span>
        </label>
      </div>
    `;
  }

  private renderAssistantMessage(msg: AiChatMessage, t: TranslationType, showThinking: boolean) {
    const isLive = this.loading && this.streamingId === msg.id;
    const hasReasoning = Boolean(msg.reasoning && msg.reasoning.trim());
    const expanded = hasReasoning && showThinking && this.isThinkingExpanded(msg);
    const liveSeconds = this.formatDuration(this.elapsedMs);

    if (msg.isNotice) {
      const canRetryNotice = this.messages.some((m) => m.role === 'user');
      return html`
        <div class="ai-msg is-assistant is-notice">
          <div class="ai-msg-bubble">
            <div class="ai-notice-text">${msg.content}</div>
            <div class="ai-notice-actions">
              <button
                type="button"
                class="ai-inline-settings-btn"
                @click="${() => this.emit('open-settings', { section: 'ai' })}"
              >
                ${iconSettings(13)}
                <span>${t.ai.openSettings}</span>
              </button>
              ${canRetryNotice
                ? html`
                    <button
                      type="button"
                      class="ai-tool-btn"
                      ?disabled="${this.loading}"
                      @click="${() => void this.regenerateFrom(msg)}"
                    >
                      ${iconRotateCw(12)}
                      <span>${t.ai.retryBtn}</span>
                    </button>
                  `
                : nothing}
            </div>
          </div>
        </div>
      `;
    }

    const phaseLabel =
      this.streamingPhase === 'connecting'
        ? t.ai.phaseConnecting
        : this.streamingPhase === 'thinking'
          ? t.ai.phaseThinking
          : t.ai.phaseAnswering;

    return html`
      <div class="ai-msg is-assistant ${isLive ? 'is-streaming' : ''}">
        <div class="ai-msg-bubble">
          ${isLive
            ? html`
                <div class="ai-live-status is-${this.streamingPhase}">
                  <span class="ai-live-icon">${iconCpu(13)}</span>
                  <span class="ai-live-text">${phaseLabel}</span>
                  <span class="ai-live-timer">${liveSeconds}</span>
                </div>
              `
            : nothing}

          ${hasReasoning && showThinking
            ? html`
                <div class="ai-thinking-card ${expanded ? 'is-open' : ''}">
                  <button
                    type="button"
                    class="ai-thinking-toggle"
                    @click="${() => this.toggleThinkingBox(msg.id)}"
                  >
                    <span class="ai-thinking-left">
                      ${iconCpu(13)}
                      <span>
                        ${isLive && this.streamingPhase === 'thinking'
                          ? t.ai.thinkingLiveTitle
                          : msg.durationMs
                            ? t.ai.thinkingDoneTitle.replace('{t}', this.formatDuration(msg.durationMs))
                            : t.ai.thinkingSectionTitle}
                      </span>
                    </span>
                    <span class="ai-thinking-chevron">
                      ${expanded ? iconChevronUp(13) : iconChevronDown(13)}
                    </span>
                  </button>
                  ${expanded
                    ? html`
                        <div
                          class="ai-thinking-body"
                          data-live-think="${isLive ? msg.id : ''}"
                        >${msg.reasoning}</div>
                      `
                    : nothing}
                </div>
              `
            : nothing}

          ${msg.content.trim()
            ? html`<app-markdown .content="${msg.content}"></app-markdown>`
            : isLive
              ? html`<div class="ai-live-placeholder">${t.ai.waitingOutputHint}</div>`
              : nothing}
        </div>

        ${!isLive
          ? html`
              <div class="ai-msg-footer">
                <span class="ai-msg-model">
                  ${msg.model || ''}${msg.durationMs ? ` · ${this.formatDuration(msg.durationMs)}` : ''}
                </span>
                <div class="ai-msg-tools">
                  <button
                    type="button"
                    class="ai-tool-btn"
                    title="${t.ai.copyAnswer}"
                    @click="${() => this.copyMessage(msg)}"
                  >
                    ${this.copiedId === msg.id ? iconCheck(12) : iconCopy(12)}
                    <span>${this.copiedId === msg.id ? t.ai.copiedAnswer : t.ai.copyAnswer}</span>
                  </button>
                  <button
                    type="button"
                    class="ai-tool-btn"
                    title="${t.ai.regenerateBtn}"
                    ?disabled="${this.loading}"
                    @click="${() => void this.regenerateFrom(msg)}"
                  >
                    ${iconRotateCw(12)}
                    <span>${t.ai.regenerateBtn}</span>
                  </button>
                  ${this.docKey
                    ? html`
                        <button
                          type="button"
                          class="ai-tool-btn"
                          title="${t.ai.saveToNotes}"
                          @click="${() => this.saveMessageToNotes(msg)}"
                        >
                          ${this.savedId === msg.id ? iconCheck(12) : iconNotebookPen(12)}
                          <span>${this.savedId === msg.id ? t.ai.savedToNotes : t.ai.saveToNotes}</span>
                        </button>
                        <button
                          type="button"
                          class="ai-tool-btn"
                          title="${t.ai.sendToScratchpad}"
                          @click="${() => this.sendToScratchpad(msg)}"
                        >
                          ${this.scratchSentId === msg.id ? iconCheck(12) : iconPenTool(12)}
                          <span>${this.scratchSentId === msg.id ? t.ai.sentToScratchpad : t.ai.sendToScratchpad}</span>
                        </button>
                      `
                    : nothing}
                  ${this.canEdit
                    ? html`
                        <button
                          type="button"
                          class="ai-tool-btn"
                          title="${this.editing ? t.ai.insertAtCursor : t.ai.insertIntoDoc}"
                          @click="${() => this.insertIntoDocument(msg)}"
                        >
                          ${this.insertedId === msg.id ? iconCheck(12) : iconEdit(12)}
                          <span>${this.insertedId === msg.id ? t.ai.insertedIntoDoc : t.ai.insertIntoDoc}</span>
                        </button>
                        ${this.editing && this.hasEditorSelection
                          ? html`
                              <button
                                type="button"
                                class="ai-tool-btn"
                                title="${t.ai.replaceSelection}"
                                @click="${() => this.replaceSelectionInDocument(msg)}"
                              >
                                ${this.replacedId === msg.id ? iconCheck(12) : iconReplace(12)}
                                <span>
                                  ${this.replacedId === msg.id ? t.ai.replacedSelection : t.ai.replaceSelection}
                                </span>
                              </button>
                            `
                          : nothing}
                        ${msg.content.trim()
                          ? html`
                              <button
                                type="button"
                                class="ai-tool-btn"
                                title="${t.ai.compareDiffBtn}"
                                @click="${() => this.compareInDocument(msg)}"
                              >
                                ${iconGitCompare(12)}
                                <span>${t.ai.compareDiffBtn}</span>
                              </button>
                            `
                          : nothing}
                      `
                    : nothing}
                </div>
              </div>
            `
          : nothing}
      </div>
    `;
  }

  render() {
    const t = getTranslation(this.currentLang);
    const eff = resolveEffectiveAiConfig(this.aiConfig, this.serverStatus);
    const readiness = getAiReadiness(this.aiConfig, this.serverStatus);
    const activeExcerpt = this.effectiveExcerpt();
    const hasSelection = Boolean(activeExcerpt);
    const hasDoc = Boolean(this.documentText.trim());
    const activeContextSource =
      this.scope === 'selection' && hasSelection ? activeExcerpt : this.documentText;
    const contextStats = estimateAiContextStats(activeContextSource, eff.maxContextChars);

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

    const showWriteStrip = this.editing && this.actionStripTab === 'write';
    const profile = this.activeDomainProfile;
    const quickActions = getVisibleQuickActions(profile, showWriteStrip ? 'write' : 'analyze');

    return html`
      <header class="ai-header">
        <div class="ai-heading">
          <div class="ai-title-row">
            ${iconSparkles(16)}
            <span>${t.ai.title}</span>
            <button
              type="button"
              class="ai-pill ${readiness === 'ready' ? 'is-ready' : 'is-warn'} ${this.quickMenuOpen ? 'is-open' : ''}"
              title="${t.ai.quickSwitchHint}"
              @click="${() => {
                this.quickMenuOpen = !this.quickMenuOpen;
              }}"
            >
              <span class="ai-pill-label">${statusLabel}</span>
              ${iconChevronDown(11)}
            </button>
          </div>
          <div class="ai-subtitle-row">
            <p class="ai-subtitle">${t.ai.subtitle}</p>
            <button
              type="button"
              class="ai-domain-badge"
              title="${t.ai.domainBadgeTitle}"
              @click="${() => this.emit('open-settings', { section: 'ai' })}"
            >
              ${renderDomainIcon(profile.icon, 11)}
              <span>${profile.name}</span>
            </button>
          </div>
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

      ${this.renderQuickPopover(t)}

      <div class="ai-mode-switch" role="tablist">
        <button
          type="button"
          role="tab"
          class="ai-mode-btn ${this.drawerMode === 'chat' ? 'is-active' : ''}"
          aria-selected="${this.drawerMode === 'chat'}"
          @click="${() => {
            this.drawerMode = 'chat';
          }}"
        >
          ${iconMessageSquare(13)}
          <span>${t.studio.modeChat}</span>
        </button>
        <button
          type="button"
          role="tab"
          class="ai-mode-btn ${this.drawerMode === 'write' ? 'is-active' : ''}"
          aria-selected="${this.drawerMode === 'write'}"
          @click="${() => {
            this.drawerMode = 'write';
          }}"
        >
          ${iconPenTool(13)}
          <span>${t.studio.modeWrite}</span>
        </button>
      </div>

      ${this.drawerMode === 'write'
        ? html`
            <viewer-ai-writing-studio
              .open="${this.open}"
              .canEdit="${this.canEdit}"
              .webLibrary="${this.webLibrary}"
              .bookKey="${this.bookKey}"
              .bookMeta="${this.bookMeta}"
              .toc="${this.toc}"
              .bookPlan="${this.bookPlan}"
              .currentChapterFile="${this.currentChapterFile}"
              .currentChapterTitle="${this.documentTitle}"
              .documentText="${this.documentText}"
              .nextChapterFile="${this.nextChapterFile}"
              .serverStatus="${this.serverStatus}"
            ></viewer-ai-writing-studio>
          `
        : html`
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
                        <span>${this.contextFragments.length > 1
                          ? t.ai.contextFragmentsLabel.replace('{count}', String(this.contextFragments.length))
                          : t.ai.contextSelection}</span>
                      </button>
                      <button
                        type="button"
                        class="ai-clear-sel"
                        title="${this.contextFragments.length > 1 ? t.ai.contextClearAll : t.ai.clearSelection}"
                        @click="${() => {
                          this.scope = 'document';
                          this.emit('clear-selection');
                        }}"
                      >
                        ${iconX(12)}
                      </button>
                    `
                  : nothing}
                ${this.editing && this.hasEditorSelection
                  ? html`
                      <button
                        type="button"
                        class="ai-add-sel-btn"
                        title="${t.ai.addSelectionBtnTitle}"
                        @click="${() => this.emit('add-editor-selection')}"
                      >
                        ${iconPlus(11)}
                        <span>${t.ai.addSelectionBtn}</span>
                      </button>
                    `
                  : nothing}
                ${contextStats.rawChars > 0
                  ? html`
                      <span class="ai-ctx-stat ${contextStats.truncated ? 'is-truncated' : ''}">
                        ${contextStats.truncated
                          ? t.ai.contextTruncatedBadge
                              .replace('{used}', contextStats.usedChars.toLocaleString())
                              .replace('{raw}', contextStats.rawChars.toLocaleString())
                          : `~${contextStats.approxTokens.toLocaleString()}t`}
                      </span>
                    `
                  : nothing}
                ${contextStats.truncated && eff.maxContextChars < 128000
                  ? html`
                      <button
                        type="button"
                        class="ai-ctx-expand-btn"
                        @click="${() =>
                          store.setAiConfig({ maxContextChars: eff.maxContextChars < 64000 ? 64000 : 128000 })}"
                      >
                        ${eff.maxContextChars < 64000 ? '→ 64K' : '→ 128K'}
                      </button>
                    `
                  : nothing}
              </div>
              ${this.scope === 'selection' && hasSelection
                ? this.contextFragments.length > 0
                  ? html`
                      <div class="ai-fragments-list">
                        ${this.contextFragments.map((frag) => {
                          const text = frag.text.trim();
                          const collapsible = text.length > 140 || text.includes('\n');
                          const expanded = this.expandedFragmentIds.includes(frag.id);
                          const preview = expanded
                            ? text
                            : collapsible
                              ? `«${text.slice(0, 140)}…»`
                              : `«${text}»`;
                          return html`
                            <div class="ai-fragment-card">
                              ${frag.line
                                ? html`<span class="ai-fragment-line">${t.ai.contextLineLabel.replace('{line}', String(frag.line))}</span>`
                                : nothing}
                              ${collapsible
                                ? html`
                                    <button
                                      type="button"
                                      class="ai-excerpt-preview is-toggle ai-fragment-text ${expanded ? 'is-expanded' : ''}"
                                      title="${text}"
                                      aria-expanded="${expanded ? 'true' : 'false'}"
                                      @click="${() => this.toggleFragmentExpanded(frag.id)}"
                                    >
                                      ${preview}
                                    </button>
                                  `
                                : html`<div class="ai-excerpt-preview ai-fragment-text" title="${text}">${preview}</div>`}
                              <button
                                type="button"
                                class="ai-fragment-remove"
                                title="${t.ai.contextRemoveFragment}"
                                aria-label="${t.ai.contextRemoveFragment}"
                                @click="${() => this.emit('remove-context-fragment', { id: frag.id })}"
                              >
                                ${iconX(11)}
                              </button>
                            </div>
                          `;
                        })}
                      </div>
                    `
                  : (() => {
                      const excerpt = activeExcerpt;
                      const collapsible = excerpt.length > 140 || excerpt.includes('\n');
                      return collapsible
                        ? html`
                            <button
                              type="button"
                              class="ai-excerpt-preview is-toggle ${this.excerptExpanded ? 'is-expanded' : ''}"
                              title="${excerpt}"
                              aria-expanded="${this.excerptExpanded ? 'true' : 'false'}"
                              @click="${() => {
                                this.excerptExpanded = !this.excerptExpanded;
                              }}"
                            >
                              ${this.excerptExpanded ? excerpt : `«${excerpt.slice(0, 140)}…»`}
                            </button>
                          `
                        : html`<div class="ai-excerpt-preview" title="${excerpt}">«${excerpt}»</div>`;
                    })()
                : this.documentTitle || (this.editing && hasDoc)
                  ? html`
                      <div class="ai-doc-name">
                        <span>${this.documentTitle}</span>
                        ${this.editing && hasDoc
                          ? html`<span class="ai-editor-hint">${this.documentTitle ? ' · ' : ''}${t.ai.editorContextHint}</span>`
                          : nothing}
                      </div>
                    `
                  : nothing}
            `
          : html`<div class="ai-no-doc">${t.ai.noDocument}</div>`}
      </div>

      ${this.editing
        ? html`
            <div class="ai-strip-tabs" role="tablist">
              <button
                type="button"
                role="tab"
                class="ai-strip-tab ${this.actionStripTab === 'write' ? 'is-active' : ''}"
                aria-selected="${this.actionStripTab === 'write'}"
                @click="${() => {
                  this.actionStripTab = 'write';
                }}"
              >
                ${t.ai.modeWriteTab}
              </button>
              <button
                type="button"
                role="tab"
                class="ai-strip-tab ${this.actionStripTab === 'analyze' ? 'is-active' : ''}"
                aria-selected="${this.actionStripTab === 'analyze'}"
                @click="${() => {
                  this.actionStripTab = 'analyze';
                }}"
              >
                ${t.ai.modeAnalyzeTab}
              </button>
            </div>
          `
        : nothing}

      <div class="ai-actions-strip">
        ${quickActions.length === 0
          ? html`
              <div class="ai-actions-empty">
                <span>${t.ai.domainDrawerEmptyActions}</span>
                <button
                  type="button"
                  class="ai-actions-empty-btn"
                  @click="${() => this.emit('open-settings', { section: 'ai' })}"
                >
                  ${iconSettings(12)}
                  <span>${t.ai.domainOpenProfileSettings}</span>
                </button>
              </div>
            `
          : quickActions.map(
              (act) => html`
                <button
                  type="button"
                  class="ai-quick-btn ${act.wide ? 'is-wide' : ''}"
                  title="${act.description}"
                  ?disabled="${this.loading}"
                  @click="${() => void this.runQuickAction(act.id)}"
                >
                  <span class="ai-quick-title">
                    ${act.id === 'verify' ? iconShieldCheck(12) : nothing}
                    <span>${act.label}</span>
                  </span>
                  <span class="ai-quick-desc">${act.description}</span>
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
                          ${msg.attachmentNames?.length
                            ? html`
                                <div class="ai-msg-attachments">
                                  ${msg.attachmentNames.map(
                                    (name) => html`
                                      <span class="ai-attach-chip is-sent">
                                        ${iconPaperclip(10)} ${name}
                                      </span>
                                    `
                                  )}
                                </div>
                              `
                            : nothing}
                        </div>
                      `
                    : this.renderAssistantMessage(msg, t, eff.showThinking)
                )}
              </div>
            `}
        <div ${ref(this.messagesEndRef)}></div>
      </div>

      <footer class="ai-composer">
        ${this.attachments.length || this.attachError
          ? html`
              <div class="ai-attach-area">
                ${this.attachments.length
                  ? html`
                      <div class="ai-attach-chips">
                        ${this.attachments.map(
                          (a) => html`
                            <span class="ai-attach-chip">
                              ${a.kind === 'image' ? iconImage(11) : iconFileText(11)}
                              <span class="ai-attach-name" title="${a.name}">${a.name}</span>
                              <button
                                type="button"
                                class="ai-attach-remove"
                                title="${t.ai.attachRemove}"
                                aria-label="${t.ai.attachRemove}"
                                @click="${() => {
                                  this.attachments = this.attachments.filter((x) => x.id !== a.id);
                                  this.attachError = '';
                                }}"
                              >
                                ${iconX(10)}
                              </button>
                            </span>
                          `
                        )}
                      </div>
                    `
                  : nothing}
                ${this.attachError
                  ? html`<div class="ai-attach-error">${this.attachError}</div>`
                  : nothing}
              </div>
            `
          : nothing}
        <input
          ${ref(this.attachInputRef)}
          type="file"
          multiple
          class="ai-attach-input"
          accept="image/png,image/jpeg,image/gif,image/webp,.md,.markdown,.txt,.json,.csv,.tsv,.yaml,.yml,.toml,.xml,.html,.htm,.css,.log,.tex,.py,.js,.ts,.jsx,.tsx,.go,.rs,.java,.c,.cpp,.h,.hpp,.cs,.rb,.php,.sh,.sql"
          @change="${(e: Event) => {
            const input = e.target as HTMLInputElement;
            const files = Array.from(input.files || []);
            input.value = '';
            if (files.length) void this.handleAttachFiles(files);
          }}"
        />
        <div class="ai-composer-row">
          <textarea
            ${ref(this.inputRef)}
            class="ai-textarea"
            rows="2"
            .value="${this.draftQuestion}"
            placeholder="${this.editing ? t.ai.inputPlaceholderEdit : t.ai.inputPlaceholder}"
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
          <span class="ai-composer-left">
            <button
              type="button"
              class="ai-attach-btn"
              title="${t.ai.attachAction}"
              aria-label="${t.ai.attachAction}"
              @click="${() => this.attachInputRef.value?.click()}"
            >
              ${iconPaperclip(13)}
            </button>
            <button
              type="button"
              class="ai-clear-btn"
              ?disabled="${this.messages.length === 0}"
              @click="${() => this.clearConversation()}"
            >
              ${iconTrash(13)}
              <span>${t.ai.clearChat}</span>
            </button>
          </span>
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
      `}
    `;
  }
}
