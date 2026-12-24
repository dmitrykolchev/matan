import { LitElement, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { createRef, ref } from 'lit/directives/ref.js';
import { getTranslation } from '../../../i18n';
import { getLuminance, store } from '../../../state/store';
import type { SupportedLang } from '../../../types';
import { renderMath } from '../../common/markdown';
import katexStyles from '../../common/app-markdown/katex.css';
import { type NormalizedPoint } from '../../../domain/scratchpad-draw';
import {
  type WhiteboardBackground,
  type WhiteboardDeck,
  type WhiteboardDrawElement,
  type WhiteboardFormulaElement,
  type WhiteboardGrid,
  type WhiteboardSelectedTarget,
  type WhiteboardShapeElement,
  type WhiteboardShapeKind,
  type WhiteboardSlide,
  type WhiteboardStrokeElement,
  type WhiteboardTextElement,
  type WhiteboardTool,
  DEFAULT_ERASER_SIZE,
  ERASER_SIZE_OPTIONS,
  WHITEBOARD_GRID_STEP,
  WHITEBOARD_LOGICAL_HEIGHT,
  WHITEBOARD_LOGICAL_WIDTH,
  addSlideToDeck,
  computeWhiteboardViewport,
  createWhiteboardId,
  deleteSlideFromDeck,
  duplicateSlideInDeck,
  eraseWhiteboardElementsAlongSegment,
  formatWhiteboardTelemetry,
  getElementCenterLogical,
  getWhiteboardVisibleBounds,
  type WhiteboardZOrderOp,
  hitTestWhiteboardRotateHandle,
  hitTestWhiteboardShapeAll,
  isSelectableDrawElement,
  isWhiteboardShapeTool,
  loadWhiteboardDeck,
  nextWhiteboardSlideTitle,
  normalizeAngleRad,
  recognizeFreehandPrimitive,
  renameSlideInDeck,
  renderWhiteboardForExport,
  renderWhiteboardScene,
  reorderWhiteboardElement,
  resolveWhiteboardPalette,
  sanitizeSlideFilename,
  saveWhiteboardDeck,
  snapWhiteboardPointToGrid,
  translateWhiteboardElement,
  translateWhiteboardShape,
} from '../../../domain/whiteboard';
import {
  STROKE_SMOOTHING_LEVELS,
  type StrokeSmoothingLevel,
  loadStrokeSmoothingLevel,
  saveStrokeSmoothingLevel,
  simplifyAndSmoothStroke,
} from '../../../domain/stroke-simplify';
import {
  iconArrowLeft,
  iconArrowRight,
  iconArrowUpRight,
  iconAxes,
  iconBezierCurve,
  iconBringToFront,
  iconCheck,
  iconCopy,
  iconDashedLine,
  iconDiamond,
  iconDoubleArrow,
  iconDownload,
  iconEdit,
  iconEllipse,
  iconEraser,
  iconLayers,
  iconLineSegment,
  iconMoon,
  iconMousePointer,
  iconPenTool,
  iconPlus,
  iconPresentation,
  iconRightTriangle,
  iconRotateCcw,
  iconRotateCw,
  iconSendToBack,
  iconShapeAlign,
  iconSigma,
  iconSnapGrid,
  iconSquare,
  iconSun,
  iconTrash,
  iconTriangle,
  iconType,
  iconX,
} from '../../common/icons';
import '../../common/app-button/app-button';
import '../../common/app-modal/app-modal';
import '../../common/app-select/app-select';
import type { SelectChangeDetail } from '../../common/app-select/app-select';
import '../viewer-latex-builder/viewer-latex-builder';
import type { LatexInsertDetail } from '../viewer-latex-builder/viewer-latex-builder';
import styles from './viewer-whiteboard.css';

interface SlideSnapshot {
  elements: WhiteboardDrawElement[];
  formulas: WhiteboardFormulaElement[];
  texts: WhiteboardTextElement[];
}

interface InlineComposerState {
  editingId: string | null;
  x: number;
  y: number;
  content: string;
  colorIndex: number;
  scale: number;
  bold: boolean;
}

// formula editing goes through the shared <viewer-latex-builder> modal; this
// keeps only the placement/style context the builder does not know about
interface FormulaEditorState {
  editingId: string | null;
  x: number;
  y: number;
  latex: string;
  colorIndex: number;
  scale: number;
}

const BLOCK_SCALES = [0.85, 1, 1.25, 1.6, 2] as const;

// arrow keys move the selected object pixel by pixel (Shift — 10 px steps)
const ARROW_NUDGE_KEYS = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'] as const;

function cloneElements(els: readonly WhiteboardDrawElement[]): WhiteboardDrawElement[] {
  return els.map((el) =>
    el.kind === 'stroke'
      ? {
          ...el,
          points: el.points.map((p) => ({ ...p })),
          ...(el.segments
            ? {
                segments: el.segments.map((seg) => ({
                  cp1: { ...seg.cp1 },
                  cp2: { ...seg.cp2 },
                  end: { ...seg.end },
                })),
              }
            : {}),
        }
      : { ...el, start: { ...el.start }, end: { ...el.end } }
  );
}

function cloneFormulas(list: readonly WhiteboardFormulaElement[]): WhiteboardFormulaElement[] {
  return list.map((f) => ({ ...f }));
}

function cloneTexts(list: readonly WhiteboardTextElement[]): WhiteboardTextElement[] {
  return (list ?? []).map((t) => ({ ...t }));
}

function renderInlineMathText(raw: string) {
  const parts: Array<string | ReturnType<typeof renderMath>> = [];
  const re = /\$([^$\n]+)\$/g;
  let lastIndex = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(raw)) !== null) {
    if (m.index > lastIndex) {
      parts.push(raw.slice(lastIndex, m.index));
    }
    parts.push(renderMath(m[1], false));
    lastIndex = m.index + m[0].length;
  }
  if (lastIndex < raw.length) {
    parts.push(raw.slice(lastIndex));
  }
  return parts;
}

@customElement('viewer-whiteboard')
export class ViewerWhiteboard extends LitElement {
  static styles = [katexStyles, styles];

  @property({ type: Boolean, reflect: true }) open = false;
  @property() lang: SupportedLang = store.customization.language;

  @state() private deck: WhiteboardDeck = loadWhiteboardDeck('Слайд');
  @state() private drawerOpen = false;
  @state() private tool: WhiteboardTool = 'pen';
  @state() private inkIndex = 0;
  @state() private strokeWidth = 2.5;
  @state() private eraserSize = this.loadEraserSize();
  @state() private eraserCursor: { x: number; y: number } | null = null;
  @state() private dashedLine = false;
  @state() private snapToGrid = false;
  @state() private autoAlign = false;
  @state() private smoothingLevel: StrokeSmoothingLevel = loadStrokeSmoothingLevel();
  @state() private appIsDark = true;
  @state() private selected: WhiteboardSelectedTarget | null = null;
  @state() private inlineComposer: InlineComposerState | null = null;
  @state() private formulaEditor: FormulaEditorState | null = null;
  @state() private renamingSlideId: string | null = null;
  @state() private renameDraft = '';
  // pending destructive action awaiting confirmation (clear slide / delete slide)
  @state() private slideConfirm: { kind: 'clear' } | { kind: 'delete'; id: string } | null = null;
  @state() private hudText = '';
  @state() private hoveringRotateHandle = false;
  @state() private rotatingActive = false;
  @state() private undoVersion = 0;
  @state() private canvasWidth = WHITEBOARD_LOGICAL_WIDTH;
  @state() private canvasHeight = WHITEBOARD_LOGICAL_HEIGHT;

  private canvasRef = createRef<HTMLCanvasElement>();
  private canvasWrapRef = createRef<HTMLDivElement>();
  private composerTextareaRef = createRef<HTMLTextAreaElement>();

  private resizeObserver: ResizeObserver | null = null;
  private unsubscribeStore?: () => void;
  private drawRaf: number | null = null;
  private hudTimer: number | null = null;

  private activePointerId: number | null = null;
  private activeStroke: WhiteboardStrokeElement | null = null;
  private erasingActive = false;
  private lastEraserPt: NormalizedPoint | null = null;
  private eraseSnapshotPushed = false;
  private activeShapePreview: WhiteboardShapeElement | null = null;
  private lastShapePointer: NormalizedPoint | null = null;
  private draggingShapeIdx: number | null = null;
  private shapeDragMoved = false;
  private lastSelectClickPx: { x: number; y: number } | null = null;
  private rotatingShapeIdx: number | null = null;
  private rotatePivotLogical: { x: number; y: number } | null = null;
  private rotateStartPointerAngle = 0;
  private rotateStartAngle = 0;

  private draggingNode: { kind: 'formula' | 'text'; id: string } | null = null;
  // arrow-key nudging coalesces into a single undo step: the snapshot is
  // pushed once per session; the session ends on a pause, another key or a
  // pointer drag
  private nudgeSnapshotTimer: number | null = null;
  private nudgeSnapshotActive = false;
  private nodeDragPointerId: number | null = null;
  private nodeDragStartClient = { x: 0, y: 0 };
  private nodeDragStartNorm = { x: 0, y: 0 };
  private nodeDragMoved = false;
  private dragSnapshotPushed = false;

  private undoStacks = new Map<string, SlideSnapshot[]>();
  private redoStacks = new Map<string, SlideSnapshot[]>();

  private loadEraserSize(): number {
    try {
      const raw = Number(localStorage.getItem('matanviewer_wb_eraser_size_v1'));
      if (Number.isFinite(raw) && raw >= 8 && raw <= 72) return Math.round(raw);
    } catch {
      // ignore storage errors
    }
    return DEFAULT_ERASER_SIZE;
  }

  private setEraserSize(size: number) {
    const clamped = Math.max(8, Math.min(72, Math.round(size)));
    this.eraserSize = clamped;
    try {
      localStorage.setItem('matanviewer_wb_eraser_size_v1', String(clamped));
    } catch {
      // ignore storage errors
    }
  }

  private updateEraserCursor(e: PointerEvent) {
    if (this.tool !== 'eraser') {
      if (this.eraserCursor) this.eraserCursor = null;
      return;
    }
    const canvas = this.canvasRef.value;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    this.eraserCursor = {
      x: Math.min(rect.width, Math.max(0, e.clientX - rect.left)),
      y: Math.min(rect.height, Math.max(0, e.clientY - rect.top)),
    };
  }

  private get activeSlide(): WhiteboardSlide {
    return (
      this.deck.slides.find((s) => s.id === this.deck.activeSlideId) ??
      this.deck.slides[0]
    );
  }

  private get activeSlideIndex(): number {
    const idx = this.deck.slides.findIndex((s) => s.id === this.deck.activeSlideId);
    return idx >= 0 ? idx : 0;
  }

  private get undoStack(): SlideSnapshot[] {
    const id = this.activeSlide.id;
    let list = this.undoStacks.get(id);
    if (!list) {
      list = [];
      this.undoStacks.set(id, list);
    }
    return list;
  }

  private get redoStack(): SlideSnapshot[] {
    const id = this.activeSlide.id;
    let list = this.redoStacks.get(id);
    if (!list) {
      list = [];
      this.redoStacks.set(id, list);
    }
    return list;
  }

  private pushUndoSnapshot(clearRedo = true) {
    const slide = this.activeSlide;
    const stack = this.undoStack;
    stack.push({
      elements: cloneElements(slide.elements),
      formulas: cloneFormulas(slide.formulas),
      texts: cloneTexts(slide.texts),
    });
    if (stack.length > 60) stack.shift();
    if (clearRedo) {
      this.redoStacks.set(slide.id, []);
    }
    this.undoVersion += 1;
  }

  private updateActiveSlide(updater: (slide: WhiteboardSlide) => WhiteboardSlide) {
    const activeId = this.activeSlide.id;
    const nextSlides = this.deck.slides.map((s) =>
      s.id === activeId ? updater(s) : s
    );
    this.deck = { ...this.deck, slides: nextSlides };
    saveWhiteboardDeck(this.deck);
    this.scheduleRedraw();
  }

  private flashHud(text: string, autoHideMs = 0) {
    if (this.hudTimer !== null) {
      window.clearTimeout(this.hudTimer);
      this.hudTimer = null;
    }
    this.hudText = text;
    if (autoHideMs > 0) {
      this.hudTimer = window.setTimeout(() => {
        this.hudTimer = null;
        this.hudText = '';
      }, autoHideMs);
    }
  }

  private readonly handleWindowKeyDown = (e: KeyboardEvent) => {
    if (!this.open) return;

    const target = (e.composedPath()[0] as HTMLElement | undefined) ?? null;
    const inEditable =
      target?.tagName === 'INPUT' ||
      target?.tagName === 'TEXTAREA' ||
      target?.tagName === 'SELECT' ||
      target?.isContentEditable;

    if (e.key === 'Escape') {
      if (this.activeShapePreview || this.activeStroke) {
        e.preventDefault();
        e.stopPropagation();
        this.cancelActiveDrawing();
        return;
      }
      if (this.inlineComposer) {
        e.preventDefault();
        e.stopPropagation();
        this.inlineComposer = null;
        return;
      }
      if (this.renamingSlideId) {
        e.preventDefault();
        e.stopPropagation();
        this.renamingSlideId = null;
        return;
      }
      if (this.selected) {
        e.preventDefault();
        e.stopPropagation();
        this.selected = null;
        this.scheduleRedraw();
        return;
      }
      if (this.drawerOpen) {
        e.preventDefault();
        e.stopPropagation();
        this.drawerOpen = false;
        return;
      }
      e.preventDefault();
      e.stopPropagation();
      this.emitClose();
      return;
    }

    if (e.key === 'Alt' && this.activeShapePreview) {
      e.preventDefault();
    }
    if (e.key === 'Shift' && this.activeShapePreview) {
      this.syncShiftPreview(e);
    }

    if (inEditable) return;

    if (!e.key.startsWith('Arrow')) this.endNudgeSession();

    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
      e.preventDefault();
      e.stopPropagation();
      if (e.shiftKey) this.redo();
      else this.undo();
      return;
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'y') {
      e.preventDefault();
      e.stopPropagation();
      this.redo();
      return;
    }
    if ((e.key === 'Delete' || e.key === 'Backspace') && this.selected) {
      e.preventDefault();
      e.stopPropagation();
      this.deleteSelected();
      return;
    }
    if (this.selected && (ARROW_NUDGE_KEYS as readonly string[]).includes(e.key)) {
      e.preventDefault();
      e.stopPropagation();
      this.nudgeSelected(e.shiftKey ? 10 : 1, e.key);
      return;
    }
    if ((e.ctrlKey || e.metaKey) && this.selected?.kind === 'shape') {
      if (e.key === '[') {
        e.preventDefault();
        e.stopPropagation();
        this.reorderSelectedElement('back');
        return;
      }
      if (e.key === ']') {
        e.preventDefault();
        e.stopPropagation();
        this.reorderSelectedElement('front');
        return;
      }
    }
    if (e.key === 'PageUp') {
      e.preventDefault();
      this.stepSlide(-1);
      return;
    }
    if (e.key === 'PageDown') {
      e.preventDefault();
      this.stepSlide(1);
    }
  };

  private readonly handleWindowKeyUp = (e: KeyboardEvent) => {
    if (!this.open) return;
    if (e.key === 'Alt' && this.activeShapePreview) {
      e.preventDefault();
    }
    if (e.key === 'Shift' && this.activeShapePreview) {
      this.syncShiftPreview(e);
    }
  };

  private syncShiftPreview(e: KeyboardEvent) {
    if (!this.activeShapePreview) return;
    if (this.activeShapePreview.constrain === e.shiftKey) return;
    this.activeShapePreview = { ...this.activeShapePreview, constrain: e.shiftKey };
    const vp = computeWhiteboardViewport(this.canvasWidth, this.canvasHeight);
    this.flashHud(formatWhiteboardTelemetry(this.activeShapePreview, vp.stageWidth, vp.stageHeight));
    this.scheduleRedraw();
  }

  private readonly handleWindowResize = () => {
    if (!this.open) return;
    this.syncCanvasSize();
    this.scheduleRedraw();
  };

  connectedCallback() {
    super.connectedCallback();
    this.syncAppDarkFlag();
    this.deck = loadWhiteboardDeck(getTranslation(this.lang).whiteboard.defaultSlidePrefix);
    this.unsubscribeStore = store.subscribe(() => {
      this.syncAppDarkFlag();
      this.scheduleRedraw();
    });
    window.addEventListener('keydown', this.handleWindowKeyDown, { capture: true });
    window.addEventListener('keyup', this.handleWindowKeyUp);
    window.addEventListener('resize', this.handleWindowResize);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.unsubscribeStore?.();
    this.resizeObserver?.disconnect();
    this.resizeObserver = null;
    window.removeEventListener('keydown', this.handleWindowKeyDown, { capture: true });
    window.removeEventListener('keyup', this.handleWindowKeyUp);
    window.removeEventListener('resize', this.handleWindowResize);
    if (this.nudgeSnapshotTimer !== null) {
      window.clearTimeout(this.nudgeSnapshotTimer);
      this.nudgeSnapshotTimer = null;
    }
    if (this.drawRaf !== null) cancelAnimationFrame(this.drawRaf);
    if (this.hudTimer !== null) window.clearTimeout(this.hudTimer);
  }

  protected updated(changed: Map<string, unknown>) {
    if (changed.has('open')) {
      if (this.open) {
        this.bindCanvasObserver();
        this.syncCanvasSize();
        this.scheduleRedraw();
        // Reactive writes are deferred out of the update cycle so the write
        // does not schedule another update while one is in progress
        queueMicrotask(() => this.syncAppDarkFlag());
      } else {
        this.resizeObserver?.disconnect();
        this.resizeObserver = null;
        queueMicrotask(() => {
          this.inlineComposer = null;
          this.formulaEditor = null;
        });
      }
    } else if (
      this.open &&
      (changed.has('deck') || changed.has('drawerOpen') || changed.has('appIsDark') || changed.has('selected'))
    ) {
      this.scheduleRedraw();
    }
  }

  private syncAppDarkFlag() {
    const colors = store.getEffectiveBaseColors();
    this.appIsDark = getLuminance(colors.bgCanvas) < 0.5;
  }

  private syncCanvasSize(explicitWidth?: number, explicitHeight?: number): { width: number; height: number } {
    const wrap = this.canvasWrapRef.value;
    const rawW = explicitWidth ?? wrap?.clientWidth ?? this.canvasWidth;
    const rawH = explicitHeight ?? wrap?.clientHeight ?? this.canvasHeight;
    const width = Math.max(240, Math.round(rawW));
    const height = Math.max(200, Math.round(rawH));
    if (wrap && (wrap.clientWidth > 0 || explicitWidth !== undefined)) {
      if (width !== this.canvasWidth) this.canvasWidth = width;
      if (height !== this.canvasHeight) this.canvasHeight = height;
    }
    return { width, height };
  }

  private bindCanvasObserver() {
    this.resizeObserver?.disconnect();
    this.resizeObserver = null;
    const wrap = this.canvasWrapRef.value;
    if (wrap && typeof ResizeObserver !== 'undefined') {
      this.resizeObserver = new ResizeObserver((entries) => {
        const entry = entries[0];
        if (entry) {
          this.syncCanvasSize(entry.contentRect.width, entry.contentRect.height);
        } else {
          this.syncCanvasSize();
        }
        this.scheduleRedraw();
      });
      this.resizeObserver.observe(wrap);
    }
  }

  private emitClose() {
    this.dispatchEvent(new CustomEvent('close', { bubbles: true, composed: true }));
  }

  private scheduleRedraw() {
    if (!this.open || this.drawRaf !== null) return;
    this.drawRaf = requestAnimationFrame(() => {
      this.drawRaf = null;
      this.drawCanvas();
    });
  }

  private drawCanvas() {
    const canvas = this.canvasRef.value;
    const wrap = this.canvasWrapRef.value;
    if (!canvas || !wrap) return;
    const { width, height } = this.syncCanvasSize(wrap.clientWidth, wrap.clientHeight);

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const targetW = Math.round(width * dpr);
    const targetH = Math.round(height * dpr);
    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const slide = this.activeSlide;
    const palette = resolveWhiteboardPalette(slide.background, this.appIsDark);
    const accent = store.getEffectiveBaseColors().accentPrimary;

    ctx.save();
    ctx.scale(dpr, dpr);
    renderWhiteboardScene(ctx, {
      width,
      height,
      palette,
      grid: slide.grid,
      elements: slide.elements,
      previewElement: this.activeShapePreview,
      selectedShapeIndex: this.selected?.kind === 'shape' ? this.selected.index : null,
      accentColor: accent,
    });
    ctx.restore();
  }

  private pointerToNorm(e: PointerEvent): NormalizedPoint | null {
    const canvas = this.canvasRef.value;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;
    const width = Math.max(240, Math.round(rect.width));
    const height = Math.max(200, Math.round(rect.height));
    if (width !== this.canvasWidth) this.canvasWidth = width;
    if (height !== this.canvasHeight) this.canvasHeight = height;
    const px = Math.min(rect.width, Math.max(0, e.clientX - rect.left));
    const py = Math.min(rect.height, Math.max(0, e.clientY - rect.top));
    const vp = computeWhiteboardViewport(rect.width, rect.height);
    return {
      x: (px - vp.offsetX) / vp.stageWidth,
      y: (py - vp.offsetY) / vp.stageHeight,
    };
  }

  private resolvePoint(e: PointerEvent): NormalizedPoint | null {
    const pt = this.pointerToNorm(e);
    if (!pt) return null;
    if (this.snapToGrid && isWhiteboardShapeTool(this.tool)) {
      return snapWhiteboardPointToGrid(pt, WHITEBOARD_GRID_STEP);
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
    this.draggingShapeIdx = null;
    this.shapeDragMoved = false;
    this.rotatingShapeIdx = null;
    this.rotatePivotLogical = null;
    this.rotatingActive = false;
    this.hoveringRotateHandle = false;

    if (this.activeShapePreview) {
      this.activeShapePreview = null;
      this.flashHud('');
    }
    if (this.erasingActive) {
      this.erasingActive = false;
      this.lastEraserPt = null;
      if (this.eraseSnapshotPushed) {
        this.eraseSnapshotPushed = false;
        const prev = this.undoStack.pop();
        this.undoVersion += 1;
        if (prev) {
          this.updateActiveSlide((s) => ({
            ...s,
            updatedAt: Date.now(),
            elements: prev.elements,
            formulas: prev.formulas,
            texts: prev.texts ?? [],
          }));
        }
      }
    }
    if (this.activeStroke) {
      const target = this.activeStroke;
      this.activeStroke = null;
      // Pop unused pre-stroke snapshot if stroke was cancelled
      this.undoStack.pop();
      this.undoVersion += 1;
      this.updateActiveSlide((s) => ({
        ...s,
        elements: s.elements.filter((el) => el !== target),
      }));
    }
    this.scheduleRedraw();
  }

  private handleCanvasPointerDown(e: PointerEvent) {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    const rawPt = this.pointerToNorm(e);
    const pt = this.resolvePoint(e);
    const canvas = this.canvasRef.value;
    if (!rawPt || !pt || !canvas) return;

    // Soft-commit an open inline composer when clicking elsewhere on canvas
    if (this.inlineComposer) {
      this.saveInlineComposer();
      return;
    }

    if (this.tool === 'formula') {
      this.openFormulaEditor({
        editingId: null,
        x: rawPt.x,
        y: rawPt.y,
        latex: '',
        colorIndex: this.inkIndex,
        scale: 1.15,
      });
      return;
    }

    if (this.tool === 'text') {
      this.openInlineComposer({
        editingId: null,
        x: rawPt.x,
        y: rawPt.y,
        content: '',
        colorIndex: this.inkIndex,
        scale: 1,
        bold: false,
      });
      return;
    }

    canvas.setPointerCapture(e.pointerId);
    this.activePointerId = e.pointerId;

    if (this.tool === 'select') {
      if (this.selected?.kind === 'shape') {
        const selIdx = this.selected.index;
        const selEl = this.activeSlide.elements[selIdx];
        if (
          selEl &&
          isSelectableDrawElement(selEl) &&
          hitTestWhiteboardRotateHandle(
            this.activeSlide.elements,
            selIdx,
            rawPt,
            this.canvasWidth,
            this.canvasHeight
          )
        ) {
          const pivot = getElementCenterLogical(selEl);
          const lx = rawPt.x * WHITEBOARD_LOGICAL_WIDTH;
          const ly = rawPt.y * WHITEBOARD_LOGICAL_HEIGHT;
          this.rotatingShapeIdx = selIdx;
          this.rotatePivotLogical = pivot;
          this.rotateStartPointerAngle = Math.atan2(ly - pivot.y, lx - pivot.x);
          this.rotateStartAngle = selEl.rotation ?? 0;
          this.rotatingActive = true;
          this.dragSnapshotPushed = false;
          const deg = Math.round(((selEl.rotation ?? 0) * 180) / Math.PI);
          this.flashHud(`${Object.is(deg, -0) ? 0 : deg}°`);
          return;
        }
      }

      const hits = hitTestWhiteboardShapeAll(
        this.activeSlide.elements,
        rawPt,
        this.canvasWidth,
        this.canvasHeight
      );
      if (hits.length > 0) {
        const vp = computeWhiteboardViewport(this.canvasWidth, this.canvasHeight);
        const curPx = {
          x: vp.offsetX + rawPt.x * vp.stageWidth,
          y: vp.offsetY + rawPt.y * vp.stageHeight,
        };
        const sameSpot =
          this.lastSelectClickPx !== null &&
          Math.hypot(curPx.x - this.lastSelectClickPx.x, curPx.y - this.lastSelectClickPx.y) <= 6;
        let idx = hits[0];
        if (
          hits.length > 1 &&
          this.selected?.kind === 'shape' &&
          (sameSpot || e.altKey)
        ) {
          const curPos = hits.indexOf(this.selected.index);
          idx = curPos >= 0 ? hits[(curPos + 1) % hits.length] : hits[0];
          const layerNum = hits.indexOf(idx) + 1;
          this.flashHud(
            getTranslation(this.lang).whiteboard.layerCycleHint
              .replace('{cur}', String(layerNum))
              .replace('{total}', String(hits.length)),
            1800
          );
        }
        this.lastSelectClickPx = curPx;
        this.selected = { kind: 'shape', index: idx };
        this.draggingShapeIdx = idx;
        this.shapeDragMoved = false;
        this.dragSnapshotPushed = false;
        this.lastShapePointer = rawPt;
        this.endNudgeSession();
      } else {
        this.selected = null;
        this.draggingShapeIdx = null;
        this.lastSelectClickPx = null;
      }
      this.scheduleRedraw();
      return;
    }

    this.selected = null;

    if (isWhiteboardShapeTool(this.tool)) {
      this.lastShapePointer = rawPt;
      const preview: WhiteboardShapeElement = {
        kind: 'wb-shape',
        id: createWhiteboardId('shp'),
        shape: this.tool,
        colorIndex: this.inkIndex,
        width: this.strokeWidth,
        start: pt,
        end: pt,
        constrain: e.shiftKey,
        dashed: this.dashedLine,
        baseOffset: 0,
      };
      this.activeShapePreview = preview;
      const vp = computeWhiteboardViewport(this.canvasWidth, this.canvasHeight);
      this.flashHud(formatWhiteboardTelemetry(preview, vp.stageWidth, vp.stageHeight));
      this.scheduleRedraw();
      return;
    }

    if (this.tool === 'eraser') {
      this.erasingActive = true;
      this.lastEraserPt = rawPt;
      this.eraseSnapshotPushed = false;
      this.applyEraserSweep(rawPt, rawPt);
      return;
    }

    this.pushUndoSnapshot();
    const stroke: WhiteboardStrokeElement = {
      kind: 'stroke',
      id: createWhiteboardId('str'),
      tool: 'pen',
      colorIndex: this.inkIndex,
      width: this.strokeWidth,
      dashed: this.dashedLine,
      points: [pt],
    };
    this.activeStroke = stroke;
    this.updateActiveSlide((s) => ({
      ...s,
      updatedAt: Date.now(),
      elements: [...s.elements, stroke],
    }));
  }

  private applyEraserSweep(fromPt: NormalizedPoint, toPt: NormalizedPoint) {
    const res = eraseWhiteboardElementsAlongSegment(
      this.activeSlide.elements,
      fromPt,
      toPt,
      this.eraserSize
    );
    if (!res.changed) return;
    if (!this.eraseSnapshotPushed) {
      this.pushUndoSnapshot();
      this.eraseSnapshotPushed = true;
    }
    this.selected = null;
    this.updateActiveSlide((s) => ({
      ...s,
      updatedAt: Date.now(),
      elements: res.elements,
    }));
  }

  private handleCanvasPointerMove(e: PointerEvent) {
    this.updateEraserCursor(e);
    if (this.activePointerId !== e.pointerId) {
      if (this.activePointerId === null && this.tool === 'select' && this.selected?.kind === 'shape') {
        const rawPt = this.pointerToNorm(e);
        const hovering = Boolean(
          rawPt &&
            hitTestWhiteboardRotateHandle(
              this.activeSlide.elements,
              this.selected.index,
              rawPt,
              this.canvasWidth,
              this.canvasHeight
            )
        );
        if (hovering !== this.hoveringRotateHandle) this.hoveringRotateHandle = hovering;
      } else if (this.hoveringRotateHandle) {
        this.hoveringRotateHandle = false;
      }
      return;
    }
    const vp = computeWhiteboardViewport(this.canvasWidth, this.canvasHeight);

    if (this.tool === 'select' && this.rotatingShapeIdx !== null && this.rotatePivotLogical) {
      const rawPt = this.pointerToNorm(e);
      if (!rawPt) return;
      const lx = rawPt.x * WHITEBOARD_LOGICAL_WIDTH;
      const ly = rawPt.y * WHITEBOARD_LOGICAL_HEIGHT;
      const curAngle = Math.atan2(
        ly - this.rotatePivotLogical.y,
        lx - this.rotatePivotLogical.x
      );
      let nextRotation = normalizeAngleRad(
        this.rotateStartAngle + (curAngle - this.rotateStartPointerAngle)
      );
      if (e.shiftKey) {
        const step = Math.PI / 12; // 15 deg
        nextRotation = normalizeAngleRad(Math.round(nextRotation / step) * step);
      } else if (Math.abs(nextRotation) < (2 * Math.PI) / 180) {
        nextRotation = 0;
      }

      if (!this.dragSnapshotPushed) {
        this.pushUndoSnapshot();
        this.dragSnapshotPushed = true;
      }

      const idx = this.rotatingShapeIdx;
      this.updateActiveSlide((s) => ({
        ...s,
        updatedAt: Date.now(),
        elements: s.elements.map((el, i) =>
          i === idx && isSelectableDrawElement(el)
            ? { ...el, rotation: nextRotation || undefined }
            : el
        ),
      }));
      const deg = Math.round((nextRotation * 180) / Math.PI);
      this.flashHud(`${Object.is(deg, -0) ? 0 : deg}°`);
      return;
    }

    if (this.tool === 'select' && this.draggingShapeIdx !== null) {
      const rawPt = this.pointerToNorm(e);
      if (!rawPt || !this.lastShapePointer) return;
      const dx = rawPt.x - this.lastShapePointer.x;
      const dy = rawPt.y - this.lastShapePointer.y;
      if (!this.shapeDragMoved && Math.hypot(dx * vp.stageWidth, dy * vp.stageHeight) < 3) {
        return;
      }
      if (!this.dragSnapshotPushed) {
        this.pushUndoSnapshot();
        this.dragSnapshotPushed = true;
      }
      this.shapeDragMoved = true;
      this.lastShapePointer = rawPt;
      const idx = this.draggingShapeIdx;
      // the grid covers the whole canvas, so the draggable area is the visible
      // canvas (letterbox margins included), not just the logical stage
      const bounds = getWhiteboardVisibleBounds(this.canvasWidth, this.canvasHeight);
      this.updateActiveSlide((s) => ({
        ...s,
        updatedAt: Date.now(),
        elements: s.elements.map((el, i) =>
          i === idx && isSelectableDrawElement(el)
            ? translateWhiteboardElement(el, dx, dy, bounds)
            : el
        ),
      }));
      return;
    }

    if (this.activeShapePreview) {
      const rawPt = this.pointerToNorm(e);
      const pt = this.resolvePoint(e);
      if (!rawPt || !pt) return;

      const cur = this.activeShapePreview;
      const spanPx = Math.abs(cur.end.x - cur.start.x) * vp.stageWidth;
      const heightPx = Math.abs(cur.end.y - cur.start.y) * vp.stageHeight;
      const canSlideTriangleBase =
        cur.shape === 'triangle' &&
        e.ctrlKey &&
        (spanPx >= 6 || (Boolean(cur.constrain) && heightPx >= 6));

      if (e.altKey) {
        const dx = this.lastShapePointer ? rawPt.x - this.lastShapePointer.x : 0;
        const dy = this.lastShapePointer ? rawPt.y - this.lastShapePointer.y : 0;
        const bounds = getWhiteboardVisibleBounds(this.canvasWidth, this.canvasHeight);
        this.activeShapePreview = translateWhiteboardShape(
          { ...cur, constrain: e.shiftKey },
          dx,
          dy,
          bounds
        ) as WhiteboardShapeElement;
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
      this.flashHud(formatWhiteboardTelemetry(this.activeShapePreview, vp.stageWidth, vp.stageHeight));
      this.scheduleRedraw();
      return;
    }

    if (this.erasingActive && this.lastEraserPt) {
      const pt = this.pointerToNorm(e);
      if (!pt) return;
      this.applyEraserSweep(this.lastEraserPt, pt);
      this.lastEraserPt = pt;
      return;
    }

    if (!this.activeStroke) return;
    const pt = this.pointerToNorm(e);
    if (!pt) return;
    const last = this.activeStroke.points[this.activeStroke.points.length - 1];
    if (last && Math.hypot((pt.x - last.x) * vp.stageWidth, (pt.y - last.y) * vp.stageHeight) < 2) return;
    this.activeStroke.points.push(pt);
    this.scheduleRedraw();
  }

  private recognizedLabel(kind: WhiteboardShapeKind, constrained?: boolean): string {
    const w = getTranslation(this.lang).whiteboard;
    if (kind === 'line') return w.toolLine;
    if (kind === 'rect') return constrained ? w.alignedSquare : w.toolRect;
    if (kind === 'ellipse') return constrained ? w.alignedCircle : w.toolEllipse;
    if (kind === 'diamond') return w.toolDiamond;
    if (kind === 'triangle') return w.toolTriangle;
    return kind;
  }

  private handleCanvasPointerUp(e: PointerEvent, cancelled = false) {
    if (this.activePointerId !== e.pointerId) return;
    const canvas = this.canvasRef.value;
    if (canvas?.hasPointerCapture(e.pointerId)) {
      canvas.releasePointerCapture(e.pointerId);
    }
    this.activePointerId = null;
    this.lastShapePointer = null;

    if (this.tool === 'select') {
      if (this.rotatingShapeIdx !== null) {
        this.rotatingShapeIdx = null;
        this.rotatePivotLogical = null;
        this.rotatingActive = false;
        this.flashHud('');
      }
      if (this.shapeDragMoved) {
        this.lastSelectClickPx = null;
      }
      this.draggingShapeIdx = null;
      this.shapeDragMoved = false;
      this.dragSnapshotPushed = false;
      return;
    }

    const vp = computeWhiteboardViewport(this.canvasWidth, this.canvasHeight);

    if (this.activeShapePreview) {
      const shape = this.activeShapePreview;
      this.activeShapePreview = null;
      this.flashHud('');
      if (!cancelled) {
        const dx = (shape.end.x - shape.start.x) * vp.stageWidth;
        const dy = (shape.end.y - shape.start.y) * vp.stageHeight;
        const pxDist = Math.hypot(dx, dy);
        if (shape.shape === 'axes' || pxDist >= 4) {
          this.pushUndoSnapshot();
          this.updateActiveSlide((s) => ({
            ...s,
            updatedAt: Date.now(),
            elements: [...s.elements, shape],
          }));
        }
      }
      this.scheduleRedraw();
      return;
    }

    if (this.erasingActive) {
      this.erasingActive = false;
      this.lastEraserPt = null;
      if (cancelled && this.eraseSnapshotPushed) {
        const prev = this.undoStack.pop();
        this.undoVersion += 1;
        if (prev) {
          this.updateActiveSlide((s) => ({
            ...s,
            updatedAt: Date.now(),
            elements: prev.elements,
            formulas: prev.formulas,
            texts: prev.texts ?? [],
          }));
        }
      } else if (this.eraseSnapshotPushed) {
        saveWhiteboardDeck(this.deck);
      }
      this.eraseSnapshotPushed = false;
      this.scheduleRedraw();
      return;
    }

    const stroke = this.activeStroke;
    this.activeStroke = null;
    if (!stroke) return;

    if (cancelled) {
      this.undoStack.pop();
      this.undoVersion += 1;
      this.updateActiveSlide((s) => ({
        ...s,
        elements: s.elements.filter((el) => el !== stroke),
      }));
      return;
    }

    if (this.autoAlign && stroke.tool === 'pen' && stroke.points.length >= 4) {
      const recognized = recognizeFreehandPrimitive(
        stroke.points,
        vp.stageWidth,
        vp.stageHeight,
        stroke.colorIndex,
        stroke.width,
        Boolean(stroke.dashed)
      );
      if (recognized) {
        // Keep raw stroke as intermediate undo step so Undo restores the original hand drawing first
        this.pushUndoSnapshot(true);
        this.updateActiveSlide((s) => ({
          ...s,
          updatedAt: Date.now(),
          elements: s.elements.map((el) => (el === stroke ? recognized.shape : el)),
        }));
        const label = this.recognizedLabel(recognized.recognizedKind, recognized.shape.constrain);
        this.flashHud(
          getTranslation(this.lang).whiteboard.alignedNotice.replace('{shape}', label),
          2000
        );
        return;
      }
    }

    if (stroke.tool === 'pen' && this.smoothingLevel !== 'off' && stroke.points.length >= 3) {
      const simplified = simplifyAndSmoothStroke(
        stroke.points,
        this.smoothingLevel,
        WHITEBOARD_LOGICAL_WIDTH,
        WHITEBOARD_LOGICAL_HEIGHT
      );
      if (simplified.segments.length > 0) {
        const nextStroke: WhiteboardStrokeElement = {
          ...stroke,
          points: simplified.points,
          segments: simplified.segments,
        };
        this.updateActiveSlide((s) => ({
          ...s,
          updatedAt: Date.now(),
          elements: s.elements.map((el) => (el === stroke ? nextStroke : el)),
        }));
        if (simplified.simplifiedCount < simplified.rawCount) {
          this.flashHud(
            getTranslation(this.lang).whiteboard.smoothingNotice
              .replace('{from}', String(simplified.rawCount))
              .replace('{to}', String(simplified.simplifiedCount)),
            1800
          );
        }
        return;
      }
    }

    saveWhiteboardDeck(this.deck);
    this.scheduleRedraw();
  }

  private handleNodePointerDown(
    e: PointerEvent,
    node: WhiteboardFormulaElement | WhiteboardTextElement
  ) {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    e.stopPropagation();
    const target = e.currentTarget as HTMLElement;
    target.setPointerCapture(e.pointerId);

    this.selected =
      node.kind === 'formula'
        ? { kind: 'formula', id: node.id }
        : { kind: 'text', id: node.id };
    this.draggingNode = { kind: node.kind, id: node.id };
    this.nodeDragPointerId = e.pointerId;
    this.nodeDragStartClient = { x: e.clientX, y: e.clientY };
    this.nodeDragStartNorm = { x: node.x, y: node.y };
    this.nodeDragMoved = false;
    this.dragSnapshotPushed = false;
    this.endNudgeSession();
    this.scheduleRedraw();
  }

  private handleNodePointerMove(e: PointerEvent) {
    if (!this.draggingNode || this.nodeDragPointerId !== e.pointerId) return;
    const dxPx = e.clientX - this.nodeDragStartClient.x;
    const dyPx = e.clientY - this.nodeDragStartClient.y;
    if (!this.nodeDragMoved && Math.hypot(dxPx, dyPx) < 4) return;
    if (!this.dragSnapshotPushed) {
      this.pushUndoSnapshot();
      this.dragSnapshotPushed = true;
    }
    this.nodeDragMoved = true;

    const vp = computeWhiteboardViewport(this.canvasWidth, this.canvasHeight);
    const bounds = getWhiteboardVisibleBounds(this.canvasWidth, this.canvasHeight);
    const nextX = Math.min(bounds.maxX, Math.max(bounds.minX, this.nodeDragStartNorm.x + dxPx / vp.stageWidth));
    const nextY = Math.min(bounds.maxY, Math.max(bounds.minY, this.nodeDragStartNorm.y + dyPx / vp.stageHeight));
    const drag = this.draggingNode;
    if (drag.kind === 'formula') {
      this.updateActiveSlide((s) => ({
        ...s,
        updatedAt: Date.now(),
        formulas: s.formulas.map((f) =>
          f.id === drag.id ? { ...f, x: nextX, y: nextY } : f
        ),
      }));
    } else {
      this.updateActiveSlide((s) => ({
        ...s,
        updatedAt: Date.now(),
        texts: (s.texts ?? []).map((t) =>
          t.id === drag.id ? { ...t, x: nextX, y: nextY } : t
        ),
      }));
    }
  }

  private handleNodePointerUp(e: PointerEvent) {
    if (this.nodeDragPointerId !== e.pointerId) return;
    const target = e.currentTarget as HTMLElement;
    if (target.hasPointerCapture(e.pointerId)) {
      target.releasePointerCapture(e.pointerId);
    }
    this.draggingNode = null;
    this.nodeDragPointerId = null;
    this.dragSnapshotPushed = false;
    this.nodeDragMoved = false;
  }

  // pixel-by-pixel move of the selected object with the arrow keys (Shift —
  // coarse steps); shapes/strokes go through the same translate helper as the
  // pointer drag, formulas and text blocks move by clamped x/y
  private nudgeSelected(px: number, key: string) {
    const sel = this.selected;
    if (!sel) return;
    const vp = computeWhiteboardViewport(this.canvasWidth, this.canvasHeight);
    const dx = (key === 'ArrowLeft' ? -px : key === 'ArrowRight' ? px : 0) / vp.stageWidth;
    const dy = (key === 'ArrowUp' ? -px : key === 'ArrowDown' ? px : 0) / vp.stageHeight;
    if (dx === 0 && dy === 0) return;

    if (!this.nudgeSnapshotActive) {
      this.pushUndoSnapshot();
      this.nudgeSnapshotActive = true;
    }
    if (this.nudgeSnapshotTimer !== null) window.clearTimeout(this.nudgeSnapshotTimer);
    this.nudgeSnapshotTimer = window.setTimeout(() => {
      this.nudgeSnapshotTimer = null;
      this.nudgeSnapshotActive = false;
    }, 700);

    const bounds = getWhiteboardVisibleBounds(this.canvasWidth, this.canvasHeight);
    if (sel.kind === 'shape') {
      const idx = sel.index;
      this.updateActiveSlide((s) => ({
        ...s,
        updatedAt: Date.now(),
        elements: s.elements.map((el, i) =>
          i === idx && isSelectableDrawElement(el)
            ? translateWhiteboardElement(el, dx, dy, bounds)
            : el
        ),
      }));
    } else if (sel.kind === 'formula') {
      const id = sel.id;
      this.updateActiveSlide((s) => ({
        ...s,
        updatedAt: Date.now(),
        formulas: s.formulas.map((f) =>
          f.id === id
            ? {
                ...f,
                x: Math.min(bounds.maxX, Math.max(bounds.minX, f.x + dx)),
                y: Math.min(bounds.maxY, Math.max(bounds.minY, f.y + dy)),
              }
            : f
        ),
      }));
    } else {
      const id = sel.id;
      this.updateActiveSlide((s) => ({
        ...s,
        updatedAt: Date.now(),
        texts: (s.texts ?? []).map((t) =>
          t.id === id
            ? {
                ...t,
                x: Math.min(bounds.maxX, Math.max(bounds.minX, t.x + dx)),
                y: Math.min(bounds.maxY, Math.max(bounds.minY, t.y + dy)),
              }
            : t
        ),
      }));
    }
  }

  private endNudgeSession() {
    if (this.nudgeSnapshotTimer !== null) {
      window.clearTimeout(this.nudgeSnapshotTimer);
      this.nudgeSnapshotTimer = null;
    }
    this.nudgeSnapshotActive = false;
  }

  private openInlineComposer(initial: InlineComposerState) {
    this.inlineComposer = initial;
    void this.updateComplete.then(() => {
      this.composerTextareaRef.value?.focus();
    });
  }

  private computeComposerPosition(c: InlineComposerState): { left: number; top: number } {
    const vp = computeWhiteboardViewport(this.canvasWidth, this.canvasHeight);
    const rawX = vp.offsetX + c.x * vp.stageWidth;
    const rawY = vp.offsetY + c.y * vp.stageHeight;
    const boxW = Math.min(this.canvasWidth - 24, 360);
    const estH = 235;
    const dockClearance = 82;

    const left = Math.max(12, Math.min(this.canvasWidth - boxW - 12, rawX - Math.min(boxW * 0.25, 96)));
    let top = rawY + 10;
    if (top + estH > this.canvasHeight - dockClearance) {
      top = Math.max(12, rawY - estH - 10);
    }
    top = Math.max(12, Math.min(this.canvasHeight - estH - 12, top));
    return { left: Math.round(left), top: Math.round(top) };
  }

  private openFormulaEditor(initial: FormulaEditorState) {
    this.formulaEditor = initial;
  }

  // the shared builder modal owns the LaTeX editing; here we only place the
  // result on the board (create or update) and keep the selection consistent
  private applyFormulaBuilder(detail: LatexInsertDetail) {
    const ed = this.formulaEditor;
    if (!ed) return;
    const content = detail.latex.trim();
    if (!content) {
      this.formulaEditor = null;
      return;
    }

    this.pushUndoSnapshot();
    if (ed.editingId) {
      const editId = ed.editingId;
      this.updateActiveSlide((s) => ({
        ...s,
        updatedAt: Date.now(),
        formulas: s.formulas.map((f) =>
          f.id === editId ? { ...f, latex: content, colorIndex: ed.colorIndex, scale: ed.scale } : f
        ),
      }));
      this.selected = { kind: 'formula', id: editId };
    } else {
      const created: WhiteboardFormulaElement = {
        kind: 'formula',
        id: createWhiteboardId('fml'),
        x: ed.x,
        y: ed.y,
        latex: content,
        colorIndex: ed.colorIndex,
        scale: ed.scale,
      };
      this.updateActiveSlide((s) => ({
        ...s,
        updatedAt: Date.now(),
        formulas: [...s.formulas, created],
      }));
      this.selected = { kind: 'formula', id: created.id };
      if (this.tool === 'formula') {
        this.tool = 'select';
      }
    }
    this.formulaEditor = null;
  }

  private saveInlineComposer() {
    const c = this.inlineComposer;
    if (!c) return;
    const content = c.content.replace(/\r\n/g, '\n').trim();
    if (!content) {
      this.inlineComposer = null;
      return;
    }

    this.pushUndoSnapshot();
    if (c.editingId) {
      const editId = c.editingId;
      this.updateActiveSlide((s) => ({
        ...s,
        updatedAt: Date.now(),
        texts: (s.texts ?? []).map((t) =>
          t.id === editId
            ? { ...t, text: content, colorIndex: c.colorIndex, scale: c.scale, bold: c.bold || undefined }
            : t
        ),
      }));
      this.selected = { kind: 'text', id: editId };
    } else {
      const created: WhiteboardTextElement = {
        kind: 'text',
        id: createWhiteboardId('txt'),
        x: c.x,
        y: c.y,
        text: content,
        colorIndex: c.colorIndex,
        scale: c.scale,
        ...(c.bold ? { bold: true } : {}),
      };
      this.updateActiveSlide((s) => ({
        ...s,
        updatedAt: Date.now(),
        texts: [...(s.texts ?? []), created],
      }));
      this.selected = { kind: 'text', id: created.id };
      if (this.tool === 'text') {
        this.tool = 'select';
      }
    }
    this.inlineComposer = null;
  }

  private adjustFormulaScale(id: string, delta: number) {
    this.pushUndoSnapshot();
    this.updateActiveSlide((s) => ({
      ...s,
      updatedAt: Date.now(),
      formulas: s.formulas.map((f) =>
        f.id === id
          ? { ...f, scale: Math.min(2.4, Math.max(0.6, Math.round((f.scale + delta) * 100) / 100)) }
          : f
      ),
    }));
  }

  private adjustTextScale(id: string, delta: number) {
    this.pushUndoSnapshot();
    this.updateActiveSlide((s) => ({
      ...s,
      updatedAt: Date.now(),
      texts: (s.texts ?? []).map((t) =>
        t.id === id
          ? { ...t, scale: Math.min(2.4, Math.max(0.6, Math.round((t.scale + delta) * 100) / 100)) }
          : t
      ),
    }));
  }

  private toggleTextBold(id: string) {
    this.pushUndoSnapshot();
    this.updateActiveSlide((s) => ({
      ...s,
      updatedAt: Date.now(),
      texts: (s.texts ?? []).map((t) =>
        t.id === id ? { ...t, bold: t.bold ? undefined : true } : t
      ),
    }));
  }

  private setSmoothingLevel(level: StrokeSmoothingLevel) {
    this.smoothingLevel = level;
    saveStrokeSmoothingLevel(level);
  }

  private reorderSelectedElement(op: WhiteboardZOrderOp) {
    if (this.selected?.kind !== 'shape') return;
    const idx = this.selected.index;
    const res = reorderWhiteboardElement(this.activeSlide.elements, idx, op);
    if (res.index === idx) return;
    this.pushUndoSnapshot();
    this.lastSelectClickPx = null;
    this.selected = { kind: 'shape', index: res.index };
    this.updateActiveSlide((s) => ({
      ...s,
      updatedAt: Date.now(),
      elements: res.elements,
    }));
  }

  private deleteSelected() {
    if (!this.selected) return;
    this.pushUndoSnapshot();
    const sel = this.selected;
    this.selected = null;
    if (sel.kind === 'shape') {
      this.updateActiveSlide((s) => ({
        ...s,
        updatedAt: Date.now(),
        elements: s.elements.filter((_, i) => i !== sel.index),
      }));
    } else if (sel.kind === 'formula') {
      this.updateActiveSlide((s) => ({
        ...s,
        updatedAt: Date.now(),
        formulas: s.formulas.filter((f) => f.id !== sel.id),
      }));
    } else {
      this.updateActiveSlide((s) => ({
        ...s,
        updatedAt: Date.now(),
        texts: (s.texts ?? []).filter((t) => t.id !== sel.id),
      }));
    }
  }

  private undo() {
    const stack = this.undoStack;
    if (stack.length === 0) return;
    const slide = this.activeSlide;
    const prev = stack.pop()!;
    this.redoStack.push({
      elements: cloneElements(slide.elements),
      formulas: cloneFormulas(slide.formulas),
      texts: cloneTexts(slide.texts),
    });
    this.selected = null;
    this.undoVersion += 1;
    this.updateActiveSlide((s) => ({
      ...s,
      updatedAt: Date.now(),
      elements: prev.elements,
      formulas: prev.formulas,
      texts: prev.texts ?? [],
    }));
  }

  private redo() {
    const stack = this.redoStack;
    if (stack.length === 0) return;
    const slide = this.activeSlide;
    const next = stack.pop()!;
    this.undoStack.push({
      elements: cloneElements(slide.elements),
      formulas: cloneFormulas(slide.formulas),
      texts: cloneTexts(slide.texts),
    });
    this.selected = null;
    this.undoVersion += 1;
    this.updateActiveSlide((s) => ({
      ...s,
      updatedAt: Date.now(),
      elements: next.elements,
      formulas: next.formulas,
      texts: next.texts ?? [],
    }));
  }

  private clearActiveSlide() {
    const slide = this.activeSlide;
    if (slide.elements.length === 0 && slide.formulas.length === 0 && (slide.texts?.length ?? 0) === 0) return;
    this.pushUndoSnapshot();
    this.selected = null;
    this.updateActiveSlide((s) => ({
      ...s,
      updatedAt: Date.now(),
      elements: [],
      formulas: [],
      texts: [],
    }));
  }

  private setBackground(bg: WhiteboardBackground) {
    this.updateActiveSlide((s) => ({ ...s, background: bg, updatedAt: Date.now() }));
  }

  private setGrid(grid: WhiteboardGrid) {
    this.updateActiveSlide((s) => ({ ...s, grid, updatedAt: Date.now() }));
  }

  private selectSlide(id: string) {
    if (id === this.deck.activeSlideId) return;
    this.selected = null;
    this.inlineComposer = null;
    this.deck = { ...this.deck, activeSlideId: id };
    saveWhiteboardDeck(this.deck);
  }

  private stepSlide(delta: number) {
    const idx = this.activeSlideIndex + delta;
    if (idx < 0 || idx >= this.deck.slides.length) return;
    this.selectSlide(this.deck.slides[idx].id);
  }

  private addSlide() {
    const w = getTranslation(this.lang).whiteboard;
    const title = nextWhiteboardSlideTitle(this.deck, w.defaultSlidePrefix);
    this.selected = null;
    this.inlineComposer = null;
    this.deck = addSlideToDeck(this.deck, title, this.activeSlide);
    saveWhiteboardDeck(this.deck);
  }

  private duplicateSlide(id = this.activeSlide.id) {
    const w = getTranslation(this.lang).whiteboard;
    this.selected = null;
    this.inlineComposer = null;
    this.deck = duplicateSlideInDeck(this.deck, id, w.copySuffix);
    saveWhiteboardDeck(this.deck);
  }

  private deleteSlide(id = this.activeSlide.id) {
    const w = getTranslation(this.lang).whiteboard;
    this.selected = null;
    this.inlineComposer = null;
    this.undoStacks.delete(id);
    this.redoStacks.delete(id);
    this.deck = deleteSlideFromDeck(this.deck, id, `${w.defaultSlidePrefix} 1`);
    saveWhiteboardDeck(this.deck);
  }

  // destructive slide operations ask for confirmation first: clearing is
  // undoable (Ctrl+Z), deleting a slide is not
  private requestClearSlide() {
    const slide = this.activeSlide;
    if (slide.elements.length === 0 && slide.formulas.length === 0 && (slide.texts?.length ?? 0) === 0) return;
    this.slideConfirm = { kind: 'clear' };
  }

  private requestDeleteSlide(id: string) {
    this.slideConfirm = { kind: 'delete', id };
  }

  private runSlideConfirm() {
    const pending = this.slideConfirm;
    this.slideConfirm = null;
    if (!pending) return;
    if (pending.kind === 'clear') this.clearActiveSlide();
    else this.deleteSlide(pending.id);
  }

  private startRenameSlide(slide: WhiteboardSlide) {
    this.renamingSlideId = slide.id;
    this.renameDraft = slide.title;
  }

  private commitRenameSlide() {
    if (!this.renamingSlideId) return;
    const id = this.renamingSlideId;
    this.renamingSlideId = null;
    this.deck = renameSlideInDeck(this.deck, id, this.renameDraft);
    saveWhiteboardDeck(this.deck);
  }

  private exportPng() {
    const slide = this.activeSlide;
    const palette = resolveWhiteboardPalette(slide.background, this.appIsDark);
    const w = Math.max(1280, this.canvasWidth * 2);
    const h = Math.max(720, this.canvasHeight * 2);
    const offscreen = document.createElement('canvas');
    offscreen.width = w;
    offscreen.height = h;
    const ctx = offscreen.getContext('2d');
    if (!ctx) return;

    renderWhiteboardForExport(ctx, slide, palette, w, h);
    const dataUrl = offscreen.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = dataUrl;
    a.download = sanitizeSlideFilename(slide.title);
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }

  private applyColorToSelected(idx: number) {
    this.inkIndex = idx;
    if (this.tool === 'eraser') this.tool = 'pen';
    if (!this.selected) return;

    const sel = this.selected;
    this.pushUndoSnapshot();
    if (sel.kind === 'shape') {
      this.updateActiveSlide((s) => ({
        ...s,
        updatedAt: Date.now(),
        elements: s.elements.map((el, i) => (i === sel.index ? { ...el, colorIndex: idx } : el)),
      }));
    } else if (sel.kind === 'formula') {
      this.updateActiveSlide((s) => ({
        ...s,
        updatedAt: Date.now(),
        formulas: s.formulas.map((f) => (f.id === sel.id ? { ...f, colorIndex: idx } : f)),
      }));
    } else {
      this.updateActiveSlide((s) => ({
        ...s,
        updatedAt: Date.now(),
        texts: (s.texts ?? []).map((t) => (t.id === sel.id ? { ...t, colorIndex: idx } : t)),
      }));
    }
  }

  private applyWidthToSelected(width: number) {
    this.strokeWidth = width;
    if (this.selected?.kind !== 'shape') return;
    const idx = this.selected.index;
    this.pushUndoSnapshot();
    this.updateActiveSlide((s) => ({
      ...s,
      updatedAt: Date.now(),
      elements: s.elements.map((el, i) => (i === idx ? { ...el, width } : el)),
    }));
  }

  private toggleDashed() {
    this.dashedLine = !this.dashedLine;
    if (this.selected?.kind !== 'shape') return;
    const idx = this.selected.index;
    this.pushUndoSnapshot();
    this.updateActiveSlide((s) => ({
      ...s,
      updatedAt: Date.now(),
      elements: s.elements.map((el, i) =>
        i === idx && isSelectableDrawElement(el) ? { ...el, dashed: this.dashedLine } : el
      ),
    }));
  }

  render() {
    if (!this.open) return nothing;
    void this.undoVersion;

    const tr = getTranslation(this.lang);
    const w = tr.whiteboard;
    const slide = this.activeSlide;
    const slideIdx = this.activeSlideIndex;
    const totalSlides = this.deck.slides.length;
    const palette = resolveWhiteboardPalette(slide.background, this.appIsDark);
    const vp = computeWhiteboardViewport(this.canvasWidth, this.canvasHeight);
    const canUndo = this.undoStack.length > 0;
    const canRedo = this.redoStack.length > 0;
    const hasContent = slide.elements.length > 0 || slide.formulas.length > 0 || (slide.texts?.length ?? 0) > 0;

    const sc = this.slideConfirm;
    const confirmText =
      sc?.kind === 'delete'
        ? w.deleteConfirmText.replace('{title}', this.deck.slides.find((s) => s.id === sc.id)?.title ?? '')
        : w.clearConfirmText;

    const hostVars = [
      `--wb-canvas: ${palette.bgCanvas}`,
      `--wb-surface: ${palette.bgSurface}`,
      `--wb-subtle: ${palette.bgSubtle}`,
      `--wb-border: ${palette.borderSubtle}`,
      `--wb-text: ${palette.textPrimary}`,
      `--wb-muted: ${palette.textMuted}`,
    ].join('; ');

    const tools: ReadonlyArray<{
      id: WhiteboardTool;
      label: string;
      icon: ReturnType<typeof iconPenTool>;
    }> = [
      { id: 'select', label: w.toolSelect, icon: iconMousePointer(15) },
      { id: 'pen', label: w.toolPen, icon: iconPenTool(15) },
      { id: 'eraser', label: w.toolEraser, icon: iconEraser(15) },
      { id: 'line', label: w.toolLine, icon: iconLineSegment(15) },
      { id: 'arrow', label: w.toolArrow, icon: iconArrowUpRight(15) },
      { id: 'doubleArrow', label: w.toolDoubleArrow, icon: iconDoubleArrow(15) },
      { id: 'rect', label: w.toolRect, icon: iconSquare(15) },
      { id: 'diamond', label: w.toolDiamond, icon: iconDiamond(15) },
      { id: 'ellipse', label: w.toolEllipse, icon: iconEllipse(15) },
      { id: 'triangle', label: w.toolTriangle, icon: iconTriangle(15) },
      { id: 'rightTriangle', label: w.toolRightTriangle, icon: iconRightTriangle(15) },
      { id: 'axes', label: w.toolAxes, icon: iconAxes(15) },
      { id: 'formula', label: w.toolFormula, icon: iconSigma(15) },
      { id: 'text', label: w.toolText, icon: iconType(15) },
    ];

    const hintText =
      this.tool === 'formula'
        ? w.formulaPlaceHint
        : this.tool === 'text'
          ? w.textPlaceHint
          : this.tool === 'select'
            ? w.selectHint
            : this.tool === 'triangle'
              ? tr.scratchpad.triangleHint
              : this.tool === 'ellipse'
                ? tr.scratchpad.ellipseHint
                : isWhiteboardShapeTool(this.tool)
                  ? tr.scratchpad.shapeHint
                  : this.autoAlign && this.tool === 'pen'
                    ? w.autoAlignHint
                    : '';

    return html`
      <div
        class="wb-shell"
        style="${hostVars}"
        role="dialog"
        aria-modal="true"
        aria-label="${w.title}"
      >
        <header class="wb-topbar">
          <div class="wb-top-group">
            <div class="wb-brand">
              ${iconPresentation(17)}
              <span>${w.title}</span>
            </div>

            <div class="wb-divider" aria-hidden="true"></div>

            <button
              type="button"
              class="wb-slide-pill ${this.drawerOpen ? 'is-active' : ''}"
              title="${w.slidesToggle}"
              aria-label="${w.slidesToggle}"
              @click="${() => (this.drawerOpen = !this.drawerOpen)}"
            >
              ${iconLayers(14)}
              <span class="wb-slide-count">${slideIdx + 1}/${totalSlides}</span>
              <span class="wb-slide-name">${slide.title}</span>
            </button>

            <button
              type="button"
              class="wb-btn"
              title="${w.prevSlide}"
              aria-label="${w.prevSlide}"
              ?disabled="${slideIdx <= 0}"
              @click="${() => this.stepSlide(-1)}"
            >
              ${iconArrowLeft(15)}
            </button>
            <button
              type="button"
              class="wb-btn"
              title="${w.nextSlide}"
              aria-label="${w.nextSlide}"
              ?disabled="${slideIdx >= totalSlides - 1}"
              @click="${() => this.stepSlide(1)}"
            >
              ${iconArrowRight(15)}
            </button>
            <button
              type="button"
              class="wb-btn"
              title="${w.newSlide}"
              aria-label="${w.newSlide}"
              @click="${() => this.addSlide()}"
            >
              ${iconPlus(15)}
            </button>
            <button
              type="button"
              class="wb-btn"
              title="${w.duplicateSlide}"
              aria-label="${w.duplicateSlide}"
              @click="${() => this.duplicateSlide()}"
            >
              ${iconCopy(14)}
            </button>
            <button
              type="button"
              class="wb-btn is-danger"
              title="${w.deleteSlide}"
              aria-label="${w.deleteSlide}"
              @click="${() => this.requestDeleteSlide(this.activeSlide.id)}"
            >
              ${iconTrash(14)}
            </button>
          </div>

          <div class="wb-top-group">
            <div class="wb-seg" role="group" aria-label="${w.bgLabel}">
              <button
                type="button"
                class="wb-seg-btn ${slide.background === 'auto' ? 'is-active' : ''}"
                title="${w.bgAutoTip}"
                aria-label="${w.bgAuto}"
                @click="${() => this.setBackground('auto')}"
              >
                <span>${w.bgAuto}</span>
              </button>
              <button
                type="button"
                class="wb-seg-btn ${slide.background === 'light' ? 'is-active' : ''}"
                title="${w.bgLight}"
                aria-label="${w.bgLight}"
                @click="${() => this.setBackground('light')}"
              >
                ${iconSun(13)}
                <span>${w.bgLight}</span>
              </button>
              <button
                type="button"
                class="wb-seg-btn ${slide.background === 'dark' ? 'is-active' : ''}"
                title="${w.bgDark}"
                aria-label="${w.bgDark}"
                @click="${() => this.setBackground('dark')}"
              >
                ${iconMoon(13)}
                <span>${w.bgDark}</span>
              </button>
            </div>

            <app-select
              class="wb-select"
              size="sm"
              .options="${[
                { value: 'none', label: w.gridNone },
                { value: 'grid', label: w.gridSquare },
                { value: 'dots', label: w.gridDots },
                { value: 'ruled', label: w.gridRuled },
                { value: 'axes', label: w.gridAxes },
              ]}"
              .value="${slide.grid}"
              @change="${(e: CustomEvent<SelectChangeDetail>) =>
                this.setGrid(e.detail.value as WhiteboardGrid)}"
            ></app-select>

            <button
              type="button"
              class="wb-btn ${this.snapToGrid ? 'is-active' : ''}"
              title="${tr.scratchpad.snapToggle}"
              aria-label="${tr.scratchpad.snapToggle}"
              aria-pressed="${this.snapToGrid ? 'true' : 'false'}"
              @click="${() => (this.snapToGrid = !this.snapToGrid)}"
            >
              ${iconSnapGrid(15)}
            </button>

            <button
              type="button"
              class="wb-btn ${this.autoAlign ? 'is-active' : ''}"
              title="${w.autoAlignTip}"
              aria-label="${w.autoAlign}"
              aria-pressed="${this.autoAlign ? 'true' : 'false'}"
              @click="${() => (this.autoAlign = !this.autoAlign)}"
            >
              ${iconShapeAlign(15)}
              <span>${w.autoAlign}</span>
            </button>
          </div>

          <div class="wb-top-group">
            <button
              type="button"
              class="wb-btn"
              title="${w.undo}"
              aria-label="${w.undo}"
              ?disabled="${!canUndo}"
              @click="${() => this.undo()}"
            >
              ${iconRotateCcw(15)}
            </button>
            <button
              type="button"
              class="wb-btn"
              title="${w.redo}"
              aria-label="${w.redo}"
              ?disabled="${!canRedo}"
              @click="${() => this.redo()}"
            >
              ${iconRotateCw(15)}
            </button>
            <button
              type="button"
              class="wb-btn is-danger"
              title="${w.clearSlide}"
              aria-label="${w.clearSlide}"
              ?disabled="${!hasContent}"
              @click="${() => this.requestClearSlide()}"
            >
              ${iconTrash(15)}
            </button>
            <button
              type="button"
              class="wb-btn"
              title="${w.exportPng}"
              aria-label="${w.exportPng}"
              @click="${() => this.exportPng()}"
            >
              ${iconDownload(15)}
              <span>PNG</span>
            </button>
            <div class="wb-divider" aria-hidden="true"></div>
            <button
              type="button"
              class="wb-btn"
              title="${tr.common.close} (Esc)"
              aria-label="${tr.common.close}"
              @click="${() => this.emitClose()}"
            >
              ${iconX(16)}
            </button>
          </div>
        </header>

        <div class="wb-stage">
          ${this.drawerOpen
            ? html`
                <aside class="wb-drawer" aria-label="${w.slidesList}">
                  <div class="wb-drawer-head">
                    <span>${w.slidesList} (${totalSlides})</span>
                    <button
                      type="button"
                      class="wb-mini-btn"
                      title="${w.newSlide}"
                      aria-label="${w.newSlide}"
                      @click="${() => this.addSlide()}"
                    >
                      ${iconPlus(14)}
                    </button>
                  </div>
                  <div class="wb-drawer-list">
                    ${this.deck.slides.map((item, idx) => {
                      const isActive = item.id === slide.id;
                      const objCount = item.elements.length + item.formulas.length + (item.texts?.length ?? 0);
                      const bgText =
                        item.background === 'light'
                          ? w.bgLight
                          : item.background === 'dark'
                            ? w.bgDark
                            : w.bgAuto;
                      return html`
                        <div
                          class="wb-slide-card ${isActive ? 'is-active' : ''}"
                          @click="${() => this.selectSlide(item.id)}"
                        >
                          <div class="wb-slide-card-row">
                            <div class="wb-slide-card-title">
                              <span class="wb-slide-idx">#${idx + 1}</span>
                              ${this.renamingSlideId === item.id
                                ? html`
                                    <input
                                      type="text"
                                      class="wb-slide-rename-input"
                                      .value="${this.renameDraft}"
                                      @click="${(e: Event) => e.stopPropagation()}"
                                      @input="${(e: InputEvent) =>
                                        (this.renameDraft = (e.target as HTMLInputElement).value)}"
                                      @blur="${() => this.commitRenameSlide()}"
                                      @keydown="${(e: KeyboardEvent) => {
                                        if (e.key === 'Enter') {
                                          e.preventDefault();
                                          this.commitRenameSlide();
                                        } else if (e.key === 'Escape') {
                                          e.stopPropagation();
                                          this.renamingSlideId = null;
                                        }
                                      }}"
                                    />
                                  `
                                : html`<span class="wb-slide-title-text">${item.title}</span>`}
                            </div>
                            <div class="wb-slide-card-actions" @click="${(e: Event) => e.stopPropagation()}">
                              <button
                                type="button"
                                class="wb-mini-btn"
                                title="${w.renameSlide}"
                                aria-label="${w.renameSlide}"
                                @click="${() => this.startRenameSlide(item)}"
                              >
                                ${iconEdit(12)}
                              </button>
                              <button
                                type="button"
                                class="wb-mini-btn"
                                title="${w.duplicateSlide}"
                                aria-label="${w.duplicateSlide}"
                                @click="${() => this.duplicateSlide(item.id)}"
                              >
                                ${iconCopy(12)}
                              </button>
                              <button
                                type="button"
                                class="wb-mini-btn"
                                title="${w.deleteSlide}"
                                aria-label="${w.deleteSlide}"
                                @click="${() => this.requestDeleteSlide(item.id)}"
                              >
                                ${iconTrash(12)}
                              </button>
                            </div>
                          </div>
                          <div class="wb-slide-card-meta">
                            <span>${bgText}</span>
                            <span>${w.objectsCount.replace('{n}', String(objCount))}</span>
                          </div>
                        </div>
                      `;
                    })}
                  </div>
                </aside>
              `
            : nothing}

          <div ${ref(this.canvasWrapRef)} class="wb-canvas-wrap">
            <canvas
              ${ref(this.canvasRef)}
              class="wb-canvas ${this.tool === 'select' ? 'is-select' : this.tool === 'formula' ? 'is-formula' : this.tool === 'text' ? 'is-text' : this.tool === 'eraser' ? 'is-eraser' : ''} ${this.rotatingActive ? 'is-rotating' : this.hoveringRotateHandle ? 'is-rotate-hover' : ''}"
              @pointerdown="${(e: PointerEvent) => {
                this.updateEraserCursor(e);
                this.handleCanvasPointerDown(e);
              }}"
              @pointermove="${(e: PointerEvent) => this.handleCanvasPointerMove(e)}"
              @pointerleave="${() => {
                this.eraserCursor = null;
              }}"
              @pointerup="${(e: PointerEvent) => this.handleCanvasPointerUp(e, false)}"
              @pointercancel="${(e: PointerEvent) => this.handleCanvasPointerUp(e, true)}"
            ></canvas>

            ${this.tool === 'eraser' && this.eraserCursor
              ? html`
                  <div
                    class="wb-eraser-cursor"
                    style="left: ${this.eraserCursor.x}px; top: ${this.eraserCursor.y}px; width: ${Math.max(8, this.eraserSize * vp.scale)}px; height: ${Math.max(8, this.eraserSize * vp.scale)}px;"
                  ></div>
                `
              : nothing}

            <div class="wb-formula-layer">
              ${slide.formulas.map((f) => {
                const isSel = this.selected?.kind === 'formula' && this.selected.id === f.id;
                const ink = palette.inks[f.colorIndex] ?? palette.inks[0];
                const pxX = vp.offsetX + f.x * vp.stageWidth;
                const pxY = vp.offsetY + f.y * vp.stageHeight;
                const effectiveScale = f.scale * vp.scale;
                return html`
                  <div
                    class="wb-formula-node ${isSel ? 'is-selected' : ''}"
                    style="left: ${pxX}px; top: ${pxY}px; color: ${ink}; transform: translate(-50%, -50%) scale(${effectiveScale});"
                    @pointerdown="${(e: PointerEvent) => this.handleNodePointerDown(e, f)}"
                    @pointermove="${(e: PointerEvent) => this.handleNodePointerMove(e)}"
                    @pointerup="${(e: PointerEvent) => this.handleNodePointerUp(e)}"
                    @pointercancel="${(e: PointerEvent) => this.handleNodePointerUp(e)}"
                    @dblclick="${(e: MouseEvent) => {
                      e.stopPropagation();
                      this.openFormulaEditor({
                        editingId: f.id,
                        x: f.x,
                        y: f.y,
                        latex: f.latex,
                        colorIndex: f.colorIndex,
                        scale: f.scale,
                      });
                    }}"
                  >
                    ${isSel
                      ? html`
                          <div class="wb-formula-actions" @pointerdown="${(e: Event) => e.stopPropagation()}">
                            <button
                              type="button"
                              class="wb-mini-btn"
                              title="${w.editFormula}"
                              aria-label="${w.editFormula}"
                              @click="${() =>
                                this.openFormulaEditor({
                                  editingId: f.id,
                                  x: f.x,
                                  y: f.y,
                                  latex: f.latex,
                                  colorIndex: f.colorIndex,
                                  scale: f.scale,
                                })}"
                            >
                              ${iconEdit(12)}
                            </button>
                            <button
                              type="button"
                              class="wb-mini-btn"
                              title="${w.scaleDown}"
                              aria-label="${w.scaleDown}"
                              @click="${() => this.adjustFormulaScale(f.id, -0.15)}"
                            >
                              −
                            </button>
                            <button
                              type="button"
                              class="wb-mini-btn"
                              title="${w.scaleUp}"
                              aria-label="${w.scaleUp}"
                              @click="${() => this.adjustFormulaScale(f.id, 0.15)}"
                            >
                              +
                            </button>
                            <button
                              type="button"
                              class="wb-mini-btn"
                              title="${w.deleteSelected}"
                              aria-label="${w.deleteSelected}"
                              @click="${() => this.deleteSelected()}"
                            >
                              ${iconTrash(12)}
                            </button>
                          </div>
                        `
                      : nothing}
                    <div class="wb-formula-rendered">${renderMath(f.latex, true)}</div>
                  </div>
                `;
              })}

              ${(slide.texts ?? []).map((tb) => {
                const isSel = this.selected?.kind === 'text' && this.selected.id === tb.id;
                const ink = palette.inks[tb.colorIndex] ?? palette.inks[0];
                const pxX = vp.offsetX + tb.x * vp.stageWidth;
                const pxY = vp.offsetY + tb.y * vp.stageHeight;
                const effectiveScale = tb.scale * vp.scale;
                return html`
                  <div
                    class="wb-formula-node ${isSel ? 'is-selected' : ''}"
                    style="left: ${pxX}px; top: ${pxY}px; color: ${ink}; transform: translate(-50%, -50%) scale(${effectiveScale});"
                    @pointerdown="${(e: PointerEvent) => this.handleNodePointerDown(e, tb)}"
                    @pointermove="${(e: PointerEvent) => this.handleNodePointerMove(e)}"
                    @pointerup="${(e: PointerEvent) => this.handleNodePointerUp(e)}"
                    @pointercancel="${(e: PointerEvent) => this.handleNodePointerUp(e)}"
                    @dblclick="${(e: MouseEvent) => {
                      e.stopPropagation();
                      this.openInlineComposer({
                        editingId: tb.id,
                        x: tb.x,
                        y: tb.y,
                        content: tb.text,
                        colorIndex: tb.colorIndex,
                        scale: tb.scale,
                        bold: Boolean(tb.bold),
                      });
                    }}"
                  >
                    ${isSel
                      ? html`
                          <div class="wb-formula-actions" @pointerdown="${(e: Event) => e.stopPropagation()}">
                            <button
                              type="button"
                              class="wb-mini-btn"
                              title="${w.editText}"
                              aria-label="${w.editText}"
                              @click="${() =>
                                this.openInlineComposer({
                                  editingId: tb.id,
                                  x: tb.x,
                                  y: tb.y,
                                  content: tb.text,
                                  colorIndex: tb.colorIndex,
                                  scale: tb.scale,
                                  bold: Boolean(tb.bold),
                                })}"
                            >
                              ${iconEdit(12)}
                            </button>
                            <button
                              type="button"
                              class="wb-mini-btn wb-mini-bold ${tb.bold ? 'is-active' : ''}"
                              title="${w.textBold}"
                              aria-label="${w.textBold}"
                              @click="${() => this.toggleTextBold(tb.id)}"
                            >
                              B
                            </button>
                            <button
                              type="button"
                              class="wb-mini-btn"
                              title="${w.scaleDown}"
                              aria-label="${w.scaleDown}"
                              @click="${() => this.adjustTextScale(tb.id, -0.15)}"
                            >
                              −
                            </button>
                            <button
                              type="button"
                              class="wb-mini-btn"
                              title="${w.scaleUp}"
                              aria-label="${w.scaleUp}"
                              @click="${() => this.adjustTextScale(tb.id, 0.15)}"
                            >
                              +
                            </button>
                            <button
                              type="button"
                              class="wb-mini-btn"
                              title="${w.deleteSelected}"
                              aria-label="${w.deleteSelected}"
                              @click="${() => this.deleteSelected()}"
                            >
                              ${iconTrash(12)}
                            </button>
                          </div>
                        `
                      : nothing}
                    <div class="wb-text-rendered ${tb.bold ? 'is-bold' : ''}">${renderInlineMathText(tb.text)}</div>
                  </div>
                `;
              })}
            </div>

            ${this.inlineComposer
              ? (() => {
                  const c = this.inlineComposer;
                  const pos = this.computeComposerPosition(c);
                  const titleText = c.editingId ? w.editText : w.addText;
                  return html`
                    <div
                      class="wb-inline-composer is-text"
                      style="left: ${pos.left}px; top: ${pos.top}px;"
                      role="dialog"
                      aria-label="${titleText}"
                      @pointerdown="${(e: Event) => e.stopPropagation()}"
                    >
                      <div class="wb-formula-modal-head">
                        <span>${titleText}</span>
                        <span class="wb-inline-hint">${w.inlineSaveHint}</span>
                        <button
                          type="button"
                          class="wb-mini-btn"
                          aria-label="${tr.common.close}"
                          @click="${() => (this.inlineComposer = null)}"
                        >
                          ${iconX(14)}
                        </button>
                      </div>

                      <textarea
                        ${ref(this.composerTextareaRef)}
                        class="wb-formula-input"
                        .value="${c.content}"
                        placeholder="${w.textPlaceholder}"
                        @input="${(e: InputEvent) => {
                          if (!this.inlineComposer) return;
                          this.inlineComposer = {
                            ...this.inlineComposer,
                            content: (e.target as HTMLTextAreaElement).value,
                          };
                        }}"
                        @keydown="${(e: KeyboardEvent) => {
                          if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                            e.preventDefault();
                            this.saveInlineComposer();
                          }
                        }}"
                      ></textarea>

                      <div
                        class="wb-formula-preview is-text-preview"
                        style="color: ${palette.inks[c.colorIndex] ?? palette.inks[0]}; font-weight: ${c.bold ? '700' : '400'};"
                      >
                        ${c.content.trim()
                          ? renderInlineMathText(c.content)
                          : html`<span class="wb-formula-preview-empty">${w.textPreviewEmpty}</span>`}
                      </div>

                      <div class="wb-formula-footer">
                        <div class="wb-dock-group">
                          <button
                            type="button"
                            class="wb-size-btn wb-mini-bold ${c.bold ? 'is-active' : ''}"
                            title="${w.textBold}"
                            aria-label="${w.textBold}"
                            @click="${() => {
                              if (this.inlineComposer) {
                                this.inlineComposer = {
                                  ...this.inlineComposer,
                                  bold: !this.inlineComposer.bold,
                                };
                              }
                            }}"
                          >
                            B
                          </button>
                          ${BLOCK_SCALES.map(
                            (sc) => html`
                              <button
                                type="button"
                                class="wb-size-btn ${Math.abs(c.scale - sc) < 0.08 ? 'is-active' : ''}"
                                @click="${() => {
                                  if (this.inlineComposer) {
                                    this.inlineComposer = { ...this.inlineComposer, scale: sc };
                                  }
                                }}"
                              >
                                ${sc}×
                              </button>
                            `
                          )}
                        </div>

                        <div class="wb-dock-group">
                          <button
                            type="button"
                            class="wb-btn"
                            @click="${() => (this.inlineComposer = null)}"
                          >
                            ${tr.viewer.cancel}
                          </button>
                          <button
                            type="button"
                            class="wb-primary-btn"
                            ?disabled="${!c.content.trim()}"
                            @click="${() => this.saveInlineComposer()}"
                          >
                            ${iconCheck(14)}
                            <span>${w.insertText}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  `;
                })()
              : nothing}

            ${this.hudText
              ? html`<div class="wb-hud" aria-live="polite">${this.hudText}</div>`
              : nothing}

            ${hintText ? html`<div class="wb-hint">${hintText}</div>` : nothing}

            <div class="wb-dock" role="toolbar" aria-label="${w.toolsToolbar}">
              <div class="wb-dock-group">
                ${tools.map(
                  (item) => html`
                    <button
                      type="button"
                      class="wb-btn ${this.tool === item.id ? 'is-active' : ''}"
                      title="${item.label}"
                      aria-label="${item.label}"
                      aria-pressed="${this.tool === item.id ? 'true' : 'false'}"
                      @click="${() => {
                        this.tool = item.id;
                        if (item.id !== 'select') {
                          this.selected = null;
                          this.scheduleRedraw();
                        }
                      }}"
                    >
                      ${item.icon}
                    </button>
                  `
                )}
              </div>

              <div class="wb-divider" aria-hidden="true"></div>

              ${this.tool === 'eraser'
                ? html`
                    <div
                      class="wb-eraser-group"
                      role="group"
                      aria-label="${w.eraserSize}"
                      title="${w.eraserSize}"
                    >
                      ${ERASER_SIZE_OPTIONS.map((sz, idx) => {
                        const dotPx = [7, 11, 15, 19][idx] ?? 12;
                        const active = Math.abs(this.eraserSize - sz) < 1;
                        return html`
                          <button
                            type="button"
                            class="wb-eraser-dot-btn ${active ? 'is-active' : ''}"
                            title="${w.eraserSize}: ${sz} px"
                            aria-label="${w.eraserSize} ${sz} px"
                            aria-pressed="${active ? 'true' : 'false'}"
                            @click="${() => this.setEraserSize(sz)}"
                          >
                            <span
                              class="wb-eraser-dot"
                              style="width: ${dotPx}px; height: ${dotPx}px;"
                            ></span>
                          </button>
                        `;
                      })}
                      <input
                        type="range"
                        class="wb-eraser-range"
                        min="8"
                        max="72"
                        step="1"
                        .value="${String(this.eraserSize)}"
                        aria-label="${w.eraserSize}"
                        @input="${(e: Event) =>
                          this.setEraserSize(Number((e.target as HTMLInputElement).value))}"
                      />
                      <span class="wb-eraser-value">${this.eraserSize}px</span>
                    </div>
                  `
                : html`
                    <div class="wb-dock-group">
                      ${palette.inks.map(
                        (color, idx) => html`
                          <button
                            type="button"
                            class="wb-color-dot ${this.inkIndex === idx ? 'is-active' : ''}"
                            style="background: ${color};"
                            aria-label="${tr.scratchpad.inkColor} ${idx + 1}"
                            title="${tr.scratchpad.inkColor} ${idx + 1}"
                            @click="${() => this.applyColorToSelected(idx)}"
                          ></button>
                        `
                      )}
                    </div>

                    <div class="wb-divider" aria-hidden="true"></div>

                    <div class="wb-dock-group">
                      ${([
                        { w: 1, label: 'S' },
                        { w: 2.5, label: 'M' },
                        { w: 5.5, label: 'L' },
                      ] as const).map(
                        (sz) => html`
                          <button
                            type="button"
                            class="wb-size-btn ${Math.abs(this.strokeWidth - sz.w) < 0.25 ? 'is-active' : ''}"
                            @click="${() => this.applyWidthToSelected(sz.w)}"
                          >
                            ${sz.label}
                          </button>
                        `
                      )}
                      <button
                        type="button"
                        class="wb-btn ${this.dashedLine ? 'is-active' : ''}"
                        title="${tr.scratchpad.dashedToggle}"
                        aria-label="${tr.scratchpad.dashedToggle}"
                        aria-pressed="${this.dashedLine ? 'true' : 'false'}"
                        @click="${() => this.toggleDashed()}"
                      >
                        ${iconDashedLine(15)}
                      </button>
                    </div>
                  `}

              ${this.tool === 'pen'
                ? html`
                    <div class="wb-divider" aria-hidden="true"></div>
                    <div
                      class="wb-smooth-group"
                      role="group"
                      aria-label="${w.smoothingLabel}"
                      title="${w.smoothingLabel}"
                    >
                      <span class="wb-smooth-icon">${iconBezierCurve(14)}</span>
                      <div class="wb-smooth-seg">
                        ${STROKE_SMOOTHING_LEVELS.map((lvl) => {
                          const label =
                            lvl === 'off'
                              ? w.smoothingOff
                              : lvl === 'low'
                                ? w.smoothingLow
                                : lvl === 'medium'
                                  ? w.smoothingMedium
                                  : w.smoothingHigh;
                          return html`
                            <button
                              type="button"
                              class="wb-smooth-btn ${this.smoothingLevel === lvl ? 'is-active' : ''}"
                              aria-pressed="${this.smoothingLevel === lvl ? 'true' : 'false'}"
                              @click="${() => this.setSmoothingLevel(lvl)}"
                            >
                              ${label}
                            </button>
                          `;
                        })}
                      </div>
                    </div>
                  `
                : nothing}

              ${this.selected
                ? html`
                    <div class="wb-divider" aria-hidden="true"></div>
                    ${this.selected.kind === 'shape'
                      ? html`
                          <div class="wb-dock-group">
                            <button
                              type="button"
                              class="wb-btn"
                              title="${w.sendToBack} (Ctrl+[)"
                              aria-label="${w.sendToBack}"
                              ?disabled="${this.selected.index <= 0}"
                              @click="${() => this.reorderSelectedElement('back')}"
                            >
                              ${iconSendToBack(15)}
                            </button>
                            <button
                              type="button"
                              class="wb-btn"
                              title="${w.bringToFront} (Ctrl+])"
                              aria-label="${w.bringToFront}"
                              ?disabled="${this.selected.index >= slide.elements.length - 1}"
                              @click="${() => this.reorderSelectedElement('front')}"
                            >
                              ${iconBringToFront(15)}
                            </button>
                          </div>
                        `
                      : nothing}
                    <button
                      type="button"
                      class="wb-btn is-danger"
                      title="${w.deleteSelected} (Del)"
                      aria-label="${w.deleteSelected}"
                      @click="${() => this.deleteSelected()}"
                    >
                      ${iconTrash(15)}
                    </button>
                  `
                : nothing}
            </div>
          </div>
        </div>

        <app-modal
          .open="${sc !== null}"
          .caption="${sc?.kind === 'delete' ? w.deleteConfirmTitle : w.clearConfirmTitle}"
          size="sm"
          hideclose
          @close="${() => (this.slideConfirm = null)}"
        >
          <p class="wb-confirm-text">${confirmText}</p>
          <app-button slot="footer" size="sm" variant="secondary" @click="${() => (this.slideConfirm = null)}">
            ${tr.viewer.cancel}
          </app-button>
          <app-button slot="footer" size="sm" variant="danger" @click="${() => this.runSlideConfirm()}">
            ${sc?.kind === 'delete' ? w.deleteSlide : w.clearSlide}
          </app-button>
        </app-modal>

        <viewer-latex-builder
          .lang="${this.lang}"
          .open="${this.formulaEditor !== null}"
          .initialLatex="${this.formulaEditor?.latex ?? ''}"
          .initialDisplayMode="${true}"
          @latex-insert="${(e: CustomEvent<LatexInsertDetail>) => this.applyFormulaBuilder(e.detail)}"
          @latex-close="${() => (this.formulaEditor = null)}"
        ></viewer-latex-builder>
      </div>
    `;
  }
}
