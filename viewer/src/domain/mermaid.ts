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

function subgraphAncestryChain(
  subgraphId: string | null | undefined,
  subgraphs: Map<string, GenericSubgraph>
): string[] {
  const chain: string[] = [];
  let cur = subgraphId ?? null;
  const seen = new Set<string>();
  while (cur && !seen.has(cur)) {
    seen.add(cur);
    const sg = subgraphs.get(cur);
    if (!sg) break;
    chain.push(cur);
    cur = sg.parentId;
  }
  chain.reverse();
  return chain;
}

function commonAncestorSubgraph(
  a: string | null | undefined,
  b: string | null | undefined,
  subgraphs: Map<string, GenericSubgraph>
): string | null {
  const ca = subgraphAncestryChain(a, subgraphs);
  const cb = subgraphAncestryChain(b, subgraphs);
  let common: string | null = null;
  const len = Math.min(ca.length, cb.length);
  for (let i = 0; i < len; i++) {
    if (ca[i] === cb[i]) common = ca[i];
    else break;
  }
  return common;
}

function assignLayersAndOrder(
  nodeOrder: string[],
  edges: GenericGraphEdge[],
  subgraphs: Map<string, GenericSubgraph>,
  nodes: Map<string, GenericGraphNode>
): {
  layers: string[][];
  layerOf: Map<string, number>;
  backEdges: Set<string>;
  dummySubgraph: Map<string, string | null>;
  edgeDummies: Map<string, string[]>;
} {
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

  for (const id of nodeOrder) {
    if (!topo.includes(id)) topo.push(id);
  }

  let maxLayer = 0;
  for (const l of layerOf.values()) {
    if (l > maxLayer) maxLayer = l;
  }
  const layers: string[][] = Array.from({ length: maxLayer + 1 }, () => []);
  for (const id of nodeOrder) {
    layers[layerOf.get(id) ?? 0].push(id);
  }

  // Insert virtual dummy waypoints on intermediate layers for multi-layer edges
  // so long edges route cleanly around nodes and subgraphs instead of cutting through them.
  const dummySubgraph = new Map<string, string | null>();
  const edgeDummies = new Map<string, string[]>();
  const parentsOf = new Map<string, string[]>();
  const childrenOf = new Map<string, string[]>();
  for (const id of nodeOrder) {
    parentsOf.set(id, []);
    childrenOf.set(id, []);
  }

  const addSeg = (u: string, v: string) => {
    if (!parentsOf.has(v)) parentsOf.set(v, []);
    if (!childrenOf.has(u)) childrenOf.set(u, []);
    childrenOf.get(u)!.push(v);
    parentsOf.get(v)!.push(u);
  };

  edges.forEach((e, eIdx) => {
    if (e.from === e.to) return;
    const isBack = backEdges.has(`${e.from}->${e.to}`);
    const u = isBack ? e.to : e.from;
    const v = isBack ? e.from : e.to;
    const lu = layerOf.get(u) ?? 0;
    const lv = layerOf.get(v) ?? 0;

    if (lv - lu <= 1) {
      addSeg(u, v);
      return;
    }

    const commonSg = commonAncestorSubgraph(
      nodes.get(u)?.subgraphId,
      nodes.get(v)?.subgraphId,
      subgraphs
    );
    const chainIds: string[] = [];
    let prev = u;
    for (let l = lu + 1; l < lv; l++) {
      const did = `__dm_${eIdx}_${l}`;
      layerOf.set(did, l);
      layers[l].push(did);
      dummySubgraph.set(did, commonSg);
      parentsOf.set(did, []);
      childrenOf.set(did, []);
      addSeg(prev, did);
      chainIds.push(did);
      prev = did;
    }
    addSeg(prev, v);
    edgeDummies.set(e.id, isBack ? [...chainIds].reverse() : chainIds);
  });

  const chainCache = new Map<string, string[]>();
  const getChain = (id: string): string[] => {
    const hit = chainCache.get(id);
    if (hit) return hit;
    const sgId = dummySubgraph.has(id) ? dummySubgraph.get(id) : nodes.get(id)?.subgraphId;
    const c = subgraphAncestryChain(sgId, subgraphs);
    chainCache.set(id, c);
    return c;
  };

  const initialIdx = new Map<string, number>();
  let seqIdx = 0;
  for (const id of nodeOrder) initialIdx.set(id, seqIdx++);
  for (const l of layers) {
    for (const id of l) {
      if (!initialIdx.has(id)) initialIdx.set(id, seqIdx++);
    }
  }

  const subgraphOrder = new Map<string, number>();
  let sgIdx = 0;
  for (const id of subgraphs.keys()) subgraphOrder.set(id, sgIdx++);
  const sgGlobalRank = new Map<string, number>(subgraphOrder);

  const orderIndex = new Map<string, number>();
  const normPos = new Map<string, number>();
  const rebuildIndex = () => {
    for (const layer of layers) {
      const len = Math.max(1, layer.length);
      layer.forEach((id, idx) => {
        orderIndex.set(id, idx);
        normPos.set(id, (idx + 0.5) / len);
      });
    }
  };
  rebuildIndex();

  const isDummyId = (id: string) => id.startsWith('__dm_');
  const bothNeighbors = (id: string): string[] => {
    const p = parentsOf.get(id) ?? [];
    const c = childrenOf.get(id) ?? [];
    return p.length === 0 ? c : c.length === 0 ? p : [...p, ...c];
  };

  // Keep a consistent global left-to-right rank for sibling subgraphs across all layers
  // so two subgraphs never flip order between layers and wrap around each other.
  const refreshGlobalSubgraphRank = () => {
    if (subgraphs.size <= 1) return;
    const sum = new Map<string, number>();
    const cnt = new Map<string, number>();
    for (const layer of layers) {
      for (const id of layer) {
        const np = normPos.get(id) ?? 0.5;
        for (const sgId of getChain(id)) {
          sum.set(sgId, (sum.get(sgId) ?? 0) + np);
          cnt.set(sgId, (cnt.get(sgId) ?? 0) + 1);
        }
      }
    }
    const ordered = Array.from(subgraphs.keys()).sort((a, b) => {
      const avgA = (cnt.get(a) ?? 0) > 0 ? sum.get(a)! / cnt.get(a)! : (subgraphOrder.get(a) ?? 0) * 0.01;
      const avgB = (cnt.get(b) ?? 0) > 0 ? sum.get(b)! / cnt.get(b)! : (subgraphOrder.get(b) ?? 0) * 0.01;
      if (Math.abs(avgA - avgB) > 0.04) return avgA - avgB;
      return (subgraphOrder.get(a) ?? 0) - (subgraphOrder.get(b) ?? 0);
    });
    ordered.forEach((sgId, rank) => sgGlobalRank.set(sgId, rank));
  };

  // Strictly transitive, subgraph-contiguous sorting on a single layer
  const sortLayerWithSubgraphContiguity = (
    layerIds: string[],
    neighborLookup: Map<string, string[]>,
    useExistingOrderFallback: boolean,
    useBothForDummies = false
  ) => {
    if (layerIds.length <= 1) return;

    const rawBary = new Map<string, number>();
    const hasActiveNbr = new Map<string, boolean>();
    for (const id of layerIds) {
      const nbrs =
        useBothForDummies && isDummyId(id) ? bothNeighbors(id) : (neighborLookup.get(id) ?? []);
      if (nbrs.length > 0) {
        const avg = nbrs.reduce((s, n) => s + (normPos.get(n) ?? 0.5), 0) / nbrs.length;
        rawBary.set(id, avg);
        hasActiveNbr.set(id, true);
      } else {
        rawBary.set(
          id,
          useExistingOrderFallback ? (normPos.get(id) ?? 0.5) : (initialIdx.get(id) ?? 0) * 0.001
        );
        hasActiveNbr.set(id, false);
      }
    }

    // Aggregate average barycenter (ignoring dead-end zero-neighbor nodes) and min initialIdx per subgraph
    const sgBarySum = new Map<string, number>();
    const sgBaryCount = new Map<string, number>();
    const sgMinInit = new Map<string, number>();
    for (const id of layerIds) {
      const b = rawBary.get(id) ?? 0;
      const init = initialIdx.get(id) ?? 0;
      const active = hasActiveNbr.get(id) === true;
      for (const sgId of getChain(id)) {
        if (active) {
          sgBarySum.set(sgId, (sgBarySum.get(sgId) ?? 0) + b);
          sgBaryCount.set(sgId, (sgBaryCount.get(sgId) ?? 0) + 1);
        }
        sgMinInit.set(sgId, Math.min(sgMinInit.get(sgId) ?? init, init));
      }
    }

    const sgScore = (sgId: string): number => {
      const cnt = sgBaryCount.get(sgId) ?? 0;
      if (cnt > 0) return (sgBarySum.get(sgId) ?? 0) / cnt;
      return (sgMinInit.get(sgId) ?? subgraphOrder.get(sgId) ?? 0) * 0.001;
    };

    layerIds.sort((a, b) => {
      const ca = getChain(a);
      const cb = getChain(b);
      const maxD = Math.max(ca.length, cb.length);
      for (let d = 0; d < maxD; d++) {
        const sA = ca[d];
        const sB = cb[d];
        if (sA && sB && sA === sB) continue;

        if (sA && sB) {
          // Enforce consistent cross-layer sibling subgraph order
          const rA = sgGlobalRank.get(sA) ?? subgraphOrder.get(sA) ?? 0;
          const rB = sgGlobalRank.get(sB) ?? subgraphOrder.get(sB) ?? 0;
          if (rA !== rB) return rA - rB;
        }

        const scoreA = sA ? sgScore(sA) : (rawBary.get(a) ?? 0);
        const scoreB = sB ? sgScore(sB) : (rawBary.get(b) ?? 0);
        if (Math.abs(scoreA - scoreB) > 0.01) return scoreA - scoreB;

        const ordA = sA ? (sgMinInit.get(sA) ?? subgraphOrder.get(sA) ?? 0) : (initialIdx.get(a) ?? 0);
        const ordB = sB ? (sgMinInit.get(sB) ?? subgraphOrder.get(sB) ?? 0) : (initialIdx.get(b) ?? 0);
        if (ordA !== ordB) return ordA - ordB;

        if (sA && sB) {
          const idOrdA = subgraphOrder.get(sA) ?? 0;
          const idOrdB = subgraphOrder.get(sB) ?? 0;
          if (idOrdA !== idOrdB) return idOrdA - idOrdB;
        }
        // Deterministic break if one is inside a child subgraph and one isn't at depth d
        if (Boolean(sA) !== Boolean(sB)) return sA ? -1 : 1;
      }

      const bA = rawBary.get(a) ?? 0;
      const bB = rawBary.get(b) ?? 0;
      if (Math.abs(bA - bB) > 0.01) return bA - bB;
      return (initialIdx.get(a) ?? 0) - (initialIdx.get(b) ?? 0);
    });
    rebuildIndex();
  };

  for (let pass = 0; pass < 4; pass++) {
    const bothDummies = pass >= 1;
    // Top-down pass
    sortLayerWithSubgraphContiguity(layers[0], childrenOf, pass > 0, bothDummies);
    for (let l = 1; l < layers.length; l++) {
      sortLayerWithSubgraphContiguity(layers[l], parentsOf, false, bothDummies);
    }
    if (pass === 0) refreshGlobalSubgraphRank();
    // Bottom-up pass
    for (let l = layers.length - 2; l >= 0; l--) {
      sortLayerWithSubgraphContiguity(layers[l], childrenOf, true, bothDummies);
    }
    refreshGlobalSubgraphRank();
  }
  // Final top-down sweep keeps dummy chains & children cleanly aligned below parents
  for (let l = 1; l < layers.length; l++) {
    sortLayerWithSubgraphContiguity(layers[l], parentsOf, true, true);
  }

  return { layers, layerOf, backEdges, dummySubgraph, edgeDummies };
}

interface Box2D {
  x: number;
  y: number;
  width: number;
  height: number;
}

function boxesOverlap(a: Box2D, b: Box2D, margin = 0): boolean {
  return !(
    a.x + a.width + margin <= b.x ||
    b.x + b.width + margin <= a.x ||
    a.y + a.height + margin <= b.y ||
    b.y + b.height + margin <= a.y
  );
}

function boxOverlapArea(a: Box2D, b: Box2D): number {
  const ox = Math.max(0, Math.min(a.x + a.width, b.x + b.width) - Math.max(a.x, b.x));
  const oy = Math.max(0, Math.min(a.y + a.height, b.y + b.height) - Math.max(a.y, b.y));
  return ox * oy;
}

function splitConnectedComponents(
  rawNodes: Map<string, GenericGraphNode>,
  nodeOrder: string[],
  rawEdges: GenericGraphEdge[],
  subgraphs: Map<string, GenericSubgraph>
): Array<{
  nodes: Map<string, GenericGraphNode>;
  nodeOrder: string[];
  edges: GenericGraphEdge[];
  subgraphs: Map<string, GenericSubgraph>;
}> {
  const n = nodeOrder.length;
  if (n <= 1) {
    return [{ nodes: rawNodes, nodeOrder, edges: rawEdges, subgraphs }];
  }

  const idxOf = new Map<string, number>();
  nodeOrder.forEach((id, i) => idxOf.set(id, i));
  const parent = Array.from({ length: n }, (_, i) => i);
  const find = (x: number): number => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };
  const unite = (a: number | undefined, b: number | undefined) => {
    if (a === undefined || b === undefined) return;
    const ra = find(a);
    const rb = find(b);
    if (ra !== rb) parent[rb] = ra;
  };

  for (const e of rawEdges) {
    unite(idxOf.get(e.from), idxOf.get(e.to));
  }

  // Keep all nodes inside the same root subgraph in the same connected component
  const rootRep = new Map<string, number>();
  for (const id of nodeOrder) {
    const chain = subgraphAncestryChain(rawNodes.get(id)?.subgraphId, subgraphs);
    if (chain.length > 0) {
      const rootSg = chain[0];
      const idx = idxOf.get(id)!;
      if (!rootRep.has(rootSg)) rootRep.set(rootSg, idx);
      else unite(rootRep.get(rootSg), idx);
    }
  }

  const groups = new Map<number, string[]>();
  const groupOrder: number[] = [];
  for (const id of nodeOrder) {
    const r = find(idxOf.get(id)!);
    if (!groups.has(r)) {
      groups.set(r, []);
      groupOrder.push(r);
    }
    groups.get(r)!.push(id);
  }

  if (groupOrder.length <= 1) {
    return [{ nodes: rawNodes, nodeOrder, edges: rawEdges, subgraphs }];
  }

  return groupOrder.map((root, compIdx) => {
    const compIds = groups.get(root)!;
    const idSet = new Set(compIds);
    const compNodes = new Map<string, GenericGraphNode>();
    for (const id of compIds) compNodes.set(id, rawNodes.get(id)!);
    const compEdges = rawEdges.filter((e) => idSet.has(e.from) && idSet.has(e.to));

    // Only keep subgraphs belonging to this component (or non-empty ones; empty root subgraphs attach to comp 0)
    const activeSgIds = new Set<string>();
    for (const id of compIds) {
      for (const sgId of subgraphAncestryChain(rawNodes.get(id)?.subgraphId, subgraphs)) {
        activeSgIds.add(sgId);
      }
    }
    if (compIdx === 0) {
      for (const sg of subgraphs.values()) {
        if (sg.nodeIds.length === 0 && sg.childSubgraphIds.length === 0 && !sg.parentId) {
          activeSgIds.add(sg.id);
        }
      }
    }
    const compSubgraphs = new Map<string, GenericSubgraph>();
    for (const [sgId, sg] of subgraphs) {
      if (activeSgIds.has(sgId)) {
        compSubgraphs.set(sgId, {
          ...sg,
          nodeIds: sg.nodeIds.filter((nid) => idSet.has(nid)),
          childSubgraphIds: sg.childSubgraphIds.filter((cid) => activeSgIds.has(cid)),
        });
      }
    }

    return {
      nodes: compNodes,
      nodeOrder: compIds,
      edges: compEdges,
      subgraphs: compSubgraphs,
    };
  });
}

function layoutSingleComponent(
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
  const { layers, layerOf, backEdges, dummySubgraph, edgeDummies } = assignLayersAndOrder(
    nodeOrder,
    rawEdges,
    subgraphs,
    rawNodes
  );

  // Measure every real node and virtual dummy waypoint
  const measured = new Map<string, { width: number; height: number; lines: string[]; isDummy?: boolean }>();
  for (const id of nodeOrder) {
    measured.set(id, measureFlowNodeBox(rawNodes.get(id)!));
  }
  for (const did of dummySubgraph.keys()) {
    measured.set(did, { width: 16, height: 16, lines: [], isDummy: true });
  }

  const NODE_GAP_CROSS = horizontal ? 44 : 50;
  const DUMMY_GAP_CROSS = 24;
  const BASE_LAYER_GAP = horizontal ? 72 : 62;
  const PADDING = 32;
  const SG_PAD_X = 16;
  const SG_PAD_TOP = 28;
  const SG_PAD_BOTTOM = 16;
  const SG_CLEARANCE = 22;

  const isDummy = (id: string) => measured.get(id)?.isDummy === true;
  const getChain = (id: string): string[] => {
    const sgId = dummySubgraph.has(id) ? dummySubgraph.get(id) : rawNodes.get(id)?.subgraphId;
    return subgraphAncestryChain(sgId, subgraphs);
  };

  // Helper: extra border gap between two adjacent nodes in the same layer due to differing subgraph chains
  const borderGapBetween = (a: string, b: string): number => {
    const baseGap = isDummy(a) || isDummy(b) ? DUMMY_GAP_CROSS : NODE_GAP_CROSS;
    if (subgraphs.size === 0) return baseGap;
    const ca = getChain(a);
    const cb = getChain(b);
    let common = 0;
    while (common < ca.length && common < cb.length && ca[common] === cb[common]) {
      common++;
    }
    const exits = ca.length - common;
    const enters = cb.length - common;
    if (exits === 0 && enters === 0) return baseGap;
    const borderSize = horizontal
      ? exits * SG_PAD_BOTTOM + enters * SG_PAD_TOP
      : (exits + enters) * SG_PAD_X;
    return Math.max(baseGap, borderSize + 20);
  };

  // Reserve extra gap when edges on a layer carry labels
  const layerEdgeLabelGap = new Map<number, number>();
  const layerLabelCount = new Map<number, number>();

  // Primary layer order and subgraph step bounds
  const orderedLayerIndices: number[] = [];
  const stepOfLayer = new Map<number, number>();
  const sgStepMin = new Map<string, number>();
  const sgStepMax = new Map<string, number>();
  const layerPrimarySize: number[] = [];
  const layerPrimaryOrigin = new Map<number, number>();

  // Extra top padding when subgraphs exist so outermost subgraph title clears top edge
  let maxDepthCount = 0;
  for (const id of nodeOrder) {
    const len = getChain(id).length;
    if (len > maxDepthCount) maxDepthCount = len;
  }
  const padTop = maxDepthCount > 0 ? PADDING + maxDepthCount * SG_PAD_TOP : PADDING;
  const padLeft = maxDepthCount > 0 ? PADDING + maxDepthCount * SG_PAD_X : PADDING;

  // (Re)compute every vertical-axis metric from the current `layers`/`layerOf`.
  // The block-stacked path rebuilds `layers`, so this runs twice.
  const refreshLayoutMetrics = () => {
    layerEdgeLabelGap.clear();
    layerLabelCount.clear();
    for (const e of rawEdges) {
      if (!e.label || e.from === e.to) continue;
      const lA = layerOf.get(e.from) ?? 0;
      const lB = layerOf.get(e.to) ?? 0;
      const lo = Math.min(lA, lB);
      const hi = Math.max(lA, lB);
      const labelMetrics = measureLines(splitLines(e.label), 12.5, 17);
      const targetGapIdx = hi - lo <= 1 ? lo : lo + Math.floor((hi - lo) / 2);
      const cnt = (layerLabelCount.get(targetGapIdx) ?? 0) + 1;
      layerLabelCount.set(targetGapIdx, cnt);
      const multiExtra = cnt > 1 ? 22 : 0;
      const needed = (horizontal ? labelMetrics.width + 48 : labelMetrics.height + 42) + multiExtra;
      if ((layerEdgeLabelGap.get(targetGapIdx) ?? 0) < needed) {
        layerEdgeLabelGap.set(targetGapIdx, needed);
      }
    }

    orderedLayerIndices.length = 0;
    for (let i = 0; i < layers.length; i++) {
      orderedLayerIndices.push(reversed ? layers.length - 1 - i : i);
    }
    stepOfLayer.clear();
    orderedLayerIndices.forEach((l, step) => stepOfLayer.set(l, step));

    sgStepMin.clear();
    sgStepMax.clear();
    for (let step = 0; step < orderedLayerIndices.length; step++) {
      const l = orderedLayerIndices[step];
      for (const id of layers[l]) {
        for (const sgId of getChain(id)) {
          sgStepMin.set(sgId, Math.min(sgStepMin.get(sgId) ?? step, step));
          sgStepMax.set(sgId, Math.max(sgStepMax.get(sgId) ?? step, step));
        }
      }
    }

    layerPrimarySize.length = 0;
    for (let l = 0; l < layers.length; l++) {
      let maxP = 0;
      for (const id of layers[l]) {
        const m = measured.get(id)!;
        const p = horizontal ? m.width : m.height;
        if (p > maxP) maxP = p;
      }
      layerPrimarySize.push(maxP);
    }

    // Primary coordinate offsets for each layer, reserving space for subgraph
    // borders opening/closing between layers
    layerPrimaryOrigin.clear();
    let cursorP = horizontal ? padLeft : padTop;
    for (let step = 0; step < orderedLayerIndices.length; step++) {
      const l = orderedLayerIndices[step];
      layerPrimaryOrigin.set(l, cursorP);
      if (step < orderedLayerIndices.length - 1) {
        const lNext = orderedLayerIndices[step + 1];
        const gapKey = reversed ? lNext : l;
        let closingCount = 0;
        let openingCount = 0;
        let maxTitleExtend = 0;

        for (const [sgId, sg] of subgraphs) {
          const sMin = sgStepMin.get(sgId);
          const sMax = sgStepMax.get(sgId);
          if (sMax === step) {
            closingCount++;
            if (horizontal) {
              // In LR/RL, a wide subgraph title extends rightwards along the primary X axis
              const titleW = estimateTextWidth(sg.title, 12.5) + 32;
              let innerSpan = 0;
              for (let s = sMin ?? step; s <= step; s++) {
                innerSpan += layerPrimarySize[orderedLayerIndices[s]];
                if (s > (sMin ?? step)) innerSpan += BASE_LAYER_GAP;
              }
              if (titleW > innerSpan + SG_PAD_X * 2) {
                maxTitleExtend = Math.max(maxTitleExtend, titleW - (innerSpan + SG_PAD_X * 2));
              }
            }
          }
          if (sMin === step + 1) {
            openingCount++;
          }
        }

        const sgPrimaryGap =
          closingCount === 0 && openingCount === 0
            ? 0
            : horizontal
              ? (closingCount + openingCount) * SG_PAD_X + maxTitleExtend + 22
              : closingCount * SG_PAD_BOTTOM + openingCount * SG_PAD_TOP + 20;

        const extraGap = Math.max(
          BASE_LAYER_GAP,
          layerEdgeLabelGap.get(gapKey) ?? 0,
          sgPrimaryGap
        );
        cursorP += layerPrimarySize[l] + extraGap;
      }
    }
  };
  refreshLayoutMetrics();

  // Assign cross coordinates (`x` when TD/BT, `y` when LR/RL) for ALL nodes (including dummies)
  const crossStartBase = horizontal ? padTop : padLeft;
  const crossPos = new Map<string, number>();
  const sizeC = (id: string) => {
    const m = measured.get(id)!;
    return horizontal ? m.height : m.width;
  };
  const sizeP = (id: string) => {
    const m = measured.get(id)!;
    return horizontal ? m.width : m.height;
  };
  const primPos = (id: string) => {
    const l = layerOf.get(id) ?? 0;
    const origin = layerPrimaryOrigin.get(l) ?? PADDING;
    const band = layerPrimarySize[l];
    return origin + (band - sizeP(id)) / 2;
  };
  // Dummy waypoints sit in the clear band below their row (or above it for the
  // last row) so horizontal edge jogs never run through a row of nodes.
  const dummyPrimPos = (id: string): number => {
    const l = layerOf.get(id) ?? 0;
    const step = stepOfLayer.get(l) ?? 0;
    const origin = layerPrimaryOrigin.get(l) ?? PADDING;
    const band = layerPrimarySize[l];
    const nextL = orderedLayerIndices[step + 1];
    if (nextL !== undefined) {
      const nextOrigin = layerPrimaryOrigin.get(nextL) ?? origin;
      const gap = nextOrigin - (origin + band);
      if (gap >= 40) return origin + band + Math.min(26, gap / 2);
    }
    return Math.max(4, origin - 26);
  };

  // Cluster-first placement is used whenever subgraphs exist (except state
  // diagrams): top-level boxes get canvas slots first, members are packed
  // inside their own slot, so boxes are disjoint by construction.
  const useClusterSlots = subgraphs.size > 0 && !options?.isState;

  if (!useClusterSlots) {
    // Initial pack per layer
    for (let l = 0; l < layers.length; l++) {
      const ids = layers[l];
      let c = crossStartBase;
      ids.forEach((id, idx) => {
        if (idx > 0) c += borderGapBetween(ids[idx - 1], id);
        crossPos.set(id, c);
        c += sizeC(id);
      });
    }

    // Center narrower layers gently around max cross span before neighbor alignment
    let maxRowSpan = 0;
    for (const ids of layers) {
      if (ids.length === 0) continue;
      const last = ids[ids.length - 1];
      const span = (crossPos.get(last) ?? 0) + sizeC(last) - crossStartBase;
      if (span > maxRowSpan) maxRowSpan = span;
    }
    for (const ids of layers) {
      if (ids.length === 0) continue;
      const last = ids[ids.length - 1];
      const span = (crossPos.get(last) ?? 0) + sizeC(last) - crossStartBase;
      const offset = Math.max(0, (maxRowSpan - span) / 2);
      if (offset > 1) {
        for (const id of ids) crossPos.set(id, (crossPos.get(id) ?? 0) + offset);
      }
    }
  }

  // Build neighbor lookup (including dummy chain links) for smooth parent/child cross alignment
  const allNbrs = new Map<string, string[]>();
  const addUndirected = (u: string, v: string) => {
    if (!allNbrs.has(u)) allNbrs.set(u, []);
    if (!allNbrs.has(v)) allNbrs.set(v, []);
    allNbrs.get(u)!.push(v);
    allNbrs.get(v)!.push(u);
  };
  for (const e of rawEdges) {
    if (e.from === e.to) continue;
    const dummies = edgeDummies.get(e.id);
    if (!dummies || dummies.length === 0) {
      addUndirected(e.from, e.to);
    } else {
      const isBack = backEdges.has(`${e.from}->${e.to}`);
      const ordered = isBack ? [...dummies].reverse() : dummies;
      let prev = e.from;
      for (const d of ordered) {
        addUndirected(prev, d);
        prev = d;
      }
      addUndirected(prev, e.to);
    }
  }

  const enforceLayerGaps = (ids: string[]) => {
    for (let i = 1; i < ids.length; i++) {
      const prev = ids[i - 1];
      const curr = ids[i];
      const minC = (crossPos.get(prev) ?? 0) + sizeC(prev) + borderGapBetween(prev, curr);
      if ((crossPos.get(curr) ?? 0) < minC) {
        crossPos.set(curr, minC);
      }
    }
  };

  // Gentle alignment pass so single-parent/child branches line up cleanly
  if (!useClusterSlots) {
    for (let iter = 0; iter < 2; iter++) {
      for (const ids of layers) {
        for (let i = 0; i < ids.length; i++) {
          const id = ids[i];
          const nbrs = allNbrs.get(id);
          if (!nbrs || nbrs.length === 0) continue;
          const avgCenter =
            nbrs.reduce((sum, nb) => sum + (crossPos.get(nb) ?? 0) + sizeC(nb) / 2, 0) / nbrs.length;
          const desired = avgCenter - sizeC(id) / 2;
          const minAllowed =
            i > 0
              ? (crossPos.get(ids[i - 1]) ?? 0) + sizeC(ids[i - 1]) + borderGapBetween(ids[i - 1], id)
              : crossStartBase;
          const maxAllowed =
            i < ids.length - 1
              ? (crossPos.get(ids[i + 1]) ?? 0) - borderGapBetween(id, ids[i + 1]) - sizeC(id)
              : desired;
          const clamped = Math.max(minAllowed, Math.min(maxAllowed, desired));
          crossPos.set(id, clamped);
        }
        enforceLayerGaps(ids);
      }
    }
  }

  // Block-stacked placement for graphs with subgraphs (except state diagrams):
  // blocks are ordered top-to-bottom by downstream flow — outgoing-heavy on
  // top, incoming-heavy at the bottom — and weakly connected blocks share a
  // horizontal floor (side by side). Member nodes are layered inside their
  // block slot, so boxes stay disjoint by construction.
  if (useClusterSlots) {
    const unitOfId = (id: string): string => {
      const sgId = dummySubgraph.has(id) ? dummySubgraph.get(id) : rawNodes.get(id)?.subgraphId;
      const chain = subgraphAncestryChain(sgId, subgraphs);
      return chain[0] ?? `__ext:${id}`;
    };
    const membersOfUnit = new Map<string, Set<string>>();
    for (const id of nodeOrder) {
      const u = unitOfId(id);
      const set = membersOfUnit.get(u) ?? new Set<string>();
      set.add(id);
      membersOfUnit.set(u, set);
    }
    const unitIds = Array.from(membersOfUnit.keys());

    // Longest-path layering over directed pairs with DFS back-edge reversal
    const longestPathLayers = (
      ids: string[],
      pairs: Array<[string, string]>
    ): Map<string, number> => {
      const adj = new Map<string, string[]>();
      for (const id of ids) adj.set(id, []);
      for (const [a, b] of pairs) adj.get(a)?.push(b);
      const state = new Map<string, 0 | 1 | 2>();
      const back = new Set<string>();
      const dfs = (u: string) => {
        state.set(u, 1);
        for (const v of adj.get(u) ?? []) {
          const s = state.get(v) ?? 0;
          if (s === 1) back.add(`${u}->${v}`);
          else if (s === 0) dfs(v);
        }
        state.set(u, 2);
      };
      for (const id of ids) {
        if ((state.get(id) ?? 0) === 0) dfs(id);
      }
      const out = new Map<string, string[]>();
      const inDeg = new Map<string, number>();
      for (const id of ids) {
        out.set(id, []);
        inDeg.set(id, 0);
      }
      for (const [a, b] of pairs) {
        if (back.has(`${a}->${b}`)) continue;
        out.get(a)?.push(b);
        inDeg.set(b, (inDeg.get(b) ?? 0) + 1);
      }
      const layer = new Map<string, number>();
      const queue: string[] = [];
      for (const id of ids) {
        layer.set(id, 0);
        if ((inDeg.get(id) ?? 0) === 0) queue.push(id);
      }
      while (queue.length > 0) {
        const u = queue.shift()!;
        const lu = layer.get(u) ?? 0;
        for (const v of out.get(u) ?? []) {
          if ((layer.get(v) ?? 0) < lu + 1) layer.set(v, lu + 1);
          const next = (inDeg.get(v) ?? 1) - 1;
          inDeg.set(v, next);
          if (next === 0) queue.push(v);
        }
      }
      for (const id of ids) {
        if (!layer.has(id)) layer.set(id, 0);
      }
      return layer;
    };

    // Block graph: aggregate inter-block edges, then order blocks by downstream
    // flow (height to sinks, descending) with upstream depth (topo, ascending)
    // as tiebreak — outgoing-heavy blocks on top, incoming-heavy at the bottom.
    const unitPairs: Array<[string, string]> = [];
    for (const e of rawEdges) {
      if (e.from === e.to) continue;
      const fu = unitOfId(e.from);
      const tu = unitOfId(e.to);
      if (fu !== tu) unitPairs.push([fu, tu]);
    }
    const topoLayer = longestPathLayers(unitIds, unitPairs);
    const reversedPairs = unitPairs.map(([a, b]) => [b, a] as [string, string]);
    const sinkHeight = longestPathLayers(unitIds, reversedPairs);
    unitIds.sort((a, b) => {
      const h = (sinkHeight.get(b) ?? 0) - (sinkHeight.get(a) ?? 0);
      if (h !== 0) return h;
      return (topoLayer.get(a) ?? 0) - (topoLayer.get(b) ?? 0);
    });

    // Local layering inside each block (outgoing-heavy members end up above)
    const localLayerOf = new Map<string, number>();
    for (const u of unitIds) {
      const members = membersOfUnit.get(u)!;
      const pairs: Array<[string, string]> = [];
      for (const e of rawEdges) {
        if (e.from === e.to) continue;
        if (members.has(e.from) && members.has(e.to)) pairs.push([e.from, e.to]);
      }
      for (const [m, l] of longestPathLayers(Array.from(members), pairs)) {
        localLayerOf.set(m, l);
      }
    }

    // Floors: only blocks at the same topological flow level may share a
    // horizontal floor (side by side) and only when few edges run between
    // them; different levels never share, so pure sources occupy the top
    // floor and flow stays strictly top-to-bottom. Greedy within a level
    // keeps floors contiguous.
    const crossCount = new Map<string, number>();
    for (const [fu, tu] of unitPairs) {
      const key = fu < tu ? `${fu}|${tu}` : `${tu}|${fu}`;
      crossCount.set(key, (crossCount.get(key) ?? 0) + 1);
    }
    const FLOOR_MAX_CROSS = 2;
    const byLevel = new Map<number, string[]>();
    for (const u of unitIds) {
      const l = topoLayer.get(u) ?? 0;
      const arr = byLevel.get(l);
      if (arr) arr.push(u);
      else byLevel.set(l, [u]);
    }
    const floors: string[][] = [];
    for (const l of Array.from(byLevel.keys()).sort((a, b) => a - b)) {
      // unitIds is already in flow order; keep it within the level
      const ids = byLevel.get(l)!;
      let curFloor: string[] = [];
      let curCross = 0;
      for (const u of ids) {
        if (curFloor.length === 0) {
          curFloor = [u];
          curCross = 0;
          floors.push(curFloor);
          continue;
        }
        let add = 0;
        for (const m of curFloor) {
          const key = u < m ? `${u}|${m}` : `${m}|${u}`;
          add += crossCount.get(key) ?? 0;
        }
        if (curCross + add <= FLOOR_MAX_CROSS) {
          curFloor.push(u);
          curCross += add;
        } else {
          curFloor = [u];
          curCross = 0;
          floors.push(curFloor);
        }
      }
    }

    // Per-unit horizontal slot width = widest local layer of the block
    const membersByLocal = (u: string): Map<number, string[]> => {
      const members = membersOfUnit.get(u)!;
      const byLocal = new Map<number, string[]>();
      for (const layer of layers) {
        for (const id of layer) {
          if (!members.has(id)) continue;
          const l = localLayerOf.get(id) ?? 0;
          const arr = byLocal.get(l);
          if (arr) arr.push(id);
          else byLocal.set(l, [id]);
        }
      }
      return byLocal;
    };
    const rowWidth = (ids: string[]): number => {
      let w = 0;
      for (let i = 0; i < ids.length; i++) {
        w += sizeC(ids[i]);
        if (i > 0) w += borderGapBetween(ids[i - 1], ids[i]);
      }
      return w;
    };
    const slotWidth = new Map<string, number>();
    for (const u of unitIds) {
      let w = 0;
      for (const ids of membersByLocal(u).values()) w = Math.max(w, rowWidth(ids));
      slotWidth.set(u, w);
    }

    // Floor slots: blocks side by side inside their floor, floors centred
    const FLOOR_BLOCK_GAP = 88;
    const floorSlotX = new Map<string, number>();
    const floorBase = new Map<number, number>();
    const floorIndexOf = new Map<string, number>();
    const floorWidths: number[] = [];
    for (let fi = 0; fi < floors.length; fi++) {
      const floor = floors[fi];
      let x = 0;
      for (let i = 0; i < floor.length; i++) {
        if (i > 0) x += FLOOR_BLOCK_GAP;
        floorSlotX.set(floor[i], x);
        x += slotWidth.get(floor[i])!;
      }
      floorWidths.push(x);
      for (const u of floor) floorIndexOf.set(u, fi);
    }
    const maxFloorW = Math.max(1, ...floorWidths);
    floorWidths.forEach((w, fi) => floorBase.set(fi, crossStartBase + (maxFloorW - w) / 2));

    // Rebuild layers: each floor occupies a contiguous band of its members'
    // local layers; every block keeps its own horizontal slot inside the band.
    const newLayers: string[][] = [];
    const newLayerOf = new Map<string, number>();
    const bandStartOf = new Map<string, number>();
    let bandCursor = 0;
    for (const floor of floors) {
      let maxLocal = 0;
      for (const u of floor) {
        for (const m of membersOfUnit.get(u)!) maxLocal = Math.max(maxLocal, localLayerOf.get(m) ?? 0);
      }
      for (const u of floor) bandStartOf.set(u, bandCursor);
      for (let ll = 0; ll <= maxLocal; ll++) newLayers.push([]);
      bandCursor += maxLocal + 1;
    }
    for (const layer of layers) {
      for (const id of layer) {
        if (dummySubgraph.has(id)) continue; // dummies repositioned below
        const u = unitOfId(id);
        const l = (bandStartOf.get(u) ?? 0) + (localLayerOf.get(id) ?? 0);
        newLayers[l]?.push(id);
        newLayerOf.set(id, l);
      }
    }
    // Reposition dummy waypoints between their edge endpoints' new bands
    for (const e of rawEdges) {
      const dummies = edgeDummies.get(e.id);
      if (!dummies || dummies.length === 0) continue;
      const isBack = backEdges.has(`${e.from}->${e.to}`);
      const fromLayer = newLayerOf.get(isBack ? e.to : e.from);
      const toLayer = newLayerOf.get(isBack ? e.from : e.to);
      if (fromLayer === undefined || toLayer === undefined) continue;
      const ordered = isBack ? [...dummies].reverse() : dummies;
      const k = ordered.length;
      if (toLayer - fromLayer <= 1) {
        edgeDummies.set(e.id, []); // same floor or adjacent bands — route directly
        continue;
      }
      for (let j = 0; j < k; j++) {
        const d = ordered[j];
        const l = Math.min(
          toLayer - 1,
          Math.max(fromLayer + 1, fromLayer + Math.round(((toLayer - fromLayer) * (j + 1)) / (k + 1)))
        );
        newLayers[l].push(d);
        newLayerOf.set(d, l);
      }
    }
    layers.length = 0;
    for (const l of newLayers) layers.push(l);
    layerOf.clear();
    for (const [id, l] of newLayerOf) layerOf.set(id, l);
    refreshLayoutMetrics();

    // Place every block's local layers centred inside its floor slot
    for (const u of unitIds) {
      const fi = floorIndexOf.get(u)!;
      const slotX = (floorBase.get(fi) ?? crossStartBase) + floorSlotX.get(u)!;
      const slotW = slotWidth.get(u)!;
      for (const ids of membersByLocal(u).values()) {
        let c = slotX + (slotW - rowWidth(ids)) / 2;
        for (let i = 0; i < ids.length; i++) {
          if (i > 0) c += borderGapBetween(ids[i - 1], ids[i]);
          crossPos.set(ids[i], c);
          c += sizeC(ids[i]);
        }
      }
    }
    // Dummies: centre on the midpoint between their edge endpoints, then
    // de-overlap within their layer band
    const dummyMid = new Map<string, number>();
    for (const e of rawEdges) {
      const dummies = edgeDummies.get(e.id);
      if (!dummies || dummies.length === 0) continue;
      const fx = (crossPos.get(e.from) ?? 0) + sizeC(e.from) / 2;
      const tx = (crossPos.get(e.to) ?? 0) + sizeC(e.to) / 2;
      for (const d of dummies) dummyMid.set(d, (fx + tx) / 2);
    }
    const dummiesByLayer = new Map<number, string[]>();
    for (let li = 0; li < layers.length; li++) {
      for (const id of layers[li]) {
        if (!dummySubgraph.has(id)) continue;
        const arr = dummiesByLayer.get(li);
        if (arr) arr.push(id);
        else dummiesByLayer.set(li, [id]);
      }
    }
    for (const ids of dummiesByLayer.values()) {
      for (const d of ids) crossPos.set(d, (dummyMid.get(d) ?? crossStartBase) - sizeC(d) / 2);
      ids.sort((a, b) => (crossPos.get(a) ?? 0) - (crossPos.get(b) ?? 0));
      for (let i = 1; i < ids.length; i++) {
        const prev = ids[i - 1];
        const minC = (crossPos.get(prev) ?? 0) + sizeC(prev) + borderGapBetween(prev, ids[i]);
        if ((crossPos.get(ids[i]) ?? 0) < minC) crossPos.set(ids[i], minC);
      }
    }
  }

  // Subgraph depth & cross-layer non-overlap separation
  const sgDepth = new Map<string, number>();
  const computeDepth = (sgId: string): number => {
    if (sgDepth.has(sgId)) return sgDepth.get(sgId)!;
    const sg = subgraphs.get(sgId);
    const d = sg?.parentId ? computeDepth(sg.parentId) + 1 : 0;
    sgDepth.set(sgId, d);
    return d;
  };
  for (const sgId of subgraphs.keys()) computeDepth(sgId);

  const sgCrossPadSide = (sgId: string): { padBefore: number; padAfter: number } => {
    // Nested subgraphs inherit padding from inner children
    let maxChildDepth = 0;
    const walkChildDepth = (cur: string): number => {
      const sg = subgraphs.get(cur);
      if (!sg || sg.childSubgraphIds.length === 0) return 0;
      let best = 0;
      for (const cid of sg.childSubgraphIds) {
        best = Math.max(best, 1 + walkChildDepth(cid));
      }
      return best;
    };
    maxChildDepth = walkChildDepth(sgId);
    const levels = maxChildDepth + 1;
    return horizontal
      ? { padBefore: levels * SG_PAD_TOP, padAfter: levels * SG_PAD_BOTTOM }
      : { padBefore: levels * SG_PAD_X, padAfter: levels * SG_PAD_X };
  };

  // Precompute all member nodes (real + common-ancestor dummies) for each subgraph
  const sgAllMembers = new Map<string, Set<string>>();
  for (const sgId of subgraphs.keys()) sgAllMembers.set(sgId, new Set());
  for (const id of [...nodeOrder, ...dummySubgraph.keys()]) {
    for (const sgId of getChain(id)) {
      sgAllMembers.get(sgId)?.add(id);
    }
  }

  const computeSgCrossBounds = (sgId: string): { minC: number; maxC: number; minP: number; maxP: number } | null => {
    const members = sgAllMembers.get(sgId);
    if (!members || members.size === 0) return null;
    let minC = Infinity;
    let maxC = -Infinity;
    let minP = Infinity;
    let maxP = -Infinity;
    for (const id of members) {
      const c = crossPos.get(id) ?? 0;
      const sc = sizeC(id);
      const p = primPos(id);
      const sp = sizeP(id);
      minC = Math.min(minC, c);
      maxC = Math.max(maxC, c + sc);
      minP = Math.min(minP, p);
      maxP = Math.max(maxP, p + sp);
    }
    const sg = subgraphs.get(sgId)!;
    const { padBefore, padAfter } = sgCrossPadSide(sgId);
    let boxMinC = minC - padBefore;
    let boxMaxC = maxC + padAfter;
    if (!horizontal) {
      const titleW = estimateTextWidth(sg.title, 12.5) + 32;
      boxMaxC = Math.max(boxMaxC, boxMinC + titleW);
    }
    const pPadBefore = horizontal ? SG_PAD_X : SG_PAD_TOP;
    const pPadAfter = horizontal ? SG_PAD_X : SG_PAD_BOTTOM;
    return {
      minC: boxMinC,
      maxC: boxMaxC,
      minP: minP - pPadBefore,
      maxP: maxP + pPadAfter,
    };
  };

  // Helper: shift `id` and every subsequent node on its layer to maintain intra-layer gaps
  const shiftNodeRightOnLayer = (id: string, targetCross: number) => {
    const cur = crossPos.get(id) ?? 0;
    if (targetCross <= cur) return;
    crossPos.set(id, targetCross);
    const l = layerOf.get(id) ?? 0;
    const ids = layers[l];
    const idx = ids.indexOf(id);
    for (let i = idx + 1; i < ids.length; i++) {
      const prev = ids[i - 1];
      const curr = ids[i];
      const minC = (crossPos.get(prev) ?? 0) + sizeC(prev) + borderGapBetween(prev, curr);
      if ((crossPos.get(curr) ?? 0) < minC) {
        crossPos.set(curr, minC);
      } else {
        break;
      }
    }
  };

  const resolveSubgraphOverlaps = (rounds: number): boolean => {
    if (subgraphs.size === 0) return false;
    let anyMoved = false;
    const sgList = Array.from(subgraphs.values()).sort((a, b) => {
      const da = sgDepth.get(a.id) ?? 0;
      const db = sgDepth.get(b.id) ?? 0;
      return da - db;
    });
    const allIds = [...nodeOrder, ...dummySubgraph.keys()];

    for (let round = 0; round < rounds; round++) {
      let moved = false;
      for (const sg of sgList) {
        const bounds = computeSgCrossBounds(sg.id);
        if (!bounds) continue;
        const members = sgAllMembers.get(sg.id)!;
        const sgCenter = (bounds.minC + bounds.maxC) / 2;

        // Check every non-member node whose primary band overlaps this subgraph
        for (const u of allIds) {
          if (members.has(u)) continue;
          const up = primPos(u);
          const usp = sizeP(u);
          if (up + usp + 6 <= bounds.minP || bounds.maxP + 6 <= up) continue;

          // Determine relative order (left vs right) on shared layer or by center
          const ul = layerOf.get(u) ?? 0;
          const layerIds = layers[ul];
          const uIdx = layerIds.indexOf(u);
          let uIsRight = false;
          let foundSiblingOnLayer = false;
          for (let i = 0; i < layerIds.length; i++) {
            if (members.has(layerIds[i])) {
              foundSiblingOnLayer = true;
              uIsRight = uIdx > i;
              break;
            }
          }
          if (!foundSiblingOnLayer) {
            const uCenter = (crossPos.get(u) ?? 0) + sizeC(u) / 2;
            uIsRight = uCenter >= sgCenter;
          }

          const uc = crossPos.get(u) ?? 0;
          const usc = sizeC(u);
          const uSgChain = getChain(u);
          const uExtraPad = uSgChain.length > 0 ? SG_PAD_X : 0;

          if (uIsRight) {
            const minAllowedU = bounds.maxC + SG_CLEARANCE + uExtraPad;
            if (uc < minAllowedU) {
              shiftNodeRightOnLayer(u, minAllowedU);
              moved = true;
            }
          } else {
            const minAllowedSgMin = uc + usc + SG_CLEARANCE + uExtraPad;
            if (bounds.minC < minAllowedSgMin) {
              const delta = minAllowedSgMin - bounds.minC;
              // Snapshot targets first because shiftNodeRightOnLayer mutates subsequent layer members in-place
              const targets = Array.from(members).map(
                (mId) => [mId, (crossPos.get(mId) ?? 0) + delta] as const
              );
              for (const [mId, targetC] of targets) {
                shiftNodeRightOnLayer(mId, targetC);
              }
              moved = true;
            }
          }
        }
      }
      if (moved) anyMoved = true;
      if (!moved) break;
    }

    // Re-center nodes inside their own subgraphs (and top-level nodes across subgraphs) when safe
    for (let sweep = 0; sweep < 2; sweep++) {
      const layerSeq = sweep === 0 ? layers : [...layers].reverse();
      for (const ids of layerSeq) {
        for (let i = 0; i < ids.length; i++) {
          const id = ids[i];
          const sgId = getChain(id).slice(-1)[0] ?? null;
          const rawNbrs = allNbrs.get(id) ?? [];
          const nbrs =
            sgId === null
              ? rawNbrs
              : rawNbrs.filter((nb) => (getChain(nb).slice(-1)[0] ?? null) === sgId);
          if (nbrs.length === 0) continue;
          const avgCenter =
            nbrs.reduce((sum, nb) => sum + (crossPos.get(nb) ?? 0) + sizeC(nb) / 2, 0) / nbrs.length;
          const desired = avgCenter - sizeC(id) / 2;
          const minAllowed =
            i > 0
              ? (crossPos.get(ids[i - 1]) ?? 0) + sizeC(ids[i - 1]) + borderGapBetween(ids[i - 1], id)
              : crossStartBase;
          const maxAllowed =
            i < ids.length - 1
              ? (crossPos.get(ids[i + 1]) ?? 0) - borderGapBetween(id, ids[i + 1]) - sizeC(id)
              : desired;
          if (maxAllowed >= minAllowed) {
            crossPos.set(id, Math.max(minAllowed, Math.min(maxAllowed, desired)));
          }
        }
        enforceLayerGaps(ids);
      }
    }
    return anyMoved;
  };

  if (!useClusterSlots) {
    resolveSubgraphOverlaps(3);

    // Compaction pass: neighbour-averaging alone lets boundary nodes of a layer
    // (which have no outer clamp) fly towards distant neighbours and strand
    // whole clusters far apart. Cap the per-iteration move, trim oversized
    // gaps back towards their layer neighbour, and re-apply subgraph separation
    // after every iteration so boxes stay disjoint.
    const MAX_STEP = 240;
    const TRIM_TARGET = 96;
    for (let iter = 0; iter < 4; iter++) {
      let moved = false;
      for (const ids of layers) {
        for (let i = 0; i < ids.length; i++) {
          const id = ids[i];
          const nbrs = allNbrs.get(id);
          if (!nbrs || nbrs.length === 0) continue;
          const avgCenter =
            nbrs.reduce((sum, nb) => sum + (crossPos.get(nb) ?? 0) + sizeC(nb) / 2, 0) / nbrs.length;
          const desired = avgCenter - sizeC(id) / 2;
          const minAllowed =
            i > 0
              ? (crossPos.get(ids[i - 1]) ?? 0) + sizeC(ids[i - 1]) + borderGapBetween(ids[i - 1], id)
              : crossStartBase;
          const maxAllowed =
            i < ids.length - 1
              ? (crossPos.get(ids[i + 1]) ?? 0) - borderGapBetween(id, ids[i + 1]) - sizeC(id)
              : desired;
          const target = Math.max(minAllowed, Math.min(maxAllowed, desired));
          const cur = crossPos.get(id) ?? 0;
          const stepped = Math.max(cur - MAX_STEP, Math.min(cur + MAX_STEP, target));
          if (Math.abs(stepped - cur) > 0.5) {
            crossPos.set(id, stepped);
            moved = true;
          }
        }
        enforceLayerGaps(ids);
      }
      for (const ids of layers) {
        for (let i = 1; i < ids.length; i++) {
          const prev = ids[i - 1];
          const curr = ids[i];
          const minC = (crossPos.get(prev) ?? 0) + sizeC(prev) + borderGapBetween(prev, curr);
          const gap = (crossPos.get(curr) ?? 0) - minC;
          if (gap > TRIM_TARGET) {
            crossPos.set(curr, minC + TRIM_TARGET);
            moved = true;
          }
        }
      }
      if (!moved) break;
      resolveSubgraphOverlaps(2);
    }

    // Re-center narrower layers around the widest cross span after compaction
    {
      let maxRowSpan = 0;
      for (const ids of layers) {
        if (ids.length === 0) continue;
        const last = ids[ids.length - 1];
        const span = (crossPos.get(last) ?? 0) + sizeC(last) - crossStartBase;
        if (span > maxRowSpan) maxRowSpan = span;
      }
      for (const ids of layers) {
        if (ids.length === 0) continue;
        const last = ids[ids.length - 1];
        const span = (crossPos.get(last) ?? 0) + sizeC(last) - crossStartBase;
        const offset = Math.max(0, (maxRowSpan - span) / 2);
        if (offset > 1) {
          for (const id of ids) crossPos.set(id, (crossPos.get(id) ?? 0) + offset);
        }
      }
    }
    resolveSubgraphOverlaps(2);
  }

  // Reserve cross space for State diagram left/right notes so notes never overlap neighboring nodes
  if (options?.isState) {
    for (const l of layers) {
      for (let i = 0; i < l.length; i++) {
        const id = l[i];
        const raw = rawNodes.get(id);
        if (!raw?.notes?.length) continue;
        let maxLeftW = 0;
        let maxRightW = 0;
        for (const n of raw.notes) {
          const nm = measureLines(splitLines(n.text), 12, 16);
          const nw = Math.max(78, nm.width + 20) + 24;
          if (n.side === 'left') maxLeftW = Math.max(maxLeftW, nw);
          else maxRightW = Math.max(maxRightW, nw);
        }
        if (!horizontal) {
          if (maxLeftW > 0 && i > 0) {
            const prev = l[i - 1];
            const minCur = (crossPos.get(prev) ?? 0) + sizeC(prev) + maxLeftW + 18;
            shiftNodeRightOnLayer(id, minCur);
          }
          if (maxRightW > 0 && i + 1 < l.length) {
            const next = l[i + 1];
            const minNext = (crossPos.get(id) ?? 0) + sizeC(id) + maxRightW + 18;
            shiftNodeRightOnLayer(next, minNext);
          }
        }
      }
    }
  }

  // Materialize laidOutNodes (real nodes only) + waypoint map for dummy nodes
  const laidOutMap = new Map<string, LaidOutFlowNode>();
  const laidOutNodes: LaidOutFlowNode[] = [];
  const dummyCenter = new Map<string, Point2D>();

  for (let l = 0; l < layers.length; l++) {
    for (const id of layers[l]) {
      const m = measured.get(id)!;
      const p = m.isDummy ? dummyPrimPos(id) : primPos(id);
      const c = crossPos.get(id) ?? crossStartBase;
      const x = horizontal ? p : c;
      const y = horizontal ? c : p;

      if (m.isDummy) {
        dummyCenter.set(id, { x: x + m.width / 2, y: y + m.height / 2 });
        continue;
      }

      const raw = rawNodes.get(id)!;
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

      if (raw.compositeRegions && raw.compositeRegions.length > 0) {
        const titleLines = splitLines(raw.label || raw.id);
        const titleMetrics = measureLines(titleLines, 13, 18);
        const headerH = Math.max(30, titleMetrics.height + 16);
        let ry = y + headerH + 6;
        const innerW = m.width - 24;
        laid.regions = raw.compositeRegions.map((cr, rIdx) => {
          const regionX = x + 12;
          const innerOffsetX = regionX + Math.max(0, (innerW - cr.width) / 2);
          const offsetY = ry;
          const shiftedNodes = shiftStateNodes(cr.layout.nodes, innerOffsetX, offsetY);
          const shiftedEdges = shiftStateEdges(cr.layout.edges, innerOffsetX, offsetY);
          ry += cr.height + (rIdx < raw.compositeRegions!.length - 1 ? 14 : 0);
          return {
            x: regionX,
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
    }
  }

  // Attach state notes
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
      // Include internal dummy waypoints inside this subgraph so long edges stay inside the box
      for (const [did, dSgId] of dummySubgraph) {
        if (dSgId === sg.id) {
          const dc = dummyCenter.get(did);
          if (dc) {
            minX = Math.min(minX, dc.x - 8);
            maxX = Math.max(maxX, dc.x + 8);
            minY = Math.min(minY, dc.y - 8);
            maxY = Math.max(maxY, dc.y + 8);
          }
        }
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

      const titleW = estimateTextWidth(sg.title, 12.5) + 32;
      const boxW = Math.max(maxX - minX + SG_PAD_X * 2, titleW);
      const box: LaidOutSubgraph = {
        id: sg.id,
        title: sg.title,
        depth: sgDepth.get(sg.id) ?? 0,
        style: sg.style,
        x: minX - SG_PAD_X,
        y: minY - SG_PAD_TOP,
        width: boxW,
        height: maxY - minY + SG_PAD_TOP + SG_PAD_BOTTOM,
      };
      sgBoxMap.set(sg.id, box);
    }

    for (const sg of Array.from(sgBoxMap.values()).sort((a, b) => a.depth - b.depth)) {
      laidOutSubgraphs.push(sg);
    }
  }

  // Geometry helpers for obstacle-free edge & label routing
  const pointInsideBox = (pt: Point2D, box: Box2D, pad = 0): boolean =>
    pt.x > box.x - pad &&
    pt.x < box.x + box.width + pad &&
    pt.y > box.y - pad &&
    pt.y < box.y + box.height + pad;

  const segmentIntersectsBox = (a: Point2D, b: Point2D, box: Box2D): boolean => {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    let t0 = 0;
    let t1 = 1;
    const p = [-dx, dx, -dy, dy];
    const q = [a.x - box.x, box.x + box.width - a.x, a.y - box.y, box.y + box.height - a.y];
    for (let i = 0; i < 4; i++) {
      if (Math.abs(p[i]) < 1e-6) {
        if (q[i] <= 0) return false;
      } else {
        const r = q[i] / p[i];
        if (p[i] < 0) {
          if (r > t1) return false;
          if (r > t0) t0 = r;
        } else {
          if (r < t0) return false;
          if (r < t1) t1 = r;
        }
      }
    }
    return t1 - t0 > 1e-3;
  };

  // Route inner waypoints around node boxes with a greedy search: for each
  // blocked leg, try detours above/below/left/right of the blocking box and
  // keep the variant with the fewest total node crossings.
  // Anchor point on a node border: by default the midpoint of the side facing
  // the flow direction (bottom/top for TB, left/right for LR); same-layer
  // edges anchor on the midpoint of the side facing the neighbour.
  const flowPort = (node: LaidOutFlowNode, aim: Point2D, lateral: boolean): Point2D => {
    const cx = node.x + node.width / 2;
    const cy = node.y + node.height / 2;
    if (horizontal || lateral) {
      return { x: aim.x >= cx ? node.x + node.width : node.x, y: cy };
    }
    return { x: cx, y: aim.y >= cy ? node.y + node.height : node.y };
  };

  const routeInnerWaypointsAroundObstacles = (
    fromNode: LaidOutFlowNode,
    toNode: LaidOutFlowNode,
    initialInner: Point2D[]
  ): Point2D[] => {
    const obstacles = laidOutNodes.filter((n) => n.id !== fromNode.id && n.id !== toNode.id);
    if (obstacles.length === 0) return initialInner;

    const padBoxOf = (obs: LaidOutFlowNode): Box2D => {
      const pad = obs.stateRole === 'composite' ? 6 : 3;
      return {
        x: obs.x - pad,
        y: obs.y - pad,
        width: Math.max(4, obs.width + pad * 2),
        height: Math.max(4, obs.height + pad * 2),
      };
    };
    const hitOf = (a: Point2D, b: Point2D): LaidOutFlowNode | null => {
      for (const obs of obstacles) {
        if (segmentIntersectsBox(a, b, padBoxOf(obs))) return obs;
      }
      return null;
    };
    // Route score: node crossings dominate, then bend count, then length
    const pathScore = (pts: Point2D[]): number => {
      let crossings = 0;
      for (let s = 0; s < pts.length - 1; s++) {
        for (const obs of obstacles) {
          if (segmentIntersectsBox(pts[s], pts[s + 1], padBoxOf(obs))) crossings++;
        }
      }
      let bends = 0;
      for (let i = 1; i < pts.length - 1; i++) {
        const inVert = Math.abs(pts[i].x - pts[i - 1].x) < 0.01;
        const outVert = Math.abs(pts[i + 1].x - pts[i].x) < 0.01;
        if (inVert !== outVert) bends++;
      }
      let len = 0;
      for (let s = 0; s < pts.length - 1; s++) {
        len += Math.abs(pts[s + 1].x - pts[s].x) + Math.abs(pts[s + 1].y - pts[s].y);
      }
      return crossings * 10000 + bends * 40 + len;
    };

    let inner = [...initialInner];
    for (let iter = 0; iter < 6; iter++) {
      const lateral = (layerOf.get(fromNode.id) ?? -1) === (layerOf.get(toNode.id) ?? -1);
      const startPt = flowPort(
        fromNode,
        inner.length > 0 ? inner[0] : { x: toNode.x + toNode.width / 2, y: toNode.y + toNode.height / 2 },
        lateral
      );
      const endPt = flowPort(
        toNode,
        inner.length > 0
          ? inner[inner.length - 1]
          : { x: fromNode.x + fromNode.width / 2, y: fromNode.y + fromNode.height / 2 },
        lateral
      );
      const pts = orthogonalizePts([startPt, ...inner, endPt], undefined, undefined, 1, 1, obstacles);

      // First leg blocked by a node box
      let fixIdx = -1;
      let hitObs: LaidOutFlowNode | null = null;
      for (let s = 0; s < pts.length - 1; s++) {
        const hit = hitOf(pts[s], pts[s + 1]);
        if (hit) {
          fixIdx = s;
          hitObs = hit;
          break;
        }
      }
      if (!hitObs) return pts.slice(1, -1);

      const a = pts[fixIdx];
      const b = pts[fixIdx + 1];
      const lane = hitObs.stateRole === 'composite' ? 20 : 14;
      const cands: Point2D[][] = [];
      if (Math.abs(b.y - a.y) < 4) {
        // Horizontal leg blocked head-on: detour above or below the box
        cands.push([
          { x: a.x, y: hitObs.y - lane },
          { x: b.x, y: hitObs.y - lane },
        ]);
        cands.push([
          { x: a.x, y: hitObs.y + hitObs.height + lane },
          { x: b.x, y: hitObs.y + hitObs.height + lane },
        ]);
      }
      if (Math.abs(b.x - a.x) < 4) {
        // Vertical leg blocked head-on: detour left or right of the box
        cands.push([
          { x: hitObs.x - lane, y: a.y },
          { x: hitObs.x - lane, y: b.y },
        ]);
        cands.push([
          { x: hitObs.x + hitObs.width + lane, y: a.y },
          { x: hitObs.x + hitObs.width + lane, y: b.y },
        ]);
      }
      if (cands.length === 0) return pts.slice(1, -1);

      let best: Point2D[] | null = null;
      let bestScore = pathScore(pts);
      for (const cand of cands) {
        const nextPts = [...pts.slice(0, fixIdx + 1), ...cand, ...pts.slice(fixIdx + 1)];
        const score = pathScore(nextPts);
        if (score < bestScore) {
          bestScore = score;
          best = nextPts;
        }
      }
      if (!best) return pts.slice(1, -1);
      inner = best.slice(1, -1);
    }
    return inner;
  };

  // Expand a polyline into axis-aligned segments (the orthogonal routing
  // skeleton). The first leg follows `firstAxis` and the last leg `lastAxis`
  // ('v' = vertical-first, 'h' = horizontal-first) so an edge leaves the
  // source and enters the target on the flow side (downwards in TB); inner
  // legs use the dominant axis.
  const orthogonalizePts = (
    pts: Point2D[],
    firstAxis?: 'h' | 'v',
    lastAxis?: 'h' | 'v',
    firstStubDir = 1,
    lastStubDir = 1,
    obstacles?: LaidOutFlowNode[]
  ): Point2D[] => {
    if (pts.length < 2) return [...pts];
    // Snap/drop the first/last inner waypoint relative to the ports: a waypoint
    // right at a port column joins the straight approach into the port, and one
    // sitting exactly at port level is dropped (the previous waypoint then
    // approaches the port directly) — saves stub doglegs and bends
    const snapped: Point2D[] = [];
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      if (i > 0 && i < pts.length - 1) {
        if (i === 1 && Math.abs(p.x - pts[0].x) <= 30 && Math.abs(p.y - pts[0].y) > 1) {
          snapped.push({ x: pts[0].x, y: p.y });
          continue;
        }
        const port = pts[pts.length - 1];
        if (Math.abs(p.x - port.x) <= 30) {
          if (Math.abs(p.y - port.y) <= 1) continue;
          if (Math.abs(p.y - port.y) >= 26) {
            snapped.push({ x: port.x, y: p.y });
            continue;
          }
        }
      }
      snapped.push(p);
    }
    const out: Point2D[] = [snapped[0]];
    for (let k = 1; k < snapped.length; k++) {
      const a = out[out.length - 1];
      const b = snapped[k];
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const isLastLeg = k === pts.length - 1;
      // Horizontal approach to a top/bottom port: finish with a vertical drop
      // (or rise for back edges) into the port midpoint
      const needStub = isLastLeg && lastAxis === 'v' && Math.abs(dy) < 1 && Math.abs(dx) >= 1;
      const target = needStub ? { x: b.x, y: b.y + (pts[0].y <= b.y ? -26 : 26) } : b;
      if (!needStub && (Math.abs(dx) < 1 || Math.abs(dy) < 1)) {
        // Aligned leg. If the port axis disagrees with the leg direction,
        // insert a stub so the edge still leaves/enters perpendicular to the
        // node border (no sideways jog right out of a bottom port, etc.)
        const alignedH = Math.abs(dy) < 1 && Math.abs(dx) >= 1;
        const alignedV = Math.abs(dx) < 1 && Math.abs(dy) >= 1;
        if (k === 1 && firstAxis === 'v' && alignedH) {
          const sy = a.y + 26 * firstStubDir;
          out.push({ x: a.x, y: sy }, { x: b.x, y: sy }, b);
        } else if (k === 1 && firstAxis === 'h' && alignedV) {
          const sx = a.x + 26 * firstStubDir;
          out.push({ x: sx, y: a.y }, { x: sx, y: b.y }, b);
        } else if (isLastLeg && lastAxis === 'h' && alignedV) {
          const sx = b.x + 26 * lastStubDir;
          out.push({ x: sx, y: a.y }, { x: sx, y: b.y }, b);
        } else {
          out.push(b);
        }
        continue;
      }
      const dyT = target.y - a.y;
      const axis: 'h' | 'v' =
        k === 1 && firstAxis
          ? firstAxis
          : isLastLeg && lastAxis
            ? lastAxis
            : horizontal
              ? Math.abs(dx) >= Math.abs(dy)
                ? 'h'
                : 'v'
              : Math.abs(dy) >= Math.abs(dx)
                ? 'v'
                : 'h';
      if (axis === 'h') {
        const stub = Math.abs(dx) >= 30 ? 20 * Math.sign(dx) : dx / 2;
        const midX = k === 1 ? a.x + stub : isLastLeg ? target.x - stub : (a.x + target.x) / 2;
        out.push({ x: midX, y: a.y }, { x: midX, y: target.y }, target);
      } else {
        let midY: number;
        if (isLastLeg) {
          // Into a vertical-axis port: stub level when the approach is exactly
          // at port level, otherwise run horizontally at the approach level and
          // drop/rise straight into the port midpoint (one bend)
          midY = needStub ? target.y : a.y;
        } else {
          const stub = Math.abs(dyT) >= 30 ? 20 * Math.sign(dyT) : dyT / 2;
          midY = k === 1 ? a.y + stub : (a.y + target.y) / 2;
        }
        out.push({ x: a.x, y: midY }, { x: target.x, y: midY }, target);
      }
      if (needStub) out.push(b);
    }
    // Merge duplicate and collinear points — fewer bends on the final path
    const mergeCollinear = (list: Point2D[]): Point2D[] => {
      const res: Point2D[] = [];
      for (const p of list) {
        const n = res.length;
        if (n >= 2) {
          const a = res[n - 2];
          const b = res[n - 1];
          if (
            (Math.abs(a.x - b.x) < 0.01 && Math.abs(b.x - p.x) < 0.01) ||
            (Math.abs(a.y - b.y) < 0.01 && Math.abs(b.y - p.y) < 0.01)
          ) {
            res[n - 1] = p;
            continue;
          }
        }
        res.push(p);
      }
      return res;
    };
    let merged = mergeCollinear(out);
    // Manhattan-style simplification: collapse short staircase steps (a short
    // stub leg, a perpendicular run, then a parallel leg in the same direction)
    // into one straight run along the corridor, when the substituted segments
    // stay clear of every node box
    if (obstacles && obstacles.length > 0) {
      const padOf = (obs: LaidOutFlowNode): Box2D => {
        const pad = obs.stateRole === 'composite' ? 6 : 3;
        return {
          x: obs.x - pad,
          y: obs.y - pad,
          width: Math.max(4, obs.width + pad * 2),
          height: Math.max(4, obs.height + pad * 2),
        };
      };
      const hit = (a: Point2D, b: Point2D): boolean =>
        obstacles.some((obs) => segmentIntersectsBox(a, b, padOf(obs)));
      let changed = true;
      while (changed) {
        changed = false;
        for (let i = 1; i + 2 < merged.length; i++) {
          const a = merged[i - 1];
          const p = merged[i];
          const q = merged[i + 1];
          const c = merged[i + 2];
          // Never collapse into the final port against its axis: the vertical
          // collapse ends in a horizontal run (bad for top/bottom ports), the
          // horizontal collapse ends in a vertical run (bad for side ports)
          const cIsEnd = i + 2 === merged.length - 1;
          const vertIn = Math.abs(p.x - a.x) < 0.01 && Math.abs(p.y - a.y) >= 0.01;
          const horizMid = Math.abs(q.y - p.y) < 0.01 && Math.abs(q.x - p.x) >= 0.01;
          const vertOut = Math.abs(c.x - q.x) < 0.01 && Math.abs(c.y - q.y) >= 0.01;
          if (
            !(cIsEnd && lastAxis === 'v') &&
            vertIn &&
            horizMid &&
            vertOut &&
            Math.abs(p.y - a.y) <= 34 &&
            Math.sign(c.y - q.y) === Math.sign(p.y - a.y)
          ) {
            const P = { x: a.x, y: c.y };
            if (!hit(a, P) && !hit(P, c)) {
              merged.splice(i, 2, P);
              changed = true;
              break;
            }
          }
          const horizIn = Math.abs(p.y - a.y) < 0.01 && Math.abs(p.x - a.x) >= 0.01;
          const vertMid = Math.abs(q.x - p.x) < 0.01 && Math.abs(q.y - p.y) >= 0.01;
          const horizOut = Math.abs(c.y - q.y) < 0.01 && Math.abs(c.x - q.x) >= 0.01;
          if (
            !(cIsEnd && lastAxis === 'h') &&
            horizIn &&
            vertMid &&
            horizOut &&
            Math.abs(p.x - a.x) <= 34 &&
            Math.sign(c.x - q.x) === Math.sign(p.x - a.x)
          ) {
            const P = { x: c.x, y: a.y };
            if (!hit(a, P) && !hit(P, c)) {
              merged.splice(i, 2, P);
              changed = true;
              break;
            }
          }
        }
        if (changed) merged = mergeCollinear(merged);
      }
    }
    return merged;
  };

  // Orthogonal "broken-line" routing: every segment is axis-aligned and every
  // corner is perpendicular. In the descending (TB) layout edges leave the
  // source downwards and enter the target from above; same-floor edges run
  // horizontally instead. Arrow heads point straight into the node.
  const buildOrthogonalFromPoints = (
    fromNode: LaidOutFlowNode,
    toNode: LaidOutFlowNode,
    pts: Point2D[],
    lateral?: boolean
  ): string => {
    const flowAxis: 'h' | 'v' = horizontal ? 'h' : 'v';
    const axis = lateral ? (horizontal ? 'v' : 'h') : flowAxis;
    // Stub directions: away from the node through the port side the edge
    // leaves/enters, so stubs never land inside a node box
    const firstStubDir =
      axis === 'v'
        ? Math.sign(pts[0].y - (fromNode.y + fromNode.height / 2)) || 1
        : Math.sign(pts[0].x - (fromNode.x + fromNode.width / 2)) || 1;
    const lastStubDir =
      axis === 'h' ? Math.sign(pts[pts.length - 1].x - (toNode.x + toNode.width / 2)) || 1 : 1;
    const obstacles = laidOutNodes.filter((n) => n.id !== fromNode.id && n.id !== toNode.id);
    const op = orthogonalizePts(pts, axis, axis, firstStubDir, lastStubDir, obstacles);
    // De-graze: a segment must meet a node border perpendicularly, so a vertical
    // run may not hug a node's left/right border and a horizontal run may not
    // hug its top/bottom border — shift such runs (and their corner points,
    // which keeps every segment axis-aligned) a few pixels away from the border
    const yOverlap = (a: Point2D, b: Point2D, n: LaidOutFlowNode): number =>
      Math.min(Math.max(a.y, b.y), n.y + n.height) - Math.max(Math.min(a.y, b.y), n.y);
    const xOverlap = (a: Point2D, b: Point2D, n: LaidOutFlowNode): number =>
      Math.min(Math.max(a.x, b.x), n.x + n.width) - Math.max(Math.min(a.x, b.x), n.x);
    for (let pass = 0; pass < 3; pass++) {
      let dirty = false;
      for (let i = 0; i < op.length - 1; i++) {
        if (i === 0 && i + 1 === op.length - 1) continue; // whole path = ports only
        const a = op[i];
        const b = op[i + 1];
        const vert = Math.abs(a.x - b.x) < 0.01 && Math.abs(b.y - a.y) >= 2;
        const horiz = Math.abs(a.y - b.y) < 0.01 && Math.abs(b.x - a.x) >= 2;
        if (!vert && !horiz) continue;
        for (const n of laidOutNodes) {
          if (vert) {
            const nearLeft = Math.abs(a.x - n.x) <= 2;
            const nearRight = Math.abs(a.x - (n.x + n.width)) <= 2;
            if (!nearLeft && !nearRight) continue;
            if (yOverlap(a, b, n) < 2) continue;
            const dx = nearRight ? 5 : -5;
            a.x += dx;
            b.x += dx;
            dirty = true;
            break;
          }
          if (horiz) {
            const nearTop = Math.abs(a.y - n.y) <= 2;
            const nearBottom = Math.abs(a.y - (n.y + n.height)) <= 2;
            if (!nearTop && !nearBottom) continue;
            if (xOverlap(a, b, n) < 2) continue;
            const dy = nearBottom ? 5 : -5;
            a.y += dy;
            b.y += dy;
            dirty = true;
            break;
          }
        }
      }
      if (!dirty) break;
    }
    const parts: string[] = [`M ${r1(op[0].x)} ${r1(op[0].y)}`];
    for (let k = 1; k < op.length; k++) parts.push(`L ${r1(op[k].x)} ${r1(op[k].y)}`);
    return parts.join(' ');
  };

  // Build collision avoidance boxes for edge labels
  const occupiedLabelBoxes: Box2D[] = [];
  for (const n of laidOutNodes) {
    occupiedLabelBoxes.push({ x: n.x - 4, y: n.y - 4, width: n.width + 8, height: n.height + 8 });
    for (const nt of n.notes ?? []) {
      occupiedLabelBoxes.push({ x: nt.x - 3, y: nt.y - 3, width: nt.width + 6, height: nt.height + 6 });
    }
  }
  for (const sg of laidOutSubgraphs) {
    occupiedLabelBoxes.push({ x: sg.x, y: sg.y, width: sg.width, height: 26 });
  }

  const placeEdgeLabel = (
    basePt: Point2D,
    tangent: Point2D,
    normal: Point2D,
    w: number,
    h: number,
    extraPts: Point2D[] = []
  ): { x: number; y: number; width: number; height: number } => {
    const candidates: Point2D[] = [
      basePt,
      ...extraPts,
      { x: basePt.x + normal.x * 20, y: basePt.y + normal.y * 20 },
      { x: basePt.x - normal.x * 20, y: basePt.y - normal.y * 20 },
      { x: basePt.x + tangent.x * 24, y: basePt.y + tangent.y * 24 },
      { x: basePt.x - tangent.x * 24, y: basePt.y - tangent.y * 24 },
      { x: basePt.x + normal.x * 38, y: basePt.y + normal.y * 38 },
      { x: basePt.x - normal.x * 38, y: basePt.y - normal.y * 38 },
      { x: basePt.x + normal.x * 22 + tangent.x * 26, y: basePt.y + normal.y * 22 + tangent.y * 26 },
      { x: basePt.x - normal.x * 22 - tangent.x * 26, y: basePt.y - normal.y * 22 - tangent.y * 26 },
      { x: basePt.x + normal.x * 58, y: basePt.y + normal.y * 58 },
      { x: basePt.x - normal.x * 58, y: basePt.y - normal.y * 58 },
      { x: basePt.x + tangent.x * 48, y: basePt.y + tangent.y * 48 },
      { x: basePt.x - tangent.x * 48, y: basePt.y - tangent.y * 48 },
      { x: basePt.x + normal.x * 42 - tangent.x * 40, y: basePt.y + normal.y * 42 - tangent.y * 40 },
      { x: basePt.x - normal.x * 42 + tangent.x * 40, y: basePt.y - normal.y * 42 + tangent.y * 40 },
      { x: basePt.x + normal.x * 80, y: basePt.y + normal.y * 80 },
      { x: basePt.x - normal.x * 80, y: basePt.y - normal.y * 80 },
    ];

    let bestPt = basePt;
    let bestScore = Infinity;

    for (const cand of candidates) {
      const box: Box2D = { x: cand.x - w / 2, y: cand.y - h / 2, width: w, height: h };
      let overlap = 0;
      for (const occ of occupiedLabelBoxes) {
        if (boxesOverlap(box, occ, 3)) {
          overlap += boxOverlapArea(box, occ) + 1;
        }
      }
      if (overlap === 0) {
        occupiedLabelBoxes.push(box);
        return { x: cand.x, y: cand.y, width: w, height: h };
      }
      if (overlap < bestScore) {
        bestScore = overlap;
        bestPt = cand;
      }
    }

    // Push-out fallback: shift the label clear of every box it overlaps
    // (sum of minimum translation vectors, iterated until clean)
    let pt = bestPt;
    for (let iter = 0; iter < 12; iter++) {
      const box: Box2D = { x: pt.x - w / 2, y: pt.y - h / 2, width: w, height: h };
      let shiftX = 0;
      let shiftY = 0;
      let dirty = false;
      for (const occ of occupiedLabelBoxes) {
        if (!boxesOverlap(box, occ, 3)) continue;
        dirty = true;
        const dx = pt.x - (occ.x + occ.width / 2);
        const dy = pt.y - (occ.y + occ.height / 2);
        if (Math.abs(dx) / (occ.width / 2 + w / 2) >= Math.abs(dy) / (occ.height / 2 + h / 2)) {
          shiftX += dx >= 0 ? occ.width / 2 + w / 2 - Math.abs(dx) + 8 : -(occ.width / 2 + w / 2 - Math.abs(dx) + 8);
        } else {
          shiftY += dy >= 0 ? occ.height / 2 + h / 2 - Math.abs(dy) + 8 : -(occ.height / 2 + h / 2 - Math.abs(dy) + 8);
        }
      }
      if (!dirty) break;
      pt = { x: pt.x + shiftX, y: pt.y + shiftY };
    }

    occupiedLabelBoxes.push({ x: pt.x - w / 2, y: pt.y - h / 2, width: w, height: h });
    return { x: pt.x, y: pt.y, width: w, height: h };
  };

  // Route edges cleanly, using dummy waypoints for long edges and offsetting multi/back edges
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
        ? placeEdgeLabel(
            { x: sx + loopW * 0.8 + lm.width / 2 + 10, y: (sy + ey) / 2 },
            { x: 0, y: 1 },
            { x: 1, y: 0 },
            lm.width + 16,
            lm.height + 8
          )
        : undefined;
      laidOutEdges.push({ ...e, lines, path, labelPos });
      continue;
    }

    const pairKey = e.from <= e.to ? `${e.from}|${e.to}` : `${e.to}|${e.from}`;
    const idxInPair = pairCounter.get(pairKey) ?? 0;
    pairCounter.set(pairKey, idxInPair + 1);
    const totalInPair = pairTotal.get(pairKey) ?? 1;

    const isBackEdge = backEdges.has(`${e.from}->${e.to}`);
    const sameLayer = (layerOf.get(e.from) ?? -1) === (layerOf.get(e.to) ?? -1);
    const fromCenter = { x: fromNode.x + fromNode.width / 2, y: fromNode.y + fromNode.height / 2 };
    const toCenter = { x: toNode.x + toNode.width / 2, y: toNode.y + toNode.height / 2 };

    const vx = toCenter.x - fromCenter.x;
    const vy = toCenter.y - fromCenter.y;
    const len = Math.max(1, Math.hypot(vx, vy));
    const tx = vx / len;
    const ty = vy / len;
    const nx = -ty;
    const ny = tx;

    const dummies = edgeDummies.get(e.id);
    let curveOffset = 0;
    if (totalInPair > 1) {
      curveOffset = (idxInPair - (totalInPair - 1) / 2) * 34;
    }
    if (isBackEdge && (!dummies || dummies.length === 0)) {
      curveOffset += (horizontal ? 42 : 48) * (curveOffset >= 0 ? 1 : -1);
    }

    let path: string;
    let labelPt: Point2D;
    let extraLabelPts: Point2D[] = [];

    if (dummies && dummies.length > 0 && Math.abs(curveOffset) <= 1) {
      const baseWaypoints = dummies.map((did) => dummyCenter.get(did)!).filter(Boolean);
      const routedWaypoints = routeInnerWaypointsAroundObstacles(fromNode, toNode, baseWaypoints);
      if (routedWaypoints.length > 0) {
        const pStart = flowPort(fromNode, routedWaypoints[0], sameLayer);
        const pEnd = flowPort(toNode, routedWaypoints[routedWaypoints.length - 1], sameLayer);
        const pts = [pStart, ...routedWaypoints, pEnd];
        path = buildOrthogonalFromPoints(fromNode, toNode, pts, sameLayer);
        const segMids: Point2D[] = [];
        for (let k = 0; k < pts.length - 1; k++) {
          segMids.push({ x: (pts[k].x + pts[k + 1].x) / 2, y: (pts[k].y + pts[k + 1].y) / 2 });
        }
        const midIdx = Math.floor(segMids.length / 2);
        labelPt = segMids[midIdx] ?? { x: (pStart.x + pEnd.x) / 2, y: (pStart.y + pEnd.y) / 2 };
        extraLabelPts = segMids.filter((_, i) => i !== midIdx);
      } else {
        const pStart = flowPort(fromNode, toCenter, sameLayer);
        const pEnd = flowPort(toNode, fromCenter, sameLayer);
        path = `M ${r1(pStart.x)} ${r1(pStart.y)} L ${r1(pEnd.x)} ${r1(pEnd.y)}`;
        labelPt = { x: (pStart.x + pEnd.x) / 2, y: (pStart.y + pEnd.y) / 2 };
      }
    } else if (Math.abs(curveOffset) > 1) {
      const dummyList = dummies && dummies.length > 0
        ? dummies.map((did) => dummyCenter.get(did)!).filter(Boolean)
        : [];
      if (dummyList.length > 0) {
        const shiftedDummies = dummyList.map((d) => ({ x: d.x + nx * curveOffset, y: d.y + ny * curveOffset }));
        const routed = routeInnerWaypointsAroundObstacles(fromNode, toNode, shiftedDummies);
        const pStart = flowPort(fromNode, routed[0], sameLayer);
        const pEnd = flowPort(toNode, routed[routed.length - 1], sameLayer);
        const pts = [pStart, ...routed, pEnd];
        path = buildOrthogonalFromPoints(fromNode, toNode, pts, sameLayer);
        const segMids: Point2D[] = [];
        for (let k = 0; k < pts.length - 1; k++) {
          segMids.push({ x: (pts[k].x + pts[k + 1].x) / 2, y: (pts[k].y + pts[k + 1].y) / 2 });
        }
        const midIdx = Math.floor(segMids.length / 2);
        labelPt = segMids[midIdx] ?? { x: (pStart.x + pEnd.x) / 2, y: (pStart.y + pEnd.y) / 2 };
        extraLabelPts = segMids.filter((_, i) => i !== midIdx);
      } else {
        // Compute midpoint between node BOUNDARIES (not centers) so tall composite states never trap the curve inside
        const pStart0 = flowPort(fromNode, toCenter, sameLayer);
        const pEnd0 = flowPort(toNode, fromCenter, sameLayer);
        const baseMidX = (pStart0.x + pEnd0.x) / 2;
        const baseMidY = (pStart0.y + pEnd0.y) / 2;
        let midX = baseMidX + nx * curveOffset;
        let midY = baseMidY + ny * curveOffset;

        // If a single back-edge curve control point falls inside either endpoint box, flip or push clear
        if (
          isBackEdge &&
          totalInPair === 1 &&
          (pointInsideBox({ x: midX, y: midY }, fromNode, 6) || pointInsideBox({ x: midX, y: midY }, toNode, 6))
        ) {
          const altX = baseMidX - nx * curveOffset;
          const altY = baseMidY - ny * curveOffset;
          if (!pointInsideBox({ x: altX, y: altY }, fromNode, 6) && !pointInsideBox({ x: altX, y: altY }, toNode, 6)) {
            midX = altX;
            midY = altY;
          }
        }

        const routedObs = routeInnerWaypointsAroundObstacles(fromNode, toNode, [{ x: midX, y: midY }]);
        if (routedObs.length > 1) {
          const pStart = flowPort(fromNode, routedObs[0], sameLayer);
          const pEnd = flowPort(toNode, routedObs[routedObs.length - 1], sameLayer);
          const pts = [pStart, ...routedObs, pEnd];
          path = buildOrthogonalFromPoints(fromNode, toNode, pts, sameLayer);
          const segMids: Point2D[] = [];
          for (let k = 0; k < pts.length - 1; k++) {
            segMids.push({ x: (pts[k].x + pts[k + 1].x) / 2, y: (pts[k].y + pts[k + 1].y) / 2 });
          }
          const midIdx = Math.floor(segMids.length / 2);
          labelPt = segMids[midIdx];
          extraLabelPts = segMids.filter((_, i) => i !== midIdx);
        } else {
          const ctrl = routedObs[0] ?? { x: midX, y: midY };
          const pStart = flowPort(fromNode, ctrl, sameLayer);
          const pEnd = flowPort(toNode, ctrl, sameLayer);
          path = `M ${r1(pStart.x)} ${r1(pStart.y)} Q ${r1(ctrl.x)} ${r1(ctrl.y)} ${r1(pEnd.x)} ${r1(pEnd.y)}`;
          labelPt = {
            x: 0.25 * pStart.x + 0.5 * ctrl.x + 0.25 * pEnd.x,
            y: 0.25 * pStart.y + 0.5 * ctrl.y + 0.25 * pEnd.y,
          };
        }
      }
    } else {
      const routedObs = routeInnerWaypointsAroundObstacles(fromNode, toNode, []);
      if (routedObs.length > 0) {
        const pStart = flowPort(fromNode, routedObs[0], sameLayer);
        const pEnd = flowPort(toNode, routedObs[routedObs.length - 1], sameLayer);
        const pts = [pStart, ...routedObs, pEnd];
        path = buildOrthogonalFromPoints(fromNode, toNode, pts, sameLayer);
        const segMids: Point2D[] = [];
        for (let k = 0; k < pts.length - 1; k++) {
          segMids.push({ x: (pts[k].x + pts[k + 1].x) / 2, y: (pts[k].y + pts[k + 1].y) / 2 });
        }
        const midIdx = Math.floor(segMids.length / 2);
        labelPt = segMids[midIdx];
        extraLabelPts = segMids.filter((_, i) => i !== midIdx);
      } else {
        const pStart = flowPort(fromNode, toCenter, sameLayer);
        const pEnd = flowPort(toNode, fromCenter, sameLayer);
        path = buildOrthogonalFromPoints(fromNode, toNode, [pStart, pEnd], sameLayer);
        labelPt = { x: (pStart.x + pEnd.x) / 2, y: (pStart.y + pEnd.y) / 2 };
      }
    }

    laidOutEdges.push({
      ...e,
      lines,
      path,
      labelPos: lm
        ? placeEdgeLabel(labelPt, { x: tx, y: ty }, { x: nx, y: ny }, lm.width + 16, lm.height + 8, extraLabelPts)
        : undefined,
    });
  }

  // Normalize coordinates so everything fits with clean outer margin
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

  const totalW = Math.max(120, Math.ceil(maxX - minX + PADDING * 2));
  const totalH = Math.max(90, Math.ceil(maxY - minY + PADDING * 2));

  return {
    width: totalW,
    height: totalH,
    nodes: finalNodes,
    edges: finalEdges,
    subgraphs: finalSubgraphs,
  };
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

  const components = splitConnectedComponents(rawNodes, nodeOrder, rawEdges, subgraphs);
  if (components.length === 1) {
    const single = layoutSingleComponent(
      components[0].nodes,
      components[0].nodeOrder,
      components[0].edges,
      components[0].subgraphs,
      direction,
      options
    );
    return {
      ...single,
      width: Math.max(180, single.width),
      height: Math.max(100, single.height),
    };
  }

  const horizontal = direction === 'LR' || direction === 'RL';
  const COMP_GAP = 42;
  const OUTER_PAD = 24;
  const WRAP_LIMIT = horizontal ? 1050 : 1280;

  const allNodes: LaidOutFlowNode[] = [];
  const allEdges: LaidOutFlowEdge[] = [];
  const allSubgraphs: LaidOutSubgraph[] = [];

  let cursorX = OUTER_PAD;
  let cursorY = OUTER_PAD;
  let rowMaxH = 0;
  let colMaxW = 0;
  let maxX = OUTER_PAD;
  let maxY = OUTER_PAD;

  for (const comp of components) {
    const laid = layoutSingleComponent(
      comp.nodes,
      comp.nodeOrder,
      comp.edges,
      comp.subgraphs,
      direction,
      options
    );
    const innerW = laid.width - OUTER_PAD * 2;
    const innerH = laid.height - OUTER_PAD * 2;

    if (!horizontal) {
      if (cursorX > OUTER_PAD && cursorX + innerW > WRAP_LIMIT) {
        cursorX = OUTER_PAD;
        cursorY += rowMaxH + COMP_GAP;
        rowMaxH = 0;
      }
      const dx = cursorX - OUTER_PAD;
      const dy = cursorY - OUTER_PAD;
      allNodes.push(...shiftStateNodes(laid.nodes, dx, dy));
      allEdges.push(...shiftStateEdges(laid.edges, dx, dy));
      allSubgraphs.push(...laid.subgraphs.map((s) => ({ ...s, x: s.x + dx, y: s.y + dy })));

      maxX = Math.max(maxX, cursorX + innerW);
      maxY = Math.max(maxY, cursorY + innerH);
      rowMaxH = Math.max(rowMaxH, innerH);
      cursorX += innerW + COMP_GAP;
    } else {
      if (cursorY > OUTER_PAD && cursorY + innerH > WRAP_LIMIT) {
        cursorY = OUTER_PAD;
        cursorX += colMaxW + COMP_GAP;
        colMaxW = 0;
      }
      const dx = cursorX - OUTER_PAD;
      const dy = cursorY - OUTER_PAD;
      allNodes.push(...shiftStateNodes(laid.nodes, dx, dy));
      allEdges.push(...shiftStateEdges(laid.edges, dx, dy));
      allSubgraphs.push(...laid.subgraphs.map((s) => ({ ...s, x: s.x + dx, y: s.y + dy })));

      maxX = Math.max(maxX, cursorX + innerW);
      maxY = Math.max(maxY, cursorY + innerH);
      colMaxW = Math.max(colMaxW, innerW);
      cursorY += innerH + COMP_GAP;
    }
  }

  return {
    width: Math.max(180, Math.ceil(maxX + OUTER_PAD)),
    height: Math.max(100, Math.ceil(maxY + OUTER_PAD)),
    nodes: allNodes,
    edges: allEdges,
    subgraphs: allSubgraphs,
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

