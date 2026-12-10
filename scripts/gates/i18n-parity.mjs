// Gate: ru.ts and en.ts must define the same keys in every namespace, so no UI
// string can exist in one language only. Exit code 0 when the parity holds.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const RU = path.join(root, 'viewer', 'src', 'i18n', 'ru.ts');
const EN = path.join(root, 'viewer', 'src', 'i18n', 'en.ts');

// Extract every `name: {` block at any depth and compare key sets per name.
function blocks(file) {
  const s = fs.readFileSync(file, 'utf8');
  const map = new Map();
  const re = /(?:^|\n)\s*([A-Za-z_][\w]*)\s*:\s*\{/g;
  let m;
  while ((m = re.exec(s))) {
    const name = m[1];
    let depth = 0;
    let k = s.indexOf('{', m.index);
    for (; k < s.length; k++) {
      const c = s[k];
      if (c === '{') depth++;
      else if (c === '}') {
        depth--;
        if (depth === 0) break;
      }
    }
    const block = s.slice(s.indexOf('{', m.index), k + 1);
    const keys = [...block.matchAll(/(?:^|\n)\s+([A-Za-z_][\w]*)\s*:/g)].map((x) => x[1]);
    if (!map.has(name)) map.set(name, []);
    map.get(name).push(...keys);
  }
  return map;
}

const ruMap = blocks(RU);
const enMap = blocks(EN);
const names = new Set([...ruMap.keys(), ...enMap.keys()]);
let bad = 0;
for (const name of [...names].sort()) {
  const a = ruMap.get(name) || [];
  const b = enMap.get(name) || [];
  const d = a.filter((x) => !b.includes(x)).concat(b.filter((x) => !a.includes(x)));
  if (d.length) {
    bad++;
    console.log(`DIFF ${name} ru=${a.length} en=${b.length} :: ${d.join(', ')}`);
  }
}
console.log(
  bad === 0
    ? `i18n parity: OK (${names.size} namespaces checked)`
    : `i18n parity: ${bad} namespace(s) differ`
);
process.exit(bad === 0 ? 0 : 1);
