// Converter output accumulator: collects the generated markdown while tracking,
// per output line, the source-file line it was derived from (1-based; 0 = no
// mapping — headings, meta lines, blank lines). The split-mode scroll sync uses
// the map to translate between editor lines (raw source) and preview blocks
// (generated markdown), so scrolling the source lands on the converted block
// that came from it.

export class MdLines {
  private readonly lines: string[] = [];
  private readonly map: number[] = [];

  /** one output line; sourceLine is the 1-based source line it derives from */
  push(text = '', sourceLine = 0): this {
    this.lines.push(text);
    this.map.push(sourceLine);
    return this;
  }

  /** multi-line text; every line maps to the same source line */
  pushBlock(text: string, sourceLine: number): this {
    for (const l of text.split('\n')) {
      this.lines.push(l);
      this.map.push(sourceLine);
    }
    return this;
  }

  /** pre-built lines, optionally with a source line per line */
  pushAll(texts: string[], sourceLines?: number[]): this {
    for (let i = 0; i < texts.length; i++) {
      this.lines.push(texts[i]);
      this.map.push(sourceLines?.[i] ?? 0);
    }
    return this;
  }

  get markdown(): string {
    return this.lines.join('\n');
  }

  get lineMap(): number[] {
    return this.map;
  }

  /** true when no line carries a source mapping (the map would be useless) */
  get unmapped(): boolean {
    return this.map.every((v) => v === 0);
  }
}

/** lines stripped from the front of raw (leading blank lines of raw.trim()) */
export function leadingTrimLines(raw: string): number {
  const lead = raw.slice(0, raw.length - raw.trimStart().length);
  let n = 0;
  for (let i = 0; i < lead.length; i++) if (lead[i] === '\n') n++;
  return n;
}