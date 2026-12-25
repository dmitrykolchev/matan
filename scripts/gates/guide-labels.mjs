// Gate: every UI label quoted with «…» in the English guide must exist in the
// app's English strings (en.ts), so the guide never quotes a string the app
// cannot show. Exit code 0 when nothing is missing.
//
// Quoted labels may be:
//   - exact app strings ('Save', 'Saved');
//   - substrings of app strings;
//   - rendered examples of templated strings — {placeholders} in en.ts match
//     any text ('Completed: {done} of {total}' covers «Completed: N of M»).
// Labels of markup callouts (Definition 8.4, Ex. 1.5, Remark N.M, …), names
// of operating-system dialogs, rendered examples and literal snippet triggers
// are not app UI strings and are excluded below. Hardcoded UI labels in components
// are included alongside the centralized en.ts translations.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const en = fs.readFileSync(path.join(root, 'viewer', 'src', 'i18n', 'en.ts'), 'utf8');
const guideDir = path.join(root, 'examples', 'user-guide-en');

// markup names and OS dialog titles quoted in the guide, not app UI strings
const NON_APP = /^(Определение|Definition \d|Theorem \d|Remark \d|Remark N|Ex\.\s*\d|Example \d|Problem \d|Proof|Solution|read|Solutions|Part |Chapter )/;
const NON_APP_EXACT = new Set([
  'Save as', // the OS file dialog title
  'N / M', // a rendered page counter, not a UI label
  'опр', 'теор', 'разд', 'plot', 'callout', // literal snippet triggers
  'theorem 1.2', // an example cross-reference
]);

// every single-quoted string literal in en.ts and hardcoded UI components,
// whitespace flattened; story files are not UI sources
const sources = [en];
const componentsDir = path.join(root, 'viewer', 'src', 'components');
for (const file of fs.readdirSync(componentsDir, { recursive: true })) {
  if (!file.endsWith('.ts') || file.endsWith('.story.ts')) continue;
  sources.push(fs.readFileSync(path.join(componentsDir, file), 'utf8'));
}
const literals = sources.flatMap((source) =>
  [...source.matchAll(/'((?:[^'\\\r\n]|\\.)*)'/g)].map((m) =>
    m[1].replace(/\s+/g, ' ')
  )
);
const flat = sources.join(' ').replace(/\s+/g, ' ');

// is `label` a substring of `lit`, where {…} in the literal may hold any text?
function labelInLiteral(label, lit) {
  if (lit.includes(label)) return true;
  const parts = lit.split(/(\{[^}]*\})/);
  let pos = 0;
  for (const part of parts) {
    if (/^\{[^}]*\}$/.test(part)) continue; // placeholder: absorbs any label text
    const idx = label.indexOf(part, pos);
    if (idx === -1) return false;
    pos = idx + part.length;
  }
  return true;
}

const labels = new Set();
for (const f of fs.readdirSync(guideDir)) {
  if (!f.endsWith('.md')) continue;
  const text = fs.readFileSync(path.join(guideDir, f), 'utf8');
  for (const m of text.matchAll(/«([^»]+)»/g)) labels.add(m[1]);
}

const missing = [];
for (const raw of labels) {
  const label = raw.replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim(); // quotes may wrap lines
  if (NON_APP.test(label) || NON_APP_EXACT.has(label)) continue;
  const ok = flat.includes("'" + label + "'") || literals.some((lit) => labelInLiteral(label, lit));
  if (!ok) missing.push(label);
}

console.log(`labels checked: ${labels.size}`);
if (missing.length) {
  console.log('missing from en.ts:');
  for (const m of missing) console.log('  ' + m);
  process.exit(1);
}
console.log('guide labels: OK');
