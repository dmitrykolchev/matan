// Validate every math span in the generated OpenStax markdown books with KaTeX
// (the same renderer Matan Viewer uses). Reports each failing span once.
// Usage: node tools/check-openstax-math.mjs [bookDir ...]
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(path.resolve(process.cwd(), 'viewer/package.json'));
const katex = require('katex');

const dirs = process.argv.slice(2);
if (dirs.length === 0) {
  console.error('usage: node tools/check-openstax-math.mjs <bookDir> [...]');
  process.exit(1);
}

const failures = new Map();
let total = 0;

const strict = process.env.STRICT === '1';

function check(latex, where) {
  total += 1;
  try {
    katex.renderToString(latex, { displayMode: false, throwOnError: true, output: 'html', ...(strict ? { strict: 'error' } : {}) });
  } catch (err) {
    const key = String(err.message).split('\n')[0];
    if (!failures.has(key)) failures.set(key, { where, latex: latex.slice(0, 160) });
  }
}

function scanFile(file) {
  const lines = fs.readFileSync(file, 'utf-8').split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();
    // display fences
    if (trimmed.startsWith('$$') || trimmed.startsWith('\\[') || trimmed.startsWith('\\(')) {
      const open = trimmed.startsWith('$$') ? '$$' : trimmed.slice(0, 2);
      const close = open === '\\[' ? '\\]' : open === '\\(' ? '\\)' : open;
      let text = trimmed.slice(open.length);
      if (text.endsWith(close) && text.length > close.length) {
        text = text.slice(0, -close.length);
      } else {
        const parts = [];
        let j = i + 1;
        while (j < lines.length && !lines[j].trim().endsWith(close)) {
          parts.push(lines[j].trim());
          j += 1;
        }
        if (j < lines.length) {
          const last = lines[j].trim();
          parts.push(last.length > close.length ? last.slice(0, -close.length) : '');
        }
        i = j;
        text = parts.join('\n');
      }
      check(text, `${file}:${i + 1}`);
      continue;
    }
    // inline spans on this line (the backtick-code alternative comes first,
    // mirroring the viewer: a '$' inside `…` never pairs)
    const re = /`[^`]+`|\$\$[^$\n]*\$\$|\$(?!\$)[^$\n]*\$(?!\$)|\\\((?:\\.|[^\n\\])*?\\\)/g;
    let m;
    while ((m = re.exec(line))) {
      let span = m[0];
      if (span.startsWith('`')) continue;
      if (span.startsWith('\\(')) span = span.slice(2, -2);
      else if (span.startsWith('$$')) span = span.slice(2, -2);
      else span = span.slice(1, -1);
      check(span, `${file}:${i + 1}`);
    }
  }
}

for (const dir of dirs) {
  for (const f of fs.readdirSync(dir)) {
    if (f.endsWith('.md')) scanFile(path.join(dir, f));
  }
}

console.log(`checked ${total} math spans, ${failures.size} distinct errors`);
for (const [msg, info] of failures) {
  console.log('---');
  console.log(msg);
  console.log('at', info.where);
  console.log('latex:', info.latex);
}
process.exit(failures.size > 0 ? 1 : 0);
