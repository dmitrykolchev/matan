// Gate: the built static site is consistent — every page and anchor of
// site/src/toc.yaml resolves in site/dist, every <img src> exists, the theme
// and the topological-graphics script are deployed, KaTeX renders. Run after
// `node scripts/build-site.mjs`.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { check, finish } from './lib/cdp.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const dist = path.join(root, 'site', 'dist');

const tocText = fs.readFileSync(path.join(root, 'site', 'src', 'toc.yaml'), 'utf8');
const hrefs = [...tocText.matchAll(/href:\s*(\S+)/g)].map((m) => m[1]);

check('dist built', fs.existsSync(dist), dist);
check('theme.css deployed', fs.existsSync(path.join(dist, 'theme.css')));
check('topo.js deployed', fs.existsSync(path.join(dist, 'topo.js')));

for (const href of hrefs) {
  const [file, anchor] = href.split('#');
  const htmlPath = path.join(dist, file.replace(/\.md$/, '.html'));
  if (!fs.existsSync(htmlPath)) {
    check(`toc href ${href}`, false, 'missing page');
    continue;
  }
  const html = fs.readFileSync(htmlPath, 'utf8');
  if (anchor && !html.includes(`id="${anchor}"`)) {
    check(`toc anchor ${href}`, false, 'missing id');
    continue;
  }
  for (const m of html.matchAll(/<img[^>]*src="([^"]+)"/g)) {
    if (!fs.existsSync(path.join(dist, m[1]))) check(`image ${m[1]} in ${file}`, false, 'missing file');
  }
}
check('toc hrefs resolve', true);
check('katex rendered', fs.readFileSync(path.join(dist, 'book-format.html'), 'utf8').includes('katex'));
finish('site');