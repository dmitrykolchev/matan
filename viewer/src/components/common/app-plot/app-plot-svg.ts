import {
  formatPlotNumber,
  marchingSquaresSegments,
  niceGridStep,
  type MathEnv,
  type ParsedPlotSpec,
} from '../../../domain/plot-math';

export interface PlotViewport {
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
}

export interface PlotSvgTheme {
  bg: string;
  borderSubtle: string;
  textPrimary: string;
  textMuted: string;
  accent: string;
}

export interface BuildPlotSvgOptions {
  spec: ParsedPlotSpec;
  view: PlotViewport;
  width: number;
  height: number;
  showGrid: boolean;
  hiddenIds: string[];
  params: MathEnv;
  theme: PlotSvgTheme;
  colorFor: (idx: number, custom?: string) => string;
}

function escXml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function dashAttr(style: 'solid' | 'dashed' | 'dotted'): string {
  if (style === 'dashed') return ' stroke-dasharray="7 5"';
  if (style === 'dotted') return ' stroke-dasharray="2.5 4"';
  return '';
}

function fmt(n: number): string {
  return Number.isFinite(n) ? n.toFixed(2) : '0';
}

export function buildPlotSvg(opts: BuildPlotSvgOptions): string {
  const { spec, view, showGrid, hiddenIds, params, theme, colorFor } = opts;
  const width = Math.max(280, Math.round(opts.width));
  const height = Math.max(200, Math.round(opts.height));
  const pad = { top: 18, right: 18, bottom: 28, left: 46 };
  const plotW = Math.max(40, width - pad.left - pad.right);
  const plotH = Math.max(40, height - pad.top - pad.bottom);

  let bounds = view;
  if (spec.equal && plotW > 0 && plotH > 0) {
    const scale = Math.max((view.xMax - view.xMin) / plotW, (view.yMax - view.yMin) / plotH);
    const xc = (view.xMin + view.xMax) / 2;
    const yc = (view.yMin + view.yMax) / 2;
    bounds = {
      xMin: xc - (scale * plotW) / 2,
      xMax: xc + (scale * plotW) / 2,
      yMin: yc - (scale * plotH) / 2,
      yMax: yc + (scale * plotH) / 2,
    };
  }

  const xSpan = bounds.xMax - bounds.xMin;
  const ySpan = bounds.yMax - bounds.yMin;
  const toPx = (x: number) => pad.left + ((x - bounds.xMin) / xSpan) * plotW;
  const toPy = (y: number) => pad.top + ((bounds.yMax - y) / ySpan) * plotH;

  const xStep = niceGridStep(xSpan, Math.max(4, Math.floor(plotW / 76)));
  const yStep = niceGridStep(ySpan, Math.max(4, Math.floor(plotH / 54)));

  const out: string[] = [];
  out.push(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">`,
    `<defs><clipPath id="plot-clip"><rect x="${pad.left}" y="${pad.top}" width="${plotW}" height="${plotH}"/></clipPath></defs>`,
    `<rect width="${width}" height="${height}" fill="${escXml(theme.bg)}"/>`,
    `<g clip-path="url(#plot-clip)">`
  );

  // Grid
  if (showGrid) {
    const xStart = Math.ceil(bounds.xMin / xStep) * xStep;
    for (let x = xStart; x <= bounds.xMax + xStep * 0.01; x += xStep) {
      const px = toPx(x);
      out.push(
        `<line x1="${fmt(px)}" y1="${pad.top}" x2="${fmt(px)}" y2="${pad.top + plotH}" stroke="${escXml(theme.borderSubtle)}" stroke-opacity="0.45" stroke-width="1"/>`
      );
    }
    const yStart = Math.ceil(bounds.yMin / yStep) * yStep;
    for (let y = yStart; y <= bounds.yMax + yStep * 0.01; y += yStep) {
      const py = toPy(y);
      out.push(
        `<line x1="${pad.left}" y1="${fmt(py)}" x2="${pad.left + plotW}" y2="${fmt(py)}" stroke="${escXml(theme.borderSubtle)}" stroke-opacity="0.45" stroke-width="1"/>`
      );
    }
  }

  // Axes
  if (bounds.yMin <= 0 && bounds.yMax >= 0) {
    const y0 = toPy(0);
    out.push(
      `<line x1="${pad.left}" y1="${fmt(y0)}" x2="${pad.left + plotW}" y2="${fmt(y0)}" stroke="${escXml(theme.textMuted)}" stroke-opacity="0.85" stroke-width="1.25"/>`
    );
  }
  if (bounds.xMin <= 0 && bounds.xMax >= 0) {
    const x0 = toPx(0);
    out.push(
      `<line x1="${fmt(x0)}" y1="${pad.top}" x2="${fmt(x0)}" y2="${pad.top + plotH}" stroke="${escXml(theme.textMuted)}" stroke-opacity="0.85" stroke-width="1.25"/>`
    );
  }

  // Shaded areas
  spec.areas.forEach((area, aIdx) => {
    if (hiddenIds.includes(area.id)) return;
    const lo = Math.max(bounds.xMin, Math.min(area.from, area.to));
    const hi = Math.min(bounds.xMax, Math.max(area.from, area.to));
    if (hi <= lo) return;
    const color = colorFor(aIdx, area.color);
    const samples = Math.max(40, Math.round(((hi - lo) / xSpan) * plotW));
    const pts: string[] = [];
    for (let i = 0; i <= samples; i++) {
      const x = lo + (i / samples) * (hi - lo);
      const y = area.fnTop(x);
      const cy = Number.isFinite(y) ? Math.max(bounds.yMin - ySpan, Math.min(bounds.yMax + ySpan, y)) : 0;
      pts.push(`${fmt(toPx(x))},${fmt(toPy(cy))}`);
    }
    for (let i = samples; i >= 0; i--) {
      const x = lo + (i / samples) * (hi - lo);
      const y = area.fnBottom(x);
      const cy = Number.isFinite(y) ? Math.max(bounds.yMin - ySpan, Math.min(bounds.yMax + ySpan, y)) : 0;
      pts.push(`${fmt(toPx(x))},${fmt(toPy(cy))}`);
    }
    out.push(
      `<polygon points="${pts.join(' ')}" fill="${escXml(color)}" fill-opacity="0.22" stroke="${escXml(color)}" stroke-opacity="0.7" stroke-width="1"/>`
    );
  });

  // Vector fields
  spec.vectorFields.forEach((vf, vIdx) => {
    if (hiddenIds.includes(vf.id)) return;
    const color = colorFor(
      spec.series.length + spec.parametric.length + spec.polar.length + spec.implicit.length + vIdx,
      vf.color
    );
    const n = vf.density;
    const cellW = plotW / n;
    const cellH = plotH / n;
    const maxLen = Math.min(cellW, cellH) * 0.72;
    const mags: number[] = [];
    const samples: Array<{ px: number; py: number; vx: number; vy: number; mag: number }> = [];
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) {
        const x = bounds.xMin + ((i + 0.5) / n) * xSpan;
        const y = bounds.yMin + ((j + 0.5) / n) * ySpan;
        const vx = vf.evalP(x, y, params);
        const vy = vf.evalQ(x, y, params);
        if (!Number.isFinite(vx) || !Number.isFinite(vy)) continue;
        const mag = Math.hypot(vx, vy);
        if (mag < 1e-9) continue;
        samples.push({ px: toPx(x), py: toPy(y), vx, vy, mag });
        mags.push(mag);
      }
    }
    const maxMag = Math.max(...mags, 1e-9);
    const d: string[] = [];
    for (const s of samples) {
      const len = vf.normalize ? maxLen * 0.8 : Math.max(4, (s.mag / maxMag) * maxLen);
      const sx = s.vx / s.mag;
      const sy = -s.vy / s.mag;
      const x1 = s.px - sx * len * 0.45;
      const y1 = s.py - sy * len * 0.45;
      const x2 = s.px + sx * len * 0.55;
      const y2 = s.py + sy * len * 0.55;
      const head = Math.min(5, Math.max(2.5, len * 0.28));
      const ang = Math.atan2(y2 - y1, x2 - x1);
      d.push(
        `M${fmt(x1)},${fmt(y1)}L${fmt(x2)},${fmt(y2)}` +
          `M${fmt(x2)},${fmt(y2)}L${fmt(x2 - head * Math.cos(ang - 0.5))},${fmt(y2 - head * Math.sin(ang - 0.5))}` +
          `M${fmt(x2)},${fmt(y2)}L${fmt(x2 - head * Math.cos(ang + 0.5))},${fmt(y2 - head * Math.sin(ang + 0.5))}`
      );
    }
    if (d.length > 0) {
      out.push(
        `<path d="${d.join('')}" fill="none" stroke="${escXml(color)}" stroke-opacity="0.82" stroke-width="1.3" stroke-linecap="round"/>`
      );
    }
  });

  // Implicit curves F(x, y) = 0
  spec.implicit.forEach((im, iIdx) => {
    if (hiddenIds.includes(im.id)) return;
    const color = colorFor(
      spec.series.length + spec.parametric.length + spec.polar.length + iIdx,
      im.color
    );
    const segs = marchingSquaresSegments(
      (x, y) => im.evalF(x, y, params),
      bounds.xMin,
      bounds.xMax,
      bounds.yMin,
      bounds.yMax,
      68
    );
    if (segs.length > 0) {
      const d = segs
        .map((s) => `M${fmt(toPx(s.x1))},${fmt(toPy(s.y1))}L${fmt(toPx(s.x2))},${fmt(toPy(s.y2))}`)
        .join('');
      out.push(
        `<path d="${d}" fill="none" stroke="${escXml(color)}" stroke-width="2" stroke-linecap="round"/>`
      );
    }
  });

  // Function series y = f(x)
  const sampleCount = Math.max(240, Math.round(plotW * 1.4));
  const maxJumpPx = plotH * 0.72;
  spec.series.forEach((series, idx) => {
    if (hiddenIds.includes(series.id)) return;
    const color = colorFor(idx, series.color);
    let d = '';
    let penDown = false;
    let prevPy = 0;
    for (let i = 0; i <= sampleCount; i++) {
      const x = bounds.xMin + (i / sampleCount) * xSpan;
      const y = series.evalFn ? series.evalFn(x, params) : series.fn(x);
      if (!Number.isFinite(y)) {
        penDown = false;
        continue;
      }
      const px = toPx(x);
      const py = toPy(y);
      if (py < pad.top - plotH * 2 || py > pad.top + plotH * 3) {
        penDown = false;
        continue;
      }
      if (penDown && Math.abs(py - prevPy) > maxJumpPx) penDown = false;
      d += penDown ? `L${fmt(px)},${fmt(py)}` : `M${fmt(px)},${fmt(py)}`;
      penDown = true;
      prevPy = py;
    }
    if (d) {
      out.push(
        `<path d="${d}" fill="none" stroke="${escXml(color)}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"${dashAttr(series.style)}/>`
      );
    }
  });

  // Parametric curves
  spec.parametric.forEach((pm, pIdx) => {
    if (hiddenIds.includes(pm.id)) return;
    const color = colorFor(spec.series.length + pIdx, pm.color);
    const steps = 320;
    let d = '';
    let penDown = false;
    for (let i = 0; i <= steps; i++) {
      const t = pm.tMin + (i / steps) * (pm.tMax - pm.tMin);
      const x = pm.evalX(t, params);
      const y = pm.evalY(t, params);
      if (!Number.isFinite(x) || !Number.isFinite(y)) {
        penDown = false;
        continue;
      }
      const px = toPx(x);
      const py = toPy(y);
      if (Math.abs(px) > width * 5 || Math.abs(py) > height * 5) {
        penDown = false;
        continue;
      }
      d += penDown ? `L${fmt(px)},${fmt(py)}` : `M${fmt(px)},${fmt(py)}`;
      penDown = true;
    }
    if (d) {
      out.push(
        `<path d="${d}" fill="none" stroke="${escXml(color)}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"${dashAttr(pm.style)}/>`
      );
    }
  });

  // Polar curves
  spec.polar.forEach((pl, pIdx) => {
    if (hiddenIds.includes(pl.id)) return;
    const color = colorFor(spec.series.length + spec.parametric.length + pIdx, pl.color);
    const steps = 360;
    let d = '';
    let penDown = false;
    for (let i = 0; i <= steps; i++) {
      const th = pl.tMin + (i / steps) * (pl.tMax - pl.tMin);
      const r = pl.evalR(th, params);
      if (!Number.isFinite(r) || Math.abs(r) > 1e5) {
        penDown = false;
        continue;
      }
      const x = r * Math.cos(th);
      const y = r * Math.sin(th);
      const px = toPx(x);
      const py = toPy(y);
      if (Math.abs(px) > width * 5 || Math.abs(py) > height * 5) {
        penDown = false;
        continue;
      }
      d += penDown ? `L${fmt(px)},${fmt(py)}` : `M${fmt(px)},${fmt(py)}`;
      penDown = true;
    }
    if (d) {
      out.push(
        `<path d="${d}" fill="none" stroke="${escXml(color)}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"${dashAttr(pl.style)}/>`
      );
    }
  });

  // Tangents
  spec.tangents.forEach((tan, tIdx) => {
    if (hiddenIds.includes(tan.id)) return;
    const color = colorFor(spec.series.length + tIdx, tan.color);
    out.push(
      `<line x1="${fmt(toPx(bounds.xMin))}" y1="${fmt(toPy(tan.fn(bounds.xMin)))}" x2="${fmt(toPx(bounds.xMax))}" y2="${fmt(toPy(tan.fn(bounds.xMax)))}" stroke="${escXml(color)}" stroke-width="1.75" stroke-dasharray="6 4"/>`,
      `<circle cx="${fmt(toPx(tan.at))}" cy="${fmt(toPy(tan.y0))}" r="4.5" fill="${escXml(theme.bg)}" stroke="${escXml(color)}" stroke-width="2"/>`
    );
  });

  // Notable points
  spec.points.forEach((pt, pIdx) => {
    if (hiddenIds.includes(pt.id)) return;
    const color = colorFor(spec.series.length + spec.tangents.length + pIdx, pt.color);
    const px = toPx(pt.x);
    const py = toPy(pt.y);
    out.push(
      `<circle cx="${fmt(px)}" cy="${fmt(py)}" r="4" fill="${escXml(color)}" stroke="${escXml(theme.bg)}" stroke-width="1.5"/>`
    );
    if (pt.label) {
      out.push(
        `<text x="${fmt(px + 7)}" y="${fmt(py - 7)}" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11" font-weight="600" fill="${escXml(theme.textPrimary)}">${escXml(pt.label)}</text>`
      );
    }
  });

  out.push(
    `</g>`,
    `<rect x="${pad.left}" y="${pad.top}" width="${plotW}" height="${plotH}" fill="none" stroke="${escXml(theme.borderSubtle)}" stroke-width="1"/>`
  );

  // Tick labels
  const xStart = Math.ceil(bounds.xMin / xStep) * xStep;
  for (let x = xStart; x <= bounds.xMax + xStep * 0.01; x += xStep) {
    const px = toPx(x);
    if (px < pad.left + 12 || px > pad.left + plotW - 12) continue;
    out.push(
      `<text x="${fmt(px)}" y="${pad.top + plotH + 16}" text-anchor="middle" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11" fill="${escXml(theme.textMuted)}">${escXml(formatPlotNumber(x))}</text>`
    );
  }
  const yStart = Math.ceil(bounds.yMin / yStep) * yStep;
  for (let y = yStart; y <= bounds.yMax + yStep * 0.01; y += yStep) {
    const py = toPy(y);
    if (py < pad.top + 8 || py > pad.top + plotH - 8) continue;
    out.push(
      `<text x="${pad.left - 6}" y="${fmt(py + 4)}" text-anchor="end" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="11" fill="${escXml(theme.textMuted)}">${escXml(formatPlotNumber(y))}</text>`
    );
  }

  if (spec.xlabel) {
    out.push(
      `<text x="${pad.left + plotW - 4}" y="${pad.top + plotH - 6}" text-anchor="end" font-family="system-ui, sans-serif" font-size="11" font-weight="600" fill="${escXml(theme.textPrimary)}">${escXml(spec.xlabel)}</text>`
    );
  }
  if (spec.ylabel) {
    out.push(
      `<text x="${pad.left + 6}" y="${pad.top + 14}" text-anchor="start" font-family="system-ui, sans-serif" font-size="11" font-weight="600" fill="${escXml(theme.textPrimary)}">${escXml(spec.ylabel)}</text>`
    );
  }

  out.push(`</svg>`);
  return out.join('\n');
}
