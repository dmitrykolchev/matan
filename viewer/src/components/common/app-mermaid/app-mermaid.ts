import { LitElement, html, nothing, svg, SVGTemplateResult } from 'lit';
import { customElement, property, state } from 'lit/decorators.js';
import { getTranslation } from '../../../i18n';
import { store } from '../../../state/store';
import { SupportedLang } from '../../../types';
import {
  parseMermaidDiagram,
  type EdgeArrowKind,
  type FlowchartLayout,
  type LaidOutFlowEdge,
  type LaidOutFlowNode,
  type LaidOutStateNote,
  type LaidOutStateRegion,
  type MermaidDiagramKind,
  type MermaidParseResult,
  type SequenceLayout,
  type StateDiagramLayout,
} from '../../../domain/mermaid';
import {
  iconCheck,
  iconCode,
  iconCopy,
  iconDiagram,
  iconRotateCcw,
  iconZoomIn,
  iconZoomOut,
} from '../icons';
import styles from './app-mermaid.css';

let mermaidInstanceCounter = 0;

@customElement('app-mermaid')
export class AppMermaid extends LitElement {
  static styles = styles;

  @property({ type: String }) spec = '';
  @property({ attribute: false }) preParsed: MermaidParseResult | null = null;

  @state() private parsed: MermaidParseResult | null = null;
  @state() private currentLang: SupportedLang = store.customization.language;
  @state() private zoom = 1;
  @state() private panX = 0;
  @state() private panY = 0;
  @state() private dragging = false;
  @state() private showSource = false;
  @state() private copied = false;

  private readonly uid = ++mermaidInstanceCounter;
  private unsubscribeStore?: () => void;
  private copyTimer: number | null = null;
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
    if (this.copyTimer !== null) {
      window.clearTimeout(this.copyTimer);
      this.copyTimer = null;
    }
  }

  protected willUpdate(changed: Map<string, unknown>) {
    if (changed.has('spec') || changed.has('preParsed')) {
      this.parsed = this.preParsed ?? parseMermaidDiagram(this.spec);
      this.zoom = 1;
      this.panX = 0;
      this.panY = 0;
      this.showSource = false;
    }
  }

  private resetView() {
    this.zoom = 1;
    this.panX = 0;
    this.panY = 0;
  }

  private zoomBy(factor: number) {
    this.zoom = Math.min(3.5, Math.max(0.35, Math.round(this.zoom * factor * 100) / 100));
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
    // Only zoom when Ctrl/Meta is held so scrolling through chapters is never trapped
    if (!e.ctrlKey && !e.metaKey) return;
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
    lineHeight = 17,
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
          (line, idx) => svg`<tspan x="${cx}" y="${startY + idx * lineHeight}">${line || ' '}</tspan>`
        )}
      </text>
    `;
  }

  private renderNoteBox(note: LaidOutStateNote | { x: number; y: number; width: number; height: number; lines: string[]; anchorX?: number; anchorY?: number }): SVGTemplateResult {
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
        ${this.renderCenteredLines(lines, x + w / 2, y + h / 2, 16, 'mm-note-text')}
      </g>
    `;
  }

  private renderFlowNode(node: LaidOutFlowNode): SVGTemplateResult {
    const { x, y, width: w, height: h, shape, lines, style, stateRole } = node;
    const cx = x + w / 2;
    const cy = y + h / 2;
    const fill = style?.fill || nothing;
    const stroke = style?.stroke || nothing;
    const textFill = style?.color || undefined;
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
      const titleH = Math.max(26, lines.length * 18 + 12);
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
          ${this.renderCenteredLines(lines, cx, y + titleH / 2, 17, 'mm-node-label', textFill)}
          ${(node.regions || []).map((region, idx) => this.renderStateRegion(region, idx > 0))}
          ${(node.notes || []).map((n) => this.renderNoteBox(n))}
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
          : this.renderCenteredLines(lines, cx, cy, 17, 'mm-node-label', textFill)}
        ${(node.notes || []).map((n) => this.renderNoteBox(n))}
      </g>
    `;
  }

  private renderFlowEdge(edge: LaidOutFlowEdge): SVGTemplateResult {
    const cls =
      edge.lineStyle === 'dashed'
        ? 'mm-edge-path is-dashed'
        : edge.lineStyle === 'thick'
          ? 'mm-edge-path is-thick'
          : 'mm-edge-path';

    return svg`
      <g>
        <path
          d="${edge.path}"
          class="${cls}"
          marker-start="${this.markerAttr(edge.startMarker, 'start')}"
          marker-end="${this.markerAttr(edge.endMarker, 'end')}"
        />
        ${edge.labelPos && edge.lines.length > 0
          ? svg`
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
                  15,
                  'mm-edge-label-text'
                )}
              </g>
            `
          : nothing}
      </g>
    `;
  }

  private renderStateRegion(region: LaidOutStateRegion, withDivider: boolean): SVGTemplateResult {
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
        ${region.edges.map((e) => this.renderFlowEdge(e))}
        ${region.nodes.map((n) => this.renderFlowNode(n))}
      </g>
    `;
  }

  private renderFlowchartSvg(layout: FlowchartLayout): SVGTemplateResult {
    return svg`
      <svg
        class="mermaid-svg"
        viewBox="0 0 ${layout.width} ${layout.height}"
        width="${layout.width}"
        height="${layout.height}"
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
            <text x="${sg.x + 12}" y="${sg.y + 18}" class="mm-subgraph-title">${sg.title}</text>
          </g>
        `)}
        ${layout.edges.map((e) => this.renderFlowEdge(e))}
        ${layout.nodes.map((n) => this.renderFlowNode(n))}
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
          ${this.renderCenteredLines(lines, x, y + 48 + ((lines.length - 1) * 16) / 2, 16, 'mm-seq-participant-text')}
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
        ${this.renderCenteredLines(lines, x, y + h / 2, 17, 'mm-seq-participant-text')}
      </g>
    `;
  }

  private renderSequenceSvg(layout: SequenceLayout): SVGTemplateResult {
    return svg`
      <svg
        class="mermaid-svg"
        viewBox="0 0 ${layout.width} ${layout.height}"
        width="${layout.width}"
        height="${layout.height}"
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
              ? svg`<text x="${b.x + b.width / 2}" y="${b.y + 15}" text-anchor="middle" class="mm-seq-box-label">${b.label}</text>`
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
          const badgeW = Math.max(46, blk.kind.length * 8 + 18);
          const badgeH = 20;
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
                    <text x="${blk.x + 8}" y="${blk.y + 13.5}" class="mm-seq-block-kind">${blk.kind}</text>
                  `
                : nothing}
              ${blk.label
                ? svg`<text x="${blk.x + badgeW + 10}" y="${blk.y + 14}" class="mm-seq-block-cond">[${blk.label}]</text>`
                : nothing}
              ${blk.dividers.map((d) => svg`
                <g>
                  <line x1="${blk.x}" y1="${d.y}" x2="${blk.x + blk.width}" y2="${d.y}" class="mm-seq-block-divider" />
                  ${d.label
                    ? svg`<text x="${blk.x + 10}" y="${d.y + 15}" class="mm-seq-block-cond">[${d.label}]</text>`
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
            ? m.fromX + m.selfLoopWidth + 10
            : m.fromX + (m.toX > m.fromX ? 14 : -14);

          return svg`
            <g>
              <path d="${d}" class="${lineClass}" marker-end="${markerEnd}" />
              ${m.numberLabel
                ? svg`
                    <circle cx="${numCx}" cy="${m.y}" r="8" class="mm-seq-num-bg" />
                    <text x="${numCx}" y="${m.y}" text-anchor="middle" dominant-baseline="central" class="mm-seq-num-text">${m.numberLabel}</text>
                  `
                : nothing}
              ${m.isSelf
                ? svg`
                    <text
                      x="${m.labelX}"
                      y="${m.labelY}"
                      text-anchor="start"
                      dominant-baseline="central"
                      class="mm-seq-msg-label"
                    >
                      ${m.lines.map(
                        (line, idx) => svg`<tspan x="${m.labelX}" y="${m.labelY + idx * 15}">${line}</tspan>`
                      )}
                    </text>
                  `
                : this.renderCenteredLines(m.lines, m.labelX, m.labelY, 15, 'mm-seq-msg-label')}
            </g>
          `;
        })}

        <!-- Notes -->
        ${layout.notes.map((n) => this.renderNoteBox(n))}
      </svg>
    `;
  }

  private renderStateSvg(layout: StateDiagramLayout): SVGTemplateResult {
    return svg`
      <svg
        class="mermaid-svg"
        viewBox="0 0 ${layout.width} ${layout.height}"
        width="${layout.width}"
        height="${layout.height}"
        role="img"
        aria-label="${layout.title || 'State diagram'}"
      >
        ${this.renderSvgDefs()}
        ${layout.edges.map((e) => this.renderFlowEdge(e))}
        ${layout.nodes.map((n) => this.renderFlowNode(n))}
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
      <div class="mermaid-card">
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
                    title="${t.resetView}"
                    aria-label="${t.resetView}"
                    @click="${() => this.resetView()}"
                  >
                    ${iconRotateCcw(14)}
                    <span class="mermaid-tool-label">${t.resetShort}</span>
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
          </div>
        </div>

        ${this.showSource
          ? html`<pre class="mermaid-source-pre">${this.spec}</pre>`
          : layout
            ? html`
                <div
                  class="mermaid-stage ${this.dragging ? 'is-dragging' : ''}"
                  title="${t.interactionHint}"
                  @pointerdown="${(e: PointerEvent) => this.handlePointerDown(e)}"
                  @pointermove="${(e: PointerEvent) => this.handlePointerMove(e)}"
                  @pointerup="${(e: PointerEvent) => this.handlePointerUp(e)}"
                  @pointercancel="${(e: PointerEvent) => this.handlePointerUp(e)}"
                  @wheel="${(e: WheelEvent) => this.handleWheel(e)}"
                  @dblclick="${() => this.resetView()}"
                >
                  <div
                    class="mermaid-viewport"
                    style="transform: translate(${this.panX}px, ${this.panY}px) scale(${this.zoom});"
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
