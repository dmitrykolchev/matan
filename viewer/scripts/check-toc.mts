// one-off check: the toc.yaml hierarchy vs the contents.md parser.
// node strips types natively (node --experimental-strip-types), so the TS
// modules load directly: node --experimental-strip-types scripts/check-toc.mjs

import fs from 'node:fs';
import path from 'node:path';

// the textbook lives in examples/analysis of the repo
const bookRoot = path.resolve(import.meta.dirname, '..', '..', 'examples', 'analysis');
const { tocFromYaml } = await import('../src/domain/toc-yaml.ts');
const { parseContents } = await import('../src/domain/toc.ts');

const yaml = fs.readFileSync(path.join(bookRoot, 'toc.yaml'), 'utf-8');
const md = fs.readFileSync(path.join(bookRoot, 'contents.md'), 'utf-8');
const a = tocFromYaml(yaml);
const b = parseContents(md);

const flat = (t: any) =>
  t.parts.map((p: any) => ({
    label: p.label,
    chapters: p.chapters.map((c: any) => ({
      id: c.id,
      label: c.label,
      file: c.file,
      sections: c.sections.map((s: any) => `${s.number}|${s.label}`),
    })),
  }));

const A = JSON.stringify(flat(a));
const B = JSON.stringify(flat(b));
console.log(
  'parts', a.parts.length,
  'chapters', a.parts.reduce((n: number, p: any) => n + p.chapters.length, 0),
  'sections', a.parts.reduce((n: number, p: any) => n + p.chapters.reduce((m: number, c: any) => m + c.sections.length, 0), 0)
);
console.log('identical hierarchy:', A === B);
if (A !== B) {
  for (let i = 0; i < Math.max(a.parts.length, b.parts.length); i++) {
    const pa = a.parts[i], pb = b.parts[i];
    if (!pa || !pb) { console.log('part count differs at', i); break; }
    if (pa.label !== pb.label) console.log('part label', i, JSON.stringify(pa.label), JSON.stringify(pb.label));
    for (let j = 0; j < Math.max(pa.chapters.length, pb.chapters.length); j++) {
      const ca = pa.chapters[j], cb = pb.chapters[j];
      if (JSON.stringify(ca) !== JSON.stringify(cb)) {
        console.log('chapter', i, j, JSON.stringify(ca?.label), JSON.stringify(cb?.label));
        const sa = (ca?.sections ?? []).map((s: any) => `${s.number}|${s.label}`);
        const sb = (cb?.sections ?? []).map((s: any) => `${s.number}|${s.label}`);
        sa.forEach((x, k) => { if (x !== sb[k]) console.log('  section', k, JSON.stringify(x), JSON.stringify(sb[k])); });
      }
    }
  }
}
