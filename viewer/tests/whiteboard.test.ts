import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  type WhiteboardDeck,
  type WhiteboardShapeElement,
  WHITEBOARD_STORAGE_KEY,
  addSlideToDeck,
  computeDiamondVertices,
  computeRightTriangleVertices,
  createDefaultDeck,
  deleteSlideFromDeck,
  duplicateSlideInDeck,
  formatLatexForExport,
  formatWhiteboardTelemetry,
  hitTestWhiteboardShape,
  loadWhiteboardDeck,
  recognizeFreehandPrimitive,
  renameSlideInDeck,
  resolveWhiteboardPalette,
  sanitizeSlideFilename,
  saveWhiteboardDeck,
  translateWhiteboardShape,
} from '../src/domain/whiteboard';

function makeMemoryStorage(): Storage {
  const map = new Map<string, string>();
  return {
    get length() {
      return map.size;
    },
    clear() {
      map.clear();
    },
    getItem(key: string) {
      return map.get(key) ?? null;
    },
    key(index: number) {
      return Array.from(map.keys())[index] ?? null;
    },
    removeItem(key: string) {
      map.delete(key);
    },
    setItem(key: string, value: string) {
      map.set(key, String(value));
    },
  };
}

describe('whiteboard slide deck persistence & management', () => {
  beforeEach(() => {
    vi.stubGlobal('localStorage', makeMemoryStorage());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('creates default deck and persists slide operations', () => {
    const empty = loadWhiteboardDeck('Слайд');
    expect(empty.slides).toHaveLength(1);
    expect(empty.slides[0].title).toBe('Слайд 1');
    expect(empty.slides[0].background).toBe('auto');
    expect(empty.slides[0].grid).toBe('grid');

    let deck: WhiteboardDeck = addSlideToDeck(empty, 'Лемма 2', {
      ...empty.slides[0],
      background: 'light',
      grid: 'axes',
    });
    expect(deck.slides).toHaveLength(2);
    expect(deck.slides[1].background).toBe('light');
    expect(deck.slides[1].grid).toBe('axes');
    expect(deck.activeSlideId).toBe(deck.slides[1].id);

    deck = renameSlideInDeck(deck, deck.slides[1].id, '  Доказательство  ');
    expect(deck.slides[1].title).toBe('Доказательство');

    deck = duplicateSlideInDeck(deck, deck.slides[1].id, 'копия');
    expect(deck.slides).toHaveLength(3);
    expect(deck.slides[2].title).toBe('Доказательство (копия)');
    expect(deck.slides[2].id).not.toBe(deck.slides[1].id);

    saveWhiteboardDeck(deck);
    const reloaded = loadWhiteboardDeck('Слайд');
    expect(reloaded.slides).toHaveLength(3);
    expect(reloaded.activeSlideId).toBe(deck.activeSlideId);

    // Deleting active slide selects neighbour cleanly; deleting last resets to a fresh slide
    deck = deleteSlideFromDeck(deck, deck.slides[2].id);
    expect(deck.slides).toHaveLength(2);
    deck = deleteSlideFromDeck(deck, deck.slides[0].id);
    expect(deck.slides).toHaveLength(1);
    const lastReset = deleteSlideFromDeck(deck, deck.slides[0].id, 'Чистый слайд');
    expect(lastReset.slides).toHaveLength(1);
    expect(lastReset.slides[0].title).toBe('Чистый слайд');
    expect(lastReset.slides[0].elements).toHaveLength(0);
  });

  it('falls back cleanly on corrupted storage payloads', () => {
    localStorage.setItem(WHITEBOARD_STORAGE_KEY, '{not-valid-json');
    const deck = loadWhiteboardDeck('Slide');
    expect(deck.slides).toHaveLength(1);
    expect(deck.slides[0].title).toBe('Slide 1');
  });
});

describe('whiteboard palette & theme independence', () => {
  it('follows app theme on auto and overrides cleanly on light/dark', () => {
    expect(resolveWhiteboardPalette('auto', true).mode).toBe('dark');
    expect(resolveWhiteboardPalette('auto', false).mode).toBe('light');
    expect(resolveWhiteboardPalette('light', true).mode).toBe('light');
    expect(resolveWhiteboardPalette('light', true).bgCanvas).toBe('#ffffff');
    expect(resolveWhiteboardPalette('dark', false).mode).toBe('dark');
    expect(resolveWhiteboardPalette('dark', false).inks[0]).toBe('#f8fafc');
  });
});

describe('whiteboard expanded primitives, hit testing, and translation', () => {
  it('computes diamond & right triangle vertices', () => {
    const diamond = computeDiamondVertices({ x: 100, y: 100 }, { x: 220, y: 180 }, false);
    expect(diamond).toEqual([
      { x: 160, y: 100 },
      { x: 220, y: 140 },
      { x: 160, y: 180 },
      { x: 100, y: 140 },
    ]);

    const constrainedRight = computeRightTriangleVertices({ x: 50, y: 50 }, { x: 120, y: 80 }, true);
    expect(constrainedRight).toEqual([
      { x: 50, y: 50 },
      { x: 50, y: 120 },
      { x: 120, y: 120 },
    ]);
  });

  it('hits, formats telemetry, and clamps translated shapes to canvas bounds', () => {
    const shape: WhiteboardShapeElement = {
      kind: 'wb-shape',
      id: 's1',
      shape: 'diamond',
      colorIndex: 0,
      width: 2.5,
      start: { x: 0.2, y: 0.2 },
      end: { x: 0.4, y: 0.5 },
    };
    expect(hitTestWhiteboardShape([shape], { x: 0.3, y: 0.35 }, 1000, 1000)).toBe(0);
    expect(hitTestWhiteboardShape([shape], { x: 0.9, y: 0.9 }, 1000, 1000)).toBe(-1);

    const moved = translateWhiteboardShape(shape, 0.9, 0.9);
    expect(moved.start.x).toBeCloseTo(0.8);
    expect(moved.end.x).toBeCloseTo(1.0);
    expect(moved.start.y).toBeCloseTo(0.7);
    expect(moved.end.y).toBeCloseTo(1.0);

    const dblArrow: WhiteboardShapeElement = {
      kind: 'wb-shape',
      id: 'a1',
      shape: 'doubleArrow',
      colorIndex: 1,
      width: 2,
      start: { x: 0.1, y: 0.5 },
      end: { x: 0.3, y: 0.5 },
    };
    expect(formatWhiteboardTelemetry(dblArrow, 1000, 1000)).toBe('200 px · 0°');
  });
});

describe('freehand primitive alignment recognition', () => {
  const W = 1000;
  const H = 800;

  it('recognizes a hand-drawn straight horizontal line and snaps axis when near 0°', () => {
    const pts = Array.from({ length: 18 }, (_, i) => ({
      x: (100 + i * 20) / W,
      y: (300 + Math.sin(i) * 2) / H,
    }));
    const res = recognizeFreehandPrimitive(pts, W, H, 0, 2.5);
    expect(res?.recognizedKind).toBe('line');
    expect(res?.shape.constrain).toBe(true);
  });

  it('recognizes a hand-drawn circle vs wide ellipse', () => {
    const circlePts = Array.from({ length: 48 }, (_, i) => {
      const a = (i / 47) * Math.PI * 2;
      return {
        x: (500 + Math.cos(a) * 90) / W,
        y: (400 + Math.sin(a) * 90) / H,
      };
    });
    const circleRes = recognizeFreehandPrimitive(circlePts, W, H, 1, 2.5);
    expect(circleRes?.recognizedKind).toBe('ellipse');
    expect(circleRes?.shape.constrain).toBe(true);

    const ellipsePts = Array.from({ length: 48 }, (_, i) => {
      const a = (i / 47) * Math.PI * 2;
      return {
        x: (500 + Math.cos(a) * 160) / W,
        y: (400 + Math.sin(a) * 70) / H,
      };
    });
    const ellipseRes = recognizeFreehandPrimitive(ellipsePts, W, H, 1, 2.5);
    expect(ellipseRes?.recognizedKind).toBe('ellipse');
    expect(ellipseRes?.shape.constrain).toBe(false);
  });

  it('recognizes a hand-drawn rectangle', () => {
    const rectPts: { x: number; y: number }[] = [];
    for (let i = 0; i <= 10; i++) rectPts.push({ x: (200 + i * 20) / W, y: 200 / H });
    for (let i = 1; i <= 10; i++) rectPts.push({ x: 400 / W, y: (200 + i * 12) / H });
    for (let i = 1; i <= 10; i++) rectPts.push({ x: (400 - i * 20) / W, y: 320 / H });
    for (let i = 1; i <= 10; i++) rectPts.push({ x: 200 / W, y: (320 - i * 12) / H });

    const res = recognizeFreehandPrimitive(rectPts, W, H, 2, 2.5);
    expect(res?.recognizedKind).toBe('rect');
  });

  it('recognizes a hand-drawn diamond', () => {
    const verts = [
      { x: 500, y: 200 },
      { x: 640, y: 320 },
      { x: 500, y: 440 },
      { x: 360, y: 320 },
      { x: 500, y: 200 },
    ];
    const pts: { x: number; y: number }[] = [];
    for (let seg = 0; seg < 4; seg++) {
      for (let i = 0; i < 8; i++) {
        const t = i / 8;
        pts.push({
          x: (verts[seg].x + (verts[seg + 1].x - verts[seg].x) * t) / W,
          y: (verts[seg].y + (verts[seg + 1].y - verts[seg].y) * t) / H,
        });
      }
    }
    pts.push({ x: 500 / W, y: 200 / H });
    const res = recognizeFreehandPrimitive(pts, W, H, 3, 2.5);
    expect(res?.recognizedKind).toBe('diamond');
  });

  it('recognizes a hand-drawn triangle', () => {
    const verts = [
      { x: 500, y: 180 },
      { x: 640, y: 380 },
      { x: 360, y: 380 },
      { x: 500, y: 180 },
    ];
    const pts: { x: number; y: number }[] = [];
    for (let seg = 0; seg < 3; seg++) {
      for (let i = 0; i < 10; i++) {
        const t = i / 10;
        pts.push({
          x: (verts[seg].x + (verts[seg + 1].x - verts[seg].x) * t) / W,
          y: (verts[seg].y + (verts[seg + 1].y - verts[seg].y) * t) / H,
        });
      }
    }
    pts.push({ x: 500 / W, y: 180 / H });
    const res = recognizeFreehandPrimitive(pts, W, H, 4, 2.5);
    expect(res?.recognizedKind).toBe('triangle');
  });

  it('leaves complex freehand writing untouched (returns null)', () => {
    const wavePts = Array.from({ length: 40 }, (_, i) => ({
      x: (100 + i * 8) / W,
      y: (300 + Math.sin(i * 0.9) * 45) / H,
    }));
    expect(recognizeFreehandPrimitive(wavePts, W, H, 0, 2.5)).toBeNull();
  });
});

describe('whiteboard export helpers', () => {
  it('formats LaTeX expressions into readable Unicode text and sanitizes filenames', () => {
    expect(formatLatexForExport('\\int_0^1 x^2\\,dx = \\frac{1}{3}')).toBe('∫_0^1 x^2 dx = (1)/(3)');
    expect(formatLatexForExport('\\forall x \\in \\mathbb{R}')).toBe('∀ x ∈ ℝ');
    expect(sanitizeSlideFilename('  Теорема 1.2 / ч.1  ')).toBe('Теорема_1.2_-_ч.1.png');
    expect(sanitizeSlideFilename('   ')).toBe('whiteboard-slide.png');
    expect(createDefaultDeck('Slide').slides[0].title).toBe('Slide 1');
  });
});
