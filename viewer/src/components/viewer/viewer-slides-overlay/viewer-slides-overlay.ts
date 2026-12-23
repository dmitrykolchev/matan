import { LitElement, html } from 'lit';
import { customElement, property, query, state } from 'lit/decorators.js';
import { splitMarkdownIntoSlides, type SlideDoc, type SlideSplitMode } from '../../../domain/slides';
import '../../common/app-markdown/app-markdown';
import resetStyles from '../../../styles/reset.css';
import styles from './viewer-slides-overlay.css';

interface Stroke {
  color: string;
  width: number;
  points: Array<{ x: number; y: number }>;
}

const PEN_COLORS = ['#ef4444', '#6366f1', '#10b981', '#f59e0b'];

@customElement('viewer-slides-overlay')
export class ViewerSlidesOverlay extends LitElement {
  static styles = [resetStyles, styles];

  @property({ type: Boolean, reflect: true }) open = false;
  @property({ type: String }) markdown = '';
  @property({ type: String }) docTitle = '';

  @state() private splitMode: SlideSplitMode = 'auto';
  @state() private slideIndex = 0;
  @state() private drawMode = false;
  @state() private penColor = PEN_COLORS[0];

  @query('.draw-canvas') private canvasEl?: HTMLCanvasElement;

  private strokesBySlide = new Map<number, Stroke[]>();
  private activeStroke: Stroke | null = null;
  private resizeObserver?: ResizeObserver;

  private readonly onKeyDown = (e: KeyboardEvent) => {
    if (!this.open) return;
    const tag = (e.target as HTMLElement | null)?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

    if (e.key === 'Escape') {
      e.preventDefault();
      this.close();
    } else if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
      e.preventDefault();
      this.go(1);
    } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
      e.preventDefault();
      this.go(-1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      this.setSlide(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      this.setSlide(this.getSlides().length - 1);
    } else if (e.key === 'd' || e.key === 'D' || e.key === 'в' || e.key === 'В') {
      this.drawMode = !this.drawMode;
    }
  };

  connectedCallback() {
    super.connectedCallback();
    window.addEventListener('keydown', this.onKeyDown);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    window.removeEventListener('keydown', this.onKeyDown);
    this.resizeObserver?.disconnect();
  }

  updated(changed: Map<string, unknown>) {
    if (changed.has('open') && this.open) {
      this.slideIndex = 0;
      this.drawMode = false;
      this.strokesBySlide.clear();
      void this.updateComplete.then(() => {
        this.attachResizeObserver();
        this.syncCanvasSize();
      });
    }
    if (changed.has('slideIndex') || changed.has('splitMode')) {
      void this.updateComplete.then(() => this.redrawCanvas());
    }
  }

  private attachResizeObserver() {
    this.resizeObserver?.disconnect();
    const canvas = this.canvasEl;
    if (!canvas || typeof ResizeObserver === 'undefined') return;
    this.resizeObserver = new ResizeObserver(() => this.syncCanvasSize());
    this.resizeObserver.observe(canvas);
  }

  private syncCanvasSize() {
    const canvas = this.canvasEl;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.max(1, Math.round(rect.width * dpr));
    canvas.height = Math.max(1, Math.round(rect.height * dpr));
    this.redrawCanvas();
  }

  private redrawCanvas() {
    const canvas = this.canvasEl;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const dpr = window.devicePixelRatio || 1;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const strokes = this.strokesBySlide.get(this.slideIndex) ?? [];
    for (const s of strokes) {
      if (s.points.length === 0) continue;
      ctx.strokeStyle = s.color;
      ctx.lineWidth = s.width;
      ctx.beginPath();
      ctx.moveTo(s.points[0].x, s.points[0].y);
      for (let i = 1; i < s.points.length; i++) {
        ctx.lineTo(s.points[i].x, s.points[i].y);
      }
      if (s.points.length === 1) {
        ctx.lineTo(s.points[0].x + 0.1, s.points[0].y + 0.1);
      }
      ctx.stroke();
    }
  }

  private getCanvasPoint(e: PointerEvent) {
    const rect = this.canvasEl?.getBoundingClientRect();
    if (!rect) return { x: 0, y: 0 };
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  }

  private handlePointerDown(e: PointerEvent) {
    if (!this.drawMode || !this.canvasEl) return;
    this.canvasEl.setPointerCapture(e.pointerId);
    const stroke: Stroke = {
      color: this.penColor,
      width: 3,
      points: [this.getCanvasPoint(e)],
    };
    const list = this.strokesBySlide.get(this.slideIndex) ?? [];
    list.push(stroke);
    this.strokesBySlide.set(this.slideIndex, list);
    this.activeStroke = stroke;
    this.redrawCanvas();
  }

  private handlePointerMove(e: PointerEvent) {
    if (!this.activeStroke) return;
    this.activeStroke.points.push(this.getCanvasPoint(e));
    this.redrawCanvas();
  }

  private handlePointerUp() {
    this.activeStroke = null;
  }

  private clearSlideDrawing() {
    this.strokesBySlide.delete(this.slideIndex);
    this.redrawCanvas();
  }

  private getSlides(): SlideDoc[] {
    return splitMarkdownIntoSlides(this.markdown, this.splitMode);
  }

  private setSlide(idx: number) {
    const total = this.getSlides().length;
    this.slideIndex = Math.max(0, Math.min(total - 1, idx));
  }

  private go(delta: number) {
    this.setSlide(this.slideIndex + delta);
  }

  private toggleFullscreen() {
    if (document.fullscreenElement) {
      void document.exitFullscreen?.();
    } else {
      void this.requestFullscreen?.();
    }
  }

  private close() {
    if (document.fullscreenElement) {
      void document.exitFullscreen?.();
    }
    this.dispatchEvent(new CustomEvent('slides-close', { bubbles: true, composed: true }));
  }

  render() {
    if (!this.open) return html``;
    const slides = this.getSlides();
    const currentIdx = Math.min(this.slideIndex, slides.length - 1);
    const activeSlide = slides[currentIdx];
    const progressPct = slides.length > 1 ? ((currentIdx + 1) / slides.length) * 100 : 100;

    return html`
      <div class="slide-stage">
        <div class="slide-card">
          <app-markdown .content="${activeSlide.markdown}"></app-markdown>
        </div>
        <canvas
          class="draw-canvas ${this.drawMode ? 'is-drawing' : ''}"
          @pointerdown="${(e: PointerEvent) => this.handlePointerDown(e)}"
          @pointermove="${(e: PointerEvent) => this.handlePointerMove(e)}"
          @pointerup="${() => this.handlePointerUp()}"
          @pointercancel="${() => this.handlePointerUp()}"
        ></canvas>
      </div>

      <div class="progress-track">
        <div class="progress-fill" style="width: ${progressPct}%"></div>
      </div>

      <footer class="hud">
        <div class="hud-group">
          <button
            type="button"
            class="hud-btn"
            ?disabled="${currentIdx <= 0}"
            title="Предыдущий слайд (←)"
            @click="${() => this.go(-1)}"
          >
            ←
          </button>
          <span class="counter">${currentIdx + 1} / ${slides.length}</span>
          <button
            type="button"
            class="hud-btn"
            ?disabled="${currentIdx >= slides.length - 1}"
            title="Следующий слайд (→ / Пробел)"
            @click="${() => this.go(1)}"
          >
            →
          </button>
          <span class="slide-title-pill" title="${activeSlide.title}">${this.docTitle ? `${this.docTitle} · ` : ''}${activeSlide.title}</span>
        </div>

        <div class="hud-group">
          <button
            type="button"
            class="hud-btn ${this.splitMode === 'auto' ? 'is-active' : ''}"
            title="Автоматическое разбиение"
            @click="${() => { this.splitMode = 'auto'; this.slideIndex = 0; }}"
          >
            Авто
          </button>
          <button
            type="button"
            class="hud-btn ${this.splitMode === 'h2' ? 'is-active' : ''}"
            title="Разбивать по заголовкам ##"
            @click="${() => { this.splitMode = 'h2'; this.slideIndex = 0; }}"
          >
            ##
          </button>
          <button
            type="button"
            class="hud-btn ${this.splitMode === 'hr' ? 'is-active' : ''}"
            title="Разбивать по линиям ---"
            @click="${() => { this.splitMode = 'hr'; this.slideIndex = 0; }}"
          >
            ---
          </button>
        </div>

        <div class="hud-group">
          <button
            type="button"
            class="hud-btn ${this.drawMode ? 'is-active' : ''}"
            title="Режим рисования (D)"
            @click="${() => { this.drawMode = !this.drawMode; }}"
          >
            Маркер
          </button>
          ${PEN_COLORS.map(
            (color) => html`
              <button
                type="button"
                class="color-dot ${this.penColor === color ? 'is-active' : ''}"
                style="background: ${color}"
                aria-label="Цвет маркера ${color}"
                @click="${() => { this.penColor = color; this.drawMode = true; }}"
              ></button>
            `,
          )}
          <button
            type="button"
            class="hud-btn"
            title="Очистить рисунки на слайде"
            @click="${() => this.clearSlideDrawing()}"
          >
            Очистить
          </button>
          <button
            type="button"
            class="hud-btn"
            title="Полный экран"
            @click="${() => this.toggleFullscreen()}"
          >
            ⛶
          </button>
          <button
            type="button"
            class="hud-btn"
            title="Выход (Esc)"
            @click="${() => this.close()}"
          >
            Закрыть
          </button>
        </div>
      </footer>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'viewer-slides-overlay': ViewerSlidesOverlay;
  }
}
