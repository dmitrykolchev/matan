export type SurfaceId = 'klein' | 'mobius' | 'torusWave' | 'enneper';

export const SURFACE_IDS: SurfaceId[] = ['klein', 'mobius', 'torusWave', 'enneper'];

export interface Point3 {
  x: number;
  y: number;
  z: number;
}

export interface ProjectedVertex {
  x: number;
  y: number;
  z: number;
  rx: number;
  ry: number;
  rz: number;
}

export interface TopoPalette {
  accentRgb: [number, number, number];
  infoRgb: [number, number, number];
  borderCss: string;
  bgCss: string;
}

export interface SurfaceRenderOptions {
  surface: SurfaceId;
  morph: number;
  phase: number;
  rotX: number;
  rotY: number;
  wireframe: boolean;
  palette: TopoPalette;
  dpr?: number;
  uSegsOverride?: number;
  vSegsOverride?: number;
  scaleFactor?: number;
}

export const DEFAULT_TOPO_PALETTE: TopoPalette = {
  accentRgb: [99, 102, 241],
  infoRgb: [56, 189, 248],
  borderCss: 'rgba(148, 163, 184, 0.28)',
  bgCss: 'transparent',
};

export function parseCssColorToRgb(color: string, fallback: [number, number, number]): [number, number, number] {
  const c = color.trim();
  const hex = c.match(/^#([0-9a-f]{3,8})$/i);
  if (hex) {
    const raw = hex[1];
    if (raw.length === 3) {
      return [
        parseInt(raw[0] + raw[0], 16),
        parseInt(raw[1] + raw[1], 16),
        parseInt(raw[2] + raw[2], 16),
      ];
    }
    if (raw.length >= 6) {
      return [
        parseInt(raw.slice(0, 2), 16),
        parseInt(raw.slice(2, 4), 16),
        parseInt(raw.slice(4, 6), 16),
      ];
    }
  }
  const rgbMatch = c.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
  if (rgbMatch) {
    return [Number(rgbMatch[1]), Number(rgbMatch[2]), Number(rgbMatch[3])];
  }
  return fallback;
}

export function readTopoPalette(el: Element): TopoPalette {
  if (typeof getComputedStyle === 'undefined') return { ...DEFAULT_TOPO_PALETTE };
  try {
    const cs = getComputedStyle(el);
    const rootCs = typeof document !== 'undefined' ? getComputedStyle(document.documentElement) : cs;
    const accent = cs.getPropertyValue('--accent-primary').trim() || rootCs.getPropertyValue('--accent-primary').trim() || '#6366f1';
    const info = cs.getPropertyValue('--color-info').trim() || rootCs.getPropertyValue('--color-info').trim() || '#38bdf8';
    const border = cs.getPropertyValue('--border-strong').trim() || rootCs.getPropertyValue('--border-strong').trim() || '#475569';
    const bg = cs.getPropertyValue('--bg-canvas').trim() || rootCs.getPropertyValue('--bg-canvas').trim() || '#090d16';
    return {
      accentRgb: parseCssColorToRgb(accent, DEFAULT_TOPO_PALETTE.accentRgb),
      infoRgb: parseCssColorToRgb(info, DEFAULT_TOPO_PALETTE.infoRgb),
      borderCss: border,
      bgCss: bg,
    };
  } catch {
    return { ...DEFAULT_TOPO_PALETTE };
  }
}

export function evalSurface(surface: SurfaceId, u: number, v: number, morph: number, phase: number): Point3 {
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
    return {
      x: r * Math.cos(u),
      y: r * Math.sin(u),
      z: width * Math.sin(halfU) + wave,
    };
  }

  if (surface === 'torusWave') {
    const R = 1.0;
    const amp = 0.08 + 0.24 * morph;
    const r = 0.38 + amp * Math.sin(3 * u + 4 * v + phase);
    const tube = R + r * Math.cos(v);
    return {
      x: tube * Math.cos(u),
      y: tube * Math.sin(u),
      z: r * Math.sin(v),
    };
  }

  // enneper minimal surface (normalized)
  const scale = 0.92 + 0.38 * morph;
  const s = (u / (Math.PI * 2)) * 2.2 - 1.1;
  const t = (v / (Math.PI * 2)) * 2.2 - 1.1;
  const s2 = s * s;
  const t2 = t * t;
  const x = (s - (s * s2) / 3 + s * t2) * 0.62 * scale;
  const y = (t - (t * t2) / 3 + t * s2) * 0.62 * scale;
  const z = (s2 - t2) * 0.62 * scale + 0.06 * morph * Math.sin(phase + s * 2);
  return { x, y, z };
}

export function renderSurfaceFrame(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  opts: SurfaceRenderOptions,
): void {
  if (w < 4 || h < 4) return;
  ctx.clearRect(0, 0, w, h);

  const {
    surface,
    morph,
    phase,
    rotX,
    rotY,
    wireframe,
    palette,
    dpr = 1,
    uSegsOverride,
    vSegsOverride,
    scaleFactor = 0.48,
  } = opts;

  const uSegs = uSegsOverride ?? (surface === 'enneper' ? 24 : 30);
  const vSegs = vSegsOverride ?? (surface === 'mobius' ? 12 : surface === 'enneper' ? 24 : 18);
  const uMax = Math.PI * 2;
  const vMax = surface === 'mobius' ? 1 : Math.PI * 2;

  const cosX = Math.cos(rotX);
  const sinX = Math.sin(rotX);
  const cosY = Math.cos(rotY);
  const sinY = Math.sin(rotY);

  const minDim = Math.min(w, h);
  const scale = minDim * scaleFactor;
  const camDist = 3.8;
  const cx = w * 0.5;
  const cy = h * 0.5;

  const grid: ProjectedVertex[][] = [];
  for (let i = 0; i <= uSegs; i++) {
    const u = (i / uSegs) * uMax;
    const row: ProjectedVertex[] = [];
    for (let j = 0; j <= vSegs; j++) {
      const v = (j / vSegs) * vMax;
      const p = evalSurface(surface, u, v, morph, phase);
      const x1 = p.x * cosY + p.z * sinY;
      const z1 = -p.x * sinY + p.z * cosY;
      const y2 = p.y * cosX - z1 * sinX;
      const z2 = p.y * sinX + z1 * cosX;
      const persp = camDist / Math.max(1.2, camDist - z2);
      row.push({
        x: cx + x1 * scale * persp,
        y: cy - y2 * scale * persp,
        z: z2,
        rx: x1,
        ry: y2,
        rz: z2,
      });
    }
    grid.push(row);
  }

  interface Quad {
    p0: ProjectedVertex;
    p1: ProjectedVertex;
    p2: ProjectedVertex;
    p3: ProjectedVertex;
    depth: number;
    light: number;
    uNorm: number;
  }

  const quads: Quad[] = [];
  for (let i = 0; i < uSegs; i++) {
    for (let j = 0; j < vSegs; j++) {
      const p0 = grid[i][j];
      const p1 = grid[i + 1][j];
      const p2 = grid[i + 1][j + 1];
      const p3 = grid[i][j + 1];
      const depth = (p0.z + p1.z + p2.z + p3.z) * 0.25;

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
      const dot = Math.abs((nx * -0.4 + ny * 0.55 + nz * 0.72) / nLen);
      quads.push({
        p0,
        p1,
        p2,
        p3,
        depth,
        light: 0.24 + 0.76 * dot,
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

    if (wireframe) {
      ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, 0.85)`;
      ctx.lineWidth = Math.max(0.9, dpr * 0.8);
      ctx.stroke();
    } else {
      ctx.fillStyle = `rgba(${r}, ${g}, ${b}, 0.84)`;
      ctx.fill();
      ctx.strokeStyle = `rgba(${Math.min(255, r + 40)}, ${Math.min(255, g + 40)}, ${Math.min(255, b + 40)}, 0.32)`;
      ctx.lineWidth = 0.75;
      ctx.stroke();
    }
  }
}
