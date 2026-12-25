import { LitElement, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { createRef, ref } from 'lit/directives/ref.js';
import { getTranslation } from '../../../i18n';
import { store } from '../../../state/store';
import { SupportedLang } from '../../../types';
import {
  formatPlotNumber,
  marchingSquaresSegments,
  niceGridStep,
  parsePlotSpec,
  type MathEnv,
  type ParsedPlotSpec,
} from '../../../domain/plot-math';
import {
  iconDownload,
  iconGrid,
  iconImage,
  iconLineChart,
  iconPause,
  iconPlay,
  iconRotateCcw,
  iconZoomIn,
  iconZoomOut,
} from '../icons';
import { buildPlotSvg } from './app-plot-svg';
import styles from './app-plot.css';

const DEFAULT_PALETTE = [
  '#6366f1',
  '#10b981',
  '#f59e0b',
  '#ec4899',
  '#06b6d4',
  '#8b5cf6',
];

interface ViewportBounds {
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
}

@customElement('app-plot')
export class AppPlot extends LitElement {
  static styles = styles;

  @property({ type: String }) spec = '';

  @state() private parsed: ParsedPlotSpec | null = null;
  @state() private currentLang: SupportedLang = store.customization.language;
  @state() private view: ViewportBounds = { xMin: -5, xMax: 5, yMin: -4, yMax: 4 };
  @state() private showGrid = true;
  @state() private hiddenIds: string[] = [];
  @state() private hoverPoint: { x: number; y: number; px: number; py: number } | null = null;
  @state() private dragging = false;
  @state() private paramValues: MathEnv = {};
  @state() private animatingParam: string | null = null;

  private canvasRef = createRef<HTMLCanvasElement>();
  private stageRef = createRef<HTMLDivElement>();
  private resizeObserver: ResizeObserver | null = null;
  private themeObserver: MutationObserver | null = null;
  private unsubscribeStore?: () => void;
  private dragState: {
    pointerId: number;
    startClientX: number;
    startClientY: number;
    startView: ViewportBounds;
    rectW: number;
    rectH: number;
  } | null = null;
  private drawRaf: number | null = null;
  private animRaf: number | null = null;
  private animLastTs = 0;
  private animDir: Record<string, 1 | -1> = {};

  connectedCallback() {
    super.connectedCallback();
    this.unsubscribeStore = store.subscribe(() => {
      this.currentLang = store.customization.language;
      this.scheduleDraw();
    });
    this.themeObserver = new MutationObserver(() => this.scheduleDraw());
    this.themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme', 'class', 'style'],
    });
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.unsubscribeStore?.();
    this.themeObserver?.disconnect();
    this.themeObserver = null;
    this.resizeObserver?.disconnect();
    this.resizeObserver = null;
    if (this.drawRaf !== null) {
      cancelAnimationFrame(this.drawRaf);
      this.drawRaf = null;
    }
    this.stopAnimation();
  }

  protected willUpdate(changed: Map<string, unknown>) {
    if (changed.has('spec')) {
      this.stopAnimation();
      const nextParsed = parsePlotSpec(this.spec);
      this.parsed = nextParsed;
      this.showGrid = nextParsed.grid;
      this.hiddenIds = [];
      this.hoverPoint = null;
      const nextParams: MathEnv = {};
      for (const p of nextParsed.params) {
        nextParams[p.name] = p.value;
      }
      this.paramValues = nextParams;
      this.view = this.computeInitialBounds(nextParsed, nextParams);
    }
  }

  protected firstUpdated() {
    const stage = this.stageRef.value;
    if (stage && typeof ResizeObserver !== 'undefined') {
      this.resizeObserver = new ResizeObserver(() => this.scheduleDraw());
      this.resizeObserver.observe(stage);
    }
    this.scheduleDraw();
  }

  protected updated(changed: Map<string, unknown>) {
    if (
      changed.has('spec') ||
      changed.has('view') ||
      changed.has('showGrid') ||
      changed.has('hiddenIds') ||
      changed.has('hoverPoint') ||
      changed.has('paramValues')
    ) {
      this.scheduleDraw();
    }
  }

  private computeInitialBounds(spec: ParsedPlotSpec, params: MathEnv = this.paramValues): ViewportBounds {
    const [xMin, xMax] = spec.domain;
    if (spec.range) {
      return { xMin, xMax, yMin: spec.range[0], yMax: spec.range[1] };
    }

    const samples: number[] = [];
    const xSamples: number[] = [];
    const N = 160;
    const dx = (xMax - xMin) / N;
    for (const s of spec.series) {
      for (let i = 0; i <= N; i++) {
        const x = xMin + i * dx;
        const y = s.evalFn ? s.evalFn(x, params) : s.fn(x);
        if (Number.isFinite(y) && Math.abs(y) < 1e4) samples.push(y);
      }
    }
    for (const pm of spec.parametric) {
      for (let i = 0; i <= N; i++) {
        const t = pm.tMin + (i / N) * (pm.tMax - pm.tMin);
        const x = pm.evalX(t, params);
        const y = pm.evalY(t, params);
        if (Number.isFinite(x) && Math.abs(x) < 1e4) xSamples.push(x);
        if (Number.isFinite(y) && Math.abs(y) < 1e4) samples.push(y);
      }
    }
    for (const pl of spec.polar) {
      for (let i = 0; i <= N; i++) {
        const th = pl.tMin + (i / N) * (pl.tMax - pl.tMin);
        const r = pl.evalR(th, params);
        if (!Number.isFinite(r) || Math.abs(r) > 1e4) continue;
        xSamples.push(r * Math.cos(th));
        samples.push(r * Math.sin(th));
      }
    }
    for (const t of spec.tangents) {
      for (let i = 0; i <= N; i += 8) {
        const y = t.fn(xMin + i * dx);
        if (Number.isFinite(y) && Math.abs(y) < 1e4) samples.push(y);
      }
    }
    for (const p of spec.points) {
      if (Number.isFinite(p.y)) samples.push(p.y);
      if (Number.isFinite(p.x)) xSamples.push(p.x);
    }

    let nextXMin = xMin;
    let nextXMax = xMax;
    if (spec.series.length === 0 && xSamples.length > 0) {
      xSamples.sort((a, b) => a - b);
      nextXMin = xSamples[0];
      nextXMax = xSamples[xSamples.length - 1];
      const xs = nextXMax - nextXMin;
      if (xs < 1e-6) {
        nextXMin -= 2;
        nextXMax += 2;
      } else {
        nextXMin -= xs * 0.15;
        nextXMax += xs * 0.15;
      }
    }

    if (samples.length === 0) {
      return { xMin: nextXMin, xMax: nextXMax, yMin: -4, yMax: 4 };
    }

    // Clip extreme asymptote spikes using sorted percentiles (2%..98%)
    samples.sort((a, b) => a - b);
    const loIdx = Math.floor(samples.length * 0.02);
    const hiIdx = Math.max(loIdx, Math.ceil(samples.length * 0.98) - 1);
    let yMin = samples[loIdx];
    let yMax = samples[hiIdx];
    if (yMin > 0 && yMin < (yMax - yMin) * 0.4) yMin = 0;
    if (yMax < 0 && -yMax < (yMax - yMin) * 0.4) yMax = 0;

    const span = yMax - yMin;
    if (span < 1e-6) {
      return { xMin: nextXMin, xMax: nextXMax, yMin: yMin - 2, yMax: yMax + 2 };
    }
    const pad = span * 0.15;
    return { xMin: nextXMin, xMax: nextXMax, yMin: yMin - pad, yMax: yMax + pad };
  }

  private resetView() {
    if (!this.parsed) return;
    this.view = this.computeInitialBounds(this.parsed, this.paramValues);
  }

  private setParamValue(name: string, value: number) {
    this.paramValues = { ...this.paramValues, [name]: value };
  }

  private stopAnimation() {
    if (this.animRaf !== null) {
      cancelAnimationFrame(this.animRaf);
      this.animRaf = null;
    }
    this.animatingParam = null;
    this.animLastTs = 0;
  }

  private toggleParamAnimation(name: string) {
    if (this.animatingParam === name) {
      this.stopAnimation();
      return;
    }
    this.stopAnimation();
    this.animatingParam = name;
    this.animLastTs = performance.now();
    if (!this.animDir[name]) this.animDir[name] = 1;
    const tick = (now: number) => {
      if (this.animatingParam !== name || !this.parsed) return;
      const def = this.parsed.params.find((p) => p.name === name);
      if (!def) {
        this.stopAnimation();
        return;
      }
      const dt = Math.min(0.05, Math.max(0.001, (now - this.animLastTs) / 1000));
      this.animLastTs = now;
      const span = Math.max(1e-6, def.max - def.min);
      const speed = span / 4.2; // full sweep in ~4.2 seconds
      let dir = this.animDir[name] ?? 1;
      let next = (this.paramValues[name] ?? def.value) + dir * speed * dt;
      if (next >= def.max) {
        next = def.max;
        dir = -1;
      } else if (next <= def.min) {
        next = def.min;
        dir = 1;
      }
      this.animDir[name] = dir;
      this.paramValues = { ...this.paramValues, [name]: next };
      this.animRaf = requestAnimationFrame(tick);
    };
    this.animRaf = requestAnimationFrame(tick);
  }

  private exportPng() {
    const canvas = this.canvasRef.value;
    if (!canvas) return;
    this.draw();
    const link = document.createElement('a');
    const safeName = (this.parsed?.title || 'plot').replace(/[^\p{L}\p{N}_-]+/gu, '_').slice(0, 48) || 'plot';
    link.download = `${safeName}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  }

  private exportSvg() {
    const spec = this.parsed;
    const stage = this.stageRef.value;
    if (!spec) return;
    const cs = getComputedStyle(this);
    const svg = buildPlotSvg({
      spec,
      view: this.view,
      width: stage?.clientWidth || 720,
      height: spec.height,
      showGrid: this.showGrid,
      hiddenIds: this.hiddenIds,
      params: this.paramValues,
      theme: {
        bg: cs.getPropertyValue('--bg-canvas').trim() || '#0b1120',
        borderSubtle: cs.getPropertyValue('--border-subtle').trim() || '#334155',
        textPrimary: cs.getPropertyValue('--text-primary').trim() || '#f8fafc',
        textMuted: cs.getPropertyValue('--text-muted').trim() || '#94a3b8',
        accent: cs.getPropertyValue('--accent-primary').trim() || '#6366f1',
      },
      colorFor: (idx, custom) => this.seriesColor(idx, custom),
    });
    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const safeName = (spec.title || 'plot').replace(/[^\p{L}\p{N}_-]+/gu, '_').slice(0, 48) || 'plot';
    link.download = `${safeName}.svg`;
    link.href = url;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  private zoomBy(factor: number, cxRatio = 0.5, cyRatio = 0.5) {
    const { xMin, xMax, yMin, yMax } = this.view;
    const xSpan = xMax - xMin;
    const ySpan = yMax - yMin;
    const nextXSpan = Math.min(1e5, Math.max(1e-4, xSpan * factor));
    const nextYSpan = Math.min(1e5, Math.max(1e-4, ySpan * factor));
    const xFocus = xMin + cxRatio * xSpan;
    const yFocus = yMax - cyRatio * ySpan;
    this.view = {
      xMin: xFocus - cxRatio * nextXSpan,
      xMax: xFocus + (1 - cxRatio) * nextXSpan,
      yMin: yFocus - (1 - cyRatio) * nextYSpan,
      yMax: yFocus + cyRatio * nextYSpan,
    };
  }

  private toggleHidden(id: string) {
    this.hiddenIds = this.hiddenIds.includes(id)
      ? this.hiddenIds.filter((x) => x !== id)
      : [...this.hiddenIds, id];
  }

  private scheduleDraw() {
    if (this.drawRaf !== null) return;
    this.drawRaf = requestAnimationFrame(() => {
      this.drawRaf = null;
      this.draw();
    });
  }

  private seriesColor(idx: number, custom?: string): string {
    if (custom) return custom;
    if (idx === 0) {
      try {
        const accent = getComputedStyle(this).getPropertyValue('--accent-primary').trim();
        if (accent) return accent;
      } catch {
        // Fallback to DEFAULT_PALETTE when computed styles are unavailable (e.g. happy-dom)
      }
    }
    return DEFAULT_PALETTE[idx % DEFAULT_PALETTE.length];
  }

  private pointerToCanvas(e: PointerEvent | MouseEvent): { px: number; py: number; w: number; h: number } | null {
    const canvas = this.canvasRef.value;
    if (!canvas) return null;
    const rect = canvas.getBoundingClientRect();
    const w = canvas.clientWidth || rect.width;
    const h = canvas.clientHeight || rect.height;
    if (rect.width <= 0 || rect.height <= 0 || w <= 0 || h <= 0) return null;
    const px = ((e.clientX - rect.left) / rect.width) * w;
    const py = ((e.clientY - rect.top) / rect.height) * h;
    return { px, py, w, h };
  }

  private handlePointerDown(e: PointerEvent) {
    if (e.button !== 0) return;
    const canvas = this.canvasRef.value;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    canvas.setPointerCapture(e.pointerId);
    this.dragging = true;
    this.dragState = {
      pointerId: e.pointerId,
      startClientX: e.clientX,
      startClientY: e.clientY,
      startView: { ...this.view },
      rectW: rect.width,
      rectH: rect.height,
    };
  }

  private handlePointerMove(e: PointerEvent) {
    if (this.dragState && e.pointerId === this.dragState.pointerId) {
      const { startClientX, startClientY, startView, rectW, rectH } = this.dragState;
      const dxPx = e.clientX - startClientX;
      const dyPx = e.clientY - startClientY;
      const xSpan = startView.xMax - startView.xMin;
      const ySpan = startView.yMax - startView.yMin;
      const dxMath = -(dxPx / Math.max(1, rectW)) * xSpan;
      const dyMath = (dyPx / Math.max(1, rectH)) * ySpan;
      this.view = {
        xMin: startView.xMin + dxMath,
        xMax: startView.xMax + dxMath,
        yMin: startView.yMin + dyMath,
        yMax: startView.yMax + dyMath,
      };
      return;
    }

    const coords = this.pointerToCanvas(e);
    if (!coords) return;
    const pad = this.plotPadding();
    const plotW = Math.max(1, coords.w - pad.left - pad.right);
    const plotH = Math.max(1, coords.h - pad.top - pad.bottom);
    if (
      coords.px < pad.left ||
      coords.px > coords.w - pad.right ||
      coords.py < pad.top ||
      coords.py > coords.h - pad.bottom
    ) {
      this.hoverPoint = null;
      return;
    }
    const { xMin, xMax, yMin, yMax } = this.effectiveBounds(plotW, plotH);
    const x = xMin + ((coords.px - pad.left) / plotW) * (xMax - xMin);
    const y = yMax - ((coords.py - pad.top) / plotH) * (yMax - yMin);
    this.hoverPoint = { x, y, px: coords.px, py: coords.py };
  }

  private handlePointerUp(e: PointerEvent) {
    if (this.dragState && e.pointerId === this.dragState.pointerId) {
      const canvas = this.canvasRef.value;
      if (canvas?.hasPointerCapture(e.pointerId)) {
        canvas.releasePointerCapture(e.pointerId);
      }
      this.dragState = null;
      this.dragging = false;
    }
  }

  private handlePointerLeave() {
    if (!this.dragState) {
      this.hoverPoint = null;
    }
  }

  private handleWheel(e: WheelEvent) {
    // Only zoom when Ctrl/Meta is held so scrolling down a textbook chapter is never trapped
    if (!e.ctrlKey && !e.metaKey) return;
    e.preventDefault();
    const canvas = this.canvasRef.value;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const cx = rect.width > 0 ? Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width)) : 0.5;
    const cy = rect.height > 0 ? Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height)) : 0.5;
    const factor = e.deltaY > 0 ? 1.15 : 0.87;
    this.zoomBy(factor, cx, cy);
  }

  private plotPadding() {
    return { top: 14, right: 16, bottom: 26, left: 42 };
  }

  private effectiveBounds(plotW: number, plotH: number): ViewportBounds {
    const v = this.view;
    if (!this.parsed?.equal || plotW <= 0 || plotH <= 0) return v;
    const xSpan = v.xMax - v.xMin;
    const ySpan = v.yMax - v.yMin;
    const xScale = xSpan / plotW;
    const yScale = ySpan / plotH;
    const scale = Math.max(xScale, yScale);
    const xCenter = (v.xMin + v.xMax) / 2;
    const yCenter = (v.yMin + v.yMax) / 2;
    const halfW = (scale * plotW) / 2;
    const halfH = (scale * plotH) / 2;
    return {
      xMin: xCenter - halfW,
      xMax: xCenter + halfW,
      yMin: yCenter - halfH,
      yMax: yCenter + halfH,
    };
  }

  private draw() {
    const canvas = this.canvasRef.value;
    const stage = this.stageRef.value;
    const spec = this.parsed;
    if (!canvas || !stage || !spec) return;

    const width = Math.max(240, Math.round(stage.clientWidth));
    const height = spec.height;
    const dpr = Math.min(window.devicePixelRatio || 1, 2.5);

    if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    }
    canvas.style.height = `${height}px`;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.save();
    ctx.scale(dpr, dpr);

    const cs = getComputedStyle(this);
    const bg = cs.getPropertyValue('--bg-canvas').trim() || '#0b1120';
    const borderSubtle = cs.getPropertyValue('--border-subtle').trim() || '#334155';
    const textPrimary = cs.getPropertyValue('--text-primary').trim() || '#f8fafc';
    const textMuted = cs.getPropertyValue('--text-muted').trim() || '#94a3b8';

    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);

    const pad = this.plotPadding();
    const plotW = Math.max(40, width - pad.left - pad.right);
    const plotH = Math.max(40, height - pad.top - pad.bottom);
    const bounds = this.effectiveBounds(plotW, plotH);
    const xSpan = bounds.xMax - bounds.xMin;
    const ySpan = bounds.yMax - bounds.yMin;

    const toPx = (x: number) => pad.left + ((x - bounds.xMin) / xSpan) * plotW;
    const toPy = (y: number) => pad.top + ((bounds.yMax - y) / ySpan) * plotH;

    const xStep = niceGridStep(xSpan, Math.max(4, Math.floor(plotW / 76)));
    const yStep = niceGridStep(ySpan, Math.max(4, Math.floor(plotH / 54)));

    // Clip plot region for grid, areas, curves
    ctx.save();
    ctx.beginPath();
    ctx.rect(pad.left, pad.top, plotW, plotH);
    ctx.clip();

    // Grid lines
    if (this.showGrid) {
      ctx.strokeStyle = borderSubtle;
      ctx.globalAlpha = 0.45;
      ctx.lineWidth = 1;
      const xStart = Math.ceil(bounds.xMin / xStep) * xStep;
      for (let x = xStart; x <= bounds.xMax + xStep * 0.01; x += xStep) {
        const px = Math.round(toPx(x)) + 0.5;
        ctx.beginPath();
        ctx.moveTo(px, pad.top);
        ctx.lineTo(px, pad.top + plotH);
        ctx.stroke();
      }
      const yStart = Math.ceil(bounds.yMin / yStep) * yStep;
      for (let y = yStart; y <= bounds.yMax + yStep * 0.01; y += yStep) {
        const py = Math.round(toPy(y)) + 0.5;
        ctx.beginPath();
        ctx.moveTo(pad.left, py);
        ctx.lineTo(pad.left + plotW, py);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }

    // Coordinate axes (x = 0 and y = 0)
    ctx.strokeStyle = textMuted;
    ctx.globalAlpha = 0.85;
    ctx.lineWidth = 1.25;
    if (bounds.yMin <= 0 && bounds.yMax >= 0) {
      const y0 = Math.round(toPy(0)) + 0.5;
      ctx.beginPath();
      ctx.moveTo(pad.left, y0);
      ctx.lineTo(pad.left + plotW, y0);
      ctx.stroke();
    }
    if (bounds.xMin <= 0 && bounds.xMax >= 0) {
      const x0 = Math.round(toPx(0)) + 0.5;
      ctx.beginPath();
      ctx.moveTo(x0, pad.top);
      ctx.lineTo(x0, pad.top + plotH);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    // Shaded integral areas
    spec.areas.forEach((area, aIdx) => {
      if (this.hiddenIds.includes(area.id)) return;
      const lo = Math.max(bounds.xMin, Math.min(area.from, area.to));
      const hi = Math.min(bounds.xMax, Math.max(area.from, area.to));
      if (hi <= lo) return;
      const color = this.seriesColor(aIdx, area.color);
      const samples = Math.max(40, Math.round(((hi - lo) / xSpan) * plotW));

      ctx.beginPath();
      for (let i = 0; i <= samples; i++) {
        const x = lo + (i / samples) * (hi - lo);
        const y = area.fnTop(x);
        const clampedY = Number.isFinite(y)
          ? Math.max(bounds.yMin - ySpan, Math.min(bounds.yMax + ySpan, y))
          : 0;
        const px = toPx(x);
        const py = toPy(clampedY);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      for (let i = samples; i >= 0; i--) {
        const x = lo + (i / samples) * (hi - lo);
        const y = area.fnBottom(x);
        const clampedY = Number.isFinite(y)
          ? Math.max(bounds.yMin - ySpan, Math.min(bounds.yMax + ySpan, y))
          : 0;
        ctx.lineTo(toPx(x), toPy(clampedY));
      }
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.globalAlpha = 0.22;
      ctx.fill();
      ctx.globalAlpha = 0.7;
      ctx.lineWidth = 1;
      ctx.strokeStyle = color;
      ctx.stroke();
      ctx.globalAlpha = 1;
    });

    // Vector fields (P(x, y), Q(x, y))
    spec.vectorFields.forEach((vf, vIdx) => {
      if (this.hiddenIds.includes(vf.id)) return;
      const color = this.seriesColor(
        spec.series.length + spec.parametric.length + spec.polar.length + spec.implicit.length + vIdx,
        vf.color
      );
      const n = vf.density;
      const cellW = plotW / n;
      const cellH = plotH / n;
      const maxLen = Math.min(cellW, cellH) * 0.72;
      const samples: Array<{ px: number; py: number; vx: number; vy: number; mag: number }> = [];
      let maxMag = 1e-9;
      for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
          const x = bounds.xMin + ((i + 0.5) / n) * xSpan;
          const y = bounds.yMin + ((j + 0.5) / n) * ySpan;
          const vx = vf.evalP(x, y, this.paramValues);
          const vy = vf.evalQ(x, y, this.paramValues);
          if (!Number.isFinite(vx) || !Number.isFinite(vy)) continue;
          const mag = Math.hypot(vx, vy);
          if (mag < 1e-9) continue;
          if (mag > maxMag) maxMag = mag;
          samples.push({ px: toPx(x), py: toPy(y), vx, vy, mag });
        }
      }
      ctx.save();
      ctx.strokeStyle = color;
      ctx.globalAlpha = 0.82;
      ctx.lineWidth = 1.3;
      ctx.lineCap = 'round';
      ctx.beginPath();
      for (const s of samples) {
        const len = vf.normalize ? maxLen * 0.8 : Math.max(4, (s.mag / maxMag) * maxLen);
        const sx = s.vx / s.mag;
        const sy = -s.vy / s.mag;
        const x1 = s.px - sx * len * 0.45;
        const y1 = s.py - sy * len * 0.45;
        const x2 = s.px + sx * len * 0.55;
        const y2 = s.py + sy * len * 0.55;
        const head = Math.min(5.5, Math.max(2.5, len * 0.28));
        const ang = Math.atan2(y2 - y1, x2 - x1);
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.moveTo(x2, y2);
        ctx.lineTo(x2 - head * Math.cos(ang - 0.5), y2 - head * Math.sin(ang - 0.5));
        ctx.moveTo(x2, y2);
        ctx.lineTo(x2 - head * Math.cos(ang + 0.5), y2 - head * Math.sin(ang + 0.5));
      }
      ctx.stroke();
      ctx.restore();
    });

    // Implicit curves F(x, y) = 0
    spec.implicit.forEach((im, iIdx) => {
      if (this.hiddenIds.includes(im.id)) return;
      const color = this.seriesColor(
        spec.series.length + spec.parametric.length + spec.polar.length + iIdx,
        im.color
      );
      const segs = marchingSquaresSegments(
        (x, y) => im.evalF(x, y, this.paramValues),
        bounds.xMin,
        bounds.xMax,
        bounds.yMin,
        bounds.yMax,
        68
      );
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.0;
      ctx.lineCap = 'round';
      ctx.beginPath();
      for (const s of segs) {
        ctx.moveTo(toPx(s.x1), toPy(s.y1));
        ctx.lineTo(toPx(s.x2), toPy(s.y2));
      }
      ctx.stroke();
      ctx.restore();
    });

    // Plot series curves with asymptote jump detection
    const sampleCount = Math.max(240, Math.round(plotW * 1.6));
    const maxJumpPx = plotH * 0.72;

    spec.series.forEach((series, idx) => {
      if (this.hiddenIds.includes(series.id)) return;
      const color = this.seriesColor(idx, series.color);
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.1;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      if (series.style === 'dashed') ctx.setLineDash([7, 5]);
      else if (series.style === 'dotted') ctx.setLineDash([2.5, 4]);

      ctx.beginPath();
      let penDown = false;
      let prevPy = 0;
      for (let i = 0; i <= sampleCount; i++) {
        const x = bounds.xMin + (i / sampleCount) * xSpan;
        const y = series.evalFn ? series.evalFn(x, this.paramValues) : series.fn(x);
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
        if (penDown && Math.abs(py - prevPy) > maxJumpPx) {
          penDown = false;
        }
        if (!penDown) {
          ctx.moveTo(px, py);
          penDown = true;
        } else {
          ctx.lineTo(px, py);
        }
        prevPy = py;
      }
      ctx.stroke();
      ctx.restore();
    });

    // Parametric curves (x(t), y(t))
    spec.parametric.forEach((pm, pIdx) => {
      if (this.hiddenIds.includes(pm.id)) return;
      const color = this.seriesColor(spec.series.length + pIdx, pm.color);
      const steps = 320;
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.1;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      if (pm.style === 'dashed') ctx.setLineDash([7, 5]);
      else if (pm.style === 'dotted') ctx.setLineDash([2.5, 4]);
      ctx.beginPath();
      let penDown = false;
      for (let i = 0; i <= steps; i++) {
        const t = pm.tMin + (i / steps) * (pm.tMax - pm.tMin);
        const x = pm.evalX(t, this.paramValues);
        const y = pm.evalY(t, this.paramValues);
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
        if (!penDown) {
          ctx.moveTo(px, py);
          penDown = true;
        } else {
          ctx.lineTo(px, py);
        }
      }
      ctx.stroke();
      ctx.restore();
    });

    // Polar curves r(theta)
    spec.polar.forEach((pl, pIdx) => {
      if (this.hiddenIds.includes(pl.id)) return;
      const color = this.seriesColor(spec.series.length + spec.parametric.length + pIdx, pl.color);
      const steps = 360;
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.1;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      if (pl.style === 'dashed') ctx.setLineDash([7, 5]);
      else if (pl.style === 'dotted') ctx.setLineDash([2.5, 4]);
      ctx.beginPath();
      let penDown = false;
      for (let i = 0; i <= steps; i++) {
        const th = pl.tMin + (i / steps) * (pl.tMax - pl.tMin);
        const r = pl.evalR(th, this.paramValues);
        if (!Number.isFinite(r) || Math.abs(r) > 1e5) {
          penDown = false;
          continue;
        }
        const px = toPx(r * Math.cos(th));
        const py = toPy(r * Math.sin(th));
        if (Math.abs(px) > width * 5 || Math.abs(py) > height * 5) {
          penDown = false;
          continue;
        }
        if (!penDown) {
          ctx.moveTo(px, py);
          penDown = true;
        } else {
          ctx.lineTo(px, py);
        }
      }
      ctx.stroke();
      ctx.restore();
    });

    // Tangents
    spec.tangents.forEach((tan, tIdx) => {
      if (this.hiddenIds.includes(tan.id)) return;
      const color = this.seriesColor(spec.series.length + tIdx, tan.color);
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.75;
      ctx.setLineDash([6, 4]);
      ctx.beginPath();
      ctx.moveTo(toPx(bounds.xMin), toPy(tan.fn(bounds.xMin)));
      ctx.lineTo(toPx(bounds.xMax), toPy(tan.fn(bounds.xMax)));
      ctx.stroke();
      ctx.setLineDash([]);

      // Point of tangency
      const px = toPx(tan.at);
      const py = toPy(tan.y0);
      ctx.fillStyle = bg;
      ctx.beginPath();
      ctx.arc(px, py, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.restore();
    });

    // Notable points
    spec.points.forEach((pt, pIdx) => {
      if (this.hiddenIds.includes(pt.id)) return;
      const color = this.seriesColor(spec.series.length + spec.tangents.length + pIdx, pt.color);
      const px = toPx(pt.x);
      const py = toPy(pt.y);
      ctx.save();
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(px, py, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = bg;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      if (pt.label) {
        ctx.font = '600 11px ui-monospace, SFMono-Regular, Menlo, monospace';
        ctx.fillStyle = textPrimary;
        ctx.fillText(pt.label, px + 7, py - 7);
      }
      ctx.restore();
    });

    // Crosshair lines when hovering
    if (this.hoverPoint) {
      ctx.save();
      ctx.strokeStyle = textMuted;
      ctx.globalAlpha = 0.45;
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(this.hoverPoint.px, pad.top);
      ctx.lineTo(this.hoverPoint.px, pad.top + plotH);
      ctx.moveTo(pad.left, this.hoverPoint.py);
      ctx.lineTo(pad.left + plotW, this.hoverPoint.py);
      ctx.stroke();
      ctx.restore();

      // Highlight nearest series value at cursor x
      const primary = spec.series.find((s) => !this.hiddenIds.includes(s.id));
      if (primary) {
        const yVal = primary.evalFn ? primary.evalFn(this.hoverPoint.x, this.paramValues) : primary.fn(this.hoverPoint.x);
        if (Number.isFinite(yVal)) {
          const dotPy = toPy(yVal);
          if (dotPy >= pad.top && dotPy <= pad.top + plotH) {
            const pIdx = spec.series.indexOf(primary);
            ctx.fillStyle = this.seriesColor(pIdx, primary.color);
            ctx.beginPath();
            ctx.arc(this.hoverPoint.px, dotPy, 4, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    }

    ctx.restore(); // end clip

    // Plot frame border
    ctx.strokeStyle = borderSubtle;
    ctx.lineWidth = 1;
    ctx.strokeRect(pad.left + 0.5, pad.top + 0.5, plotW - 1, plotH - 1);

    // Tick labels along outer axes
    ctx.fillStyle = textMuted;
    ctx.font = '11px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    const xStart = Math.ceil(bounds.xMin / xStep) * xStep;
    for (let x = xStart; x <= bounds.xMax + xStep * 0.01; x += xStep) {
      const px = toPx(x);
      if (px < pad.left + 12 || px > pad.left + plotW - 12) continue;
      ctx.fillText(formatPlotNumber(x), px, pad.top + plotH + 5);
    }

    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    const yStart = Math.ceil(bounds.yMin / yStep) * yStep;
    for (let y = yStart; y <= bounds.yMax + yStep * 0.01; y += yStep) {
      const py = toPy(y);
      if (py < pad.top + 8 || py > pad.top + plotH - 8) continue;
      ctx.fillText(formatPlotNumber(y), pad.left - 6, py);
    }

    // Axis labels (xlabel, ylabel)
    if (spec.xlabel) {
      ctx.fillStyle = textPrimary;
      ctx.textAlign = 'right';
      ctx.textBaseline = 'bottom';
      ctx.font = '600 11px system-ui, sans-serif';
      ctx.fillText(spec.xlabel, pad.left + plotW - 4, pad.top + plotH - 4);
    }
    if (spec.ylabel) {
      ctx.fillStyle = textPrimary;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.font = '600 11px system-ui, sans-serif';
      ctx.fillText(spec.ylabel, pad.left + 6, pad.top + 4);
    }

    ctx.restore();
  }

  render() {
    const t = getTranslation(this.currentLang).plot;
    const spec = this.parsed;
    if (!spec) return nothing;

    const hasGeometry =
      spec.series.length > 0 ||
      spec.parametric.length > 0 ||
      spec.polar.length > 0 ||
      spec.implicit.length > 0 ||
      spec.vectorFields.length > 0 ||
      spec.tangents.length > 0 ||
      spec.areas.length > 0 ||
      spec.points.length > 0;

    const primaryVisible = spec.series.find((s) => !this.hiddenIds.includes(s.id));
    const hoverY =
      this.hoverPoint && primaryVisible
        ? primaryVisible.evalFn
          ? primaryVisible.evalFn(this.hoverPoint.x, this.paramValues)
          : primaryVisible.fn(this.hoverPoint.x)
        : NaN;

    return html`
      <div class="plot-card">
        <div class="plot-header">
          <div class="plot-title-wrap">
            <span class="plot-title-icon">${iconLineChart(15)}</span>
            <span class="plot-title">${spec.title || t.defaultTitle}</span>
          </div>
          <div class="plot-toolbar">
            <button
              type="button"
              class="plot-tool-btn ${this.showGrid ? 'is-active' : ''}"
              title="${t.toggleGrid}"
              aria-label="${t.toggleGrid}"
              @click="${() => (this.showGrid = !this.showGrid)}"
            >
              ${iconGrid(14)}
            </button>
            <button
              type="button"
              class="plot-tool-btn"
              title="${t.zoomOut}"
              aria-label="${t.zoomOut}"
              @click="${() => this.zoomBy(1.25)}"
            >
              ${iconZoomOut(14)}
            </button>
            <button
              type="button"
              class="plot-tool-btn"
              title="${t.zoomIn}"
              aria-label="${t.zoomIn}"
              @click="${() => this.zoomBy(0.8)}"
            >
              ${iconZoomIn(14)}
            </button>
            <button
              type="button"
              class="plot-tool-btn"
              title="${t.resetView}"
              aria-label="${t.resetView}"
              @click="${() => this.resetView()}"
            >
              ${iconRotateCcw(14)}
              <span class="plot-tool-label">${t.resetShort}</span>
            </button>
            ${hasGeometry
              ? html`
                  <span class="plot-tool-sep" aria-hidden="true"></span>
                  <button
                    type="button"
                    class="plot-tool-btn"
                    title="${this.currentLang === 'ru' ? 'Экспорт SVG' : 'Export SVG'}"
                    aria-label="${this.currentLang === 'ru' ? 'Экспорт SVG' : 'Export SVG'}"
                    @click="${() => this.exportSvg()}"
                  >
                    ${iconDownload(14)}
                    <span class="plot-tool-label">SVG</span>
                  </button>
                  <button
                    type="button"
                    class="plot-tool-btn"
                    title="${this.currentLang === 'ru' ? 'Экспорт PNG' : 'Export PNG'}"
                    aria-label="${this.currentLang === 'ru' ? 'Экспорт PNG' : 'Export PNG'}"
                    @click="${() => this.exportPng()}"
                  >
                    ${iconImage(14)}
                    <span class="plot-tool-label">PNG</span>
                  </button>
                `
              : ''}
          </div>
        </div>

        ${hasGeometry
          ? html`
              <div
                ${ref(this.stageRef)}
                class="plot-canvas-stage ${this.dragging ? 'is-dragging' : ''}"
              >
                <canvas
                  ${ref(this.canvasRef)}
                  class="plot-canvas"
                  title="${t.interactionHint}"
                  @pointerdown="${(e: PointerEvent) => this.handlePointerDown(e)}"
                  @pointermove="${(e: PointerEvent) => this.handlePointerMove(e)}"
                  @pointerup="${(e: PointerEvent) => this.handlePointerUp(e)}"
                  @pointercancel="${(e: PointerEvent) => this.handlePointerUp(e)}"
                  @pointerleave="${() => this.handlePointerLeave()}"
                  @wheel="${(e: WheelEvent) => this.handleWheel(e)}"
                  @dblclick="${() => this.resetView()}"
                ></canvas>
                ${this.hoverPoint
                  ? html`
                      <div class="plot-coords" aria-live="off">
                        x = ${formatPlotNumber(this.hoverPoint.x)}, y = ${formatPlotNumber(this.hoverPoint.y)}
                        ${Number.isFinite(hoverY) ? ` · f(x) = ${formatPlotNumber(hoverY)}` : ''}
                      </div>
                    `
                  : ''}
              </div>
            `
          : html`<div class="plot-empty">${t.emptySpec}</div>`}

        ${hasGeometry && spec.params.length > 0
          ? html`
              <div class="plot-params">
                ${spec.params.map((p) => {
                  const val = this.paramValues[p.name] ?? p.value;
                  const playing = this.animatingParam === p.name;
                  return html`
                    <div class="plot-param-row">
                      <button
                        type="button"
                        class="plot-param-play ${playing ? 'is-playing' : ''}"
                        title="${playing
                          ? this.currentLang === 'ru' ? 'Пауза' : 'Pause'
                          : this.currentLang === 'ru' ? 'Анимировать параметр' : 'Animate parameter'}"
                        @click="${() => this.toggleParamAnimation(p.name)}"
                      >
                        ${playing ? iconPause(12) : iconPlay(12)}
                      </button>
                      <span class="plot-param-name">${p.name}</span>
                      <input
                        class="plot-param-slider"
                        type="range"
                        .min="${String(p.min)}"
                        .max="${String(p.max)}"
                        .step="${String(p.step)}"
                        .value="${String(val)}"
                        aria-label="${p.name}"
                        @input="${(e: Event) => {
                          this.stopAnimation();
                          this.setParamValue(p.name, Number((e.target as HTMLInputElement).value));
                        }}"
                      />
                      <span class="plot-param-val">${formatPlotNumber(val)}</span>
                    </div>
                  `;
                })}
              </div>
            `
          : ''}

        ${hasGeometry
          ? html`
              <div class="plot-footer">
                <div class="plot-legend">
                  ${spec.series.map((s, idx) => {
                    const color = this.seriesColor(idx, s.color);
                    const hidden = this.hiddenIds.includes(s.id);
                    return html`
                      <button
                        type="button"
                        class="plot-legend-item ${hidden ? 'is-hidden' : ''}"
                        @click="${() => this.toggleHidden(s.id)}"
                      >
                        <span
                          class="plot-legend-swatch ${s.style !== 'solid' ? 'is-dashed' : ''}"
                          style="background: ${color}; color: ${color};"
                        ></span>
                        <span>${s.label}</span>
                      </button>
                    `;
                  })}
                  ${spec.parametric.map((pm, pIdx) => {
                    const color = this.seriesColor(spec.series.length + pIdx, pm.color);
                    const hidden = this.hiddenIds.includes(pm.id);
                    return html`
                      <button
                        type="button"
                        class="plot-legend-item ${hidden ? 'is-hidden' : ''}"
                        @click="${() => this.toggleHidden(pm.id)}"
                      >
                        <span
                          class="plot-legend-swatch ${pm.style !== 'solid' ? 'is-dashed' : ''}"
                          style="background: ${color}; color: ${color};"
                        ></span>
                        <span>${pm.label}</span>
                      </button>
                    `;
                  })}
                  ${spec.polar.map((pl, pIdx) => {
                    const color = this.seriesColor(spec.series.length + spec.parametric.length + pIdx, pl.color);
                    const hidden = this.hiddenIds.includes(pl.id);
                    return html`
                      <button
                        type="button"
                        class="plot-legend-item ${hidden ? 'is-hidden' : ''}"
                        @click="${() => this.toggleHidden(pl.id)}"
                      >
                        <span
                          class="plot-legend-swatch ${pl.style !== 'solid' ? 'is-dashed' : ''}"
                          style="background: ${color}; color: ${color};"
                        ></span>
                        <span>${pl.label}</span>
                      </button>
                    `;
                  })}
                  ${spec.implicit.map((im, iIdx) => {
                    const color = this.seriesColor(
                      spec.series.length + spec.parametric.length + spec.polar.length + iIdx,
                      im.color
                    );
                    const hidden = this.hiddenIds.includes(im.id);
                    return html`
                      <button
                        type="button"
                        class="plot-legend-item ${hidden ? 'is-hidden' : ''}"
                        @click="${() => this.toggleHidden(im.id)}"
                      >
                        <span
                          class="plot-legend-swatch"
                          style="background: ${color};"
                        ></span>
                        <span>${im.label}</span>
                      </button>
                    `;
                  })}
                  ${spec.vectorFields.map((vf, vIdx) => {
                    const color = this.seriesColor(
                      spec.series.length + spec.parametric.length + spec.polar.length + spec.implicit.length + vIdx,
                      vf.color
                    );
                    const hidden = this.hiddenIds.includes(vf.id);
                    return html`
                      <button
                        type="button"
                        class="plot-legend-item ${hidden ? 'is-hidden' : ''}"
                        @click="${() => this.toggleHidden(vf.id)}"
                      >
                        <span
                          class="plot-legend-swatch is-vector"
                          style="color: ${color};"
                        >→</span>
                        <span>${vf.label}</span>
                      </button>
                    `;
                  })}
                  ${spec.tangents.map((tan, tIdx) => {
                    const color = this.seriesColor(spec.series.length + tIdx, tan.color);
                    const hidden = this.hiddenIds.includes(tan.id);
                    return html`
                      <button
                        type="button"
                        class="plot-legend-item ${hidden ? 'is-hidden' : ''}"
                        @click="${() => this.toggleHidden(tan.id)}"
                      >
                        <span
                          class="plot-legend-swatch is-dashed"
                          style="color: ${color};"
                        ></span>
                        <span>${tan.label} (k=${formatPlotNumber(tan.slope)})</span>
                      </button>
                    `;
                  })}
                  ${spec.areas.map((area, aIdx) => {
                    const color = this.seriesColor(aIdx, area.color);
                    const hidden = this.hiddenIds.includes(area.id);
                    return html`
                      <button
                        type="button"
                        class="plot-legend-item ${hidden ? 'is-hidden' : ''}"
                        @click="${() => this.toggleHidden(area.id)}"
                      >
                        <span
                          class="plot-legend-swatch is-area"
                          style="background: ${color};"
                        ></span>
                        <span>${area.label} ≈ ${formatPlotNumber(area.integralValue)}</span>
                      </button>
                    `;
                  })}
                  ${spec.points.map((pt, pIdx) => {
                    const color = this.seriesColor(
                      spec.series.length + spec.tangents.length + pIdx,
                      pt.color
                    );
                    const hidden = this.hiddenIds.includes(pt.id);
                    return html`
                      <button
                        type="button"
                        class="plot-legend-item ${hidden ? 'is-hidden' : ''}"
                        @click="${() => this.toggleHidden(pt.id)}"
                      >
                        <span
                          class="plot-legend-swatch is-point"
                          style="background: ${color};"
                        ></span>
                        <span>${pt.label}</span>
                      </button>
                    `;
                  })}
                </div>
                <div class="plot-readouts">
                  <span>x ∈ [${formatPlotNumber(this.view.xMin)}, ${formatPlotNumber(this.view.xMax)}]</span>
                </div>
              </div>
            `
          : ''}

        ${spec.errors.length > 0
          ? html`
              <div class="plot-errors" role="alert">
                ${spec.errors.map((err) => html`<div>${err}</div>`)}
              </div>
            `
          : ''}
      </div>
    `;
  }
}
