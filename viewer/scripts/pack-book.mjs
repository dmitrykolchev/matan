// Pack a book folder into a book archive: a ZIP with the .mbk extension (the
// .matan spelling is accepted too) whose structure mirrors the book folder —
// the same shape the viewer's export produces and the import expects: every
// entry under one root folder (the sanitized book name), the marker file
// (toc.yaml or contents.md) at its root. On open the viewer validates the
// archive (marker present) and asks for confirmation before unpacking it into
// the books library.
//
// Usage: node scripts/pack-book.mjs <bookFolder> [--out <file.mbk>] [--ext mbk|matan|zip]
// (default output: <bookFolder>.mbk in the folder's parent directory)

import fs from 'node:fs';
import path from 'node:path';
import { zipSync } from 'fflate';

const args = process.argv.slice(2);
const positional = [];
let outPath = '';
let ext = 'mbk';
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--out') outPath = args[++i] ?? '';
  else if (args[i] === '--ext') ext = (args[++i] ?? '').toLowerCase();
  else positional.push(args[i]);
}
if (!positional[0] || !['mbk', 'matan', 'zip'].includes(ext)) {
  console.error('usage: node scripts/pack-book.mjs <bookFolder> [--out <file>] [--ext mbk|matan|zip]');
  process.exit(1);
}

const bookRoot = path.resolve(positional[0]);
if (!fs.statSync(bookRoot, { throwIfNoEntry: false })?.isDirectory()) {
  console.error(`not a directory: ${bookRoot}`);
  process.exit(1);
}

// the book marker must be in the book root, exactly as the import validates it
const marker = ['toc.yaml', 'contents.md'].find((f) => fs.existsSync(path.join(bookRoot, f)));
if (!marker) {
  console.error(`no book marker: ${bookRoot} has no toc.yaml or contents.md`);
  process.exit(1);
}

function sanitizeName(raw) {
  return (
    raw.trim().toLowerCase().replace(/[^\p{L}\p{N}_-]+/gu, '-').replace(/^-+|-+$/g, '') || 'book'
  );
}

const junk = (name) => name === '.DS_Store' || name === 'Thumbs.db';
const entries = {};
let count = 0;
(function walk(dir, rel) {
  for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
    if (item.name === '__MACOSX' || junk(item.name) || item.name === '.git') continue;
    const childRel = rel ? `${rel}/${item.name}` : item.name;
    if (item.isDirectory()) walk(path.join(dir, item.name), childRel);
    else if (item.isFile()) {
      entries[`${sanitizeName(path.basename(bookRoot))}/${childRel}`] = new Uint8Array(
        fs.readFileSync(path.join(dir, item.name))
      );
      count++;
    }
  }
})(bookRoot, '');

const target = outPath
  ? path.resolve(outPath)
  : path.join(path.dirname(bookRoot), `${path.basename(bookRoot)}.${ext}`);
fs.writeFileSync(target, zipSync(entries, { level: 6 }));
console.log(`packed ${count} files (${marker}) -> ${target}`);
