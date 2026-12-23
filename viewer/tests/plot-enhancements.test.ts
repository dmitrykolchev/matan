import { describe, expect, it } from 'vitest';
import { marchingSquaresSegments, parsePlotSpec } from '../src/domain/plot-math';
import { buildPlotSvg } from '../src/components/common/app-plot/app-plot-svg';

describe('plot-math enhancements', () => {
  it('parses parameters, parametric, polar, implicit, and vector field specs', () => {
    const spec = parsePlotSpec([
      'title: Demo',
      'a = [0, 5] value=2 step=0.5',
      'y = a * sin(x)',
      'parametric: (cos(t), sin(t)) | t=[0, 6.283]',
      'polar: 1 + cos(theta)',
      'implicit: x^2 + y^2 = 4',
      'vector: (-y, x) | density=8 normalize=true',
    ].join('\n'));

    expect(spec.errors).toEqual([]);
    expect(spec.params).toHaveLength(1);
    expect(spec.params[0].name).toBe('a');
    expect(spec.params[0].value).toBe(2);

    expect(spec.series).toHaveLength(1);
    expect(spec.series[0].evalFn?.(Math.PI / 2, { a: 3 })).toBeCloseTo(3, 5);

    expect(spec.parametric).toHaveLength(1);
    expect(spec.parametric[0].evalX(0, {})).toBeCloseTo(1, 5);

    expect(spec.polar).toHaveLength(1);
    expect(spec.polar[0].evalR(0, {})).toBeCloseTo(2, 5);

    expect(spec.implicit).toHaveLength(1);
    expect(spec.implicit[0].evalF(2, 0, {})).toBeCloseTo(0, 5);

    expect(spec.vectorFields).toHaveLength(1);
    expect(spec.vectorFields[0].evalP(1, 2, {})).toBeCloseTo(-2, 5);
    expect(spec.vectorFields[0].evalQ(1, 2, {})).toBeCloseTo(1, 5);

    const svg = buildPlotSvg({
      spec,
      view: { xMin: -4, xMax: 4, yMin: -4, yMax: 4 },
      width: 640,
      height: 360,
      showGrid: true,
      hiddenIds: [],
      params: { a: 2 },
      theme: {
        bg: '#0b1120',
        borderSubtle: '#334155',
        textPrimary: '#f8fafc',
        textMuted: '#94a3b8',
        accent: '#6366f1',
      },
      colorFor: () => '#6366f1',
    });
    expect(svg).toContain('<svg');
    expect(svg).toContain('</svg>');
    expect(svg).toContain('<path');
  });

  it('extracts contour segments via marching squares for a circle', () => {
    const segs = marchingSquaresSegments((x, y) => x * x + y * y - 1, -2, 2, -2, 2, 32);
    expect(segs.length).toBeGreaterThan(40);
    for (const s of segs.slice(0, 10)) {
      const r1 = Math.hypot(s.x1, s.y1);
      expect(r1).toBeGreaterThan(0.85);
      expect(r1).toBeLessThan(1.15);
    }
  });
});
