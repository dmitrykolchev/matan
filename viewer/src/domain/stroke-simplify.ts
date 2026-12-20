import type { NormalizedPoint, PixelPoint } from './scratchpad-draw';

export type StrokeSmoothingLevel = 'off' | 'low' | 'medium' | 'high';

export const STROKE_SMOOTHING_LEVELS: readonly StrokeSmoothingLevel[] = [
  'off',
  'low',
  'medium',
  'high',
];

export const STROKE_SMOOTHING_STORAGE_KEY = 'matanviewer_wb_smoothing_v1';

export interface BezierSegment {
  cp1: NormalizedPoint;
  cp2: NormalizedPoint;
  end: NormalizedPoint;
}

export interface SimplifiedStrokeResult {
  points: NormalizedPoint[];
  segments: BezierSegment[];
  rawCount: number;
  simplifiedCount: number;
  cornerCount: number;
}

interface SmoothingParams {
  dedupePx: number;
  epsilonPx: number;
  cornerAngleDeg: number;
  cornerWindowPx: number;
  tangentScale: number;
  maxHandleRatio: number;
}

const SMOOTHING_PRESETS: Record<Exclude<StrokeSmoothingLevel, 'off'>, SmoothingParams> = {
  low: {
    dedupePx: 0.7,
    epsilonPx: 1.4,
    cornerAngleDeg: 138,
    cornerWindowPx: 12,
    tangentScale: 0.2,
    maxHandleRatio: 0.34,
  },
  medium: {
    dedupePx: 1.0,
    epsilonPx: 2.6,
    cornerAngleDeg: 128,
    cornerWindowPx: 16,
    tangentScale: 0.25,
    maxHandleRatio: 0.38,
  },
  high: {
    dedupePx: 1.35,
    epsilonPx: 4.2,
    cornerAngleDeg: 118,
    cornerWindowPx: 20,
    tangentScale: 0.3,
    maxHandleRatio: 0.42,
  },
};

export function loadStrokeSmoothingLevel(): StrokeSmoothingLevel {
  try {
    const raw = localStorage.getItem(STROKE_SMOOTHING_STORAGE_KEY);
    if (raw === 'off' || raw === 'low' || raw === 'medium' || raw === 'high') {
      return raw;
    }
  } catch {
    // ignore storage access errors
  }
  return 'medium';
}

export function saveStrokeSmoothingLevel(level: StrokeSmoothingLevel): void {
  try {
    localStorage.setItem(STROKE_SMOOTHING_STORAGE_KEY, level);
  } catch {
    // ignore storage access errors
  }
}

function pointToSegmentDist(
  px: number,
  py: number,
  x1: number,
  y1: number,
  x2: number,
  y2: number
): number {
  const vx = x2 - x1;
  const vy = y2 - y1;
  const lenSq = vx * vx + vy * vy;
  if (lenSq < 1e-9) return Math.hypot(px - x1, py - y1);
  const t = Math.max(0, Math.min(1, ((px - x1) * vx + (py - y1) * vy) / lenSq));
  return Math.hypot(px - (x1 + t * vx), py - (y1 + t * vy));
}

function dedupePoints(pts: readonly PixelPoint[], minDist: number): PixelPoint[] {
  if (pts.length <= 2) return pts.slice();
  const out: PixelPoint[] = [pts[0]];
  for (let i = 1; i < pts.length - 1; i++) {
    const prev = out[out.length - 1];
    if (Math.hypot(pts[i].x - prev.x, pts[i].y - prev.y) >= minDist) {
      out.push(pts[i]);
    }
  }
  const last = pts[pts.length - 1];
  const prev = out[out.length - 1];
  if (Math.hypot(last.x - prev.x, last.y - prev.y) >= 0.05 || out.length === 1) {
    out.push(last);
  } else {
    out[out.length - 1] = last;
  }
  return out;
}

function computeCumulativeLengths(pts: readonly PixelPoint[]): number[] {
  const cum = new Array<number>(pts.length);
  cum[0] = 0;
  for (let i = 1; i < pts.length; i++) {
    cum[i] = cum[i - 1] + Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
  }
  return cum;
}

function interiorAngleDeg(a: PixelPoint, b: PixelPoint, c: PixelPoint): number {
  const v1x = a.x - b.x;
  const v1y = a.y - b.y;
  const v2x = c.x - b.x;
  const v2y = c.y - b.y;
  const len1 = Math.hypot(v1x, v1y);
  const len2 = Math.hypot(v2x, v2y);
  if (len1 < 1e-6 || len2 < 1e-6) return 180;
  const cos = Math.max(-1, Math.min(1, (v1x * v2x + v1y * v2y) / (len1 * len2)));
  return (Math.acos(cos) * 180) / Math.PI;
}

/**
 * Detects sharp turning points (corners / cusps) over an arc-length window
 * with non-maximum suppression so each corner produces a single pinned vertex.
 */
function detectCornerIndices(
  pts: readonly PixelPoint[],
  cornerAngleDeg: number,
  windowPx: number
): number[] {
  const n = pts.length;
  if (n <= 2) return n === 2 ? [0, 1] : [0];

  const cum = computeCumulativeLengths(pts);
  const totalLen = cum[n - 1];
  if (totalLen < windowPx * 1.1) return [0, n - 1];

  const candidates: Array<{ index: number; sharpness: number; arc: number }> = [];
  for (let i = 1; i < n - 1; i++) {
    const arc = cum[i];
    if (arc < windowPx * 0.45 || totalLen - arc < windowPx * 0.45) continue;

    let back = i - 1;
    while (back > 0 && arc - cum[back] < windowPx) back--;

    let fwd = i + 1;
    while (fwd < n - 1 && cum[fwd] - arc < windowPx) fwd++;

    const angle = interiorAngleDeg(pts[back], pts[i], pts[fwd]);
    if (angle <= cornerAngleDeg) {
      candidates.push({ index: i, sharpness: 180 - angle, arc });
    }
  }

  // Non-maximum suppression: keep sharpest candidate in each neighborhood
  candidates.sort((a, b) => b.sharpness - a.sharpness);
  const kept: Array<{ index: number; arc: number }> = [];
  const suppressRadius = windowPx * 0.85;
  for (const cand of candidates) {
    if (kept.every((k) => Math.abs(k.arc - cand.arc) >= suppressRadius)) {
      kept.push({ index: cand.index, arc: cand.arc });
    }
  }

  const indices = kept.map((k) => k.index).sort((a, b) => a - b);
  return [0, ...indices, n - 1];
}

function rdpIndices(
  pts: readonly PixelPoint[],
  start: number,
  end: number,
  epsilon: number
): number[] {
  if (end - start <= 1) return [start, end];

  const keep = new Uint8Array(pts.length);
  keep[start] = 1;
  keep[end] = 1;
  const stack: Array<[number, number]> = [[start, end]];

  while (stack.length > 0) {
    const [lo, hi] = stack.pop()!;
    if (hi - lo <= 1) continue;
    const first = pts[lo];
    const last = pts[hi];
    let maxDist = -1;
    let split = -1;
    for (let i = lo + 1; i < hi; i++) {
      const d = pointToSegmentDist(pts[i].x, pts[i].y, first.x, first.y, last.x, last.y);
      if (d > maxDist) {
        maxDist = d;
        split = i;
      }
    }
    if (maxDist > epsilon && split > lo && split < hi) {
      keep[split] = 1;
      stack.push([lo, split], [split, hi]);
    }
  }

  const out: number[] = [];
  for (let i = start; i <= end; i++) {
    if (keep[i]) out.push(i);
  }
  return out;
}

/**
 * Fits geometry-preserving cubic Bezier segments through simplified vertices.
 * Pinned corners (and endpoints) keep straight tangent alignment so corners
 * stay crisp, while smooth interior vertices use clamped chord tangents to
 * avoid overshoot or loops.
 */
function buildCubicBezierSegments(
  pts: readonly PixelPoint[],
  isCorner: readonly boolean[],
  tangentScale: number,
  maxHandleRatio: number,
  logicalWidth: number,
  logicalHeight: number
): BezierSegment[] {
  const n = pts.length;
  if (n < 2) return [];

  const invW = 1 / logicalWidth;
  const invH = 1 / logicalHeight;
  const toNorm = (x: number, y: number): NormalizedPoint => ({
    x: x * invW,
    y: y * invH,
  });

  // Compute unit tangent vector for each smooth interior vertex
  const tangents: Array<{ x: number; y: number } | null> = new Array(n).fill(null);
  for (let i = 1; i < n - 1; i++) {
    if (isCorner[i]) continue;
    const prev = pts[i - 1];
    const next = pts[i + 1];
    const tx = next.x - prev.x;
    const ty = next.y - prev.y;
    const len = Math.hypot(tx, ty);
    if (len > 1e-6) {
      // Extra guard: if local turn is actually sharp even after RDP, treat as corner
      const angle = interiorAngleDeg(prev, pts[i], next);
      if (angle > 95) {
        tangents[i] = { x: tx / len, y: ty / len };
      }
    }
  }

  const segments: BezierSegment[] = [];
  for (let i = 0; i < n - 1; i++) {
    const p0 = pts[i];
    const p1 = pts[i + 1];
    const dx = p1.x - p0.x;
    const dy = p1.y - p0.y;
    const segLen = Math.hypot(dx, dy);

    if (segLen < 1e-6) {
      const end = toNorm(p1.x, p1.y);
      segments.push({ cp1: toNorm(p0.x, p0.y), cp2: end, end });
      continue;
    }

    const t0 = tangents[i];
    const t1 = tangents[i + 1];

    const maxHandle = segLen * maxHandleRatio;
    const h0 = Math.min(segLen * tangentScale, maxHandle);
    const h1 = Math.min(segLen * tangentScale, maxHandle);

    let cp1x: number;
    let cp1y: number;
    if (t0) {
      // Ensure tangent points forward along the segment to prevent cusps/loops
      const dot = t0.x * dx + t0.y * dy;
      if (dot > 0) {
        cp1x = p0.x + t0.x * h0;
        cp1y = p0.y + t0.y * h0;
      } else {
        cp1x = p0.x + dx / 3;
        cp1y = p0.y + dy / 3;
      }
    } else {
      cp1x = p0.x + dx / 3;
      cp1y = p0.y + dy / 3;
    }

    let cp2x: number;
    let cp2y: number;
    if (t1) {
      const dot = t1.x * dx + t1.y * dy;
      if (dot > 0) {
        cp2x = p1.x - t1.x * h1;
        cp2y = p1.y - t1.y * h1;
      } else {
        cp2x = p1.x - dx / 3;
        cp2y = p1.y - dy / 3;
      }
    } else {
      cp2x = p1.x - dx / 3;
      cp2y = p1.y - dy / 3;
    }

    segments.push({
      cp1: toNorm(cp1x, cp1y),
      cp2: toNorm(cp2x, cp2y),
      end: toNorm(p1.x, p1.y),
    });
  }

  return segments;
}

/**
 * Full staged vector pipeline for freehand pencil strokes:
 * 1. Deduplicate near-identical samples
 * 2. Detect & pin sharp geometric corners (with non-maximum suppression)
 * 3. Segmented Ramer-Douglas-Peucker simplification between corners
 * 4. Geometry-preserving cubic Bezier fitting with overshoot clamping
 */
export function simplifyAndSmoothStroke(
  rawPoints: readonly NormalizedPoint[],
  level: StrokeSmoothingLevel,
  logicalWidth: number,
  logicalHeight: number
): SimplifiedStrokeResult {
  const rawCount = rawPoints.length;
  if (level === 'off' || rawCount < 3 || logicalWidth <= 0 || logicalHeight <= 0) {
    return {
      points: rawPoints.map((p) => ({ x: p.x, y: p.y })),
      segments: [],
      rawCount,
      simplifiedCount: rawCount,
      cornerCount: 0,
    };
  }

  const params = SMOOTHING_PRESETS[level];
  const pxRaw: PixelPoint[] = rawPoints.map((p) => ({
    x: p.x * logicalWidth,
    y: p.y * logicalHeight,
  }));

  // Stage 1: deduplicate noisy micro-movements
  const deduped = dedupePoints(pxRaw, params.dedupePx);
  if (deduped.length < 3) {
    const out = deduped.map((p) => ({ x: p.x / logicalWidth, y: p.y / logicalHeight }));
    return {
      points: out,
      segments: [],
      rawCount,
      simplifiedCount: out.length,
      cornerCount: 0,
    };
  }

  // Stage 2: detect & pin corners
  const pinned = detectCornerIndices(deduped, params.cornerAngleDeg, params.cornerWindowPx);
  const cornerCount = Math.max(0, pinned.length - 2);

  // Stage 3: segmented RDP simplification preserving pinned corners
  const simplifiedPx: PixelPoint[] = [];
  const isCorner: boolean[] = [];

  for (let s = 0; s < pinned.length - 1; s++) {
    const spanStart = pinned[s];
    const spanEnd = pinned[s + 1];
    const kept = rdpIndices(deduped, spanStart, spanEnd, params.epsilonPx);
    for (let k = 0; k < kept.length; k++) {
      // Avoid duplicating boundary vertex shared with previous span
      if (s > 0 && k === 0) continue;
      const idx = kept[k];
      simplifiedPx.push(deduped[idx]);
      isCorner.push(idx === spanStart || idx === spanEnd);
    }
  }

  // Stage 4: fit cubic Bezier curves preserving pinned corners
  const segments = buildCubicBezierSegments(
    simplifiedPx,
    isCorner,
    params.tangentScale,
    params.maxHandleRatio,
    logicalWidth,
    logicalHeight
  );

  const simplifiedNorm = simplifiedPx.map((p) => ({
    x: p.x / logicalWidth,
    y: p.y / logicalHeight,
  }));

  return {
    points: simplifiedNorm,
    segments,
    rawCount,
    simplifiedCount: simplifiedNorm.length,
    cornerCount,
  };
}
