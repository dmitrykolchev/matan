import { LitElement, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { createRef, ref } from 'lit/directives/ref.js';
import { store } from '../../../state/store';
import { getTranslation } from '../../../i18n';
import type { BookMeta } from '../../../domain/book-meta';
import type { InputChangeDetail } from '../../common/app-input/app-input';
import {
  formatRelativeOpened,
  type LibraryStatus,
  type LibraryView,
} from '../../../domain/library-tiles';
import {
  iconArrowRight,
  iconArrowUpRight,
  iconBookmark,
  iconBookOpen,
  iconCatalog,
  iconCheck,
  iconCopy,
  iconDownload,
  iconFeather,
  iconFilePlus,
  iconFileText,
  iconGithub,
  iconGrid,
  iconInfo,
  iconLayers,
  iconList,
  iconLock,
  iconMessageSquare,
  iconPause,
  iconPin,
  iconPlay,
  iconRefreshCw,
  iconRotateCcw,
  iconShieldCheck,
  iconTrash,
  iconUpload,
  iconZoomIn,
} from '../../common/icons';
import '../../common/app-button/app-button';
import '../../common/app-input/app-input';
import '../../common/app-modal/app-modal';
import styles from './viewer-web-welcome.css';

export interface WelcomeBookTile {
  name?: string;
  root: string;
  bookKey?: string;
  title: string;
  authors?: string;
  chapters: number;
  doneChapters: number;
  progressPct?: number;
  lastOpenedAt?: number;
  lastChapterFile?: string;
  lastChapterLabel?: string;
  bookmarkCount?: number;
  annotationCount?: number;
  pinned?: boolean;
  cover: string;
  meta: BookMeta;
}

type SurfaceId = 'klein' | 'mobius' | 'torusWave' | 'enneper';
type OsTab = 'windows' | 'macos' | 'linux' | 'source';

interface Point3 {
  x: number;
  y: number;
  z: number;
}

interface ProjectedVertex {
  x: number;
  y: number;
  z: number;
  rx: number;
  ry: number;
  rz: number;
}

interface PaletteColors {
  accentRgb: [number, number, number];
  infoRgb: [number, number, number];
  borderCss: string;
  bgCss: string;
}

const REPO_URL = 'https://github.com/dmitrykolchev/matan';
const RELEASES_URL = `${REPO_URL}/releases/latest`;
const DOCS_URL = `${REPO_URL}#readme`;
const ISSUES_URL = `${REPO_URL}/issues`;
const PRIVACY_URL = `${REPO_URL}/blob/master/PRIVACY_POLICY.md`;
const LICENSE_URL = `${REPO_URL}/blob/master/LICENSE.txt`;

function parseCssColorToRgb(color: string, fallback: [number, number, number]): [number, number, number] {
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

function evalSurface(surface: SurfaceId, u: number, v: number, morph: number, phase: number): Point3 {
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

/**
 * High-craft Web Library landing page with interactive 3D topological manifolds,
 * local browser shelf, capability overview, and desktop installer guide.
 */
@customElement('viewer-web-welcome')
export class ViewerWebWelcome extends LitElement {
  @property({ type: Array }) tiles: WelcomeBookTile[] = [];
  @property({ type: Number }) totalTileCount = -1;
  @property({ type: String }) libraryFilter = '';
  @property({ type: String }) librarySort: 'recent' | 'title' | 'progress' = 'recent';
  @property({ type: String }) libraryView: LibraryView = 'grid';
  @property({ type: String }) libraryCategory = '';
  @property({ type: String }) libraryStatus: LibraryStatus = 'all';
  @property({ type: Boolean }) libraryOnlyNotes = false;
  @property({ type: Number }) booksWithNotesCount = 0;
  @property({ attribute: false }) statusCounts: Record<LibraryStatus, number> = {
    all: 0,
    'in-progress': 0,
    unread: 0,
    done: 0,
  };
  @property({ attribute: false }) continueTile: WelcomeBookTile | null = null;
  @property({ type: Array }) categories: string[] = [];
  @property({ type: String }) appVersion = '0.0.0';

  @state() private currentLang = store.customization.language;
  @state() private surface: SurfaceId = 'klein';
  @state() private morph = 0.42;
  @state() private wireframe = false;
  @state() private paused = false;
  @state() private isDragging = false;
  @state() private osTab: OsTab = ViewerWebWelcome.detectDefaultOs();
  @state() private copiedId = '';
  @state() private legalModal: '' | 'privacy' | 'terms' = '';

  private canvasRef = createRef<HTMLCanvasElement>();
  private wrapRef = createRef<HTMLDivElement>();
  private installSectionRef = createRef<HTMLElement>();
  private zipInputRef = createRef<HTMLInputElement>();

  private unsubscribe?: () => void;
  private resizeObserver?: ResizeObserver;
  private themeObserver?: MutationObserver;
  private rafId = 0;
  private lastTick = 0;
  private phase = 0.3;
  private rotX = 0.58;
  private rotY = 0.42;
  private dragStartX = 0;
  private dragStartY = 0;
  private dragBaseRotX = 0;
  private dragBaseRotY = 0;
  private prefersReducedMotion = false;

  private palette: PaletteColors = {
    accentRgb: [99, 102, 241],
    infoRgb: [56, 189, 248],
    borderCss: 'rgba(148, 163, 184, 0.28)',
    bgCss: 'transparent',
  };

  static styles = [styles];

  private static detectDefaultOs(): OsTab {
    if (typeof navigator === 'undefined') return 'windows';
    const ua = navigator.userAgent.toLowerCase();
    if (ua.includes('mac')) return 'macos';
    if (ua.includes('linux')) return 'linux';
    return 'windows';
  }

  connectedCallback() {
    super.connectedCallback();
    this.currentLang = store.customization.language;
    this.unsubscribe = store.subscribe(() => {
      this.currentLang = store.customization.language;
      this.syncPalette();
      this.drawFrame();
    });
    if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
      const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
      this.prefersReducedMotion = mq.matches;
      if (mq.matches) this.paused = true;
    }
    if (typeof MutationObserver !== 'undefined' && typeof document !== 'undefined') {
      this.themeObserver = new MutationObserver(() => {
        this.syncPalette();
        this.drawFrame();
      });
      this.themeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['data-theme', 'style', 'class'],
      });
    }
  }

  firstUpdated() {
    this.syncPalette();
    this.setupCanvasObservers();
    this.startLoop();
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    if (this.unsubscribe) this.unsubscribe();
    if (this.resizeObserver) this.resizeObserver.disconnect();
    if (this.themeObserver) this.themeObserver.disconnect();
    if (this.rafId) cancelAnimationFrame(this.rafId);
    this.rafId = 0;
  }

  private get t() {
    return getTranslation(this.currentLang);
  }

  private syncPalette() {
    if (typeof getComputedStyle === 'undefined') return;
    const cs = getComputedStyle(this);
    const accent = cs.getPropertyValue('--accent-primary') || '#6366f1';
    const info = cs.getPropertyValue('--color-info') || '#38bdf8';
    const border = cs.getPropertyValue('--border-strong') || '#475569';
    this.palette = {
      accentRgb: parseCssColorToRgb(accent, [99, 102, 241]),
      infoRgb: parseCssColorToRgb(info, [56, 189, 248]),
      borderCss: border.trim() || '#475569',
      bgCss: cs.getPropertyValue('--bg-canvas').trim() || '#090d16',
    };
  }

  private setupCanvasObservers() {
    const wrap = this.wrapRef.value;
    if (!wrap) return;
    if (typeof ResizeObserver !== 'undefined') {
      this.resizeObserver = new ResizeObserver(() => {
        this.resizeCanvas();
        this.drawFrame();
      });
      this.resizeObserver.observe(wrap);
    }
    this.resizeCanvas();
    this.drawFrame();
  }

  private resizeCanvas() {
    const canvas = this.canvasRef.value;
    const wrap = this.wrapRef.value;
    if (!canvas || !wrap) return;
    const rect = wrap.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(1, Math.floor(rect.width * dpr));
    const h = Math.max(1, Math.floor(rect.height * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
  }

  private startLoop() {
    if (this.rafId) cancelAnimationFrame(this.rafId);
    const step = (now: number) => {
      if (!this.lastTick) this.lastTick = now;
      const dt = Math.min(0.05, (now - this.lastTick) / 1000);
      this.lastTick = now;

      if (!this.paused && !this.isDragging) {
        this.rotY += dt * 0.42;
        this.phase += dt * 0.95;
      }
      this.drawFrame();
      this.rafId = requestAnimationFrame(step);
    };
    this.rafId = requestAnimationFrame(step);
  }

  private drawFrame() {
    const canvas = this.canvasRef.value;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    if (w < 4 || h < 4) return;
    ctx.clearRect(0, 0, w, h);

    const uSegs = this.surface === 'enneper' ? 24 : 30;
    const vSegs = this.surface === 'mobius' ? 12 : this.surface === 'enneper' ? 24 : 18;
    const uMax = Math.PI * 2;
    const vMax = this.surface === 'mobius' ? 1 : Math.PI * 2;

    const cosX = Math.cos(this.rotX);
    const sinX = Math.sin(this.rotX);
    const cosY = Math.cos(this.rotY);
    const sinY = Math.sin(this.rotY);

    const minDim = Math.min(w, h);
    const scale = minDim * 0.48;
    const camDist = 3.8;
    const cx = w * 0.5;
    const cy = h * 0.5;

    const grid: ProjectedVertex[][] = [];
    for (let i = 0; i <= uSegs; i++) {
      const u = (i / uSegs) * uMax;
      const row: ProjectedVertex[] = [];
      for (let j = 0; j <= vSegs; j++) {
        const v = (j / vSegs) * vMax;
        const p = evalSurface(this.surface, u, v, this.morph, this.phase);
        // Rotate around Y then X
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

        // Cross product normal for directional lighting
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
        // Directional light vector (-0.4, 0.55, 0.72)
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

    const [ar, ag, ab] = this.palette.accentRgb;
    const [ir, ig, ib] = this.palette.infoRgb;

    for (const q of quads) {
      ctx.beginPath();
      ctx.moveTo(q.p0.x, q.p0.y);
      ctx.lineTo(q.p1.x, q.p1.y);
      ctx.lineTo(q.p2.x, q.p2.y);
      ctx.lineTo(q.p3.x, q.p3.y);
      ctx.closePath();

      const mix = 0.5 + 0.5 * Math.sin(q.uNorm * Math.PI * 2 + this.phase * 0.35);
      const r = Math.round((ar * (1 - mix) + ir * mix) * q.light);
      const g = Math.round((ag * (1 - mix) + ig * mix) * q.light);
      const b = Math.round((ab * (1 - mix) + ib * mix) * q.light);

      if (this.wireframe) {
        ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, 0.85)`;
        ctx.lineWidth = Math.max(0.9, (window.devicePixelRatio || 1) * 0.8);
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

  private onPointerDown(e: PointerEvent) {
    if (e.button !== 0) return;
    this.isDragging = true;
    this.dragStartX = e.clientX;
    this.dragStartY = e.clientY;
    this.dragBaseRotX = this.rotX;
    this.dragBaseRotY = this.rotY;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  }

  private onPointerMove(e: PointerEvent) {
    if (!this.isDragging) return;
    const dx = e.clientX - this.dragStartX;
    const dy = e.clientY - this.dragStartY;
    this.rotY = this.dragBaseRotY + dx * 0.0085;
    this.rotX = Math.max(-1.45, Math.min(1.45, this.dragBaseRotX + dy * 0.0085));
    this.drawFrame();
  }

  private onPointerUp(e: PointerEvent) {
    if (!this.isDragging) return;
    this.isDragging = false;
    try {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // ignore if capture was already released
    }
  }

  private resetCamera() {
    this.rotX = 0.58;
    this.rotY = 0.42;
    this.phase = 0.3;
    this.morph = 0.42;
    this.drawFrame();
  }

  private scrollToInstall() {
    this.installSectionRef.value?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  private async copyCommand(id: string, cmd: string) {
    try {
      await navigator.clipboard.writeText(cmd);
      this.copiedId = id;
      setTimeout(() => {
        if (this.copiedId === id) this.copiedId = '';
      }, 1800);
    } catch {
      // clipboard unavailable
    }
  }

  private emitOpenLibrary() {
    this.dispatchEvent(new CustomEvent('open-library', { bubbles: true, composed: true }));
  }

  private emitNewFile() {
    this.dispatchEvent(new CustomEvent('new-file', { bubbles: true, composed: true }));
  }

  private emitOpenReadingArea() {
    this.dispatchEvent(new CustomEvent('open-reading-area', { bubbles: true, composed: true }));
  }

  private emitUploadZip(file: File | null | undefined) {
    if (!file) return;
    this.dispatchEvent(
      new CustomEvent<{ file: File }>('upload-zip', {
        detail: { file },
        bubbles: true,
        composed: true,
      })
    );
  }

  private surfaceMetaLabel(): string {
    const wl = this.t.webLibrary;
    switch (this.surface) {
      case 'klein':
        return wl.surfaceKleinMeta;
      case 'mobius':
        return wl.surfaceMobiusMeta;
      case 'torusWave':
        return wl.surfaceTorusKnotMeta;
      case 'enneper':
        return wl.surfaceEnneperMeta;
    }
  }

  private surfaceTitleLabel(): string {
    const wl = this.t.webLibrary;
    switch (this.surface) {
      case 'klein':
        return wl.surfaceKlein;
      case 'mobius':
        return wl.surfaceMobius;
      case 'torusWave':
        return wl.surfaceTorusKnot;
      case 'enneper':
        return wl.surfaceEnneper;
    }
  }

  private renderHero() {
    const wl = this.t.webLibrary;
    const surfaces: Array<{ id: SurfaceId; label: string }> = [
      { id: 'klein', label: wl.surfaceKlein },
      { id: 'mobius', label: wl.surfaceMobius },
      { id: 'torusWave', label: wl.surfaceTorusKnot },
      { id: 'enneper', label: wl.surfaceEnneper },
    ];

    return html`
      <section class="hero" aria-label="${wl.heroKicker}">
        <div class="hero-copy">
          <span class="hero-kicker">${wl.heroKicker}</span>
          <h1 class="hero-title">${wl.heroTitle}</h1>
          <p class="hero-subtitle">${wl.heroSubtitle}</p>

          <div class="hero-actions">
            <app-button
              variant="primary"
              size="lg"
              data-open-library-cta
              @click="${() => this.emitOpenLibrary()}"
            >
              ${iconBookOpen(16)}
              <span>${wl.openBookCta}</span>
            </app-button>

            <app-button
              variant="outline"
              size="lg"
              @click="${() => this.emitNewFile()}"
            >
              ${iconFilePlus(16)}
              <span>${this.t.viewer.newFile}</span>
            </app-button>

            <app-button
              variant="outline"
              size="lg"
              @click="${() => this.scrollToInstall()}"
            >
              ${iconDownload(16)}
              <span>${wl.installCta}</span>
            </app-button>
          </div>

          <div class="hero-note">
            ${iconShieldCheck(15)}
            <span>${wl.heroNote}</span>
          </div>
        </div>

        <div class="topo-stage">
          <div class="topo-head">
            <div class="topo-title-group">
              <span class="topo-kicker">${wl.topoKicker}</span>
              <span class="topo-name">${this.surfaceTitleLabel()}</span>
            </div>
            <div class="topo-head-actions">
              <button
                type="button"
                class="icon-ctrl ${this.wireframe ? 'is-active' : ''}"
                @click="${() => {
                  this.wireframe = !this.wireframe;
                  this.drawFrame();
                }}"
              >
                ${this.wireframe ? wl.topoShaded : wl.topoWireframe}
              </button>
              <button
                type="button"
                class="icon-ctrl"
                title="${this.paused ? wl.topoPlay : wl.topoPause}"
                @click="${() => {
                  this.paused = !this.paused;
                }}"
              >
                ${this.paused ? iconPlay(13) : iconPause(13)}
              </button>
              <button
                type="button"
                class="icon-ctrl"
                title="${wl.topoReset}"
                @click="${() => this.resetCamera()}"
              >
                ${iconRefreshCw(13)}
              </button>
            </div>
          </div>

          <div
            class="topo-canvas-wrap ${this.isDragging ? 'is-dragging' : ''}"
            ${ref(this.wrapRef)}
            @pointerdown="${this.onPointerDown}"
            @pointermove="${this.onPointerMove}"
            @pointerup="${this.onPointerUp}"
            @pointercancel="${this.onPointerUp}"
          >
            <canvas class="topo-canvas" ${ref(this.canvasRef)} aria-label="${wl.topoTitle}"></canvas>
          </div>

          <div class="topo-controls">
            <div class="topo-surface-tabs" role="tablist" aria-label="${wl.topoTitle}">
              ${surfaces.map(
                (s) => html`
                  <button
                    type="button"
                    role="tab"
                    aria-selected="${this.surface === s.id}"
                    class="surface-tab ${this.surface === s.id ? 'is-active' : ''}"
                    @click="${() => {
                      this.surface = s.id;
                      this.drawFrame();
                    }}"
                  >
                    ${s.label}
                  </button>
                `
              )}
            </div>

            <div class="topo-param-row">
              <label class="topo-param-label" for="topo-morph-range">${wl.topoMorphLabel}</label>
              <input
                id="topo-morph-range"
                type="range"
                class="topo-slider"
                min="0"
                max="1"
                step="0.01"
                .value="${String(this.morph)}"
                @input="${(e: Event) => {
                  this.morph = Number((e.target as HTMLInputElement).value);
                  this.drawFrame();
                }}"
              />
              <span class="topo-param-val">${this.morph.toFixed(2)}</span>
            </div>

            <div class="topo-meta-line">
              <span class="topo-invariant">${this.surfaceMetaLabel()}</span>
              <span>${wl.topoDragHint}</span>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  private renderShelf() {
    const t = this.t;
    const wl = t.webLibrary;
    const hasBooks = (this.totalTileCount >= 0 ? this.totalTileCount : this.tiles.length) > 0;
    const relativeLabels = { today: t.library.openedToday, yesterday: t.library.openedYesterday };
    const statusItems: Array<{ key: LibraryStatus; label: string }> = [
      { key: 'all', label: t.library.statusAll },
      { key: 'in-progress', label: t.library.statusInProgress },
      { key: 'unread', label: t.library.statusUnread },
      { key: 'done', label: t.library.statusDone },
    ];
    const hasActiveFilters = Boolean(
      this.libraryFilter.trim() || this.libraryCategory || this.libraryStatus !== 'all' || this.libraryOnlyNotes
    );
    const cont = this.continueTile;
    const contPct = cont
      ? cont.progressPct ?? (cont.chapters ? Math.round((cont.doneChapters / cont.chapters) * 100) : 0)
      : 0;

    return html`
      <section class="section-block" aria-labelledby="shelf-heading">
        <div class="section-head">
          <div>
            <h2 id="shelf-heading" class="section-title">${wl.shelfTitle}</h2>
            <p class="section-sub">${wl.shelfHint}</p>
          </div>
          <div class="shelf-head-actions">
            <input
              type="file"
              accept=".zip,application/zip"
              hidden
              ${ref(this.zipInputRef)}
              @change="${(e: Event) => {
                const input = e.target as HTMLInputElement;
                const file = input.files?.[0];
                input.value = '';
                this.emitUploadZip(file);
              }}"
            />
            <app-button
              size="sm"
              variant="outline"
              @click="${() => this.emitNewFile()}"
            >
              ${iconFilePlus(14)}
              <span>${t.viewer.newFile}</span>
            </app-button>
            <app-button
              size="sm"
              variant="outline"
              @click="${() => this.emitOpenReadingArea()}"
            >
              ${iconBookOpen(14)}
              <span>${t.viewer.readingArea}</span>
            </app-button>
            ${hasBooks
              ? html`
                  <app-button
                    size="sm"
                    variant="outline"
                    @click="${() => this.zipInputRef.value?.click()}"
                  >
                    ${iconUpload(14)}
                    <span>${wl.uploadZipCta}</span>
                  </app-button>
                  <app-button size="sm" variant="primary" @click="${() => this.emitOpenLibrary()}">
                    ${iconBookOpen(14)}
                    <span>${wl.openBookCta}</span>
                  </app-button>
                `
              : nothing}
          </div>
        </div>

        ${hasBooks
          ? html`
              ${cont
                ? html`
                    <div class="continue-banner" aria-label="${t.library.continueReading}">
                      ${cont.cover
                        ? html`
                            <button
                              type="button"
                              class="continue-cover"
                              style="background-image: url(${cont.cover})"
                              aria-label="${t.library.zoomCover}"
                              title="${t.library.zoomCover}"
                              @click="${() =>
                                this.dispatchEvent(
                                  new CustomEvent('preview-cover', {
                                    detail: { src: cont.cover, alt: cont.title },
                                    bubbles: true,
                                    composed: true,
                                  })
                                )}"
                            >
                              <span class="continue-cover-zoom" aria-hidden="true">${iconZoomIn(14)}</span>
                            </button>
                          `
                        : html`
                            <span class="continue-cover is-monogram" aria-hidden="true">
                              ${cont.title.trim().slice(0, 2).toUpperCase() || 'MT'}
                            </span>
                          `}
                      <div class="continue-body">
                        <div class="continue-kicker">
                          ${iconBookOpen(13)}
                          <span>${t.library.continueReading}</span>
                          ${cont.lastOpenedAt && cont.lastOpenedAt > 0
                            ? html`<span class="continue-time">· ${formatRelativeOpened(cont.lastOpenedAt, this.currentLang, relativeLabels)}</span>`
                            : nothing}
                        </div>
                        <div class="continue-title">${cont.title}</div>
                        ${cont.lastChapterLabel
                          ? html`<div class="continue-chapter" title="${cont.lastChapterLabel}">${cont.lastChapterLabel}</div>`
                          : cont.meta.authors?.length
                            ? html`<div class="continue-chapter">${cont.meta.authors.join(', ')}</div>`
                            : nothing}
                        ${cont.chapters > 0
                          ? html`
                              <div class="continue-progress">
                                <div class="shelf-progress-track">
                                  <div class="shelf-progress-fill" style="width: ${contPct}%;"></div>
                                </div>
                                <span class="continue-progress-label">
                                  ${t.library.tileProgress
                                    .replace('{done}', String(cont.doneChapters))
                                    .replace('{total}', String(cont.chapters))} · ${contPct}%
                                </span>
                              </div>
                            `
                          : nothing}
                      </div>
                      <app-button
                        class="continue-cta"
                        size="sm"
                        variant="primary"
                        @click="${() =>
                          this.dispatchEvent(
                            new CustomEvent('open-book', {
                              detail: { root: cont.root },
                              bubbles: true,
                              composed: true,
                            })
                          )}"
                      >
                        <span>${t.library.continueBtn}</span>
                        ${iconArrowRight(14)}
                      </app-button>
                    </div>
                  `
                : nothing}

              <div class="shelf-toolbar">
                <div class="shelf-search">
                  <app-input
                    size="sm"
                    .value="${this.libraryFilter}"
                    placeholder="${t.library.searchPlaceholder}"
                    @change="${(e: CustomEvent<InputChangeDetail>) =>
                      this.dispatchEvent(
                        new CustomEvent('filter-change', {
                          detail: { value: e.detail.value },
                          bubbles: true,
                          composed: true,
                        })
                      )}"
                  ></app-input>
                </div>

                <div class="shelf-controls">
                  ${(
                    [
                      { key: 'recent', label: t.library.sortRecent },
                      { key: 'title', label: t.library.sortTitle },
                      { key: 'progress', label: t.library.sortProgress },
                    ] as const
                  ).map(
                    (s) => html`
                      <button
                        type="button"
                        class="seg-btn ${this.librarySort === s.key ? 'is-active' : ''}"
                        @click="${() =>
                          this.dispatchEvent(
                            new CustomEvent('sort-change', {
                              detail: { sort: s.key },
                              bubbles: true,
                              composed: true,
                            })
                          )}"
                      >
                        ${s.label}
                      </button>
                    `
                  )}
                  <span class="shelf-view-divider" aria-hidden="true"></span>
                  <button
                    type="button"
                    class="seg-btn seg-icon-btn ${this.libraryView === 'grid' ? 'is-active' : ''}"
                    aria-pressed="${this.libraryView === 'grid' ? 'true' : 'false'}"
                    aria-label="${t.library.viewGrid}"
                    title="${t.library.viewGrid}"
                    @click="${() =>
                      this.dispatchEvent(
                        new CustomEvent('view-change', {
                          detail: { view: 'grid' },
                          bubbles: true,
                          composed: true,
                        })
                      )}"
                  >
                    ${iconGrid(14)}
                  </button>
                  <button
                    type="button"
                    class="seg-btn seg-icon-btn ${this.libraryView === 'list' ? 'is-active' : ''}"
                    aria-pressed="${this.libraryView === 'list' ? 'true' : 'false'}"
                    aria-label="${t.library.viewList}"
                    title="${t.library.viewList}"
                    @click="${() =>
                      this.dispatchEvent(
                        new CustomEvent('view-change', {
                          detail: { view: 'list' },
                          bubbles: true,
                          composed: true,
                        })
                      )}"
                  >
                    ${iconList(14)}
                  </button>
                </div>
              </div>

              <div class="shelf-filters-row">
                <div class="shelf-categories" role="group" aria-label="${t.library.statusLabel}">
                  ${statusItems.map(
                    (item) => html`
                      <button
                        type="button"
                        class="seg-btn ${this.libraryStatus === item.key ? 'is-active' : ''}"
                        aria-pressed="${this.libraryStatus === item.key ? 'true' : 'false'}"
                        @click="${() =>
                          this.dispatchEvent(
                            new CustomEvent('status-change', {
                              detail: { status: item.key },
                              bubbles: true,
                              composed: true,
                            })
                          )}"
                      >
                        <span>${item.label}</span>
                        <span class="seg-count">${this.statusCounts[item.key] ?? 0}</span>
                      </button>
                    `
                  )}
                </div>

                ${this.categories.length >= 2
                  ? html`
                      <div class="shelf-categories" role="group" aria-label="${t.library.categoriesLabel}">
                        <button
                          type="button"
                          class="seg-btn ${this.libraryCategory === '' ? 'is-active' : ''}"
                          aria-pressed="${this.libraryCategory === '' ? 'true' : 'false'}"
                          @click="${() =>
                            this.dispatchEvent(
                              new CustomEvent('category-change', {
                                detail: { category: '' },
                                bubbles: true,
                                composed: true,
                              })
                            )}"
                        >
                          ${t.library.allCategories}
                        </button>
                        ${this.categories.map(
                          (cat) => html`
                            <button
                              type="button"
                              class="seg-btn ${this.libraryCategory === cat ? 'is-active' : ''}"
                              aria-pressed="${this.libraryCategory === cat ? 'true' : 'false'}"
                              @click="${() =>
                                this.dispatchEvent(
                                  new CustomEvent('category-change', {
                                    detail: { category: cat },
                                    bubbles: true,
                                    composed: true,
                                  })
                                )}"
                            >
                              ${cat}
                            </button>
                          `
                        )}
                      </div>
                    `
                  : nothing}

                <button
                  type="button"
                  class="seg-btn seg-notes-btn ${this.libraryOnlyNotes ? 'is-active' : ''}"
                  aria-pressed="${this.libraryOnlyNotes ? 'true' : 'false'}"
                  @click="${() =>
                    this.dispatchEvent(
                      new CustomEvent('notes-filter-toggle', { bubbles: true, composed: true })
                    )}"
                >
                  ${iconBookmark(12)}
                  <span>${t.library.withNotes}</span>
                  <span class="seg-count">${this.booksWithNotesCount}</span>
                </button>
              </div>

              ${this.tiles.length > 0
                ? this.libraryView === 'list'
                  ? html`
                      <div class="shelf-list">
                        ${this.tiles.map((tile) => {
                          const pct = tile.progressPct ?? (tile.chapters ? Math.round((tile.doneChapters / tile.chapters) * 100) : 0);
                          const initials = tile.title.trim().slice(0, 2).toUpperCase() || 'MT';
                          const isDone = tile.chapters > 0 && tile.doneChapters >= tile.chapters;
                          const relOpened = formatRelativeOpened(tile.lastOpenedAt ?? 0, this.currentLang, relativeLabels);
                          const pinLabel = tile.pinned ? t.library.unpinBook : t.library.pinBook;
                          return html`
                            <article class="shelf-row ${tile.pinned ? 'is-pinned' : ''} ${isDone ? 'is-done' : ''}">
                              ${tile.cover
                                ? html`
                                    <button
                                      type="button"
                                      class="shelf-row-cover"
                                      style="background-image: url(${tile.cover})"
                                      aria-label="${t.library.zoomCover}"
                                      title="${t.library.zoomCover}"
                                      @click="${(e: Event) => {
                                        e.stopPropagation();
                                        this.dispatchEvent(
                                          new CustomEvent('preview-cover', {
                                            detail: { src: tile.cover, alt: tile.title },
                                            bubbles: true,
                                            composed: true,
                                          })
                                        );
                                      }}"
                                    ></button>
                                  `
                                : html`<span class="shelf-row-cover is-monogram">${initials}</span>`}
                              <button
                                type="button"
                                class="shelf-row-main"
                                @click="${() =>
                                  this.dispatchEvent(
                                    new CustomEvent('open-book', {
                                      detail: { root: tile.root },
                                      bubbles: true,
                                      composed: true,
                                    })
                                  )}"
                              >
                                <span class="shelf-row-title-line">
                                  <span class="shelf-row-title">${tile.title}</span>
                                  ${tile.pinned
                                    ? html`<span class="shelf-pin-badge">${iconPin(10)}<span>${t.library.pinnedBadge}</span></span>`
                                    : nothing}
                                  ${isDone
                                    ? html`<span class="shelf-done-badge">${iconCheck(11)}<span>${t.library.completedBadge}</span></span>`
                                    : nothing}
                                </span>
                                <span class="shelf-row-sub">
                                  ${tile.meta.authors?.length
                                    ? html`<span>${tile.meta.authors.join(', ')}</span>`
                                    : tile.meta.subtitle
                                      ? html`<span>${tile.meta.subtitle}</span>`
                                      : nothing}
                                  ${tile.lastChapterLabel
                                    ? html`<span class="shelf-card-chapter">${tile.lastChapterLabel}</span>`
                                    : nothing}
                                </span>
                              </button>
                              <div class="shelf-row-stats">
                                <div class="shelf-row-progress">
                                  <div class="shelf-progress-track">
                                    <div class="shelf-progress-fill" style="width: ${pct}%;"></div>
                                  </div>
                                  <span class="shelf-card-meta">${pct}%</span>
                                </div>
                                <div class="shelf-row-meta">
                                  ${relOpened ? html`<span class="shelf-card-time">${relOpened}</span>` : nothing}
                                  ${(tile.bookmarkCount ?? 0) > 0
                                    ? html`<span
                                        class="shelf-stat"
                                        title="${t.library.bookmarksCount.replace('{n}', String(tile.bookmarkCount ?? 0))}"
                                      >${iconBookmark(11)}<span>${tile.bookmarkCount}</span></span>`
                                    : nothing}
                                  ${(tile.annotationCount ?? 0) > 0
                                    ? html`<span
                                        class="shelf-stat"
                                        title="${t.library.notesCount.replace('{n}', String(tile.annotationCount ?? 0))}"
                                      >${iconMessageSquare(11)}<span>${tile.annotationCount}</span></span>`
                                    : nothing}
                                </div>
                              </div>
                              <div class="shelf-row-actions">
                                <button
                                  type="button"
                                  class="shelf-icon-btn ${tile.pinned ? 'is-pinned' : ''}"
                                  title="${pinLabel}"
                                  aria-label="${pinLabel}"
                                  aria-pressed="${tile.pinned ? 'true' : 'false'}"
                                  @click="${(e: Event) => {
                                    e.stopPropagation();
                                    this.dispatchEvent(
                                      new CustomEvent('toggle-pin', {
                                        detail: { tile },
                                        bubbles: true,
                                        composed: true,
                                      })
                                    );
                                  }}"
                                >
                                  ${iconPin(14)}
                                </button>
                                <button
                                  type="button"
                                  class="shelf-icon-btn"
                                  title="${t.library.info}"
                                  @click="${(e: Event) => {
                                    e.stopPropagation();
                                    this.dispatchEvent(
                                      new CustomEvent('open-meta', {
                                        detail: { tile },
                                        bubbles: true,
                                        composed: true,
                                      })
                                    );
                                  }}"
                                >
                                  ${iconInfo(14)}
                                </button>
                                <button
                                  type="button"
                                  class="shelf-icon-btn is-danger"
                                  title="${t.library.remove}"
                                  @click="${(e: Event) => {
                                    e.stopPropagation();
                                    this.dispatchEvent(
                                      new CustomEvent('remove-tile', {
                                        detail: { tile },
                                        bubbles: true,
                                        composed: true,
                                      })
                                    );
                                  }}"
                                >
                                  ${iconTrash(14)}
                                </button>
                              </div>
                            </article>
                          `;
                        })}
                      </div>
                    `
                  : html`
                      <div class="shelf-grid">
                        ${this.tiles.map((tile) => {
                          const pct = tile.progressPct ?? (tile.chapters ? Math.round((tile.doneChapters / tile.chapters) * 100) : 0);
                          const initials = tile.title.trim().slice(0, 2).toUpperCase() || 'MT';
                          const isDone = tile.chapters > 0 && tile.doneChapters >= tile.chapters;
                          const relOpened = formatRelativeOpened(tile.lastOpenedAt ?? 0, this.currentLang, relativeLabels);
                          const pinLabel = tile.pinned ? t.library.unpinBook : t.library.pinBook;
                          return html`
                            <article
                              class="shelf-card ${tile.pinned ? 'is-pinned' : ''} ${isDone ? 'is-done' : ''}"
                              tabindex="0"
                              @click="${() =>
                                this.dispatchEvent(
                                  new CustomEvent('open-book', {
                                    detail: { root: tile.root },
                                    bubbles: true,
                                    composed: true,
                                  })
                                )}"
                              @keydown="${(e: KeyboardEvent) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                  e.preventDefault();
                                  this.dispatchEvent(
                                    new CustomEvent('open-book', {
                                      detail: { root: tile.root },
                                      bubbles: true,
                                      composed: true,
                                    })
                                  );
                                }
                              }}"
                            >
                              <div class="shelf-cover">
                                ${tile.cover
                                  ? html`<img src="${tile.cover}" alt="${tile.title}" loading="lazy" />`
                                  : html`<span class="shelf-monogram">${initials}</span>`}
                                <div class="shelf-card-actions ${tile.pinned ? 'has-pinned' : ''}">
                                  <button
                                    type="button"
                                    class="shelf-icon-btn ${tile.pinned ? 'is-pinned' : ''}"
                                    title="${pinLabel}"
                                    aria-label="${pinLabel}"
                                    aria-pressed="${tile.pinned ? 'true' : 'false'}"
                                    @click="${(e: Event) => {
                                      e.stopPropagation();
                                      this.dispatchEvent(
                                        new CustomEvent('toggle-pin', {
                                          detail: { tile },
                                          bubbles: true,
                                          composed: true,
                                        })
                                      );
                                    }}"
                                  >
                                    ${iconPin(14)}
                                  </button>
                                  ${tile.cover
                                    ? html`
                                        <button
                                          type="button"
                                          class="shelf-icon-btn"
                                          title="${t.library.zoomCover}"
                                          aria-label="${t.library.zoomCover}"
                                          @click="${(e: Event) => {
                                            e.stopPropagation();
                                            this.dispatchEvent(
                                              new CustomEvent('preview-cover', {
                                                detail: { src: tile.cover, alt: tile.title },
                                                bubbles: true,
                                                composed: true,
                                              })
                                            );
                                          }}"
                                        >
                                          ${iconZoomIn(14)}
                                        </button>
                                      `
                                    : nothing}
                                  <button
                                    type="button"
                                    class="shelf-icon-btn"
                                    title="${t.library.info}"
                                    @click="${(e: Event) => {
                                      e.stopPropagation();
                                      this.dispatchEvent(
                                        new CustomEvent('open-meta', {
                                          detail: { tile },
                                          bubbles: true,
                                          composed: true,
                                        })
                                      );
                                    }}"
                                  >
                                    ${iconInfo(14)}
                                  </button>
                                  <button
                                    type="button"
                                    class="shelf-icon-btn is-danger"
                                    title="${t.library.remove}"
                                    @click="${(e: Event) => {
                                      e.stopPropagation();
                                      this.dispatchEvent(
                                        new CustomEvent('remove-tile', {
                                          detail: { tile },
                                          bubbles: true,
                                          composed: true,
                                        })
                                      );
                                    }}"
                                  >
                                    ${iconTrash(14)}
                                  </button>
                                </div>
                              </div>

                              <div class="shelf-card-body">
                                <h3 class="shelf-card-title">${tile.title}</h3>
                                ${tile.meta.authors?.length
                                  ? html`<p class="shelf-card-sub">${tile.meta.authors.join(', ')}</p>`
                                  : tile.meta.subtitle
                                    ? html`<p class="shelf-card-sub">${tile.meta.subtitle}</p>`
                                    : nothing}
                                ${tile.lastChapterLabel
                                  ? html`<p class="shelf-card-chapter" title="${tile.lastChapterLabel}">${tile.lastChapterLabel}</p>`
                                  : nothing}

                                <div class="shelf-card-meta-row">
                                  <span class="shelf-card-meta">
                                    ${t.library.tileProgress.replace('{done}', String(tile.doneChapters)).replace('{total}', String(tile.chapters))} · ${pct}%
                                  </span>
                                  ${isDone
                                    ? html`<span class="shelf-done-badge">${iconCheck(11)}<span>${t.library.completedBadge}</span></span>`
                                    : relOpened
                                      ? html`<span class="shelf-card-time">${relOpened}</span>`
                                      : nothing}
                                </div>
                                ${(tile.bookmarkCount ?? 0) > 0 || (tile.annotationCount ?? 0) > 0
                                  ? html`
                                      <div class="shelf-card-notes">
                                        ${(tile.bookmarkCount ?? 0) > 0
                                          ? html`<span
                                              class="shelf-stat"
                                              title="${t.library.bookmarksCount.replace('{n}', String(tile.bookmarkCount ?? 0))}"
                                            >${iconBookmark(11)}<span>${tile.bookmarkCount}</span></span>`
                                          : nothing}
                                        ${(tile.annotationCount ?? 0) > 0
                                          ? html`<span
                                              class="shelf-stat"
                                              title="${t.library.notesCount.replace('{n}', String(tile.annotationCount ?? 0))}"
                                            >${iconMessageSquare(11)}<span>${tile.annotationCount}</span></span>`
                                          : nothing}
                                      </div>
                                    `
                                  : nothing}
                                <div class="shelf-progress-track">
                                  <div class="shelf-progress-fill" style="width: ${pct}%;"></div>
                                </div>
                              </div>
                            </article>
                          `;
                        })}
                      </div>
                    `
                : html`
                    <div class="shelf-empty">
                      <h3 class="shelf-empty-title">
                        ${this.libraryOnlyNotes && !this.libraryFilter.trim() && !this.libraryCategory && this.libraryStatus === 'all'
                          ? t.library.notesFilterEmpty
                          : this.libraryOnlyNotes || this.libraryStatus !== 'all' || (this.libraryCategory && this.libraryFilter.trim())
                            ? t.library.filterEmpty
                            : this.libraryCategory
                              ? t.library.categoryEmpty
                              : t.library.searchEmpty}
                      </h3>
                      ${hasActiveFilters
                        ? html`
                            <div class="shelf-empty-actions">
                              <app-button
                                variant="secondary"
                                size="sm"
                                @click="${() =>
                                  this.dispatchEvent(
                                    new CustomEvent('reset-filters', { bubbles: true, composed: true })
                                  )}"
                              >
                                ${iconRotateCcw(14)}
                                <span>${t.library.resetFilters}</span>
                              </app-button>
                            </div>
                          `
                        : nothing}
                    </div>
                  `}
            `
          : html`
              <div class="shelf-empty">
                <div class="shelf-empty-icon">${iconBookOpen(28)}</div>
                <h3 class="shelf-empty-title">${wl.shelfEmptyTitle}</h3>
                <p class="shelf-empty-hint">${wl.shelfEmptyHint}</p>
                <div class="shelf-empty-actions">
                  <app-button variant="primary" size="md" @click="${() => this.emitOpenLibrary()}">
                    ${iconBookOpen(15)}
                    <span>${wl.openBookCta}</span>
                  </app-button>
                  <app-button
                    variant="outline"
                    size="md"
                    @click="${() => this.zipInputRef.value?.click()}"
                  >
                    ${iconUpload(15)}
                    <span>${wl.uploadZipCta}</span>
                  </app-button>
                </div>
              </div>
            `}
      </section>
    `;
  }

  private renderFeatures() {
    const wl = this.t.webLibrary;
    const cards = [
      { icon: iconLayers(17), title: wl.featMathTitle, desc: wl.featMathDesc },
      { icon: iconCatalog(17), title: wl.featCatalogTitle, desc: wl.featCatalogDesc },
      { icon: iconFeather(17), title: wl.featNotesTitle, desc: wl.featNotesDesc },
      { icon: iconShieldCheck(17), title: wl.featOfflineTitle, desc: wl.featOfflineDesc },
    ];

    return html`
      <section class="section-block" aria-labelledby="features-heading">
        <div class="section-head">
          <div>
            <h2 id="features-heading" class="section-title">${wl.featuresTitle}</h2>
            <p class="section-sub">${wl.featuresSubtitle}</p>
          </div>
        </div>

        <div class="features-grid">
          ${cards.map(
            (card) => html`
              <article class="feature-card">
                <div class="feature-icon">${card.icon}</div>
                <h3 class="feature-title">${card.title}</h3>
                <p class="feature-desc">${card.desc}</p>
              </article>
            `
          )}
        </div>
      </section>
    `;
  }

  private installCommandForTab(): { id: string; steps: string[]; command: string } {
    const wl = this.t.webLibrary;
    switch (this.osTab) {
      case 'windows':
        return {
          id: 'cmd-win',
          steps: [wl.winStep1, wl.winStep2],
          command: 'gh release download --repo dmitrykolchev/matan --pattern "*.msi"',
        };
      case 'macos':
        return {
          id: 'cmd-mac',
          steps: [wl.macStep1, wl.macStep2],
          command: 'xattr -dr com.apple.quarantine "/Applications/Matan Viewer.app"',
        };
      case 'linux':
        return {
          id: 'cmd-linux',
          steps: [wl.linuxStep1, wl.linuxStep2],
          command: 'chmod +x Matan*.AppImage && ./Matan*.AppImage',
        };
      case 'source':
        return {
          id: 'cmd-source',
          steps: [wl.sourceStep1],
          command:
            'git clone https://github.com/dmitrykolchev/matan.git && cd matan && npm --prefix viewer install && npm --prefix viewer run tauri build',
        };
    }
  }

  private renderInstallSection() {
    const wl = this.t.webLibrary;
    const osTabs: Array<{ id: OsTab; label: string }> = [
      { id: 'windows', label: wl.osWindows },
      { id: 'macos', label: wl.osMacos },
      { id: 'linux', label: wl.osLinux },
      { id: 'source', label: wl.osSource },
    ];
    const current = this.installCommandForTab();
    const verifyCmd = 'gh attestation verify Matan*.msi --repo dmitrykolchev/matan';
    const versionLabel =
      this.appVersion && this.appVersion !== '0.0.0'
        ? `v${this.appVersion} · ${wl.installReleasesBtn}`
        : wl.installReleasesBtn;

    return html`
      <section
        id="install-desktop"
        class="section-block"
        ${ref(this.installSectionRef)}
        aria-labelledby="install-heading"
      >
        <div class="section-head">
          <div>
            <h2 id="install-heading" class="section-title">${wl.installTitle}</h2>
            <p class="section-sub">${wl.installSubtitle}</p>
          </div>
          <a
            class="release-link"
            href="${RELEASES_URL}"
            target="_blank"
            rel="noopener noreferrer"
          >
            ${iconDownload(15)}
            <span>${versionLabel}</span>
            ${iconArrowUpRight(14)}
          </a>
        </div>

        <div class="install-card">
          <div class="install-top">
            <div class="install-tabs" role="tablist">
              ${osTabs.map(
                (tab) => html`
                  <button
                    type="button"
                    role="tab"
                    aria-selected="${this.osTab === tab.id}"
                    class="seg-btn ${this.osTab === tab.id ? 'is-active' : ''}"
                    @click="${() => {
                      this.osTab = tab.id;
                    }}"
                  >
                    ${tab.label}
                  </button>
                `
              )}
            </div>
          </div>

          <ol class="install-steps">
            ${current.steps.map((s) => html`<li>${s}</li>`)}
          </ol>

          <div class="code-block-wrap">
            <pre class="code-block"><code>${current.command}</code></pre>
            <button
              type="button"
              class="copy-btn"
              @click="${() => void this.copyCommand(current.id, current.command)}"
            >
              ${this.copiedId === current.id ? iconCheck(13) : iconCopy(13)}
              <span>${this.copiedId === current.id ? wl.copiedCmd : wl.copyCmd}</span>
            </button>
          </div>

          <div class="verify-box">
            <span class="verify-label">
              ${iconShieldCheck(14)}
              <span>${wl.verifyTitle}</span>
            </span>
            <div class="code-block-wrap">
              <pre class="code-block"><code>${verifyCmd}</code></pre>
              <button
                type="button"
                class="copy-btn"
                @click="${() => void this.copyCommand('verify', verifyCmd)}"
              >
                ${this.copiedId === 'verify' ? iconCheck(13) : iconCopy(13)}
                <span>${this.copiedId === 'verify' ? wl.copiedCmd : wl.copyCmd}</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  private renderFooter() {
    const t = this.t;
    const wl = t.webLibrary;
    const versionBadge =
      this.appVersion && this.appVersion !== '0.0.0' ? `v${this.appVersion}` : wl.modeBadge;

    return html`
      <footer class="welcome-footer">
        <div class="footer-grid">
          <div class="footer-brand">
            <div class="footer-brand-head">
              <span class="footer-brand-name">${t.viewer.appName}</span>
              <span class="footer-version">${versionBadge}</span>
            </div>
            <p class="footer-tagline">${wl.footerTagline}</p>
            <p class="footer-copyright">
              ${wl.footerCopyright} · ${wl.footerAllRights}
            </p>
          </div>

          <div class="footer-col">
            <h3 class="footer-col-title">${wl.footerProjectHeading}</h3>
            <ul class="footer-links">
              <li>
                <a class="footer-link" href="${REPO_URL}" target="_blank" rel="noopener noreferrer">
                  ${iconGithub(14)}
                  <span>${wl.footerLinkSource}</span>
                  ${iconArrowUpRight(12)}
                </a>
              </li>
              <li>
                <a class="footer-link" href="${RELEASES_URL}" target="_blank" rel="noopener noreferrer">
                  ${iconDownload(14)}
                  <span>${wl.footerLinkReleases}</span>
                  ${iconArrowUpRight(12)}
                </a>
              </li>
              <li>
                <a class="footer-link" href="${DOCS_URL}" target="_blank" rel="noopener noreferrer">
                  ${iconBookOpen(14)}
                  <span>${wl.footerLinkDocs}</span>
                  ${iconArrowUpRight(12)}
                </a>
              </li>
              <li>
                <a class="footer-link" href="${ISSUES_URL}" target="_blank" rel="noopener noreferrer">
                  ${iconInfo(14)}
                  <span>${wl.footerLinkIssues}</span>
                  ${iconArrowUpRight(12)}
                </a>
              </li>
            </ul>
          </div>

          <div class="footer-col">
            <h3 class="footer-col-title">${wl.footerLegalHeading}</h3>
            <ul class="footer-links">
              <li>
                <button
                  type="button"
                  class="footer-text-btn"
                  @click="${() => (this.legalModal = 'privacy')}"
                >
                  ${iconLock(14)}
                  <span>${wl.footerLinkPrivacy}</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  class="footer-text-btn"
                  @click="${() => (this.legalModal = 'terms')}"
                >
                  ${iconFileText(14)}
                  <span>${wl.footerLinkTerms}</span>
                </button>
              </li>
              <li>
                <a class="footer-link" href="${LICENSE_URL}" target="_blank" rel="noopener noreferrer">
                  ${iconShieldCheck(14)}
                  <span>${wl.footerLinkLicense}</span>
                  ${iconArrowUpRight(12)}
                </a>
              </li>
              <li>
                <a class="footer-link" href="${PRIVACY_URL}" target="_blank" rel="noopener noreferrer">
                  ${iconGithub(14)}
                  <span>${wl.footerLinkPrivacyDoc}</span>
                  ${iconArrowUpRight(12)}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div class="footer-bottom">
          <span class="footer-privacy-note">
            ${iconShieldCheck(14)}
            <span>${wl.footerCopyright} · ${wl.footerNoCookies}</span>
          </span>

          <div class="footer-bottom-actions">
            <a
              class="footer-link-btn"
              href="${REPO_URL}"
              target="_blank"
              rel="noopener noreferrer"
            >
              ${iconGithub(14)}
              <span>GitHub</span>
            </a>
          </div>
        </div>
      </footer>
    `;
  }

  private renderLegalModal() {
    const wl = this.t.webLibrary;
    const isPrivacy = this.legalModal === 'privacy';
    const caption = isPrivacy ? wl.legalPrivacyTitle : wl.legalTermsTitle;
    const lead = isPrivacy ? wl.legalPrivacyLead : wl.legalTermsLead;
    const docUrl = isPrivacy ? PRIVACY_URL : LICENSE_URL;
    const sections = isPrivacy
      ? [
          { title: wl.legalPrivacyS1Title, body: wl.legalPrivacyS1Body },
          { title: wl.legalPrivacyS2Title, body: wl.legalPrivacyS2Body },
          { title: wl.legalPrivacyS3Title, body: wl.legalPrivacyS3Body },
        ]
      : [
          { title: wl.legalTermsS1Title, body: wl.legalTermsS1Body },
          { title: wl.legalTermsS2Title, body: wl.legalTermsS2Body },
        ];

    return html`
      <app-modal
        .open="${Boolean(this.legalModal)}"
        caption="${caption}"
        size="md"
        .headerIcon="${isPrivacy ? iconLock(16) : iconFileText(16)}"
        @close="${() => (this.legalModal = '')}"
      >
        <div class="legal-modal-body">
          <p class="legal-lead">${lead}</p>
          <div class="legal-sections">
            ${sections.map(
              (s) => html`
                <section class="legal-section">
                  <h4>${s.title}</h4>
                  <p>${s.body}</p>
                </section>
              `
            )}
          </div>
          <div class="legal-modal-footer">
            <a
              class="legal-doc-link"
              href="${docUrl}"
              target="_blank"
              rel="noopener noreferrer"
            >
              ${iconGithub(14)}
              <span>${wl.legalOpenGithubDoc}</span>
              ${iconArrowUpRight(13)}
            </a>
            <app-button variant="secondary" size="sm" @click="${() => (this.legalModal = '')}">
              ${this.t.common.close}
            </app-button>
          </div>
        </div>
      </app-modal>
    `;
  }

  render() {
    return html`
      <div class="web-welcome">
        ${this.renderHero()}
        ${this.renderShelf()}
        ${this.renderFeatures()}
        ${this.renderInstallSection()}
        ${this.renderFooter()}
      </div>
      ${this.renderLegalModal()}
    `;
  }
}
