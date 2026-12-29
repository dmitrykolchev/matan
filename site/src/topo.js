// Decorative topological manifold graphics for the static site: a
// dependency-free port of viewer/src/domain/topo-surfaces.ts (same parametric
// surfaces as the app's About dialog). Canvases opt in with
// data-topo="klein|mobius|torusWave|enneper|cycle"; data-static="1" renders a
// single frame. Colors come from the theme CSS variables with Chrome Violet
// fallbacks; prefers-reduced-motion renders one static frame.
(function () {
  'use strict';

  const SURFACES = ['klein', 'mobius', 'torusWave', 'enneper'];
  const CONFIG = {
    klein: { rotX: 0.52, rotY: 0.38, phaseOffset: 0.25, morph: 0.42, speed: 0.34 },
    mobius: { rotX: 0.62, rotY: 0.72, phaseOffset: 1.15, morph: 0.45, speed: 0.28 },
    torusWave: { rotX: 0.5, rotY: 0.3, phaseOffset: 0.7, morph: 0.5, speed: 0.4 },
    enneper: { rotX: 0.55, rotY: 0.45, phaseOffset: 0.4, morph: 0.4, speed: 0.3 },
  };

  function evalSurface(surface, u, v, morph, phase) {
    if (surface === 'klein') {
      const r = 2.05 + 0.55 * morph;
      const cosU = Math.cos(u);
      const sinU = Math.sin(u);
      const cosHalf = Math.cos(u * 0.5);
      const sinHalf = Math.sin(u * 0.5);
      const sinV = Math.sin(v);
      const sin2V = Math.sin(2 * v);
      const bulge = r + cosHalf * sinV - sinHalf * sin2V * (0.85 + 0.4 * Math.sin(phase + u));
      return {
        x: bulge * cosU * 0.42,
        y: bulge * sinU * 0.42,
        z: (sinHalf * sinV + cosHalf * sin2V) * 0.56,
      };
    }
    if (surface === 'mobius') {
      const halfU = u * 0.5;
      const width = (0.45 + 0.35 * morph) * (v * 2 - 1);
      const wave = 0.08 * Math.sin(3 * u + phase);
      const r = 1.05 + width * Math.cos(halfU);
      return { x: r * Math.cos(u), y: r * Math.sin(u), z: width * Math.sin(halfU) + wave };
    }
    if (surface === 'torusWave') {
      const amp = 0.08 + 0.24 * morph;
      const r = 0.38 + amp * Math.sin(3 * u + 4 * v + phase);
      const tube = 1.0 + r * Math.cos(v);
      return { x: tube * Math.cos(u), y: tube * Math.sin(u), z: r * Math.sin(v) };
    }
    const scale = 0.92 + 0.38 * morph;
    const s = (u / (Math.PI * 2)) * 2.2 - 1.1;
    const t = (v / (Math.PI * 2)) * 2.2 - 1.1;
    const s2 = s * s;
    const t2 = t * t;
    return {
      x: (s - (s * s2) / 3 + s * t2) * 0.62 * scale,
      y: (t - (t * t2) / 3 + t * s2) * 0.62 * scale,
      z: (s2 - t2) * 0.62 * scale + 0.06 * morph * Math.sin(phase + s * 2),
    };
  }

  function parseCssColorToRgb(color, fallback) {
    const c = String(color).trim();
    const hex = c.match(/^#([0-9a-f]{3,8})$/i);
    if (hex) {
      const raw = hex[1];
      if (raw.length === 3) return [parseInt(raw[0] + raw[0], 16), parseInt(raw[1] + raw[1], 16), parseInt(raw[2] + raw[2], 16)];
      return [parseInt(raw.slice(0, 2), 16), parseInt(raw.slice(2, 4), 16), parseInt(raw.slice(4, 6), 16)];
    }
    const m = c.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
    if (m) return [Number(m[1]), Number(m[2]), Number(m[3])];
    return fallback;
  }

  function paletteFor(el) {
    try {
      const cs = getComputedStyle(el);
      return {
        accentRgb: parseCssColorToRgb(cs.getPropertyValue('--accent-primary'), [168, 85, 247]),
        infoRgb: parseCssColorToRgb(cs.getPropertyValue('--color-info'), [0, 217, 255]),
      };
    } catch {
      return { accentRgb: [168, 85, 247], infoRgb: [0, 217, 255] };
    }
  }

  function renderSurfaceFrame(ctx, w, h, opts) {
    if (w < 4 || h < 4) return;
    ctx.clearRect(0, 0, w, h);
    const { surface, morph, phase, rotX, rotY, palette, dpr = 1, scaleFactor = 0.48 } = opts;
    const uSegs = surface === 'enneper' ? 24 : 30;
    const vSegs = surface === 'mobius' ? 12 : surface === 'enneper' ? 24 : 18;
    const uMax = Math.PI * 2;
    const vMax = surface === 'mobius' ? 1 : Math.PI * 2;
    const cosX = Math.cos(rotX);
    const sinX = Math.sin(rotX);
    const cosY = Math.cos(rotY);
    const sinY = Math.sin(rotY);
    const scale = Math.min(w, h) * scaleFactor;
    const camDist = 3.8;
    const cx = w * 0.5;
    const cy = h * 0.5;

    const grid = [];
    for (let i = 0; i <= uSegs; i++) {
      const u = (i / uSegs) * uMax;
      const row = [];
      for (let j = 0; j <= vSegs; j++) {
        const v = (j / vSegs) * vMax;
        const p = evalSurface(surface, u, v, morph, phase);
        const x1 = p.x * cosY + p.z * sinY;
        const z1 = -p.x * sinY + p.z * cosY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = p.y * sinX + z1 * cosX;
        const persp = camDist / Math.max(1.2, camDist - z2);
        row.push({ x: cx + x1 * scale * persp, y: cy - y2 * scale * persp, z: z2, rx: x1, ry: y2, rz: z2 });
      }
      grid.push(row);
    }

    const quads = [];
    for (let i = 0; i < uSegs; i++) {
      for (let j = 0; j < vSegs; j++) {
        const p0 = grid[i][j];
        const p1 = grid[i + 1][j];
        const p2 = grid[i + 1][j + 1];
        const p3 = grid[i][j + 1];
        const ax = p2.rx - p0.rx;
        const ay = p2.ry - p0.ry;
        const az = p2.rz - p0.rz;
        const bx = p3.rx - p1.rx;
        const by = p3.ry - p1.ry;
        const bz = p3.rz - p1.rz;
        const nx = ay * bz - az * by;
        const ny = az * bx - ax * bz;
        const nz = ax * by - ay * bx;
        const nLen = Math.hypot(nx, ny, nz) || 1;
        quads.push({
          p0, p1, p2, p3,
          depth: (p0.z + p1.z + p2.z + p3.z) * 0.25,
          light: 0.24 + 0.76 * Math.abs((nx * -0.4 + ny * 0.55 + nz * 0.72) / nLen),
          uNorm: i / uSegs,
        });
      }
    }
    quads.sort((a, b) => a.depth - b.depth);

    const [ar, ag, ab] = palette.accentRgb;
    const [ir, ig, ib] = palette.infoRgb;
    for (const q of quads) {
      ctx.beginPath();
      ctx.moveTo(q.p0.x, q.p0.y);
      ctx.lineTo(q.p1.x, q.p1.y);
      ctx.lineTo(q.p2.x, q.p2.y);
      ctx.lineTo(q.p3.x, q.p3.y);
      ctx.closePath();
      const mix = 0.5 + 0.5 * Math.sin(q.uNorm * Math.PI * 2 + phase * 0.35);
      const r = Math.round((ar * (1 - mix) + ir * mix) * q.light);
      const g = Math.round((ag * (1 - mix) + ig * mix) * q.light);
      const b = Math.round((ab * (1 - mix) + ib * mix) * q.light);
      ctx.fillStyle = `rgba(${r}, ${g}, ${b}, 0.84)`;
      ctx.fill();
      ctx.strokeStyle = `rgba(${Math.min(255, r + 40)}, ${Math.min(255, g + 40)}, ${Math.min(255, b + 40)}, 0.32)`;
      ctx.lineWidth = Math.max(0.75, dpr * 0.5);
      ctx.stroke();
    }
  }

  function setup(canvas) {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const id = canvas.dataset.topo || 'klein';
    const cycle = id === 'cycle';
    const staticFrame = canvas.dataset.static === '1';
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const t0 = performance.now();

    function frame(now) {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (w < 4 || h < 4) {
        if (!staticFrame && !reduced) requestAnimationFrame(frame);
        return;
      }
      if (canvas.width !== Math.round(w * dpr)) {
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
      }
      const ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const t = staticFrame || reduced ? 2.4 : (now - t0) / 1000;
      const surface = cycle ? SURFACES[Math.floor(t / 6) % SURFACES.length] : id;
      const cfg = CONFIG[surface] || CONFIG.klein;
      renderSurfaceFrame(ctx, w, h, {
        surface,
        morph: Math.min(1, cfg.morph + 0.3 * Math.sin(t * 0.5 + cfg.phaseOffset)),
        phase: t * cfg.speed * 2 + cfg.phaseOffset,
        rotX: cfg.rotX + t * 0.15,
        rotY: cfg.rotY + t * 0.2,
        wireframe: false,
        palette: paletteFor(canvas),
        dpr,
      });
      if (!staticFrame && !reduced) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  function init() {
    document.querySelectorAll('canvas[data-topo]').forEach(setup);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();