import { LitElement, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { createRef, ref } from 'lit/directives/ref.js';
import { getTranslation } from '../../../i18n';
import { store } from '../../../state/store';
import { SupportedLang } from '../../../types';
import type { AnnotationCategory } from '../../../domain/annotations';
import {
  loadScratchpadDraft,
  saveScratchpadDraft,
  type ScratchpadTarget,
} from '../../../domain/scratchpad';
import {
  iconCheck,
  iconColumns,
  iconDockBottom,
  iconEraser,
  iconGrid,
  iconHelpCircle,
  iconMessageSquare,
  iconNotebookPen,
  iconPanelRight,
  iconPenTool,
  iconRotateCcw,
  iconStar,
  iconTrash,
  iconX,
} from '../../common/icons';
import '../../common/app-markdown/app-markdown';
import styles from './viewer-scratchpad.css';

interface NormalizedPoint {
  x: number;
  y: number;
}

interface SketchStroke {
  tool: 'pen' | 'eraser';
  colorIndex: number;
  width: number;
  points: NormalizedPoint[];
}

export interface ScratchpadSaveDetail {
  targetLine: number;
  targetSnippet: string;
  category: AnnotationCategory;
  markdown: string;
}

const FIXED_INKS = ['#10b981', '#f59e0b', '#ec4899'];

const LATEX_HELPERS = [
  { label: '$…$', prefix: '$', suffix: '$', placeholder: 'x^2' },
  { label: '$$', prefix: '\n$$\n', suffix: '\n$$\n', placeholder: '\\int_a^b f(x)\\,dx' },
  { label: '\\frac', prefix: '\\frac{', suffix: '}{b}', placeholder: 'a' },
  { label: '\\lim', prefix: '\\lim_{x \\to ', suffix: '} ', placeholder: '0' },
  { label: '\\sum', prefix: '\\sum_{n=1}^{\\infty} ', suffix: '', placeholder: 'a_n' },
  { label: '\\int', prefix: '\\int_{a}^{b} ', suffix: '\\,dx', placeholder: 'f(x)' },
  { label: '\\forall', prefix: '\\forall ', suffix: '', placeholder: '' },
  { label: 'ℝ', prefix: '\\mathbb{R}', suffix: '', placeholder: '' },
  { label: '→', prefix: ' \\to ', suffix: '', placeholder: '' },
];

@customElement('viewer-scratchpad')
export class ViewerScratchpad extends LitElement {
  static styles = styles;

  @property({ attribute: false }) docKey: string | null = null;
  @property({ attribute: false }) targets: ScratchpadTarget[] = [];
  @property({ type: Number }) suggestedLine: number | null = null;
  @property({ type: String, reflect: true }) dock: 'side' | 'bottom' = 'side';
  @property({ type: Boolean }) mobile = false;
  @property({ type: Boolean }) disabled = false;

  @state() private currentLang: SupportedLang = store.customization.language;
  @state() private tabMode: 'latex' | 'draw' | 'both' = 'latex';
  @state() private draftText = '';
  @state() private selectedLine: number | null = null;
  @state() private manualTargetChosen = false;
  @state() private category: AnnotationCategory = 'note';
  @state() private drawTool: 'pen' | 'eraser' = 'pen';
  @state() private strokeWidth = 2.5;
  @state() private inkIndex = 0;
  @state() private showGrid = true;
  @state() private strokes: SketchStroke[] = [];
  @state() private savedFlash = false;

  private textareaRef = createRef<HTMLTextAreaElement>();
  private canvasRef = createRef<HTMLCanvasElement>();
  private canvasWrapRef = createRef<HTMLDivElement>();
  private resizeObserver: ResizeObserver | null = null;
  private themeObserver: MutationObserver | null = null;
  private unsubscribeStore?: () => void;
  private activeStroke: SketchStroke | null = null;
  private activePointerId: number | null = null;
  private draftSaveTimer: number | null = null;
  private flashTimer: number | null = null;
  private drawRaf: number | null = null;

  connectedCallback() {
    super.connectedCallback();
    this.unsubscribeStore = store.subscribe(() => {
      this.currentLang = store.customization.language;
      this.scheduleRedraw();
    });
    this.themeObserver = new MutationObserver(() => this.scheduleRedraw());
    this.themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme', 'class', 'style'],
    });
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.unsubscribeStore?.();
    this.themeObserver?.disconnect();
    this.themeObserver = null;
    this.resizeObserver?.disconnect();
    this.resizeObserver = null;
    if (this.draftSaveTimer !== null) window.clearTimeout(this.draftSaveTimer);
    if (this.flashTimer !== null) window.clearTimeout(this.flashTimer);
    if (this.drawRaf !== null) cancelAnimationFrame(this.drawRaf);
  }

  protected willUpdate(changed: Map<string, unknown>) {
    if (changed.has('docKey')) {
      this.draftText = loadScratchpadDraft(this.docKey);
      this.manualTargetChosen = false;
      this.selectedLine = null;
      this.strokes = [];
      this.savedFlash = false;
    }
    if (changed.has('targets') || changed.has('suggestedLine') || changed.has('docKey')) {
      const validLines = new Set(this.targets.map((t) => t.blockLine));
      if (!this.manualTargetChosen || (this.selectedLine !== null && !validLines.has(this.selectedLine))) {
        if (this.suggestedLine !== null && validLines.has(this.suggestedLine)) {
          this.selectedLine = this.suggestedLine;
        } else {
          this.selectedLine = this.targets[0]?.blockLine ?? null;
        }
      }
    }
  }

  protected updated(changed: Map<string, unknown>) {
    if (changed.has('tabMode')) {
      this.bindCanvasObserver();
      this.scheduleRedraw();
    } else if (changed.has('strokes') || changed.has('showGrid') || changed.has('dock')) {
      this.scheduleRedraw();
    }
  }

  protected firstUpdated() {
    this.bindCanvasObserver();
    this.scheduleRedraw();
  }

  private bindCanvasObserver() {
    this.resizeObserver?.disconnect();
    this.resizeObserver = null;
    const wrap = this.canvasWrapRef.value;
    if (wrap && typeof ResizeObserver !== 'undefined') {
      this.resizeObserver = new ResizeObserver(() => this.scheduleRedraw());
      this.resizeObserver.observe(wrap);
    }
  }

  private scheduleDraftPersist(text: string) {
    if (this.draftSaveTimer !== null) window.clearTimeout(this.draftSaveTimer);
    const key = this.docKey;
    this.draftSaveTimer = window.setTimeout(() => {
      this.draftSaveTimer = null;
      saveScratchpadDraft(key, text);
    }, 250);
  }

  private insertLatexSnippet(prefix: string, suffix: string, placeholder: string) {
    const ta = this.textareaRef.value;
    if (!ta) {
      this.draftText = `${this.draftText}${prefix}${placeholder}${suffix}`;
      this.scheduleDraftPersist(this.draftText);
      return;
    }
    const start = ta.selectionStart ?? ta.value.length;
    const end = ta.selectionEnd ?? ta.value.length;
    const selected = ta.value.slice(start, end) || placeholder;
    const next = `${ta.value.slice(0, start)}${prefix}${selected}${suffix}${ta.value.slice(end)}`;
    this.draftText = next;
    this.scheduleDraftPersist(next);
    requestAnimationFrame(() => {
      ta.focus();
      const pos = start + prefix.length;
      ta.setSelectionRange(pos, pos + selected.length);
    });
  }

  private resolveThemeColors() {
    const cs = getComputedStyle(this);
    const bgCanvas = cs.getPropertyValue('--bg-canvas').trim() || '#0b1120';
    const bgSurface = cs.getPropertyValue('--bg-surface').trim() || '#111827';
    const textPrimary = cs.getPropertyValue('--text-primary').trim() || '#f8fafc';
    const accent = cs.getPropertyValue('--accent-primary').trim() || '#6366f1';
    const borderSubtle = cs.getPropertyValue('--border-subtle').trim() || '#334155';
    return {
      bgCanvas,
      bgSurface,
      borderSubtle,
      inks: [textPrimary, accent, ...FIXED_INKS],
    };
  }

  private scheduleRedraw() {
    if (this.drawRaf !== null) return;
    this.drawRaf = requestAnimationFrame(() => {
      this.drawRaf = null;
      this.drawCanvas();
    });
  }

  private renderStrokesOnContext(
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number,
    bgColor: string,
    inks: string[],
    withGrid: boolean,
    gridColor: string
  ) {
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, width, height);

    if (withGrid) {
      const step = 22;
      ctx.save();
      ctx.strokeStyle = gridColor;
      ctx.globalAlpha = 0.32;
      ctx.lineWidth = 1;
      for (let x = step; x < width; x += step) {
        ctx.beginPath();
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, height);
        ctx.stroke();
      }
      for (let y = step; y < height; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(width, y + 0.5);
        ctx.stroke();
      }
      ctx.restore();
    }

    for (const stroke of this.strokes) {
      if (stroke.points.length === 0) continue;
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle =
        stroke.tool === 'eraser' ? bgColor : inks[stroke.colorIndex] ?? inks[0];
      ctx.lineWidth = stroke.tool === 'eraser' ? stroke.width * 3.2 : stroke.width;

      if (stroke.points.length === 1) {
        const p = stroke.points[0];
        ctx.fillStyle = ctx.strokeStyle;
        ctx.beginPath();
        ctx.arc(p.x * width, p.y * height, ctx.lineWidth / 2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.moveTo(stroke.points[0].x * width, stroke.points[0].y * height);
        for (let i = 1; i < stroke.points.length; i++) {
          ctx.lineTo(stroke.points[i].x * width, stroke.points[i].y * height);
        }
        ctx.stroke();
      }
      ctx.restore();
    }
  }

  private drawCanvas() {
    const canvas = this.canvasRef.value;
    const wrap = this.canvasWrapRef.value;
    if (!canvas || !wrap) return;
    const width = Math.max(160, Math.round(wrap.clientWidth));
    const height = Math.max(140, Math.round(wrap.clientHeight));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const { bgCanvas, borderSubtle, inks } = this.resolveThemeColors();
    ctx.save();
    ctx.scale(dpr, dpr);
    this.renderStrokesOnContext(ctx, width, height, bgCanvas, inks, this.showGrid, borderSubtle);
    ctx.restore();
  }

  private pointerToNorm(e: PointerEvent): NormalizedPoint | null {
    const canvas = this.canvasRef.value;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;
    return {
      x: Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width)),
      y: Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height)),
    };
  }

  private handleCanvasPointerDown(e: PointerEvent) {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    const pt = this.pointerToNorm(e);
    const canvas = this.canvasRef.value;
    if (!pt || !canvas) return;
    canvas.setPointerCapture(e.pointerId);
    this.activePointerId = e.pointerId;
    const stroke: SketchStroke = {
      tool: this.drawTool,
      colorIndex: this.inkIndex,
      width: this.strokeWidth,
      points: [pt],
    };
    this.activeStroke = stroke;
    this.strokes = [...this.strokes, stroke];
    this.scheduleRedraw();
  }

  private handleCanvasPointerMove(e: PointerEvent) {
    if (!this.activeStroke || this.activePointerId !== e.pointerId) return;
    const pt = this.pointerToNorm(e);
    if (!pt) return;
    const last = this.activeStroke.points[this.activeStroke.points.length - 1];
    if (last && Math.hypot(pt.x - last.x, pt.y - last.y) < 0.0025) return;
    this.activeStroke.points.push(pt);
    this.scheduleRedraw();
  }

  private handleCanvasPointerUp(e: PointerEvent) {
    if (this.activePointerId !== e.pointerId) return;
    const canvas = this.canvasRef.value;
    if (canvas?.hasPointerCapture(e.pointerId)) {
      canvas.releasePointerCapture(e.pointerId);
    }
    this.activePointerId = null;
    this.activeStroke = null;
  }

  private undoStroke() {
    if (this.strokes.length === 0) return;
    this.strokes = this.strokes.slice(0, -1);
    this.scheduleRedraw();
  }

  private clearDrawing() {
    this.strokes = [];
    this.scheduleRedraw();
  }

  private exportDrawingDataUrl(): string | null {
    if (!this.strokes.some((s) => s.tool === 'pen' && s.points.length > 0)) {
      return null;
    }
    const wrap = this.canvasWrapRef.value;
    const w = Math.max(480, Math.round((wrap?.clientWidth || 440) * 1.5));
    const h = Math.max(260, Math.round((wrap?.clientHeight || 240) * 1.5));
    const offscreen = document.createElement('canvas');
    offscreen.width = w;
    offscreen.height = h;
    const ctx = offscreen.getContext('2d');
    if (!ctx) return null;
    const { bgSurface, borderSubtle, inks } = this.resolveThemeColors();
    this.renderStrokesOnContext(ctx, w, h, bgSurface, inks, false, borderSubtle);
    return offscreen.toDataURL('image/png');
  }

  private handleSaveToNotes() {
    if (this.disabled) return;
    const t = getTranslation(this.currentLang).scratchpad;
    const textPart = this.draftText.trim();
    const imgUrl = this.exportDrawingDataUrl();
    if (!textPart && !imgUrl) return;

    const parts: string[] = [];
    if (textPart) parts.push(textPart);
    if (imgUrl) parts.push(`![${t.sketchAlt}](${imgUrl})`);
    const markdown = parts.join('\n\n');

    const chosen =
      this.targets.find((item) => item.blockLine === this.selectedLine) ??
      this.targets[0];
    const targetLine = chosen?.blockLine ?? 1;
    const targetSnippet = chosen?.snippet ?? '';

    this.dispatchEvent(
      new CustomEvent<ScratchpadSaveDetail>('save-to-notes', {
        detail: {
          targetLine,
          targetSnippet,
          category: this.category,
          markdown,
        },
        bubbles: true,
        composed: true,
      })
    );

    this.savedFlash = true;
    if (this.flashTimer !== null) window.clearTimeout(this.flashTimer);
    this.flashTimer = window.setTimeout(() => {
      this.savedFlash = false;
      this.flashTimer = null;
    }, 1800);
  }

  private clearAll() {
    this.draftText = '';
    saveScratchpadDraft(this.docKey, '');
    this.strokes = [];
    this.scheduleRedraw();
  }

  render() {
    const tr = getTranslation(this.currentLang);
    const s = tr.scratchpad;
    const md = tr.markdown;
    const hasPenInk = this.strokes.some((st) => st.tool === 'pen');
    const canSave = !this.disabled && (Boolean(this.draftText.trim()) || hasPenInk);
    const { inks } = this.resolveThemeColors();

    return html`
      <header class="sp-header">
        <div class="sp-heading">
          <div class="sp-title-row">
            ${iconNotebookPen(15)}
            <span>${s.title}</span>
          </div>
          <p class="sp-subtitle">${s.subtitle}</p>
        </div>
        <div class="sp-header-actions">
          ${!this.mobile
            ? html`
                <button
                  type="button"
                  class="sp-icon-btn"
                  title="${this.dock === 'side' ? s.dockBottom : s.dockSide}"
                  aria-label="${this.dock === 'side' ? s.dockBottom : s.dockSide}"
                  @click="${() =>
                    this.dispatchEvent(new CustomEvent('toggle-dock', { bubbles: true, composed: true }))}"
                >
                  ${this.dock === 'side' ? iconDockBottom(15) : iconPanelRight(15)}
                </button>
              `
            : ''}
          <button
            type="button"
            class="sp-icon-btn"
            title="${tr.common.close}"
            aria-label="${tr.common.close}"
            @click="${() => this.dispatchEvent(new CustomEvent('close', { bubbles: true, composed: true }))}"
          >
            ${iconX(15)}
          </button>
        </div>
      </header>

      <div class="sp-mode-bar">
        <div class="sp-tabs" role="tablist" aria-label="${s.title}">
          <button
            type="button"
            role="tab"
            class="sp-tab-btn ${this.tabMode === 'latex' ? 'is-active' : ''}"
            aria-selected="${this.tabMode === 'latex' ? 'true' : 'false'}"
            @click="${() => (this.tabMode = 'latex')}"
          >
            <span>${s.tabLatex}</span>
          </button>
          <button
            type="button"
            role="tab"
            class="sp-tab-btn ${this.tabMode === 'draw' ? 'is-active' : ''}"
            aria-selected="${this.tabMode === 'draw' ? 'true' : 'false'}"
            @click="${() => (this.tabMode = 'draw')}"
          >
            ${iconPenTool(12)}
            <span>${s.tabDraw}</span>
          </button>
          <button
            type="button"
            role="tab"
            class="sp-tab-btn ${this.tabMode === 'both' ? 'is-active' : ''}"
            aria-selected="${this.tabMode === 'both' ? 'true' : 'false'}"
            @click="${() => (this.tabMode = 'both')}"
          >
            ${iconColumns(12)}
            <span>${s.tabBoth}</span>
          </button>
        </div>
      </div>

      <div class="sp-body ${this.tabMode === 'both' ? 'is-both' : ''}">
        ${this.tabMode !== 'draw'
          ? html`
              <section class="sp-latex-pane" aria-label="${s.tabLatex}">
                <div class="sp-snippets">
                  ${LATEX_HELPERS.map(
                    (snip) => html`
                      <button
                        type="button"
                        class="sp-snip-btn"
                        @click="${() => this.insertLatexSnippet(snip.prefix, snip.suffix, snip.placeholder)}"
                      >
                        ${snip.label}
                      </button>
                    `
                  )}
                </div>
                <textarea
                  ${ref(this.textareaRef)}
                  class="sp-textarea"
                  .value="${this.draftText}"
                  placeholder="${s.latexPlaceholder}"
                  @input="${(e: InputEvent) => {
                    const val = (e.target as HTMLTextAreaElement).value;
                    this.draftText = val;
                    this.scheduleDraftPersist(val);
                  }}"
                ></textarea>
                <div class="sp-preview-box">
                  ${this.draftText.trim()
                    ? html`<app-markdown .content="${this.draftText}"></app-markdown>`
                    : html`<div class="sp-preview-empty">${s.previewEmpty}</div>`}
                </div>
              </section>
            `
          : ''}

        ${this.tabMode !== 'latex'
          ? html`
              <section class="sp-draw-pane" aria-label="${s.tabDraw}">
                <div class="sp-draw-tools">
                  <div class="sp-tool-group">
                    <button
                      type="button"
                      class="sp-icon-btn ${this.drawTool === 'pen' ? 'is-active' : ''}"
                      title="${s.penTool}"
                      aria-label="${s.penTool}"
                      @click="${() => (this.drawTool = 'pen')}"
                    >
                      ${iconPenTool(14)}
                    </button>
                    <button
                      type="button"
                      class="sp-icon-btn ${this.drawTool === 'eraser' ? 'is-active' : ''}"
                      title="${s.eraserTool}"
                      aria-label="${s.eraserTool}"
                      @click="${() => (this.drawTool = 'eraser')}"
                    >
                      ${iconEraser(14)}
                    </button>
                    <button
                      type="button"
                      class="sp-icon-btn ${this.showGrid ? 'is-active' : ''}"
                      title="${s.gridToggle}"
                      aria-label="${s.gridToggle}"
                      @click="${() => (this.showGrid = !this.showGrid)}"
                    >
                      ${iconGrid(14)}
                    </button>
                  </div>

                  <div class="sp-tool-group">
                    ${inks.slice(0, 4).map(
                      (color, idx) => html`
                        <button
                          type="button"
                          class="sp-color-dot ${this.drawTool === 'pen' && this.inkIndex === idx ? 'is-active' : ''}"
                          style="background: ${color};"
                          aria-label="${s.inkColor} ${idx + 1}"
                          @click="${() => {
                            this.inkIndex = idx;
                            this.drawTool = 'pen';
                          }}"
                        ></button>
                      `
                    )}
                  </div>

                  <div class="sp-tool-group">
                    ${([
                      { w: 2, label: 'S' },
                      { w: 4, label: 'M' },
                      { w: 7, label: 'L' },
                    ] as const).map(
                      (sz) => html`
                        <button
                          type="button"
                          class="sp-size-btn ${Math.abs(this.strokeWidth - sz.w) < 1 ? 'is-active' : ''}"
                          @click="${() => (this.strokeWidth = sz.w)}"
                        >
                          ${sz.label}
                        </button>
                      `
                    )}
                    <button
                      type="button"
                      class="sp-icon-btn"
                      title="${s.undoStroke}"
                      aria-label="${s.undoStroke}"
                      ?disabled="${this.strokes.length === 0}"
                      @click="${() => this.undoStroke()}"
                    >
                      ${iconRotateCcw(14)}
                    </button>
                    <button
                      type="button"
                      class="sp-icon-btn"
                      title="${s.clearCanvas}"
                      aria-label="${s.clearCanvas}"
                      ?disabled="${this.strokes.length === 0}"
                      @click="${() => this.clearDrawing()}"
                    >
                      ${iconTrash(14)}
                    </button>
                  </div>
                </div>

                <div ${ref(this.canvasWrapRef)} class="sp-canvas-wrap">
                  <canvas
                    ${ref(this.canvasRef)}
                    class="sp-canvas"
                    @pointerdown="${(e: PointerEvent) => this.handleCanvasPointerDown(e)}"
                    @pointermove="${(e: PointerEvent) => this.handleCanvasPointerMove(e)}"
                    @pointerup="${(e: PointerEvent) => this.handleCanvasPointerUp(e)}"
                    @pointercancel="${(e: PointerEvent) => this.handleCanvasPointerUp(e)}"
                  ></canvas>
                </div>
              </section>
            `
          : ''}
      </div>

      <footer class="sp-footer">
        <div class="sp-target-row">
          <label class="sp-target-label" for="sp-target-sel">${s.targetLabel}</label>
          <select
            id="sp-target-sel"
            class="sp-target-select"
            ?disabled="${this.disabled || this.targets.length === 0}"
            .value="${this.selectedLine !== null ? String(this.selectedLine) : ''}"
            @change="${(e: Event) => {
              const val = Number((e.target as HTMLSelectElement).value);
              if (Number.isFinite(val)) {
                this.selectedLine = val;
                this.manualTargetChosen = true;
              }
            }}"
          >
            ${this.targets.length === 0
              ? html`<option value="">${s.noTargets}</option>`
              : this.targets.map(
                  (tgt) => html`
                    <option
                      value="${tgt.blockLine}"
                      ?selected="${tgt.blockLine === this.selectedLine}"
                    >
                      ${tgt.label}
                    </option>
                  `
                )}
          </select>
        </div>

        <div class="sp-save-row">
          <div class="sp-cat-group" role="group" aria-label="${tr.viewer.annotationCategoryLabel}">
            ${(['note', 'important', 'question'] as const).map((cat) => {
              const label =
                cat === 'important'
                  ? md.categoryImportant
                  : cat === 'question'
                    ? md.categoryQuestion
                    : md.categoryNote;
              const icon =
                cat === 'important'
                  ? iconStar(11)
                  : cat === 'question'
                    ? iconHelpCircle(11)
                    : iconMessageSquare(11);
              return html`
                <button
                  type="button"
                  class="sp-cat-btn ${this.category === cat ? 'is-active' : ''}"
                  @click="${() => (this.category = cat)}"
                >
                  ${icon}
                  <span>${label}</span>
                </button>
              `;
            })}
          </div>

          <div class="sp-save-actions">
            <button
              type="button"
              class="sp-clear-btn"
              ?disabled="${!this.draftText.trim() && this.strokes.length === 0}"
              @click="${() => this.clearAll()}"
            >
              ${tr.common.clear}
            </button>
            <button
              type="button"
              class="sp-save-btn"
              ?disabled="${!canSave}"
              @click="${() => this.handleSaveToNotes()}"
            >
              ${iconCheck(14)}
              <span>${this.savedFlash ? s.savedNotice : s.saveToNotes}</span>
            </button>
          </div>
        </div>
      </footer>
    `;
  }
}
