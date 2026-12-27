import { LitElement, html, nothing, type PropertyValues } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { createRef, ref } from 'lit/directives/ref.js';
import {
  buildDiskCompareRef,
  computeCompareStats,
  detectCompareLanguage,
  isLikelyBinaryText,
  MAX_COMPARE_BYTES,
  swapComparePair,
  type CompareFileRef,
  type CompareStatsSummary,
} from '../../../domain/file-compare';
import { getTranslation } from '../../../i18n';
import type { SupportedLang } from '../../../types';
import type { AppMonacoDiff } from '../../common/app-monaco-diff/app-monaco-diff';
import '../../common/app-button/app-button';
import '../../common/app-modal/app-modal';
import '../../common/app-monaco-diff/app-monaco-diff';
import {
  iconAlertTriangle,
  iconArrowLeftRight,
  iconCheck,
  iconChevronDown,
  iconChevronUp,
  iconFolderOpen,
  iconGitCompare,
  iconWrapText,
} from '../../common/icons';
import styles from './viewer-file-diff-modal.css';

export type CompareLoadResult =
  | { ok: true; content: string; label?: string; language?: string; dirty?: boolean }
  | { ok: false; error: string };

@customElement('viewer-file-diff-modal')
export class ViewerFileDiffModal extends LitElement {
  static styles = styles;

  @property({ type: Boolean }) open = false;
  @property({ type: String }) lang: SupportedLang = 'ru';
  @property({ type: String }) theme: 'dark' | 'light' = 'dark';
  @property({ type: String }) wordWrap: 'on' | 'off' = 'on';
  @property({ type: Number }) fontSize = 13;
  @property({ attribute: false }) candidates: CompareFileRef[] = [];
  @property({ attribute: false }) initialLeft: CompareFileRef | null = null;
  @property({ attribute: false }) initialRight: CompareFileRef | null = null;
  @property({ type: Boolean }) webLibrary = false;
  @property({ attribute: false }) resolveFile?: (ref: CompareFileRef) => Promise<CompareLoadResult>;
  @property({ attribute: false }) pickDiskFile?: () => Promise<CompareFileRef | null>;

  @state() private leftRef: CompareFileRef | null = null;
  @state() private rightRef: CompareFileRef | null = null;
  @state() private customRefs: CompareFileRef[] = [];
  @state() private leftContent = '';
  @state() private rightContent = '';
  @state() private leftLanguage = 'plaintext';
  @state() private rightLanguage = 'plaintext';
  @state() private leftDirty = false;
  @state() private rightDirty = false;
  @state() private leftLoading = false;
  @state() private rightLoading = false;
  @state() private leftError = '';
  @state() private rightError = '';
  @state() private sideBySide = true;
  @state() private ignoreTrimWhitespace = false;
  @state() private localWordWrap: 'on' | 'off' = 'on';

  private diffRef = createRef<AppMonacoDiff>();
  private fileInputLeftRef = createRef<HTMLInputElement>();
  private fileInputRightRef = createRef<HTMLInputElement>();

  private leftSeq = 0;
  private rightSeq = 0;

  protected willUpdate(changed: PropertyValues) {
    if (changed.has('wordWrap') && !this.open) {
      this.localWordWrap = this.wordWrap;
    }

    const becameOpen = changed.has('open') && this.open && !changed.get('open');
    if (becameOpen) {
      this.localWordWrap = this.wordWrap;
      this.applyInitialRefs();
      return;
    }

    if (this.open && (changed.has('initialLeft') || changed.has('initialRight'))) {
      this.applyInitialRefs();
    }
  }

  private applyInitialRefs() {
    this.leftRef = this.initialLeft ?? null;
    this.rightRef = this.initialRight ?? null;
    this.registerCustomRef(this.leftRef);
    this.registerCustomRef(this.rightRef);
    void this.loadSide('left', this.leftRef);
    void this.loadSide('right', this.rightRef);
  }

  private registerCustomRef(ref: CompareFileRef | null) {
    if (!ref) return;
    if (this.candidates.some((c) => c.id === ref.id)) return;
    if (this.customRefs.some((c) => c.id === ref.id)) {
      this.customRefs = this.customRefs.map((c) => (c.id === ref.id ? ref : c));
      return;
    }
    this.customRefs = [...this.customRefs, ref];
  }

  private allOptions(): CompareFileRef[] {
    const out: CompareFileRef[] = [];
    const seen = new Set<string>();
    const add = (ref: CompareFileRef | null) => {
      if (!ref || seen.has(ref.id)) return;
      seen.add(ref.id);
      out.push(ref);
    };
    for (const c of this.candidates) add(c);
    for (const c of this.customRefs) add(c);
    add(this.leftRef);
    add(this.rightRef);
    return out;
  }

  private setSideError(side: 'left' | 'right', msg: string) {
    if (side === 'left') {
      this.leftError = msg;
      this.leftContent = '';
      this.leftLoading = false;
    } else {
      this.rightError = msg;
      this.rightContent = '';
      this.rightLoading = false;
    }
  }

  private byteLength(text: string): number {
    if (typeof TextEncoder !== 'undefined') {
      return new TextEncoder().encode(text).length;
    }
    return text.length * 2;
  }

  private async loadSide(side: 'left' | 'right', ref: CompareFileRef | null) {
    const fc = getTranslation(this.lang).fileCompare;
    const seq = side === 'left' ? ++this.leftSeq : ++this.rightSeq;

    if (!ref) {
      if (side === 'left') {
        this.leftContent = '';
        this.leftLanguage = 'plaintext';
        this.leftDirty = false;
        this.leftError = '';
        this.leftLoading = false;
      } else {
        this.rightContent = '';
        this.rightLanguage = 'plaintext';
        this.rightDirty = false;
        this.rightError = '';
        this.rightLoading = false;
      }
      return;
    }

    const lang = ref.language || detectCompareLanguage(ref.path || ref.label);
    if (side === 'left') {
      this.leftLoading = true;
      this.leftError = '';
      this.leftLanguage = lang;
      this.leftDirty = Boolean(ref.dirty);
    } else {
      this.rightLoading = true;
      this.rightError = '';
      this.rightLanguage = lang;
      this.rightDirty = Boolean(ref.dirty);
    }

    let result: CompareLoadResult;
    if (typeof ref.content === 'string') {
      result = {
        ok: true,
        content: ref.content,
        language: lang,
        dirty: ref.dirty,
      };
    } else if (this.resolveFile) {
      try {
        result = await this.resolveFile(ref);
      } catch (err) {
        result = { ok: false, error: err instanceof Error ? err.message : fc.loadError };
      }
    } else {
      result = { ok: false, error: fc.loadError };
    }

    if ((side === 'left' ? this.leftSeq : this.rightSeq) !== seq) return;

    if (!result.ok) {
      this.setSideError(side, result.error || fc.loadError);
      return;
    }

    if (this.byteLength(result.content) > MAX_COMPARE_BYTES) {
      this.setSideError(side, fc.tooLargeError);
      return;
    }

    if (isLikelyBinaryText(result.content)) {
      this.setSideError(side, fc.binaryError);
      return;
    }

    if (side === 'left') {
      this.leftContent = result.content;
      this.leftLanguage = result.language || lang;
      this.leftDirty = Boolean(result.dirty ?? ref.dirty);
      this.leftError = '';
      this.leftLoading = false;
    } else {
      this.rightContent = result.content;
      this.rightLanguage = result.language || lang;
      this.rightDirty = Boolean(result.dirty ?? ref.dirty);
      this.rightError = '';
      this.rightLoading = false;
    }
  }

  private handleSelect(side: 'left' | 'right', id: string) {
    const picked = id ? this.allOptions().find((o) => o.id === id) ?? null : null;
    if (side === 'left') {
      this.leftRef = picked;
    } else {
      this.rightRef = picked;
    }
    void this.loadSide(side, picked);
  }

  private async handlePickDisk(side: 'left' | 'right') {
    if (!this.webLibrary && this.pickDiskFile) {
      const ref = await this.pickDiskFile();
      if (!ref) return;
      this.registerCustomRef(ref);
      if (side === 'left') this.leftRef = ref;
      else this.rightRef = ref;
      await this.loadSide(side, ref);
      return;
    }

    const input = side === 'left' ? this.fileInputLeftRef.value : this.fileInputRightRef.value;
    input?.click();
  }

  private async handleLocalFileChange(side: 'left' | 'right', e: Event) {
    const fc = getTranslation(this.lang).fileCompare;
    const input = e.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = '';
    if (!file) return;

    if (file.size > MAX_COMPARE_BYTES) {
      const ref = buildDiskCompareRef(file.name, file.name, undefined, 'local-file');
      this.registerCustomRef(ref);
      if (side === 'left') this.leftRef = ref;
      else this.rightRef = ref;
      this.setSideError(side, fc.tooLargeError);
      return;
    }

    try {
      const text = await file.text();
      const ref = buildDiskCompareRef(file.name, file.name, text, 'local-file');
      this.registerCustomRef(ref);
      if (side === 'left') this.leftRef = ref;
      else this.rightRef = ref;
      await this.loadSide(side, ref);
    } catch (err) {
      this.setSideError(side, err instanceof Error ? err.message : fc.loadError);
    }
  }

  public swapSides() {
    const [nextLeftRef, nextRightRef] = swapComparePair(this.leftRef, this.rightRef);
    const [nextLeftContent, nextRightContent] = swapComparePair(this.leftContent, this.rightContent);
    const [nextLeftLang, nextRightLang] = swapComparePair(this.leftLanguage, this.rightLanguage);
    const [nextLeftDirty, nextRightDirty] = swapComparePair(this.leftDirty, this.rightDirty);
    const [nextLeftError, nextRightError] = swapComparePair(this.leftError, this.rightError);
    const [nextLeftLoading, nextRightLoading] = swapComparePair(this.leftLoading, this.rightLoading);

    this.leftSeq += 1;
    this.rightSeq += 1;
    this.leftRef = nextLeftRef;
    this.rightRef = nextRightRef;
    this.leftContent = nextLeftContent;
    this.rightContent = nextRightContent;
    this.leftLanguage = nextLeftLang;
    this.rightLanguage = nextRightLang;
    this.leftDirty = nextLeftDirty;
    this.rightDirty = nextRightDirty;
    this.leftError = nextLeftError;
    this.rightError = nextRightError;
    this.leftLoading = nextLeftLoading;
    this.rightLoading = nextRightLoading;
  }

  private emitClose() {
    this.dispatchEvent(new CustomEvent('file-diff-close', { bubbles: true, composed: true }));
  }

  private currentStats(): CompareStatsSummary | null {
    if (!this.leftRef || !this.rightRef) return null;
    if (this.leftLoading || this.rightLoading) return null;
    if (this.leftError || this.rightError) return null;
    return computeCompareStats(this.leftContent, this.rightContent, this.ignoreTrimWhitespace);
  }

  private renderSlot(side: 'left' | 'right', options: CompareFileRef[]) {
    const fc = getTranslation(this.lang).fileCompare;
    const selected = side === 'left' ? this.leftRef : this.rightRef;
    const dirty = side === 'left' ? this.leftDirty : this.rightDirty;
    const language = side === 'left' ? this.leftLanguage : this.rightLanguage;
    const label = side === 'left' ? fc.leftLabel : fc.rightLabel;
    const inputId = side === 'left' ? 'fdm-file-input-left' : 'fdm-file-input-right';

    return html`
      <div class="fdm-slot">
        <div class="fdm-slot-label-row">
          <label class="fdm-slot-label" for="fdm-select-${side}">${label}</label>
          <span class="fdm-slot-meta">
            ${selected && dirty ? html`<span class="fdm-dirty-mark">${fc.unsavedTag}</span>` : nothing}
            ${selected ? html`<span class="fdm-lang-tag">${language}</span>` : nothing}
          </span>
        </div>
        <div class="fdm-slot-controls">
          <select
            id="fdm-select-${side}"
            class="fdm-select"
            .value="${selected?.id ?? ''}"
            aria-label="${label}"
            @change="${(e: Event) => this.handleSelect(side, (e.target as HTMLSelectElement).value)}"
          >
            <option value="">${fc.pickPlaceholder}</option>
            ${options.map(
              (opt) => html`
                <option value="${opt.id}" ?selected="${selected?.id === opt.id}">
                  ${opt.dirty ? `● ${opt.label}` : opt.label}
                </option>
              `,
            )}
          </select>
          <button
            type="button"
            class="fdm-disk-btn"
            title="${fc.openDiskFile}"
            @click="${() => void this.handlePickDisk(side)}"
          >
            ${iconFolderOpen(14)}
            <span>${fc.openDiskFile}</span>
          </button>
          <input
            ${ref(side === 'left' ? this.fileInputLeftRef : this.fileInputRightRef)}
            id="${inputId}"
            class="fdm-hidden-input"
            type="file"
            @change="${(e: Event) => void this.handleLocalFileChange(side, e)}"
          />
        </div>
      </div>
    `;
  }

  private renderStatus(stats: CompareStatsSummary | null) {
    const fc = getTranslation(this.lang).fileCompare;
    const error = this.leftError || this.rightError;
    if (error) {
      return html`
        <div class="fdm-status is-error" role="status" aria-live="polite">
          ${iconAlertTriangle(14)}
          <span class="fdm-status-text" title="${error}">${error}</span>
        </div>
      `;
    }
    if (this.leftLoading || this.rightLoading) {
      return html`
        <div class="fdm-status" role="status" aria-live="polite">
          <span class="fdm-status-text">${fc.loading}</span>
        </div>
      `;
    }
    if (!this.leftRef || !this.rightRef) {
      return html`
        <div class="fdm-status" role="status">
          <span class="fdm-status-text">${fc.selectBothHint}</span>
        </div>
      `;
    }
    if (stats?.identical) {
      return html`
        <div class="fdm-status is-ok" role="status">
          ${iconCheck(14)}
          <span class="fdm-status-text">${fc.identical}</span>
        </div>
      `;
    }
    if (stats?.skipped) {
      return html`
        <div class="fdm-status" role="status">
          <span class="fdm-status-text">${fc.statsSkipped}</span>
        </div>
      `;
    }
    return html`<div class="fdm-status" role="status" aria-hidden="true"></div>`;
  }

  render() {
    const t = getTranslation(this.lang);
    const fc = t.fileCompare;
    const options = this.allOptions();
    const stats = this.currentStats();
    const canShowDiff = Boolean(
      this.leftRef &&
        this.rightRef &&
        !this.leftLoading &&
        !this.rightLoading &&
        !this.leftError &&
        !this.rightError,
    );
    const canNavigate = canShowDiff && Boolean(stats && !stats.identical);
    const pairTitle =
      this.leftRef && this.rightRef
        ? `${this.leftRef.label} ↔ ${this.rightRef.label}`
        : '';

    return html`
      <app-modal
        .open="${this.open}"
        caption="${fc.title}"
        size="xl"
        .headerIcon="${iconGitCompare(18)}"
        @close="${() => this.emitClose()}"
      >
        <div class="fdm-shell">
          <div class="fdm-toolbar">
            <div class="fdm-toolbar-left">
              <span class="fdm-stats" data-testid="fdm-stats">
                ${stats
                  ? stats.skipped
                    ? html`<span class="fdm-stat-muted">—</span>`
                    : html`
                        <span class="fdm-stat-add">+${stats.added}</span>
                        <span>/</span>
                        <span class="fdm-stat-del">−${stats.removed}</span>
                      `
                  : html`<span class="fdm-stat-muted">—</span>`}
              </span>

              <div class="fdm-segmented" role="tablist" aria-label="${fc.title}">
                <button
                  type="button"
                  role="tab"
                  class="fdm-seg-btn ${!this.sideBySide ? 'is-active' : ''}"
                  data-mode="diff"
                  aria-selected="${!this.sideBySide}"
                  @click="${() => {
                    this.sideBySide = false;
                  }}"
                >
                  ${t.ai.rewriteViewDiff}
                </button>
                <button
                  type="button"
                  role="tab"
                  class="fdm-seg-btn ${this.sideBySide ? 'is-active' : ''}"
                  data-mode="split"
                  aria-selected="${this.sideBySide}"
                  @click="${() => {
                    this.sideBySide = true;
                  }}"
                >
                  ${t.ai.rewriteViewSplit}
                </button>
              </div>
            </div>

            <div class="fdm-toolbar-right">
              <button
                type="button"
                class="fdm-toggle-btn ${this.ignoreTrimWhitespace ? 'is-active' : ''}"
                data-toggle="whitespace"
                aria-pressed="${this.ignoreTrimWhitespace ? 'true' : 'false'}"
                @click="${() => {
                  this.ignoreTrimWhitespace = !this.ignoreTrimWhitespace;
                }}"
              >
                ${fc.ignoreWhitespace}
              </button>

              <button
                type="button"
                class="fdm-toggle-btn ${this.localWordWrap === 'on' ? 'is-active' : ''}"
                data-toggle="wrap"
                aria-pressed="${this.localWordWrap === 'on' ? 'true' : 'false'}"
                title="${fc.wordWrap}"
                @click="${() => {
                  this.localWordWrap = this.localWordWrap === 'on' ? 'off' : 'on';
                }}"
              >
                ${iconWrapText(14)}
                <span>${fc.wordWrap}</span>
              </button>

              <button
                type="button"
                class="fdm-icon-btn"
                data-nav="prev"
                title="${fc.prevChange}"
                aria-label="${fc.prevChange}"
                ?disabled="${!canNavigate}"
                @click="${() => this.diffRef.value?.prevChange()}"
              >
                ${iconChevronUp(15)}
              </button>

              <button
                type="button"
                class="fdm-icon-btn"
                data-nav="next"
                title="${fc.nextChange}"
                aria-label="${fc.nextChange}"
                ?disabled="${!canNavigate}"
                @click="${() => this.diffRef.value?.nextChange()}"
              >
                ${iconChevronDown(15)}
              </button>
            </div>
          </div>

          <div class="fdm-pickers">
            ${this.renderSlot('left', options)}
            <div class="fdm-swap-wrap">
              <button
                type="button"
                class="fdm-icon-btn"
                data-action="swap"
                title="${fc.swap}"
                aria-label="${fc.swap}"
                @click="${() => this.swapSides()}"
              >
                ${iconArrowLeftRight(15)}
              </button>
            </div>
            ${this.renderSlot('right', options)}
          </div>

          ${this.renderStatus(stats)}

          <div class="fdm-editor-wrap">
            ${canShowDiff
              ? html`
                  <app-monaco-diff
                    ${ref(this.diffRef)}
                    .original="${this.leftContent}"
                    .modified="${this.rightContent}"
                    .originalLanguage="${this.leftLanguage}"
                    .modifiedLanguage="${this.rightLanguage}"
                    .sideBySide="${this.sideBySide}"
                    .ignoreTrimWhitespace="${this.ignoreTrimWhitespace}"
                    .wordWrap="${this.localWordWrap}"
                    .theme="${this.theme}"
                    font-size="${this.fontSize}"
                  ></app-monaco-diff>
                `
              : html`
                  <div class="fdm-placeholder">
                    ${this.leftError || this.rightError
                      ? this.leftError || this.rightError
                      : this.leftLoading || this.rightLoading
                        ? fc.loading
                        : fc.selectBothHint}
                  </div>
                `}
          </div>
        </div>

        <div slot="footer" style="display:flex;align-items:center;gap:0.75rem;width:100%;">
          <span class="fdm-footer-meta" title="${pairTitle}">${pairTitle}</span>
          <app-button variant="ghost" size="sm" @click="${() => this.emitClose()}">
            ${fc.close}
          </app-button>
        </div>
      </app-modal>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'viewer-file-diff-modal': ViewerFileDiffModal;
  }
}
