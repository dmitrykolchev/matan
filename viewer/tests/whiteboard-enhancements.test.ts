import { describe, expect, it, beforeEach, vi } from 'vitest';
import {
  simplifyAndSmoothStroke,
  loadStrokeSmoothingLevel,
  saveStrokeSmoothingLevel,
  STROKE_SMOOTHING_STORAGE_KEY,
} from '../src/domain/stroke-simplify';
import {
  DEFAULT_ERASER_SIZE,
  ERASER_SIZE_OPTIONS,
  WHITEBOARD_LOGICAL_WIDTH,
  WHITEBOARD_LOGICAL_HEIGHT,
  WHITEBOARD_STORAGE_KEY,
  createEmptySlide,
  duplicateSlideInDeck,
  eraseWhiteboardElementsAlongSegment,
  getEraserStrokeWidth,
  getRotateHandlePosLogical,
  getShapeBoundingBoxLogical,
  getStrokeBoundingBoxLogical,
  hitTestWhiteboardRotateHandle,
  hitTestWhiteboardShape,
  hitTestWhiteboardShapeAll,
  isSelectableDrawElement,
  isWhiteboardShapeTool,
  loadWhiteboardDeck,
  normalizeAngleRad,
  renderWhiteboardScene,
  reorderWhiteboardElement,
  resolveWhiteboardPalette,
  rotatePointLogical,
  translateWhiteboardElement,
  translateWhiteboardShape,
  translateWhiteboardStroke,
  type WhiteboardDeck,
  type WhiteboardShapeElement,
  type WhiteboardStrokeElement,
} from '../src/domain/whiteboard';

function installMemoryStorage() {
  const store = new Map<string, string>();
  vi.stubGlobal('localStorage', {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => {
      store.set(key, String(value));
    },
    removeItem: (key: string) => {
      store.delete(key);
    },
    clear: () => {
      store.clear();
    },
  });
}

const W = WHITEBOARD_LOGICAL_WIDTH;
const H = WHITEBOARD_LOGICAL_HEIGHT;

function makeNoisyLine(count: number, noiseAmpPx: number) {
  const pts = [];
  for (let i = 0; i < count; i++) {
    const t = i / (count - 1);
    const x = 100 + t * 800;
    const jitter = i === 0 || i === count - 1 ? 0 : Math.sin(i * 1.9) * noiseAmpPx;
    const y = 300 + jitter;
    pts.push({ x: x / W, y: y / H });
  }
  return pts;
}

function makeLShape(legPoints = 30) {
  const pts = [];
  for (let i = 0; i < legPoints; i++) {
    const t = i / (legPoints - 1);
    pts.push({ x: (150 + t * 300) / W, y: 200 / H });
  }
  for (let i = 1; i < legPoints; i++) {
    const t = i / (legPoints - 1);
    pts.push({ x: 450 / W, y: (200 + t * 300) / H });
  }
  return pts;
}

function makeNoisySineCurve(count: number, noiseAmpPx: number) {
  const pts = [];
  for (let i = 0; i < count; i++) {
    const t = i / (count - 1);
    const x = 100 + t * 900;
    const jitter = i === 0 || i === count - 1 ? 0 : Math.cos(i * 2.7) * noiseAmpPx;
    const y = 375 + Math.sin(t * Math.PI * 2) * 140 + jitter;
    pts.push({ x: x / W, y: y / H });
  }
  return pts;
}

describe('stroke-simplify staged vector pipeline', () => {
  beforeEach(() => {
    installMemoryStorage();
  });

  it('returns identical points and empty segments when level is off', () => {
    const raw = makeNoisyLine(25, 1.5);
    const res = simplifyAndSmoothStroke(raw, 'off', W, H);
    expect(res.points).toHaveLength(raw.length);
    expect(res.segments).toHaveLength(0);
    expect(res.cornerCount).toBe(0);
    expect(res.rawCount).toBe(raw.length);
    expect(res.simplifiedCount).toBe(raw.length);
  });

  it('collapses a noisy straight line to very few points with valid Bezier segments', () => {
    const raw = makeNoisyLine(60, 1.2);
    const res = simplifyAndSmoothStroke(raw, 'medium', W, H);
    expect(res.simplifiedCount).toBeLessThanOrEqual(4);
    expect(res.segments.length).toBe(res.points.length - 1);
    for (const seg of res.segments) {
      expect(Number.isFinite(seg.cp1.x)).toBe(true);
      expect(Number.isFinite(seg.cp1.y)).toBe(true);
      expect(Number.isFinite(seg.cp2.x)).toBe(true);
      expect(Number.isFinite(seg.cp2.y)).toBe(true);
      expect(Number.isFinite(seg.end.x)).toBe(true);
      expect(Number.isFinite(seg.end.y)).toBe(true);
    }
  });

  it('detects and preserves a sharp L-shape corner accurately', () => {
    const raw = makeLShape(35);
    const res = simplifyAndSmoothStroke(raw, 'medium', W, H);
    expect(res.cornerCount).toBeGreaterThanOrEqual(1);
    expect(res.segments.length).toBe(res.points.length - 1);

    const cornerPx = { x: 450, y: 200 };
    const closestDist = Math.min(
      ...res.points.map((p) => Math.hypot(p.x * W - cornerPx.x, p.y * H - cornerPx.y))
    );
    expect(closestDist).toBeLessThanOrEqual(2);
    expect(res.simplifiedCount).toBeLessThan(raw.length / 5);
  });

  it('simplifies smooth curves monotonically with higher smoothing levels', () => {
    const raw = makeNoisySineCurve(140, 1.4);
    const low = simplifyAndSmoothStroke(raw, 'low', W, H);
    const medium = simplifyAndSmoothStroke(raw, 'medium', W, H);
    const high = simplifyAndSmoothStroke(raw, 'high', W, H);

    expect(low.simplifiedCount).toBeLessThan(raw.length);
    expect(medium.simplifiedCount).toBeLessThanOrEqual(low.simplifiedCount);
    expect(high.simplifiedCount).toBeLessThanOrEqual(medium.simplifiedCount);

    for (const res of [low, medium, high]) {
      expect(res.segments.length).toBe(res.points.length - 1);
      for (const seg of res.segments) {
        expect(Number.isFinite(seg.cp1.x) && Number.isFinite(seg.cp1.y)).toBe(true);
        expect(Number.isFinite(seg.cp2.x) && Number.isFinite(seg.cp2.y)).toBe(true);
        expect(Number.isFinite(seg.end.x) && Number.isFinite(seg.end.y)).toBe(true);
      }
    }
  });

  it('persists and restores smoothing level from localStorage', () => {
    expect(loadStrokeSmoothingLevel()).toBe('medium');
    saveStrokeSmoothingLevel('high');
    expect(localStorage.getItem(STROKE_SMOOTHING_STORAGE_KEY)).toBe('high');
    expect(loadStrokeSmoothingLevel()).toBe('high');
    localStorage.setItem(STROKE_SMOOTHING_STORAGE_KEY, 'invalid-value');
    expect(loadStrokeSmoothingLevel()).toBe('medium');
  });
});

describe('whiteboard text blocks & vector stroke deck compatibility', () => {
  beforeEach(() => {
    installMemoryStorage();
  });

  it('treats text tool as a non-shape tool and initializes empty texts array', () => {
    expect(isWhiteboardShapeTool('text')).toBe(false);
    expect(isWhiteboardShapeTool('formula')).toBe(false);
    expect(isWhiteboardShapeTool('rect')).toBe(true);
    const slide = createEmptySlide('Test');
    expect(slide.texts).toEqual([]);
  });

  it('normalizes legacy saved decks missing texts arrays', () => {
    const legacy = {
      activeSlideId: 's1',
      slides: [
        {
          id: 's1',
          title: 'Legacy',
          updatedAt: 100,
          background: 'light',
          grid: 'grid',
          elements: [],
          formulas: [],
        },
      ],
    };
    localStorage.setItem(WHITEBOARD_STORAGE_KEY, JSON.stringify(legacy));
    const loaded = loadWhiteboardDeck();
    expect(loaded.slides).toHaveLength(1);
    expect(loaded.slides[0].texts).toEqual([]);
    expect(loaded.slides[0].background).toBe('light');
  });

  it('deep-clones text elements and stroke Bezier segments when duplicating a slide', () => {
    const slide = createEmptySlide('Source');
    slide.elements.push({
      kind: 'stroke',
      tool: 'pen',
      colorIndex: 1,
      width: 2.5,
      points: [
        { x: 0.1, y: 0.1 },
        { x: 0.5, y: 0.5 },
      ],
      segments: [
        {
          cp1: { x: 0.2, y: 0.2 },
          cp2: { x: 0.4, y: 0.4 },
          end: { x: 0.5, y: 0.5 },
        },
      ],
    });
    slide.texts.push({
      kind: 'text',
      id: 'txt_orig',
      x: 0.25,
      y: 0.35,
      text: 'Theorem $\\epsilon > 0$',
      colorIndex: 0,
      scale: 1.2,
      bold: true,
    });

    const deck: WhiteboardDeck = {
      activeSlideId: slide.id,
      slides: [slide],
    };

    const next = duplicateSlideInDeck(deck, slide.id, 'Copy');
    expect(next.slides).toHaveLength(2);
    const copy = next.slides[1];
    expect(copy.texts).toHaveLength(1);
    expect(copy.texts[0].id).not.toBe('txt_orig');
    expect(copy.texts[0].text).toBe('Theorem $\\epsilon > 0$');
    expect(copy.texts[0].bold).toBe(true);

    const origStroke = slide.elements[0];
    const copyStroke = copy.elements[0];
    if (origStroke.kind === 'stroke' && copyStroke.kind === 'stroke') {
      expect(copyStroke.segments).toHaveLength(1);
      expect(copyStroke.segments).not.toBe(origStroke.segments);
      copyStroke.segments![0].cp1.x = 0.99;
      expect(origStroke.segments![0].cp1.x).toBe(0.2);
    } else {
      throw new Error('Expected stroke elements');
    }
  });
});

describe('pen stroke selection, bounding box & translation', () => {
  it('hit-tests polyline and single-point pen strokes while ignoring eraser strokes', () => {
    const lineStroke: WhiteboardStrokeElement = {
      kind: 'stroke',
      tool: 'pen',
      colorIndex: 0,
      width: 3,
      points: [
        { x: 0.2, y: 0.2 },
        { x: 0.6, y: 0.2 },
      ],
    };
    const dotStroke: WhiteboardStrokeElement = {
      kind: 'stroke',
      tool: 'pen',
      colorIndex: 1,
      width: 4,
      points: [{ x: 0.8, y: 0.7 }],
    };
    const eraserStroke: WhiteboardStrokeElement = {
      kind: 'stroke',
      tool: 'eraser',
      colorIndex: 0,
      width: 4,
      points: [
        { x: 0.2, y: 0.2 },
        { x: 0.6, y: 0.2 },
      ],
    };

    expect(isSelectableDrawElement(lineStroke)).toBe(true);
    expect(isSelectableDrawElement(eraserStroke)).toBe(false);

    // Eraser sitting above the pen stroke must NOT intercept the hit
    const elements = [lineStroke, dotStroke, eraserStroke];
    expect(hitTestWhiteboardShape(elements, { x: 0.4, y: 0.2 }, W, H)).toBe(0);
    expect(hitTestWhiteboardShape(elements, { x: 0.8, y: 0.7 }, W, H)).toBe(1);
    expect(hitTestWhiteboardShape(elements, { x: 0.4, y: 0.5 }, W, H)).toBe(-1);
  });

  it('hit-tests smoothed cubic Bezier curves accurately along the arc and ignores chord midpoint', () => {
    const arch: WhiteboardStrokeElement = {
      kind: 'stroke',
      tool: 'pen',
      colorIndex: 2,
      width: 3,
      points: [
        { x: 0.2, y: 0.6 },
        { x: 0.6, y: 0.6 },
      ],
      segments: [
        {
          cp1: { x: 0.2, y: 0.1 },
          cp2: { x: 0.6, y: 0.1 },
          end: { x: 0.6, y: 0.6 },
        },
      ],
    };

    // At t = 0.5, B(0.5).x = 0.4, B(0.5).y = 0.125*0.6 + 0.375*0.1 + 0.375*0.1 + 0.125*0.6 = 0.225
    expect(hitTestWhiteboardShape([arch], { x: 0.4, y: 0.225 }, W, H)).toBe(0);
    // Straight chord midpoint (0.4, 0.6) is far from the actual curve arc
    expect(hitTestWhiteboardShape([arch], { x: 0.4, y: 0.6 }, W, H)).toBe(-1);

    // Tight Bezier bounding box captures curve apex (~0.225 * H) rather than control point (0.1 * H)
    const box = getStrokeBoundingBoxLogical(arch);
    expect(box.top).toBeCloseTo(0.225 * H, 1);
    expect(box.bottom).toBeCloseTo(0.6 * H, 1);
    expect(box.left).toBeCloseTo(0.2 * W, 1);
    expect(box.right).toBeCloseTo(0.6 * W, 1);
  });

  it('translates both points and Bezier control points and clamps inside bounds', () => {
    const stroke: WhiteboardStrokeElement = {
      kind: 'stroke',
      tool: 'pen',
      colorIndex: 1,
      width: 2.5,
      points: [
        { x: 0.2, y: 0.3 },
        { x: 0.5, y: 0.5 },
      ],
      segments: [
        {
          cp1: { x: 0.3, y: 0.2 },
          cp2: { x: 0.4, y: 0.6 },
          end: { x: 0.5, y: 0.5 },
        },
      ],
    };

    const moved = translateWhiteboardElement(stroke, 0.1, -0.05) as WhiteboardStrokeElement;
    expect(moved.points[0].x).toBeCloseTo(0.3, 6);
    expect(moved.points[0].y).toBeCloseTo(0.25, 6);
    expect(moved.points[1].x).toBeCloseTo(0.6, 6);
    expect(moved.points[1].y).toBeCloseTo(0.45, 6);
    expect(moved.segments![0].cp1.x).toBeCloseTo(0.4, 6);
    expect(moved.segments![0].cp1.y).toBeCloseTo(0.15, 6);
    expect(moved.segments![0].cp2.x).toBeCloseTo(0.5, 6);
    expect(moved.segments![0].cp2.y).toBeCloseTo(0.55, 6);
    expect(moved.segments![0].end.x).toBeCloseTo(0.6, 6);
    expect(moved.segments![0].end.y).toBeCloseTo(0.45, 6);

    // Original stroke remains unmutated
    expect(stroke.points[0].x).toBeCloseTo(0.2, 6);
    expect(stroke.segments![0].cp1.x).toBeCloseTo(0.3, 6);

    // Clamping to [0, 1] prevents pushing stroke past canvas edge
    const clamped = translateWhiteboardStroke(stroke, 0.9, 0.9, {
      minX: 0,
      maxX: 1,
      minY: 0,
      maxY: 1,
    });
    const clampedBox = getStrokeBoundingBoxLogical(clamped);
    expect(clampedBox.right / W).toBeCloseTo(1, 6);
    expect(clampedBox.bottom / H).toBeCloseTo(1, 6);
    expect(Math.max(...clamped.points.map((p) => p.y))).toBeLessThan(1);
  });
});

describe('shape & stroke rotation', () => {
  it('normalizes angles to (-PI, PI] and preserves rotation when duplicating slides', () => {
    expect(normalizeAngleRad(Math.PI * 2)).toBeCloseTo(0, 6);
    expect(normalizeAngleRad(-Math.PI * 1.5)).toBeCloseTo(Math.PI / 2, 6);
    expect(normalizeAngleRad(Math.PI * 1.5)).toBeCloseTo(-Math.PI / 2, 6);

    const slide = createEmptySlide('Rotate');
    slide.elements.push({
      kind: 'wb-shape',
      id: 'shp_r',
      shape: 'rect',
      colorIndex: 0,
      width: 2,
      start: { x: 0.3, y: 0.3 },
      end: { x: 0.5, y: 0.5 },
      rotation: Math.PI / 4,
    });
    const deck: WhiteboardDeck = { activeSlideId: slide.id, slides: [slide] };
    const dup = duplicateSlideInDeck(deck, slide.id, 'Copy');
    const cloned = dup.slides[1].elements[0];
    expect(cloned.kind === 'wb-shape' ? cloned.rotation : 0).toBeCloseTo(Math.PI / 4, 6);
  });

  it('keeps the rotated bounding box of a shape on the board when dragged past an edge', () => {
    const shape: WhiteboardShapeElement = {
      kind: 'wb-shape',
      id: 'shp_clamp',
      shape: 'diamond',
      colorIndex: 0,
      width: 2,
      start: { x: 0.45, y: 0.45 },
      end: { x: 0.55, y: 0.55 },
      rotation: Math.PI / 4,
    };
    // the drag overshoots the board in both axes; the clamp uses the rotated
    // bounding box, so the diamond stops with its rotated AABB flush at the
    // right/bottom edge and never crosses it
    const moved = translateWhiteboardShape(shape, 0.9, 0.9) as WhiteboardShapeElement;
    const box = getShapeBoundingBoxLogical(moved);
    const cx = (box.left + box.right) / 2;
    const cy = (box.top + box.bottom) / 2;
    const corners = [
      [box.left, box.top],
      [box.right, box.top],
      [box.right, box.bottom],
      [box.left, box.bottom],
    ].map(([x, y]) => rotatePointLogical(x, y, cx, cy, moved.rotation ?? 0));
    expect(Math.max(...corners.map((c) => c.x))).toBeCloseTo(W, 3);
    expect(Math.max(...corners.map((c) => c.y))).toBeCloseTo(H, 3);
    expect(Math.min(...corners.map((c) => c.x))).toBeGreaterThanOrEqual(-1e-6);
    expect(Math.min(...corners.map((c) => c.y))).toBeGreaterThanOrEqual(-1e-6);
  });

  it('hit-tests rotated rectangles and pen strokes accurately in local space', () => {
    // Wide horizontal rectangle centered at (0.5, 0.5), rotated 90 deg -> becomes tall vertical rectangle
    const rect: WhiteboardShapeElement = {
      kind: 'wb-shape',
      id: 'shp_1',
      shape: 'rect',
      colorIndex: 0,
      width: 2,
      start: { x: 0.35, y: 0.45 }, // width = 0.3 * 1200 = 360px
      end: { x: 0.65, y: 0.55 },   // height = 0.1 * 750 = 75px
      rotation: Math.PI / 2,
    };

    // Point (600, 375 + 140) is inside the rotated vertical bar, outside the original horizontal bar
    expect(hitTestWhiteboardShape([rect], { x: 600 / W, y: (375 + 140) / H }, W, H)).toBe(0);
    // Point (600 + 140, 375) was inside the unrotated bar, now outside the rotated vertical bar
    expect(hitTestWhiteboardShape([rect], { x: (600 + 140) / W, y: 375 / H }, W, H)).toBe(-1);

    // Horizontal stroke rotated 90 deg around (0.5, 0.5)
    const stroke: WhiteboardStrokeElement = {
      kind: 'stroke',
      tool: 'pen',
      colorIndex: 1,
      width: 3,
      points: [
        { x: 0.4, y: 0.5 },
        { x: 0.6, y: 0.5 },
      ],
      rotation: Math.PI / 2,
    };
    expect(hitTestWhiteboardShape([stroke], { x: 600 / W, y: (375 + 80) / H }, W, H)).toBe(0);
    expect(hitTestWhiteboardShape([stroke], { x: (600 + 80) / W, y: 375 / H }, W, H)).toBe(-1);
  });

  it('positions and hit-tests the rotate handle in rotated space', () => {
    const rect: WhiteboardShapeElement = {
      kind: 'wb-shape',
      id: 'shp_h',
      shape: 'rect',
      colorIndex: 0,
      width: 2,
      start: { x: 0.4, y: 0.4 },
      end: { x: 0.6, y: 0.6 },
      rotation: Math.PI / 2,
    };

    const { knob } = getRotateHandlePosLogical(rect, 1);
    // At +90deg clockwise, top handle (0.1 * H + 6 + 24 = 105px above center) moves 105px right of center (705)
    expect(knob.x).toBeCloseTo(0.5 * W + 0.1 * H + 30, 1);
    expect(knob.y).toBeCloseTo(0.5 * H, 1);

    expect(
      hitTestWhiteboardRotateHandle([rect], 0, { x: knob.x / W, y: knob.y / H }, W, H)
    ).toBe(true);
    expect(
      hitTestWhiteboardRotateHandle([rect], 0, { x: 0.5, y: 0.5 }, W, H)
    ).toBe(false);
    expect(
      hitTestWhiteboardRotateHandle([rect], null, { x: knob.x / W, y: knob.y / H }, W, H)
    ).toBe(false);
  });

  it('preserves rotation and clamps rotated bounding box during translation', () => {
    const wideRect: WhiteboardShapeElement = {
      kind: 'wb-shape',
      id: 'shp_c',
      shape: 'rect',
      colorIndex: 0,
      width: 2,
      start: { x: 0.35, y: 0.45 }, // halfW = 180px
      end: { x: 0.65, y: 0.55 },   // halfH = 37.5px
      rotation: Math.PI / 2,
    };

    const moved = translateWhiteboardShape(wideRect, 0, 0.9, {
      minX: 0,
      maxX: 1,
      minY: 0,
      maxY: 1,
    });
    expect(moved.rotation).toBeCloseTo(Math.PI / 2, 6);
    const centerLogicalY = ((moved.start.y + moved.end.y) / 2) * H;
    // After 90deg rotation, vertical half-extent is 180px, so center stops at 750 - 180 = 570
    expect(centerLogicalY).toBeCloseTo(H - 180, 1);
  });
});

describe('eraser size & non-destructive grid erasing', () => {
  it('maps explicit eraser diameters directly while staying compatible with legacy widths', () => {
    expect(ERASER_SIZE_OPTIONS).toContain(DEFAULT_ERASER_SIZE);
    for (const sz of ERASER_SIZE_OPTIONS) {
      expect(getEraserStrokeWidth(sz)).toBe(sz);
    }
    expect(getEraserStrokeWidth(1)).toBe(10);
    expect(getEraserStrokeWidth(2.5)).toBe(10);
    expect(getEraserStrokeWidth(5.5)).toBeCloseTo(18.7, 4);
  });

  it('uses an offscreen layer with destination-out when rendering eraser strokes over a grid', () => {
    const ops: Array<{ type: string; value?: unknown }> = [];
    const makeCtx = () => {
      const ctx = {
        fillStyle: '',
        strokeStyle: '',
        lineWidth: 1,
        lineCap: 'butt',
        lineJoin: 'miter',
        globalAlpha: 1,
        font: '',
        get globalCompositeOperation() {
          return 'source-over';
        },
        set globalCompositeOperation(v: string) {
          ops.push({ type: 'composite', value: v });
        },
        save: () => {},
        restore: () => {},
        scale: () => {},
        translate: () => {},
        rotate: () => {},
        fillRect: () => {},
        strokeRect: () => {},
        beginPath: () => {},
        closePath: () => {},
        moveTo: () => {},
        lineTo: () => {},
        bezierCurveTo: () => {},
        arc: () => {},
        fill: () => {},
        stroke: () => {},
        setLineDash: () => {},
        fillText: () => {},
        getTransform: () => ({ a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 }),
        drawImage: () => {
          ops.push({ type: 'drawImage' });
        },
      };
      return ctx as unknown as CanvasRenderingContext2D;
    };

    const layerCtx = makeCtx();
    const mainCtx = makeCtx();
    vi.stubGlobal('document', {
      createElement: () => ({
        width: 0,
        height: 0,
        getContext: () => layerCtx,
      }),
    });

    try {
      const palette = resolveWhiteboardPalette('dark', true);
      const eraserStroke: WhiteboardStrokeElement = {
        kind: 'stroke',
        tool: 'eraser',
        colorIndex: 0,
        width: 36,
        points: [
          { x: 0.2, y: 0.2 },
          { x: 0.5, y: 0.5 },
        ],
      };

      renderWhiteboardScene(mainCtx, {
        width: 800,
        height: 500,
        palette,
        grid: 'grid',
        elements: [eraserStroke],
      });

      expect(ops.some((o) => o.type === 'composite' && o.value === 'destination-out')).toBe(true);
      expect(ops.some((o) => o.type === 'drawImage')).toBe(true);
    } finally {
      vi.unstubAllGlobals();
    }
  });
});

describe('overlapping hit-testing & z-order reordering', () => {
  const makeRect = (id: string): WhiteboardShapeElement => ({
    kind: 'wb-shape',
    id,
    shape: 'rect',
    colorIndex: 0,
    width: 2,
    start: { x: 0.3, y: 0.3 },
    end: { x: 0.7, y: 0.7 },
  });

  it('returns all overlapping elements ordered top-to-bottom', () => {
    const a = makeRect('a');
    const b = makeRect('b');
    const c = makeRect('c');
    expect(hitTestWhiteboardShapeAll([a, b, c], { x: 0.5, y: 0.5 }, W, H)).toEqual([2, 1, 0]);
    expect(hitTestWhiteboardShapeAll([a, b, c], { x: 0.05, y: 0.05 }, W, H)).toEqual([]);
  });

  it('reorders elements with back/backward/forward/front and preserves immutability', () => {
    const a = makeRect('a');
    const b = makeRect('b');
    const c = makeRect('c');
    const orig = [a, b, c];

    const toBack = reorderWhiteboardElement(orig, 2, 'back');
    const ids = (list: typeof toBack.elements) =>
      list.map((e) => (e.kind === 'wb-shape' ? e.id : ''));

    expect(toBack.index).toBe(0);
    expect(ids(toBack.elements)).toEqual(['c', 'a', 'b']);
    expect(orig.map((e) => e.id)).toEqual(['a', 'b', 'c']);

    const toFront = reorderWhiteboardElement(orig, 0, 'front');
    expect(toFront.index).toBe(2);
    expect(ids(toFront.elements)).toEqual(['b', 'c', 'a']);

    const bwd = reorderWhiteboardElement(orig, 2, 'backward');
    expect(bwd.index).toBe(1);
    expect(ids(bwd.elements)).toEqual(['a', 'c', 'b']);

    const fwd = reorderWhiteboardElement(orig, 0, 'forward');
    expect(fwd.index).toBe(1);
    expect(ids(fwd.elements)).toEqual(['b', 'a', 'c']);

    // Boundary no-ops return unchanged index
    expect(reorderWhiteboardElement(orig, 0, 'back').index).toBe(0);
    expect(reorderWhiteboardElement(orig, 2, 'front').index).toBe(2);
  });
});

describe('geometric eraser & legacy mask artifact cleanup', () => {
  beforeEach(() => {
    installMemoryStorage();
  });

  it('strips legacy eraser mask strokes when loading saved decks', () => {
    const legacy = {
      activeSlideId: 's1',
      slides: [
        {
          id: 's1',
          title: 'HasGhostEraser',
          updatedAt: 100,
          background: 'auto',
          grid: 'grid',
          elements: [
            {
              kind: 'stroke',
              tool: 'pen',
              colorIndex: 0,
              width: 2.5,
              points: [
                { x: 0.1, y: 0.2 },
                { x: 0.5, y: 0.2 },
              ],
            },
            {
              kind: 'stroke',
              tool: 'eraser',
              colorIndex: 0,
              width: 36,
              points: [
                { x: 0.2, y: 0.1 },
                { x: 0.4, y: 0.4 },
              ],
            },
            {
              kind: 'wb-shape',
              id: 'shp_keep',
              shape: 'rect',
              colorIndex: 1,
              width: 2,
              start: { x: 0.2, y: 0.2 },
              end: { x: 0.6, y: 0.6 },
            },
          ],
          formulas: [],
          texts: [],
        },
      ],
    };
    localStorage.setItem(WHITEBOARD_STORAGE_KEY, JSON.stringify(legacy));
    const loaded = loadWhiteboardDeck();
    expect(loaded.slides[0].elements).toHaveLength(2);
    expect(
      loaded.slides[0].elements.some((el) => el.kind === 'stroke' && el.tool === 'eraser')
    ).toBe(false);
  });

  it('splits a simplified 2-point straight pen stroke cleanly without adding eraser masks', () => {
    const stroke: WhiteboardStrokeElement = {
      kind: 'stroke',
      tool: 'pen',
      colorIndex: 0,
      width: 2.5,
      points: [
        { x: 0.1, y: 0.5 },
        { x: 0.9, y: 0.5 },
      ],
    };
    const res = eraseWhiteboardElementsAlongSegment(
      [stroke],
      { x: 0.5, y: 0.45 },
      { x: 0.5, y: 0.55 },
      36
    );
    expect(res.changed).toBe(true);
    expect(res.elements).toHaveLength(2);
    for (const el of res.elements) {
      expect(el.kind).toBe('stroke');
      if (el.kind === 'stroke') {
        expect(el.tool).toBe('pen');
        expect(el.points.length).toBeGreaterThanOrEqual(2);
      }
    }
    const leftMaxX = Math.max(
      ...(res.elements[0].kind === 'stroke' ? res.elements[0].points.map((p) => p.x) : [])
    );
    const rightMinX = Math.min(
      ...(res.elements[1].kind === 'stroke' ? res.elements[1].points.map((p) => p.x) : [])
    );
    expect(leftMaxX).toBeLessThan(0.5);
    expect(rightMinX).toBeGreaterThan(0.5);
  });

  it('splits smoothed cubic Bezier strokes and leaves untouched elements intact', () => {
    const arch: WhiteboardStrokeElement = {
      kind: 'stroke',
      tool: 'pen',
      colorIndex: 1,
      width: 2.5,
      points: [
        { x: 0.2, y: 0.6 },
        { x: 0.6, y: 0.6 },
      ],
      segments: [
        {
          cp1: { x: 0.2, y: 0.1 },
          cp2: { x: 0.6, y: 0.1 },
          end: { x: 0.6, y: 0.6 },
        },
      ],
    };
    const untouched: WhiteboardShapeElement = {
      kind: 'wb-shape',
      id: 'untouched',
      shape: 'ellipse',
      colorIndex: 2,
      width: 2,
      start: { x: 0.8, y: 0.8 },
      end: { x: 0.95, y: 0.95 },
    };

    // Erase the apex of the Bezier arch at (0.4, 0.225)
    const res = eraseWhiteboardElementsAlongSegment(
      [arch, untouched],
      { x: 0.4, y: 0.2 },
      { x: 0.4, y: 0.25 },
      28
    );
    expect(res.changed).toBe(true);
    expect(res.elements).toHaveLength(3); // 2 split arch halves + 1 untouched ellipse
    expect(res.elements[2]).toBe(untouched);
  });

  it('erases shapes only when touching their outline (not empty interior) and respects rotation', () => {
    const rect: WhiteboardShapeElement = {
      kind: 'wb-shape',
      id: 'r1',
      shape: 'rect',
      colorIndex: 0,
      width: 2,
      start: { x: 0.2, y: 0.2 },
      end: { x: 0.6, y: 0.6 },
    };

    // Sweeping purely inside empty center leaves the rectangle intact
    const inside = eraseWhiteboardElementsAlongSegment(
      [rect],
      { x: 0.35, y: 0.4 },
      { x: 0.45, y: 0.4 },
      22
    );
    expect(inside.changed).toBe(false);
    expect(inside.elements).toHaveLength(1);

    // Sweeping across top edge removes the rectangle cleanly
    const edge = eraseWhiteboardElementsAlongSegment(
      [rect],
      { x: 0.4, y: 0.17 },
      { x: 0.4, y: 0.23 },
      22
    );
    expect(edge.changed).toBe(true);
    expect(edge.elements).toHaveLength(0);

    // Rotated wide rectangle (90 deg -> vertical bar around center x=600, y=375)
    const rotRect: WhiteboardShapeElement = {
      kind: 'wb-shape',
      id: 'rot',
      shape: 'rect',
      colorIndex: 0,
      width: 2,
      start: { x: 0.35, y: 0.45 }, // width 360px
      end: { x: 0.65, y: 0.55 },   // height 75px
      rotation: Math.PI / 2,
    };
    // Sweep across the rotated top edge (y = 375 - 180 = 195)
    const rotHit = eraseWhiteboardElementsAlongSegment(
      [rotRect],
      { x: 600 / W, y: 185 / H },
      { x: 600 / W, y: 205 / H },
      22
    );
    expect(rotHit.changed).toBe(true);
    expect(rotHit.elements).toHaveLength(0);
  });
});
