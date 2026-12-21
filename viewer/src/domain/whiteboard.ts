import {
  type NormalizedPoint,
  type PixelPoint,
  type ShapeElement,
  type ShapeKind,
  computeAxesGeometry,
  computeEllipseGeometry,
  computeRectGeometry,
  computeTriangleVertices,
  snapAngleEndpoint,
} from './scratchpad-draw';
import type { BezierSegment } from './stroke-simplify';

export type WhiteboardShapeKind =
  | ShapeKind
  | 'doubleArrow'
  | 'diamond'
  | 'rightTriangle';

export type WhiteboardTool = 'select' | 'pen' | 'eraser' | WhiteboardShapeKind | 'formula' | 'text';

// the board background defaults to the app theme ("auto"); the light/dark
// buttons override it independently of the theme
export type WhiteboardBackground = 'auto' | 'light' | 'dark';
export type WhiteboardGrid = 'none' | 'grid' | 'dots' | 'ruled' | 'axes';

export interface WhiteboardShapeElement {
  kind: 'wb-shape';
  id: string;
  shape: WhiteboardShapeKind;
  colorIndex: number;
  width: number;
  start: NormalizedPoint;
  end: NormalizedPoint;
  constrain?: boolean;
  dashed?: boolean;
  baseOffset?: number;
  rotation?: number;
}

export interface WhiteboardStrokeElement {
  kind: 'stroke';
  id?: string;
  tool: 'pen' | 'eraser';
  colorIndex: number;
  width: number;
  dashed?: boolean;
  points: NormalizedPoint[];
  segments?: BezierSegment[];
  rotation?: number;
}

export type WhiteboardDrawElement =
  | WhiteboardStrokeElement
  | ShapeElement
  | WhiteboardShapeElement;

export interface WhiteboardFormulaElement {
  kind: 'formula';
  id: string;
  x: number;
  y: number;
  latex: string;
  colorIndex: number;
  scale: number;
}

export interface WhiteboardTextElement {
  kind: 'text';
  id: string;
  x: number;
  y: number;
  text: string;
  colorIndex: number;
  scale: number;
  bold?: boolean;
}

export type WhiteboardSelectedTarget =
  | { kind: 'shape'; index: number }
  | { kind: 'formula'; id: string }
  | { kind: 'text'; id: string };

export interface WhiteboardSlide {
  id: string;
  title: string;
  updatedAt: number;
  background: WhiteboardBackground;
  grid: WhiteboardGrid;
  elements: WhiteboardDrawElement[];
  formulas: WhiteboardFormulaElement[];
  texts: WhiteboardTextElement[];
}

export interface WhiteboardDeck {
  activeSlideId: string;
  slides: WhiteboardSlide[];
}

export interface WhiteboardPalette {
  mode: 'light' | 'dark';
  bgCanvas: string;
  bgSurface: string;
  bgSubtle: string;
  borderSubtle: string;
  textPrimary: string;
  textMuted: string;
  gridColor: string;
  inks: string[];
}

export const WHITEBOARD_STORAGE_KEY = 'matanviewer_whiteboard_deck_v1';
export const WHITEBOARD_GRID_STEP = 26;
export const WHITEBOARD_LOGICAL_WIDTH = 1200;
export const WHITEBOARD_LOGICAL_HEIGHT = 750;
export const ERASER_SIZE_OPTIONS = [12, 22, 36, 56] as const;
export const DEFAULT_ERASER_SIZE = 22;

/**
 * Returns the logical stroke diameter for an eraser stroke.
 * Legacy saved decks stored pen-scale widths (1 / 2.5 / 5.5); newer strokes store
 * explicit logical pixel diameters (>= 8).
 */
export function getEraserStrokeWidth(rawWidth: number): number {
  const safe = Number.isFinite(rawWidth) && rawWidth > 0 ? rawWidth : 2.5;
  return safe >= 8 ? safe : Math.max(10, safe * 3.4);
}

export interface WhiteboardViewport {
  width: number;
  height: number;
  scale: number;
  offsetX: number;
  offsetY: number;
  stageWidth: number;
  stageHeight: number;
}

export interface WhiteboardBounds {
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
}

function clampWorldCoord(value: number, fallback = 0.5): number {
  if (!Number.isFinite(value)) return fallback;
  return Math.min(3, Math.max(-2, value));
}

export function computeWhiteboardViewport(width: number, height: number): WhiteboardViewport {
  const safeW = Math.max(1, width);
  const safeH = Math.max(1, height);
  const scale = Math.min(
    safeW / WHITEBOARD_LOGICAL_WIDTH,
    safeH / WHITEBOARD_LOGICAL_HEIGHT
  );
  const stageWidth = WHITEBOARD_LOGICAL_WIDTH * scale;
  const stageHeight = WHITEBOARD_LOGICAL_HEIGHT * scale;
  const offsetX = (safeW - stageWidth) / 2;
  const offsetY = (safeH - stageHeight) / 2;
  return {
    width: safeW,
    height: safeH,
    scale,
    offsetX,
    offsetY,
    stageWidth,
    stageHeight,
  };
}

export function getWhiteboardVisibleBounds(width: number, height: number): WhiteboardBounds {
  const vp = computeWhiteboardViewport(width, height);
  return {
    minX: -vp.offsetX / vp.stageWidth,
    maxX: (vp.width - vp.offsetX) / vp.stageWidth,
    minY: -vp.offsetY / vp.stageHeight,
    maxY: (vp.height - vp.offsetY) / vp.stageHeight,
  };
}

export function whiteboardNormToScreen(
  pt: NormalizedPoint,
  width: number,
  height: number
): PixelPoint {
  const vp = computeWhiteboardViewport(width, height);
  return {
    x: vp.offsetX + pt.x * vp.stageWidth,
    y: vp.offsetY + pt.y * vp.stageHeight,
  };
}

export function whiteboardScreenToNorm(
  px: PixelPoint,
  width: number,
  height: number
): NormalizedPoint {
  const vp = computeWhiteboardViewport(width, height);
  return {
    x: (px.x - vp.offsetX) / vp.stageWidth,
    y: (px.y - vp.offsetY) / vp.stageHeight,
  };
}

export function snapWhiteboardPointToGrid(
  pt: NormalizedPoint,
  step = WHITEBOARD_GRID_STEP
): NormalizedPoint {
  if (step <= 0) return { x: pt.x, y: pt.y };
  const cx = WHITEBOARD_LOGICAL_WIDTH / 2;
  const cy = WHITEBOARD_LOGICAL_HEIGHT / 2;
  const lx = pt.x * WHITEBOARD_LOGICAL_WIDTH;
  const ly = pt.y * WHITEBOARD_LOGICAL_HEIGHT;
  return {
    x: (cx + Math.round((lx - cx) / step) * step) / WHITEBOARD_LOGICAL_WIDTH,
    y: (cy + Math.round((ly - cy) / step) * step) / WHITEBOARD_LOGICAL_HEIGHT,
  };
}

const LIGHT_INKS = ['#0f172a', '#4f46e5', '#059669', '#d97706', '#dc2626', '#7c3aed'];
const DARK_INKS = ['#f8fafc', '#818cf8', '#34d399', '#fbbf24', '#fb7185', '#c084fc'];

export function createWhiteboardId(prefix = 'wb'): string {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

export function createEmptySlide(title: string, background: WhiteboardBackground = 'auto', grid: WhiteboardGrid = 'grid'): WhiteboardSlide {
  return {
    id: createWhiteboardId('slide'),
    title,
    updatedAt: Date.now(),
    background,
    grid,
    elements: [],
    formulas: [],
    texts: [],
  };
}

export function createDefaultDeck(defaultTitlePrefix = 'Slide'): WhiteboardDeck {
  const first = createEmptySlide(`${defaultTitlePrefix} 1`);
  return {
    activeSlideId: first.id,
    slides: [first],
  };
}

function normalizeSlide(raw: Partial<WhiteboardSlide>, fallbackTitle: string): WhiteboardSlide {
  const bg: WhiteboardBackground =
    raw.background === 'light' || raw.background === 'dark' || raw.background === 'auto'
      ? raw.background
      : 'auto';
  const grid: WhiteboardGrid =
    raw.grid === 'none' ||
    raw.grid === 'grid' ||
    raw.grid === 'dots' ||
    raw.grid === 'ruled' ||
    raw.grid === 'axes'
      ? raw.grid
      : 'grid';
  const elements = Array.isArray(raw.elements)
    ? (raw.elements as WhiteboardDrawElement[]).filter(
        (el) => !(el && el.kind === 'stroke' && el.tool === 'eraser')
      )
    : [];
  const formulas = Array.isArray(raw.formulas)
    ? (raw.formulas as WhiteboardFormulaElement[]).map((f) => ({
        kind: 'formula' as const,
        id: typeof f.id === 'string' && f.id ? f.id : createWhiteboardId('fml'),
        x: clampWorldCoord(typeof f.x === 'number' ? f.x : 0.5),
        y: clampWorldCoord(typeof f.y === 'number' ? f.y : 0.5),
        latex: typeof f.latex === 'string' ? f.latex : '',
        colorIndex: typeof f.colorIndex === 'number' && Number.isFinite(f.colorIndex) ? f.colorIndex : 0,
        scale: typeof f.scale === 'number' && Number.isFinite(f.scale) ? Math.min(2.5, Math.max(0.6, f.scale)) : 1,
      }))
    : [];
  const texts = Array.isArray(raw.texts)
    ? (raw.texts as WhiteboardTextElement[]).map((t) => ({
        kind: 'text' as const,
        id: typeof t.id === 'string' && t.id ? t.id : createWhiteboardId('txt'),
        x: clampWorldCoord(typeof t.x === 'number' ? t.x : 0.5),
        y: clampWorldCoord(typeof t.y === 'number' ? t.y : 0.5),
        text: typeof t.text === 'string' ? t.text : '',
        colorIndex: typeof t.colorIndex === 'number' && Number.isFinite(t.colorIndex) ? t.colorIndex : 0,
        scale: typeof t.scale === 'number' && Number.isFinite(t.scale) ? Math.min(2.5, Math.max(0.6, t.scale)) : 1,
        ...(t.bold ? { bold: true } : {}),
      }))
    : [];

  return {
    id: typeof raw.id === 'string' && raw.id ? raw.id : createWhiteboardId('slide'),
    title: typeof raw.title === 'string' && raw.title.trim() ? raw.title.trim() : fallbackTitle,
    updatedAt: typeof raw.updatedAt === 'number' && Number.isFinite(raw.updatedAt) ? raw.updatedAt : Date.now(),
    background: bg,
    grid,
    elements,
    formulas,
    texts,
  };
}

export function loadWhiteboardDeck(defaultTitlePrefix = 'Slide'): WhiteboardDeck {
  try {
    const raw = localStorage.getItem(WHITEBOARD_STORAGE_KEY);
    if (!raw) return createDefaultDeck(defaultTitlePrefix);
    const parsed = JSON.parse(raw) as Partial<WhiteboardDeck>;
    if (!Array.isArray(parsed.slides) || parsed.slides.length === 0) {
      return createDefaultDeck(defaultTitlePrefix);
    }
    const slides = parsed.slides.map((s, idx) =>
      normalizeSlide(s, `${defaultTitlePrefix} ${idx + 1}`)
    );
    const activeExists = slides.some((s) => s.id === parsed.activeSlideId);
    return {
      activeSlideId: activeExists ? (parsed.activeSlideId as string) : slides[0].id,
      slides,
    };
  } catch {
    return createDefaultDeck(defaultTitlePrefix);
  }
}

export function saveWhiteboardDeck(deck: WhiteboardDeck): void {
  try {
    localStorage.setItem(WHITEBOARD_STORAGE_KEY, JSON.stringify(deck));
  } catch {
    // ignore quota errors
  }
}

export function addSlideToDeck(
  deck: WhiteboardDeck,
  title: string,
  inheritFrom?: WhiteboardSlide
): WhiteboardDeck {
  const slide = createEmptySlide(
    title,
    inheritFrom?.background ?? 'auto',
    inheritFrom?.grid ?? 'grid'
  );
  const slides = [...deck.slides, slide];
  return { activeSlideId: slide.id, slides };
}

export function duplicateSlideInDeck(
  deck: WhiteboardDeck,
  slideId: string,
  copySuffix = 'copy'
): WhiteboardDeck {
  const idx = deck.slides.findIndex((s) => s.id === slideId);
  if (idx < 0) return deck;
  const src = deck.slides[idx];
  const clone: WhiteboardSlide = {
    ...src,
    id: createWhiteboardId('slide'),
    title: `${src.title} (${copySuffix})`,
    updatedAt: Date.now(),
    elements: src.elements.map((el) =>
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
    ),
    formulas: src.formulas.map((f) => ({ ...f, id: createWhiteboardId('fml') })),
    texts: (src.texts ?? []).map((t) => ({ ...t, id: createWhiteboardId('txt') })),
  };
  const slides = [...deck.slides.slice(0, idx + 1), clone, ...deck.slides.slice(idx + 1)];
  return { activeSlideId: clone.id, slides };
}

export function deleteSlideFromDeck(
  deck: WhiteboardDeck,
  slideId: string,
  fallbackTitle = 'Slide 1'
): WhiteboardDeck {
  const idx = deck.slides.findIndex((s) => s.id === slideId);
  if (idx < 0) return deck;
  if (deck.slides.length <= 1) {
    const fresh = createEmptySlide(fallbackTitle, deck.slides[0]?.background ?? 'auto', deck.slides[0]?.grid ?? 'grid');
    return { activeSlideId: fresh.id, slides: [fresh] };
  }
  const slides = deck.slides.filter((s) => s.id !== slideId);
  const nextActive =
    deck.activeSlideId === slideId
      ? slides[Math.min(idx, slides.length - 1)].id
      : deck.activeSlideId;
  return { activeSlideId: nextActive, slides };
}

// the next automatic slide title: slides.length + 1 collides with existing
// titles after deletions (e.g. [Slide 2] -> "Slide 2" again), so the first
// free index is used instead
export function nextWhiteboardSlideTitle(deck: WhiteboardDeck, prefix = 'Slide'): string {
  const used = new Set(deck.slides.map((s) => s.title));
  let n = deck.slides.length + 1;
  let title = `${prefix} ${n}`;
  while (used.has(title)) {
    n += 1;
    title = `${prefix} ${n}`;
  }
  return title;
}

export function renameSlideInDeck(
  deck: WhiteboardDeck,
  slideId: string,
  nextTitle: string
): WhiteboardDeck {
  const trimmed = nextTitle.trim();
  if (!trimmed) return deck;
  return {
    ...deck,
    slides: deck.slides.map((s) =>
      s.id === slideId ? { ...s, title: trimmed, updatedAt: Date.now() } : s
    ),
  };
}

export function resolveWhiteboardPalette(
  background: WhiteboardBackground,
  appIsDark: boolean
): WhiteboardPalette {
  const resolved: 'light' | 'dark' =
    background === 'auto' ? (appIsDark ? 'dark' : 'light') : background;

  if (resolved === 'light') {
    return {
      mode: 'light',
      bgCanvas: '#ffffff',
      bgSurface: '#f8fafc',
      bgSubtle: '#f1f5f9',
      borderSubtle: '#cbd5e1',
      textPrimary: '#0f172a',
      textMuted: '#475569',
      gridColor: '#cbd5e1',
      inks: [...LIGHT_INKS],
    };
  }

  return {
    mode: 'dark',
    bgCanvas: '#0b1120',
    bgSurface: '#111827',
    bgSubtle: '#1e293b',
    borderSubtle: '#334155',
    textPrimary: '#f8fafc',
    textMuted: '#94a3b8',
    gridColor: '#334155',
    inks: [...DARK_INKS],
  };
}

export function isWhiteboardShapeTool(tool: WhiteboardTool): tool is WhiteboardShapeKind {
  return (
    tool !== 'select' &&
    tool !== 'pen' &&
    tool !== 'eraser' &&
    tool !== 'formula' &&
    tool !== 'text'
  );
}

export function isShapeDrawElement(
  el: WhiteboardDrawElement
): el is ShapeElement | WhiteboardShapeElement {
  return el.kind === 'shape' || el.kind === 'wb-shape';
}

export function isPenStrokeElement(
  el: WhiteboardDrawElement
): el is WhiteboardStrokeElement {
  return el.kind === 'stroke' && el.tool === 'pen';
}

export function isSelectableDrawElement(
  el: WhiteboardDrawElement
): el is ShapeElement | WhiteboardShapeElement | WhiteboardStrokeElement {
  return isShapeDrawElement(el) || isPenStrokeElement(el);
}

function clampDeltaToBounds(
  minX: number,
  maxX: number,
  minY: number,
  maxY: number,
  dx: number,
  dy: number,
  bounds: WhiteboardBounds
): { dx: number; dy: number } {
  const lowDx = bounds.minX - minX;
  const highDx = bounds.maxX - maxX;
  const lowDy = bounds.minY - minY;
  const highDy = bounds.maxY - maxY;

  const clampedDx =
    lowDx <= highDx
      ? Math.max(lowDx, Math.min(highDx, dx))
      : dx < 0
        ? Math.max(lowDx, dx)
        : Math.min(highDx, dx);
  const clampedDy =
    lowDy <= highDy
      ? Math.max(lowDy, Math.min(highDy, dy))
      : dy < 0
        ? Math.max(lowDy, dy)
        : Math.min(highDy, dy);

  return { dx: clampedDx, dy: clampedDy };
}

export function normalizeAngleRad(angle: number): number {
  let a = angle;
  while (a <= -Math.PI) a += Math.PI * 2;
  while (a > Math.PI) a -= Math.PI * 2;
  return Object.is(a, -0) ? 0 : a;
}

export function rotatePointLogical(
  x: number,
  y: number,
  cx: number,
  cy: number,
  angle: number
): PixelPoint {
  if (!angle) return { x, y };
  const cos = Math.cos(angle);
  const sin = Math.sin(angle);
  const dx = x - cx;
  const dy = y - cy;
  return {
    x: cx + dx * cos - dy * sin,
    y: cy + dx * sin + dy * cos,
  };
}

export function getElementBoundingBoxLogical(
  el: ShapeElement | WhiteboardShapeElement | WhiteboardStrokeElement
): { left: number; top: number; right: number; bottom: number } {
  return isShapeDrawElement(el)
    ? getShapeBoundingBoxLogical(el)
    : getStrokeBoundingBoxLogical(el);
}

export function getElementCenterLogical(
  el: ShapeElement | WhiteboardShapeElement | WhiteboardStrokeElement
): PixelPoint {
  const box = getElementBoundingBoxLogical(el);
  return {
    x: (box.left + box.right) / 2,
    y: (box.top + box.bottom) / 2,
  };
}

function getRotatedBoxBoundsLogical(
  box: { left: number; top: number; right: number; bottom: number },
  angle: number
): { left: number; top: number; right: number; bottom: number } {
  if (!angle) return box;
  const cx = (box.left + box.right) / 2;
  const cy = (box.top + box.bottom) / 2;
  const corners = [
    rotatePointLogical(box.left, box.top, cx, cy, angle),
    rotatePointLogical(box.right, box.top, cx, cy, angle),
    rotatePointLogical(box.right, box.bottom, cx, cy, angle),
    rotatePointLogical(box.left, box.bottom, cx, cy, angle),
  ];
  return {
    left: Math.min(corners[0].x, corners[1].x, corners[2].x, corners[3].x),
    top: Math.min(corners[0].y, corners[1].y, corners[2].y, corners[3].y),
    right: Math.max(corners[0].x, corners[1].x, corners[2].x, corners[3].x),
    bottom: Math.max(corners[0].y, corners[1].y, corners[2].y, corners[3].y),
  };
}

export function getRotateHandlePosLogical(
  el: ShapeElement | WhiteboardShapeElement | WhiteboardStrokeElement,
  vpScale = 1
): { stemStart: PixelPoint; knob: PixelPoint; knobRadius: number } {
  const box = getElementBoundingBoxLogical(el);
  const cx = (box.left + box.right) / 2;
  const cy = (box.top + box.bottom) / 2;
  const invScale = 1 / Math.max(0.25, vpScale);
  const stemLen = 24 * invScale;
  const angle = el.rotation ?? 0;
  return {
    stemStart: rotatePointLogical(cx, box.top - 6, cx, cy, angle),
    knob: rotatePointLogical(cx, box.top - 6 - stemLen, cx, cy, angle),
    knobRadius: 5.5 * invScale,
  };
}

export function hitTestWhiteboardRotateHandle(
  elements: readonly WhiteboardDrawElement[],
  selectedIndex: number | null,
  pt: NormalizedPoint,
  width: number,
  height: number,
  hitRadiusPx = 14
): boolean {
  if (selectedIndex === null || selectedIndex < 0 || selectedIndex >= elements.length) {
    return false;
  }
  const el = elements[selectedIndex];
  if (!isSelectableDrawElement(el)) return false;
  const vp = computeWhiteboardViewport(width, height);
  const { knob } = getRotateHandlePosLogical(el, vp.scale);
  const knobPxX = vp.offsetX + knob.x * vp.scale;
  const knobPxY = vp.offsetY + knob.y * vp.scale;
  const ptPxX = vp.offsetX + pt.x * vp.stageWidth;
  const ptPxY = vp.offsetY + pt.y * vp.stageHeight;
  return Math.hypot(ptPxX - knobPxX, ptPxY - knobPxY) <= hitRadiusPx;
}

export function translateWhiteboardShape(
  el: ShapeElement | WhiteboardShapeElement,
  dx: number,
  dy: number,
  bounds: WhiteboardBounds = { minX: 0, maxX: 1, minY: 0, maxY: 1 }
): ShapeElement | WhiteboardShapeElement {
  const angle = el.rotation ?? 0;
  let minX: number;
  let maxX: number;
  let minY: number;
  let maxY: number;
  if (angle) {
    const rBox = getRotatedBoxBoundsLogical(getShapeBoundingBoxLogical(el), angle);
    minX = rBox.left / WHITEBOARD_LOGICAL_WIDTH;
    maxX = rBox.right / WHITEBOARD_LOGICAL_WIDTH;
    minY = rBox.top / WHITEBOARD_LOGICAL_HEIGHT;
    maxY = rBox.bottom / WHITEBOARD_LOGICAL_HEIGHT;
  } else {
    // clamp by the rendered bbox, not the start/end pair: a triangle with a
    // shifted base (baseOffset) or a constrained square draws beyond its
    // start/end rectangle, so the two boxes differ
    const box = getShapeBoundingBoxLogical(el);
    minX = box.left / WHITEBOARD_LOGICAL_WIDTH;
    maxX = box.right / WHITEBOARD_LOGICAL_WIDTH;
    minY = box.top / WHITEBOARD_LOGICAL_HEIGHT;
    maxY = box.bottom / WHITEBOARD_LOGICAL_HEIGHT;
  }
  const { dx: clampedDx, dy: clampedDy } = clampDeltaToBounds(
    minX,
    maxX,
    minY,
    maxY,
    dx,
    dy,
    bounds
  );

  return {
    ...el,
    start: { x: el.start.x + clampedDx, y: el.start.y + clampedDy },
    end: { x: el.end.x + clampedDx, y: el.end.y + clampedDy },
  };
}

function cubicBezier1D(p0: number, p1: number, p2: number, p3: number, t: number): number {
  const mt = 1 - t;
  return mt * mt * mt * p0 + 3 * mt * mt * t * p1 + 3 * mt * t * t * p2 + t * t * t * p3;
}

function cubicBezierBounds1D(
  p0: number,
  p1: number,
  p2: number,
  p3: number
): [number, number] {
  let min = Math.min(p0, p3);
  let max = Math.max(p0, p3);
  const a = -3 * p0 + 9 * p1 - 9 * p2 + 3 * p3;
  const b = 6 * p0 - 12 * p1 + 6 * p2;
  const c = 3 * p1 - 3 * p0;

  if (Math.abs(a) < 1e-9) {
    if (Math.abs(b) > 1e-9) {
      const t = -c / b;
      if (t > 0 && t < 1) {
        const v = cubicBezier1D(p0, p1, p2, p3, t);
        if (v < min) min = v;
        if (v > max) max = v;
      }
    }
    return [min, max];
  }

  const disc = b * b - 4 * a * c;
  if (disc >= 0) {
    const sqrtDisc = Math.sqrt(disc);
    const t1 = (-b - sqrtDisc) / (2 * a);
    const t2 = (-b + sqrtDisc) / (2 * a);
    for (const t of [t1, t2]) {
      if (t > 0 && t < 1) {
        const v = cubicBezier1D(p0, p1, p2, p3, t);
        if (v < min) min = v;
        if (v > max) max = v;
      }
    }
  }
  return [min, max];
}

export function getStrokeBoundingBoxLogical(
  el: WhiteboardStrokeElement
): { left: number; top: number; right: number; bottom: number } {
  const W = WHITEBOARD_LOGICAL_WIDTH;
  const H = WHITEBOARD_LOGICAL_HEIGHT;
  if (el.points.length === 0) {
    return { left: 0, top: 0, right: 0, bottom: 0 };
  }
  if (el.points.length === 1) {
    const r = Math.max(1, el.width / 2);
    const x = el.points[0].x * W;
    const y = el.points[0].y * H;
    return { left: x - r, top: y - r, right: x + r, bottom: y + r };
  }

  let left = Infinity;
  let top = Infinity;
  let right = -Infinity;
  let bottom = -Infinity;

  if (el.segments && el.segments.length === el.points.length - 1) {
    for (let i = 0; i < el.segments.length; i++) {
      const p0 = el.points[i];
      const seg = el.segments[i];
      const [minX, maxX] = cubicBezierBounds1D(
        p0.x * W,
        seg.cp1.x * W,
        seg.cp2.x * W,
        seg.end.x * W
      );
      const [minY, maxY] = cubicBezierBounds1D(
        p0.y * H,
        seg.cp1.y * H,
        seg.cp2.y * H,
        seg.end.y * H
      );
      if (minX < left) left = minX;
      if (maxX > right) right = maxX;
      if (minY < top) top = minY;
      if (maxY > bottom) bottom = maxY;
    }
  } else {
    for (const p of el.points) {
      const x = p.x * W;
      const y = p.y * H;
      if (x < left) left = x;
      if (x > right) right = x;
      if (y < top) top = y;
      if (y > bottom) bottom = y;
    }
  }

  return { left, top, right, bottom };
}

export function translateWhiteboardStroke(
  el: WhiteboardStrokeElement,
  dx: number,
  dy: number,
  bounds: WhiteboardBounds = { minX: 0, maxX: 1, minY: 0, maxY: 1 }
): WhiteboardStrokeElement {
  if (el.points.length === 0) return el;
  const rawBox = getStrokeBoundingBoxLogical(el);
  const box = el.rotation ? getRotatedBoxBoundsLogical(rawBox, el.rotation) : rawBox;
  const { dx: clampedDx, dy: clampedDy } = clampDeltaToBounds(
    box.left / WHITEBOARD_LOGICAL_WIDTH,
    box.right / WHITEBOARD_LOGICAL_WIDTH,
    box.top / WHITEBOARD_LOGICAL_HEIGHT,
    box.bottom / WHITEBOARD_LOGICAL_HEIGHT,
    dx,
    dy,
    bounds
  );

  return {
    ...el,
    points: el.points.map((p) => ({ x: p.x + clampedDx, y: p.y + clampedDy })),
    ...(el.segments
      ? {
          segments: el.segments.map((seg) => ({
            cp1: { x: seg.cp1.x + clampedDx, y: seg.cp1.y + clampedDy },
            cp2: { x: seg.cp2.x + clampedDx, y: seg.cp2.y + clampedDy },
            end: { x: seg.end.x + clampedDx, y: seg.end.y + clampedDy },
          })),
        }
      : {}),
  };
}

export function translateWhiteboardElement(
  el: ShapeElement | WhiteboardShapeElement | WhiteboardStrokeElement,
  dx: number,
  dy: number,
  bounds: WhiteboardBounds = { minX: 0, maxX: 1, minY: 0, maxY: 1 }
): ShapeElement | WhiteboardShapeElement | WhiteboardStrokeElement {
  return isShapeDrawElement(el)
    ? translateWhiteboardShape(el, dx, dy, bounds)
    : translateWhiteboardStroke(el, dx, dy, bounds);
}

export function computeDiamondVertices(
  p1: PixelPoint,
  p2: PixelPoint,
  constrain = false
): [PixelPoint, PixelPoint, PixelPoint, PixelPoint] {
  const { x, y, w, h } = computeRectGeometry(p1, p2, constrain);
  return [
    { x: x + w / 2, y },
    { x: x + w, y: y + h / 2 },
    { x: x + w / 2, y: y + h },
    { x, y: y + h / 2 },
  ];
}

export function computeRightTriangleVertices(
  p1: PixelPoint,
  p2: PixelPoint,
  constrain = false
): [PixelPoint, PixelPoint, PixelPoint] {
  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  let ex = p2.x;
  let ey = p2.y;
  if (constrain) {
    const size = Math.max(Math.abs(dx), Math.abs(dy));
    ex = p1.x + (dx >= 0 ? size : -size);
    ey = p1.y + (dy >= 0 ? size : -size);
  }
  // Right angle anchored at horizontal/vertical corner (p1.x, ey)
  return [
    { x: p1.x, y: p1.y },
    { x: p1.x, y: ey },
    { x: ex, y: ey },
  ];
}

export function getShapeBoundingBoxLogical(
  el: ShapeElement | WhiteboardShapeElement
): { left: number; top: number; right: number; bottom: number } {
  const W = WHITEBOARD_LOGICAL_WIDTH;
  const H = WHITEBOARD_LOGICAL_HEIGHT;
  const p1: PixelPoint = { x: el.start.x * W, y: el.start.y * H };
  let p2: PixelPoint = { x: el.end.x * W, y: el.end.y * H };

  if (el.shape === 'line' || el.shape === 'arrow' || el.shape === 'doubleArrow') {
    if (el.constrain) p2 = snapAngleEndpoint(p1, p2);
    return {
      left: Math.min(p1.x, p2.x),
      top: Math.min(p1.y, p2.y),
      right: Math.max(p1.x, p2.x),
      bottom: Math.max(p1.y, p2.y),
    };
  }

  if (el.shape === 'rect' || el.shape === 'ellipse' || el.shape === 'diamond') {
    const { x, y, w, h } = computeRectGeometry(p1, p2, Boolean(el.constrain));
    return { left: x, top: y, right: x + w, bottom: y + h };
  }

  if (el.shape === 'triangle') {
    const verts = computeTriangleVertices(p1, p2, Boolean(el.constrain), (el.baseOffset ?? 0) * W);
    return {
      left: Math.min(...verts.map((v) => v.x)),
      top: Math.min(...verts.map((v) => v.y)),
      right: Math.max(...verts.map((v) => v.x)),
      bottom: Math.max(...verts.map((v) => v.y)),
    };
  }

  if (el.shape === 'rightTriangle') {
    const verts = computeRightTriangleVertices(p1, p2, Boolean(el.constrain));
    return {
      left: Math.min(...verts.map((v) => v.x)),
      top: Math.min(...verts.map((v) => v.y)),
      right: Math.max(...verts.map((v) => v.x)),
      bottom: Math.max(...verts.map((v) => v.y)),
    };
  }

  const axes = computeAxesGeometry(p1, p2, W, H, Boolean(el.constrain));
  return { left: axes.left, top: axes.top, right: axes.right, bottom: axes.bottom };
}

export function getShapeBoundingBoxPx(
  el: ShapeElement | WhiteboardShapeElement,
  width: number,
  height: number
): { left: number; top: number; right: number; bottom: number } {
  const vp = computeWhiteboardViewport(width, height);
  const box = getShapeBoundingBoxLogical(el);
  return {
    left: vp.offsetX + box.left * vp.scale,
    top: vp.offsetY + box.top * vp.scale,
    right: vp.offsetX + box.right * vp.scale,
    bottom: vp.offsetY + box.bottom * vp.scale,
  };
}

function pointToSegmentDist(px: number, py: number, x1: number, y1: number, x2: number, y2: number): number {
  const vx = x2 - x1;
  const vy = y2 - y1;
  const lenSq = vx * vx + vy * vy;
  if (lenSq < 1e-6) return Math.hypot(px - x1, py - y1);
  const t = Math.max(0, Math.min(1, ((px - x1) * vx + (py - y1) * vy) / lenSq));
  return Math.hypot(px - (x1 + t * vx), py - (y1 + t * vy));
}

function hitTestSingleDrawElement(
  el: WhiteboardDrawElement,
  lx: number,
  ly: number,
  tolLogical: number
): boolean {
  const W = WHITEBOARD_LOGICAL_WIDTH;
  const H = WHITEBOARD_LOGICAL_HEIGHT;

  if (isPenStrokeElement(el)) {
    if (el.points.length === 0) return false;
    const threshold = tolLogical + Math.max(el.width / 2, 2);
    const box = getStrokeBoundingBoxLogical(el);
    const cx = (box.left + box.right) / 2;
    const cy = (box.top + box.bottom) / 2;
    const local = el.rotation ? rotatePointLogical(lx, ly, cx, cy, -el.rotation) : { x: lx, y: ly };
    if (
      local.x < box.left - threshold ||
      local.x > box.right + threshold ||
      local.y < box.top - threshold ||
      local.y > box.bottom + threshold
    ) {
      return false;
    }

    if (el.points.length === 1) {
      return Math.hypot(local.x - el.points[0].x * W, local.y - el.points[0].y * H) <= threshold;
    }

    if (el.segments && el.segments.length === el.points.length - 1) {
      for (let k = 0; k < el.segments.length; k++) {
        const p0x = el.points[k].x * W;
        const p0y = el.points[k].y * H;
        const seg = el.segments[k];
        const cp1x = seg.cp1.x * W;
        const cp1y = seg.cp1.y * H;
        const cp2x = seg.cp2.x * W;
        const cp2y = seg.cp2.y * H;
        const endX = seg.end.x * W;
        const endY = seg.end.y * H;
        const chord =
          Math.hypot(cp1x - p0x, cp1y - p0y) +
          Math.hypot(cp2x - cp1x, cp2y - cp1y) +
          Math.hypot(endX - cp2x, endY - cp2y);
        const steps = Math.max(6, Math.min(28, Math.ceil(chord / 12)));
        let prevX = p0x;
        let prevY = p0y;
        for (let s = 1; s <= steps; s++) {
          const t = s / steps;
          const curX = cubicBezier1D(p0x, cp1x, cp2x, endX, t);
          const curY = cubicBezier1D(p0y, cp1y, cp2y, endY, t);
          if (pointToSegmentDist(local.x, local.y, prevX, prevY, curX, curY) <= threshold) {
            return true;
          }
          prevX = curX;
          prevY = curY;
        }
      }
      return false;
    }

    for (let k = 1; k < el.points.length; k++) {
      const a = el.points[k - 1];
      const b = el.points[k];
      if (pointToSegmentDist(local.x, local.y, a.x * W, a.y * H, b.x * W, b.y * H) <= threshold) {
        return true;
      }
    }
    return false;
  }

  if (!isShapeDrawElement(el)) return false;
  const box = getShapeBoundingBoxLogical(el);
  const cx = (box.left + box.right) / 2;
  const cy = (box.top + box.bottom) / 2;
  const local = el.rotation ? rotatePointLogical(lx, ly, cx, cy, -el.rotation) : { x: lx, y: ly };
  const p1 = { x: el.start.x * W, y: el.start.y * H };
  let p2 = { x: el.end.x * W, y: el.end.y * H };

  if (el.shape === 'line' || el.shape === 'arrow' || el.shape === 'doubleArrow') {
    if (el.constrain) p2 = snapAngleEndpoint(p1, p2);
    return pointToSegmentDist(local.x, local.y, p1.x, p1.y, p2.x, p2.y) <= tolLogical + el.width;
  }

  return (
    local.x >= box.left - tolLogical &&
    local.x <= box.right + tolLogical &&
    local.y >= box.top - tolLogical &&
    local.y <= box.bottom + tolLogical
  );
}

/**
 * Returns all selectable element indices under `pt`, ordered from topmost to bottommost.
 */
export function hitTestWhiteboardShapeAll(
  elements: readonly WhiteboardDrawElement[],
  pt: NormalizedPoint,
  width: number,
  height: number,
  tolerancePx = 12
): number[] {
  const vp = computeWhiteboardViewport(width, height);
  const tolLogical = tolerancePx / vp.scale;
  const lx = pt.x * WHITEBOARD_LOGICAL_WIDTH;
  const ly = pt.y * WHITEBOARD_LOGICAL_HEIGHT;
  const hits: number[] = [];

  for (let i = elements.length - 1; i >= 0; i--) {
    if (hitTestSingleDrawElement(elements[i], lx, ly, tolLogical)) {
      hits.push(i);
    }
  }
  return hits;
}

export function hitTestWhiteboardShape(
  elements: readonly WhiteboardDrawElement[],
  pt: NormalizedPoint,
  width: number,
  height: number,
  tolerancePx = 12
): number {
  const hits = hitTestWhiteboardShapeAll(elements, pt, width, height, tolerancePx);
  return hits.length > 0 ? hits[0] : -1;
}

export type WhiteboardZOrderOp = 'front' | 'forward' | 'backward' | 'back';

export function reorderWhiteboardElement(
  elements: readonly WhiteboardDrawElement[],
  index: number,
  op: WhiteboardZOrderOp
): { elements: WhiteboardDrawElement[]; index: number } {
  const len = elements.length;
  if (len <= 1 || index < 0 || index >= len) {
    return { elements: elements as WhiteboardDrawElement[], index };
  }

  let targetIdx = index;
  if (op === 'back') targetIdx = 0;
  else if (op === 'backward') targetIdx = Math.max(0, index - 1);
  else if (op === 'forward') targetIdx = Math.min(len - 1, index + 1);
  else if (op === 'front') targetIdx = len - 1;

  if (targetIdx === index) {
    return { elements: elements as WhiteboardDrawElement[], index };
  }

  const next = elements.slice();
  const [item] = next.splice(index, 1);
  next.splice(targetIdx, 0, item);
  return { elements: next, index: targetIdx };
}

function orient2D(ax: number, ay: number, bx: number, by: number, cx: number, cy: number): number {
  return (bx - ax) * (cy - ay) - (by - ay) * (cx - ax);
}

function segmentsIntersect(
  ax: number,
  ay: number,
  bx: number,
  by: number,
  cx: number,
  cy: number,
  dx: number,
  dy: number
): boolean {
  const o1 = orient2D(ax, ay, bx, by, cx, cy);
  const o2 = orient2D(ax, ay, bx, by, dx, dy);
  const o3 = orient2D(cx, cy, dx, dy, ax, ay);
  const o4 = orient2D(cx, cy, dx, dy, bx, by);
  if ((o1 > 0 && o2 < 0 || o1 < 0 && o2 > 0) && (o3 > 0 && o4 < 0 || o3 < 0 && o4 > 0)) {
    return true;
  }
  return false;
}

function segmentToSegmentDist(
  ax: number,
  ay: number,
  bx: number,
  by: number,
  cx: number,
  cy: number,
  dx: number,
  dy: number
): number {
  if (segmentsIntersect(ax, ay, bx, by, cx, cy, dx, dy)) return 0;
  return Math.min(
    pointToSegmentDist(ax, ay, cx, cy, dx, dy),
    pointToSegmentDist(bx, by, cx, cy, dx, dy),
    pointToSegmentDist(cx, cy, ax, ay, bx, by),
    pointToSegmentDist(dx, dy, ax, ay, bx, by)
  );
}

function flattenPenStrokeLogical(el: WhiteboardStrokeElement): PixelPoint[] {
  const W = WHITEBOARD_LOGICAL_WIDTH;
  const H = WHITEBOARD_LOGICAL_HEIGHT;
  const box = el.rotation ? getStrokeBoundingBoxLogical(el) : null;
  const cx = box ? (box.left + box.right) / 2 : 0;
  const cy = box ? (box.top + box.bottom) / 2 : 0;
  const angle = el.rotation ?? 0;
  const mapPt = (x: number, y: number): PixelPoint =>
    angle ? rotatePointLogical(x, y, cx, cy, angle) : { x, y };

  const out: PixelPoint[] = [];
  if (el.points.length === 0) return out;
  out.push(mapPt(el.points[0].x * W, el.points[0].y * H));

  if (el.segments && el.segments.length === el.points.length - 1) {
    for (let k = 0; k < el.segments.length; k++) {
      const p0x = el.points[k].x * W;
      const p0y = el.points[k].y * H;
      const seg = el.segments[k];
      const cp1x = seg.cp1.x * W;
      const cp1y = seg.cp1.y * H;
      const cp2x = seg.cp2.x * W;
      const cp2y = seg.cp2.y * H;
      const endX = seg.end.x * W;
      const endY = seg.end.y * H;
      const chord =
        Math.hypot(cp1x - p0x, cp1y - p0y) +
        Math.hypot(cp2x - cp1x, cp2y - cp1y) +
        Math.hypot(endX - cp2x, endY - cp2y);
      const steps = Math.max(4, Math.min(48, Math.ceil(chord / 4.5)));
      for (let s = 1; s <= steps; s++) {
        const t = s / steps;
        out.push(
          mapPt(
            cubicBezier1D(p0x, cp1x, cp2x, endX, t),
            cubicBezier1D(p0y, cp1y, cp2y, endY, t)
          )
        );
      }
    }
    return out;
  }

  for (let k = 1; k < el.points.length; k++) {
    const x1 = el.points[k - 1].x * W;
    const y1 = el.points[k - 1].y * H;
    const x2 = el.points[k].x * W;
    const y2 = el.points[k].y * H;
    const len = Math.hypot(x2 - x1, y2 - y1);
    const steps = Math.max(1, Math.min(64, Math.ceil(len / 4.5)));
    for (let s = 1; s <= steps; s++) {
      const t = s / steps;
      out.push(mapPt(x1 + (x2 - x1) * t, y1 + (y2 - y1) * t));
    }
  }
  return out;
}

function getShapeOutlineEdgesLogical(
  el: ShapeElement | WhiteboardShapeElement
): Array<[PixelPoint, PixelPoint]> {
  const W = WHITEBOARD_LOGICAL_WIDTH;
  const H = WHITEBOARD_LOGICAL_HEIGHT;
  const p1: PixelPoint = { x: el.start.x * W, y: el.start.y * H };
  let p2: PixelPoint = { x: el.end.x * W, y: el.end.y * H };
  const edges: Array<[PixelPoint, PixelPoint]> = [];

  const pushPoly = (verts: readonly PixelPoint[]) => {
    for (let i = 0; i < verts.length; i++) {
      edges.push([verts[i], verts[(i + 1) % verts.length]]);
    }
  };

  if (el.shape === 'line' || el.shape === 'arrow' || el.shape === 'doubleArrow') {
    if (el.constrain) p2 = snapAngleEndpoint(p1, p2);
    edges.push([p1, p2]);
    return edges;
  }

  if (el.shape === 'rect') {
    const { x, y, w, h } = computeRectGeometry(p1, p2, Boolean(el.constrain));
    pushPoly([
      { x, y },
      { x: x + w, y },
      { x: x + w, y: y + h },
      { x, y: y + h },
    ]);
    return edges;
  }

  if (el.shape === 'diamond') {
    pushPoly(computeDiamondVertices(p1, p2, Boolean(el.constrain)));
    return edges;
  }

  if (el.shape === 'triangle') {
    pushPoly(computeTriangleVertices(p1, p2, Boolean(el.constrain), (el.baseOffset ?? 0) * W));
    return edges;
  }

  if (el.shape === 'rightTriangle') {
    pushPoly(computeRightTriangleVertices(p1, p2, Boolean(el.constrain)));
    return edges;
  }

  if (el.shape === 'ellipse') {
    const { cx, cy, rx, ry } = computeEllipseGeometry(p1, p2, Boolean(el.constrain));
    const steps = 36;
    const verts: PixelPoint[] = [];
    for (let i = 0; i < steps; i++) {
      const a = (i / steps) * Math.PI * 2;
      verts.push({ x: cx + Math.cos(a) * rx, y: cy + Math.sin(a) * ry });
    }
    pushPoly(verts);
    return edges;
  }

  const axes = computeAxesGeometry(p1, p2, W, H, Boolean(el.constrain));
  edges.push([
    { x: axes.left, y: axes.oy },
    { x: axes.right, y: axes.oy },
  ]);
  edges.push([
    { x: axes.ox, y: axes.bottom },
    { x: axes.ox, y: axes.top },
  ]);
  return edges;
}

/**
 * Geometrically erases ink and shapes touched by the eraser sweep segment so
 * no invisible `tool: 'eraser'` mask elements are left in the z-order stack.
 * Pen strokes are split cleanly along remaining untouched fragments; shapes
 * are removed when the eraser touches their outline.
 */
export function eraseWhiteboardElementsAlongSegment(
  elements: readonly WhiteboardDrawElement[],
  fromPt: NormalizedPoint,
  toPt: NormalizedPoint,
  eraserDiameterLogical: number
): { elements: WhiteboardDrawElement[]; changed: boolean } {
  const W = WHITEBOARD_LOGICAL_WIDTH;
  const H = WHITEBOARD_LOGICAL_HEIGHT;
  const ax = fromPt.x * W;
  const ay = fromPt.y * H;
  const bx = toPt.x * W;
  const by = toPt.y * H;
  const baseRadius = Math.max(2, eraserDiameterLogical / 2);

  const sweepMinX = Math.min(ax, bx);
  const sweepMaxX = Math.max(ax, bx);
  const sweepMinY = Math.min(ay, by);
  const sweepMaxY = Math.max(ay, by);

  const next: WhiteboardDrawElement[] = [];
  let changed = false;

  for (const el of elements) {
    if (el.kind === 'stroke' && el.tool === 'eraser') {
      // Strip legacy mask-based eraser elements so no ghost artifacts remain.
      changed = true;
      continue;
    }

    if (el.kind === 'stroke') {
      if (el.points.length === 0) {
        changed = true;
        continue;
      }

      const radius = baseRadius + el.width * 0.35;
      const rawBox = getStrokeBoundingBoxLogical(el);
      const box = el.rotation ? getRotatedBoxBoundsLogical(rawBox, el.rotation) : rawBox;
      if (
        box.right < sweepMinX - radius ||
        box.left > sweepMaxX + radius ||
        box.bottom < sweepMinY - radius ||
        box.top > sweepMaxY + radius
      ) {
        next.push(el);
        continue;
      }

      if (el.points.length === 1) {
        const p = el.points[0];
        if (pointToSegmentDist(p.x * W, p.y * H, ax, ay, bx, by) <= radius) {
          changed = true;
        } else {
          next.push(el);
        }
        continue;
      }

      const samples = flattenPenStrokeLogical(el);
      let anyHit = false;
      const erased = new Uint8Array(samples.length);
      for (let i = 0; i < samples.length; i++) {
        const p = samples[i];
        if (pointToSegmentDist(p.x, p.y, ax, ay, bx, by) <= radius) {
          erased[i] = 1;
          anyHit = true;
        }
      }

      if (!anyHit) {
        next.push(el);
        continue;
      }

      changed = true;
      let run: PixelPoint[] = [];
      const flushRun = () => {
        if (run.length >= 2) {
          let arcLen = 0;
          for (let k = 1; k < run.length; k++) {
            arcLen += Math.hypot(run[k].x - run[k - 1].x, run[k].y - run[k - 1].y);
          }
          if (arcLen >= 1.5) {
            next.push({
              kind: 'stroke',
              id: createWhiteboardId('str'),
              tool: 'pen',
              colorIndex: el.colorIndex,
              width: el.width,
              dashed: el.dashed,
              points: run.map((p) => ({ x: p.x / W, y: p.y / H })),
            });
          }
        }
        run = [];
      };

      for (let i = 0; i < samples.length; i++) {
        if (erased[i]) {
          flushRun();
        } else {
          run.push(samples[i]);
        }
      }
      flushRun();
      continue;
    }

    const radius = baseRadius + el.width * 0.4;
    const rawBox = getShapeBoundingBoxLogical(el);
    const box = el.rotation ? getRotatedBoxBoundsLogical(rawBox, el.rotation) : rawBox;
    if (
      box.right < sweepMinX - radius ||
      box.left > sweepMaxX + radius ||
      box.bottom < sweepMinY - radius ||
      box.top > sweepMaxY + radius
    ) {
      next.push(el);
      continue;
    }

    const cx = (rawBox.left + rawBox.right) / 2;
    const cy = (rawBox.top + rawBox.bottom) / 2;
    const localA = el.rotation ? rotatePointLogical(ax, ay, cx, cy, -el.rotation) : { x: ax, y: ay };
    const localB = el.rotation ? rotatePointLogical(bx, by, cx, cy, -el.rotation) : { x: bx, y: by };

    const edges = getShapeOutlineEdgesLogical(el);
    let hit = false;
    for (const [e1, e2] of edges) {
      if (segmentToSegmentDist(localA.x, localA.y, localB.x, localB.y, e1.x, e1.y, e2.x, e2.y) <= radius) {
        hit = true;
        break;
      }
    }

    if (hit) {
      changed = true;
    } else {
      next.push(el);
    }
  }

  return { elements: changed ? next : (elements as WhiteboardDrawElement[]), changed };
}

export function formatWhiteboardTelemetry(
  el: ShapeElement | WhiteboardShapeElement,
  width: number,
  height: number
): string {
  const p1 = { x: el.start.x * width, y: el.start.y * height };
  let p2 = { x: el.end.x * width, y: el.end.y * height };

  if (el.shape === 'line' || el.shape === 'arrow' || el.shape === 'doubleArrow') {
    if (el.constrain) p2 = snapAngleEndpoint(p1, p2);
    const len = Math.round(Math.hypot(p2.x - p1.x, p2.y - p1.y));
    let deg = Math.round((-Math.atan2(p2.y - p1.y, p2.x - p1.x) * 180) / Math.PI);
    if (Object.is(deg, -0)) deg = 0;
    return `${len} px · ${deg}°`;
  }

  if (el.shape === 'rect' || el.shape === 'diamond') {
    const { w, h } = computeRectGeometry(p1, p2, Boolean(el.constrain));
    return `${Math.round(w)} × ${Math.round(h)}`;
  }

  if (el.shape === 'ellipse') {
    const { rx, ry } = computeEllipseGeometry(p1, p2, Boolean(el.constrain));
    if (el.constrain) return `r = ${Math.round(rx)}`;
    return `${Math.round(rx * 2)} × ${Math.round(ry * 2)}`;
  }

  if (el.shape === 'rightTriangle') {
    const [a, b, c] = computeRightTriangleVertices(p1, p2, Boolean(el.constrain));
    return `${Math.round(Math.abs(c.x - b.x))} × ${Math.round(Math.abs(b.y - a.y))}`;
  }

  if (el.shape === 'triangle') {
    const offsetPx = (el.baseOffset ?? 0) * width;
    const [apex, bl, br] = computeTriangleVertices(p1, p2, Boolean(el.constrain), offsetPx);
    const w = Math.round(Math.abs(br.x - bl.x));
    const h = Math.round(Math.abs(bl.y - apex.y));
    const shift = Math.round(offsetPx);
    return shift !== 0 ? `${w} × ${h} · Δx ${shift > 0 ? '+' : ''}${shift}` : `${w} × ${h}`;
  }

  const axes = computeAxesGeometry(p1, p2, width, height, Boolean(el.constrain));
  return `${Math.round(axes.right - axes.left)} × ${Math.round(axes.bottom - axes.top)}`;
}

// ============================================================================
// Freehand Primitive Recognition / Alignment
// ============================================================================

function rdpSimplify(pts: readonly PixelPoint[], epsilon: number): PixelPoint[] {
  if (pts.length <= 2) return pts.slice();
  const first = pts[0];
  const last = pts[pts.length - 1];
  let maxDist = -1;
  let index = 0;
  for (let i = 1; i < pts.length - 1; i++) {
    const d = pointToSegmentDist(pts[i].x, pts[i].y, first.x, first.y, last.x, last.y);
    if (d > maxDist) {
      maxDist = d;
      index = i;
    }
  }
  if (maxDist > epsilon) {
    const left = rdpSimplify(pts.slice(0, index + 1), epsilon);
    const right = rdpSimplify(pts.slice(index), epsilon);
    return [...left.slice(0, -1), ...right];
  }
  return [first, last];
}

function pointToPolygonEdgeError(pts: readonly PixelPoint[], poly: readonly PixelPoint[]): number {
  if (pts.length === 0 || poly.length < 3) return Infinity;
  let sum = 0;
  for (const p of pts) {
    let best = Infinity;
    for (let i = 0; i < poly.length; i++) {
      const a = poly[i];
      const b = poly[(i + 1) % poly.length];
      const d = pointToSegmentDist(p.x, p.y, a.x, a.y, b.x, b.y);
      if (d < best) best = d;
    }
    sum += best;
  }
  return sum / pts.length;
}

export interface RecognitionResult {
  shape: WhiteboardShapeElement;
  recognizedKind: WhiteboardShapeKind;
}

/**
 * Attempts to recognize a freehand pen stroke into an aligned geometric primitive
 * (`line`, `rect`, `diamond`, `ellipse`, or `triangle`). Returns null if the stroke
 * looks like freehand writing / complex curve that should remain unaltered.
 */
export function recognizeFreehandPrimitive(
  points: readonly NormalizedPoint[],
  width: number,
  height: number,
  colorIndex: number,
  strokeWidth: number,
  dashed = false
): RecognitionResult | null {
  if (points.length < 4 || width <= 0 || height <= 0) return null;

  const pxPts: PixelPoint[] = points.map((p) => ({ x: p.x * width, y: p.y * height }));
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  let pathLength = 0;

  for (let i = 0; i < pxPts.length; i++) {
    const p = pxPts[i];
    if (p.x < minX) minX = p.x;
    if (p.x > maxX) maxX = p.x;
    if (p.y < minY) minY = p.y;
    if (p.y > maxY) maxY = p.y;
    if (i > 0) {
      pathLength += Math.hypot(p.x - pxPts[i - 1].x, p.y - pxPts[i - 1].y);
    }
  }

  const bboxW = maxX - minX;
  const bboxH = maxY - minY;
  const diag = Math.hypot(bboxW, bboxH);
  if (diag < 22 || pathLength < 22) return null;

  const first = pxPts[0];
  const last = pxPts[pxPts.length - 1];
  const chord = Math.hypot(last.x - first.x, last.y - first.y);
  const closureThresh = Math.max(26, diag * 0.3);

  // 1. Straight line check (open stroke with low perpendicular deviation)
  if (chord > closureThresh && chord >= pathLength * 0.78) {
    let maxDev = 0;
    for (const p of pxPts) {
      const d = pointToSegmentDist(p.x, p.y, first.x, first.y, last.x, last.y);
      if (d > maxDev) maxDev = d;
    }
    if (maxDev <= Math.max(8, chord * 0.085)) {
      const angle = Math.abs(Math.atan2(last.y - first.y, last.x - first.x));
      const deg = (angle * 180) / Math.PI;
      const nearAxis = deg < 5.5 || Math.abs(deg - 90) < 5.5 || Math.abs(deg - 180) < 5.5;
      const snappedEnd = nearAxis ? snapAngleEndpoint(first, last) : last;
      return {
        recognizedKind: 'line',
        shape: {
          kind: 'wb-shape',
          id: createWhiteboardId('shp'),
          shape: 'line',
          colorIndex,
          width: strokeWidth,
          start: { x: clampWorldCoord(first.x / width), y: clampWorldCoord(first.y / height) },
          end: { x: clampWorldCoord(snappedEnd.x / width), y: clampWorldCoord(snappedEnd.y / height) },
          constrain: nearAxis,
          dashed,
        },
      };
    }
  }

  // 2. Closed polygon / conic recognition
  if (chord > closureThresh || bboxW < 14 || bboxH < 14) {
    return null;
  }

  const cx = (minX + maxX) / 2;
  const cy = (minY + maxY) / 2;
  const rx = bboxW / 2;
  const ry = bboxH / 2;

  // Radial deviation from ideal axis-aligned ellipse
  let radialErrSum = 0;
  for (const p of pxPts) {
    const nx = (p.x - cx) / Math.max(1, rx);
    const ny = (p.y - cy) / Math.max(1, ry);
    radialErrSum += Math.abs(Math.hypot(nx, ny) - 1);
  }
  const meanRadialErr = radialErrSum / pxPts.length;

  // Normalized mean distance to rectangle vs diamond vs simplified polygon
  const normFactor = Math.max(1, Math.min(bboxW, bboxH));
  const rectPoly: PixelPoint[] = [
    { x: minX, y: minY },
    { x: maxX, y: minY },
    { x: maxX, y: maxY },
    { x: minX, y: maxY },
  ];
  const diamondPoly: PixelPoint[] = [
    { x: cx, y: minY },
    { x: maxX, y: cy },
    { x: cx, y: maxY },
    { x: minX, y: cy },
  ];
  const rectErr = pointToPolygonEdgeError(pxPts, rectPoly) / normFactor;
  const diamondErr = pointToPolygonEdgeError(pxPts, diamondPoly) / normFactor;

  // Check simplified corners (drop duplicate closing point)
  const simplified = rdpSimplify(pxPts, Math.max(7, diag * 0.065));
  const corners =
    simplified.length > 2 &&
    Math.hypot(
      simplified[0].x - simplified[simplified.length - 1].x,
      simplified[0].y - simplified[simplified.length - 1].y
    ) < Math.max(20, diag * 0.22)
      ? simplified.slice(0, -1)
      : simplified;

  // Triangle check: 3 clear corners and strong edge adherence
  if (corners.length === 3) {
    const triErr = pointToPolygonEdgeError(pxPts, corners) / normFactor;
    if (triErr < 0.16) {
      const sortedByY = [...corners].sort((a, b) => a.y - b.y);
      const topGap = Math.abs(sortedByY[1].y - sortedByY[0].y);
      const botGap = Math.abs(sortedByY[2].y - sortedByY[1].y);
      const apexAtTop = topGap >= botGap;
      const startNorm: NormalizedPoint = {
        x: clampWorldCoord(minX / width),
        y: clampWorldCoord((apexAtTop ? minY : maxY) / height),
      };
      const endNorm: NormalizedPoint = {
        x: clampWorldCoord(maxX / width),
        y: clampWorldCoord((apexAtTop ? maxY : minY) / height),
      };
      return {
        recognizedKind: 'triangle',
        shape: {
          kind: 'wb-shape',
          id: createWhiteboardId('shp'),
          shape: 'triangle',
          colorIndex,
          width: strokeWidth,
          start: startNorm,
          end: endNorm,
          dashed,
          baseOffset: 0,
        },
      };
    }
  }

  const squareAspect = Math.min(bboxW, bboxH) / Math.max(bboxW, bboxH) >= 0.85;

  // Pick best fit among ellipse, diamond, and rect
  if (meanRadialErr < 0.155 && meanRadialErr * 0.85 < Math.min(rectErr, diamondErr)) {
    return {
      recognizedKind: 'ellipse',
      shape: {
        kind: 'wb-shape',
        id: createWhiteboardId('shp'),
        shape: 'ellipse',
        colorIndex,
        width: strokeWidth,
        start: { x: clampWorldCoord(minX / width), y: clampWorldCoord(minY / height) },
        end: { x: clampWorldCoord(maxX / width), y: clampWorldCoord(maxY / height) },
        constrain: squareAspect,
        dashed,
      },
    };
  }

  if (diamondErr < 0.145 && diamondErr < rectErr * 0.82) {
    return {
      recognizedKind: 'diamond',
      shape: {
        kind: 'wb-shape',
        id: createWhiteboardId('shp'),
        shape: 'diamond',
        colorIndex,
        width: strokeWidth,
        start: { x: clampWorldCoord(minX / width), y: clampWorldCoord(minY / height) },
        end: { x: clampWorldCoord(maxX / width), y: clampWorldCoord(maxY / height) },
        constrain: squareAspect,
        dashed,
      },
    };
  }

  if (rectErr < 0.155) {
    return {
      recognizedKind: 'rect',
      shape: {
        kind: 'wb-shape',
        id: createWhiteboardId('shp'),
        shape: 'rect',
        colorIndex,
        width: strokeWidth,
        start: { x: clampWorldCoord(minX / width), y: clampWorldCoord(minY / height) },
        end: { x: clampWorldCoord(maxX / width), y: clampWorldCoord(maxY / height) },
        constrain: squareAspect,
        dashed,
      },
    };
  }

  if (meanRadialErr < 0.22) {
    return {
      recognizedKind: 'ellipse',
      shape: {
        kind: 'wb-shape',
        id: createWhiteboardId('shp'),
        shape: 'ellipse',
        colorIndex,
        width: strokeWidth,
        start: { x: clampWorldCoord(minX / width), y: clampWorldCoord(minY / height) },
        end: { x: clampWorldCoord(maxX / width), y: clampWorldCoord(maxY / height) },
        constrain: squareAspect,
        dashed,
      },
    };
  }

  return null;
}

// ============================================================================
// Canvas Rendering
// ============================================================================

function applyDashPattern(
  ctx: CanvasRenderingContext2D,
  dashed: boolean | undefined,
  width: number
) {
  if (dashed) {
    const on = Math.max(6, width * 3);
    const off = Math.max(4, width * 2.1);
    ctx.setLineDash([on, off]);
  } else {
    ctx.setLineDash([]);
  }
}

function drawArrowHead(
  ctx: CanvasRenderingContext2D,
  fromX: number,
  fromY: number,
  toX: number,
  toY: number,
  headLen: number
) {
  const angle = Math.atan2(toY - fromY, toX - fromX);
  const spread = 0.42;
  ctx.beginPath();
  ctx.moveTo(toX, toY);
  ctx.lineTo(
    toX - headLen * Math.cos(angle - spread),
    toY - headLen * Math.sin(angle - spread)
  );
  ctx.lineTo(
    toX - headLen * Math.cos(angle + spread),
    toY - headLen * Math.sin(angle + spread)
  );
  ctx.closePath();
  ctx.fill();
}

export function renderWhiteboardGrid(
  ctx: CanvasRenderingContext2D,
  grid: WhiteboardGrid,
  width: number,
  height: number,
  gridColor: string,
  textMuted: string
) {
  if (grid === 'none') return;
  const vp = computeWhiteboardViewport(width, height);
  const step = Math.max(8, WHITEBOARD_GRID_STEP * vp.scale);
  const ox = vp.offsetX + vp.stageWidth / 2;
  const oy = vp.offsetY + vp.stageHeight / 2;
  const startX = ox - Math.floor(ox / step) * step;
  const startY = oy - Math.floor(oy / step) * step;

  ctx.save();
  if (grid === 'grid' || grid === 'axes') {
    ctx.strokeStyle = gridColor;
    ctx.globalAlpha = grid === 'axes' ? 0.25 : 0.34;
    ctx.lineWidth = 1;

    for (let x = startX; x < width; x += step) {
      const rx = Math.round(x) + 0.5;
      ctx.beginPath();
      ctx.moveTo(rx, 0);
      ctx.lineTo(rx, height);
      ctx.stroke();
    }
    for (let y = startY; y < height; y += step) {
      const ry = Math.round(y) + 0.5;
      ctx.beginPath();
      ctx.moveTo(0, ry);
      ctx.lineTo(width, ry);
      ctx.stroke();
    }

    if (grid === 'axes') {
      const rx0 = Math.round(ox) + 0.5;
      const ry0 = Math.round(oy) + 0.5;
      // Full-board central axes
      ctx.globalAlpha = 0.72;
      ctx.strokeStyle = textMuted;
      ctx.fillStyle = textMuted;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(16, ry0);
      ctx.lineTo(width - 16, ry0);
      ctx.moveTo(rx0, height - 16);
      ctx.lineTo(rx0, 16);
      ctx.stroke();
      drawArrowHead(ctx, 16, oy, width - 12, oy, 9);
      drawArrowHead(ctx, ox, height - 16, ox, 12, 9);
      ctx.font = '600 12px "Inter", system-ui, -apple-system, sans-serif';
      ctx.fillText('x', width - 22, oy + 16);
      ctx.fillText('y', ox + 10, 22);
      ctx.fillText('O', ox - 14, oy + 15);
    }
  } else if (grid === 'dots') {
    ctx.fillStyle = gridColor;
    ctx.globalAlpha = 0.55;
    const dotRadius = Math.max(0.85, 1.25 * vp.scale);
    for (let x = startX; x < width; x += step) {
      for (let y = startY; y < height; y += step) {
        ctx.beginPath();
        ctx.arc(x, y, dotRadius, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  } else if (grid === 'ruled') {
    ctx.strokeStyle = gridColor;
    ctx.globalAlpha = 0.36;
    ctx.lineWidth = 1;
    for (let y = startY; y < height; y += step) {
      const ry = Math.round(y) + 0.5;
      ctx.beginPath();
      ctx.moveTo(0, ry);
      ctx.lineTo(width, ry);
      ctx.stroke();
    }
  }
  ctx.restore();
}

function renderWhiteboardShape(
  ctx: CanvasRenderingContext2D,
  el: ShapeElement | WhiteboardShapeElement,
  width: number,
  height: number,
  color: string,
  isPreview: boolean
) {
  const p1: PixelPoint = { x: el.start.x * width, y: el.start.y * height };
  let p2: PixelPoint = { x: el.end.x * width, y: el.end.y * height };

  ctx.save();
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = el.width;
  ctx.lineCap = el.dashed ? 'butt' : 'round';
  ctx.lineJoin = 'round';
  applyDashPattern(ctx, el.dashed, el.width);

  if (el.shape === 'line') {
    if (el.constrain) p2 = snapAngleEndpoint(p1, p2);
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.stroke();
    ctx.restore();
    return;
  }

  if (el.shape === 'arrow' || el.shape === 'doubleArrow') {
    if (el.constrain) p2 = snapAngleEndpoint(p1, p2);
    const len = Math.hypot(p2.x - p1.x, p2.y - p1.y);
    const headLen = Math.max(8, Math.min(20, el.width * 3.5));
    if (len < 1) {
      ctx.beginPath();
      ctx.arc(p1.x, p1.y, Math.max(1, el.width / 2), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      return;
    }
    const trim = Math.min(len * 0.35, headLen * 0.72);
    const angle = Math.atan2(p2.y - p1.y, p2.x - p1.x);
    const startTrim = el.shape === 'doubleArrow' ? trim : 0;
    ctx.beginPath();
    ctx.moveTo(p1.x + Math.cos(angle) * startTrim, p1.y + Math.sin(angle) * startTrim);
    ctx.lineTo(p2.x - Math.cos(angle) * trim, p2.y - Math.sin(angle) * trim);
    ctx.stroke();
    ctx.setLineDash([]);
    drawArrowHead(ctx, p1.x, p1.y, p2.x, p2.y, headLen);
    if (el.shape === 'doubleArrow') {
      drawArrowHead(ctx, p2.x, p2.y, p1.x, p1.y, headLen);
    }
    ctx.restore();
    return;
  }

  if (el.shape === 'rect') {
    const { x, y, w, h } = computeRectGeometry(p1, p2, Boolean(el.constrain));
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.stroke();
    ctx.restore();
    return;
  }

  if (el.shape === 'diamond') {
    const verts = computeDiamondVertices(p1, p2, Boolean(el.constrain));
    ctx.beginPath();
    ctx.moveTo(verts[0].x, verts[0].y);
    ctx.lineTo(verts[1].x, verts[1].y);
    ctx.lineTo(verts[2].x, verts[2].y);
    ctx.lineTo(verts[3].x, verts[3].y);
    ctx.closePath();
    ctx.stroke();
    ctx.restore();
    return;
  }

  if (el.shape === 'ellipse') {
    const { cx, cy, rx, ry } = computeEllipseGeometry(p1, p2, Boolean(el.constrain));
    ctx.beginPath();
    ctx.ellipse(cx, cy, Math.max(0.5, rx), Math.max(0.5, ry), 0, 0, Math.PI * 2);
    ctx.stroke();

    if (isPreview) {
      ctx.save();
      ctx.globalAlpha = 0.45;
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx - rx, cy);
      ctx.lineTo(cx + rx, cy);
      ctx.moveTo(cx, cy - ry);
      ctx.lineTo(cx, cy + ry);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.beginPath();
      ctx.arc(cx, cy, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
    return;
  }

  if (el.shape === 'triangle') {
    const [apex, bl, br] = computeTriangleVertices(
      p1,
      p2,
      Boolean(el.constrain),
      (el.baseOffset ?? 0) * width
    );
    ctx.beginPath();
    ctx.moveTo(apex.x, apex.y);
    ctx.lineTo(bl.x, bl.y);
    ctx.lineTo(br.x, br.y);
    ctx.closePath();
    ctx.stroke();
    ctx.restore();
    return;
  }

  if (el.shape === 'rightTriangle') {
    const [a, b, c] = computeRightTriangleVertices(p1, p2, Boolean(el.constrain));
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.lineTo(c.x, c.y);
    ctx.closePath();
    ctx.stroke();

    // Right-angle square marker
    const spanX = Math.abs(c.x - b.x);
    const spanY = Math.abs(b.y - a.y);
    const sq = Math.min(12, Math.min(spanX, spanY) * 0.28);
    if (sq >= 4) {
      const sx = c.x >= b.x ? 1 : -1;
      const sy = a.y >= b.y ? 1 : -1;
      ctx.setLineDash([]);
      ctx.lineWidth = Math.max(1, el.width * 0.7);
      ctx.beginPath();
      ctx.moveTo(b.x, b.y + sy * sq);
      ctx.lineTo(b.x + sx * sq, b.y + sy * sq);
      ctx.lineTo(b.x + sx * sq, b.y);
      ctx.stroke();
    }
    ctx.restore();
    return;
  }

  // Coordinate axes
  ctx.setLineDash([]);
  ctx.lineCap = 'round';
  const axes = computeAxesGeometry(p1, p2, width, height, Boolean(el.constrain));
  const axisWidth = Math.max(1.25, Math.min(3, el.width * 0.78));
  const headLen = Math.max(8, axisWidth * 4.2);
  ctx.lineWidth = axisWidth;

  ctx.beginPath();
  ctx.moveTo(axes.left, axes.oy);
  ctx.lineTo(Math.max(axes.left, axes.right - headLen * 0.65), axes.oy);
  ctx.stroke();
  drawArrowHead(ctx, axes.left, axes.oy, axes.right, axes.oy, headLen);

  ctx.beginPath();
  ctx.moveTo(axes.ox, axes.bottom);
  ctx.lineTo(axes.ox, Math.min(axes.bottom, axes.top + headLen * 0.65));
  ctx.stroke();
  drawArrowHead(ctx, axes.ox, axes.bottom, axes.ox, axes.top, headLen);

  const tickHalf = 3.5;
  ctx.lineWidth = Math.max(1, axisWidth * 0.75);
  for (let x = axes.ox + axes.tickStep; x <= axes.right - headLen - 4; x += axes.tickStep) {
    ctx.beginPath();
    ctx.moveTo(x, axes.oy - tickHalf);
    ctx.lineTo(x, axes.oy + tickHalf);
    ctx.stroke();
  }
  for (let x = axes.ox - axes.tickStep; x >= axes.left + 4; x -= axes.tickStep) {
    ctx.beginPath();
    ctx.moveTo(x, axes.oy - tickHalf);
    ctx.lineTo(x, axes.oy + tickHalf);
    ctx.stroke();
  }
  for (let y = axes.oy - axes.tickStep; y >= axes.top + headLen + 4; y -= axes.tickStep) {
    ctx.beginPath();
    ctx.moveTo(axes.ox - tickHalf, y);
    ctx.lineTo(axes.ox + tickHalf, y);
    ctx.stroke();
  }
  for (let y = axes.oy + axes.tickStep; y <= axes.bottom - 4; y += axes.tickStep) {
    ctx.beginPath();
    ctx.moveTo(axes.ox - tickHalf, y);
    ctx.lineTo(axes.ox + tickHalf, y);
    ctx.stroke();
  }

  ctx.beginPath();
  ctx.arc(axes.ox, axes.oy, 2.4, 0, Math.PI * 2);
  ctx.fill();

  ctx.font = '600 12px "Inter", system-ui, -apple-system, sans-serif';
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'right';
  const xLabelY = axes.oy + 13 <= height - 8 ? axes.oy + 13 : axes.oy - 12;
  ctx.fillText('x', Math.min(width - 6, axes.right - 2), xLabelY);

  const yLabelLeft = axes.ox + 10 >= width - 10;
  ctx.textAlign = yLabelLeft ? 'right' : 'left';
  ctx.fillText('y', yLabelLeft ? axes.ox - 8 : axes.ox + 8, Math.max(9, axes.top + 8));

  const oLeft = axes.ox - 7 >= 10;
  const oBelow = axes.oy + 12 <= height - 8;
  ctx.textAlign = oLeft ? 'right' : 'left';
  ctx.fillText('O', oLeft ? axes.ox - 6 : axes.ox + 6, oBelow ? axes.oy + 11 : axes.oy - 11);

  ctx.restore();
}

export interface RenderWhiteboardOptions {
  width: number;
  height: number;
  palette: WhiteboardPalette;
  grid: WhiteboardGrid;
  elements: readonly WhiteboardDrawElement[];
  previewElement?: ShapeElement | WhiteboardShapeElement | null;
  selectedShapeIndex?: number | null;
  accentColor?: string;
}

export function renderWhiteboardScene(
  ctx: CanvasRenderingContext2D,
  opts: RenderWhiteboardOptions
) {
  const { width, height, palette, grid, elements, previewElement, selectedShapeIndex, accentColor } = opts;
  const vp = computeWhiteboardViewport(width, height);
  const W = WHITEBOARD_LOGICAL_WIDTH;
  const H = WHITEBOARD_LOGICAL_HEIGHT;

  ctx.fillStyle = palette.bgCanvas;
  ctx.fillRect(0, 0, width, height);

  renderWhiteboardGrid(ctx, grid, width, height, palette.gridColor, palette.textMuted);

  const hasEraser = elements.some(
    (el) => el.kind === 'stroke' && el.tool === 'eraser' && el.points.length > 0
  );

  // Use a transparent offscreen layer when eraser strokes are present so
  // `destination-out` removes ink and shapes without ever erasing the grid.
  let layerCanvas: HTMLCanvasElement | null = null;
  let drawCtx: CanvasRenderingContext2D = ctx;
  let layerDprX = 1;
  let layerDprY = 1;

  if (hasEraser && typeof document !== 'undefined') {
    const maybeCanvas = document.createElement('canvas');
    const maybeCtx = maybeCanvas.getContext('2d');
    if (maybeCtx) {
      if (typeof ctx.getTransform === 'function') {
        const t = ctx.getTransform();
        layerDprX = Math.max(1, Math.hypot(t.a, t.b));
        layerDprY = Math.max(1, Math.hypot(t.c, t.d));
      }
      maybeCanvas.width = Math.max(1, Math.round(width * layerDprX));
      maybeCanvas.height = Math.max(1, Math.round(height * layerDprY));
      layerCanvas = maybeCanvas;
      drawCtx = maybeCtx;
    }
  }

  const drawSelectionOverlay = (
    targetCtx: CanvasRenderingContext2D,
    box: { left: number; top: number; right: number; bottom: number },
    strokeWidth = 1.5
  ) => {
    const accent = accentColor || palette.inks[1] || '#6366f1';
    const invScale = 1 / Math.max(0.25, vp.scale);
    const stemLen = 24 * invScale;
    const knobR = 5.5 * invScale;
    const cx = (box.left + box.right) / 2;
    const topEdge = box.top - 6;
    const knobY = topEdge - stemLen;

    targetCtx.save();
    targetCtx.strokeStyle = accent;
    targetCtx.lineWidth = strokeWidth * invScale;
    targetCtx.setLineDash([5 * invScale, 4 * invScale]);
    targetCtx.strokeRect(
      box.left - 6,
      box.top - 6,
      box.right - box.left + 12,
      box.bottom - box.top + 12
    );

    targetCtx.setLineDash([]);
    targetCtx.beginPath();
    targetCtx.moveTo(cx, topEdge);
    targetCtx.lineTo(cx, knobY + knobR);
    targetCtx.stroke();

    targetCtx.fillStyle = palette.bgCanvas;
    targetCtx.beginPath();
    targetCtx.arc(cx, knobY, knobR, 0, Math.PI * 2);
    targetCtx.fill();
    targetCtx.stroke();

    targetCtx.fillStyle = accent;
    targetCtx.beginPath();
    targetCtx.arc(cx, knobY, 1.8 * invScale, 0, Math.PI * 2);
    targetCtx.fill();
    targetCtx.restore();
  };

  drawCtx.save();
  if (layerCanvas) {
    drawCtx.scale(layerDprX, layerDprY);
  }
  drawCtx.translate(vp.offsetX, vp.offsetY);
  drawCtx.scale(vp.scale, vp.scale);

  let pendingSelection: {
    box: { left: number; top: number; right: number; bottom: number };
    angle: number;
  } | null = null;

  for (let i = 0; i < elements.length; i++) {
    const el = elements[i];
    if (el.kind === 'stroke') {
      if (el.points.length === 0) continue;
      const box = el.tool === 'pen' && (el.rotation || selectedShapeIndex === i)
        ? getStrokeBoundingBoxLogical(el)
        : null;
      const angle = el.tool === 'pen' ? el.rotation ?? 0 : 0;

      drawCtx.save();
      if (box && angle) {
        const cx = (box.left + box.right) / 2;
        const cy = (box.top + box.bottom) / 2;
        drawCtx.translate(cx, cy);
        drawCtx.rotate(angle);
        drawCtx.translate(-cx, -cy);
      }

      drawCtx.save();
      drawCtx.lineCap = el.dashed && el.tool !== 'eraser' ? 'butt' : 'round';
      drawCtx.lineJoin = 'round';
      if (el.tool === 'eraser') {
        if (layerCanvas) {
          drawCtx.globalCompositeOperation = 'destination-out';
          drawCtx.strokeStyle = 'rgba(0, 0, 0, 1)';
        } else {
          drawCtx.strokeStyle = palette.bgCanvas;
        }
        drawCtx.lineWidth = getEraserStrokeWidth(el.width);
      } else {
        drawCtx.strokeStyle = palette.inks[el.colorIndex] ?? palette.inks[0];
        drawCtx.lineWidth = el.width;
        applyDashPattern(drawCtx, el.dashed, el.width);
      }

      if (el.points.length === 1) {
        const p = el.points[0];
        drawCtx.fillStyle = drawCtx.strokeStyle;
        drawCtx.beginPath();
        drawCtx.arc(p.x * W, p.y * H, drawCtx.lineWidth / 2, 0, Math.PI * 2);
        drawCtx.fill();
      } else {
        drawCtx.beginPath();
        drawCtx.moveTo(el.points[0].x * W, el.points[0].y * H);
        if (el.segments && el.segments.length === el.points.length - 1) {
          for (let k = 0; k < el.segments.length; k++) {
            const seg = el.segments[k];
            drawCtx.bezierCurveTo(
              seg.cp1.x * W,
              seg.cp1.y * H,
              seg.cp2.x * W,
              seg.cp2.y * H,
              seg.end.x * W,
              seg.end.y * H
            );
          }
        } else {
          for (let k = 1; k < el.points.length; k++) {
            drawCtx.lineTo(el.points[k].x * W, el.points[k].y * H);
          }
        }
        drawCtx.stroke();
      }
      drawCtx.restore();
      drawCtx.restore();

      if (selectedShapeIndex === i && el.tool === 'pen' && box) {
        pendingSelection = { box, angle };
      }
    } else {
      const color = palette.inks[el.colorIndex] ?? palette.inks[0];
      const box = el.rotation || selectedShapeIndex === i ? getShapeBoundingBoxLogical(el) : null;
      const angle = el.rotation ?? 0;

      drawCtx.save();
      if (box && angle) {
        const cx = (box.left + box.right) / 2;
        const cy = (box.top + box.bottom) / 2;
        drawCtx.translate(cx, cy);
        drawCtx.rotate(angle);
        drawCtx.translate(-cx, -cy);
      }

      renderWhiteboardShape(drawCtx, el, W, H, color, false);
      drawCtx.restore();

      if (selectedShapeIndex === i && box) {
        pendingSelection = { box, angle };
      }
    }
  }

  if (previewElement) {
    const color = palette.inks[previewElement.colorIndex] ?? palette.inks[0];
    renderWhiteboardShape(drawCtx, previewElement, W, H, color, true);
  }

  drawCtx.restore();

  if (layerCanvas) {
    ctx.drawImage(layerCanvas, 0, 0, width, height);
  }

  if (pendingSelection) {
    ctx.save();
    ctx.translate(vp.offsetX, vp.offsetY);
    ctx.scale(vp.scale, vp.scale);
    if (pendingSelection.angle) {
      const cx = (pendingSelection.box.left + pendingSelection.box.right) / 2;
      const cy = (pendingSelection.box.top + pendingSelection.box.bottom) / 2;
      ctx.translate(cx, cy);
      ctx.rotate(pendingSelection.angle);
      ctx.translate(-cx, -cy);
    }
    drawSelectionOverlay(ctx, pendingSelection.box);
    ctx.restore();
  }
}

export function formatLatexForExport(latex: string): string {
  const symbols: Record<string, string> = {
    '\\alpha': 'α',
    '\\beta': 'β',
    '\\gamma': 'γ',
    '\\delta': 'δ',
    '\\varepsilon': 'ε',
    '\\epsilon': 'ε',
    '\\theta': 'θ',
    '\\lambda': 'λ',
    '\\mu': 'μ',
    '\\pi': 'π',
    '\\sigma': 'σ',
    '\\varphi': 'φ',
    '\\phi': 'φ',
    '\\omega': 'ω',
    '\\Delta': 'Δ',
    '\\Sigma': 'Σ',
    '\\Omega': 'Ω',
    '\\infty': '∞',
    '\\to': '→',
    '\\rightarrow': '→',
    '\\Rightarrow': '⇒',
    '\\Leftrightarrow': '⇔',
    '\\forall': '∀',
    '\\exists': '∃',
    '\\in': '∈',
    '\\notin': '∉',
    '\\subset': '⊂',
    '\\subseteq': '⊆',
    '\\cup': '∪',
    '\\cap': '∩',
    '\\leq': '≤',
    '\\le': '≤',
    '\\geq': '≥',
    '\\ge': '≥',
    '\\neq': '≠',
    '\\ne': '≠',
    '\\approx': '≈',
    '\\cdot': '·',
    '\\times': '×',
    '\\pm': '±',
    '\\partial': '∂',
    '\\nabla': '∇',
    '\\int': '∫',
    '\\sum': '∑',
    '\\prod': '∏',
    '\\sqrt': '√',
    '\\mathbb{R}': 'ℝ',
    '\\mathbb{N}': 'ℕ',
    '\\mathbb{Z}': 'ℤ',
    '\\mathbb{Q}': 'ℚ',
    '\\mathbb{C}': 'ℂ',
  };
  let out = latex.trim();
  out = out
    .replace(/\\frac\{([^}]*)\}\{([^}]*)\}/g, '($1)/($2)')
    .replace(/\\[a-zA-Z]+(?:\{[^}]*\})?/g, (cmd) => symbols[cmd] ?? cmd)
    .replace(/\\lim/g, 'lim')
    .replace(/\\(?:sin|cos|tan|ln|log|exp|sup|inf|max|min)(?![a-zA-Z])/g, (m) => m.slice(1))
    .replace(/\\,|\\;|\\!/g, ' ')
    .replace(/[{}]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  return out || latex.trim();
}

export function renderWhiteboardForExport(
  ctx: CanvasRenderingContext2D,
  slide: WhiteboardSlide,
  palette: WhiteboardPalette,
  width: number,
  height: number
) {
  const vp = computeWhiteboardViewport(width, height);

  renderWhiteboardScene(ctx, {
    width,
    height,
    palette,
    grid: slide.grid,
    elements: slide.elements,
  });

  // Render formula boxes on top for crisp offline PNG export without canvas tainting
  for (const f of slide.formulas) {
    if (!f.latex.trim()) continue;
    const x = vp.offsetX + f.x * vp.stageWidth;
    const y = vp.offsetY + f.y * vp.stageHeight;
    const fontSize = Math.max(8, Math.round(18 * (f.scale || 1) * vp.scale));
    const text = formatLatexForExport(f.latex);
    const color = palette.inks[f.colorIndex] ?? palette.inks[0];

    ctx.save();
    ctx.font = `600 ${fontSize}px "Cambria Math", "Times New Roman", serif`;
    const metrics = ctx.measureText(text);
    const padX = 14 * vp.scale;
    const padY = 9 * vp.scale;
    const boxW = metrics.width + padX * 2;
    const boxH = fontSize * 1.4 + padY * 2;
    const left = Math.min(Math.max(8, x - boxW / 2), width - boxW - 8);
    const top = Math.min(Math.max(8, y - boxH / 2), height - boxH - 8);

    ctx.fillStyle = palette.bgSurface;
    ctx.strokeStyle = palette.borderSubtle;
    ctx.lineWidth = Math.max(1, 1.25 * vp.scale);
    ctx.beginPath();
    ctx.roundRect(left, top, boxW, boxH, Math.max(4, 8 * vp.scale));
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, left + boxW / 2, top + boxH / 2);
    ctx.restore();
  }

  // Render multiline text blocks on top
  for (const tb of slide.texts ?? []) {
    if (!tb.text.trim()) continue;
    const x = vp.offsetX + tb.x * vp.stageWidth;
    const y = vp.offsetY + tb.y * vp.stageHeight;
    const fontSize = Math.max(10, Math.round(16 * (tb.scale || 1) * vp.scale));
    const lineHeight = fontSize * 1.42;
    const weight = tb.bold ? '700' : '400';
    const color = palette.inks[tb.colorIndex] ?? palette.inks[0];

    const lines = tb.text
      .split(/\r?\n/)
      .map((line) => line.replace(/\$([^$]+)\$/g, (_, m: string) => formatLatexForExport(m)));

    ctx.save();
    ctx.font = `${weight} ${fontSize}px "Inter", system-ui, -apple-system, sans-serif`;
    let maxW = 0;
    for (const line of lines) {
      const m = ctx.measureText(line);
      if (m.width > maxW) maxW = m.width;
    }
    const padX = 12 * vp.scale;
    const padY = 8 * vp.scale;
    const boxW = Math.max(fontSize, maxW + padX * 2);
    const boxH = lines.length * lineHeight + padY * 2;
    const left = Math.min(Math.max(8, x - boxW / 2), width - boxW - 8);
    const top = Math.min(Math.max(8, y - boxH / 2), height - boxH - 8);

    ctx.fillStyle = palette.bgSurface;
    ctx.strokeStyle = palette.borderSubtle;
    ctx.lineWidth = Math.max(1, 1.1 * vp.scale);
    ctx.globalAlpha = 0.92;
    ctx.beginPath();
    ctx.roundRect(left, top, boxW, boxH, Math.max(4, 7 * vp.scale));
    ctx.fill();
    ctx.stroke();

    ctx.globalAlpha = 1;
    ctx.fillStyle = color;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    lines.forEach((line, idx) => {
      ctx.fillText(line, left + padX, top + padY + lineHeight * (idx + 0.5));
    });
    ctx.restore();
  }
}

export function sanitizeSlideFilename(title: string): string {
  const clean = title
    .trim()
    .replace(/[\\/:*?"<>|]+/g, '-')
    .replace(/\s+/g, '_')
    .slice(0, 64);
  return `${clean || 'whiteboard-slide'}.png`;
}
