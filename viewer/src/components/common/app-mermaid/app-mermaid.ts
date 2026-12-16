import { LitElement, html, nothing } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { createRef, ref } from 'lit/directives/ref.js';
import { unsafeHTML } from 'lit/directives/unsafe-html.js';
import { getTranslation } from '../../../i18n';
import { store } from '../../../state/store';
import { SupportedLang } from '../../../types';
import {
  parseMermaidDiagram,
  type MermaidDiagramKind,
  type MermaidParseResult,
  type MermaidThemeColors,
} from '../../../domain/mermaid';
import {
  iconCheck,
  iconCode,
  iconCopy,
  iconDiagram,
  iconDownload,
  iconMaximize,
  iconMinimize,
  iconRotateCcw,
  iconX,
  iconZoomIn,
  iconZoomOut,
} from '../icons';
import styles from './app-mermaid.css';

export interface MermaidExpandDetail {
  spec: string;
  preParsed: MermaidParseResult | null;
  title: string;
}

@customElement('app-mermaid')
export class AppMermaid extends LitElement {
  static styles = styles;

  @property({ type: String }) spec = '';
  @property({ attribute: false }) preParsed: MermaidParseResult | null = null;
  @property({ type: Boolean, reflect: true }) expanded = false;

  @state() private parsed: MermaidParseResult | null = null;
  @state() private currentLang: SupportedLang = store.customization.language;
  @state() private themeKey = '';
  @state() private zoom = 1;
  @state() private panX = 0;
  @state() private panY = 0;
  @state() private dragging = false;
  @state() private showSource = false;
  @state() private copied = false;
  @state() private stageWidth = 0;
  @state() private stageHeight = 0;

  private unsubscribeStore?: () => void;
  private copyTimer: number | null = null;
  private userAdjustedZoom = false;
  private stageRef = createRef<HTMLDivElement>();
  private observedStage: HTMLElement | null = null;
  private stageObserver: ResizeObserver | null = null;
  private dragState: {
    pointerId: number;
    startClientX: number;
    startClientY: number;
    startPanX: number;
    startPanY: number;
  } | null = null;

  private computeThemeKey(): string {
    const c = store.getEffectiveBaseColors();
    return `${store.customization.theme}:${c.bgCanvas}:${c.bgSurface}:${c.textPrimary}:${c.textSecondary}:${c.textMuted}:${c.accentPrimary}:${c.borderSubtle}`;
  }

  private getThemeRenderOptions(transparent = true): MermaidThemeColors {
    const c = store.getEffectiveBaseColors();
    return {
      bg: c.bgCanvas,
      fg: c.textPrimary,
      line: c.textMuted,
      accent: c.accentPrimary,
      muted: c.textSecondary,
      surface: c.bgSurface,
      border: c.borderSubtle,
      transparent,
    };
  }

  connectedCallback() {
    super.connectedCallback();
    this.themeKey = this.computeThemeKey();
    this.unsubscribeStore = store.subscribe(() => {
      this.currentLang = store.customization.language;
      const nextThemeKey = this.computeThemeKey();
      if (nextThemeKey !== this.themeKey) {
        this.themeKey = nextThemeKey;
      }
    });
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this.unsubscribeStore?.();
    this.disconnectStageObserver();
    if (this.copyTimer !== null) {
      window.clearTimeout(this.copyTimer);
      this.copyTimer = null;
    }
  }

  private disconnectStageObserver() {
    this.stageObserver?.disconnect();
    this.stageObserver = null;
    this.observedStage = null;
  }

  private attachStageObserver() {
    const stageEl = this.stageRef.value ?? null;
    if (stageEl === this.observedStage) return;
    this.disconnectStageObserver();
    if (!stageEl || typeof ResizeObserver === 'undefined') return;
    this.observedStage = stageEl;
    const rect = stageEl.getBoundingClientRect();
    if (rect.width > 0 || rect.height > 0) {
      this.updateStageMetrics(rect.width, rect.height);
    }
    this.stageObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        this.updateStageMetrics(entry.contentRect.width, entry.contentRect.height);
      }
    });
    this.stageObserver.observe(stageEl);
  }

  private updateStageMetrics(width: number, height: number) {
    if (width <= 0 && height <= 0) return;
    const changed = Math.abs(width - this.stageWidth) > 2 || Math.abs(height - this.stageHeight) > 2;
    if (!changed) return;
    this.stageWidth = width;
    this.stageHeight = height;
    if (!this.userAdjustedZoom && this.parsed?.svg) {
      this.zoom = this.computeDefaultZoom(this.parsed);
      this.panX = 0;
      this.panY = 0;
    }
  }

  protected willUpdate(changed: Map<string, unknown>) {
    const specChanged = changed.has('spec') || changed.has('preParsed');
    const themeChanged = changed.has('themeKey');

    if (specChanged || themeChanged) {
      if (this.spec.trim()) {
        this.parsed = parseMermaidDiagram(this.spec, this.getThemeRenderOptions(true));
      } else {
        this.parsed = this.preParsed ?? parseMermaidDiagram(this.spec, this.getThemeRenderOptions(true));
      }

      if (specChanged) {
        this.userAdjustedZoom = false;
        this.zoom = this.parsed?.svg ? this.computeDefaultZoom(this.parsed) : 1;
        this.panX = 0;
        this.panY = 0;
        this.showSource = false;
      }
    } else if (changed.has('expanded')) {
      this.userAdjustedZoom = false;
      this.panX = 0;
      this.panY = 0;
      if (this.parsed?.svg) {
        this.zoom = this.computeDefaultZoom(this.parsed);
      }
    }
  }

  protected updated() {
    this.attachStageObserver();
  }

  private computeRawFitZoom(result: MermaidParseResult): number {
    const pad = this.expanded ? 44 : 28;
    const availW = Math.max(240, (this.stageWidth || (this.expanded ? 1080 : 720)) - pad);
    const availH = Math.max(180, (this.stageHeight || (this.expanded ? 680 : 480)) - pad);
    return Math.min(availW / Math.max(1, result.width), availH / Math.max(1, result.height));
  }

  private computeDefaultZoom(result: MermaidParseResult): number {
    const rawFit = this.computeRawFitZoom(result);
    if (this.expanded) {
      return Math.min(1.85, Math.max(0.45, Math.round(rawFit * 100) / 100));
    }
    if (rawFit >= 1) return 1;
    return Math.min(1, Math.max(0.75, Math.round(rawFit * 100) / 100));
  }

  private fitView() {
    const result = this.parsed;
    if (!result?.svg) return;
    const rawFit = this.computeRawFitZoom(result);
    const maxFit = this.expanded ? 2.2 : 1.4;
    this.userAdjustedZoom = true;
    this.zoom = Math.min(maxFit, Math.max(0.35, Math.round(rawFit * 100) / 100));
    this.panX = 0;
    this.panY = 0;
  }

  private resetView() {
    this.userAdjustedZoom = true;
    this.zoom = 1;
    this.panX = 0;
    this.panY = 0;
  }

  private zoomBy(factor: number) {
    this.userAdjustedZoom = true;
    this.zoom = Math.min(4, Math.max(0.35, Math.round(this.zoom * factor * 100) / 100));
  }

  private async copySource() {
    try {
      await navigator.clipboard?.writeText(this.spec || '');
      this.copied = true;
      if (this.copyTimer !== null) window.clearTimeout(this.copyTimer);
      this.copyTimer = window.setTimeout(() => {
        this.copied = false;
        this.copyTimer = null;
      }, 1500);
    } catch {
      // ignore clipboard denial in restricted environments
    }
  }

  private downloadSvg() {
    const exported = this.spec.trim()
      ? parseMermaidDiagram(this.spec, this.getThemeRenderOptions(false))
      : this.parsed;
    const svgContent = exported?.svg || this.parsed?.svg;
    if (!svgContent) return;

    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n${svgContent}`;
    const blob = new Blob([xml], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    const rawName = (this.parsed?.title || this.parsed?.kind || 'diagram')
      .toLowerCase()
      .replace(/[^a-zа-яё0-9_-]+/gi, '-')
      .replace(/^-+|-+$/g, '');
    link.href = url;
    link.download = `${rawName || 'diagram'}.svg`;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  private requestExpand() {
    const t = getTranslation(this.currentLang).mermaid;
    const title = this.parsed?.title || this.kindLabel(this.parsed?.kind ?? null, t);
    this.dispatchEvent(
      new CustomEvent<MermaidExpandDetail>('mermaid-expand', {
        detail: {
          spec: this.spec,
          preParsed: this.parsed,
          title,
        },
        bubbles: true,
        composed: true,
        cancelable: true,
      })
    );
  }

  private requestClose() {
    this.dispatchEvent(
      new CustomEvent('mermaid-close', {
        bubbles: true,
        composed: true,
      })
    );
  }

  private handlePointerDown(e: PointerEvent) {
    if (e.button !== 0 || this.showSource) return;
    const stage = e.currentTarget as HTMLElement;
    stage.setPointerCapture(e.pointerId);
    this.dragging = true;
    this.dragState = {
      pointerId: e.pointerId,
      startClientX: e.clientX,
      startClientY: e.clientY,
      startPanX: this.panX,
      startPanY: this.panY,
    };
  }

  private handlePointerMove(e: PointerEvent) {
    if (!this.dragState || e.pointerId !== this.dragState.pointerId) return;
    this.panX = this.dragState.startPanX + (e.clientX - this.dragState.startClientX);
    this.panY = this.dragState.startPanY + (e.clientY - this.dragState.startClientY);
  }

  private handlePointerUp(e: PointerEvent) {
    if (!this.dragState || e.pointerId !== this.dragState.pointerId) return;
    const stage = e.currentTarget as HTMLElement;
    if (stage.hasPointerCapture(e.pointerId)) {
      stage.releasePointerCapture(e.pointerId);
    }
    this.dragState = null;
    this.dragging = false;
  }

  private handleWheel(e: WheelEvent) {
    if (!this.expanded && !e.ctrlKey && !e.metaKey) return;
    e.preventDefault();
    this.zoomBy(e.deltaY > 0 ? 0.88 : 1.14);
  }

  private kindLabel(
    kind: MermaidDiagramKind | null,
    t: ReturnType<typeof getTranslation>['mermaid']
  ): string {
    if (kind === 'flowchart') return t.kindFlowchart;
    if (kind === 'sequence') return t.kindSequence;
    if (kind === 'state') return t.kindState;
    if (kind === 'class') return t.kindClass;
    if (kind === 'er') return t.kindEr;
    if (kind === 'xychart') return t.kindXychart;
    return 'Mermaid';
  }

  render() {
    const t = getTranslation(this.currentLang).mermaid;
    const result = this.parsed;
    if (!result) return nothing;

    const svgMarkup = result.svg;
    const zoomPct = Math.round(this.zoom * 100);
    const kindText = this.kindLabel(result.kind, t);
    const headerTitle = result.title || kindText;
    const scaledW = Math.max(1, Math.round(result.width * this.zoom));
    const scaledH = Math.max(1, Math.round(result.height * this.zoom));

    return html`
      <div class="mermaid-card ${this.expanded ? 'is-expanded' : ''}">
        <div class="mermaid-header">
          <div class="mermaid-title-wrap">
            <span class="mermaid-title-icon">${iconDiagram(15)}</span>
            <span class="mermaid-title">${headerTitle}</span>
            ${result.title ? html`<span class="mermaid-kind-label">· ${kindText}</span>` : nothing}
          </div>
          <div class="mermaid-toolbar">
            ${svgMarkup && !this.showSource
              ? html`
                  <button
                    type="button"
                    class="mermaid-tool-btn"
                    title="${t.zoomOut}"
                    aria-label="${t.zoomOut}"
                    @click="${() => this.zoomBy(0.84)}"
                  >
                    ${iconZoomOut(14)}
                  </button>
                  <span class="mermaid-zoom-readout">${zoomPct}%</span>
                  <button
                    type="button"
                    class="mermaid-tool-btn"
                    title="${t.zoomIn}"
                    aria-label="${t.zoomIn}"
                    @click="${() => this.zoomBy(1.18)}"
                  >
                    ${iconZoomIn(14)}
                  </button>
                  <button
                    type="button"
                    class="mermaid-tool-btn"
                    title="${t.fitView}"
                    aria-label="${t.fitView}"
                    @click="${() => this.fitView()}"
                  >
                    ${iconMinimize(14)}
                    <span class="mermaid-tool-label">${t.fitShort}</span>
                  </button>
                  <button
                    type="button"
                    class="mermaid-tool-btn"
                    title="${t.resetView}"
                    aria-label="${t.resetView}"
                    @click="${() => this.resetView()}"
                  >
                    ${iconRotateCcw(14)}
                    <span class="mermaid-tool-label">${t.resetShort}</span>
                  </button>
                  <button
                    type="button"
                    class="mermaid-tool-btn"
                    title="${t.downloadSvg}"
                    aria-label="${t.downloadSvg}"
                    @click="${() => this.downloadSvg()}"
                  >
                    ${iconDownload(14)}
                  </button>
                `
              : nothing}
            <button
              type="button"
              class="mermaid-tool-btn ${this.showSource ? 'is-active' : ''}"
              title="${t.toggleSource}"
              aria-label="${t.toggleSource}"
              @click="${() => (this.showSource = !this.showSource)}"
            >
              ${iconCode(14)}
            </button>
            <button
              type="button"
              class="mermaid-tool-btn ${this.copied ? 'is-active' : ''}"
              title="${this.copied ? t.copiedSource : t.copySource}"
              aria-label="${this.copied ? t.copiedSource : t.copySource}"
              @click="${() => this.copySource()}"
            >
              ${this.copied ? iconCheck(14) : iconCopy(14)}
            </button>
            ${!this.expanded
              ? html`
                  <button
                    type="button"
                    class="mermaid-tool-btn mermaid-expand-btn"
                    title="${t.expand}"
                    aria-label="${t.expand}"
                    @click="${() => this.requestExpand()}"
                  >
                    ${iconMaximize(14)}
                  </button>
                `
              : html`
                  <button
                    type="button"
                    class="mermaid-tool-btn mermaid-close-btn"
                    title="${t.collapse}"
                    aria-label="${t.collapse}"
                    @click="${() => this.requestClose()}"
                  >
                    ${iconX(15)}
                  </button>
                `}
          </div>
        </div>

        ${this.showSource
          ? html`<pre class="mermaid-source-pre">${this.spec}</pre>`
          : svgMarkup
            ? html`
                <div
                  ${ref(this.stageRef)}
                  class="mermaid-stage ${this.dragging ? 'is-dragging' : ''}"
                  title="${this.expanded ? t.interactionHintExpanded : t.interactionHint}"
                  @pointerdown="${(e: PointerEvent) => this.handlePointerDown(e)}"
                  @pointermove="${(e: PointerEvent) => this.handlePointerMove(e)}"
                  @pointerup="${(e: PointerEvent) => this.handlePointerUp(e)}"
                  @pointercancel="${(e: PointerEvent) => this.handlePointerUp(e)}"
                  @wheel="${(e: WheelEvent) => this.handleWheel(e)}"
                  @dblclick="${() => this.fitView()}"
                >
                  <div
                    class="mermaid-viewport"
                    style="transform: translate(${this.panX}px, ${this.panY}px); --mm-svg-w: ${scaledW}px; --mm-svg-h: ${scaledH}px;"
                    role="img"
                    aria-label="${headerTitle}"
                  >
                    ${unsafeHTML(svgMarkup)}
                  </div>
                </div>
              `
            : html`<div class="mermaid-empty">${t.emptySpec}</div>`}

        ${result.errors.length > 0
          ? html`
              <div class="mermaid-errors" role="alert">
                ${result.errors.map((err) => html`<div>${err}</div>`)}
              </div>
            `
          : nothing}
      </div>
    `;
  }
}
