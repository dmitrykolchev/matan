import { LitElement, html, nothing, type PropertyValues } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { getTranslation } from '../../i18n';
import type { SupportedLang } from '../../types';
import { iconX, iconZoomIn, iconZoomOut } from '../common/icons';
import styles from './viewer-lightbox.css';

const MIN_ZOOM = 1;
const MAX_ZOOM = 3;
const ZOOM_STEP = 0.5;

// the image lightbox overlay: a fixed backdrop with the image, zoom/pan
// controls and caption. The backdrop click closes only when it lands on the
// backdrop itself; the close button always closes. A thin wrapper: the shell
// keeps the lightbox state. No baseStyles: the base :host geometry would
// stretch the shell column (see viewer-meta-modal.css); the box-sizing reset
// replaces base.css.
@customElement('viewer-lightbox')
export class ViewerLightbox extends LitElement {
  @property() lang: SupportedLang = 'en';
  @property({ type: Boolean }) open = false;
  @property() src = '';
  @property() alt = '';
  @property({ type: Boolean }) cover = false;

  @state() private zoom = 1;
  @state() private panX = 0;
  @state() private panY = 0;
  @state() private isDragging = false;

  private dragStartX = 0;
  private dragStartY = 0;
  private dragBasePanX = 0;
  private dragBasePanY = 0;
  private didDrag = false;
  private keyListenerAttached = false;

  static styles = styles;

  private emit(name: string, detail?: unknown) {
    this.dispatchEvent(new CustomEvent(name, { detail, bubbles: true, composed: true }));
  }

  private resetView() {
    this.zoom = 1;
    this.panX = 0;
    this.panY = 0;
    this.isDragging = false;
    this.didDrag = false;
  }

  private clampPan(x: number, y: number, zoom: number): [number, number] {
    if (zoom <= 1) return [0, 0];
    const limitX = Math.max(240, window.innerWidth * 0.45 * (zoom - 1));
    const limitY = Math.max(240, window.innerHeight * 0.45 * (zoom - 1));
    return [
      Math.max(-limitX, Math.min(limitX, x)),
      Math.max(-limitY, Math.min(limitY, y)),
    ];
  }

  private setZoom(next: number) {
    const clamped = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, Math.round(next * 100) / 100));
    this.zoom = clamped;
    if (clamped <= 1) {
      this.panX = 0;
      this.panY = 0;
    } else {
      const [px, py] = this.clampPan(this.panX, this.panY, clamped);
      this.panX = px;
      this.panY = py;
    }
  }

  private handleKeyDown = (e: KeyboardEvent) => {
    if (!this.open) return;
    if (e.key === '+' || e.key === '=') {
      e.preventDefault();
      this.setZoom(this.zoom + ZOOM_STEP);
    } else if (e.key === '-' || e.key === '_') {
      e.preventDefault();
      this.setZoom(this.zoom - ZOOM_STEP);
    } else if (e.key === '0') {
      e.preventDefault();
      this.resetView();
    }
  };

  private syncOpenState() {
    if (typeof document !== 'undefined') {
      document.documentElement.classList.toggle('has-open-lightbox', this.open);
    }
    if (this.open && !this.keyListenerAttached) {
      window.addEventListener('keydown', this.handleKeyDown);
      this.keyListenerAttached = true;
    } else if (!this.open && this.keyListenerAttached) {
      window.removeEventListener('keydown', this.handleKeyDown);
      this.keyListenerAttached = false;
    }
  }

  updated(changed: PropertyValues) {
    if (changed.has('open') || changed.has('src')) {
      this.resetView();
    }
    if (changed.has('open')) {
      this.syncOpenState();
    }
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    if (typeof document !== 'undefined') {
      document.documentElement.classList.remove('has-open-lightbox');
    }
    if (this.keyListenerAttached) {
      window.removeEventListener('keydown', this.handleKeyDown);
      this.keyListenerAttached = false;
    }
  }

  private onWheel = (e: WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.25 : -0.25;
    this.setZoom(this.zoom + delta);
  };

  private onPointerDown = (e: PointerEvent) => {
    if (e.button !== 0 || this.zoom <= 1) return;
    e.preventDefault();
    this.isDragging = true;
    this.didDrag = false;
    this.dragStartX = e.clientX;
    this.dragStartY = e.clientY;
    this.dragBasePanX = this.panX;
    this.dragBasePanY = this.panY;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  private onPointerMove = (e: PointerEvent) => {
    if (!this.isDragging) return;
    const dx = e.clientX - this.dragStartX;
    const dy = e.clientY - this.dragStartY;
    if (Math.hypot(dx, dy) > 4) this.didDrag = true;
    const [px, py] = this.clampPan(this.dragBasePanX + dx, this.dragBasePanY + dy, this.zoom);
    this.panX = px;
    this.panY = py;
  };

  private onPointerUp = (e: PointerEvent) => {
    if (!this.isDragging) return;
    this.isDragging = false;
    try {
      (e.currentTarget as HTMLElement).releasePointerCapture(e.pointerId);
    } catch {
      // ignore if capture was already released
    }
  };

  private onImageClick = (e: MouseEvent) => {
    e.stopPropagation();
    if (this.didDrag) {
      this.didDrag = false;
      return;
    }
    if (this.zoom <= 1) {
      this.setZoom(2);
    } else {
      this.resetView();
    }
  };

  render() {
    const t = getTranslation(this.lang);
    if (!this.open) return nothing;
    const pct = Math.round(this.zoom * 100);
    const imgStyle = `transform: translate(${this.panX}px, ${this.panY}px) scale(${this.zoom});`;
    const isZoomed = this.zoom > 1;
    return html`
      <div
        class="lightbox-backdrop"
        role="dialog"
        aria-modal="true"
        aria-label="${this.alt || t.viewer.closeImage}"
        @wheel="${this.onWheel}"
        @click="${(e: MouseEvent) => {
          if (e.target === e.currentTarget) this.emit('lightbox-close');
        }}"
      >
        <button
          type="button"
          class="lightbox-close"
          aria-label="${t.viewer.closeImage}"
          title="${t.viewer.closeImage}"
          @click="${() => this.emit('lightbox-close')}"
        >
          ${iconX(18)}
        </button>

        <figure
          class="lightbox-figure"
          @click="${(e: MouseEvent) => {
            if (e.target === e.currentTarget) this.emit('lightbox-close');
          }}"
        >
          <div
            class="lightbox-stage ${isZoomed ? 'is-zoomed' : ''} ${this.isDragging ? 'is-dragging' : ''}"
            @click="${(e: MouseEvent) => {
              if (e.target === e.currentTarget) this.emit('lightbox-close');
            }}"
          >
            <img
              class="lightbox-img ${this.cover ? 'is-cover' : ''} ${this.isDragging ? 'is-dragging' : ''}"
              src="${this.src}"
              alt="${this.alt}"
              draggable="false"
              style="${imgStyle}"
              @pointerdown="${this.onPointerDown}"
              @pointermove="${this.onPointerMove}"
              @pointerup="${this.onPointerUp}"
              @pointercancel="${this.onPointerUp}"
              @click="${this.onImageClick}"
            />
          </div>
          ${this.alt ? html`<figcaption class="lightbox-caption">${this.alt}</figcaption>` : ''}
        </figure>

        <div class="lightbox-controls" role="group" aria-label="${t.library.zoomCover}">
          <button
            type="button"
            class="lightbox-ctrl-btn"
            aria-label="${t.viewer.imageZoomOut}"
            title="${t.viewer.imageZoomOut}"
            ?disabled="${this.zoom <= MIN_ZOOM}"
            @click="${(e: MouseEvent) => {
              e.stopPropagation();
              this.setZoom(this.zoom - ZOOM_STEP);
            }}"
          >
            ${iconZoomOut(16)}
          </button>
          <button
            type="button"
            class="lightbox-ctrl-pct"
            aria-label="${t.viewer.imageZoomReset}"
            title="${t.viewer.imageZoomReset}"
            @click="${(e: MouseEvent) => {
              e.stopPropagation();
              this.resetView();
            }}"
          >
            ${pct}%
          </button>
          <button
            type="button"
            class="lightbox-ctrl-btn"
            aria-label="${t.viewer.imageZoomIn}"
            title="${t.viewer.imageZoomIn}"
            ?disabled="${this.zoom >= MAX_ZOOM}"
            @click="${(e: MouseEvent) => {
              e.stopPropagation();
              this.setZoom(this.zoom + ZOOM_STEP);
            }}"
          >
            ${iconZoomIn(16)}
          </button>
        </div>
      </div>
    `;
  }
}