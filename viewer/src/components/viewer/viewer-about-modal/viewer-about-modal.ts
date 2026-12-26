import { LitElement, html } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { createRef, ref, type Ref } from 'lit/directives/ref.js';
import { getTranslation } from '../../../i18n';
import type { SupportedLang } from '../../../types';
import {
  DEFAULT_TOPO_PALETTE,
  SURFACE_IDS,
  readTopoPalette,
  renderSurfaceFrame,
  type SurfaceId,
  type TopoPalette,
} from '../../../domain/topo-surfaces';
import {
  iconAlertTriangle,
  iconArrowUpRight,
  iconCheckCircle,
  iconDownload,
  iconGithub,
  iconInfo,
  iconRefreshCw,
} from '../../common/icons';
import '../../common/app-button/app-button';
import '../../common/app-modal/app-modal';
import styles from './viewer-about-modal.css';

export type AboutUpdateState = 'idle' | 'latest' | 'new' | 'fail';

const REPO_URL = 'https://github.com/dmitrykolchev/matan';
const RELEASES_URL = `${REPO_URL}/releases/latest`;
const ISSUES_URL = `${REPO_URL}/issues`;

interface SurfaceMeta {
  id: SurfaceId;
  rotX: number;
  rotY: number;
  phaseOffset: number;
  morph: number;
  speed: number;
}

const SURFACE_CONFIGS: SurfaceMeta[] = [
  { id: 'klein', rotX: 0.52, rotY: 0.38, phaseOffset: 0.25, morph: 0.42, speed: 0.34 },
  { id: 'mobius', rotX: 0.62, rotY: 0.72, phaseOffset: 1.15, morph: 0.45, speed: 0.28 },
  { id: 'torusWave', rotX: 0.58, rotY: 0.15, phaseOffset: 2.05, morph: 0.5, speed: 0.38 },
  { id: 'enneper', rotX: 0.48, rotY: 0.52, phaseOffset: 0.75, morph: 0.46, speed: 0.3 },
];

/**
 * About dialog: showcases the 4 mathematical surfaces from the web welcome
 * screen alongside software version metadata and in-place update checking.
 * No baseStyles: the app-modal portal copies this component's styles into the
 * portal shadow root (see viewer-update-modal.ts / viewer-shortcuts-modal.ts).
 */
@customElement('viewer-about-modal')
export class ViewerAboutModal extends LitElement {
  @property() lang: SupportedLang = 'ru';
  @property({ type: Boolean }) open = false;
  @property() appVersion = '0.0.0';
  @property() latestVersion = '';
  @property() updateState: AboutUpdateState = 'idle';
  @property({ type: Boolean }) updateChecking = false;
  @property({ type: Number }) updateCheckedAt = 0;
  @property({ type: Boolean }) webLibrary = false;

  @state() private wireframeMap: Partial<Record<SurfaceId, boolean>> = {};

  private canvasRefs: Record<SurfaceId, Ref<HTMLCanvasElement>> = {
    klein: createRef<HTMLCanvasElement>(),
    mobius: createRef<HTMLCanvasElement>(),
    torusWave: createRef<HTMLCanvasElement>(),
    enneper: createRef<HTMLCanvasElement>(),
  };

  private rafId = 0;
  private lastTick = 0;
  private elapsed = 0;
  private prefersReducedMotion = false;
  private themeObserver?: MutationObserver;
  private palette: TopoPalette = { ...DEFAULT_TOPO_PALETTE };

  static styles = styles;

  connectedCallback() {
    super.connectedCallback();
    if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
      this.prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    if (typeof MutationObserver !== 'undefined' && typeof document !== 'undefined') {
      this.themeObserver = new MutationObserver(() => {
        this.syncPalette();
        this.drawAll();
      });
      this.themeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['data-theme', 'style', 'class'],
      });
    }
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.stopLoop();
    if (this.themeObserver) {
      this.themeObserver.disconnect();
      this.themeObserver = undefined;
    }
  }

  protected updated(changed: Map<PropertyKey, unknown>) {
    if (changed.has('open')) {
      if (this.open) {
        this.syncPalette();
        requestAnimationFrame(() => {
          if (!this.open) return;
          this.syncPalette();
          this.resizeAll();
          this.drawAll();
          if (!this.prefersReducedMotion) {
            this.startLoop();
          }
        });
      } else {
        this.stopLoop();
      }
    } else if (changed.has('wireframeMap') && this.open) {
      this.drawAll();
    }
  }

  private emit(name: string, detail?: unknown) {
    this.dispatchEvent(new CustomEvent(name, { detail, bubbles: true, composed: true }));
  }

  private syncPalette() {
    this.palette = readTopoPalette(this);
  }

  private resizeAll() {
    if (typeof window === 'undefined') return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    for (const id of SURFACE_IDS) {
      const canvas = this.canvasRefs[id].value;
      if (!canvas) continue;
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(1, Math.floor((rect.width || 180) * dpr));
      const h = Math.max(1, Math.floor((rect.height || 112) * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    }
  }

  private drawAll() {
    const dpr = typeof window !== 'undefined' ? Math.min(window.devicePixelRatio || 1, 2) : 1;
    for (const cfg of SURFACE_CONFIGS) {
      const canvas = this.canvasRefs[cfg.id].value;
      if (!canvas) continue;
      const ctx = canvas.getContext?.('2d');
      if (!ctx) continue;
      renderSurfaceFrame(ctx, canvas.width, canvas.height, {
        surface: cfg.id,
        morph: cfg.morph,
        phase: cfg.phaseOffset + this.elapsed * 0.7,
        rotX: cfg.rotX,
        rotY: cfg.rotY + this.elapsed * cfg.speed,
        wireframe: Boolean(this.wireframeMap[cfg.id]),
        palette: this.palette,
        dpr,
        uSegsOverride: cfg.id === 'enneper' ? 18 : 24,
        vSegsOverride: cfg.id === 'mobius' ? 10 : cfg.id === 'enneper' ? 18 : 14,
        scaleFactor: 0.44,
      });
    }
  }

  private startLoop() {
    this.stopLoop();
    this.lastTick = 0;
    const step = (now: number) => {
      if (!this.open) {
        this.rafId = 0;
        return;
      }
      if (!this.lastTick) this.lastTick = now;
      const dt = Math.min(0.05, (now - this.lastTick) / 1000);
      this.lastTick = now;
      this.elapsed += dt;
      this.resizeAll();
      this.drawAll();
      this.rafId = requestAnimationFrame(step);
    };
    this.rafId = requestAnimationFrame(step);
  }

  private stopLoop() {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = 0;
    }
    this.lastTick = 0;
  }

  private toggleWireframe(id: SurfaceId) {
    this.wireframeMap = { ...this.wireframeMap, [id]: !this.wireframeMap[id] };
  }

  private surfaceLabels(id: SurfaceId): { name: string; meta: string } {
    const wl = getTranslation(this.lang).webLibrary;
    switch (id) {
      case 'klein':
        return { name: wl.surfaceKlein, meta: wl.surfaceKleinMeta };
      case 'mobius':
        return { name: wl.surfaceMobius, meta: wl.surfaceMobiusMeta };
      case 'torusWave':
        return { name: wl.surfaceTorusKnot, meta: wl.surfaceTorusKnotMeta };
      case 'enneper':
        return { name: wl.surfaceEnneper, meta: wl.surfaceEnneperMeta };
    }
  }

  private renderUpdateStatus() {
    const t = getTranslation(this.lang);
    const ab = t.about;
    if (this.updateChecking) {
      return {
        cls: 'is-checking',
        icon: iconRefreshCw(15),
        text: ab.updateChecking,
      };
    }
    if (this.webLibrary) {
      return {
        cls: 'is-idle',
        icon: iconInfo(15),
        text: ab.webModeHint,
      };
    }
    switch (this.updateState) {
      case 'new':
        return {
          cls: 'is-new',
          icon: iconDownload(15),
          text: ab.updateAvailable.replace('{v}', this.latestVersion || '—'),
        };
      case 'latest':
        return {
          cls: 'is-latest',
          icon: iconCheckCircle(15),
          text: ab.updateLatest,
        };
      case 'fail':
        return {
          cls: 'is-fail',
          icon: iconAlertTriangle(15),
          text: ab.updateFail,
        };
      case 'idle':
      default:
        return {
          cls: 'is-idle',
          icon: iconInfo(15),
          text: ab.updateIdle,
        };
    }
  }

  render() {
    const t = getTranslation(this.lang);
    const ab = t.about;
    const wl = t.webLibrary;
    const versionDisplay = this.appVersion && this.appVersion !== '0.0.0' ? `v${this.appVersion}` : '—';
    const lastCheckFormatted = this.updateCheckedAt
      ? new Date(this.updateCheckedAt).toLocaleDateString(this.lang === 'ru' ? 'ru-RU' : 'en-GB')
      : '—';
    const status = this.renderUpdateStatus();

    return html`
      <app-modal
        .open="${this.open}"
        .caption="${ab.title}"
        size="lg"
        .headerIcon="${iconInfo(16)}"
        @close="${() => this.emit('about-close')}"
      >
        <div class="about-body">
          <div class="about-gallery" role="group" aria-label="${wl.topoTitle}">
            ${SURFACE_CONFIGS.map((cfg) => {
              const info = this.surfaceLabels(cfg.id);
              const isWire = Boolean(this.wireframeMap[cfg.id]);
              return html`
                <button
                  type="button"
                  class="surface-card ${isWire ? 'is-wireframe' : ''}"
                  data-surface="${cfg.id}"
                  aria-pressed="${isWire ? 'true' : 'false'}"
                  title="${info.name} — ${info.meta}"
                  @click="${() => this.toggleWireframe(cfg.id)}"
                >
                  <div class="surface-canvas-wrap">
                    <canvas
                      class="surface-canvas"
                      ${ref(this.canvasRefs[cfg.id])}
                      aria-label="${info.name}"
                    ></canvas>
                  </div>
                  <div class="surface-card-meta">
                    <span class="surface-card-name">${info.name}</span>
                    <span class="surface-card-sub">${info.meta}</span>
                  </div>
                </button>
              `;
            })}
          </div>
          <p class="about-gallery-hint">${ab.surfacesHint}</p>

          <section class="about-identity" aria-label="${t.viewer.appName}">
            <div class="about-identity-head">
              <div class="about-brand">
                <h2 class="about-app-name">${t.viewer.appName}</h2>
              </div>
              <div class="about-badges">
                <span class="about-version-badge" title="${ab.versionLabel}">${versionDisplay}</span>
                <span class="about-license-badge">${ab.licenseLabel}</span>
              </div>
            </div>
            <p class="about-tagline">${wl.footerTagline}</p>
            <p class="about-copyright">${wl.footerCopyright} · ${wl.footerAllRights}</p>
          </section>

          <section class="about-update-card" aria-label="${ab.updateSectionTitle}">
            <div class="about-update-head">
              <h3 class="about-update-title">${ab.updateSectionTitle}</h3>
              ${this.webLibrary
                ? ''
                : html`
                    <span class="about-update-last">
                      ${t.library.updatesLast.replace('{d}', lastCheckFormatted)}
                    </span>
                  `}
            </div>
            <div class="about-update-body">
              <div class="about-update-status ${status.cls}" role="status" aria-live="polite" title="${status.text}">
                ${status.icon}
                <span class="about-update-status-text">${status.text}</span>
              </div>
              <div class="about-update-actions">
                ${this.webLibrary
                  ? html`
                      <app-button
                        size="sm"
                        variant="primary"
                        @click="${() => this.emit('about-open-releases')}"
                      >
                        <span slot="start">${iconDownload(14)}</span>
                        <span>${ab.openReleases}</span>
                      </app-button>
                    `
                  : html`
                      ${this.updateState === 'new'
                        ? html`
                            <app-button
                              size="sm"
                              variant="primary"
                              @click="${() => this.emit('about-open-releases')}"
                            >
                              <span slot="start">${iconDownload(14)}</span>
                              <span>${ab.openReleases}</span>
                            </app-button>
                          `
                        : ''}
                      <app-button
                        class="about-check-btn"
                        size="sm"
                        variant="${this.updateState === 'new' ? 'secondary' : 'primary'}"
                        ?disabled="${this.updateChecking}"
                        @click="${() => this.emit('about-check-update')}"
                      >
                        <span slot="start">${iconRefreshCw(14)}</span>
                        <span>${this.updateChecking ? ab.checking : ab.checkUpdates}</span>
                      </app-button>
                    `}
              </div>
            </div>
          </section>
        </div>

        <div slot="footer" class="about-footer-links">
          <a class="about-footer-link" href="${REPO_URL}" target="_blank" rel="noopener noreferrer">
            ${iconGithub(14)}
            <span>${ab.sourceLink}</span>
            ${iconArrowUpRight(11)}
          </a>
          <a class="about-footer-link" href="${RELEASES_URL}" target="_blank" rel="noopener noreferrer">
            ${iconDownload(14)}
            <span>${ab.releasesLink}</span>
            ${iconArrowUpRight(11)}
          </a>
          <a class="about-footer-link" href="${ISSUES_URL}" target="_blank" rel="noopener noreferrer">
            ${iconInfo(14)}
            <span>${ab.issuesLink}</span>
            ${iconArrowUpRight(11)}
          </a>
        </div>
        <app-button
          slot="footer"
          size="sm"
          variant="secondary"
          @click="${() => this.emit('about-close')}"
        >
          ${t.common.close}
        </app-button>
      </app-modal>
    `;
  }
}
