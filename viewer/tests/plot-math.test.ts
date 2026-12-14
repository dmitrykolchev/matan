import { describe, expect, it } from 'vitest';
import {
  compileMathExpression,
  evaluateConstantExpression,
  formatPlotNumber,
  niceGridStep,
  numericalDerivative,
  numericalIntegral,
  parsePlotSpec,
} from '../src/domain/plot-math';

describe('compileMathExpression', () => {
  it('respects operator precedence and right-associative powers', () => {
    const negSquare = compileMathExpression('-x^2');
    expect(negSquare.ok).toBe(true);
    if (negSquare.ok) {
      expect(negSquare.fn(3)).toBe(-9);
      expect(negSquare.fn(-3)).toBe(-9);
    }

    const tower = compileMathExpression('2^3^2');
    expect(tower.ok).toBe(true);
    if (tower.ok) {
      expect(tower.fn(0)).toBe(512);
    }

    const negExp = compileMathExpression('x^-2');
    expect(negExp.ok).toBe(true);
    if (negExp.ok) {
      expect(negExp.fn(2)).toBeCloseTo(0.25, 10);
    }
  });

  it('handles implicit multiplication and parentheses', () => {
    const poly = compileMathExpression('2x^2 + 3x - 1');
    expect(poly.ok).toBe(true);
    if (poly.ok) {
      expect(poly.fn(2)).toBe(13);
    }

    const factored = compileMathExpression('(x + 1)(x - 1)');
    expect(factored.ok).toBe(true);
    if (factored.ok) {
      expect(factored.fn(5)).toBe(24);
    }

    const trig = compileMathExpression('3sin(x)cos(x)');
    expect(trig.ok).toBe(true);
    if (trig.ok) {
      expect(trig.fn(Math.PI / 4)).toBeCloseTo(1.5, 10);
    }
  });

  it('supports constants, y= / f(x)= prefixes, and mathematical functions', () => {
    const prefixed = compileMathExpression('f(x) = ln(x) + sqrt(x)');
    expect(prefixed.ok).toBe(true);
    if (prefixed.ok) {
      expect(prefixed.fn(1)).toBeCloseTo(1, 10);
      expect(prefixed.fn(Math.E)).toBeCloseTo(1 + Math.sqrt(Math.E), 10);
    }

    expect(evaluateConstantExpression('pi/2')).toBeCloseTo(Math.PI / 2, 10);
    expect(evaluateConstantExpression('2*e')).toBeCloseTo(2 * Math.E, 10);
  });

  it('rejects empty, malformed, or unsafe expressions without executing code', () => {
    expect(compileMathExpression('').ok).toBe(false);
    expect(compileMathExpression('window.alert(1)').ok).toBe(false);
    expect(compileMathExpression('sin').ok).toBe(false);
    expect(compileMathExpression('(x + 1').ok).toBe(false);
    expect(compileMathExpression('unknownVar + 1').ok).toBe(false);
  });
});

describe('numerical calculus & ticks', () => {
  it('computes accurate derivatives and integrals', () => {
    const f = (x: number) => x * x * x;
    expect(numericalDerivative(f, 2)).toBeCloseTo(12, 6);
    expect(numericalIntegral(f, 0, 2)).toBeCloseTo(4, 6);
    expect(numericalIntegral((x) => Math.sin(x), 0, Math.PI)).toBeCloseTo(2, 6);
  });

  it('chooses clean grid steps and formats numbers concisely', () => {
    expect(niceGridStep(10, 5)).toBe(2);
    expect(niceGridStep(1, 10)).toBe(0.1);
    expect(formatPlotNumber(0)).toBe('0');
    expect(formatPlotNumber(1e-12)).toBe('0');
    expect(formatPlotNumber(Math.PI)).toBe('3.142');
  });
});

describe('parsePlotSpec', () => {
  it('parses DSL functions, tangents, areas, and labeled points', () => {
    const spec = parsePlotSpec(`
      title: Parabola and tangent
      x: [-2, 4]
      y: [-1, 8]
      f: x^2 / 2 | label=f(x) | style=solid
      tangent: x^2 / 2 at x0 = 2
      area: x^2 / 2 from 0 to 2
      point: (2, 2, "P(2, 2)")
    `);
    expect(spec.errors).toEqual([]);
    expect(spec.title).toBe('Parabola and tangent');
    expect(spec.domain).toEqual([-2, 4]);
    expect(spec.range).toEqual([-1, 8]);
    expect(spec.series).toHaveLength(1);
    expect(spec.tangents).toHaveLength(1);
    expect(spec.tangents[0].at).toBe(2);
    expect(spec.tangents[0].y0).toBeCloseTo(2, 6);
    expect(spec.tangents[0].slope).toBeCloseTo(2, 6);
    expect(spec.areas).toHaveLength(1);
    expect(spec.areas[0].integralValue).toBeCloseTo(4 / 3, 5);
    expect(spec.points).toHaveLength(1);
    expect(spec.points[0].x).toBe(2);
    expect(spec.points[0].y).toBe(2);
    expect(spec.points[0].label).toBe('P(2, 2)');
  });

  it('parses JSON plot definitions equivalently', () => {
    const spec = parsePlotSpec(
      JSON.stringify({
        title: 'Sine wave',
        domain: ['-pi', 'pi'],
        functions: [{ fn: 'sin(x)', label: 'sin x' }],
        areas: [{ fn: 'sin(x)', from: 0, to: 'pi' }],
        points: [{ x: 'pi/2', y: 1, label: 'Max' }],
      })
    );
    expect(spec.errors).toEqual([]);
    expect(spec.title).toBe('Sine wave');
    expect(spec.domain[0]).toBeCloseTo(-Math.PI, 8);
    expect(spec.domain[1]).toBeCloseTo(Math.PI, 8);
    expect(spec.series).toHaveLength(1);
    expect(spec.areas[0].integralValue).toBeCloseTo(2, 5);
    expect(spec.points[0].label).toBe('Max');
  });

  it('keeps inline labels out of the tangent point, even with spaces', () => {
    // the JSON bridge emits `tangent: at=0 label="..."` with the label last;
    // the greedy `at` split must not swallow the attribute into the point
    const spec = parsePlotSpec(
      JSON.stringify({
        title: 'Sine and integral',
        domain: ['-pi', 'pi'],
        equal: true,
        functions: [{ fn: 'sin(x)', label: 'sin x' }],
        tangents: [{ at: 0, label: 'Tangent at 0' }],
        areas: [{ fn: 'sin(x)', from: 0, to: 'pi', label: '∫ sin x dx' }],
        points: [{ x: 'pi/2', y: 1, label: 'Max' }],
      })
    );
    expect(spec.errors).toEqual([]);
    expect(spec.equal).toBe(true);
    expect(spec.tangents).toHaveLength(1);
    expect(spec.tangents[0].at).toBe(0);
    expect(spec.tangents[0].label).toBe('Tangent at 0');
    expect(spec.areas[0].label).toBe('∫ sin x dx');

    const dsl = parsePlotSpec('f: x^2 / 2\ntangent: at=1 label="Касательная"');
    expect(dsl.errors).toEqual([]);
    expect(dsl.tangents[0].at).toBe(1);
    expect(dsl.tangents[0].label).toBe('Касательная');
  });
});
