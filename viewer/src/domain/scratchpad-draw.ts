export type ShapeKind = 'line' | 'arrow' | 'rect' | 'ellipse' | 'triangle' | 'axes';
export type DrawTool = 'pen' | 'eraser' | ShapeKind;

export interface NormalizedPoint {
  x: number;
  y: number;
}

export interface PixelPoint {
  x: number;
  y: number;
}

export interface StrokeElement {
  kind: 'stroke';
  tool: 'pen' | 'eraser';
  colorIndex: number;
  width: number;
  dashed?: boolean;
  points: NormalizedPoint[];
}

export interface ShapeElement {
  kind: 'shape';
  shape: ShapeKind;
  colorIndex: number;
  width: number;
  start: NormalizedPoint;
  end: NormalizedPoint;
  constrain?: boolean;
  dashed?: boolean;
  /** Horizontal offset of a triangle base relative to its apex, normalized to canvas width. */
  baseOffset?: number;
  /** Clockwise rotation angle around the shape center in radians. */
  rotation?: number;
}

export type CanvasElement = StrokeElement | ShapeElement;

export const GRID_STEP = 22;

export function isShapeTool(tool: DrawTool): tool is ShapeKind {
  return tool !== 'pen' && tool !== 'eraser';
}

export function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.min(1, Math.max(0, value));
}

export function translateShapeElement(
  shape: ShapeElement,
  dx: number,
  dy: number
): ShapeElement {
  const minX = Math.min(shape.start.x, shape.end.x);
  const maxX = Math.max(shape.start.x, shape.end.x);
  const minY = Math.min(shape.start.y, shape.end.y);
  const maxY = Math.max(shape.start.y, shape.end.y);

  const clampedDx = Math.max(-minX, Math.min(1 - maxX, dx));
  const clampedDy = Math.max(-minY, Math.min(1 - maxY, dy));

  return {
    ...shape,
    start: {
      x: shape.start.x + clampedDx,
      y: shape.start.y + clampedDy,
    },
    end: {
      x: shape.end.x + clampedDx,
      y: shape.end.y + clampedDy,
    },
  };
}

export function snapPointToGrid(
  pt: NormalizedPoint,
  width: number,
  height: number,
  step = GRID_STEP
): NormalizedPoint {
  if (width <= 0 || height <= 0 || step <= 0) {
    return { x: clamp01(pt.x), y: clamp01(pt.y) };
  }
  const px = Math.round((clamp01(pt.x) * width) / step) * step;
  const py = Math.round((clamp01(pt.y) * height) / step) * step;
  return {
    x: clamp01(px / width),
    y: clamp01(py / height),
  };
}

export function snapAngleEndpoint(p1: PixelPoint, p2: PixelPoint): PixelPoint {
  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  const len = Math.hypot(dx, dy);
  if (len < 1e-6) return { x: p1.x, y: p1.y };
  const step = Math.PI / 4;
  const snappedAngle = Math.round(Math.atan2(dy, dx) / step) * step;
  return {
    x: p1.x + Math.cos(snappedAngle) * len,
    y: p1.y + Math.sin(snappedAngle) * len,
  };
}

export function computeRectGeometry(
  p1: PixelPoint,
  p2: PixelPoint,
  constrain = false
): { x: number; y: number; w: number; h: number } {
  let ex = p2.x;
  let ey = p2.y;
  if (constrain) {
    const dx = p2.x - p1.x;
    const dy = p2.y - p1.y;
    const size = Math.max(Math.abs(dx), Math.abs(dy));
    ex = p1.x + (dx >= 0 ? size : -size);
    ey = p1.y + (dy >= 0 ? size : -size);
  }
  return {
    x: Math.min(p1.x, ex),
    y: Math.min(p1.y, ey),
    w: Math.abs(ex - p1.x),
    h: Math.abs(ey - p1.y),
  };
}

export function computeEllipseGeometry(
  p1: PixelPoint,
  p2: PixelPoint,
  constrain = false
): { cx: number; cy: number; rx: number; ry: number } {
  const { x, y, w, h } = computeRectGeometry(p1, p2, constrain);
  return {
    cx: x + w / 2,
    cy: y + h / 2,
    rx: w / 2,
    ry: h / 2,
  };
}

export function computeTriangleVertices(
  p1: PixelPoint,
  p2: PixelPoint,
  constrain = false,
  baseOffsetPx = 0
): [PixelPoint, PixelPoint, PixelPoint] {
  if (!constrain) {
    const left = Math.min(p1.x, p2.x);
    const right = Math.max(p1.x, p2.x);
    return [
      { x: (left + right) / 2, y: p1.y },
      { x: left + baseOffsetPx, y: p2.y },
      { x: right + baseOffsetPx, y: p2.y },
    ];
  }

  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  const k = Math.sqrt(3) / 2;
  const w = Math.max(Math.abs(dx), Math.abs(dy) / k);
  const h = w * k;
  const left = dx >= 0 ? p1.x : p1.x - w;
  const right = left + w;
  const baseY = dy >= 0 ? p1.y + h : p1.y - h;
  return [
    { x: (left + right) / 2, y: p1.y },
    { x: left + baseOffsetPx, y: baseY },
    { x: right + baseOffsetPx, y: baseY },
  ];
}

export interface AxesGeometry {
  left: number;
  right: number;
  top: number;
  bottom: number;
  ox: number;
  oy: number;
  tickStep: number;
}

export function computeAxesGeometry(
  p1: PixelPoint,
  p2: PixelPoint,
  canvasW: number,
  canvasH: number,
  constrain = false
): AxesGeometry {
  const safeW = Math.max(120, canvasW);
  const safeH = Math.max(100, canvasH);
  const margin = 14;
  const dist = Math.hypot(p2.x - p1.x, p2.y - p1.y);

  if (dist < 10) {
    const halfW = Math.min(safeW * 0.36, Math.max(52, (safeW - margin * 2) / 2));
    const halfH = Math.min(safeH * 0.36, Math.max(44, (safeH - margin * 2) / 2));
    const minX = halfW + margin;
    const maxX = safeW - halfW - margin;
    const minY = halfH + margin;
    const maxY = safeH - halfH - margin;
    const ox = minX <= maxX ? Math.min(Math.max(p1.x, minX), maxX) : safeW / 2;
    const oy = minY <= maxY ? Math.min(Math.max(p1.y, minY), maxY) : safeH / 2;
    return {
      left: ox - halfW,
      right: ox + halfW,
      top: oy - halfH,
      bottom: oy + halfH,
      ox,
      oy,
      tickStep: GRID_STEP,
    };
  }

  let left = Math.min(p1.x, p2.x);
  let right = Math.max(p1.x, p2.x);
  let top = Math.min(p1.y, p2.y);
  let bottom = Math.max(p1.y, p2.y);

  if (right - left < 36) {
    const cx = (left + right) / 2;
    left = Math.max(margin, cx - 18);
    right = Math.min(safeW - margin, cx + 18);
  }
  if (bottom - top < 36) {
    const cy = (top + bottom) / 2;
    top = Math.max(margin, cy - 18);
    bottom = Math.min(safeH - margin, cy + 18);
  }

  const ox = constrain
    ? Math.min(Math.max(p1.x, left), right)
    : (left + right) / 2;
  const oy = constrain
    ? Math.min(Math.max(p1.y, top), bottom)
    : (top + bottom) / 2;

  return {
    left,
    right,
    top,
    bottom,
    ox,
    oy,
    tickStep: GRID_STEP,
  };
}

export function formatShapeTelemetry(
  el: ShapeElement,
  canvasW: number,
  canvasH: number
): string {
  const p1 = { x: el.start.x * canvasW, y: el.start.y * canvasH };
  let p2 = { x: el.end.x * canvasW, y: el.end.y * canvasH };

  if (el.shape === 'line' || el.shape === 'arrow') {
    if (el.constrain) p2 = snapAngleEndpoint(p1, p2);
    const dx = p2.x - p1.x;
    const dy = p2.y - p1.y;
    const len = Math.round(Math.hypot(dx, dy));
    let deg = Math.round((-Math.atan2(dy, dx) * 180) / Math.PI);
    if (Object.is(deg, -0)) deg = 0;
    return `${len} px · ${deg}°`;
  }

  if (el.shape === 'rect') {
    const { w, h } = computeRectGeometry(p1, p2, Boolean(el.constrain));
    return `${Math.round(w)} × ${Math.round(h)}`;
  }

  if (el.shape === 'ellipse') {
    const { rx, ry } = computeEllipseGeometry(p1, p2, Boolean(el.constrain));
    if (el.constrain) {
      return `r = ${Math.round(rx)}`;
    }
    return `${Math.round(rx * 2)} × ${Math.round(ry * 2)}`;
  }

  if (el.shape === 'triangle') {
    const offsetPx = (el.baseOffset ?? 0) * canvasW;
    const [apex, bl, br] = computeTriangleVertices(
      p1,
      p2,
      Boolean(el.constrain),
      offsetPx
    );
    const w = Math.round(Math.abs(br.x - bl.x));
    const h = Math.round(Math.abs(bl.y - apex.y));
    const shift = Math.round(offsetPx);
    if (shift !== 0) {
      return `${w} × ${h} · Δx ${shift > 0 ? '+' : ''}${shift}`;
    }
    return `${w} × ${h}`;
  }

  const axes = computeAxesGeometry(p1, p2, canvasW, canvasH, Boolean(el.constrain));
  return `${Math.round(axes.right - axes.left)} × ${Math.round(axes.bottom - axes.top)}`;
}

export function hasDrawableContent(elements: readonly CanvasElement[]): boolean {
  return elements.some(
    (el) => el.kind === 'shape' || (el.tool === 'pen' && el.points.length > 0)
  );
}

function applyDashPattern(
  ctx: CanvasRenderingContext2D,
  dashed: boolean | undefined,
  width: number
) {
  if (dashed) {
    const on = Math.max(5, width * 2.8);
    const off = Math.max(3.5, width * 2.0);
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

function renderShape(
  ctx: CanvasRenderingContext2D,
  el: ShapeElement,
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

  if (el.shape === 'arrow') {
    if (el.constrain) p2 = snapAngleEndpoint(p1, p2);
    const len = Math.hypot(p2.x - p1.x, p2.y - p1.y);
    const headLen = Math.max(7.5, Math.min(18, el.width * 3.5));
    if (len < 1) {
      ctx.beginPath();
      ctx.arc(p1.x, p1.y, Math.max(1, el.width / 2), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      return;
    }
    const trim = Math.min(len * 0.4, headLen * 0.72);
    const angle = Math.atan2(p2.y - p1.y, p2.x - p1.x);
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x - Math.cos(angle) * trim, p2.y - Math.sin(angle) * trim);
    ctx.stroke();
    ctx.setLineDash([]);
    drawArrowHead(ctx, p1.x, p1.y, p2.x, p2.y, headLen);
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
      ctx.arc(cx, cy, 2.4, 0, Math.PI * 2);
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

  // Coordinate axes (always solid with crisp arrowheads and ticks)
  ctx.setLineDash([]);
  ctx.lineCap = 'round';
  const axes = computeAxesGeometry(p1, p2, width, height, Boolean(el.constrain));
  const axisWidth = Math.max(1.25, Math.min(3, el.width * 0.78));
  const headLen = Math.max(8, axisWidth * 4.2);
  ctx.lineWidth = axisWidth;

  // X axis (left -> right)
  ctx.beginPath();
  ctx.moveTo(axes.left, axes.oy);
  ctx.lineTo(Math.max(axes.left, axes.right - headLen * 0.65), axes.oy);
  ctx.stroke();
  drawArrowHead(ctx, axes.left, axes.oy, axes.right, axes.oy, headLen);

  // Y axis (bottom -> top)
  ctx.beginPath();
  ctx.moveTo(axes.ox, axes.bottom);
  ctx.lineTo(axes.ox, Math.min(axes.bottom, axes.top + headLen * 0.65));
  ctx.stroke();
  drawArrowHead(ctx, axes.ox, axes.bottom, axes.ox, axes.top, headLen);

  // Tick marks outward from origin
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

  // Origin dot
  ctx.beginPath();
  ctx.arc(axes.ox, axes.oy, 2.4, 0, Math.PI * 2);
  ctx.fill();

  // Labels: x, y, O
  ctx.font = '600 12px "Inter", system-ui, -apple-system, sans-serif';
  ctx.textBaseline = 'middle';

  ctx.textAlign = 'right';
  const xLabelY = axes.oy + 13 <= height - 8 ? axes.oy + 13 : axes.oy - 12;
  ctx.fillText('x', Math.min(width - 6, axes.right - 2), xLabelY);

  const yLabelLeft = axes.ox + 10 >= width - 10;
  ctx.textAlign = yLabelLeft ? 'right' : 'left';
  ctx.fillText(
    'y',
    yLabelLeft ? axes.ox - 8 : axes.ox + 8,
    Math.max(9, axes.top + 8)
  );

  const oLeft = axes.ox - 7 >= 10;
  const oBelow = axes.oy + 12 <= height - 8;
  ctx.textAlign = oLeft ? 'right' : 'left';
  ctx.fillText('O', oLeft ? axes.ox - 6 : axes.ox + 6, oBelow ? axes.oy + 11 : axes.oy - 11);

  ctx.restore();
}

export interface RenderCanvasOptions {
  width: number;
  height: number;
  bgColor: string;
  inks: string[];
  withGrid: boolean;
  gridColor: string;
  elements: readonly CanvasElement[];
  previewElement?: ShapeElement | null;
}

export function renderCanvasElements(
  ctx: CanvasRenderingContext2D,
  opts: RenderCanvasOptions
) {
  const { width, height, bgColor, inks, withGrid, gridColor, elements, previewElement } = opts;
  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, width, height);

  if (withGrid) {
    ctx.save();
    ctx.strokeStyle = gridColor;
    ctx.globalAlpha = 0.32;
    ctx.lineWidth = 1;
    for (let x = GRID_STEP; x < width; x += GRID_STEP) {
      ctx.beginPath();
      ctx.moveTo(x + 0.5, 0);
      ctx.lineTo(x + 0.5, height);
      ctx.stroke();
    }
    for (let y = GRID_STEP; y < height; y += GRID_STEP) {
      ctx.beginPath();
      ctx.moveTo(0, y + 0.5);
      ctx.lineTo(width, y + 0.5);
      ctx.stroke();
    }
    ctx.restore();
  }

  for (const el of elements) {
    if (el.kind === 'stroke') {
      if (el.points.length === 0) continue;
      ctx.save();
      ctx.lineCap = el.dashed && el.tool !== 'eraser' ? 'butt' : 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle =
        el.tool === 'eraser' ? bgColor : inks[el.colorIndex] ?? inks[0];
      ctx.lineWidth =
        el.tool === 'eraser' ? Math.max(8, el.width * 3.2) : el.width;
      if (el.tool !== 'eraser') {
        applyDashPattern(ctx, el.dashed, el.width);
      }

      if (el.points.length === 1) {
        const p = el.points[0];
        ctx.fillStyle = ctx.strokeStyle;
        ctx.beginPath();
        ctx.arc(p.x * width, p.y * height, ctx.lineWidth / 2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.moveTo(el.points[0].x * width, el.points[0].y * height);
        for (let i = 1; i < el.points.length; i++) {
          ctx.lineTo(el.points[i].x * width, el.points[i].y * height);
        }
        ctx.stroke();
      }
      ctx.restore();
    } else {
      const color = inks[el.colorIndex] ?? inks[0];
      renderShape(ctx, el, width, height, color, false);
    }
  }

  if (previewElement) {
    const color = inks[previewElement.colorIndex] ?? inks[0];
    renderShape(ctx, previewElement, width, height, color, true);
  }
}
