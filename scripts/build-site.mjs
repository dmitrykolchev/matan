// Builds the static documentation site from site/src into site/dist:
// markdown pages (markdown-it + KaTeX math), the sidebar navigation from
// site/src/toc.yaml (DocFX-style), theme.css, topo.js and the screenshots.
// No framework: the output is plain HTML/CSS deployed to GitHub Pages by
// .github/workflows/pages.yml. Run: node scripts/build-site.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import MarkdownIt from 'markdown-it';
import katex from 'katex';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = path.join(root, 'site', 'src');
const dist = path.join(root, 'site', 'dist');

// html: true — the site sources are trusted; pages embed <canvas> tags for the
// topological graphics (topo.js).
const md = new MarkdownIt({ html: true, link: true, breaks: false });

// GitHub-style heading slugs, the same convention as viewer/scripts/gen-toc.mjs.
function slug(text) {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

// Heading ids for in-page anchors.
md.renderer.rules.heading_open = (tokens, idx, options, _env, self) => {
  const token = tokens[idx];
  let text = '';
  for (let i = idx + 1; i < tokens.length && tokens[i].type !== 'heading_close'; i++) {
    if (tokens[i].type === 'text' || tokens[i].type === 'code_inline') text += tokens[i].content;
    else if (tokens[i].children) for (const c of tokens[i].children) text += c.content;
  }
  token.attrs = (token.attrs ?? []).concat([['id', slug(text)]]);
  return self.renderToken(tokens, idx, options);
};

// KaTeX math: $$…$$ blocks and $…$ inline, stashed as @@M<i>@@ placeholders
// so the markdown parser never touches the formula syntax.
const PH = '@@';
function renderMath(source) {
  const store = [];
  const stash = (html) => {
    store.push(html);
    return `${PH}M${store.length - 1}${PH}`;
  };
  let text = source.replace(/\$\$([\s\S]+?)\$\$/g, (_, expr) =>
    stash(katex.renderToString(expr.trim(), { displayMode: true, throwOnError: false }))
  );
  text = text.replace(/(?<!\\)\$([^$\n]+?)\$/g, (_, expr) =>
    stash(katex.renderToString(expr, { displayMode: false, throwOnError: false }))
  );
  const html = md.render(text);
  return html.replace(new RegExp(`${PH}M(\\d+)${PH}`, 'g'), (_, i) => store[Number(i)]);
}

// Minimal DocFX-style toc parser: `- name:` lines with `href:`/`items:` nesting
// by indentation (parts → pages → sections).
function parseToc(text) {
  const items = [];
  const stack = [];
  for (const raw of text.split(/\r?\n/)) {
    if (!raw.trim() || raw.trimStart().startsWith('#')) continue;
    const indent = raw.length - raw.trimStart().length;
    const line = raw.trim();
    if (line.startsWith('- ')) {
      const item = { name: '', href: '', items: [] };
      const m = line.match(/^- name:\s*"?(.*?)"?\s*$/);
      if (m) item.name = m[1];
      while (stack.length && stack[stack.length - 1].indent >= indent) stack.pop();
      const parent = stack[stack.length - 1];
      if (parent) parent.item.items.push(item);
      else items.push(item);
      stack.push({ indent, item });
    } else {
      const hm = line.match(/^href:\s*(\S+)\s*$/);
      if (hm && stack.length) stack[stack.length - 1].item.href = hm[1];
    }
  }
  return items;
}

function tocNav(items, current, depth = 0) {
  return items
    .map((item) => {
      const href = item.href ? item.href.split('#')[0] : '';
      const active = href && href.replace(/\.md$/, '.html') === current ? ' class="active"' : '';
      // the built pages are .html; the toc hrefs are .md (book convention)
      const linkHref = item.href ? item.href.replace(/\.md(?=(#|$))/, '.html') : '';
      const link = item.href
        ? `<a href="${linkHref}"${active}>${item.name}</a>`
        : `<span class="toc-part">${item.name}</span>`;
      const kids = item.items.length ? tocNav(item.items, current, depth + 1) : '';
      return `<li class="toc-l${depth}">${link}${kids}</li>`;
    })
    .join('');
}

const toc = parseToc(fs.readFileSync(path.join(src, 'toc.yaml'), 'utf8'));
fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });
if (fs.existsSync(path.join(src, 'images'))) {
  fs.cpSync(path.join(src, 'images'), path.join(dist, 'images'), { recursive: true });
}
fs.copyFileSync(path.join(src, 'theme.css'), path.join(dist, 'theme.css'));
fs.copyFileSync(path.join(src, 'topo.js'), path.join(dist, 'topo.js'));

const pages = fs.readdirSync(src).filter((f) => f.endsWith('.md'));
for (const file of pages) {
  const name = file.replace(/\.md$/, '');
  let html = renderMath(fs.readFileSync(path.join(src, file), 'utf8'));
  // in-body links written as .md (book convention) point to the built .html
  html = html.replace(/href="([\w-]+)\.md(#[^"]*)?"/g, (_, page, anchor) => `href="${page}.html${anchor ?? ''}"`);
  const title = (html.match(/<h1[^>]*>(.*?)<\/h1>/) ?? [, name])[1].replace(/<[^>]+>/g, '');
  const out = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title} — Matan Viewer</title>
<link rel="stylesheet" href="theme.css">
<script src="topo.js" defer></script>
</head>
<body>
<header class="topbar">
  <a class="brand" href="index.html">Matan<span>Viewer</span></a>
  <nav class="topnav">
    <a href="index.html">Home</a>
    <a href="install.html">Install</a>
    <a href="quick-start.html">Quick start</a>
    <a href="features.html">Features</a>
    <a href="advanced-authoring.html">Authoring</a>
    <a href="book-format.html">Book format</a>
    <a href="links.html">Links</a>
    <a class="btn" href="https://github.com/dmitrykolchev/matan/releases/latest">Download</a>
    <a href="https://github.com/dmitrykolchev/matan">GitHub</a>
  </nav>
</header>
<div class="layout">
  <aside class="sidebar"><nav><ul class="toc">${tocNav(toc, name + '.html')}</ul></nav></aside>
  <main class="content"><article>${html}</article></main>
</div>
<footer class="footer">Matan Viewer — desktop textbook reader and editor.
  <a href="https://github.com/dmitrykolchev/matan">Repository</a> ·
  <a href="https://github.com/dmitrykolchev/matan/releases">Releases</a> ·
  <a href="https://github.com/dmitrykolchev/matan/blob/master/PRIVACY_POLICY.md">Privacy</a></footer>
</body>
</html>
`;
  fs.writeFileSync(path.join(dist, `${name}.html`), out);
  console.log(`built ${name}.html`);
}
console.log(`site built: ${dist}`);