import { renderMermaidSVG, type RenderOptions } from 'beautiful-mermaid';

export type MermaidDiagramKind =
  | 'flowchart'
  | 'sequence'
  | 'state'
  | 'class'
  | 'er'
  | 'xychart';

export interface MermaidThemeColors {
  bg?: string;
  fg?: string;
  line?: string;
  accent?: string;
  muted?: string;
  surface?: string;
  border?: string;
  transparent?: boolean;
  font?: string;
  padding?: number;
  nodeSpacing?: number;
  layerSpacing?: number;
  componentSpacing?: number;
}

export interface MermaidParseResult {
  ok: boolean;
  kind: MermaidDiagramKind | null;
  title?: string;
  svg: string | null;
  width: number;
  height: number;
  errors: string[];
}

function normalizeNewlines(raw: string): string {
  return (raw || '').replace(/\r\n?/g, '\n');
}

function unquoteYamlValue(value: string): string {
  const trimmed = value.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1).trim();
  }
  return trimmed;
}

export function extractMermaidFrontmatter(raw: string): {
  title?: string;
  body: string;
} {
  const normalized = normalizeNewlines(raw);
  const match = normalized.match(/^\s*---\s*\n([\s\S]*?)\n---\s*(?:\n|$)/);
  if (!match) {
    return { body: normalized };
  }

  let title: string | undefined;
  const fmLines = match[1].split('\n');
  for (const line of fmLines) {
    const titleMatch = line.match(/^\s*title\s*:\s*(.+?)\s*$/i);
    if (titleMatch) {
      const parsed = unquoteYamlValue(titleMatch[1]);
      if (parsed) {
        title = parsed;
      }
    }
  }

  return {
    title,
    body: normalized.slice(match[0].length),
  };
}

function stripInitDirectives(body: string): string {
  return body.replace(/%%\{[\s\S]*?\}%%/g, '');
}

function normalizeDiagramHeader(body: string): string {
  const lines = body.split('\n');
  for (let i = 0; i < lines.length; i++) {
    const trimmed = lines[i].trim();
    if (!trimmed || trimmed.startsWith('%%')) continue;

    // Strip optional trailing semicolon on diagram header line (e.g. `flowchart LR;`)
    const cleanHeader = trimmed.replace(/;+\s*$/, '').trim();
    if (/^flowchart$/i.test(cleanHeader)) {
      lines[i] = 'flowchart TD';
    } else if (/^graph$/i.test(cleanHeader)) {
      lines[i] = 'graph TD';
    } else {
      lines[i] = cleanHeader;
    }
    break;
  }
  return lines.join('\n');
}

function firstMeaningfulLine(body: string): string {
  for (const rawLine of body.split('\n')) {
    const line = rawLine.trim();
    if (!line || line.startsWith('%%')) continue;
    return line;
  }
  return '';
}

export function detectMermaidDiagramKind(raw: string): MermaidDiagramKind | null {
  const { body } = extractMermaidFrontmatter(raw);
  const cleaned = normalizeDiagramHeader(stripInitDirectives(body));
  const header = firstMeaningfulLine(cleaned);
  if (!header) return null;

  if (/^(?:graph|flowchart)(?:\s+(?:TD|TB|BT|LR|RL))?\s*$/i.test(header)) {
    return 'flowchart';
  }
  if (/^sequenceDiagram\s*$/i.test(header)) {
    return 'sequence';
  }
  if (/^stateDiagram(?:-v2)?\s*$/i.test(header)) {
    return 'state';
  }
  if (/^classDiagram\s*$/i.test(header)) {
    return 'class';
  }
  if (/^erDiagram\s*$/i.test(header)) {
    return 'er';
  }
  if (/^xychart(?:-beta)?\b/i.test(header)) {
    return 'xychart';
  }
  return null;
}

export function extractSvgDimensions(svgMarkup: string): {
  width: number;
  height: number;
} {
  const viewBoxMatch = svgMarkup.match(
    /viewBox\s*=\s*["']\s*[-+]?\d*\.?\d+\s+[-+]?\d*\.?\d+\s+([-+]?\d*\.?\d+)\s+([-+]?\d*\.?\d+)\s*["']/i
  );
  if (viewBoxMatch) {
    const width = Number.parseFloat(viewBoxMatch[1]);
    const height = Number.parseFloat(viewBoxMatch[2]);
    if (Number.isFinite(width) && width > 0 && Number.isFinite(height) && height > 0) {
      return { width, height };
    }
  }

  const widthMatch = svgMarkup.match(/\bwidth\s*=\s*["']([-+]?\d*\.?\d+)/i);
  const heightMatch = svgMarkup.match(/\bheight\s*=\s*["']([-+]?\d*\.?\d+)/i);
  const width = widthMatch ? Number.parseFloat(widthMatch[1]) : NaN;
  const height = heightMatch ? Number.parseFloat(heightMatch[1]) : NaN;

  return {
    width: Number.isFinite(width) && width > 0 ? width : 640,
    height: Number.isFinite(height) && height > 0 ? height : 360,
  };
}

function buildRenderOptions(theme?: MermaidThemeColors): RenderOptions {
  const opts: RenderOptions = {
    font: theme?.font ?? 'Inter',
    transparent: theme?.transparent ?? true,
  };

  if (theme?.bg) opts.bg = theme.bg;
  if (theme?.fg) opts.fg = theme.fg;
  if (theme?.line) opts.line = theme.line;
  if (theme?.accent) opts.accent = theme.accent;
  if (theme?.muted) opts.muted = theme.muted;
  if (theme?.surface) opts.surface = theme.surface;
  if (theme?.border) opts.border = theme.border;
  if (typeof theme?.padding === 'number') opts.padding = theme.padding;
  if (typeof theme?.nodeSpacing === 'number') opts.nodeSpacing = theme.nodeSpacing;
  if (typeof theme?.layerSpacing === 'number') opts.layerSpacing = theme.layerSpacing;
  if (typeof theme?.componentSpacing === 'number') opts.componentSpacing = theme.componentSpacing;

  return opts;
}

export function parseMermaidDiagram(
  raw: string,
  theme?: MermaidThemeColors
): MermaidParseResult {
  const { title, body } = extractMermaidFrontmatter(raw);
  const prepared = normalizeDiagramHeader(stripInitDirectives(body));
  const header = firstMeaningfulLine(prepared);

  if (!header) {
    return {
      ok: false,
      kind: null,
      title,
      svg: null,
      width: 0,
      height: 0,
      errors: ['Empty mermaid diagram'],
    };
  }

  const kind = detectMermaidDiagramKind(raw);

  try {
    const svg = renderMermaidSVG(prepared, buildRenderOptions(theme));
    const { width, height } = extractSvgDimensions(svg);
    return {
      ok: true,
      kind,
      title,
      svg,
      width,
      height,
      errors: [],
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return {
      ok: false,
      kind,
      title,
      svg: null,
      width: 0,
      height: 0,
      errors: [message || 'Failed to render Mermaid diagram'],
    };
  }
}
