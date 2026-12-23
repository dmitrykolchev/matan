export type MathFn = (x: number) => number;
export type MathEnv = Record<string, number>;
export type MathEnvFn = (env: MathEnv) => number;

export type CompileResult =
  | { ok: true; fn: MathFn }
  | { ok: false; error: string };

export type CompileEnvResult =
  | { ok: true; fn: MathEnvFn }
  | { ok: false; error: string };

type Token =
  | { type: 'num'; value: number }
  | { type: 'ident'; value: string }
  | { type: 'op'; value: '+' | '-' | '*' | '/' | '^' }
  | { type: 'lparen' }
  | { type: 'rparen' }
  | { type: 'comma' };

type AstNode =
  | { kind: 'num'; value: number }
  | { kind: 'var'; name: string }
  | { kind: 'unary'; op: '+' | '-'; arg: AstNode }
  | { kind: 'binary'; op: '+' | '-' | '*' | '/' | '^'; left: AstNode; right: AstNode }
  | { kind: 'call'; name: string; args: AstNode[] };

const CONSTANTS: Record<string, number> = {
  pi: Math.PI,
  'π': Math.PI,
  e: Math.E,
  tau: Math.PI * 2,
  'τ': Math.PI * 2,
};

const FUNCTIONS: Record<string, { minArgs: number; maxArgs: number; fn: (...args: number[]) => number }> = {
  sin: { minArgs: 1, maxArgs: 1, fn: Math.sin },
  cos: { minArgs: 1, maxArgs: 1, fn: Math.cos },
  tan: { minArgs: 1, maxArgs: 1, fn: Math.tan },
  tg: { minArgs: 1, maxArgs: 1, fn: Math.tan },
  cot: { minArgs: 1, maxArgs: 1, fn: (x) => 1 / Math.tan(x) },
  ctg: { minArgs: 1, maxArgs: 1, fn: (x) => 1 / Math.tan(x) },
  sec: { minArgs: 1, maxArgs: 1, fn: (x) => 1 / Math.cos(x) },
  csc: { minArgs: 1, maxArgs: 1, fn: (x) => 1 / Math.sin(x) },
  asin: { minArgs: 1, maxArgs: 1, fn: Math.asin },
  arcsin: { minArgs: 1, maxArgs: 1, fn: Math.asin },
  acos: { minArgs: 1, maxArgs: 1, fn: Math.acos },
  arccos: { minArgs: 1, maxArgs: 1, fn: Math.acos },
  atan: { minArgs: 1, maxArgs: 1, fn: Math.atan },
  arctan: { minArgs: 1, maxArgs: 1, fn: Math.atan },
  atan2: { minArgs: 2, maxArgs: 2, fn: Math.atan2 },
  sinh: { minArgs: 1, maxArgs: 1, fn: Math.sinh },
  cosh: { minArgs: 1, maxArgs: 1, fn: Math.cosh },
  tanh: { minArgs: 1, maxArgs: 1, fn: Math.tanh },
  ln: { minArgs: 1, maxArgs: 1, fn: Math.log },
  log: {
    minArgs: 1,
    maxArgs: 2,
    fn: (x, base) => (base === undefined ? Math.log(x) : Math.log(x) / Math.log(base)),
  },
  log10: { minArgs: 1, maxArgs: 1, fn: Math.log10 },
  lg: { minArgs: 1, maxArgs: 1, fn: Math.log10 },
  log2: { minArgs: 1, maxArgs: 1, fn: Math.log2 },
  exp: { minArgs: 1, maxArgs: 1, fn: Math.exp },
  sqrt: { minArgs: 1, maxArgs: 1, fn: Math.sqrt },
  cbrt: { minArgs: 1, maxArgs: 1, fn: Math.cbrt },
  abs: { minArgs: 1, maxArgs: 1, fn: Math.abs },
  floor: { minArgs: 1, maxArgs: 1, fn: Math.floor },
  ceil: { minArgs: 1, maxArgs: 1, fn: Math.ceil },
  round: { minArgs: 1, maxArgs: 1, fn: Math.round },
  sign: { minArgs: 1, maxArgs: 1, fn: Math.sign },
  sgn: { minArgs: 1, maxArgs: 1, fn: Math.sign },
  min: { minArgs: 1, maxArgs: 8, fn: (...args) => Math.min(...args) },
  max: { minArgs: 1, maxArgs: 8, fn: (...args) => Math.max(...args) },
  pow: { minArgs: 2, maxArgs: 2, fn: Math.pow },
};

function tokenize(raw: string): Token[] {
  const input = raw
    .replace(/−/g, '-')
    .replace(/·|×/g, '*')
    .replace(/÷/g, '/');
  const tokens: Token[] = [];
  let i = 0;
  while (i < input.length) {
    const ch = input[i];
    if (/\s/.test(ch)) {
      i += 1;
      continue;
    }
    if ((ch >= '0' && ch <= '9') || (ch === '.' && i + 1 < input.length && input[i + 1] >= '0' && input[i + 1] <= '9')) {
      let end = i;
      let sawDot = false;
      while (end < input.length) {
        const c = input[end];
        if (c >= '0' && c <= '9') {
          end += 1;
        } else if (c === '.' && !sawDot) {
          sawDot = true;
          end += 1;
        } else {
          break;
        }
      }
      // Scientific notation e.g. 1e-3 or 2.5E4
      if (end < input.length && (input[end] === 'e' || input[end] === 'E')) {
        let expEnd = end + 1;
        if (expEnd < input.length && (input[expEnd] === '+' || input[expEnd] === '-')) {
          expEnd += 1;
        }
        let hasDigit = false;
        while (expEnd < input.length && input[expEnd] >= '0' && input[expEnd] <= '9') {
          hasDigit = true;
          expEnd += 1;
        }
        if (hasDigit) {
          end = expEnd;
        }
      }
      const num = Number(input.slice(i, end));
      if (!Number.isFinite(num)) {
        throw new Error(`Invalid number "${input.slice(i, end)}"`);
      }
      tokens.push({ type: 'num', value: num });
      i = end;
      continue;
    }
    if (ch === 'π' || ch === 'τ') {
      tokens.push({ type: 'ident', value: ch });
      i += 1;
      continue;
    }
    if (ch === 'θ' || ch === 'ϑ') {
      tokens.push({ type: 'ident', value: 'theta' });
      i += 1;
      continue;
    }
    if ((ch >= 'a' && ch <= 'z') || (ch >= 'A' && ch <= 'Z') || ch === '_') {
      let end = i + 1;
      while (end < input.length) {
        const c = input[end];
        if (
          (c >= 'a' && c <= 'z') ||
          (c >= 'A' && c <= 'Z') ||
          (c >= '0' && c <= '9') ||
          c === '_'
        ) {
          end += 1;
        } else {
          break;
        }
      }
      tokens.push({ type: 'ident', value: input.slice(i, end).toLowerCase() });
      i = end;
      continue;
    }
    if (ch === '+' || ch === '-' || ch === '*' || ch === '/' || ch === '^') {
      tokens.push({ type: 'op', value: ch });
      i += 1;
      continue;
    }
    if (ch === '(') {
      tokens.push({ type: 'lparen' });
      i += 1;
      continue;
    }
    if (ch === ')') {
      tokens.push({ type: 'rparen' });
      i += 1;
      continue;
    }
    if (ch === ',') {
      tokens.push({ type: 'comma' });
      i += 1;
      continue;
    }
    throw new Error(`Unexpected character "${ch}"`);
  }
  return tokens;
}

class ExprParser {
  private pos = 0;

  constructor(
    private readonly tokens: Token[],
    private readonly allowedVars: Set<string> = new Set(['x']),
  ) {}

  parse(): AstNode {
    if (this.tokens.length === 0) {
      throw new Error('Empty expression');
    }
    const node = this.parseAddSub();
    if (this.pos < this.tokens.length) {
      throw new Error('Unexpected trailing tokens');
    }
    return node;
  }

  private peek(): Token | undefined {
    return this.tokens[this.pos];
  }

  private next(): Token | undefined {
    return this.tokens[this.pos++];
  }

  private parseAddSub(): AstNode {
    let left = this.parseMulDiv();
    while (true) {
      const tok = this.peek();
      if (tok?.type === 'op' && (tok.value === '+' || tok.value === '-')) {
        this.next();
        const right = this.parseMulDiv();
        left = { kind: 'binary', op: tok.value, left, right };
      } else {
        break;
      }
    }
    return left;
  }

  private canStartImplicitFactor(tok: Token | undefined): boolean {
    if (!tok) return false;
    return tok.type === 'lparen' || tok.type === 'ident' || tok.type === 'num';
  }

  private parseMulDiv(): AstNode {
    let left = this.parseUnary();
    while (true) {
      const tok = this.peek();
      if (tok?.type === 'op' && (tok.value === '*' || tok.value === '/')) {
        this.next();
        const right = this.parseUnary();
        left = { kind: 'binary', op: tok.value, left, right };
      } else if (this.canStartImplicitFactor(tok)) {
        // Implicit multiplication (e.g. 2x, 3sin(x), (x+1)(x-1))
        const right = this.parsePower();
        left = { kind: 'binary', op: '*', left, right };
      } else {
        break;
      }
    }
    return left;
  }

  private parseUnary(): AstNode {
    const tok = this.peek();
    if (tok?.type === 'op' && (tok.value === '+' || tok.value === '-')) {
      this.next();
      const arg = this.parseUnary();
      return { kind: 'unary', op: tok.value, arg };
    }
    return this.parsePower();
  }

  private parsePower(): AstNode {
    const base = this.parsePrimary();
    const tok = this.peek();
    if (tok?.type === 'op' && tok.value === '^') {
      this.next();
      const exp = this.parseUnary();
      return { kind: 'binary', op: '^', left: base, right: exp };
    }
    return base;
  }

  private parsePrimary(): AstNode {
    const tok = this.next();
    if (!tok) {
      throw new Error('Unexpected end of expression');
    }
    if (tok.type === 'num') {
      return { kind: 'num', value: tok.value };
    }
    if (tok.type === 'lparen') {
      const inner = this.parseAddSub();
      const close = this.next();
      if (!close || close.type !== 'rparen') {
        throw new Error('Missing closing parenthesis ")"');
      }
      return inner;
    }
    if (tok.type === 'ident') {
      const name = tok.value;
      if (this.peek()?.type === 'lparen' && FUNCTIONS[name]) {
        this.next(); // consume '('
        const args: AstNode[] = [];
        if (this.peek()?.type !== 'rparen') {
          args.push(this.parseAddSub());
          while (this.peek()?.type === 'comma') {
            this.next();
            args.push(this.parseAddSub());
          }
        }
        const close = this.next();
        if (!close || close.type !== 'rparen') {
          throw new Error(`Missing closing ")" after ${name}(...)`);
        }
        const meta = FUNCTIONS[name];
        if (args.length < meta.minArgs || args.length > meta.maxArgs) {
          throw new Error(`Function "${name}" expects ${meta.minArgs} argument(s)`);
        }
        return { kind: 'call', name, args };
      }
      if (this.allowedVars.has(name)) {
        return { kind: 'var', name };
      }
      if (name in CONSTANTS) {
        return { kind: 'num', value: CONSTANTS[name] };
      }
      if (FUNCTIONS[name]) {
        throw new Error(`Function "${name}" requires parentheses, e.g. ${name}(x)`);
      }
      throw new Error(`Unknown identifier "${name}"`);
    }
    throw new Error('Unexpected token in expression');
  }
}

function evalAst(node: AstNode, env: MathEnv): number {
  switch (node.kind) {
    case 'num':
      return node.value;
    case 'var': {
      const val = env[node.name];
      return val === undefined ? NaN : val;
    }
    case 'unary': {
      const val = evalAst(node.arg, env);
      return node.op === '-' ? -val : val;
    }
    case 'binary': {
      const l = evalAst(node.left, env);
      const r = evalAst(node.right, env);
      switch (node.op) {
        case '+':
          return l + r;
        case '-':
          return l - r;
        case '*':
          return l * r;
        case '/':
          return r === 0 ? NaN : l / r;
        case '^':
          return Math.pow(l, r);
      }
    }
    case 'call': {
      const fn = FUNCTIONS[node.name].fn;
      if (node.args.length === 1) {
        return fn(evalAst(node.args[0], env));
      }
      if (node.args.length === 2) {
        return fn(evalAst(node.args[0], env), evalAst(node.args[1], env));
      }
      return fn(...node.args.map((a) => evalAst(a, env)));
    }
  }
}

export function compileMathEnvExpression(raw: string, allowedVars: Iterable<string>): CompileEnvResult {
  const cleaned = raw
    .trim()
    .replace(/^(?:y|r|x)\s*=\s*/i, '')
    .replace(/^[a-zA-Z]\w*\([^)]*\)\s*=\s*/i, '');
  if (!cleaned) {
    return { ok: false, error: 'Empty expression' };
  }
  try {
    const varSet = new Set<string>();
    for (const v of allowedVars) varSet.add(v.toLowerCase());
    const tokens = tokenize(cleaned);
    const ast = new ExprParser(tokens, varSet).parse();
    return {
      ok: true,
      fn: (env: MathEnv) => {
        const res = evalAst(ast, env);
        return Number.isFinite(res) ? res : NaN;
      },
    };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Invalid math expression',
    };
  }
}

export function compileMathExpression(raw: string): CompileResult {
  const cleaned = raw.trim().replace(/^y\s*=\s*/i, '').replace(/^[a-zA-Z]\w*\(x\)\s*=\s*/i, '');
  if (!cleaned) {
    return { ok: false, error: 'Empty expression' };
  }
  try {
    const tokens = tokenize(cleaned);
    const ast = new ExprParser(tokens, new Set(['x'])).parse();
    return {
      ok: true,
      fn: (x: number) => {
        const res = evalAst(ast, { x });
        return Number.isFinite(res) ? res : NaN;
      },
    };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Invalid math expression',
    };
  }
}

export function evaluateConstantExpression(raw: string): number | null {
  const compiled = compileMathExpression(raw);
  if (!compiled.ok) return null;
  const val = compiled.fn(0);
  return Number.isFinite(val) ? val : null;
}

export function numericalDerivative(fn: MathFn, x0: number): number {
  const h = Math.max(1e-5, Math.abs(x0) * 1e-5);
  const fPlus = fn(x0 + h);
  const fMinus = fn(x0 - h);
  if (Number.isFinite(fPlus) && Number.isFinite(fMinus)) {
    return (fPlus - fMinus) / (2 * h);
  }
  const f0 = fn(x0);
  if (Number.isFinite(f0) && Number.isFinite(fPlus)) {
    return (fPlus - f0) / h;
  }
  if (Number.isFinite(f0) && Number.isFinite(fMinus)) {
    return (f0 - fMinus) / h;
  }
  return NaN;
}

export function numericalIntegral(fn: MathFn, a: number, b: number, steps = 240): number {
  if (!Number.isFinite(a) || !Number.isFinite(b)) return NaN;
  if (a === b) return 0;
  const sign = a > b ? -1 : 1;
  const lo = Math.min(a, b);
  const hi = Math.max(a, b);
  const n = Math.max(20, steps % 2 === 0 ? steps : steps + 1);
  const h = (hi - lo) / n;

  let sum = 0;
  for (let i = 0; i <= n; i++) {
    const x = lo + i * h;
    const y = fn(x);
    if (!Number.isFinite(y)) {
      // Fallback midpoint sampling if endpoint hits removable singularity
      const eps = h * 0.01;
      const fallback = Number.isFinite(fn(x + eps))
        ? fn(x + eps)
        : Number.isFinite(fn(x - eps))
          ? fn(x - eps)
          : 0;
      const weight = i === 0 || i === n ? 1 : i % 2 === 1 ? 4 : 2;
      sum += weight * fallback;
    } else {
      const weight = i === 0 || i === n ? 1 : i % 2 === 1 ? 4 : 2;
      sum += weight * y;
    }
  }
  return sign * (h / 3) * sum;
}

export interface PlotParamDef {
  name: string;
  min: number;
  max: number;
  step: number;
  value: number;
}

export interface PlotSeries {
  id: string;
  expr: string;
  label: string;
  color?: string;
  style: 'solid' | 'dashed' | 'dotted';
  fn: MathFn;
  evalFn?: (x: number, params: MathEnv) => number;
}

export interface PlotParametric {
  id: string;
  xExpr: string;
  yExpr: string;
  tMin: number;
  tMax: number;
  label: string;
  color?: string;
  style: 'solid' | 'dashed' | 'dotted';
  evalX: (t: number, params: MathEnv) => number;
  evalY: (t: number, params: MathEnv) => number;
}

export interface PlotPolar {
  id: string;
  rExpr: string;
  tMin: number;
  tMax: number;
  label: string;
  color?: string;
  style: 'solid' | 'dashed' | 'dotted';
  evalR: (theta: number, params: MathEnv) => number;
}

export interface PlotImplicit {
  id: string;
  expr: string;
  label: string;
  color?: string;
  evalF: (x: number, y: number, params: MathEnv) => number;
}

export interface PlotVectorField {
  id: string;
  pExpr: string;
  qExpr: string;
  density: number;
  normalize: boolean;
  label: string;
  color?: string;
  evalP: (x: number, y: number, params: MathEnv) => number;
  evalQ: (x: number, y: number, params: MathEnv) => number;
}

export interface PlotTangent {
  id: string;
  expr: string;
  at: number;
  y0: number;
  slope: number;
  label: string;
  color?: string;
  fn: MathFn;
}

export interface PlotArea {
  id: string;
  expr: string;
  lowerExpr?: string;
  from: number;
  to: number;
  integralValue: number;
  label: string;
  color?: string;
  fnTop: MathFn;
  fnBottom: MathFn;
}

export interface PlotPoint {
  id: string;
  x: number;
  y: number;
  label: string;
  color?: string;
}

export interface ParsedPlotSpec {
  title: string;
  domain: [number, number];
  range: [number, number] | null;
  xlabel: string;
  ylabel: string;
  grid: boolean;
  equal: boolean;
  height: number;
  params: PlotParamDef[];
  series: PlotSeries[];
  parametric: PlotParametric[];
  polar: PlotPolar[];
  implicit: PlotImplicit[];
  vectorFields: PlotVectorField[];
  tangents: PlotTangent[];
  areas: PlotArea[];
  points: PlotPoint[];
  errors: string[];
}

function parseTuple2(raw: string): [number, number] | null {
  const cleaned = raw.trim().replace(/^\[/, '').replace(/\]$/, '').trim();
  const sep = cleaned.includes('..') ? '..' : ',';
  const parts = cleaned.split(sep).map((p) => p.trim()).filter(Boolean);
  if (parts.length !== 2) return null;
  const a = evaluateConstantExpression(parts[0]);
  const b = evaluateConstantExpression(parts[1]);
  if (a === null || b === null || a >= b) return null;
  return [a, b];
}

function parsePipeAttrs(raw: string): { main: string; attrs: Record<string, string> } {
  const parts = raw.split('|').map((p) => p.trim());
  const main = parts[0] ?? '';
  const attrs: Record<string, string> = {};
  for (let i = 1; i < parts.length; i++) {
    const part = parts[i];
    if (!part) continue;
    const eq = part.indexOf('=');
    const colon = part.indexOf(':');
    const idx = eq >= 0 && (colon < 0 || eq < colon) ? eq : colon;
    if (idx > 0) {
      const k = part.slice(0, idx).trim().toLowerCase();
      const v = part.slice(idx + 1).trim().replace(/^["']|["']$/g, '');
      attrs[k] = v;
    }
  }
  return { main, attrs };
}

function parseInlineKeyVals(raw: string): { positional: string[]; attrs: Record<string, string> } {
  const attrs: Record<string, string> = {};
  const positional: string[] = [];
  // Split by whitespace outside quotes and brackets
  const tokens: string[] = [];
  let cur = '';
  let quote: string | null = null;
  let depth = 0;
  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    if (quote) {
      cur += ch;
      if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      cur += ch;
      continue;
    }
    if (ch === '(' || ch === '[') depth += 1;
    else if ((ch === ')' || ch === ']') && depth > 0) depth -= 1;

    if (depth === 0 && (ch === ' ' || ch === '\t' || ch === ',')) {
      if (cur.trim()) tokens.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  if (cur.trim()) tokens.push(cur.trim());

  for (const tok of tokens) {
    const eq = tok.indexOf('=');
    if (eq > 0) {
      const k = tok.slice(0, eq).trim().toLowerCase();
      const v = tok.slice(eq + 1).trim().replace(/^["']|["']$/g, '');
      attrs[k] = v;
    } else {
      positional.push(tok.replace(/^["']|["']$/g, ''));
    }
  }
  return { positional, attrs };
}

function normalizeStyle(v: string | undefined): 'solid' | 'dashed' | 'dotted' {
  if (v === 'dashed' || v === 'dash') return 'dashed';
  if (v === 'dotted' || v === 'dot') return 'dotted';
  return 'solid';
}

function parseBooleanValue(v: string | undefined, fallback: boolean): boolean {
  if (!v) return fallback;
  const low = v.trim().toLowerCase();
  if (low === 'false' || low === '0' || low === 'no' || low === 'off') return false;
  if (low === 'true' || low === '1' || low === 'yes' || low === 'on') return true;
  return fallback;
}

function tryParseJsonPlot(raw: string): ParsedPlotSpec | null {
  const trimmed = raw.trim();
  if (!trimmed.startsWith('{')) return null;
  let obj: Record<string, unknown>;
  try {
    const parsed = JSON.parse(trimmed) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return null;
    obj = parsed as Record<string, unknown>;
  } catch {
    return null;
  }

  const lines: string[] = [];
  if (typeof obj.title === 'string') lines.push(`title: ${obj.title}`);
  if (Array.isArray(obj.domain) && obj.domain.length === 2) {
    lines.push(`domain: [${obj.domain[0]}, ${obj.domain[1]}]`);
  } else if (Array.isArray(obj.x) && obj.x.length === 2) {
    lines.push(`domain: [${obj.x[0]}, ${obj.x[1]}]`);
  }
  if (Array.isArray(obj.range) && obj.range.length === 2) {
    lines.push(`range: [${obj.range[0]}, ${obj.range[1]}]`);
  } else if (Array.isArray(obj.y) && obj.y.length === 2) {
    lines.push(`range: [${obj.y[0]}, ${obj.y[1]}]`);
  }
  if (typeof obj.xlabel === 'string') lines.push(`xlabel: ${obj.xlabel}`);
  if (typeof obj.ylabel === 'string') lines.push(`ylabel: ${obj.ylabel}`);
  if (typeof obj.grid === 'boolean') lines.push(`grid: ${obj.grid}`);
  if (typeof obj.equal === 'boolean') lines.push(`equal: ${obj.equal}`);
  if (typeof obj.height === 'number') lines.push(`height: ${obj.height}`);

  const pushFn = (item: unknown) => {
    if (typeof item === 'string') {
      lines.push(`f: ${item}`);
    } else if (item && typeof item === 'object') {
      const rec = item as Record<string, unknown>;
      const expr = String(rec.fn ?? rec.f ?? rec.expr ?? '').trim();
      if (!expr) return;
      const extra: string[] = [];
      if (typeof rec.label === 'string') extra.push(`label=${rec.label}`);
      if (typeof rec.color === 'string') extra.push(`color=${rec.color}`);
      if (typeof rec.style === 'string') extra.push(`style=${rec.style}`);
      lines.push(`f: ${expr}${extra.length ? ` | ${extra.join(' | ')}` : ''}`);
    }
  };

  if (typeof obj.fn === 'string' || typeof obj.f === 'string') {
    pushFn(obj.fn ?? obj.f);
  }
  if (Array.isArray(obj.functions)) obj.functions.forEach(pushFn);
  if (Array.isArray(obj.series)) obj.series.forEach(pushFn);

  if (Array.isArray(obj.tangents)) {
    for (const item of obj.tangents) {
      if (item && typeof item === 'object') {
        const rec = item as Record<string, unknown>;
        const parts = [`at=${rec.at ?? rec.x ?? 0}`];
        if (typeof rec.fn === 'string' || typeof rec.f === 'string') parts.push(`f=${rec.fn ?? rec.f}`);
        if (typeof rec.label === 'string') parts.push(`label="${rec.label}"`);
        if (typeof rec.color === 'string') parts.push(`color=${rec.color}`);
        lines.push(`tangent: ${parts.join(' ')}`);
      }
    }
  }
  if (Array.isArray(obj.areas)) {
    for (const item of obj.areas) {
      if (item && typeof item === 'object') {
        const rec = item as Record<string, unknown>;
        const parts = [`from=${rec.from ?? rec.a ?? 0}`, `to=${rec.to ?? rec.b ?? 1}`];
        if (typeof rec.fn === 'string' || typeof rec.f === 'string') parts.push(`f=${rec.fn ?? rec.f}`);
        if (typeof rec.between === 'string') parts.push(`between=${rec.between}`);
        if (typeof rec.label === 'string') parts.push(`label="${rec.label}"`);
        if (typeof rec.color === 'string') parts.push(`color=${rec.color}`);
        lines.push(`area: ${parts.join(' ')}`);
      }
    }
  }
  if (Array.isArray(obj.points)) {
    for (const item of obj.points) {
      if (item && typeof item === 'object') {
        const rec = item as Record<string, unknown>;
        const parts = [`x=${rec.x ?? 0}`];
        if (rec.y !== undefined) parts.push(`y=${rec.y}`);
        if (typeof rec.label === 'string') parts.push(`label="${rec.label}"`);
        if (typeof rec.color === 'string') parts.push(`color=${rec.color}`);
        lines.push(`point: ${parts.join(' ')}`);
      }
    }
  }
  return parsePlotSpec(lines.join('\n'));
}

export function parsePlotSpec(raw: string): ParsedPlotSpec {
  const fromJson = tryParseJsonPlot(raw);
  if (fromJson) return fromJson;

  const spec: ParsedPlotSpec = {
    title: '',
    domain: [-5, 5],
    range: null,
    xlabel: 'x',
    ylabel: 'y',
    grid: true,
    equal: false,
    height: 320,
    params: [],
    series: [],
    parametric: [],
    polar: [],
    implicit: [],
    vectorFields: [],
    tangents: [],
    areas: [],
    points: [],
    errors: [],
  };

  const pendingSeries: { raw: string; lineNo: number }[] = [];
  const pendingParametric: { raw: string; lineNo: number }[] = [];
  const pendingPolar: { raw: string; lineNo: number }[] = [];
  const pendingImplicit: { raw: string; lineNo: number }[] = [];
  const pendingVector: { raw: string; lineNo: number }[] = [];
  const pendingTangents: { raw: string; lineNo: number }[] = [];
  const pendingAreas: { raw: string; lineNo: number }[] = [];
  const pendingPoints: { raw: string; lineNo: number }[] = [];

  const splitTopComma = (src: string): string[] => {
    const out: string[] = [];
    let cur = '';
    let depth = 0;
    for (let i = 0; i < src.length; i++) {
      const ch = src[i];
      if (ch === '(' || ch === '[') depth++;
      else if ((ch === ')' || ch === ']') && depth > 0) depth--;
      if (ch === ',' && depth === 0) {
        if (cur.trim()) out.push(cur.trim());
        cur = '';
      } else {
        cur += ch;
      }
    }
    if (cur.trim()) out.push(cur.trim());
    return out;
  };

  const parseParamLine = (lineRaw: string, lineNo: number) => {
    const { main, attrs } = parsePipeAttrs(lineRaw);
    const m = main.match(/^([a-zA-Z]\w*)\s*=\s*\[([^\]]+)\](.*)$/);
    if (!m) {
      spec.errors.push(`Line ${lineNo}: invalid param "${lineRaw}" (expected a = [min, max])`);
      return;
    }
    const tail = (m[3] ?? '').trim();
    if (tail) {
      const inline = parseInlineKeyVals(tail);
      for (const [k, v] of Object.entries(inline.attrs)) {
        if (attrs[k] === undefined) attrs[k] = v;
      }
    }
    const name = m[1].toLowerCase();
    const tuple = parseTuple2(m[2]);
    if (!tuple) {
      spec.errors.push(`Line ${lineNo}: invalid param range "${m[2]}"`);
      return;
    }
    const [min, max] = tuple;
    const stepRaw = attrs.step ? evaluateConstantExpression(attrs.step) : null;
    const step = stepRaw && stepRaw > 0 ? stepRaw : Number(((max - min) / 100).toPrecision(2)) || 0.1;
    const valRaw = attrs.value ?? attrs.val ?? attrs.default;
    const parsedVal = valRaw !== undefined ? evaluateConstantExpression(valRaw) : null;
    const value =
      parsedVal !== null
        ? Math.min(max, Math.max(min, parsedVal))
        : Number(((min + max) / 2).toPrecision(4));
    const existing = spec.params.findIndex((p) => p.name === name);
    const def: PlotParamDef = { name, min, max, step, value };
    if (existing >= 0) spec.params[existing] = def;
    else spec.params.push(def);
  };

  const lines = raw.split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const trimmed = lines[i].trim();
    if (!trimmed || trimmed.startsWith('#') || trimmed.startsWith('//')) continue;

    // Support YAML bullet prefix "- f: sin(x)"
    const clean = trimmed.replace(/^-\s+/, '');
    const colonIdx = clean.indexOf(':');
    const key = colonIdx > 0 ? clean.slice(0, colonIdx).trim().toLowerCase() : '';
    const isKnownKey =
      colonIdx > 0 &&
      /^[a-z0-9_.-]+$/.test(key) &&
      [
        'title',
        'domain',
        'x',
        'range',
        'y',
        'xlabel',
        'ylabel',
        'grid',
        'equal',
        'aspect',
        'height',
        'param',
        'params',
        'slider',
        'f',
        'fn',
        'func',
        'function',
        'parametric',
        'curve',
        'polar',
        'implicit',
        'vector',
        'vectorfield',
        'field',
        'tangent',
        'tangents',
        'area',
        'integral',
        'shade',
        'point',
        'points',
      ].includes(key);

    if (!isKnownKey) {
      // Shorthand parameter slider line like "a = [0, 5]"
      if (/^[a-zA-Z]\w*\s*=\s*\[[^\]]+\]/.test(clean) && !/^[xy]\s*=/i.test(clean)) {
        parseParamLine(clean, i + 1);
        continue;
      }
      pendingSeries.push({ raw: clean, lineNo: i + 1 });
      continue;
    }

    const val = clean.slice(colonIdx + 1).trim();
    switch (key) {
      case 'title':
        spec.title = val.replace(/^["']|["']$/g, '');
        break;
      case 'domain':
      case 'x': {
        const tuple = parseTuple2(val);
        if (tuple) spec.domain = tuple;
        else spec.errors.push(`Line ${i + 1}: invalid domain "${val}"`);
        break;
      }
      case 'range':
      case 'y': {
        if (val.toLowerCase() === 'auto') {
          spec.range = null;
        } else {
          const tuple = parseTuple2(val);
          if (tuple) spec.range = tuple;
          else spec.errors.push(`Line ${i + 1}: invalid range "${val}"`);
        }
        break;
      }
      case 'xlabel':
        spec.xlabel = val.replace(/^["']|["']$/g, '');
        break;
      case 'ylabel':
        spec.ylabel = val.replace(/^["']|["']$/g, '');
        break;
      case 'grid':
        spec.grid = parseBooleanValue(val, true);
        break;
      case 'equal':
      case 'aspect':
        spec.equal = val.toLowerCase() === 'equal' || val === '1:1' || parseBooleanValue(val, false);
        break;
      case 'height': {
        const h = Number(val);
        if (Number.isFinite(h)) {
          spec.height = Math.min(620, Math.max(200, Math.round(h)));
        }
        break;
      }
      case 'param':
      case 'params':
      case 'slider':
        parseParamLine(val, i + 1);
        break;
      case 'f':
      case 'fn':
      case 'func':
      case 'function':
        pendingSeries.push({ raw: val, lineNo: i + 1 });
        break;
      case 'parametric':
      case 'curve':
        pendingParametric.push({ raw: val, lineNo: i + 1 });
        break;
      case 'polar':
        pendingPolar.push({ raw: val, lineNo: i + 1 });
        break;
      case 'implicit':
        pendingImplicit.push({ raw: val, lineNo: i + 1 });
        break;
      case 'vector':
      case 'vectorfield':
      case 'field':
        pendingVector.push({ raw: val, lineNo: i + 1 });
        break;
      case 'tangent':
      case 'tangents':
        pendingTangents.push({ raw: val, lineNo: i + 1 });
        break;
      case 'area':
      case 'integral':
      case 'shade':
        pendingAreas.push({ raw: val, lineNo: i + 1 });
        break;
      case 'point':
      case 'points':
        pendingPoints.push({ raw: val, lineNo: i + 1 });
        break;
    }
  }

  // Build parameter defaults map so all curves can reference declared sliders
  const paramNames = spec.params.map((p) => p.name);
  const defaultParams: MathEnv = {};
  for (const p of spec.params) defaultParams[p.name] = p.value;

  // Compile standard cartesian series y = f(x, params...)
  for (const { raw: itemRaw, lineNo } of pendingSeries) {
    const { main, attrs } = parsePipeAttrs(itemRaw);
    const compiled = compileMathEnvExpression(main, ['x', ...paramNames]);
    if (compiled.ok) {
      const evalFn = (x: number, params: MathEnv) => compiled.fn({ ...params, x });
      spec.series.push({
        id: `s-${spec.series.length}`,
        expr: main,
        label: attrs.label || main,
        color: attrs.color,
        style: normalizeStyle(attrs.style),
        fn: (x: number) => evalFn(x, defaultParams),
        evalFn,
      });
    } else {
      spec.errors.push(`Line ${lineNo}: ${compiled.error}`);
    }
  }

  // Compile parametric curves: x(t), y(t) | t=[0, 2*pi]
  for (const { raw: itemRaw, lineNo } of pendingParametric) {
    const { main, attrs } = parsePipeAttrs(itemRaw);
    const parts = splitTopComma(main.replace(/^\(/, '').replace(/\)$/, ''));
    if (parts.length !== 2) {
      spec.errors.push(`Line ${lineNo}: parametric expects "x(t), y(t)"`);
      continue;
    }
    const xExpr = parts[0].replace(/^x(?:\(t\))?\s*=\s*/i, '').trim();
    const yExpr = parts[1].replace(/^y(?:\(t\))?\s*=\s*/i, '').trim();
    const cx = compileMathEnvExpression(xExpr, ['t', ...paramNames]);
    const cy = compileMathEnvExpression(yExpr, ['t', ...paramNames]);
    if (!cx.ok || !cy.ok) {
      spec.errors.push(`Line ${lineNo}: ${!cx.ok ? cx.error : !cy.ok ? cy.error : 'invalid parametric'}`);
      continue;
    }
    const tTuple = attrs.t || attrs.range || attrs.domain ? parseTuple2(attrs.t || attrs.range || attrs.domain) : null;
    const [tMin, tMax] = tTuple ?? [0, Math.PI * 2];
    spec.parametric.push({
      id: `pm-${spec.parametric.length}`,
      xExpr,
      yExpr,
      tMin,
      tMax,
      label: attrs.label || `(${xExpr}, ${yExpr})`,
      color: attrs.color,
      style: normalizeStyle(attrs.style),
      evalX: (t, params) => cx.fn({ ...params, t }),
      evalY: (t, params) => cy.fn({ ...params, t }),
    });
  }

  // Compile polar curves: r(theta) | t=[0, 2*pi]
  for (const { raw: itemRaw, lineNo } of pendingPolar) {
    const { main, attrs } = parsePipeAttrs(itemRaw);
    const rExpr = main.replace(/^r(?:\([^)]*\))?\s*=\s*/i, '').trim();
    const cr = compileMathEnvExpression(rExpr, ['theta', 't', ...paramNames]);
    if (!cr.ok) {
      spec.errors.push(`Line ${lineNo}: ${cr.error}`);
      continue;
    }
    const tTuple = attrs.t || attrs.theta || attrs.range || attrs.domain
      ? parseTuple2(attrs.t || attrs.theta || attrs.range || attrs.domain)
      : null;
    const [tMin, tMax] = tTuple ?? [0, Math.PI * 2];
    spec.polar.push({
      id: `pl-${spec.polar.length}`,
      rExpr,
      tMin,
      tMax,
      label: attrs.label || `r = ${rExpr}`,
      color: attrs.color,
      style: normalizeStyle(attrs.style),
      evalR: (theta, params) => cr.fn({ ...params, theta, t: theta }),
    });
  }

  // Compile implicit curves: F(x, y) = 0 (accepts "LHS = RHS" -> "LHS - (RHS)")
  for (const { raw: itemRaw, lineNo } of pendingImplicit) {
    const { main, attrs } = parsePipeAttrs(itemRaw);
    const eqIdx = main.indexOf('=');
    const normalizedExpr =
      eqIdx > 0
        ? `(${main.slice(0, eqIdx).trim()}) - (${main.slice(eqIdx + 1).trim()})`
        : main.trim();
    const cf = compileMathEnvExpression(normalizedExpr, ['x', 'y', ...paramNames]);
    if (!cf.ok) {
      spec.errors.push(`Line ${lineNo}: ${cf.error}`);
      continue;
    }
    spec.implicit.push({
      id: `im-${spec.implicit.length}`,
      expr: main,
      label: attrs.label || (eqIdx > 0 ? main : `${main} = 0`),
      color: attrs.color,
      evalF: (x, y, params) => cf.fn({ ...params, x, y }),
    });
  }

  // Compile vector fields: (P(x, y), Q(x, y))
  for (const { raw: itemRaw, lineNo } of pendingVector) {
    const { main, attrs } = parsePipeAttrs(itemRaw);
    const parts = splitTopComma(main.replace(/^\(/, '').replace(/\)$/, ''));
    if (parts.length !== 2) {
      spec.errors.push(`Line ${lineNo}: vector field expects "P(x, y), Q(x, y)"`);
      continue;
    }
    const pExpr = parts[0].trim();
    const qExpr = parts[1].trim();
    const cp = compileMathEnvExpression(pExpr, ['x', 'y', ...paramNames]);
    const cq = compileMathEnvExpression(qExpr, ['x', 'y', ...paramNames]);
    if (!cp.ok || !cq.ok) {
      spec.errors.push(`Line ${lineNo}: ${!cp.ok ? cp.error : !cq.ok ? cq.error : 'invalid vector field'}`);
      continue;
    }
    const rawDensity = Number(attrs.density ?? attrs.n ?? 13);
    const density = Number.isFinite(rawDensity) ? Math.min(24, Math.max(5, Math.round(rawDensity))) : 13;
    const normalize = parseBooleanValue(attrs.normalize, true);
    spec.vectorFields.push({
      id: `vf-${spec.vectorFields.length}`,
      pExpr,
      qExpr,
      density,
      normalize,
      label: attrs.label || `(${pExpr}, ${qExpr})`,
      color: attrs.color,
      evalP: (x, y, params) => cp.fn({ ...params, x, y }),
      evalQ: (x, y, params) => cq.fn({ ...params, x, y }),
    });
  }

  const primarySeries = spec.series[0] ?? null;

  // Helper to strip optional "f=" / "fn=" prefix from an expression fragment
  const stripFnPrefix = (s: string) => s.trim().replace(/^(?:f|fn|of)\s*=\s*/i, '').trim();

  for (let idx = 0; idx < pendingTangents.length; idx++) {
    const { raw: itemRaw, lineNo } = pendingTangents[idx];
    const { main, attrs: pipeAttrs } = parsePipeAttrs(itemRaw);
    const normalizedMain = main.replace(/\b(f|fn|of|at|x0|x|label|color)\s*=\s*/gi, '$1=');
    const { positional, attrs: inlineAttrs } = parseInlineKeyVals(normalizedMain);
    const attrs = { ...inlineAttrs, ...pipeAttrs };

    // strip the inline attribute tokens (label/color/style/f/fn/of) so the
    // greedy `at` split below does not swallow them into the point value
    const cleanMain = normalizedMain
      .replace(/\b(?:label|color|style|f|fn|of)\s*=\s*(?:"[^"]*"|'[^']*'|[^\s,]+)/gi, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    let fnExpr = attrs.f ?? attrs.fn ?? attrs.of ?? '';
    let atRaw = '';

    if (cleanMain.includes('@')) {
      const atIdx = cleanMain.lastIndexOf('@');
      const exprPart = stripFnPrefix(cleanMain.slice(0, atIdx));
      const atPart = cleanMain.slice(atIdx + 1).trim().replace(/^(?:x_?0|x)\s*=\s*/i, '');
      if (exprPart && !fnExpr) fnExpr = exprPart;
      if (atPart) atRaw = atPart;
    } else {
      const atMatch = cleanMain.match(/^(.*?)\b(?:at|при)\b(?:\s*=\s*|\s+(?:(?:x_?0|x)\s*=\s*)?)(.+)$/i);
      if (atMatch) {
        const exprPart = stripFnPrefix(atMatch[1]);
        const atPart = atMatch[2].trim();
        if (exprPart && !fnExpr) fnExpr = exprPart;
        if (atPart) atRaw = atPart;
      } else {
        atRaw = attrs.at ?? attrs.x0 ?? attrs.x ?? '';
        if (!atRaw && positional.length === 1) {
          atRaw = positional[0];
        } else if (!atRaw && positional.length >= 2) {
          if (!fnExpr) fnExpr = positional[0];
          atRaw = positional[1];
        } else if (atRaw && !fnExpr) {
          const preMatch = cleanMain.match(/^(.*?)\b(?:x_?0|x)\s*=/i);
          const exprPart = preMatch ? stripFnPrefix(preMatch[1].replace(/\b(?:at|при)\s*$/i, '')) : '';
          if (exprPart) fnExpr = exprPart;
        }
      }
    }

    const atVal = evaluateConstantExpression(atRaw);
    if (atVal === null) {
      spec.errors.push(`Line ${lineNo}: invalid tangent point "${atRaw || cleanMain}"`);
      continue;
    }

    let baseFn: MathFn | null = null;
    let resolvedExpr = fnExpr;
    if (fnExpr) {
      const compiled = compileMathExpression(fnExpr);
      if (!compiled.ok) {
        spec.errors.push(`Line ${lineNo}: ${compiled.error}`);
        continue;
      }
      baseFn = compiled.fn;
    } else if (primarySeries) {
      baseFn = primarySeries.fn;
      resolvedExpr = primarySeries.expr;
    } else {
      spec.errors.push(`Line ${lineNo}: tangent requires a function`);
      continue;
    }

    const y0 = baseFn(atVal);
    const slope = numericalDerivative(baseFn, atVal);
    if (!Number.isFinite(y0) || !Number.isFinite(slope)) {
      spec.errors.push(`Line ${lineNo}: tangent undefined at x = ${atVal}`);
      continue;
    }

    const tangentFn: MathFn = (x) => y0 + slope * (x - atVal);
    const label = attrs.label || `Tangent (${atRaw.trim()})`;
    spec.tangents.push({
      id: `t-${idx}`,
      expr: resolvedExpr,
      at: atVal,
      y0,
      slope,
      label,
      color: attrs.color,
      fn: tangentFn,
    });
  }

  for (let idx = 0; idx < pendingAreas.length; idx++) {
    const { raw: itemRaw, lineNo } = pendingAreas[idx];
    const { main, attrs: pipeAttrs } = parsePipeAttrs(itemRaw);
    const normalizedMain = main.replace(
      /\b(f|fn|of|from|to|a|b|on|between|lower|g|label|color)\s*=\s*/gi,
      '$1='
    );
    const { positional, attrs: inlineAttrs } = parseInlineKeyVals(normalizedMain);
    const attrs = { ...inlineAttrs, ...pipeAttrs };

    let fnExpr = attrs.f ?? attrs.fn ?? attrs.of ?? '';
    let fromRaw = attrs.from ?? attrs.a ?? '';
    let toRaw = attrs.to ?? attrs.b ?? '';
    let inlineBetween = '';

    const ftMatch = main.match(
      /^(.*?)\bfrom\b(?:\s*=\s*|\s+)(.+?)\s+\bto\b(?:\s*=\s*|\s+)(.+?)(?:\s+\bbetween\b(?:\s*=\s*|\s+)(.+))?$/i
    );
    if (ftMatch) {
      const exprPart = stripFnPrefix(ftMatch[1]);
      if (exprPart && !fnExpr) fnExpr = exprPart;
      fromRaw = fromRaw || ftMatch[2].trim();
      toRaw = toRaw || ftMatch[3].trim();
      if (ftMatch[4]) inlineBetween = ftMatch[4].trim();
    }

    if ((!fromRaw || !toRaw) && attrs.on) {
      const tuple = parseTuple2(attrs.on);
      if (tuple) {
        fromRaw = String(tuple[0]);
        toRaw = String(tuple[1]);
      }
    }
    if (!fromRaw || !toRaw) {
      const bracketMatch = main.match(/\[([^\]]+)\]/);
      if (bracketMatch) {
        const tuple = parseTuple2(bracketMatch[1]);
        if (tuple) {
          fromRaw = String(tuple[0]);
          toRaw = String(tuple[1]);
          const beforeBracket = stripFnPrefix(main.slice(0, bracketMatch.index ?? 0).replace(/\bon\s*=?\s*$/i, ''));
          if (beforeBracket && !fnExpr) fnExpr = beforeBracket;
        }
      } else if (positional.length >= 2) {
        fromRaw = fromRaw || positional[0];
        toRaw = toRaw || positional[1];
      }
    }

    const fromVal = evaluateConstantExpression(fromRaw);
    const toVal = evaluateConstantExpression(toRaw);
    if (fromVal === null || toVal === null) {
      spec.errors.push(`Line ${lineNo}: invalid area bounds`);
      continue;
    }

    let topFn: MathFn | null = null;
    let resolvedExpr = fnExpr;
    if (fnExpr) {
      const compiled = compileMathExpression(fnExpr);
      if (!compiled.ok) {
        spec.errors.push(`Line ${lineNo}: ${compiled.error}`);
        continue;
      }
      topFn = compiled.fn;
    } else if (primarySeries) {
      topFn = primarySeries.fn;
      resolvedExpr = primarySeries.expr;
    } else {
      spec.errors.push(`Line ${lineNo}: area requires a function`);
      continue;
    }

    let bottomFn: MathFn = () => 0;
    const lowerExpr = attrs.between ?? attrs.lower ?? attrs.g ?? (inlineBetween || undefined);
    if (lowerExpr && lowerExpr !== '0') {
      const compiledLow = compileMathExpression(lowerExpr);
      if (!compiledLow.ok) {
        spec.errors.push(`Line ${lineNo}: ${compiledLow.error}`);
        continue;
      }
      bottomFn = compiledLow.fn;
    }

    const integralValue = numericalIntegral((x) => topFn!(x) - bottomFn(x), fromVal, toVal);
    spec.areas.push({
      id: `a-${idx}`,
      expr: resolvedExpr,
      lowerExpr: lowerExpr && lowerExpr !== '0' ? lowerExpr : undefined,
      from: fromVal,
      to: toVal,
      integralValue,
      label: attrs.label || `∫[${fromRaw.trim()}, ${toRaw.trim()}]`,
      color: attrs.color,
      fnTop: topFn,
      fnBottom: bottomFn,
    });
  }

  for (let idx = 0; idx < pendingPoints.length; idx++) {
    const { raw: itemRaw, lineNo } = pendingPoints[idx];
    const { main, attrs: pipeAttrs } = parsePipeAttrs(itemRaw);
    const { positional, attrs: inlineAttrs } = parseInlineKeyVals(main);
    const attrs = { ...inlineAttrs, ...pipeAttrs };

    let xRaw = attrs.x ?? attrs.at ?? '';
    let yRaw = attrs.y ?? '';

    const trimmedMain = main.trim();
    if (trimmedMain.startsWith('(') && trimmedMain.endsWith(')')) {
      const inner = trimmedMain.slice(1, -1);
      const tupleArgs: string[] = [];
      let cur = '';
      let depth = 0;
      let quote: string | null = null;
      for (let i = 0; i < inner.length; i++) {
        const ch = inner[i];
        if (quote) {
          cur += ch;
          if (ch === quote) quote = null;
          continue;
        }
        if (ch === '"' || ch === "'") {
          quote = ch;
          cur += ch;
          continue;
        }
        if (ch === '(' || ch === '[') depth += 1;
        else if ((ch === ')' || ch === ']') && depth > 0) depth -= 1;
        if (ch === ',' && depth === 0) {
          tupleArgs.push(cur.trim());
          cur = '';
        } else {
          cur += ch;
        }
      }
      if (cur.trim()) tupleArgs.push(cur.trim());
      if (tupleArgs.length >= 2) {
        xRaw = xRaw || tupleArgs[0];
        yRaw = yRaw || tupleArgs[1];
        if (tupleArgs.length >= 3 && !attrs.label) {
          attrs.label = tupleArgs[2].replace(/^["']|["']$/g, '');
        }
      }
    } else if (!xRaw && positional.length >= 1) {
      xRaw = positional[0];
      if (!yRaw && positional.length >= 2) yRaw = positional[1];
    }

    const xVal = evaluateConstantExpression(xRaw);
    if (xVal === null) {
      spec.errors.push(`Line ${lineNo}: invalid point x="${xRaw}"`);
      continue;
    }

    let yVal: number | null = null;
    if (yRaw) {
      const compiledY = compileMathExpression(yRaw);
      if (compiledY.ok) {
        const res = compiledY.fn(xVal);
        if (Number.isFinite(res)) yVal = res;
      }
    } else if (primarySeries) {
      const res = primarySeries.fn(xVal);
      if (Number.isFinite(res)) yVal = res;
    }

    if (yVal === null) {
      spec.errors.push(`Line ${lineNo}: invalid point y`);
      continue;
    }

    spec.points.push({
      id: `p-${idx}`,
      x: xVal,
      y: yVal,
      label: attrs.label || `(${formatPlotNumber(xVal)}, ${formatPlotNumber(yVal)})`,
      color: attrs.color,
    });
  }

  return spec;
}

export interface Segment2D {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

/**
 * Extracts zero-contour line segments for F(x, y) = 0 using marching squares
 * with linear interpolation on cell edges.
 */
export function marchingSquaresSegments(
  evalF: (x: number, y: number) => number,
  xMin: number,
  xMax: number,
  yMin: number,
  yMax: number,
  resolution = 68,
): Segment2D[] {
  const nx = Math.max(16, Math.min(120, Math.round(resolution)));
  const ny = nx;
  const dx = (xMax - xMin) / nx;
  const dy = (yMax - yMin) / ny;
  if (!(dx > 0) || !(dy > 0)) return [];

  const grid: number[][] = Array.from({ length: ny + 1 }, (_, j) => {
    const y = yMin + j * dy;
    return Array.from({ length: nx + 1 }, (_, i) => {
      const val = evalF(xMin + i * dx, y);
      return Number.isFinite(val) ? val : NaN;
    });
  });

  const interp = (a: number, b: number, va: number, vb: number): number => {
    const denom = vb - va;
    if (!Number.isFinite(denom) || Math.abs(denom) < 1e-12) return (a + b) * 0.5;
    const t = Math.max(0, Math.min(1, -va / denom));
    return a + t * (b - a);
  };

  const segments: Segment2D[] = [];
  for (let j = 0; j < ny; j++) {
    const y0 = yMin + j * dy;
    const y1 = y0 + dy;
    for (let i = 0; i < nx; i++) {
      const x0 = xMin + i * dx;
      const x1 = x0 + dx;
      const v0 = grid[j][i];         // bottom-left
      const v1 = grid[j][i + 1];     // bottom-right
      const v2 = grid[j + 1][i + 1]; // top-right
      const v3 = grid[j + 1][i];     // top-left
      if (!Number.isFinite(v0) || !Number.isFinite(v1) || !Number.isFinite(v2) || !Number.isFinite(v3)) {
        continue;
      }

      const b0 = v0 > 0 ? 1 : 0;
      const b1 = v1 > 0 ? 2 : 0;
      const b2 = v2 > 0 ? 4 : 0;
      const b3 = v3 > 0 ? 8 : 0;
      const mask = b0 | b1 | b2 | b3;
      if (mask === 0 || mask === 15) continue;

      const bottom = (): [number, number] => [interp(x0, x1, v0, v1), y0];
      const right = (): [number, number] => [x1, interp(y0, y1, v1, v2)];
      const top = (): [number, number] => [interp(x0, x1, v3, v2), y1];
      const left = (): [number, number] => [x0, interp(y0, y1, v0, v3)];

      const push = (p: [number, number], q: [number, number]) => {
        segments.push({ x1: p[0], y1: p[1], x2: q[0], y2: q[1] });
      };

      switch (mask) {
        case 1:
        case 14: push(left(), bottom()); break;
        case 2:
        case 13: push(bottom(), right()); break;
        case 3:
        case 12: push(left(), right()); break;
        case 4:
        case 11: push(top(), right()); break;
        case 5: push(left(), top()); push(bottom(), right()); break;
        case 6:
        case 9: push(bottom(), top()); break;
        case 7:
        case 8: push(left(), top()); break;
        case 10: push(left(), bottom()); push(top(), right()); break;
      }
    }
  }
  return segments;
}

export function niceGridStep(span: number, targetTicks = 8): number {
  if (!Number.isFinite(span) || span <= 0) return 1;
  const rough = span / Math.max(2, targetTicks);
  const exp = Math.floor(Math.log10(rough));
  const pow10 = Math.pow(10, exp);
  const frac = rough / pow10;
  let niceFrac = 1;
  if (frac <= 1.2) niceFrac = 1;
  else if (frac <= 2.4) niceFrac = 2;
  else if (frac <= 5.5) niceFrac = 5;
  else niceFrac = 10;
  return niceFrac * pow10;
}

export function formatPlotNumber(val: number): string {
  if (!Number.isFinite(val)) return '—';
  if (Math.abs(val) < 1e-10) return '0';
  const abs = Math.abs(val);
  if (abs >= 1e5 || (abs > 0 && abs < 1e-4)) {
    return val.toExponential(2).replace(/\.00e/, 'e');
  }
  const rounded = Number(val.toPrecision(4));
  return String(rounded);
}
