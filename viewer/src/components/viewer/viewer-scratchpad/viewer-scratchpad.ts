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
  type CanvasElement,
  type DrawTool,
  type NormalizedPoint,
  type ShapeElement,
  type StrokeElement,
  formatShapeTelemetry,
  hasDrawableContent,
  isShapeTool,
  renderCanvasElements,
  snapPointToGrid,
  translateShapeElement,
} from '../../../domain/scratchpad-draw';
import {
  iconArrowUpRight,
  iconAxes,
  iconCheck,
  iconColumns,
  iconDashedLine,
  iconDockBottom,
  iconEllipse,
  iconEraser,
  iconGrid,
  iconHelpCircle,
  iconLineSegment,
  iconMessageSquare,
  iconNotebookPen,
  iconPanelRight,
  iconPenTool,
  iconRotateCcw,
  iconSigma,
  iconSnapGrid,
  iconSquare,
  iconStar,
  iconTrash,
  iconTriangle,
  iconX,
} from '../../common/icons';
import '../../common/app-markdown/app-markdown';
import '../../common/app-select/app-select';
import type { SelectChangeDetail } from '../../common/app-select/app-select';
import '../viewer-latex-builder/viewer-latex-builder';
import type { LatexInsertDetail } from '../viewer-latex-builder/viewer-latex-builder';
import { stripMathDelimiters } from '../viewer-latex-builder/latex-catalog';
import styles from './viewer-scratchpad.css';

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
  @state() private drawTool: DrawTool = 'pen';
  @state() private strokeWidth = 2.5;
  @state() private dashedLine = false;
  @state() private inkIndex = 0;
  @state() private showGrid = true;
  @state() private snapToGrid = false;
  @state() private elements: CanvasElement[] = [];
  @state() private shapeHud = '';
  @state() private savedFlash = false;
  @state() private formulaBuilder: { latex: string; displayMode: boolean } | null = null;

  private textareaRef = createRef<HTMLTextAreaElement>();
  private canvasRef = createRef<HTMLCanvasElement>();
  private canvasWrapRef = createRef<HTMLDivElement>();
  private resizeObserver: ResizeObserver | null = null;
  private themeObserver: MutationObserver | null = null;
  private unsubscribeStore?: () => void;
  private activeStroke: StrokeElement | null = null;
  private activeShapePreview: ShapeElement | null = null;
  private activePointerId: number | null = null;
  private lastShapePointer: NormalizedPoint | null = null;
  private canvasWidth = 440;
  private canvasHeight = 240;
  private draftSaveTimer: number | null = null;
  private flashTimer: number | null = null;
  private drawRaf: number | null = null;

  private readonly handleWindowKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && (this.activeShapePreview || this.activeStroke)) {
      e.preventDefault();
      e.stopPropagation();
      this.cancelActiveDrawing();
      return;
    }
    if (e.key === 'Alt' && this.activeShapePreview) {
      e.preventDefault();
    }
    this.syncShiftPreview(e);
  };

  private readonly handleWindowKeyUp = (e: KeyboardEvent) => {
    if (e.key === 'Alt' && this.activeShapePreview) {
      e.preventDefault();
    }
    this.syncShiftPreview(e);
  };

  public focusInput() {
    window.setTimeout(() => {
      this.textareaRef.value?.focus();
    }, 30);
  }

  public appendLatexText(markdown: string) {
    const clean = String(markdown || '').trim();
    if (!clean) return;
    if (this.tabMode === 'draw') {
      this.tabMode = 'both';
    }
    const existing = this.draftText.trimEnd();
    const next = existing ? `${existing}\n\n${clean}` : clean;
    this.draftText = next;
    saveScratchpadDraft(this.docKey, next);
    void this.updateComplete.then(() => {
      const ta = this.textareaRef.value;
      if (ta) {
        ta.focus();
        ta.scrollTop = ta.scrollHeight;
      }
    });
  }

  private syncShiftPreview(e: KeyboardEvent) {
    if (e.key !== 'Shift' || !this.activeShapePreview) return;
    if (this.activeShapePreview.constrain === e.shiftKey) return;
    this.activeShapePreview = {
      ...this.activeShapePreview,
      constrain: e.shiftKey,
    };
    this.shapeHud = formatShapeTelemetry(
      this.activeShapePreview,
      this.canvasWidth,
      this.canvasHeight
    );
    this.scheduleRedraw();
  }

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
    window.addEventListener('keydown', this.handleWindowKeyDown, { capture: true });
    window.addEventListener('keyup', this.handleWindowKeyUp);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.unsubscribeStore?.();
    this.themeObserver?.disconnect();
    this.themeObserver = null;
    this.resizeObserver?.disconnect();
    this.resizeObserver = null;
    window.removeEventListener('keydown', this.handleWindowKeyDown, { capture: true });
    window.removeEventListener('keyup', this.handleWindowKeyUp);
    if (this.draftSaveTimer !== null) window.clearTimeout(this.draftSaveTimer);
    if (this.flashTimer !== null) window.clearTimeout(this.flashTimer);
    if (this.drawRaf !== null) cancelAnimationFrame(this.drawRaf);
  }

  protected willUpdate(changed: Map<string, unknown>) {
    if (changed.has('docKey')) {
      this.draftText = loadScratchpadDraft(this.docKey);
      this.manualTargetChosen = false;
      this.selectedLine = null;
      this.elements = [];
      this.activeStroke = null;
      this.activeShapePreview = null;
      this.activePointerId = null;
      this.lastShapePointer = null;
      this.shapeHud = '';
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
    } else if (changed.has('elements') || changed.has('showGrid') || changed.has('dock')) {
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

  // the shared builder modal owns the LaTeX editing; the result lands in the
  // scratch textarea at the caret (replacing the selection), same pattern as
  // the whiteboard formula editor
  private openFormulaBuilder() {
    const ta = this.textareaRef.value;
    const selected = ta ? ta.value.slice(ta.selectionStart ?? 0, ta.selectionEnd ?? 0) : '';
    const stripped = stripMathDelimiters(selected);
    this.formulaBuilder = {
      latex: stripped.latex,
      displayMode: stripped.displayMode ?? true,
    };
  }

  private applyFormulaBuilder(detail: LatexInsertDetail) {
    this.formulaBuilder = null;
    this.insertLatexFormula(detail.latex, detail.displayMode);
  }

  public insertLatexFormula(latex: string, displayMode: boolean) {
    const content = String(latex || '').trim();
    if (!content) return;
    const ta = this.textareaRef.value;
    if (!ta) {
      this.appendLatexText(displayMode ? `$$\n${content}\n$$` : `$${content}$`);
      return;
    }
    const wrapped = displayMode ? `\n$$\n${content}\n$$\n` : `$${content}$`;
    const start = ta.selectionStart ?? ta.value.length;
    const end = ta.selectionEnd ?? ta.value.length;
    const next = `${ta.value.slice(0, start)}${wrapped}${ta.value.slice(end)}`;
    this.draftText = next;
    this.scheduleDraftPersist(next);
    requestAnimationFrame(() => {
      ta.focus();
      const pos = start + wrapped.length;
      ta.setSelectionRange(pos, pos);
    });
  }

  private resolveThemeColors() {
    // defaults double as the fallback for environments where custom
    // properties cannot be resolved (e.g. happy-dom in UI tests)
    let bgCanvas = '#0b1120';
    let bgSurface = '#111827';
    let textPrimary = '#f8fafc';
    let accent = '#6366f1';
    let borderSubtle = '#334155';
    try {
      const cs = getComputedStyle(this);
      bgCanvas = cs.getPropertyValue('--bg-canvas').trim() || bgCanvas;
      bgSurface = cs.getPropertyValue('--bg-surface').trim() || bgSurface;
      textPrimary = cs.getPropertyValue('--text-primary').trim() || textPrimary;
      accent = cs.getPropertyValue('--accent-primary').trim() || accent;
      borderSubtle = cs.getPropertyValue('--border-subtle').trim() || borderSubtle;
    } catch {
      // keep defaults
    }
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

  private drawCanvas() {
    const canvas = this.canvasRef.value;
    const wrap = this.canvasWrapRef.value;
    if (!canvas || !wrap) return;
    const width = Math.max(160, Math.round(wrap.clientWidth));
    const height = Math.max(140, Math.round(wrap.clientHeight));
    this.canvasWidth = width;
    this.canvasHeight = height;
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
    renderCanvasElements(ctx, {
      width,
      height,
      bgColor: bgCanvas,
      inks,
      withGrid: this.showGrid,
      gridColor: borderSubtle,
      elements: this.elements,
      previewElement: this.activeShapePreview,
    });
    ctx.restore();
  }

  private pointerToNorm(e: PointerEvent): NormalizedPoint | null {
    const canvas = this.canvasRef.value;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;
    this.canvasWidth = rect.width;
    this.canvasHeight = rect.height;
    return {
      x: Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width)),
      y: Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height)),
    };
  }

  private resolvePoint(e: PointerEvent): NormalizedPoint | null {
    const pt = this.pointerToNorm(e);
    if (!pt) return null;
    if (this.snapToGrid && isShapeTool(this.drawTool)) {
      return snapPointToGrid(pt, this.canvasWidth, this.canvasHeight);
    }
    return pt;
  }

  private cancelActiveDrawing() {
    const canvas = this.canvasRef.value;
    if (this.activePointerId !== null && canvas?.hasPointerCapture(this.activePointerId)) {
      canvas.releasePointerCapture(this.activePointerId);
    }
    this.activePointerId = null;
    this.lastShapePointer = null;

    if (this.activeShapePreview) {
      this.activeShapePreview = null;
      this.shapeHud = '';
    }
    if (this.activeStroke) {
      const target = this.activeStroke;
      this.activeStroke = null;
      this.elements = this.elements.filter((el) => el !== target);
    }
    this.scheduleRedraw();
  }

  private handleCanvasPointerDown(e: PointerEvent) {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    const rawPt = this.pointerToNorm(e);
    const pt = this.resolvePoint(e);
    const canvas = this.canvasRef.value;
    if (!rawPt || !pt || !canvas) return;
    canvas.setPointerCapture(e.pointerId);
    this.activePointerId = e.pointerId;

    if (isShapeTool(this.drawTool)) {
      this.lastShapePointer = rawPt;
      const preview: ShapeElement = {
        kind: 'shape',
        shape: this.drawTool,
        colorIndex: this.inkIndex,
        width: this.strokeWidth,
        start: pt,
        end: pt,
        constrain: e.shiftKey,
        dashed: this.dashedLine,
        baseOffset: 0,
      };
      this.activeShapePreview = preview;
      this.shapeHud = formatShapeTelemetry(preview, this.canvasWidth, this.canvasHeight);
      this.scheduleRedraw();
      return;
    }

    const stroke: StrokeElement = {
      kind: 'stroke',
      tool: this.drawTool,
      colorIndex: this.inkIndex,
      width: this.strokeWidth,
      dashed: this.drawTool === 'pen' ? this.dashedLine : false,
      points: [pt],
    };
    this.activeStroke = stroke;
    this.elements = [...this.elements, stroke];
    this.scheduleRedraw();
  }

  private handleCanvasPointerMove(e: PointerEvent) {
    if (this.activePointerId !== e.pointerId) return;

    if (this.activeShapePreview) {
      const rawPt = this.pointerToNorm(e);
      const pt = this.resolvePoint(e);
      if (!rawPt || !pt) return;

      const cur = this.activeShapePreview;
      const spanPx = Math.abs(cur.end.x - cur.start.x) * this.canvasWidth;
      const heightPx = Math.abs(cur.end.y - cur.start.y) * this.canvasHeight;
      const canSlideTriangleBase =
        cur.shape === 'triangle' &&
        e.ctrlKey &&
        (spanPx >= 6 || (Boolean(cur.constrain) && heightPx >= 6));

      if (e.altKey) {
        const dx = this.lastShapePointer ? rawPt.x - this.lastShapePointer.x : 0;
        const dy = this.lastShapePointer ? rawPt.y - this.lastShapePointer.y : 0;
        this.activeShapePreview = translateShapeElement(
          { ...cur, constrain: e.shiftKey },
          dx,
          dy
        );
      } else if (canSlideTriangleBase) {
        const dx = this.lastShapePointer ? rawPt.x - this.lastShapePointer.x : 0;
        this.activeShapePreview = {
          ...cur,
          constrain: e.shiftKey,
          baseOffset: (cur.baseOffset ?? 0) + dx,
        };
      } else {
        this.activeShapePreview = {
          ...cur,
          end: pt,
          constrain: e.shiftKey,
        };
      }

      this.lastShapePointer = rawPt;
      this.shapeHud = formatShapeTelemetry(
        this.activeShapePreview,
        this.canvasWidth,
        this.canvasHeight
      );
      this.scheduleRedraw();
      return;
    }

    if (!this.activeStroke) return;
    const pt = this.pointerToNorm(e);
    if (!pt) return;
    const last = this.activeStroke.points[this.activeStroke.points.length - 1];
    if (last && Math.hypot(pt.x - last.x, pt.y - last.y) < 0.0025) return;
    this.activeStroke.points.push(pt);
    this.scheduleRedraw();
  }

  private handleCanvasPointerUp(e: PointerEvent, cancelled = false) {
    if (this.activePointerId !== e.pointerId) return;
    const canvas = this.canvasRef.value;
    if (canvas?.hasPointerCapture(e.pointerId)) {
      canvas.releasePointerCapture(e.pointerId);
    }
    this.activePointerId = null;
    this.lastShapePointer = null;

    if (this.activeShapePreview) {
      const shape = this.activeShapePreview;
      this.activeShapePreview = null;
      this.shapeHud = '';
      if (!cancelled) {
        const dx = (shape.end.x - shape.start.x) * this.canvasWidth;
        const dy = (shape.end.y - shape.start.y) * this.canvasHeight;
        const pxDist = Math.hypot(dx, dy);
        if (shape.shape === 'axes' || pxDist >= 4) {
          this.elements = [...this.elements, shape];
        }
      }
      this.scheduleRedraw();
      return;
    }

    if (cancelled && this.activeStroke) {
      const target = this.activeStroke;
      this.elements = this.elements.filter((el) => el !== target);
    }
    this.activeStroke = null;
    this.scheduleRedraw();
  }

  private handleDrawPaneKeyDown(e: KeyboardEvent) {
    if (e.key === 'Escape' && (this.activeShapePreview || this.activeStroke)) {
      e.preventDefault();
      e.stopPropagation();
      this.cancelActiveDrawing();
      return;
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !e.shiftKey) {
      e.preventDefault();
      this.undoElement();
    }
  }

  private undoElement() {
    if (this.elements.length === 0) return;
    this.elements = this.elements.slice(0, -1);
    this.scheduleRedraw();
  }

  private clearDrawing() {
    this.elements = [];
    this.activeStroke = null;
    this.activeShapePreview = null;
    this.activePointerId = null;
    this.lastShapePointer = null;
    this.shapeHud = '';
    this.scheduleRedraw();
  }

  private exportDrawingDataUrl(): string | null {
    if (!hasDrawableContent(this.elements)) {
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
    renderCanvasElements(ctx, {
      width: w,
      height: h,
      bgColor: bgSurface,
      inks,
      withGrid: false,
      gridColor: borderSubtle,
      elements: this.elements,
    });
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
    this.clearDrawing();
  }

  render() {
    const tr = getTranslation(this.currentLang);
    const s = tr.scratchpad;
    const md = tr.markdown;
    const hasCanvasInk = hasDrawableContent(this.elements);
    const canSave = !this.disabled && (Boolean(this.draftText.trim()) || hasCanvasInk);
    const { inks } = this.resolveThemeColors();

    const shapeButtons: ReadonlyArray<{
      tool: DrawTool;
      label: string;
      icon: ReturnType<typeof iconPenTool>;
    }> = [
      { tool: 'pen', label: s.penTool, icon: iconPenTool(14) },
      { tool: 'line', label: s.lineTool, icon: iconLineSegment(14) },
      { tool: 'arrow', label: s.arrowTool, icon: iconArrowUpRight(14) },
      { tool: 'rect', label: s.rectTool, icon: iconSquare(14) },
      { tool: 'triangle', label: s.triangleTool, icon: iconTriangle(14) },
      { tool: 'ellipse', label: s.ellipseTool, icon: iconEllipse(14) },
      { tool: 'axes', label: s.axesTool, icon: iconAxes(14) },
    ];

    const hintText =
      this.drawTool === 'triangle'
        ? s.triangleHint
        : this.drawTool === 'ellipse'
          ? s.ellipseHint
          : isShapeTool(this.drawTool)
            ? s.shapeHint
            : '';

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
                  <button
                    type="button"
                    class="sp-snip-btn sp-builder-btn"
                    title="${s.latexBuilderTitle}"
                    aria-label="${s.latexBuilderTitle}"
                    @click="${() => this.openFormulaBuilder()}"
                  >
                    ${iconSigma(13)}
                    <span>${s.latexBuilderLabel}</span>
                  </button>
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
              <section
                class="sp-draw-pane"
                tabindex="0"
                aria-label="${s.tabDraw}"
                @keydown="${(e: KeyboardEvent) => this.handleDrawPaneKeyDown(e)}"
              >
                <div class="sp-draw-tools">
                  <div class="sp-tools-row">
                    <div class="sp-tool-group" role="toolbar" aria-label="${s.tabDraw}">
                      ${shapeButtons.map(
                        (btn) => html`
                          <button
                            type="button"
                            class="sp-icon-btn ${this.drawTool === btn.tool ? 'is-active' : ''}"
                            title="${btn.label}"
                            aria-label="${btn.label}"
                            aria-pressed="${this.drawTool === btn.tool ? 'true' : 'false'}"
                            @click="${() => (this.drawTool = btn.tool)}"
                          >
                            ${btn.icon}
                          </button>
                        `
                      )}
                    </div>

                    <div class="sp-tool-group">
                      <button
                        type="button"
                        class="sp-icon-btn ${this.drawTool === 'eraser' ? 'is-active' : ''}"
                        title="${s.eraserTool}"
                        aria-label="${s.eraserTool}"
                        aria-pressed="${this.drawTool === 'eraser' ? 'true' : 'false'}"
                        @click="${() => (this.drawTool = 'eraser')}"
                      >
                        ${iconEraser(14)}
                      </button>
                    </div>
                  </div>

                  <div class="sp-tools-row">
                    <div class="sp-tool-group">
                      ${inks.slice(0, 4).map(
                        (color, idx) => html`
                          <button
                            type="button"
                            class="sp-color-dot ${this.drawTool !== 'eraser' && this.inkIndex === idx ? 'is-active' : ''}"
                            style="background: ${color};"
                            aria-label="${s.inkColor} ${idx + 1}"
                            @click="${() => {
                              this.inkIndex = idx;
                              if (this.drawTool === 'eraser') {
                                this.drawTool = 'pen';
                              }
                            }}"
                          ></button>
                        `
                      )}
                    </div>

                    <div class="sp-tool-group">
                      ${([
                        { w: 1, label: 'S' },
                        { w: 2.5, label: 'M' },
                        { w: 5.5, label: 'L' },
                      ] as const).map(
                        (sz) => html`
                          <button
                            type="button"
                            class="sp-size-btn ${Math.abs(this.strokeWidth - sz.w) < 0.25 ? 'is-active' : ''}"
                            @click="${() => (this.strokeWidth = sz.w)}"
                          >
                            ${sz.label}
                          </button>
                        `
                      )}
                      <button
                        type="button"
                        class="sp-icon-btn ${this.dashedLine ? 'is-active' : ''}"
                        title="${s.dashedToggle}"
                        aria-label="${s.dashedToggle}"
                        aria-pressed="${this.dashedLine ? 'true' : 'false'}"
                        @click="${() => (this.dashedLine = !this.dashedLine)}"
                      >
                        ${iconDashedLine(14)}
                      </button>
                    </div>

                    <div class="sp-tool-group">
                      <button
                        type="button"
                        class="sp-icon-btn ${this.showGrid ? 'is-active' : ''}"
                        title="${s.gridToggle}"
                        aria-label="${s.gridToggle}"
                        aria-pressed="${this.showGrid ? 'true' : 'false'}"
                        @click="${() => (this.showGrid = !this.showGrid)}"
                      >
                        ${iconGrid(14)}
                      </button>
                      <button
                        type="button"
                        class="sp-icon-btn ${this.snapToGrid ? 'is-active' : ''}"
                        title="${s.snapToggle}"
                        aria-label="${s.snapToggle}"
                        aria-pressed="${this.snapToGrid ? 'true' : 'false'}"
                        @click="${() => {
                          const next = !this.snapToGrid;
                          this.snapToGrid = next;
                          if (next && !this.showGrid) {
                            this.showGrid = true;
                          }
                        }}"
                      >
                        ${iconSnapGrid(14)}
                      </button>
                      <button
                        type="button"
                        class="sp-icon-btn"
                        title="${s.undoStroke}"
                        aria-label="${s.undoStroke}"
                        ?disabled="${this.elements.length === 0}"
                        @click="${() => this.undoElement()}"
                      >
                        ${iconRotateCcw(14)}
                      </button>
                      <button
                        type="button"
                        class="sp-icon-btn"
                        title="${s.clearCanvas}"
                        aria-label="${s.clearCanvas}"
                        ?disabled="${this.elements.length === 0}"
                        @click="${() => this.clearDrawing()}"
                      >
                        ${iconTrash(14)}
                      </button>
                    </div>
                  </div>
                </div>

                ${hintText ? html`<div class="sp-shape-hint">${hintText}</div>` : nothing}

                <div ${ref(this.canvasWrapRef)} class="sp-canvas-wrap">
                  <canvas
                    ${ref(this.canvasRef)}
                    class="sp-canvas"
                    @pointerdown="${(e: PointerEvent) => this.handleCanvasPointerDown(e)}"
                    @pointermove="${(e: PointerEvent) => this.handleCanvasPointerMove(e)}"
                    @pointerup="${(e: PointerEvent) => this.handleCanvasPointerUp(e, false)}"
                    @pointercancel="${(e: PointerEvent) => this.handleCanvasPointerUp(e, true)}"
                  ></canvas>
                  ${this.shapeHud
                    ? html`<div class="sp-canvas-hud" aria-hidden="true">${this.shapeHud}</div>`
                    : nothing}
                </div>
              </section>
            `
          : ''}
      </div>

      <footer class="sp-footer">
        <div class="sp-target-row">
          <label class="sp-target-label">${s.targetLabel}</label>
          <app-select
            class="sp-target-select"
            size="sm"
            ?disabled="${this.disabled || this.targets.length === 0}"
            .options="${this.targets.length === 0
              ? [{ value: '', label: s.noTargets }]
              : this.targets.map((tgt) => ({ value: String(tgt.blockLine), label: tgt.label }))}"
            .value="${this.selectedLine !== null ? String(this.selectedLine) : ''}"
            @change="${(e: CustomEvent<SelectChangeDetail>) => {
              const val = Number(e.detail.value);
              if (Number.isFinite(val)) {
                this.selectedLine = val;
                this.manualTargetChosen = true;
              }
            }}"
          ></app-select>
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
              ?disabled="${!this.draftText.trim() && this.elements.length === 0}"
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

      <viewer-latex-builder
        .lang="${this.currentLang}"
        .open="${this.formulaBuilder !== null}"
        .initialLatex="${this.formulaBuilder?.latex ?? ''}"
        .initialDisplayMode="${this.formulaBuilder?.displayMode ?? true}"
        @latex-insert="${(e: CustomEvent<LatexInsertDetail>) => this.applyFormulaBuilder(e.detail)}"
        @latex-close="${() => (this.formulaBuilder = null)}"
      ></viewer-latex-builder>
    `;
  }
}
