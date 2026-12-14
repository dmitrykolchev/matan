import { describe, expect, it } from 'vitest';
import {
  GRID_STEP,
  computeAxesGeometry,
  computeEllipseGeometry,
  computeRectGeometry,
  computeTriangleVertices,
  formatShapeTelemetry,
  hasDrawableContent,
  isShapeTool,
  snapAngleEndpoint,
  snapPointToGrid,
  translateShapeElement,
} from '../src/domain/scratchpad-draw';

describe('scratchpad-draw geometry helpers', () => {
  it('translates shapes without altering their dimensions or triangle skew', () => {
    const moved = translateShapeElement(
      {
        kind: 'shape',
        shape: 'triangle',
        colorIndex: 0,
        width: 2.5,
        start: { x: 0.2, y: 0.3 },
        end: { x: 0.5, y: 0.6 },
        baseOffset: -0.1,
      },
      0.15,
      -0.1
    );
    expect(moved.start.x).toBeCloseTo(0.35, 6);
    expect(moved.start.y).toBeCloseTo(0.2, 6);
    expect(moved.end.x).toBeCloseTo(0.65, 6);
    expect(moved.end.y).toBeCloseTo(0.5, 6);
    expect(moved.end.x - moved.start.x).toBeCloseTo(0.3, 6);
    expect(moved.end.y - moved.start.y).toBeCloseTo(0.3, 6);
    expect(moved.baseOffset).toBeCloseTo(-0.1, 6);

    // Pushing past canvas boundary clamps delta uniformly so shape does not squash
    const edgeClamped = translateShapeElement(moved, 0.8, -0.5);
    expect(edgeClamped.end.x).toBeCloseTo(1, 6);
    expect(edgeClamped.start.x).toBeCloseTo(0.7, 6);
    expect(edgeClamped.start.y).toBeCloseTo(0, 6);
    expect(edgeClamped.end.y).toBeCloseTo(0.3, 6);
  });
  it('distinguishes shape tools from pen/eraser', () => {
    expect(isShapeTool('pen')).toBe(false);
    expect(isShapeTool('eraser')).toBe(false);
    expect(isShapeTool('line')).toBe(true);
    expect(isShapeTool('arrow')).toBe(true);
    expect(isShapeTool('rect')).toBe(true);
    expect(isShapeTool('ellipse')).toBe(true);
    expect(isShapeTool('triangle')).toBe(true);
    expect(isShapeTool('axes')).toBe(true);
  });

  it('snaps normalized coordinates to the grid step', () => {
    const snapped = snapPointToGrid({ x: 46 / 440, y: 63 / 220 }, 440, 220, GRID_STEP);
    expect(Math.round(snapped.x * 440)).toBe(44);
    expect(Math.round(snapped.y * 220)).toBe(66);

    const clamped = snapPointToGrid({ x: -0.2, y: 1.5 }, 440, 220, GRID_STEP);
    expect(clamped.x).toBe(0);
    expect(clamped.y).toBe(1);
  });

  it('snaps line/vector angle to 45 degree increments preserving length', () => {
    const p1 = { x: 100, y: 100 };
    const p2 = { x: 196, y: 112 }; // ~7 degrees from 0
    const snapped = snapAngleEndpoint(p1, p2);
    const origLen = Math.hypot(p2.x - p1.x, p2.y - p1.y);
    const newLen = Math.hypot(snapped.x - p1.x, snapped.y - p1.y);
    expect(newLen).toBeCloseTo(origLen, 5);
    expect(snapped.y).toBeCloseTo(100, 5);

    const diag = snapAngleEndpoint(p1, { x: 165, y: 45 }); // ~ -40 degrees -> -45 degrees
    expect(diag.x - p1.x).toBeCloseTo(-(diag.y - p1.y), 5);
  });

  it('computes free rectangles and Shift-constrained squares', () => {
    const rect = computeRectGeometry({ x: 50, y: 80 }, { x: 20, y: 20 }, false);
    expect(rect).toEqual({ x: 20, y: 20, w: 30, h: 60 });

    const square = computeRectGeometry({ x: 50, y: 80 }, { x: 20, y: 20 }, true);
    expect(square).toEqual({ x: -10, y: 20, w: 60, h: 60 });
  });

  it('computes free ellipses and Shift-constrained circles', () => {
    const ell = computeEllipseGeometry({ x: 20, y: 40 }, { x: 140, y: 100 }, false);
    expect(ell).toEqual({ cx: 80, cy: 70, rx: 60, ry: 30 });

    const circle = computeEllipseGeometry({ x: 20, y: 40 }, { x: 140, y: 100 }, true);
    expect(circle).toEqual({ cx: 80, cy: 100, rx: 60, ry: 60 });
  });

  it('computes triangles pointing up or base-up when dragged upward, plus equilateral & base shift', () => {
    // Dragging down: apex at top (y=20), base at bottom (y=100)
    const [aDown, blDown, brDown] = computeTriangleVertices({ x: 10, y: 20 }, { x: 110, y: 100 }, false);
    expect(aDown).toEqual({ x: 60, y: 20 });
    expect(blDown).toEqual({ x: 10, y: 100 });
    expect(brDown).toEqual({ x: 110, y: 100 });

    // Dragging up: base at top (y=20), apex pointing down at bottom (y=100)
    const [aUp, blUp, brUp] = computeTriangleVertices({ x: 10, y: 100 }, { x: 110, y: 20 }, false);
    expect(aUp).toEqual({ x: 60, y: 100 });
    expect(blUp).toEqual({ x: 10, y: 20 });
    expect(brUp).toEqual({ x: 110, y: 20 });

    // Dragging up with Shift: equilateral triangle with base above apex
    const [aEqUp, blEqUp, brEqUp] = computeTriangleVertices({ x: 0, y: 120 }, { x: 100, y: 110 }, true);
    expect(aEqUp.y).toBe(120);
    expect(blEqUp.y).toBeCloseTo(120 - (100 * Math.sqrt(3)) / 2, 5);
    expect(brEqUp.x - blEqUp.x).toBeCloseTo(100, 5);

    // Base shifted horizontally while apex stays stationary
    const [aShift, blShift, brShift] = computeTriangleVertices(
      { x: 10, y: 20 },
      { x: 110, y: 100 },
      false,
      -35
    );
    expect(aShift).toEqual({ x: 60, y: 20 });
    expect(blShift).toEqual({ x: -25, y: 100 });
    expect(brShift).toEqual({ x: 75, y: 100 });
  });

  it('computes click-centered, box-dragged, and Shift-pinned coordinate axes', () => {
    const clicked = computeAxesGeometry({ x: 220, y: 150 }, { x: 222, y: 151 }, 440, 300, false);
    expect(clicked.ox).toBeCloseTo((clicked.left + clicked.right) / 2, 5);
    expect(clicked.oy).toBeCloseTo((clicked.top + clicked.bottom) / 2, 5);
    expect(clicked.right - clicked.left).toBeGreaterThan(100);

    const dragged = computeAxesGeometry({ x: 40, y: 220 }, { x: 240, y: 60 }, 440, 300, false);
    expect(dragged.left).toBe(40);
    expect(dragged.right).toBe(240);
    expect(dragged.top).toBe(60);
    expect(dragged.bottom).toBe(220);
    expect(dragged.ox).toBe(140);
    expect(dragged.oy).toBe(140);

    const firstQuad = computeAxesGeometry({ x: 40, y: 220 }, { x: 240, y: 60 }, 440, 300, true);
    expect(firstQuad.ox).toBe(40);
    expect(firstQuad.oy).toBe(220);
  });

  it('formats live telemetry HUD and detects drawable ink accurately', () => {
    const hudEllipse = formatShapeTelemetry(
      {
        kind: 'shape',
        shape: 'ellipse',
        colorIndex: 0,
        width: 1,
        start: { x: 0.25, y: 0.25 },
        end: { x: 0.75, y: 0.75 },
        constrain: false,
      },
      400,
      200
    );
    expect(hudEllipse).toBe('200 × 100');

    const hudCircle = formatShapeTelemetry(
      {
        kind: 'shape',
        shape: 'ellipse',
        colorIndex: 0,
        width: 1,
        start: { x: 0.25, y: 0.25 },
        end: { x: 0.75, y: 0.75 },
        constrain: true,
      },
      400,
      200
    );
    expect(hudCircle).toBe('r = 100');

    const hudShiftedTriangle = formatShapeTelemetry(
      {
        kind: 'shape',
        shape: 'triangle',
        colorIndex: 0,
        width: 2.5,
        start: { x: 0.25, y: 0.25 },
        end: { x: 0.5, y: 0.75 },
        baseOffset: 0.05,
      },
      400,
      200
    );
    expect(hudShiftedTriangle).toBe('100 × 100 · Δx +20');

    expect(hasDrawableContent([])).toBe(false);
    expect(
      hasDrawableContent([
        { kind: 'stroke', tool: 'eraser', colorIndex: 0, width: 4, points: [{ x: 0.2, y: 0.2 }] },
      ])
    ).toBe(false);
    expect(
      hasDrawableContent([
        {
          kind: 'shape',
          shape: 'axes',
          colorIndex: 1,
          width: 2.5,
          start: { x: 0.5, y: 0.5 },
          end: { x: 0.5, y: 0.5 },
        },
      ])
    ).toBe(true);
  });
});
