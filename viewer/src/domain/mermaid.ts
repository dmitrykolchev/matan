export type MermaidDiagramKind = 'flowchart' | 'sequence' | 'state';

export type MermaidDirection = 'TD' | 'TB' | 'BT' | 'LR' | 'RL';

export type FlowNodeShape =
  | 'rect'
  | 'round'
  | 'stadium'
  | 'subroutine'
  | 'cylinder'
  | 'circle'
  | 'doublecircle'
  | 'diamond'
  | 'hexagon'
  | 'parallelogram'
  | 'parallelogram-alt'
  | 'trapezoid'
  | 'trapezoid-alt'
  | 'flag';

export type EdgeLineStyle = 'solid' | 'dashed' | 'thick';
export type EdgeArrowKind = 'none' | 'arrow' | 'circle' | 'cross' | 'open';

export interface MermaidNodeStyle {
  fill?: string;
  stroke?: string;
  color?: string;
  strokeWidth?: string;
  strokeDasharray?: string;
}

export interface Point2D {
  x: number;
  y: number;
}

export interface LayoutBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface LaidOutFlowNode extends LayoutBox {
  id: string;
  label: string;
  lines: string[];
  shape: FlowNodeShape;
  style?: MermaidNodeStyle;
  stateRole?: 'start' | 'end' | 'choice' | 'fork' | 'join' | 'state' | 'composite';
  regions?: LaidOutStateRegion[];
  notes?: LaidOutStateNote[];
}

export interface LaidOutStateNote extends LayoutBox {
  text: string;
  lines: string[];
  side: 'left' | 'right';
  anchorX: number;
  anchorY: number;
}

export interface LaidOutStateRegion extends LayoutBox {
  nodes: LaidOutFlowNode[];
  edges: LaidOutFlowEdge[];
}

export interface LaidOutFlowEdge {
  id: string;
  from: string;
  to: string;
  label: string;
  lines: string[];
  lineStyle: EdgeLineStyle;
  startMarker: EdgeArrowKind;
  endMarker: EdgeArrowKind;
  path: string;
  labelPos?: Point2D & { width: number; height: number };
}

export interface LaidOutSubgraph extends LayoutBox {
  id: string;
  title: string;
  depth: number;
  style?: MermaidNodeStyle;
}

export interface FlowchartLayout {
  kind: 'flowchart';
  title?: string;
  direction: MermaidDirection;
  width: number;
  height: number;
  subgraphs: LaidOutSubgraph[];
  nodes: LaidOutFlowNode[];
  edges: LaidOutFlowEdge[];
}

export interface SequenceParticipantLayout {
  id: string;
  alias: string;
  lines: string[];
  kind: 'participant' | 'actor';
  x: number;
  width: number;
  boxHeight: number;
  topY: number;
  bottomY: number;
  lifelineTopY: number;
  lifelineBottomY: number;
}

export interface SequenceBoxLayout extends LayoutBox {
  label: string;
  color?: string;
}

export interface SequenceActivationLayout extends LayoutBox {}

export interface SequenceMessageLayout {
  index: number;
  numberLabel?: string;
  from: string;
  to: string;
  fromX: number;
  toX: number;
  y: number;
  label: string;
  lines: string[];
  lineStyle: EdgeLineStyle;
  arrowKind: EdgeArrowKind;
  isSelf: boolean;
  selfLoopWidth: number;
  selfLoopHeight: number;
  labelX: number;
  labelY: number;
  labelWidth: number;
  labelHeight: number;
}

export interface SequenceNoteLayout extends LayoutBox {
  text: string;
  lines: string[];
}

export interface SequenceDividerLayout {
  y: number;
  kind: string;
  label: string;
}

export interface SequenceBlockLayout extends LayoutBox {
  kind: 'loop' | 'alt' | 'opt' | 'par' | 'critical' | 'break' | 'rect';
  label: string;
  color?: string;
  dividers: SequenceDividerLayout[];
}

export interface SequenceLayout {
  kind: 'sequence';
  title?: string;
  width: number;
  height: number;
  boxes: SequenceBoxLayout[];
  participants: SequenceParticipantLayout[];
  activations: SequenceActivationLayout[];
  blocks: SequenceBlockLayout[];
  messages: SequenceMessageLayout[];
  notes: SequenceNoteLayout[];
}

export interface StateDiagramLayout {
  kind: 'state';
  title?: string;
  direction: MermaidDirection;
  width: number;
  height: number;
  nodes: LaidOutFlowNode[];
  edges: LaidOutFlowEdge[];
}

export type MermaidLayout = FlowchartLayout | SequenceLayout | StateDiagramLayout;

export interface MermaidParseResult {
  ok: boolean;
  kind: MermaidDiagramKind | null;
  title?: string;
  layout: MermaidLayout | null;
  errors: string[];
}

// ============================================================
// Shared helpers: frontmatter, text sanitization & measurement
// ============================================================

const HTML_BR_RE = /<br\s*\/?>/gi;
const SAFE_COLOR_RE = /^(#[0-9a-fA-F]{3,8}|rgb\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}\s*\)|rgba\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*(?:0|1|0?\.\d+)\s*\)|[a-zA-Z]{3,24}|transparent)$/;

function cleanLabelText(raw: string): string {
  let text = (raw || '').trim();
  if (
    (text.startsWith('"') && text.endsWith('"') && text.length >= 2) ||
    (text.startsWith("'") && text.endsWith("'") && text.length >= 2)
  ) {
    text = text.slice(1, -1);
  }
  return text
    .replace(HTML_BR_RE, '\n')
    .replace(/\\n/g, '\n')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"');
}

function splitLines(label: string): string[] {
  const parts = label.split('\n').map((l) => l.trimEnd());
  return parts.length ? parts : [''];
}

function estimateCharWidth(ch: string, fontSize: number): number {
  if (ch === ' ') return fontSize * 0.34;
  if ('iIl1!|.,:;`\'"'.includes(ch)) return fontSize * 0.36;
  if ('mwMW@#%&ЖШЩФЮМДЛПТжшщфюмдлптбгкныъьэя'.includes(ch)) return fontSize * 0.78;
  if (ch >= 'A' && ch <= 'Z') return fontSize * 0.68;
  if (ch >= 'А' && ch <= 'Я') return fontSize * 0.7;
  if (ch >= 'а' && ch <= 'я') return fontSize * 0.6;
  return fontSize * 0.58;
}

export function estimateTextWidth(text: string, fontSize = 14): number {
  let w = 0;
  for (let i = 0; i < text.length; i++) {
    w += estimateCharWidth(text[i], fontSize);
  }
  return Math.ceil(w);
}

function measureLines(lines: string[], fontSize = 14, lineHeight = 20): { width: number; height: number } {
  let maxW = 0;
  for (const line of lines) {
    const w = estimateTextWidth(line, fontSize);
    if (w > maxW) maxW = w;
  }
  return {
    width: Math.max(28, maxW),
    height: Math.max(lineHeight, lines.length * lineHeight),
  };
}

export function contrastTextForFill(fillColor: string | undefined): string | undefined {
  if (!fillColor) return undefined;
  const trimmed = fillColor.trim();
  let r: number;
  let g: number;
  let b: number;

  const hex3 = /^#([0-9a-fA-F]{3})$/.exec(trimmed);
  const hex6 = /^#([0-9a-fA-F]{6})(?:[0-9a-fA-F]{2})?$/.exec(trimmed);
  const rgbM = /^rgba?\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})/.exec(trimmed);

  if (hex3) {
    r = parseInt(hex3[1][0] + hex3[1][0], 16);
    g = parseInt(hex3[1][1] + hex3[1][1], 16);
    b = parseInt(hex3[1][2] + hex3[1][2], 16);
  } else if (hex6) {
    r = parseInt(hex6[1].slice(0, 2), 16);
    g = parseInt(hex6[1].slice(2, 4), 16);
    b = parseInt(hex6[1].slice(4, 6), 16);
  } else if (rgbM) {
    r = Math.min(255, Number(rgbM[1]));
    g = Math.min(255, Number(rgbM[2]));
    b = Math.min(255, Number(rgbM[3]));
  } else {
    return undefined;
  }

  const lum = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  return lum > 0.56 ? '#0f172a' : '#f8fafc';
}

function sanitizeColor(value: string | undefined): string | undefined {
  if (!value) return undefined;
  const trimmed = value.trim();
  return SAFE_COLOR_RE.test(trimmed) ? trimmed : undefined;
}

function parseStyleDecl(raw: string): MermaidNodeStyle {
  const style: MermaidNodeStyle = {};
  for (const part of raw.split(',')) {
    const idx = part.indexOf(':');
    if (idx < 0) continue;
    const key = part.slice(0, idx).trim().toLowerCase();
    const val = part.slice(idx + 1).trim();
    if (key === 'fill') style.fill = sanitizeColor(val);
    else if (key === 'stroke') style.stroke = sanitizeColor(val);
    else if (key === 'color') style.color = sanitizeColor(val);
    else if (key === 'stroke-width' && /^\d+(?:\.\d+)?(px)?$/.test(val)) style.strokeWidth = val;
    else if (key === 'stroke-dasharray' && /^[\d\s,]+$/.test(val)) style.strokeDasharray = val;
  }
  return style;
}

function preprocessLines(source: string): { lines: string[]; title?: string } {
  const rawLines = (source || '').replace(/\r\n?/g, '\n').split('\n');
  let title: string | undefined;
  let startIdx = 0;

  // Optional YAML frontmatter: --- ... title: ... ---
  if (rawLines.length > 0 && rawLines[0].trim() === '---') {
    let endIdx = -1;
    for (let i = 1; i < rawLines.length; i++) {
      if (rawLines[i].trim() === '---') {
        endIdx = i;
        break;
      }
      const m = /^title\s*:\s*(.+)$/i.exec(rawLines[i].trim());
      if (m) {
        title = cleanLabelText(m[1]);
      }
    }
    if (endIdx >= 0) startIdx = endIdx + 1;
  }

  const lines: string[] = [];
  for (let i = startIdx; i < rawLines.length; i++) {
    const line = rawLines[i];
    // Strip %% comments while respecting quoted strings
    let stripped = '';
    let inQuote: string | null = null;
    for (let j = 0; j < line.length; j++) {
      const ch = line[j];
      if ((ch === '"' || ch === "'") && line[j - 1] !== '\\') {
        if (inQuote === ch) inQuote = null;
        else if (!inQuote) inQuote = ch;
      }
      if (!inQuote && ch === '%' && line[j + 1] === '%') {
        break;
      }
      stripped += ch;
    }
    const accTitle = /^accTitle\s*:\s*(.+)$/i.exec(stripped.trim());
    if (accTitle) {
      if (!title) title = cleanLabelText(accTitle[1]);
      continue;
    }
    if (/^accDescr\s*:/i.test(stripped.trim())) continue;
    if (stripped.trim()) lines.push(stripped);
  }
  return { lines, title };
}

function splitSemicolonStatements(line: string): string[] {
  const out: string[] = [];
  let cur = '';
  let quote: string | null = null;
  let depthParen = 0;
  let depthBracket = 0;
  let depthBrace = 0;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if ((ch === '"' || ch === "'") && line[i - 1] !== '\\') {
      if (quote === ch) quote = null;
      else if (!quote) quote = ch;
    } else if (!quote) {
      if (ch === '(') depthParen++;
      else if (ch === ')') depthParen = Math.max(0, depthParen - 1);
      else if (ch === '[') depthBracket++;
      else if (ch === ']') depthBracket = Math.max(0, depthBracket - 1);
      else if (ch === '{') depthBrace++;
      else if (ch === '}') depthBrace = Math.max(0, depthBrace - 1);
      else if (ch === ';' && depthParen === 0 && depthBracket === 0 && depthBrace === 0) {
        if (cur.trim()) out.push(cur.trim());
        cur = '';
        continue;
      }
    }
    cur += ch;
  }
  if (cur.trim()) out.push(cur.trim());
  return out;
}

// ============================================================
// Layered Graph Layout Engine (shared by Flowchart & State)
// ============================================================

interface GenericGraphNode {
  id: string;
  label: string;
  shape: FlowNodeShape;
  style?: MermaidNodeStyle;
  subgraphId?: string | null;
  stateRole?: LaidOutFlowNode['stateRole'];
  fixedWidth?: number;
  fixedHeight?: number;
  /** Optional pre-laid-out composite content */
  compositeRegions?: { layout: LaidOutStateRegion; width: number; height: number }[];
  notes?: { text: string; side: 'left' | 'right' }[];
}

interface GenericGraphEdge {
  id: string;
  from: string;
  to: string;
  label: string;
  lineStyle: EdgeLineStyle;
  startMarker: EdgeArrowKind;
  endMarker: EdgeArrowKind;
}

interface GenericSubgraph {
  id: string;
  title: string;
  parentId: string | null;
  nodeIds: string[];
  childSubgraphIds: string[];
  style?: MermaidNodeStyle;
}

function measureFlowNodeBox(node: GenericGraphNode): { width: number; height: number; lines: string[] } {
  if (node.fixedWidth !== undefined && node.fixedHeight !== undefined) {
    return { width: node.fixedWidth, height: node.fixedHeight, lines: [] };
  }

  if (node.compositeRegions && node.compositeRegions.length > 0) {
    const titleLines = splitLines(node.label || node.id);
    const titleMetrics = measureLines(titleLines, 13, 18);
    const headerH = titleMetrics.height + 16;
    let innerW = Math.max(titleMetrics.width + 32, 160);
    let innerH = 0;
    for (let i = 0; i < node.compositeRegions.length; i++) {
      const r = node.compositeRegions[i];
      innerW = Math.max(innerW, r.width);
      innerH += r.height;
      if (i > 0) innerH += 14;
    }
    return {
      width: innerW + 24,
      height: headerH + innerH + 14,
      lines: titleLines,
    };
  }

  const lines = splitLines(node.label || node.id);
  const { width: textW, height: textH } = measureLines(lines, 14, 20);

  switch (node.shape) {
    case 'circle':
    case 'doublecircle': {
      const diag = Math.ceil(Math.sqrt(textW * textW + textH * textH)) + 26;
      const size = Math.max(52, diag);
      return { width: size, height: size, lines };
    }
    case 'diamond': {
      const w = Math.max(92, Math.ceil(textW * 1.65 + textH * 0.75 + 38));
      const h = Math.max(68, Math.ceil(textH * 1.85 + 34));
      return { width: w, height: h, lines };
    }
    case 'hexagon':
      return { width: Math.max(82, textW + 48), height: Math.max(44, textH + 22), lines };
    case 'cylinder':
      return { width: Math.max(84, textW + 38), height: Math.max(56, textH + 30), lines };
    case 'stadium':
    case 'parallelogram':
    case 'parallelogram-alt':
    case 'trapezoid':
    case 'trapezoid-alt':
    case 'flag':
      return { width: Math.max(84, textW + 44), height: Math.max(42, textH + 22), lines };
    case 'subroutine':
      return { width: Math.max(90, textW + 48), height: Math.max(42, textH + 22), lines };
    default:
      return { width: Math.max(78, textW + 36), height: Math.max(42, textH + 22), lines };
  }
}

function boundaryIntersection(node: LaidOutFlowNode, target: Point2D): Point2D {
  const cx = node.x + node.width / 2;
  const cy = node.y + node.height / 2;
  const dx = target.x - cx;
  const dy = target.y - cy;
  if (Math.abs(dx) < 1e-4 && Math.abs(dy) < 1e-4) {
    return { x: cx, y: cy };
  }

  const hw = Math.max(1, node.width / 2);
  const hh = Math.max(1, node.height / 2);

  if (node.shape === 'circle' || node.shape === 'doublecircle') {
    const r = Math.min(hw, hh);
    const len = Math.hypot(dx, dy);
    return { x: cx + (dx / len) * r, y: cy + (dy / len) * r };
  }

  if (node.shape === 'diamond') {
    // |x/hw| + |y/hh| = 1
    const denom = Math.abs(dx) / hw + Math.abs(dy) / hh;
    const t = denom > 0 ? 1 / denom : 1;
    return { x: cx + dx * t, y: cy + dy * t };
  }

  // Axis-aligned rectangle intersection (works well for rect/round/stadium/subroutine/etc.)
  const tx = Math.abs(dx) > 1e-6 ? hw / Math.abs(dx) : Infinity;
  const ty = Math.abs(dy) > 1e-6 ? hh / Math.abs(dy) : Infinity;
  const t = Math.min(tx, ty);
  return { x: cx + dx * t, y: cy + dy * t };
}

function assignLayersAndOrder(
  nodeOrder: string[],
  edges: GenericGraphEdge[],
  subgraphs: Map<string, GenericSubgraph>,
  nodes: Map<string, GenericGraphNode>
): { layers: string[][]; layerOf: Map<string, number>; backEdges: Set<string> } {
  const adj = new Map<string, string[]>();
  for (const id of nodeOrder) adj.set(id, []);
  for (const e of edges) {
    if (e.from === e.to) continue;
    adj.get(e.from)?.push(e.to);
  }

  // DFS cycle detection to find back-edges
  const state = new Map<string, 0 | 1 | 2>(); // 0=unvisited, 1=visiting, 2=done
  const backEdges = new Set<string>();
  const dfs = (u: string) => {
    state.set(u, 1);
    for (const v of adj.get(u) ?? []) {
      const s = state.get(v) ?? 0;
      if (s === 1) {
        backEdges.add(`${u}->${v}`);
      } else if (s === 0) {
        dfs(v);
      }
    }
    state.set(u, 2);
  };
  for (const id of nodeOrder) {
    if ((state.get(id) ?? 0) === 0) dfs(id);
  }

  // Build DAG (reversing back-edges during ranking)
  const dagOut = new Map<string, string[]>();
  const inDegree = new Map<string, number>();
  for (const id of nodeOrder) {
    dagOut.set(id, []);
    inDegree.set(id, 0);
  }
  for (const e of edges) {
    if (e.from === e.to) continue;
    const isBack = backEdges.has(`${e.from}->${e.to}`);
    const u = isBack ? e.to : e.from;
    const v = isBack ? e.from : e.to;
    dagOut.get(u)?.push(v);
    inDegree.set(v, (inDegree.get(v) ?? 0) + 1);
  }

  // Topological longest-path layer assignment
  const queue: string[] = [];
  const layerOf = new Map<string, number>();
  for (const id of nodeOrder) {
    layerOf.set(id, 0);
    if ((inDegree.get(id) ?? 0) === 0) queue.push(id);
  }

  const topo: string[] = [];
  while (queue.length > 0) {
    const u = queue.shift()!;
    topo.push(u);
    const lu = layerOf.get(u) ?? 0;
    for (const v of dagOut.get(u) ?? []) {
      if ((layerOf.get(v) ?? 0) < lu + 1) {
        layerOf.set(v, lu + 1);
      }
      const nextIn = (inDegree.get(v) ?? 1) - 1;
      inDegree.set(v, nextIn);
      if (nextIn === 0) queue.push(v);
    }
  }

  // Safety for any disconnected/residual nodes
  for (const id of nodeOrder) {
    if (!topo.includes(id)) topo.push(id);
  }

  // Group into layers
  let maxLayer = 0;
  for (const l of layerOf.values()) {
    if (l > maxLayer) maxLayer = l;
  }
  const layers: string[][] = Array.from({ length: maxLayer + 1 }, () => []);
  for (const id of nodeOrder) {
    layers[layerOf.get(id) ?? 0].push(id);
  }

  // Build undirected neighbor lookup for barycenter crossing minimization
  const parentsOf = new Map<string, string[]>();
  const childrenOf = new Map<string, string[]>();
  for (const id of nodeOrder) {
    parentsOf.set(id, []);
    childrenOf.set(id, []);
  }
  for (const e of edges) {
    if (e.from === e.to) continue;
    const isBack = backEdges.has(`${e.from}->${e.to}`);
    const u = isBack ? e.to : e.from;
    const v = isBack ? e.from : e.to;
    childrenOf.get(u)?.push(v);
    parentsOf.get(v)?.push(u);
  }

  const orderIndex = new Map<string, number>();
  const rebuildIndex = () => {
    for (const layer of layers) {
      layer.forEach((id, idx) => orderIndex.set(id, idx));
    }
  };
  rebuildIndex();

  const initialIdx = new Map<string, number>();
  nodeOrder.forEach((id, idx) => initialIdx.set(id, idx));

  const subgraphOrder = new Map<string, number>();
  let sgIdx = 0;
  for (const id of subgraphs.keys()) subgraphOrder.set(id, sgIdx++);

  for (let pass = 0; pass < 4; pass++) {
    // Top-down pass
    for (let l = 1; l < layers.length; l++) {
      layers[l].sort((a, b) => {
        const sgA = nodes.get(a)?.subgraphId ?? null;
        const sgB = nodes.get(b)?.subgraphId ?? null;
        if (sgA !== sgB && (sgA || sgB)) {
          // Keep subgraph siblings gently clustered
          const oA = sgA ? (subgraphOrder.get(sgA) ?? 999) : 999;
          const oB = sgB ? (subgraphOrder.get(sgB) ?? 999) : 999;
          if (sgA && sgB && oA !== oB) return oA - oB;
        }
        const pa = parentsOf.get(a) ?? [];
        const pb = parentsOf.get(b) ?? [];
        const avgA = pa.length
          ? pa.reduce((s, p) => s + (orderIndex.get(p) ?? 0), 0) / pa.length
          : (initialIdx.get(a) ?? 0) * 0.01;
        const avgB = pb.length
          ? pb.reduce((s, p) => s + (orderIndex.get(p) ?? 0), 0) / pb.length
          : (initialIdx.get(b) ?? 0) * 0.01;
        if (Math.abs(avgA - avgB) > 0.05) return avgA - avgB;
        return (initialIdx.get(a) ?? 0) - (initialIdx.get(b) ?? 0);
      });
      rebuildIndex();
    }
    // Bottom-up pass
    for (let l = layers.length - 2; l >= 0; l--) {
      layers[l].sort((a, b) => {
        const ca = childrenOf.get(a) ?? [];
        const cb = childrenOf.get(b) ?? [];
        const avgA = ca.length
          ? ca.reduce((s, c) => s + (orderIndex.get(c) ?? 0), 0) / ca.length
          : (orderIndex.get(a) ?? 0);
        const avgB = cb.length
          ? cb.reduce((s, c) => s + (orderIndex.get(c) ?? 0), 0) / cb.length
          : (orderIndex.get(b) ?? 0);
        if (Math.abs(avgA - avgB) > 0.05) return avgA - avgB;
        return (initialIdx.get(a) ?? 0) - (initialIdx.get(b) ?? 0);
      });
      rebuildIndex();
    }
  }

  return { layers, layerOf, backEdges };
}

function layoutLayeredGraph(
  rawNodes: Map<string, GenericGraphNode>,
  nodeOrder: string[],
  rawEdges: GenericGraphEdge[],
  subgraphs: Map<string, GenericSubgraph>,
  direction: MermaidDirection,
  options?: { isState?: boolean }
): {
  width: number;
  height: number;
  nodes: LaidOutFlowNode[];
  edges: LaidOutFlowEdge[];
  subgraphs: LaidOutSubgraph[];
} {
  if (nodeOrder.length === 0) {
    return { width: 320, height: 120, nodes: [], edges: [], subgraphs: [] };
  }

  const horizontal = direction === 'LR' || direction === 'RL';
  const reversed = direction === 'BT' || direction === 'RL';
  const { layers, layerOf, backEdges } = assignLayersAndOrder(nodeOrder, rawEdges, subgraphs, rawNodes);

  // Measure every node
  const measured = new Map<string, { width: number; height: number; lines: string[] }>();
  for (const id of nodeOrder) {
    measured.set(id, measureFlowNodeBox(rawNodes.get(id)!));
  }

  // Reserve extra gap when edges on a layer carry labels
  const layerEdgeLabelGap = new Map<number, number>();
  for (const e of rawEdges) {
    if (!e.label || e.from === e.to) continue;
    const lA = layerOf.get(e.from) ?? 0;
    const lB = layerOf.get(e.to) ?? 0;
    const lo = Math.min(lA, lB);
    const labelMetrics = measureLines(splitLines(e.label), 12.5, 17);
    const needed = horizontal ? labelMetrics.width + 46 : labelMetrics.height + 40;
    if ((layerEdgeLabelGap.get(lo) ?? 0) < needed) {
      layerEdgeLabelGap.set(lo, needed);
    }
  }

  const NODE_GAP_CROSS = horizontal ? 42 : 48;
  const BASE_LAYER_GAP = horizontal ? 72 : 60;
  const PADDING = 32;

  // Compute primary thickness of each layer & cross extent of each layer
  const layerPrimarySize: number[] = [];
  const layerCrossSize: number[] = [];
  for (let l = 0; l < layers.length; l++) {
    let maxP = 0;
    let sumC = 0;
    const ids = layers[l];
    ids.forEach((id, idx) => {
      const m = measured.get(id)!;
      const p = horizontal ? m.width : m.height;
      const c = horizontal ? m.height : m.width;
      if (p > maxP) maxP = p;
      sumC += c;
      if (idx > 0) sumC += NODE_GAP_CROSS;
    });
    layerPrimarySize.push(maxP);
    layerCrossSize.push(sumC);
  }

  const maxCross = Math.max(120, ...layerCrossSize);

  // Extra top padding if subgraphs exist so subgraph titles fit comfortably
  const hasSubgraphs = subgraphs.size > 0;
  const padTop = hasSubgraphs ? PADDING + 22 : PADDING;
  const padLeft = PADDING;

  // Primary coordinate offsets for each layer
  const orderedLayerIndices = reversed
    ? Array.from({ length: layers.length }, (_, i) => layers.length - 1 - i)
    : Array.from({ length: layers.length }, (_, i) => i);

  const layerPrimaryOrigin = new Map<number, number>();
  let cursorP = horizontal ? padLeft : padTop;
  for (let step = 0; step < orderedLayerIndices.length; step++) {
    const l = orderedLayerIndices[step];
    layerPrimaryOrigin.set(l, cursorP);
    const gapKey = reversed ? Math.max(0, l - 1) : l;
    const extraGap = step < orderedLayerIndices.length - 1 ? Math.max(BASE_LAYER_GAP, layerEdgeLabelGap.get(gapKey) ?? 0) : 0;
    cursorP += layerPrimarySize[l] + extraGap;
  }

  const laidOutMap = new Map<string, LaidOutFlowNode>();
  const laidOutNodes: LaidOutFlowNode[] = [];

  for (let l = 0; l < layers.length; l++) {
    const ids = layers[l];
    const primaryOrigin = layerPrimaryOrigin.get(l) ?? PADDING;
    const primaryBand = layerPrimarySize[l];
    const crossStart = (horizontal ? padTop : padLeft) + (maxCross - layerCrossSize[l]) / 2;
    let cursorC = crossStart;

    for (const id of ids) {
      const raw = rawNodes.get(id)!;
      const m = measured.get(id)!;
      const nodeP = horizontal ? m.width : m.height;
      const nodeC = horizontal ? m.height : m.width;

      const x = horizontal ? primaryOrigin + (primaryBand - nodeP) / 2 : cursorC;
      const y = horizontal ? cursorC : primaryOrigin + (primaryBand - nodeP) / 2;

      const laid: LaidOutFlowNode = {
        id,
        label: raw.label,
        lines: m.lines,
        shape: raw.shape,
        style: raw.style,
        stateRole: raw.stateRole,
        x,
        y,
        width: m.width,
        height: m.height,
      };

      // If composite state, translate nested child regions into absolute coordinates
      if (raw.compositeRegions && raw.compositeRegions.length > 0) {
        const titleLines = splitLines(raw.label || raw.id);
        const titleMetrics = measureLines(titleLines, 13, 18);
        const headerH = titleMetrics.height + 16;
        let ry = y + headerH + 6;
        const innerW = m.width - 24;
        laid.regions = raw.compositeRegions.map((cr, rIdx) => {
          const offsetX = x + 12;
          const offsetY = ry;
          const shiftedNodes = shiftStateNodes(cr.layout.nodes, offsetX, offsetY);
          const shiftedEdges = shiftStateEdges(cr.layout.edges, offsetX, offsetY);
          ry += cr.height + (rIdx < raw.compositeRegions!.length - 1 ? 14 : 0);
          return {
            x: offsetX,
            y: offsetY,
            width: innerW,
            height: cr.height,
            nodes: shiftedNodes,
            edges: shiftedEdges,
          };
        });
      }

      laidOutMap.set(id, laid);
      laidOutNodes.push(laid);
      cursorC += nodeC + NODE_GAP_CROSS;
    }
  }

  // Attach state notes cleanly outside/adjacent to nodes
  if (options?.isState) {
    for (const id of nodeOrder) {
      const raw = rawNodes.get(id)!;
      const laid = laidOutMap.get(id);
      if (!raw.notes?.length || !laid) continue;
      let leftOffset = 0;
      let rightOffset = 0;
      laid.notes = raw.notes.map((n) => {
        const nLines = splitLines(n.text);
        const nm = measureLines(nLines, 12, 16);
        const nw = Math.max(78, nm.width + 20);
        const nh = Math.max(30, nm.height + 14);
        let nx: number;
        let ny: number;
        if (n.side === 'left') {
          nx = laid.x - nw - 18;
          ny = laid.y + leftOffset;
          leftOffset += nh + 8;
        } else {
          nx = laid.x + laid.width + 18;
          ny = laid.y + rightOffset;
          rightOffset += nh + 8;
        }
        return {
          text: n.text,
          lines: nLines,
          side: n.side,
          x: nx,
          y: ny,
          width: nw,
          height: nh,
          anchorX: n.side === 'left' ? laid.x : laid.x + laid.width,
          anchorY: laid.y + Math.min(laid.height / 2, 22),
        };
      });
    }
  }

  // Compute subgraph bounding boxes bottom-up (leaves before parents)
  const laidOutSubgraphs: LaidOutSubgraph[] = [];
  if (subgraphs.size > 0) {
    const sgDepth = new Map<string, number>();
    const computeDepth = (sgId: string): number => {
      if (sgDepth.has(sgId)) return sgDepth.get(sgId)!;
      const sg = subgraphs.get(sgId);
      const d = sg?.parentId ? computeDepth(sg.parentId) + 1 : 0;
      sgDepth.set(sgId, d);
      return d;
    };
    for (const sgId of subgraphs.keys()) computeDepth(sgId);

    const byDepthDesc = Array.from(subgraphs.values()).sort(
      (a, b) => (sgDepth.get(b.id) ?? 0) - (sgDepth.get(a.id) ?? 0)
    );
    const sgBoxMap = new Map<string, LaidOutSubgraph>();

    for (const sg of byDepthDesc) {
      let minX = Infinity;
      let minY = Infinity;
      let maxX = -Infinity;
      let maxY = -Infinity;

      for (const nid of sg.nodeIds) {
        const n = laidOutMap.get(nid);
        if (!n) continue;
        minX = Math.min(minX, n.x);
        minY = Math.min(minY, n.y);
        maxX = Math.max(maxX, n.x + n.width);
        maxY = Math.max(maxY, n.y + n.height);
      }
      for (const childId of sg.childSubgraphIds) {
        const c = sgBoxMap.get(childId);
        if (!c) continue;
        minX = Math.min(minX, c.x);
        minY = Math.min(minY, c.y);
        maxX = Math.max(maxX, c.x + c.width);
        maxY = Math.max(maxY, c.y + c.height);
      }

      if (!Number.isFinite(minX)) {
        minX = PADDING;
        minY = PADDING;
        maxX = PADDING + 140;
        maxY = PADDING + 60;
      }

      const titleW = estimateTextWidth(sg.title, 12) + 28;
      const padX = 16;
      const padTopSg = 28;
      const padBottomSg = 14;
      const boxW = Math.max(maxX - minX + padX * 2, titleW);
      const box: LaidOutSubgraph = {
        id: sg.id,
        title: sg.title,
        depth: sgDepth.get(sg.id) ?? 0,
        style: sg.style,
        x: minX - padX,
        y: minY - padTopSg,
        width: boxW,
        height: maxY - minY + padTopSg + padBottomSg,
      };
      sgBoxMap.set(sg.id, box);
    }

    // Emit outer-to-inner so SVG painters order encloses cleanly
    for (const sg of Array.from(sgBoxMap.values()).sort((a, b) => a.depth - b.depth)) {
      laidOutSubgraphs.push(sg);
    }
  }

  // Route edges cleanly, offsetting multi-edges and back-edges
  const pairCounter = new Map<string, number>();
  const pairTotal = new Map<string, number>();
  for (const e of rawEdges) {
    const key = e.from <= e.to ? `${e.from}|${e.to}` : `${e.to}|${e.from}`;
    pairTotal.set(key, (pairTotal.get(key) ?? 0) + 1);
  }

  const laidOutEdges: LaidOutFlowEdge[] = [];
  for (const e of rawEdges) {
    const fromNode = laidOutMap.get(e.from);
    const toNode = laidOutMap.get(e.to);
    if (!fromNode || !toNode) continue;

    const lines = e.label ? splitLines(e.label) : [];
    const lm = e.label ? measureLines(lines, 12.5, 17) : null;

    if (e.from === e.to) {
      // Self-loop on right (or bottom if LR) edge
      const loopW = 38;
      const sx = fromNode.x + fromNode.width;
      const sy = fromNode.y + fromNode.height * 0.35;
      const ex = fromNode.x + fromNode.width;
      const ey = fromNode.y + fromNode.height * 0.72;
      const cx1 = sx + loopW;
      const cy1 = sy - 8;
      const cx2 = ex + loopW;
      const cy2 = ey + 8;
      const path = `M ${r1(sx)} ${r1(sy)} C ${r1(cx1)} ${r1(cy1)}, ${r1(cx2)} ${r1(cy2)}, ${r1(ex)} ${r1(ey)}`;
      const labelPos = lm
        ? {
            x: sx + loopW * 0.8 + lm.width / 2 + 10,
            y: (sy + ey) / 2,
            width: lm.width + 16,
            height: lm.height + 8,
          }
        : undefined;
      laidOutEdges.push({ ...e, lines, path, labelPos });
      continue;
    }

    const pairKey = e.from <= e.to ? `${e.from}|${e.to}` : `${e.to}|${e.from}`;
    const idxInPair = pairCounter.get(pairKey) ?? 0;
    pairCounter.set(pairKey, idxInPair + 1);
    const totalInPair = pairTotal.get(pairKey) ?? 1;

    const isBackEdge = backEdges.has(`${e.from}->${e.to}`);
    const fromCenter = { x: fromNode.x + fromNode.width / 2, y: fromNode.y + fromNode.height / 2 };
    const toCenter = { x: toNode.x + toNode.width / 2, y: toNode.y + toNode.height / 2 };

    const vx = toCenter.x - fromCenter.x;
    const vy = toCenter.y - fromCenter.y;
    const len = Math.max(1, Math.hypot(vx, vy));
    const nx = -vy / len;
    const ny = vx / len;

    // Lateral curve offset for parallel multi-edges or back-edges
    let curveOffset = 0;
    if (totalInPair > 1) {
      curveOffset = (idxInPair - (totalInPair - 1) / 2) * 28;
    }
    if (isBackEdge) {
      curveOffset += (horizontal ? 42 : 48) * (curveOffset >= 0 ? 1 : -1);
    }

    let path: string;
    let labelPt: Point2D;

    if (Math.abs(curveOffset) > 1) {
      const midX = (fromCenter.x + toCenter.x) / 2 + nx * curveOffset;
      const midY = (fromCenter.y + toCenter.y) / 2 + ny * curveOffset;
      const pStart = boundaryIntersection(fromNode, { x: midX, y: midY });
      const pEnd = boundaryIntersection(toNode, { x: midX, y: midY });
      path = `M ${r1(pStart.x)} ${r1(pStart.y)} Q ${r1(midX)} ${r1(midY)} ${r1(pEnd.x)} ${r1(pEnd.y)}`;
      labelPt = {
        x: 0.25 * pStart.x + 0.5 * midX + 0.25 * pEnd.x,
        y: 0.25 * pStart.y + 0.5 * midY + 0.25 * pEnd.y,
      };
    } else {
      const pStart = boundaryIntersection(fromNode, toCenter);
      const pEnd = boundaryIntersection(toNode, fromCenter);
      if (horizontal) {
        const dx = (pEnd.x - pStart.x) * 0.48;
        const c1x = pStart.x + dx;
        const c1y = pStart.y;
        const c2x = pEnd.x - dx;
        const c2y = pEnd.y;
        path = `M ${r1(pStart.x)} ${r1(pStart.y)} C ${r1(c1x)} ${r1(c1y)}, ${r1(c2x)} ${r1(c2y)}, ${r1(pEnd.x)} ${r1(pEnd.y)}`;
        labelPt = {
          x: 0.125 * pStart.x + 0.375 * c1x + 0.375 * c2x + 0.125 * pEnd.x,
          y: 0.125 * pStart.y + 0.375 * c1y + 0.375 * c2y + 0.125 * pEnd.y,
        };
      } else {
        const dy = (pEnd.y - pStart.y) * 0.48;
        const c1x = pStart.x;
        const c1y = pStart.y + dy;
        const c2x = pEnd.x;
        const c2y = pEnd.y - dy;
        path = `M ${r1(pStart.x)} ${r1(pStart.y)} C ${r1(c1x)} ${r1(c1y)}, ${r1(c2x)} ${r1(c2y)}, ${r1(pEnd.x)} ${r1(pEnd.y)}`;
        labelPt = {
          x: 0.125 * pStart.x + 0.375 * c1x + 0.375 * c2x + 0.125 * pEnd.x,
          y: 0.125 * pStart.y + 0.375 * c1y + 0.375 * c2y + 0.125 * pEnd.y,
        };
      }
    }

    laidOutEdges.push({
      ...e,
      lines,
      path,
      labelPos: lm
        ? {
            x: labelPt.x,
            y: labelPt.y,
            width: lm.width + 16,
            height: lm.height + 8,
          }
        : undefined,
    });
  }

  // Normalize coordinates so everything fits with clean outer margin (including negative subgraph/back-edge extensions)
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;

  const includeBox = (b: { x: number; y: number; width: number; height: number }) => {
    minX = Math.min(minX, b.x);
    minY = Math.min(minY, b.y);
    maxX = Math.max(maxX, b.x + b.width);
    maxY = Math.max(maxY, b.y + b.height);
  };

  laidOutNodes.forEach((n) => {
    includeBox(n);
    n.notes?.forEach(includeBox);
  });
  laidOutSubgraphs.forEach(includeBox);
  laidOutEdges.forEach((e) => {
    if (e.labelPos) {
      minX = Math.min(minX, e.labelPos.x - e.labelPos.width / 2);
      maxX = Math.max(maxX, e.labelPos.x + e.labelPos.width / 2);
      minY = Math.min(minY, e.labelPos.y - e.labelPos.height / 2);
      maxY = Math.max(maxY, e.labelPos.y + e.labelPos.height / 2);
    }
    // Include path control points coarsely so back-edge arcs never clip
    for (const m of e.path.matchAll(/(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)/g)) {
      const px = Number(m[1]);
      const py = Number(m[2]);
      minX = Math.min(minX, px - 6);
      maxX = Math.max(maxX, px + 6);
      minY = Math.min(minY, py - 6);
      maxY = Math.max(maxY, py + 6);
    }
  });

  const shiftX = PADDING - minX;
  const shiftY = PADDING - minY;
  const finalNodes = shiftStateNodes(laidOutNodes, shiftX, shiftY);
  const finalEdges = shiftStateEdges(laidOutEdges, shiftX, shiftY);
  const finalSubgraphs = laidOutSubgraphs.map((s) => ({ ...s, x: s.x + shiftX, y: s.y + shiftY }));

  const totalW = Math.max(180, Math.ceil(maxX - minX + PADDING * 2));
  const totalH = Math.max(100, Math.ceil(maxY - minY + PADDING * 2));

  return {
    width: totalW,
    height: totalH,
    nodes: finalNodes,
    edges: finalEdges,
    subgraphs: finalSubgraphs,
  };
}

function shiftStateNodes(nodes: LaidOutFlowNode[], dx: number, dy: number): LaidOutFlowNode[] {
  return nodes.map((n) => ({
    ...n,
    x: n.x + dx,
    y: n.y + dy,
    regions: n.regions?.map((r) => ({
      ...r,
      x: r.x + dx,
      y: r.y + dy,
      nodes: shiftStateNodes(r.nodes, dx, dy),
      edges: shiftStateEdges(r.edges, dx, dy),
    })),
    notes: n.notes?.map((nt) => ({
      ...nt,
      x: nt.x + dx,
      y: nt.y + dy,
      anchorX: nt.anchorX + dx,
      anchorY: nt.anchorY + dy,
    })),
  }));
}

function shiftPathNumbers(path: string, dx: number, dy: number): string {
  // Every numeric coordinate pair in M/C/Q paths comes in `x y` pairs
  return path.replace(/(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)/g, (_m, xStr, yStr) => {
    const x = r1(Number(xStr) + dx);
    const y = r1(Number(yStr) + dy);
    return `${x} ${y}`;
  });
}

function shiftStateEdges(edges: LaidOutFlowEdge[], dx: number, dy: number): LaidOutFlowEdge[] {
  return edges.map((e) => ({
    ...e,
    path: shiftPathNumbers(e.path, dx, dy),
    labelPos: e.labelPos
      ? { ...e.labelPos, x: e.labelPos.x + dx, y: e.labelPos.y + dy }
      : undefined,
  }));
}

function r1(n: number): number {
  return Math.round(n * 10) / 10;
}

// ============================================================
// 1. Flowchart Parser
// ============================================================

interface ParsedFlowNodeToken {
  id: string;
  label?: string;
  shape?: FlowNodeShape;
  className?: string;
  nextIndex: number;
}

const NODE_SHAPE_DELIMS: Array<{ open: string; close: string; shape: FlowNodeShape }> = [
  { open: '(((', close: ')))', shape: 'doublecircle' },
  { open: '((', close: '))', shape: 'circle' },
  { open: '([', close: '])', shape: 'stadium' },
  { open: '[[', close: ']]', shape: 'subroutine' },
  { open: '[(', close: ')]', shape: 'cylinder' },
  { open: '{{', close: '}}', shape: 'hexagon' },
  { open: '[/', close: '/]', shape: 'parallelogram' },
  { open: '[\\', close: '\\]', shape: 'parallelogram-alt' },
  { open: '[/', close: '\\]', shape: 'trapezoid' },
  { open: '[\\', close: '/]', shape: 'trapezoid-alt' },
  { open: '[', close: ']', shape: 'rect' },
  { open: '(', close: ')', shape: 'round' },
  { open: '{', close: '}', shape: 'diamond' },
  { open: '>', close: ']', shape: 'flag' },
];

function readFlowNodeToken(src: string, startPos: number): ParsedFlowNodeToken | null {
  let i = startPos;
  while (i < src.length && /\s/.test(src[i])) i++;
  if (i >= src.length) return null;

  const idMatch = /^[A-Za-z0-9_.\-\u0400-\u04FF]+/.exec(src.slice(i));
  if (!idMatch) return null;
  const id = idMatch[0];
  i += id.length;

  let label: string | undefined;
  let shape: FlowNodeShape | undefined;

  for (const delim of NODE_SHAPE_DELIMS) {
    if (src.startsWith(delim.open, i)) {
      const contentStart = i + delim.open.length;
      let j = contentStart;
      let inQ: string | null = null;
      let found = -1;
      while (j < src.length) {
        const ch = src[j];
        if ((ch === '"' || ch === "'") && src[j - 1] !== '\\') {
          if (inQ === ch) inQ = null;
          else if (!inQ) inQ = ch;
        } else if (!inQ && src.startsWith(delim.close, j)) {
          found = j;
          break;
        }
        j++;
      }
      if (found >= 0) {
        shape = delim.shape;
        label = cleanLabelText(src.slice(contentStart, found));
        i = found + delim.close.length;
        break;
      }
    }
  }

  let className: string | undefined;
  if (src.startsWith(':::', i)) {
    const clsMatch = /^:::([A-Za-z0-9_-]+)/.exec(src.slice(i));
    if (clsMatch) {
      className = clsMatch[1];
      i += clsMatch[0].length;
    }
  }

  return { id, label, shape, className, nextIndex: i };
}

interface ParsedFlowLinkOp {
  lineStyle: EdgeLineStyle;
  startMarker: EdgeArrowKind;
  endMarker: EdgeArrowKind;
  label: string;
  nextIndex: number;
}

function readFlowLinkOp(src: string, startPos: number): ParsedFlowLinkOp | null {
  let i = startPos;
  while (i < src.length && /\s/.test(src[i])) i++;
  const rest = src.slice(i);

  // Form 1: inline labeled links: `-- text -->`, `-. text .->`, `== text ==>`
  const labeledMatch =
    /^(?:(--)\s+(.+?)\s+(-->|---|--o|--x)|(-\.)\s+(.+?)\s+(\.->|\.-)|(==)\s+(.+?)\s+(==>|===))(?=\s|$)/.exec(
      rest
    );
  if (labeledMatch) {
    if (labeledMatch[1]) {
      const endOp = labeledMatch[3];
      return {
        lineStyle: 'solid',
        startMarker: 'none',
        endMarker: endOp === '-->' ? 'arrow' : endOp === '--o' ? 'circle' : endOp === '--x' ? 'cross' : 'none',
        label: cleanLabelText(labeledMatch[2]),
        nextIndex: i + labeledMatch[0].length,
      };
    }
    if (labeledMatch[4]) {
      const endOp = labeledMatch[6];
      return {
        lineStyle: 'dashed',
        startMarker: 'none',
        endMarker: endOp === '.->' ? 'arrow' : 'none',
        label: cleanLabelText(labeledMatch[5]),
        nextIndex: i + labeledMatch[0].length,
      };
    }
    if (labeledMatch[7]) {
      const endOp = labeledMatch[9];
      return {
        lineStyle: 'thick',
        startMarker: 'none',
        endMarker: endOp === '==>' ? 'arrow' : 'none',
        label: cleanLabelText(labeledMatch[8]),
        nextIndex: i + labeledMatch[0].length,
      };
    }
  }

  // Form 2: operator token optionally followed by `|label|`
  const opMatch =
    /^(<==>|==+>|===+|<-+\.+->|-\.+\->|-\.+-|<--+>|o--+o|x--+x|--+>|---+|--+o|--+x|o--+|--+)/.exec(
      rest
    );
  if (!opMatch) return null;

  const op = opMatch[1];
  let nextIdx = i + op.length;

  let lineStyle: EdgeLineStyle = 'solid';
  if (op.includes('.')) lineStyle = 'dashed';
  else if (op.includes('=')) lineStyle = 'thick';

  let startMarker: EdgeArrowKind = 'none';
  if (op.startsWith('<')) startMarker = 'arrow';
  else if (op.startsWith('o')) startMarker = 'circle';
  else if (op.startsWith('x')) startMarker = 'cross';

  let endMarker: EdgeArrowKind = 'none';
  if (op.endsWith('>')) endMarker = 'arrow';
  else if (op.endsWith('o')) endMarker = 'circle';
  else if (op.endsWith('x')) endMarker = 'cross';

  // Optional `|label|` right after operator (with optional spaces)
  let afterOp = nextIdx;
  while (afterOp < src.length && /\s/.test(src[afterOp])) afterOp++;
  let label = '';
  if (src[afterOp] === '|') {
    const closeBar = src.indexOf('|', afterOp + 1);
    if (closeBar > afterOp) {
      label = cleanLabelText(src.slice(afterOp + 1, closeBar));
      nextIdx = closeBar + 1;
    }
  }

  return { lineStyle, startMarker, endMarker, label, nextIndex: nextIdx };
}

function parseFlowchart(lines: string[], headerTitle?: string): FlowchartLayout | { error: string } {
  const first = lines[0].trim();
  const headMatch = /^(?:flowchart|graph)(?:\s+(TD|TB|BT|LR|RL))?\b/i.exec(first);
  if (!headMatch) {
    return { error: `Invalid flowchart header: "${first}"` };
  }
  const direction = ((headMatch[1] || 'TD').toUpperCase() as MermaidDirection);

  const nodes = new Map<string, GenericGraphNode>();
  const nodeOrder: string[] = [];
  const edges: GenericGraphEdge[] = [];
  const subgraphs = new Map<string, GenericSubgraph>();
  const subgraphStack: string[] = [];
  const classDefs = new Map<string, MermaidNodeStyle>();
  const nodeClasses = new Map<string, string>();
  const directNodeStyles = new Map<string, MermaidNodeStyle>();
  const sgStyles = new Map<string, MermaidNodeStyle>();

  const ensureNode = (tok: ParsedFlowNodeToken) => {
    let node = nodes.get(tok.id);
    if (!node) {
      node = {
        id: tok.id,
        label: tok.label ?? tok.id,
        shape: tok.shape ?? 'rect',
        subgraphId: subgraphStack.length ? subgraphStack[subgraphStack.length - 1] : null,
      };
      nodes.set(tok.id, node);
      nodeOrder.push(tok.id);
      if (node.subgraphId) {
        subgraphs.get(node.subgraphId)?.nodeIds.push(tok.id);
      }
    } else {
      if (tok.label !== undefined) node.label = tok.label;
      if (tok.shape !== undefined) node.shape = tok.shape;
      if (subgraphStack.length && !node.subgraphId) {
        const sgId = subgraphStack[subgraphStack.length - 1];
        node.subgraphId = sgId;
        subgraphs.get(sgId)?.nodeIds.push(tok.id);
      }
    }
    if (tok.className) nodeClasses.set(tok.id, tok.className);
  };

  let sgAutoCounter = 0;

  for (let lIdx = 1; lIdx < lines.length; lIdx++) {
    for (const stmt of splitSemicolonStatements(lines[lIdx])) {
      if (!stmt) continue;

      if (/^end\b/i.test(stmt)) {
        if (subgraphStack.length > 0) subgraphStack.pop();
        continue;
      }

      if (/^direction\s+(TD|TB|BT|LR|RL)\b/i.test(stmt)) {
        // Nested subgraph direction hint — ignored cleanly or accepted
        continue;
      }

      if (/^subgraph\b/i.test(stmt)) {
        const rest = stmt.slice('subgraph'.length).trim();
        let sgId = '';
        let title = '';
        const bracketMatch = /^([A-Za-z0-9_.\-\u0400-\u04FF]+)\s*\[(.+)\]$/.exec(rest);
        if (bracketMatch) {
          sgId = bracketMatch[1];
          title = cleanLabelText(bracketMatch[2]);
        } else {
          sgAutoCounter++;
          const quoted = /^["'](.+)["']$/.exec(rest);
          if (quoted) {
            sgId = `subgraph_${sgAutoCounter}`;
            title = cleanLabelText(quoted[1]);
          } else if (rest) {
            sgId = /^[A-Za-z0-9_.\-\u0400-\u04FF]+$/.test(rest) ? rest : `subgraph_${sgAutoCounter}`;
            title = cleanLabelText(rest);
          } else {
            sgId = `subgraph_${sgAutoCounter}`;
            title = sgId;
          }
        }
        const parentId = subgraphStack.length ? subgraphStack[subgraphStack.length - 1] : null;
        if (!subgraphs.has(sgId)) {
          subgraphs.set(sgId, {
            id: sgId,
            title,
            parentId,
            nodeIds: [],
            childSubgraphIds: [],
          });
          if (parentId) subgraphs.get(parentId)?.childSubgraphIds.push(sgId);
        }
        subgraphStack.push(sgId);
        continue;
      }

      const classDefM = /^classDef\s+([A-Za-z0-9_-]+)\s+(.+)$/i.exec(stmt);
      if (classDefM) {
        classDefs.set(classDefM[1], parseStyleDecl(classDefM[2]));
        continue;
      }

      const classAssignM = /^class\s+([A-Za-z0-9_.,\-\s\u0400-\u04FF]+)\s+([A-Za-z0-9_-]+)$/i.exec(stmt);
      if (classAssignM) {
        for (const nid of classAssignM[1].split(',').map((s) => s.trim()).filter(Boolean)) {
          nodeClasses.set(nid, classAssignM[2]);
        }
        continue;
      }

      const styleM = /^style\s+([A-Za-z0-9_.\-\u0400-\u04FF]+)\s+(.+)$/i.exec(stmt);
      if (styleM) {
        const parsed = parseStyleDecl(styleM[2]);
        if (subgraphs.has(styleM[1])) sgStyles.set(styleM[1], parsed);
        else directNodeStyles.set(styleM[1], parsed);
        continue;
      }

      if (/^(?:linkStyle|click)\b/i.test(stmt)) continue;

      // Parse node / chained link sequence (`A & B -->|ok| C --> D`)
      let pos = 0;
      const readNodeGroup = (): string[] | null => {
        const ids: string[] = [];
        while (true) {
          const tok = readFlowNodeToken(stmt, pos);
          if (!tok) break;
          ensureNode(tok);
          ids.push(tok.id);
          pos = tok.nextIndex;
          let probe = pos;
          while (probe < stmt.length && /\s/.test(stmt[probe])) probe++;
          if (stmt[probe] === '&') {
            pos = probe + 1;
            continue;
          }
          break;
        }
        return ids.length ? ids : null;
      };

      let leftGroup = readNodeGroup();
      if (!leftGroup) continue;

      while (true) {
        const op = readFlowLinkOp(stmt, pos);
        if (!op) break;
        pos = op.nextIndex;
        const rightGroup = readNodeGroup();
        if (!rightGroup) break;
        for (const from of leftGroup) {
          for (const to of rightGroup) {
            edges.push({
              id: `e${edges.length}`,
              from,
              to,
              label: op.label,
              lineStyle: op.lineStyle,
              startMarker: op.startMarker,
              endMarker: op.endMarker,
            });
          }
        }
        leftGroup = rightGroup;
      }
    }
  }

  for (const [nid, cls] of nodeClasses) {
    const node = nodes.get(nid);
    const def = classDefs.get(cls);
    if (node && def) node.style = { ...def, ...node.style };
  }
  for (const [nid, st] of directNodeStyles) {
    const node = nodes.get(nid);
    if (node) node.style = { ...node.style, ...st };
  }
  for (const [sgId, st] of sgStyles) {
    const sg = subgraphs.get(sgId);
    if (sg) sg.style = { ...sg.style, ...st };
  }

  if (nodeOrder.length === 0) {
    return { error: 'Flowchart has no nodes or edges' };
  }

  const laid = layoutLayeredGraph(nodes, nodeOrder, edges, subgraphs, direction);
  return {
    kind: 'flowchart',
    title: headerTitle,
    direction,
    width: laid.width,
    height: laid.height,
    subgraphs: laid.subgraphs,
    nodes: laid.nodes,
    edges: laid.edges,
  };
}

// ============================================================
// 2. Sequence Diagram Parser & Layout
// ============================================================

interface RawSeqParticipant {
  id: string;
  alias: string;
  kind: 'participant' | 'actor';
  boxIndex?: number;
}

interface RawSeqBox {
  label: string;
  color?: string;
  participantIds: string[];
}

type RawSeqEvent =
  | {
      type: 'message';
      from: string;
      to: string;
      label: string;
      lineStyle: EdgeLineStyle;
      arrowKind: EdgeArrowKind;
      activateTo?: boolean;
      deactivateFrom?: boolean;
    }
  | { type: 'activate'; id: string }
  | { type: 'deactivate'; id: string }
  | { type: 'note'; placement: 'left' | 'right' | 'over'; targets: string[]; text: string }
  | { type: 'blockStart'; kind: SequenceBlockLayout['kind']; label: string; color?: string }
  | { type: 'blockDivider'; kind: string; label: string }
  | { type: 'blockEnd' };

const SEQ_MSG_RE =
  /^([^\s:<>+()]+?)\s*(-->>|->>|-->|->|--x|-x|--\)|-\))\s*([+-])?\s*([^\s:]+?)\s*:\s*(.*)$/;

function parseSequenceDiagram(lines: string[], headerTitle?: string): SequenceLayout | { error: string } {
  const participants = new Map<string, RawSeqParticipant>();
  const participantOrder: string[] = [];
  const boxes: RawSeqBox[] = [];
  const events: RawSeqEvent[] = [];
  let autonumber = false;
  let activeBoxIndex: number | undefined;
  let title = headerTitle;

  const ensureParticipant = (id: string, kind: 'participant' | 'actor' = 'participant', alias?: string) => {
    const cleanId = id.trim();
    if (!cleanId) return;
    let p = participants.get(cleanId);
    if (!p) {
      p = {
        id: cleanId,
        alias: alias ?? cleanId,
        kind,
        boxIndex: activeBoxIndex,
      };
      participants.set(cleanId, p);
      participantOrder.push(cleanId);
      if (activeBoxIndex !== undefined) {
        boxes[activeBoxIndex].participantIds.push(cleanId);
      }
    } else {
      if (alias !== undefined) p.alias = alias;
      if (kind === 'actor') p.kind = 'actor';
      if (activeBoxIndex !== undefined && p.boxIndex === undefined) {
        p.boxIndex = activeBoxIndex;
        boxes[activeBoxIndex].participantIds.push(cleanId);
      }
    }
  };

  let openBlocks = 0;

  for (let i = 1; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;

    if (/^autonumber\b/i.test(line)) {
      autonumber = true;
      continue;
    }

    const titleM = /^title\s*:?\s*(.+)$/i.exec(line);
    if (titleM) {
      if (!title) title = cleanLabelText(titleM[1]);
      continue;
    }

    const boxM = /^box(?:\s+(rgba?\([^)]+\)|#[0-9a-fA-F]{3,8}|[a-zA-Z]{3,20}))?(?:\s+(.+))?$/i.exec(line);
    if (boxM) {
      const firstTok = boxM[1];
      const isNamedCssColor =
        !!firstTok &&
        /^(transparent|aqua|beige|black|blue|coral|cyan|gold|gray|grey|green|indigo|lavender|lightblue|lightgray|lightgrey|lightgreen|lightyellow|navy|orange|pink|purple|red|silver|teal|white|yellow)$/i.test(
          firstTok
        );
      const isExplicitColor = !!firstTok && (/^#|^rgba?\(/i.test(firstTok) || isNamedCssColor);
      const color = isExplicitColor ? sanitizeColor(firstTok) : undefined;
      let label = boxM[2] ? cleanLabelText(boxM[2]) : '';
      if (firstTok && !color) {
        // First word wasn't a color, it's part of box title
        label = cleanLabelText(`${firstTok} ${boxM[2] ?? ''}`);
      }
      boxes.push({ label, color, participantIds: [] });
      activeBoxIndex = boxes.length - 1;
      continue;
    }

    const partM = /^(participant|actor)\s+([^\s]+)(?:\s+as\s+(.+))?$/i.exec(line);
    if (partM) {
      const kind = partM[1].toLowerCase() as 'participant' | 'actor';
      const alias = partM[3] ? cleanLabelText(partM[3]) : undefined;
      ensureParticipant(partM[2], kind, alias);
      continue;
    }

    const createM = /^create\s+(participant|actor)\s+([^\s]+)(?:\s+as\s+(.+))?$/i.exec(line);
    if (createM) {
      const kind = createM[1].toLowerCase() as 'participant' | 'actor';
      const alias = createM[3] ? cleanLabelText(createM[3]) : undefined;
      ensureParticipant(createM[2], kind, alias);
      continue;
    }

    if (/^destroy\s+([^\s]+)$/i.test(line)) {
      continue;
    }

    const actM = /^(activate|deactivate)\s+([^\s]+)$/i.exec(line);
    if (actM) {
      ensureParticipant(actM[2]);
      events.push({
        type: actM[1].toLowerCase() as 'activate' | 'deactivate',
        id: actM[2],
      });
      continue;
    }

    const noteM = /^note\s+(left of|right of|over)\s+([^:]+)\s*:\s*(.*)$/i.exec(line);
    if (noteM) {
      const placementRaw = noteM[1].toLowerCase();
      const placement = placementRaw.startsWith('left')
        ? 'left'
        : placementRaw.startsWith('right')
          ? 'right'
          : 'over';
      const targets = noteM[2]
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      targets.forEach((t) => ensureParticipant(t));
      events.push({ type: 'note', placement, targets, text: cleanLabelText(noteM[3]) });
      continue;
    }

    const blkM = /^(loop|alt|opt|par|critical|break|rect)\b\s*(.*)$/i.exec(line);
    if (blkM) {
      const kind = blkM[1].toLowerCase() as SequenceBlockLayout['kind'];
      let label = cleanLabelText(blkM[2] || '');
      let color: string | undefined;
      if (kind === 'rect') {
        color = sanitizeColor(label);
        label = '';
      }
      openBlocks++;
      events.push({ type: 'blockStart', kind, label, color });
      continue;
    }

    const divM = /^(else|and|option)\b\s*(.*)$/i.exec(line);
    if (divM) {
      events.push({
        type: 'blockDivider',
        kind: divM[1].toLowerCase(),
        label: cleanLabelText(divM[2] || ''),
      });
      continue;
    }

    if (/^end\b/i.test(line)) {
      if (openBlocks > 0) {
        openBlocks--;
        events.push({ type: 'blockEnd' });
      } else if (activeBoxIndex !== undefined) {
        activeBoxIndex = undefined;
      }
      continue;
    }

    const msgM = SEQ_MSG_RE.exec(line);
    if (msgM) {
      const [, from, arrow, actSign, to, text] = msgM;
      ensureParticipant(from);
      ensureParticipant(to);
      const lineStyle: EdgeLineStyle = arrow.startsWith('--') ? 'dashed' : 'solid';
      const arrowKind: EdgeArrowKind = arrow.includes('>>')
        ? 'arrow'
        : arrow.endsWith('x')
          ? 'cross'
          : arrow.endsWith(')')
            ? 'open'
            : 'none';
      events.push({
        type: 'message',
        from,
        to,
        label: cleanLabelText(text),
        lineStyle,
        arrowKind,
        activateTo: actSign === '+',
        deactivateFrom: actSign === '-',
      });
    }
  }

  if (participantOrder.length === 0) {
    return { error: 'Sequence diagram has no participants or messages' };
  }

  // Measure participant boxes
  const pMeta = new Map<string, { width: number; boxHeight: number; lines: string[]; kind: 'participant' | 'actor'; alias: string }>();
  for (const pid of participantOrder) {
    const p = participants.get(pid)!;
    const linesArr = splitLines(p.alias);
    const m = measureLines(linesArr, 14, 20);
    const width = Math.max(96, m.width + 32);
    const boxHeight = p.kind === 'actor' ? m.height + 48 : Math.max(42, m.height + 18);
    pMeta.set(pid, { width, boxHeight, lines: linesArr, kind: p.kind, alias: p.alias });
  }

  // Compute horizontal spacing between consecutive participants
  const nP = participantOrder.length;
  const pIndex = new Map<string, number>();
  participantOrder.forEach((id, idx) => pIndex.set(id, idx));

  const minDist: number[] = Array.from({ length: Math.max(0, nP - 1) }, (_, idx) => {
    const wA = pMeta.get(participantOrder[idx])!.width;
    const wB = pMeta.get(participantOrder[idx + 1])!.width;
    return wA / 2 + wB / 2 + 44;
  });

  // Expand adjacent gaps so message & note labels never collide with participant lines
  let msgNum = 0;
  for (const ev of events) {
    if (ev.type === 'message') {
      msgNum++;
      const labelText = ev.label;
      const lm = measureLines(splitLines(labelText), 13, 18);
      const numPad = autonumber ? 24 : 0;
      const iA = pIndex.get(ev.from) ?? 0;
      const iB = pIndex.get(ev.to) ?? 0;
      if (iA !== iB) {
        const lo = Math.min(iA, iB);
        const hi = Math.max(iA, iB);
        const spanCount = hi - lo;
        const perSpan = Math.ceil((lm.width + 52 + numPad) / spanCount);
        for (let k = lo; k < hi; k++) {
          if (minDist[k] < perSpan) minDist[k] = perSpan;
        }
      } else if (iA < nP - 1) {
        const selfNeed = lm.width + 82 + numPad;
        if (minDist[iA] < selfNeed) minDist[iA] = selfNeed;
      }
    } else if (ev.type === 'note') {
      const lm = measureLines(splitLines(ev.text), 12.5, 17);
      const nw = Math.max(84, lm.width + 24);
      if (ev.placement === 'right' && ev.targets[0]) {
        const idx = pIndex.get(ev.targets[0]) ?? 0;
        if (idx < nP - 1) minDist[idx] = Math.max(minDist[idx], nw + 42);
      } else if (ev.placement === 'left' && ev.targets[0]) {
        const idx = pIndex.get(ev.targets[0]) ?? 0;
        if (idx > 0) minDist[idx - 1] = Math.max(minDist[idx - 1], nw + 42);
      }
    }
  }

  // Reserve extra left/right outer margin if a note or self-message overhangs ends
  let leftPad = 32;
  let rightPad = 32;
  for (const ev of events) {
    if (ev.type === 'note') {
      const lm = measureLines(splitLines(ev.text), 12, 16);
      const nw = Math.max(84, lm.width + 24);
      const firstId = ev.targets[0];
      const lastId = ev.targets[ev.targets.length - 1];
      if (ev.placement === 'left' && firstId === participantOrder[0]) {
        leftPad = Math.max(leftPad, nw + 38);
      }
      if (ev.placement === 'right' && lastId === participantOrder[nP - 1]) {
        rightPad = Math.max(rightPad, nw + 38);
      }
    } else if (ev.type === 'message' && ev.from === participantOrder[nP - 1] && ev.to === ev.from) {
      const lm = measureLines(splitLines(ev.label), 12, 16);
      rightPad = Math.max(rightPad, lm.width + 78);
    }
  }
  if (events.some((e) => e.type === 'blockStart')) {
    leftPad = Math.max(leftPad, 52);
    rightPad = Math.max(rightPad, 52);
  }

  const maxHeaderH = Math.max(...Array.from(pMeta.values()).map((m) => m.boxHeight));
  const hasBoxes = boxes.some((b) => b.participantIds.length > 0);
  const topHeaderY = hasBoxes ? 44 : 20;

  const xOfParticipant = new Map<string, number>();
  let cx = leftPad + pMeta.get(participantOrder[0])!.width / 2;
  xOfParticipant.set(participantOrder[0], cx);
  for (let i = 1; i < nP; i++) {
    cx += minDist[i - 1];
    xOfParticipant.set(participantOrder[i], cx);
  }
  const lastRightEdge = cx + pMeta.get(participantOrder[nP - 1])!.width / 2;

  const lifelineTopY = topHeaderY + maxHeaderH;
  let curY = lifelineTopY + 30;

  const messagesOut: SequenceMessageLayout[] = [];
  const notesOut: SequenceNoteLayout[] = [];
  const activationsOut: SequenceActivationLayout[] = [];
  const blocksOut: SequenceBlockLayout[] = [];

  const activeStacks = new Map<string, { startY: number; depth: number }[]>();
  const openBlockStack: {
    kind: SequenceBlockLayout['kind'];
    label: string;
    color?: string;
    startY: number;
    dividers: SequenceDividerLayout[];
    participants: Set<string>;
    depth: number;
  }[] = [];

  const touchBlockParticipants = (...ids: string[]) => {
    for (const b of openBlockStack) {
      for (const id of ids) b.participants.add(id);
    }
  };

  let seqCounter = 0;

  for (const ev of events) {
    if (ev.type === 'blockStart') {
      openBlockStack.push({
        kind: ev.kind,
        label: ev.label,
        color: ev.color,
        startY: curY,
        dividers: [],
        participants: new Set<string>(),
        depth: openBlockStack.length,
      });
      curY += 32;
      continue;
    }

    if (ev.type === 'blockDivider') {
      const top = openBlockStack[openBlockStack.length - 1];
      if (top) {
        curY += 10;
        top.dividers.push({ y: curY, kind: ev.kind, label: ev.label });
        curY += 26;
      }
      continue;
    }

    if (ev.type === 'blockEnd') {
      const top = openBlockStack.pop();
      if (top) {
        const endY = curY + 12;
        let minPIdx = 0;
        let maxPIdx = nP - 1;
        if (top.participants.size > 0) {
          minPIdx = Math.min(...Array.from(top.participants).map((id) => pIndex.get(id) ?? 0));
          maxPIdx = Math.max(...Array.from(top.participants).map((id) => pIndex.get(id) ?? nP - 1));
        }
        const inset = Math.max(0, 26 - top.depth * 6);
        const minX = xOfParticipant.get(participantOrder[minPIdx])! - pMeta.get(participantOrder[minPIdx])!.width / 2 - inset;
        const maxX = xOfParticipant.get(participantOrder[maxPIdx])! + pMeta.get(participantOrder[maxPIdx])!.width / 2 + inset;
        blocksOut.push({
          kind: top.kind,
          label: top.label,
          color: top.color,
          x: minX,
          y: top.startY,
          width: Math.max(120, maxX - minX),
          height: endY - top.startY,
          dividers: top.dividers,
        });
        curY = endY + 16;
      }
      continue;
    }

    if (ev.type === 'activate') {
      const stack = activeStacks.get(ev.id) ?? [];
      stack.push({ startY: curY, depth: stack.length });
      activeStacks.set(ev.id, stack);
      touchBlockParticipants(ev.id);
      continue;
    }

    if (ev.type === 'deactivate') {
      const stack = activeStacks.get(ev.id);
      const popped = stack?.pop();
      if (popped) {
        const px = xOfParticipant.get(ev.id)! + popped.depth * 4;
        activationsOut.push({
          x: px - 5,
          y: popped.startY,
          width: 10,
          height: Math.max(18, curY - popped.startY),
        });
      }
      continue;
    }

    if (ev.type === 'note') {
      const linesArr = splitLines(ev.text);
      const lm = measureLines(linesArr, 12, 16);
      const nw = Math.max(84, lm.width + 24);
      const nh = Math.max(30, lm.height + 14);
      const firstId = ev.targets[0] ?? participantOrder[0];
      const lastId = ev.targets[ev.targets.length - 1] ?? firstId;
      touchBlockParticipants(...ev.targets);

      const x1 = xOfParticipant.get(firstId)!;
      const x2 = xOfParticipant.get(lastId)!;
      let nx: number;
      let finalW = nw;
      if (ev.placement === 'left') {
        nx = x1 - nw - 16;
      } else if (ev.placement === 'right') {
        nx = x1 + 16;
      } else if (ev.targets.length > 1) {
        const spanLeft = Math.min(x1, x2) - 42;
        const spanRight = Math.max(x1, x2) + 42;
        finalW = Math.max(nw, spanRight - spanLeft);
        nx = (spanLeft + spanRight - finalW) / 2;
      } else {
        nx = x1 - nw / 2;
      }

      notesOut.push({
        x: nx,
        y: curY,
        width: finalW,
        height: nh,
        text: ev.text,
        lines: linesArr,
      });
      curY += nh + 18;
      continue;
    }

    if (ev.type === 'message') {
      seqCounter++;
      touchBlockParticipants(ev.from, ev.to);
      const fromX = xOfParticipant.get(ev.from)!;
      const toX = xOfParticipant.get(ev.to)!;
      const isSelf = ev.from === ev.to;
      const linesArr = ev.label ? splitLines(ev.label) : [];
      const lm = linesArr.length > 0 ? measureLines(linesArr, 13, 18) : { width: 0, height: 0 };
      const labelH = linesArr.length > 0 ? lm.height + 8 : 0;
      const labelW = linesArr.length > 0 ? lm.width + 16 : 0;
      const msgY = curY + Math.max(18, labelH + 8);

      const selfW = 46;
      const selfH = Math.max(28, labelH + 6);
      const labelX = isSelf ? fromX + selfW + 10 + labelW / 2 : (fromX + toX) / 2;
      const labelY = isSelf ? msgY + selfH / 2 : msgY - labelH / 2 - 7;

      messagesOut.push({
        index: seqCounter,
        numberLabel: autonumber ? String(seqCounter) : undefined,
        from: ev.from,
        to: ev.to,
        fromX,
        toX,
        y: msgY,
        label: ev.label,
        lines: linesArr,
        lineStyle: ev.lineStyle,
        arrowKind: ev.arrowKind,
        isSelf,
        selfLoopWidth: selfW,
        selfLoopHeight: selfH,
        labelX,
        labelY,
        labelWidth: labelW,
        labelHeight: labelH,
      });

      if (ev.activateTo) {
        const stack = activeStacks.get(ev.to) ?? [];
        stack.push({ startY: msgY, depth: stack.length });
        activeStacks.set(ev.to, stack);
      }
      if (ev.deactivateFrom) {
        const stack = activeStacks.get(ev.from);
        const popped = stack?.pop();
        if (popped) {
          const px = xOfParticipant.get(ev.from)! + popped.depth * 4;
          activationsOut.push({
            x: px - 5,
            y: popped.startY,
            width: 10,
            height: Math.max(18, msgY - popped.startY),
          });
        }
      }

      curY = msgY + (isSelf ? selfH + 26 : 34);
    }
  }

  // Close any unclosed activations or blocks cleanly
  for (const [pid, stack] of activeStacks) {
    for (const item of stack) {
      const px = xOfParticipant.get(pid)! + item.depth * 4;
      activationsOut.push({
        x: px - 5,
        y: item.startY,
        width: 10,
        height: Math.max(18, curY - item.startY),
      });
    }
  }
  while (openBlockStack.length > 0) {
    const top = openBlockStack.pop()!;
    const endY = curY + 8;
    const minX = xOfParticipant.get(participantOrder[0])! - pMeta.get(participantOrder[0])!.width / 2 - 20;
    const maxX = xOfParticipant.get(participantOrder[nP - 1])! + pMeta.get(participantOrder[nP - 1])!.width / 2 + 20;
    blocksOut.push({
      kind: top.kind,
      label: top.label,
      color: top.color,
      x: minX,
      y: top.startY,
      width: Math.max(120, maxX - minX),
      height: endY - top.startY,
      dividers: top.dividers,
    });
    curY = endY + 12;
  }

  const lifelineBottomY = curY + 14;
  const bottomHeaderY = lifelineBottomY;

  const participantsOut: SequenceParticipantLayout[] = participantOrder.map((pid) => {
    const meta = pMeta.get(pid)!;
    return {
      id: pid,
      alias: meta.alias,
      lines: meta.lines,
      kind: meta.kind,
      x: xOfParticipant.get(pid)!,
      width: meta.width,
      boxHeight: meta.boxHeight,
      topY: topHeaderY,
      bottomY: bottomHeaderY,
      lifelineTopY,
      lifelineBottomY,
    };
  });

  const boxesOut: SequenceBoxLayout[] = boxes
    .filter((b) => b.participantIds.length > 0)
    .map((b) => {
      const xs = b.participantIds.map((id) => {
        const px = xOfParticipant.get(id)!;
        const pw = pMeta.get(id)!.width;
        return { l: px - pw / 2, r: px + pw / 2 };
      });
      const minX = Math.min(...xs.map((x) => x.l)) - 10;
      const maxX = Math.max(...xs.map((x) => x.r)) + 10;
      return {
        label: b.label,
        color: b.color,
        x: minX,
        y: topHeaderY - 26,
        width: maxX - minX,
        height: bottomHeaderY + maxHeaderH - (topHeaderY - 26) + 12,
      };
    });

  // Paint outer blocks first
  blocksOut.sort((a, b) => b.width * b.height - a.width * a.height);

  const totalW = Math.ceil(Math.max(lastRightEdge + rightPad, 280));
  const totalH = Math.ceil(bottomHeaderY + maxHeaderH + (hasBoxes ? 30 : 20));

  return {
    kind: 'sequence',
    title,
    width: totalW,
    height: totalH,
    boxes: boxesOut,
    participants: participantsOut,
    activations: activationsOut,
    blocks: blocksOut,
    messages: messagesOut,
    notes: notesOut,
  };
}

// ============================================================
// 3. State Diagram Parser & Recursive Layout
// ============================================================

interface StateScopeResult {
  layout: LaidOutStateRegion;
  width: number;
  height: number;
}

function parseStateScope(
  lines: string[],
  startIdx: number,
  endIdx: number,
  defaultDir: MermaidDirection,
  classDefs: Map<string, MermaidNodeStyle>
): { result: StateScopeResult; nextLine: number; title?: string } {
  const nodes = new Map<string, GenericGraphNode>();
  const nodeOrder: string[] = [];
  const edges: GenericGraphEdge[] = [];
  const nodeClasses = new Map<string, string>();
  const startCounterRef = { n: 0 };
  const endCounterRef = { n: 0 };
  let direction: MermaidDirection = defaultDir;
  let title: string | undefined;

  const ensureStateNode = (rawId: string, roleHint?: GenericGraphNode['stateRole'], labelHint?: string): string => {
    const clean = rawId.trim();
    if (clean === '[*]') {
      const id =
        roleHint === 'end'
          ? `__end_${++endCounterRef.n}`
          : `__start_${++startCounterRef.n}`;
      nodes.set(id, {
        id,
        label: '',
        shape: 'circle',
        stateRole: roleHint === 'end' ? 'end' : 'start',
        fixedWidth: 22,
        fixedHeight: 22,
      });
      nodeOrder.push(id);
      return id;
    }

    let id = clean;
    let cls: string | undefined;
    const clsSplit = /^([A-Za-z0-9_.\-\u0400-\u04FF]+):::([A-Za-z0-9_-]+)$/.exec(clean);
    if (clsSplit) {
      id = clsSplit[1];
      cls = clsSplit[2];
    }

    let node = nodes.get(id);
    if (!node) {
      node = {
        id,
        label: labelHint ?? id,
        shape:
          roleHint === 'choice'
            ? 'diamond'
            : roleHint === 'fork' || roleHint === 'join'
              ? 'rect'
              : 'round',
        stateRole: roleHint ?? 'state',
        fixedWidth: roleHint === 'fork' || roleHint === 'join' ? 84 : roleHint === 'choice' ? 32 : undefined,
        fixedHeight: roleHint === 'fork' || roleHint === 'join' ? 8 : roleHint === 'choice' ? 32 : undefined,
      };
      nodes.set(id, node);
      nodeOrder.push(id);
    } else {
      if (labelHint !== undefined) node.label = labelHint;
      if (roleHint && roleHint !== 'state') {
        node.stateRole = roleHint;
        if (roleHint === 'choice') {
          node.shape = 'diamond';
          node.fixedWidth = 32;
          node.fixedHeight = 32;
        } else if (roleHint === 'fork' || roleHint === 'join') {
          node.shape = 'rect';
          node.fixedWidth = 84;
          node.fixedHeight = 8;
        }
      }
    }
    if (cls) nodeClasses.set(id, cls);
    return id;
  };

  let i = startIdx;
  while (i < endIdx) {
    const line = lines[i].trim();
    if (!line) {
      i++;
      continue;
    }

    if (line === '}') {
      i++;
      break;
    }

    // Concurrent region separator `--` inside composite state
    if (line === '--') {
      // Handled by caller splitting regions, or break here
      i++;
      break;
    }

    const dirM = /^direction\s+(TD|TB|BT|LR|RL)\b/i.exec(line);
    if (dirM) {
      direction = dirM[1].toUpperCase() as MermaidDirection;
      i++;
      continue;
    }

    const titleM = /^title\s*:?\s*(.+)$/i.exec(line);
    if (titleM) {
      if (!title) title = cleanLabelText(titleM[1]);
      i++;
      continue;
    }

    const classDefM = /^classDef\s+([A-Za-z0-9_-]+)\s+(.+)$/i.exec(line);
    if (classDefM) {
      classDefs.set(classDefM[1], parseStyleDecl(classDefM[2]));
      i++;
      continue;
    }

    const classM = /^class\s+([A-Za-z0-9_.,\-\s\u0400-\u04FF]+)\s+([A-Za-z0-9_-]+)$/i.exec(line);
    if (classM) {
      for (const nid of classM[1].split(',').map((s) => s.trim()).filter(Boolean)) {
        nodeClasses.set(nid, classM[2]);
      }
      i++;
      continue;
    }

    // Multiline or single-line note: `note right of S : text` or `note left of S ... end note`
    const noteSingleM = /^note\s+(left|right)\s+of\s+([A-Za-z0-9_.\-\u0400-\u04FF]+)\s*:\s*(.+)$/i.exec(line);
    if (noteSingleM) {
      const targetId = ensureStateNode(noteSingleM[2]);
      const targetNode = nodes.get(targetId)!;
      if (!targetNode.notes) targetNode.notes = [];
      targetNode.notes.push({
        side: noteSingleM[1].toLowerCase() as 'left' | 'right',
        text: cleanLabelText(noteSingleM[3]),
      });
      i++;
      continue;
    }

    const noteMultiM = /^note\s+(left|right)\s+of\s+([A-Za-z0-9_.\-\u0400-\u04FF]+)\s*$/i.exec(line);
    if (noteMultiM) {
      const side = noteMultiM[1].toLowerCase() as 'left' | 'right';
      const targetId = ensureStateNode(noteMultiM[2]);
      const noteLines: string[] = [];
      i++;
      while (i < endIdx && !/^end\s+note\b/i.test(lines[i].trim()) && lines[i].trim() !== '}') {
        noteLines.push(lines[i].trim());
        i++;
      }
      if (i < endIdx && /^end\s+note\b/i.test(lines[i].trim())) i++;
      const targetNode = nodes.get(targetId)!;
      if (!targetNode.notes) targetNode.notes = [];
      targetNode.notes.push({ side, text: cleanLabelText(noteLines.join('\n')) });
      continue;
    }

    // Composite state block: `state "Title" as id {` or `state id {`
    const compM = /^state\s+(?:"([^"]+)"\s+as\s+)?([A-Za-z0-9_.\-\u0400-\u04FF]+)\s*\{$/i.exec(line);
    if (compM) {
      const compTitle = cleanLabelText(compM[1] || compM[2]);
      const compId = ensureStateNode(compM[2], 'composite', compTitle);
      const regions: { layout: LaidOutStateRegion; width: number; height: number }[] = [];

      // Find matching `}` for this composite block and split top-level `--` concurrent regions
      let depth = 1;
      let j = i + 1;
      let regionStart = j;
      const regionRanges: [number, number][] = [];
      while (j < endIdx && depth > 0) {
        const t = lines[j].trim();
        if (t.endsWith('{')) depth++;
        else if (t === '}') {
          depth--;
          if (depth === 0) {
            regionRanges.push([regionStart, j]);
            break;
          }
        } else if (depth === 1 && t === '--') {
          regionRanges.push([regionStart, j]);
          regionStart = j + 1;
        }
        j++;
      }

      for (const [rStart, rEnd] of regionRanges) {
        const sub = parseStateScope(lines, rStart, rEnd, direction, classDefs);
        regions.push(sub.result);
      }

      const compNode = nodes.get(compId)!;
      compNode.stateRole = 'composite';
      compNode.label = compTitle;
      compNode.compositeRegions = regions;
      i = j + 1;
      continue;
    }

    // Pseudostate: `state id <<choice|fork|join>>`
    const pseudoM = /^state\s+([A-Za-z0-9_.\-\u0400-\u04FF]+)\s*<<(choice|fork|join)>>$/i.exec(line);
    if (pseudoM) {
      ensureStateNode(pseudoM[1], pseudoM[2].toLowerCase() as 'choice' | 'fork' | 'join');
      i++;
      continue;
    }

    // `state "Desc" as id`
    const stateAsM = /^state\s+"([^"]+)"\s+as\s+([A-Za-z0-9_.\-\u0400-\u04FF]+)$/i.exec(line);
    if (stateAsM) {
      ensureStateNode(stateAsM[2], 'state', cleanLabelText(stateAsM[1]));
      i++;
      continue;
    }

    // Transition: `A --> B : label` or `A --> B`
    const transM = /^([^\s]+)\s*(-->|->)\s*([^\s:]+)(?:\s*:\s*(.+))?$/.exec(line);
    if (transM) {
      const fromId = ensureStateNode(transM[1], transM[1] === '[*]' ? 'start' : undefined);
      const toId = ensureStateNode(transM[3], transM[3] === '[*]' ? 'end' : undefined);
      edges.push({
        id: `se${edges.length}`,
        from: fromId,
        to: toId,
        label: transM[4] ? cleanLabelText(transM[4]) : '',
        lineStyle: 'solid',
        startMarker: 'none',
        endMarker: 'arrow',
      });
      i++;
      continue;
    }

    // `id : Description`
    const descM = /^([A-Za-z0-9_.\-\u0400-\u04FF]+)\s*:\s*(.+)$/.exec(line);
    if (descM) {
      ensureStateNode(descM[1], 'state', cleanLabelText(descM[2]));
      i++;
      continue;
    }

    i++;
  }

  for (const [nid, cls] of nodeClasses) {
    const node = nodes.get(nid);
    const def = classDefs.get(cls);
    if (node && def) node.style = { ...def, ...node.style };
  }

  const laid = layoutLayeredGraph(nodes, nodeOrder, edges, new Map(), direction, { isState: true });
  return {
    result: {
      layout: { x: 0, y: 0, width: laid.width, height: laid.height, nodes: laid.nodes, edges: laid.edges },
      width: laid.width,
      height: laid.height,
    },
    nextLine: i,
    title,
  };
}

function parseStateDiagram(lines: string[], headerTitle?: string): StateDiagramLayout | { error: string } {
  const first = lines[0].trim();
  if (!/^stateDiagram(?:-v2)?\b/i.test(first)) {
    return { error: `Invalid stateDiagram header: "${first}"` };
  }

  let direction: MermaidDirection = 'TD';
  for (let i = 1; i < lines.length; i++) {
    const dirM = /^direction\s+(TD|TB|BT|LR|RL)\b/i.exec(lines[i].trim());
    if (dirM) {
      direction = dirM[1].toUpperCase() as MermaidDirection;
      break;
    }
  }

  const classDefs = new Map<string, MermaidNodeStyle>();
  const parsed = parseStateScope(lines, 1, lines.length, direction, classDefs);
  if (parsed.result.layout.nodes.length === 0) {
    return { error: 'State diagram has no states or transitions' };
  }

  return {
    kind: 'state',
    title: headerTitle || parsed.title,
    direction,
    width: parsed.result.width,
    height: parsed.result.height,
    nodes: parsed.result.layout.nodes,
    edges: parsed.result.layout.edges,
  };
}

// ============================================================
// Public Entrypoint
// ============================================================

export function detectMermaidDiagramKind(source: string): MermaidDiagramKind | null {
  const { lines } = preprocessLines(source);
  if (lines.length === 0) return null;
  const first = lines[0].trim();
  if (/^(?:flowchart|graph)\b/i.test(first)) return 'flowchart';
  if (/^sequenceDiagram\b/i.test(first)) return 'sequence';
  if (/^stateDiagram(?:-v2)?\b/i.test(first)) return 'state';
  return null;
}

export function parseMermaidDiagram(source: string): MermaidParseResult {
  const { lines, title } = preprocessLines(source);
  if (lines.length === 0) {
    return { ok: false, kind: null, title, layout: null, errors: ['Empty mermaid diagram'] };
  }

  const first = lines[0].trim();
  let kind: MermaidDiagramKind | null = null;
  if (/^(?:flowchart|graph)\b/i.test(first)) kind = 'flowchart';
  else if (/^sequenceDiagram\b/i.test(first)) kind = 'sequence';
  else if (/^stateDiagram(?:-v2)?\b/i.test(first)) kind = 'state';

  if (!kind) {
    return {
      ok: false,
      kind: null,
      title,
      layout: null,
      errors: [`Unsupported or unknown mermaid diagram type: "${first}". Supported: flowchart, sequenceDiagram, stateDiagram.`],
    };
  }

  const res =
    kind === 'flowchart'
      ? parseFlowchart(lines, title)
      : kind === 'sequence'
        ? parseSequenceDiagram(lines, title)
        : parseStateDiagram(lines, title);

  if ('error' in res) {
    return { ok: false, kind, title, layout: null, errors: [res.error] };
  }

  return {
    ok: true,
    kind,
    title: res.title,
    layout: res,
    errors: [],
  };
}
