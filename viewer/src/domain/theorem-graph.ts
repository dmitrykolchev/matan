import {
  buildBookRefIndex,
  findInlineRefs,
  type BookFileContent,
  type BookRefEntry,
} from './book-tools';

export interface TheoremGraphNode {
  key: string;
  id: string;
  title: string;
  file: string;
  line: number;
  inCycle: boolean;
}

export interface TheoremGraphEdge {
  from: string;
  to: string;
}

export interface TheoremDependencyGraph {
  nodes: TheoremGraphNode[];
  edges: TheoremGraphEdge[];
  cycleKeys: string[];
  mermaidSpec: string;
}

function safeNodeId(key: string, idx: number): string {
  const cleaned = key.replace(/[^A-Za-z0-9_]/g, '_');
  return `n_${idx}_${cleaned}`;
}

function escapeMermaidLabel(label: string): string {
  return String(label || '')
    .replace(/"/g, "'")
    .replace(/[\r\n]+/g, ' ')
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, 64);
}

/**
 * Builds a directed dependency graph of mathematical statements across `files`
 * (edge `A -> B` means statement `A` cites statement `B`), detects cycles,
 * and returns a Mermaid flowchart definition ready for `app-mermaid`.
 */
export function buildTheoremDependencyGraph(
  files: BookFileContent[],
  options?: { filterFile?: string; maxNodes?: number },
): TheoremDependencyGraph {
  const maxNodes = options?.maxNodes ?? 60;
  const filterFile = options?.filterFile || '';
  const refIndex = buildBookRefIndex(files);

  const primaryByKey = new Map<string, BookRefEntry>();
  for (const [key, list] of refIndex.entries()) {
    if (!list.length) continue;
    const picked = (filterFile && list.find((e) => e.file === filterFile)) || list[0];
    if (filterFile && picked.file !== filterFile) continue;
    primaryByKey.set(key, picked);
  }

  const allEdges: TheoremGraphEdge[] = [];
  const edgeSeen = new Set<string>();
  const connected = new Set<string>();

  for (const [fromKey, entry] of primaryByKey.entries()) {
    // Strip fenced code blocks and inline code spans before scanning prose refs
    const lines = entry.markdown.replace(/\r\n/g, '\n').split('\n');
    let inFence = false;
    let fenceMarker = '';
    const proseLines: string[] = [];
    for (const raw of lines) {
      const trimmed = raw.trim();
      const fenceMatch = /^(`{3,}|~{3,})/.exec(trimmed);
      if (fenceMatch) {
        if (!inFence) {
          inFence = true;
          fenceMarker = fenceMatch[1];
        } else if (trimmed.startsWith(fenceMarker)) {
          inFence = false;
          fenceMarker = '';
        }
        continue;
      }
      if (!inFence) {
        proseLines.push(raw.replace(/`[^`]*`/g, ' '));
      }
    }
    const prose = proseLines.join('\n');
    const hits = findInlineRefs(prose);
    for (const hit of hits) {
      const toKey = hit.key;
      if (toKey === fromKey) continue;
      if (!primaryByKey.has(toKey)) continue;
      const sig = `${fromKey}->${toKey}`;
      if (edgeSeen.has(sig)) continue;
      edgeSeen.add(sig);
      allEdges.push({ from: fromKey, to: toKey });
      connected.add(fromKey);
      connected.add(toKey);
    }
  }

  // Prefer connected nodes first, capped at maxNodes for readability
  const orderedKeys = Array.from(primaryByKey.keys())
    .sort((a, b) => {
      const ca = connected.has(a) ? 0 : 1;
      const cb = connected.has(b) ? 0 : 1;
      if (ca !== cb) return ca - cb;
      return a.localeCompare(b);
    })
    .slice(0, maxNodes);
  const included = new Set(orderedKeys);

  const edges = allEdges.filter((e) => included.has(e.from) && included.has(e.to));

  // Cycle detection via 3-color DFS
  const adj = new Map<string, string[]>();
  for (const key of orderedKeys) adj.set(key, []);
  for (const edge of edges) {
    adj.get(edge.from)?.push(edge.to);
  }
  const color = new Map<string, 0 | 1 | 2>(); // 0=white, 1=gray, 2=black
  const cycleSet = new Set<string>();
  const stack: string[] = [];

  const dfs = (u: string) => {
    color.set(u, 1);
    stack.push(u);
    for (const v of adj.get(u) ?? []) {
      const c = color.get(v) ?? 0;
      if (c === 1) {
        const startIdx = stack.lastIndexOf(v);
        for (let i = Math.max(0, startIdx); i < stack.length; i++) {
          cycleSet.add(stack[i]);
        }
      } else if (c === 0) {
        dfs(v);
      }
    }
    stack.pop();
    color.set(u, 2);
  };

  for (const key of orderedKeys) {
    if ((color.get(key) ?? 0) === 0) dfs(key);
  }

  const idByKey = new Map<string, string>();
  const nodes: TheoremGraphNode[] = orderedKeys.map((key, idx) => {
    const entry = primaryByKey.get(key)!;
    const id = safeNodeId(key, idx);
    idByKey.set(key, id);
    return {
      key,
      id,
      title: entry.title,
      file: entry.file,
      line: entry.line,
      inCycle: cycleSet.has(key),
    };
  });

  const mermaidLines: string[] = ['flowchart LR'];
  for (const node of nodes) {
    const label = escapeMermaidLabel(node.title);
    mermaidLines.push(`  ${node.id}["${label}"]`);
  }
  for (const edge of edges) {
    const fromId = idByKey.get(edge.from);
    const toId = idByKey.get(edge.to);
    if (fromId && toId) {
      mermaidLines.push(`  ${fromId} --> ${toId}`);
    }
  }
  if (cycleSet.size > 0) {
    mermaidLines.push('  classDef cycle fill:#7f1d1d,stroke:#ef4444,color:#fef2f2;');
    const cycleIds = nodes.filter((n) => n.inCycle).map((n) => n.id);
    if (cycleIds.length > 0) {
      mermaidLines.push(`  class ${cycleIds.join(',')} cycle;`);
    }
  }

  return {
    nodes,
    edges,
    cycleKeys: Array.from(cycleSet),
    mermaidSpec: mermaidLines.join('\n'),
  };
}
