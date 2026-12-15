import { LitElement, html, nothing, svg, SVGTemplateResult } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { createRef, ref } from 'lit/directives/ref.js';
import { getTranslation } from '../../../i18n';
import { store } from '../../../state/store';
import { SupportedLang } from '../../../types';
import {
  contrastTextForFill,
  parseMermaidDiagram,
  type EdgeArrowKind,
  type FlowchartLayout,
  type LaidOutFlowEdge,
  type LaidOutFlowNode,
  type LaidOutStateNote,
  type LaidOutStateRegion,
  type MermaidDiagramKind,
  type MermaidLayout,
  type MermaidParseResult,
  type SequenceLayout,
  type StateDiagramLayout,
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

let mermaidInstanceCounter = 0;

@customElement('app-mermaid')
export class AppMermaid extends LitElement {
  static styles = styles;

  @property({ type: String }) spec = '';
  @property({ attribute: false }) preParsed: MermaidParseResult | null = null;
  @property({ type: Boolean, reflect: true }) expanded = false;

  @state() private parsed: MermaidParseResult | null = null;
  @state() private currentLang: SupportedLang = store.customization.language;
  @state() private zoom = 1;
  @state() private panX = 0;
  @state() private panY = 0;
  @state() private dragging = false;
  @state() private showSource = false;
  @state() private copied = false;
  @state() private stageWidth = 0;
  @state() private stageHeight = 0;

  private readonly uid = ++mermaidInstanceCounter;
  private unsubscribeStore?: () => void;
  private copyTimer: number | null = null;
  private userAdjustedZoom = false;
  private stageRef = createRef<HTMLDivElement>();
  private svgRef = createRef<SVGSVGElement>();
  private observedStage: HTMLElement | null = null;
  private stageObserver: ResizeObserver | null = null;
  private dragState: {
    pointerId: number;
    startClientX: number;
    startClientY: number;
    startPanX: number;
    startPanY: number;
  } | null = null;

  connectedCallback() {
    super.connectedCallback();
    this.unsubscribeStore = store.subscribe(() => {
      this.currentLang = store.customization.language;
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
    if (!this.userAdjustedZoom && this.parsed?.layout) {
      this.zoom = this.computeDefaultZoom(this.parsed.layout);
      this.panX = 0;
      this.panY = 0;
    }
  }

  protected willUpdate(changed: Map<string, unknown>) {
    if (changed.has('spec') || changed.has('preParsed')) {
      this.parsed = this.preParsed ?? parseMermaidDiagram(this.spec);
      this.userAdjustedZoom = false;
      this.zoom = this.parsed?.layout ? this.computeDefaultZoom(this.parsed.layout) : 1;
      this.panX = 0;
      this.panY = 0;
      this.showSource = false;
    } else if (changed.has('expanded')) {
      this.userAdjustedZoom = false;
      this.panX = 0;
      this.panY = 0;
      if (this.parsed?.layout) {
        this.zoom = this.computeDefaultZoom(this.parsed.layout);
      }
    }
  }

  protected updated() {
    this.attachStageObserver();
  }

  private computeRawFitZoom(layout: MermaidLayout): number {
    const pad = this.expanded ? 44 : 28;
    const availW = Math.max(240, (this.stageWidth || (this.expanded ? 1080 : 720)) - pad);
    const availH = Math.max(180, (this.stageHeight || (this.expanded ? 680 : 480)) - pad);
    return Math.min(availW / Math.max(1, layout.width), availH / Math.max(1, layout.height));
  }

  private computeDefaultZoom(layout: MermaidLayout): number {
    const rawFit = this.computeRawFitZoom(layout);
    if (this.expanded) {
      return Math.min(1.85, Math.max(0.45, Math.round(rawFit * 100) / 100));
    }
    if (rawFit >= 1) return 1;
    // Keep inline diagram typography readable rather than shrinking wide charts to tiny ants
    return Math.min(1, Math.max(0.78, Math.round(rawFit * 100) / 100));
  }

  private fitView() {
    const layout = this.parsed?.layout;
    if (!layout) return;
    const rawFit = this.computeRawFitZoom(layout);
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
    const svgEl = this.svgRef.value;
    const layout = this.parsed?.layout;
    if (!svgEl || !layout) return;

    const cs = getComputedStyle(this);
    const v = (name: string, fallback: string) => cs.getPropertyValue(name).trim() || fallback;
    const bg = v('--mm-bg', '#0b1120');
    const surface = v('--mm-surface', '#111827');
    const elevated = v('--mm-elevated', '#1e293b');
    const text = v('--mm-text', '#f8fafc');
    const textSecondary = v('--mm-text-secondary', '#cbd5e1');
    const muted = v('--mm-muted', '#94a3b8');
    const accent = v('--mm-accent', '#6366f1');
    const accentBorder = v('--mm-accent-border', accent);
    const border = v('--mm-border', '#334155');
    const borderStrong = v('--mm-border-strong', '#475569');
    const edge = v('--mm-edge', textSecondary);
    const edgeLabelBg = v('--mm-edge-label-bg', bg);
    const fontSans = v('--font-sans', 'system-ui, -apple-system, sans-serif');

    const clone = svgEl.cloneNode(true) as SVGSVGElement;
    clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    clone.setAttribute('width', String(layout.width));
    clone.setAttribute('height', String(layout.height));
    clone.style.fontFamily = fontSans;

    const ns = 'http://www.w3.org/2000/svg';
    const styleEl = document.createElementNS(ns, 'style');
    styleEl.textContent = `
      svg { font-family: ${fontSans}; }
      .mm-subgraph-bg { fill: ${surface}; stroke: ${borderStrong}; stroke-width: 1.35; stroke-dasharray: 5 3; }
      .mm-subgraph-title { fill: ${textSecondary}; font-size: 12.5px; font-weight: 600; }
      .mm-node-shape { fill: ${surface}; stroke: ${accentBorder}; stroke-width: 1.65; }
      .mm-node-inner { fill: none; stroke: ${accentBorder}; stroke-width: 1.35; }
      .mm-node-label { fill: ${text}; font-size: 13.5px; font-weight: 500; }
      .mm-edge-path { fill: none; stroke: ${edge}; stroke-width: 1.75; stroke-linecap: round; stroke-linejoin: round; }
      .mm-edge-path.is-dashed { stroke-dasharray: 5 4; }
      .mm-edge-path.is-thick { stroke: ${text}; stroke-width: 2.75; }
      .mm-edge-label-bg { fill: ${edgeLabelBg}; stroke: ${border}; stroke-width: 0.9; }
      .mm-edge-label-text { fill: ${text}; font-size: 12px; font-weight: 500; }
      .mm-marker-fill { fill: ${edge}; }
      .mm-marker-stroke { fill: none; stroke: ${edge}; stroke-width: 1.75; }
      .mm-state-start { fill: ${accent}; stroke: ${accent}; stroke-width: 1.5; }
      .mm-state-end-outer { fill: ${bg}; stroke: ${accent}; stroke-width: 1.8; }
      .mm-state-end-inner { fill: ${accent}; }
      .mm-state-bar { fill: ${text}; stroke: ${text}; }
      .mm-state-composite { fill: ${surface}; stroke: ${accentBorder}; stroke-width: 1.65; }
      .mm-state-composite-sep { stroke: ${border}; stroke-width: 1; }
      .mm-state-region-sep { stroke: ${borderStrong}; stroke-width: 1.15; stroke-dasharray: 5 4; }
      .mm-note-box { fill: #fef3c7; stroke: #d97706; stroke-width: 1.15; }
      .mm-note-fold { fill: #fde68a; stroke: #d97706; stroke-width: 1; }
      .mm-note-text { fill: #1f2937; font-size: 12px; }
      .mm-note-link { stroke: #d97706; stroke-width: 1.15; stroke-dasharray: 3 3; }
      .mm-seq-box { fill: ${surface}; stroke: ${borderStrong}; stroke-width: 1.2; }
      .mm-seq-box-label { fill: ${textSecondary}; font-size: 12px; font-weight: 600; }
      .mm-seq-participant { fill: ${surface}; stroke: ${accentBorder}; stroke-width: 1.65; }
      .mm-seq-participant-text { fill: ${text}; font-size: 13.5px; font-weight: 600; }
      .mm-seq-actor { fill: ${surface}; stroke: ${accent}; stroke-width: 1.8; }
      .mm-seq-lifeline { stroke: ${borderStrong}; stroke-width: 1.3; stroke-dasharray: 5 4; }
      .mm-seq-activation { fill: ${elevated}; stroke: ${accent}; stroke-width: 1.3; }
      .mm-seq-block { fill: none; stroke: ${borderStrong}; stroke-width: 1.3; }
      .mm-seq-block-tag { fill: ${elevated}; stroke: ${borderStrong}; stroke-width: 1; }
      .mm-seq-block-kind { fill: ${accent}; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.04em; }
      .mm-seq-block-cond { fill: ${text}; font-size: 12px; font-weight: 600; }
      .mm-seq-block-divider { stroke: ${borderStrong}; stroke-width: 1.1; stroke-dasharray: 4 3; }
      .mm-seq-msg-line { fill: none; stroke: ${edge}; stroke-width: 1.75; }
      .mm-seq-msg-line.is-dashed { stroke-dasharray: 5 4; }
      .mm-seq-msg-label { fill: ${text}; font-size: 12.5px; font-weight: 500; }
      .mm-seq-num-bg { fill: ${accent}; }
      .mm-seq-num-text { fill: #ffffff; font-size: 10.5px; font-weight: 700; }
      .mm-unused-muted { color: ${muted}; }
    `;

    const bgRect = document.createElementNS(ns, 'rect');
    bgRect.setAttribute('x', '0');
    bgRect.setAttribute('y', '0');
    bgRect.setAttribute('width', String(layout.width));
    bgRect.setAttribute('height', String(layout.height));
    bgRect.setAttribute('fill', bg);

    clone.insertBefore(bgRect, clone.firstChild);
    clone.insertBefore(styleEl, bgRect);

    const serializer = new XMLSerializer();
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n${serializer.serializeToString(clone)}`;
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
    // In inline reader view require Ctrl/Meta so chapter scrolling is never trapped;
    // in fullscreen expanded mode allow plain wheel zooming immediately.
    if (!this.expanded && !e.ctrlKey && !e.metaKey) return;
    e.preventDefault();
    this.zoomBy(e.deltaY > 0 ? 0.88 : 1.14);
  }

  private markerId(kind: string): string {
    return `mm-${kind}-${this.uid}`;
  }

  private markerAttr(kind: EdgeArrowKind, pos: 'start' | 'end'): string | typeof nothing {
    if (kind === 'none') return nothing;
    if (kind === 'arrow') {
      return `url(#${this.markerId(pos === 'start' ? 'arrow-start' : 'arrow')})`;
    }
    if (kind === 'open') return `url(#${this.markerId('open')})`;
    if (kind === 'circle') return `url(#${this.markerId('circle')})`;
    if (kind === 'cross') return `url(#${this.markerId('cross')})`;
    return nothing;
  }

  private renderSvgDefs(): SVGTemplateResult {
    return svg`
      <defs>
        <marker
          id="${this.markerId('arrow')}"
          viewBox="0 0 10 10"
          refX="8.5"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M 1 1.5 L 9 5 L 1 8.5 z" class="mm-marker-fill" />
        </marker>
        <marker
          id="${this.markerId('arrow-start')}"
          viewBox="0 0 10 10"
          refX="1.5"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto"
        >
          <path d="M 9 1.5 L 1 5 L 9 8.5 z" class="mm-marker-fill" />
        </marker>
        <marker
          id="${this.markerId('open')}"
          viewBox="0 0 10 10"
          refX="8.5"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M 1.5 1.5 L 8.5 5 L 1.5 8.5" class="mm-marker-stroke" />
        </marker>
        <marker
          id="${this.markerId('circle')}"
          viewBox="0 0 10 10"
          refX="5"
          refY="5"
          markerWidth="6.5"
          markerHeight="6.5"
        >
          <circle cx="5" cy="5" r="3" class="mm-marker-fill" />
        </marker>
        <marker
          id="${this.markerId('cross')}"
          viewBox="0 0 10 10"
          refX="5"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto"
        >
          <path d="M 2 2 L 8 8 M 8 2 L 2 8" class="mm-marker-stroke" />
        </marker>
      </defs>
    `;
  }

  private renderCenteredLines(
    lines: string[],
    cx: number,
    cy: number,
    lineHeight = 19,
    className = 'mm-node-label',
    fillOverride?: string
  ): SVGTemplateResult {
    const startY = cy - ((lines.length - 1) * lineHeight) / 2;
    return svg`
      <text
        x="${cx}"
        y="${startY}"
        text-anchor="middle"
        dominant-baseline="central"
        class="${className}"
        fill="${fillOverride || nothing}"
      >
        ${lines.map(
          (line, idx) =>
            svg`<tspan x="${cx}" y="${startY + idx * lineHeight}" dominant-baseline="central">${line || ' '}</tspan>`
        )}
      </text>
    `;
  }

  private renderNoteBox(
    note:
      | LaidOutStateNote
      | { x: number; y: number; width: number; height: number; lines: string[]; anchorX?: number; anchorY?: number }
  ): SVGTemplateResult {
    const { x, y, width: w, height: h, lines } = note;
    const fold = 8;
    const pts = `${x},${y} ${x + w - fold},${y} ${x + w},${y + fold} ${x + w},${y + h} ${x},${y + h}`;
    const foldPts = `${x + w - fold},${y} ${x + w - fold},${y + fold} ${x + w},${y + fold}`;
    const anchorX = 'anchorX' in note ? note.anchorX : undefined;
    const anchorY = 'anchorY' in note ? note.anchorY : undefined;

    return svg`
      <g>
        ${anchorX !== undefined && anchorY !== undefined
          ? svg`<line
              x1="${anchorX}"
              y1="${anchorY}"
              x2="${x + w / 2 < anchorX ? x + w : x}"
              y2="${y + h / 2}"
              class="mm-note-link"
            />`
          : nothing}
        <polygon points="${pts}" class="mm-note-box" />
        <polygon points="${foldPts}" class="mm-note-fold" />
        ${this.renderCenteredLines(lines, x + w / 2, y + h / 2, 17, 'mm-note-text')}
      </g>
    `;
  }

  private renderFlowNode(node: LaidOutFlowNode, includeNotes = true): SVGTemplateResult {
    const { x, y, width: w, height: h, shape, lines, style, stateRole } = node;
    const cx = x + w / 2;
    const cy = y + h / 2;
    const fill = style?.fill || nothing;
    const stroke = style?.stroke || nothing;
    const textFill = style?.color || contrastTextForFill(style?.fill) || undefined;
    const strokeW = style?.strokeWidth || nothing;
    const dash = style?.strokeDasharray || nothing;

    // State pseudostates & composite state containers
    if (stateRole === 'start') {
      return svg`
        <g>
          <circle cx="${cx}" cy="${cy}" r="${Math.min(w, h) / 2}" class="mm-state-start" />
        </g>
      `;
    }

    if (stateRole === 'end') {
      const r = Math.min(w, h) / 2;
      return svg`
        <g>
          <circle cx="${cx}" cy="${cy}" r="${r}" class="mm-state-end-outer" />
          <circle cx="${cx}" cy="${cy}" r="${r * 0.56}" class="mm-state-end-inner" />
        </g>
      `;
    }

    if (stateRole === 'fork' || stateRole === 'join') {
      return svg`
        <g>
          <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" ry="4" class="mm-state-bar" />
        </g>
      `;
    }

    if (stateRole === 'composite') {
      const titleH = Math.max(30, lines.length * 18 + 16);
      return svg`
        <g>
          <rect
            x="${x}"
            y="${y}"
            width="${w}"
            height="${h}"
            rx="10"
            ry="10"
            class="mm-state-composite"
            fill="${fill}"
            stroke="${stroke}"
          />
          <line x1="${x}" y1="${y + titleH}" x2="${x + w}" y2="${y + titleH}" class="mm-state-composite-sep" />
          ${this.renderCenteredLines(lines, cx, y + titleH / 2, 18, 'mm-node-label', textFill)}
          ${(node.regions || []).map((region, idx) => this.renderStateRegion(region, idx > 0))}
          ${includeNotes ? (node.notes || []).map((n) => this.renderNoteBox(n)) : nothing}
        </g>
      `;
    }

    let shapeEl: SVGTemplateResult;
    switch (shape) {
      case 'round':
        shapeEl = svg`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" ry="8" class="mm-node-shape" fill="${fill}" stroke="${stroke}" stroke-width="${strokeW}" stroke-dasharray="${dash}" />`;
        break;
      case 'stadium': {
        const r = h / 2;
        shapeEl = svg`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" ry="${r}" class="mm-node-shape" fill="${fill}" stroke="${stroke}" stroke-width="${strokeW}" stroke-dasharray="${dash}" />`;
        break;
      }
      case 'subroutine':
        shapeEl = svg`
          <g>
            <rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2" ry="2" class="mm-node-shape" fill="${fill}" stroke="${stroke}" stroke-width="${strokeW}" />
            <line x1="${x + 8}" y1="${y}" x2="${x + 8}" y2="${y + h}" class="mm-node-inner" stroke="${stroke}" />
            <line x1="${x + w - 8}" y1="${y}" x2="${x + w - 8}" y2="${y + h}" class="mm-node-inner" stroke="${stroke}" />
          </g>
        `;
        break;
      case 'cylinder': {
        const capRy = 7;
        const rx = w / 2;
        const topY = y + capRy;
        const botY = y + h - capRy;
        const bodyPath = `M ${x} ${topY} A ${rx} ${capRy} 0 0 1 ${x + w} ${topY} L ${x + w} ${botY} A ${rx} ${capRy} 0 0 1 ${x} ${botY} Z`;
        shapeEl = svg`
          <g>
            <path d="${bodyPath}" class="mm-node-shape" fill="${fill}" stroke="${stroke}" stroke-width="${strokeW}" />
            <path d="M ${x} ${topY} A ${rx} ${capRy} 0 0 0 ${x + w} ${topY}" class="mm-node-inner" stroke="${stroke}" />
          </g>
        `;
        break;
      }
      case 'circle':
        shapeEl = svg`<circle cx="${cx}" cy="${cy}" r="${Math.min(w, h) / 2}" class="mm-node-shape" fill="${fill}" stroke="${stroke}" stroke-width="${strokeW}" />`;
        break;
      case 'doublecircle': {
        const r = Math.min(w, h) / 2;
        shapeEl = svg`
          <g>
            <circle cx="${cx}" cy="${cy}" r="${r}" class="mm-node-shape" fill="${fill}" stroke="${stroke}" stroke-width="${strokeW}" />
            <circle cx="${cx}" cy="${cy}" r="${Math.max(4, r - 4.5)}" class="mm-node-inner" stroke="${stroke}" />
          </g>
        `;
        break;
      }
      case 'diamond': {
        const pts = `${cx},${y} ${x + w},${cy} ${cx},${y + h} ${x},${cy}`;
        shapeEl = svg`<polygon points="${pts}" class="mm-node-shape" fill="${fill}" stroke="${stroke}" stroke-width="${strokeW}" />`;
        break;
      }
      case 'hexagon': {
        const dx = Math.min(16, w * 0.22);
        const pts = `${x + dx},${y} ${x + w - dx},${y} ${x + w},${cy} ${x + w - dx},${y + h} ${x + dx},${y + h} ${x},${cy}`;
        shapeEl = svg`<polygon points="${pts}" class="mm-node-shape" fill="${fill}" stroke="${stroke}" stroke-width="${strokeW}" />`;
        break;
      }
      case 'parallelogram': {
        const sk = Math.min(14, w * 0.18);
        const pts = `${x + sk},${y} ${x + w},${y} ${x + w - sk},${y + h} ${x},${y + h}`;
        shapeEl = svg`<polygon points="${pts}" class="mm-node-shape" fill="${fill}" stroke="${stroke}" stroke-width="${strokeW}" />`;
        break;
      }
      case 'parallelogram-alt': {
        const sk = Math.min(14, w * 0.18);
        const pts = `${x},${y} ${x + w - sk},${y} ${x + w},${y + h} ${x + sk},${y + h}`;
        shapeEl = svg`<polygon points="${pts}" class="mm-node-shape" fill="${fill}" stroke="${stroke}" stroke-width="${strokeW}" />`;
        break;
      }
      case 'trapezoid': {
        const sk = Math.min(14, w * 0.18);
        const pts = `${x + sk},${y} ${x + w - sk},${y} ${x + w},${y + h} ${x},${y + h}`;
        shapeEl = svg`<polygon points="${pts}" class="mm-node-shape" fill="${fill}" stroke="${stroke}" stroke-width="${strokeW}" />`;
        break;
      }
      case 'trapezoid-alt': {
        const sk = Math.min(14, w * 0.18);
        const pts = `${x},${y} ${x + w},${y} ${x + w - sk},${y + h} ${x + sk},${y + h}`;
        shapeEl = svg`<polygon points="${pts}" class="mm-node-shape" fill="${fill}" stroke="${stroke}" stroke-width="${strokeW}" />`;
        break;
      }
      case 'flag': {
        const notch = Math.min(13, w * 0.18);
        const pts = `${x},${y} ${x + w},${y} ${x + w},${y + h} ${x},${y + h} ${x + notch},${cy}`;
        shapeEl = svg`<polygon points="${pts}" class="mm-node-shape" fill="${fill}" stroke="${stroke}" stroke-width="${strokeW}" />`;
        break;
      }
      default:
        shapeEl = svg`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" ry="4" class="mm-node-shape" fill="${fill}" stroke="${stroke}" stroke-width="${strokeW}" stroke-dasharray="${dash}" />`;
        break;
    }

    return svg`
      <g>
        ${shapeEl}
        ${stateRole === 'choice'
          ? nothing
          : this.renderCenteredLines(lines, cx, cy, 19, 'mm-node-label', textFill)}
        ${includeNotes ? (node.notes || []).map((n) => this.renderNoteBox(n)) : nothing}
      </g>
    `;
  }

  private renderFlowEdgePath(edge: LaidOutFlowEdge): SVGTemplateResult {
    const cls =
      edge.lineStyle === 'dashed'
        ? 'mm-edge-path is-dashed'
        : edge.lineStyle === 'thick'
          ? 'mm-edge-path is-thick'
          : 'mm-edge-path';

    return svg`
      <path
        d="${edge.path}"
        class="${cls}"
        marker-start="${this.markerAttr(edge.startMarker, 'start')}"
        marker-end="${this.markerAttr(edge.endMarker, 'end')}"
      />
    `;
  }

  private renderFlowEdgeLabel(edge: LaidOutFlowEdge): SVGTemplateResult | typeof nothing {
    if (!edge.labelPos || edge.lines.length === 0) return nothing;
    return svg`
      <g>
        <rect
          x="${edge.labelPos.x - edge.labelPos.width / 2}"
          y="${edge.labelPos.y - edge.labelPos.height / 2}"
          width="${edge.labelPos.width}"
          height="${edge.labelPos.height}"
          rx="4"
          ry="4"
          class="mm-edge-label-bg"
        />
        ${this.renderCenteredLines(
          edge.lines,
          edge.labelPos.x,
          edge.labelPos.y,
          17,
          'mm-edge-label-text'
        )}
      </g>
    `;
  }

  private renderStateRegion(region: LaidOutStateRegion, withDivider: boolean): SVGTemplateResult {
    const compositeNodes = region.nodes.filter((n) => n.stateRole === 'composite');
    const leafNodes = region.nodes.filter((n) => n.stateRole !== 'composite');
    const allNotes = region.nodes.flatMap((n) => n.notes ?? []);

    return svg`
      <g>
        ${withDivider
          ? svg`<line
              x1="${region.x}"
              y1="${region.y - 7}"
              x2="${region.x + region.width}"
              y2="${region.y - 7}"
              class="mm-state-region-sep"
            />`
          : nothing}
        ${compositeNodes.map((n) => this.renderFlowNode(n, false))}
        ${region.edges.map((e) => this.renderFlowEdgePath(e))}
        ${leafNodes.map((n) => this.renderFlowNode(n, false))}
        ${allNotes.map((nt) => this.renderNoteBox(nt))}
        ${region.edges.map((e) => this.renderFlowEdgeLabel(e))}
      </g>
    `;
  }

  private svgPixelSize(layout: MermaidLayout): { width: number; height: number } {
    return {
      width: Math.max(1, Math.round(layout.width * this.zoom)),
      height: Math.max(1, Math.round(layout.height * this.zoom)),
    };
  }

  private renderFlowchartSvg(layout: FlowchartLayout): SVGTemplateResult {
    const { width, height } = this.svgPixelSize(layout);
    return svg`
      <svg
        ${ref(this.svgRef)}
        class="mermaid-svg"
        viewBox="0 0 ${layout.width} ${layout.height}"
        width="${width}"
        height="${height}"
        shape-rendering="geometricPrecision"
        text-rendering="geometricPrecision"
        role="img"
        aria-label="${layout.title || 'Flowchart diagram'}"
      >
        ${this.renderSvgDefs()}
        ${layout.subgraphs.map((sg) => svg`
          <g>
            <rect
              x="${sg.x}"
              y="${sg.y}"
              width="${sg.width}"
              height="${sg.height}"
              rx="8"
              ry="8"
              class="mm-subgraph-bg"
              fill="${sg.style?.fill || nothing}"
              stroke="${sg.style?.stroke || nothing}"
            />
            <text x="${sg.x + 12}" y="${sg.y + 19}" class="mm-subgraph-title">${sg.title}</text>
          </g>
        `)}
        ${layout.edges.map((e) => this.renderFlowEdgePath(e))}
        ${layout.nodes.map((n) => this.renderFlowNode(n))}
        ${layout.edges.map((e) => this.renderFlowEdgeLabel(e))}
      </svg>
    `;
  }

  private renderSequenceParticipant(
    p: SequenceLayout['participants'][number],
    y: number
  ): SVGTemplateResult {
    const { x, width: w, boxHeight: h, kind, lines } = p;
    if (kind === 'actor') {
      const headY = y + 10;
      const shoulderY = y + 20;
      const hipY = y + 30;
      const feetY = y + 39;
      return svg`
        <g>
          <circle cx="${x}" cy="${headY}" r="6" class="mm-seq-actor" />
          <line x1="${x}" y1="${headY + 6}" x2="${x}" y2="${hipY}" class="mm-seq-actor" />
          <line x1="${x - 10}" y1="${shoulderY}" x2="${x + 10}" y2="${shoulderY}" class="mm-seq-actor" />
          <line x1="${x}" y1="${hipY}" x2="${x - 8}" y2="${feetY}" class="mm-seq-actor" />
          <line x1="${x}" y1="${hipY}" x2="${x + 8}" y2="${feetY}" class="mm-seq-actor" />
          ${this.renderCenteredLines(lines, x, y + 48 + ((lines.length - 1) * 18) / 2, 18, 'mm-seq-participant-text')}
        </g>
      `;
    }
    return svg`
      <g>
        <rect
          x="${x - w / 2}"
          y="${y}"
          width="${w}"
          height="${h}"
          rx="6"
          ry="6"
          class="mm-seq-participant"
        />
        ${this.renderCenteredLines(lines, x, y + h / 2, 19, 'mm-seq-participant-text')}
      </g>
    `;
  }

  private renderSequenceSvg(layout: SequenceLayout): SVGTemplateResult {
    const { width, height } = this.svgPixelSize(layout);
    return svg`
      <svg
        ${ref(this.svgRef)}
        class="mermaid-svg"
        viewBox="0 0 ${layout.width} ${layout.height}"
        width="${width}"
        height="${height}"
        shape-rendering="geometricPrecision"
        text-rendering="geometricPrecision"
        role="img"
        aria-label="${layout.title || 'Sequence diagram'}"
      >
        ${this.renderSvgDefs()}

        <!-- Grouping boxes -->
        ${layout.boxes.map((b) => svg`
          <g>
            <rect
              x="${b.x}"
              y="${b.y}"
              width="${b.width}"
              height="${b.height}"
              rx="6"
              ry="6"
              class="mm-seq-box"
              fill="${b.color || nothing}"
            />
            ${b.label
              ? svg`<text x="${b.x + b.width / 2}" y="${b.y + 16}" text-anchor="middle" class="mm-seq-box-label">${b.label}</text>`
              : nothing}
          </g>
        `)}

        <!-- Lifelines -->
        ${layout.participants.map((p) => svg`
          <line
            x1="${p.x}"
            y1="${p.lifelineTopY}"
            x2="${p.x}"
            y2="${p.lifelineBottomY}"
            class="mm-seq-lifeline"
          />
        `)}

        <!-- Combined fragment blocks (loop / alt / opt / par / rect) -->
        ${layout.blocks.map((blk) => {
          const badgeW = Math.max(48, blk.kind.length * 8.5 + 20);
          const badgeH = 22;
          const tagPts = `${blk.x},${blk.y} ${blk.x + badgeW},${blk.y} ${blk.x + badgeW},${blk.y + badgeH - 5} ${blk.x + badgeW - 6},${blk.y + badgeH} ${blk.x},${blk.y + badgeH}`;
          return svg`
            <g>
              <rect
                x="${blk.x}"
                y="${blk.y}"
                width="${blk.width}"
                height="${blk.height}"
                rx="4"
                ry="4"
                class="mm-seq-block"
                fill="${blk.color || nothing}"
              />
              ${blk.kind !== 'rect'
                ? svg`
                    <polygon points="${tagPts}" class="mm-seq-block-tag" />
                    <text x="${blk.x + 8}" y="${blk.y + 14.5}" class="mm-seq-block-kind">${blk.kind}</text>
                  `
                : nothing}
              ${blk.label
                ? svg`<text x="${blk.x + badgeW + 10}" y="${blk.y + 15}" class="mm-seq-block-cond">[${blk.label}]</text>`
                : nothing}
              ${blk.dividers.map((d) => svg`
                <g>
                  <line x1="${blk.x}" y1="${d.y}" x2="${blk.x + blk.width}" y2="${d.y}" class="mm-seq-block-divider" />
                  ${d.label
                    ? svg`<text x="${blk.x + 10}" y="${d.y + 16}" class="mm-seq-block-cond">[${d.label}]</text>`
                    : nothing}
                </g>
              `)}
            </g>
          `;
        })}

        <!-- Activation boxes -->
        ${layout.activations.map((a) => svg`
          <rect x="${a.x}" y="${a.y}" width="${a.width}" height="${a.height}" rx="2" class="mm-seq-activation" />
        `)}

        <!-- Top & bottom participants -->
        ${layout.participants.map((p) => this.renderSequenceParticipant(p, p.topY))}
        ${layout.participants.map((p) => this.renderSequenceParticipant(p, p.bottomY))}

        <!-- Messages -->
        ${layout.messages.map((m) => {
          const lineClass = m.lineStyle === 'dashed' ? 'mm-seq-msg-line is-dashed' : 'mm-seq-msg-line';
          const markerEnd = this.markerAttr(m.arrowKind, 'end');
          const d = m.isSelf
            ? `M ${m.fromX} ${m.y} L ${m.fromX + m.selfLoopWidth} ${m.y} L ${m.fromX + m.selfLoopWidth} ${m.y + m.selfLoopHeight} L ${m.fromX + 2} ${m.y + m.selfLoopHeight}`
            : `M ${m.fromX} ${m.y} L ${m.toX} ${m.y}`;

          const numCx = m.isSelf
            ? m.fromX + 12
            : m.fromX + (m.toX > m.fromX ? 14 : -14);

          return svg`
            <g>
              <path d="${d}" class="${lineClass}" marker-end="${markerEnd}" />
              ${m.numberLabel
                ? svg`
                    <circle cx="${numCx}" cy="${m.y}" r="8.5" class="mm-seq-num-bg" />
                    <text x="${numCx}" y="${m.y}" text-anchor="middle" dominant-baseline="central" class="mm-seq-num-text">${m.numberLabel}</text>
                  `
                : nothing}
              ${m.lines.length > 0
                ? svg`
                    <g>
                      <rect
                        x="${m.labelX - m.labelWidth / 2}"
                        y="${m.labelY - m.labelHeight / 2}"
                        width="${m.labelWidth}"
                        height="${m.labelHeight}"
                        rx="4"
                        ry="4"
                        class="mm-edge-label-bg"
                      />
                      ${this.renderCenteredLines(m.lines, m.labelX, m.labelY, 18, 'mm-seq-msg-label')}
                    </g>
                  `
                : nothing}
            </g>
          `;
        })}

        <!-- Notes -->
        ${layout.notes.map((n) => this.renderNoteBox(n))}
      </svg>
    `;
  }

  private renderStateSvg(layout: StateDiagramLayout): SVGTemplateResult {
    const { width, height } = this.svgPixelSize(layout);
    const compositeNodes = layout.nodes.filter((n) => n.stateRole === 'composite');
    const leafNodes = layout.nodes.filter((n) => n.stateRole !== 'composite');
    const allNotes = layout.nodes.flatMap((n) => n.notes ?? []);

    return svg`
      <svg
        ${ref(this.svgRef)}
        class="mermaid-svg"
        viewBox="0 0 ${layout.width} ${layout.height}"
        width="${width}"
        height="${height}"
        shape-rendering="geometricPrecision"
        text-rendering="geometricPrecision"
        role="img"
        aria-label="${layout.title || 'State diagram'}"
      >
        ${this.renderSvgDefs()}
        ${compositeNodes.map((n) => this.renderFlowNode(n, false))}
        ${layout.edges.map((e) => this.renderFlowEdgePath(e))}
        ${leafNodes.map((n) => this.renderFlowNode(n, false))}
        ${allNotes.map((nt) => this.renderNoteBox(nt))}
        ${layout.edges.map((e) => this.renderFlowEdgeLabel(e))}
      </svg>
    `;
  }

  private kindLabel(kind: MermaidDiagramKind | null, t: ReturnType<typeof getTranslation>['mermaid']): string {
    if (kind === 'flowchart') return t.kindFlowchart;
    if (kind === 'sequence') return t.kindSequence;
    if (kind === 'state') return t.kindState;
    return 'Mermaid';
  }

  render() {
    const t = getTranslation(this.currentLang).mermaid;
    const result = this.parsed;
    if (!result) return nothing;

    const layout = result.layout;
    const zoomPct = Math.round(this.zoom * 100);
    const kindText = this.kindLabel(result.kind, t);
    const headerTitle = result.title || kindText;

    return html`
      <div class="mermaid-card ${this.expanded ? 'is-expanded' : ''}">
        <div class="mermaid-header">
          <div class="mermaid-title-wrap">
            <span class="mermaid-title-icon">${iconDiagram(15)}</span>
            <span class="mermaid-title">${headerTitle}</span>
            ${result.title ? html`<span class="mermaid-kind-label">· ${kindText}</span>` : nothing}
          </div>
          <div class="mermaid-toolbar">
            ${layout && !this.showSource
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
          : layout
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
                    style="transform: translate(${this.panX}px, ${this.panY}px);"
                  >
                    ${layout.kind === 'flowchart'
                      ? this.renderFlowchartSvg(layout)
                      : layout.kind === 'sequence'
                        ? this.renderSequenceSvg(layout)
                        : this.renderStateSvg(layout)}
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
