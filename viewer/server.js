import fs from 'fs';
import http from 'http';
import path from 'path';
import { fileURLToPath } from 'url';

// Local server for the viewer: serves the built renderer (dist) and a small file
// API restricted to the book root. Electron starts it in the main process; in
// dev mode `node server.js` runs it standalone for the vite dev-server proxy.

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
  '.png': 'image/png',
  '.json': 'application/json',
  '.txt': 'text/plain; charset=utf-8',
};

function json(res, status, obj) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(obj));
}

// the version of the app in dev mode: the version field of the package.json next to
// this file, the same source the Tauri package info reads in the app
function appVersion() {
  try {
    const file = path.join(path.dirname(fileURLToPath(import.meta.url)), 'package.json');
    return JSON.parse(fs.readFileSync(file, 'utf8')).version || '0.0.0';
  } catch {
    return '0.0.0';
  }
}

// join the requested relative path into the root, rejecting traversal outside
function safeJoin(root, rel) {
  if (!rel) return null;
  const p = path.normalize(path.join(root, rel));
  if (p !== root && !p.startsWith(root + path.sep)) return null;
  return p;
}

// a book folder carries the book marker (toc.yaml or contents.md) and the chapters,
// the cover and the pictures next to them, same test as the Rust side of the app
function isBook(dir) {
  return (
    fs.existsSync(path.join(dir, 'toc.yaml')) ||
    fs.existsSync(path.join(dir, 'contents.md'))
  );
}

// normalize a folder the user can pick, or that stands around the app, into the
// book root the renderer's paths (toc.yaml, contents.md, chapter_01.md, images/…)
// are relative to: the book folder itself, a book subfolder of a repo, and the repo
// layout with the textbook in examples/analysis
function bookBase(dir) {
  if (!dir) return null;
  for (const candidate of [dir, path.join(dir, 'book'), path.join(dir, 'examples', 'analysis')]) {
    if (isBook(candidate)) return candidate;
  }
  return null;
}

// the cover image of a book: cover.* in the book folder, as the path the file API
// reads (cover.jpg is canonical, the other formats are accepted)
const COVER_NAMES = ['cover.jpg', 'cover.jpeg', 'cover.png', 'cover.webp'];

function coverRel(dir) {
  for (const name of COVER_NAMES) {
    if (fs.existsSync(path.join(dir, name))) return name;
  }
  return '';
}

// the library folder name is a folder name: strip the characters Windows forbids,
// refuse the dot entries, keep it short
function sanitizeName(raw) {
  const cleaned = String(raw || '')
    .trim()
    .replace(/[<>:"/\\|?*]/g, '')
    .replace(/[\x00-\x1f]/g, '')
    .trim()
    .replace(/[. ]+$/, '');
  if (!cleaned || cleaned === '.' || cleaned === '..') return '';
  return cleaned.slice(0, 60);
}

const DEFAULT_JSON_LIMIT = 2 * 1024 * 1024;
const EDIT_JSON_LIMIT = 16 * 1024 * 1024;
const BOOK_JSON_LIMIT = 64 * 1024 * 1024;

function readJson(req, maxBytes = DEFAULT_JSON_LIMIT) {
  return new Promise((resolve) => {
    const chunks = [];
    let size = 0;
    let settled = false;
    req.on('data', (c) => {
      if (settled) return;
      size += c.length;
      if (size > maxBytes) {
        settled = true;
        chunks.length = 0;
        req.destroy();
        resolve({ __tooLarge: true });
        return;
      }
      chunks.push(c);
    });
    req.on('end', () => {
      if (settled) return;
      settled = true;
      try {
        const text = Buffer.concat(chunks).toString('utf8');
        resolve(JSON.parse(text || '{}'));
      } catch {
        resolve(null);
      }
    });
    req.on('error', () => {
      if (!settled) {
        settled = true;
        resolve(null);
      }
    });
  });
}

function collectMarkdownFiles(base, dir, out) {
  let entries = [];
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch {
    return;
  }
  for (const entry of entries) {
    if (entry.name.startsWith('.') || entry.name === 'node_modules') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      collectMarkdownFiles(base, full, out);
    } else if (entry.isFile() && /\.(md|markdown)$/i.test(entry.name)) {
      out.push(path.relative(base, full).split(path.sep).join('/'));
    }
  }
}

export function startServer({ distDir, root, booksDir = '', port = 0, host = '127.0.0.1', viteMiddleware = null }) {
  return new Promise((resolve) => {
    // the file the "started" app was handed by the OS (the .md association); the
    // browser has no file association, so the dev-mode harness posts a path here
    let startup = '';
    // the dev-mode server persists the library folder next to the project (the app
    // itself writes into its own config dir); the saved choices win over the defaults
    const settingsPath = path.join(path.dirname(distDir), 'dev-settings.json');
    const readSettings = () => {
      try {
        return JSON.parse(fs.readFileSync(settingsPath, 'utf-8'));
      } catch {
        return {};
      }
    };
    const writeSettings = (value) => {
      try {
        // atomic write: a concurrent request never sees a truncated settings file
        const tmp = settingsPath + '.tmp';
        fs.writeFileSync(tmp, JSON.stringify(value));
        fs.renameSync(tmp, settingsPath);
      } catch {
        // a settings file that cannot be written keeps the file API working
      }
    };
    const saved = readSettings();
    if (saved.booksDir) booksDir = saved.booksDir;
    if (saved.bookRoot) root = saved.bookRoot;
    // the default root is the repo folder around the project: the book is the
    // folder the marker lives in, normalized the same way as in the app
    root = bookBase(root) || root;

    // the book the app starts on belongs to the library list, so the switcher can
    // return to it after a downloaded book becomes current (the Rust side does the same)
    const remember = (dir) => {
      const settings = readSettings();
      const list = settings.knownBooks || [];
      if (!list.includes(dir)) list.push(dir);
      settings.knownBooks = list;
      writeSettings(settings);
    };
    if (isBook(root)) remember(root);

    // books the app has opened (a book folder picked outside the library is
    // remembered so the switcher can come back to it), same merge as the Rust side
    const known = () => (readSettings().knownBooks || []).map(String);
    // the books taken out of the list; the same key as the settings.json of the app
    const removedList = () => (readSettings().removedBooks || []).map(String);
    const listBooks = () => {
      const entries = [];
      const seen = new Set();
      const removed = removedList();
      const add = (dir) => {
        // a folder that is not a book root (a repo folder with examples/analysis,
        // a book subfolder) is normalized the same way as in the app
        const book = dir ? bookBase(dir) : null;
        if (!book || seen.has(book)) return;
        seen.add(book);
        if (removed.includes(book)) return;
        // a repository layout names the book by its own folder, not by the book/
        // subfolder inside it
        const base = path.basename(book);
        const name = base === 'book' && path.basename(path.dirname(book))
          ? path.basename(path.dirname(book))
          : base;
        entries.push({ name, root: book, current: book === root, cover: coverRel(book) });
      };
      if (booksDir && fs.existsSync(booksDir)) {
        for (const name of fs.readdirSync(booksDir)) add(path.join(booksDir, name));
      }
      for (const dir of known()) add(dir);
      add(root);
      entries.sort((a, b) => a.name.toLowerCase().localeCompare(b.name.toLowerCase()));
      return entries;
    };

    const server = http.createServer((req, res) => {
      const url = new URL(req.url, 'http://127.0.0.1');

      // the by-absolute-path endpoints read and write anywhere on the disk: they
      // answer loopback clients only. The server binds 127.0.0.1 by default, but
      // a forwarded/proxied port must not turn them into a network file API
      const isLoopback = (r) =>
        ['127.0.0.1', '::1', '::ffff:127.0.0.1'].includes(r.socket.remoteAddress ?? '');
      if ((url.pathname === '/api/anyfile' || url.pathname === '/api/anybinary') && !isLoopback(req)) {
        json(res, 403, { ok: false });
        return;
      }

      // the archive of a branch: codeload.github.com answers without the CORS
      // header for the app origin, so a webview fetch is blocked and the dev mode
      // downloads the archive here (node has no CORS). The host is fixed, so the
      // endpoint never turns into a general fetch proxy
      if (url.pathname === '/api/zip' && req.method === 'GET') {
        const target = url.searchParams.get('url') || '';
        let host = '';
        try {
          host = new URL(target).host;
        } catch {
          host = '';
        }
        if (host !== 'codeload.github.com' && host !== 'api.github.com' && host !== 'raw.githubusercontent.com') {
          json(res, 400, { ok: false, message: 'недопустимый адрес архива' });
          return;
        }
        fetch(target)
          .then(async (up) => {
            if (!up.ok) {
              json(res, 502, { ok: false, message: `архив не загружен (HTTP ${up.status})` });
              return;
            }
            const buf = Buffer.from(await up.arrayBuffer());
            res.writeHead(200, { 'Content-Type': 'application/octet-stream', 'Content-Length': String(buf.length) });
            res.end(buf);
          })
          .catch((e) => json(res, 502, { ok: false, message: String(e) }));
        return;
      }

      if (url.pathname === '/api/config') {
        json(res, 200, { root, contents: 'contents.md', toc: 'toc.yaml', booksDir });
        return;
      }

      // the books library: subfolders of the library folder with the book marker,
      // plus the current book when it lives outside the library
      if (url.pathname === '/api/books') {
        json(res, 200, listBooks());
        return;
      }

      if (url.pathname === '/api/booksdir' && req.method === 'POST') {
        readJson(req).then((body) => {
          const dir = (body && body.path) || '';
          if (!dir) {
            json(res, 400, { ok: false, message: 'папка книг не указана' });
            return;
          }
          try {
            fs.mkdirSync(dir, { recursive: true });
            booksDir = dir;
            const settings = readSettings();
            settings.booksDir = dir;
            writeSettings(settings);
            json(res, 200, { ok: true, root: dir });
          } catch (e) {
            json(res, 400, { ok: false, message: String(e) });
          }
        });
        return;
      }

      // the version of the app in dev mode: the version field of package.json,
      // the same source the Tauri package info uses
      if (url.pathname === '/api/version') {
        json(res, 200, { version: appVersion() });
        return;
      }

      // update check: the time of the last version check (unix ms), the same single
      // key as settings.json of the app
      if (url.pathname === '/api/updatecheck') {
        if (req.method === 'GET') {
          json(res, 200, { at: Number(readSettings().updateCheckAt) || 0 });
          return;
        }
        if (req.method === 'POST') {
          readJson(req).then((body) => {
            const settings = readSettings();
            settings.updateCheckAt = Number(body && body.at) || 0;
            writeSettings(settings);
            json(res, 200, { at: settings.updateCheckAt });
          });
          return;
        }
      }

      // first launch: has the reader already been asked to download the demo books,
      // the same single key as the settings.json of the app
      if (url.pathname === '/api/demoasked') {
        if (req.method === 'GET') {
          json(res, 200, { asked: readSettings().demoAsked === true });
          return;
        }
        if (req.method === 'POST') {
          readJson(req).then((body) => {
            const settings = readSettings();
            settings.demoAsked = body && body.asked === true;
            writeSettings(settings);
            json(res, 200, { asked: settings.demoAsked });
          });
          return;
        }
      }

      // take a book out of the library list: the files on disk stay, the entry
      // goes into removedBooks and the remembered book is dropped, same behavior
      // as the app's remove_book
      if (url.pathname === '/api/bookremove' && req.method === 'POST') {
        readJson(req).then((body) => {
          const book = bookBase((body && body.root) || '');
          if (!book) {
            json(res, 400, { ok: false, message: 'книга не указана' });
            return;
          }
          const settings = readSettings();
          const removed = settings.removedBooks || [];
          if (!removed.includes(book)) removed.push(book);
          settings.removedBooks = removed;
          settings.knownBooks = (settings.knownBooks || []).filter((dir) => dir !== book);
          writeSettings(settings);
          json(res, 200, listBooks());
        });
        return;
      }


      // just downloaded); the folder is normalized by bookBase as in the app
      if (url.pathname === '/api/bookroot' && req.method === 'POST') {
        readJson(req).then((body) => {
          const book = bookBase((body && body.root) || '');
          if (!book) {
            json(res, 400, { ok: false, message: 'не папка книги' });
            return;
          }
          root = book;
          const settings = readSettings();
          settings.bookRoot = book;
          // opening a book that was taken out of the list brings it back: the
          // removal covers the list, not the files
          settings.removedBooks = (settings.removedBooks || []).filter((dir) => dir !== book);
          writeSettings(settings);
          remember(book);
          json(res, 200, { ok: true, root: book });
        });
        return;
      }

      // write a downloaded book into the library: booksDir/<name>/<file>, the layout
      // the renderer's paths expect (the markdown, the cover, the images)
      if (url.pathname === '/api/book' && req.method === 'POST') {
        readJson(req, BOOK_JSON_LIMIT).then((body) => {
          if (body && body.__tooLarge) {
            json(res, 413, { ok: false, message: 'payload too large' });
            return;
          }
          if (!booksDir) {
            json(res, 400, { ok: false, message: 'папка книг не указана' });
            return;
          }
          const name = sanitizeName(body && body.name);
          if (!name) {
            json(res, 400, { ok: false, message: 'имя книги не подходит для папки' });
            return;
          }
          const base = path.join(booksDir, name);
          let written = 0;
          for (const file of (body && body.files) || []) {
            const target = safeJoin(base, file.path);
            if (!target) {
              json(res, 400, { ok: false, message: 'файл вне книги: ' + file.path });
              return;
            }
            fs.mkdirSync(path.dirname(target), { recursive: true });
            // a base64 file (an image, the cover) is decoded, text files are written as they are
            const bytes = file.encoding === 'base64' ? Buffer.from(file.content, 'base64') : file.content;
            fs.writeFileSync(target, bytes);
            written += 1;
          }
          json(res, 200, { ok: true, root: base, name, written });
        });
        return;
      }

      // the start screen reads and updates metadata (title, chapter count, cover, book.yaml)
      // of any book in the library, not only the opened one, so the book folder is per call
      if (url.pathname === '/api/bookfile') {
        if (req.method === 'PUT') {
          readJson(req, EDIT_JSON_LIMIT).then((body) => {
            if (!body || body.__tooLarge) {
              json(res, body?.__tooLarge ? 413 : 400, { ok: false });
              return;
            }
            const dir = bookBase(String(body.root || ''));
            const rel = String(body.path || '');
            const ext = path.extname(rel).toLowerCase();
            const allowedExt = new Set(['.yaml', '.yml', '.md', '.markdown', '.txt']);
            const p = dir && allowedExt.has(ext) ? safeJoin(dir, rel) : null;
            if (!p) {
              json(res, 400, { ok: false });
              return;
            }
            fs.mkdirSync(path.dirname(p), { recursive: true });
            fs.writeFileSync(p, String(body.content ?? ''), 'utf8');
            const st = fs.statSync(p);
            json(res, 200, { ok: true, size: st.size, mtimeMs: st.mtimeMs });
          });
          return;
        }
        const dir = bookBase(url.searchParams.get('root') || '');
        const p = dir ? safeJoin(dir, url.searchParams.get('path') || '') : null;
        if (!p || !fs.existsSync(p) || fs.statSync(p).isDirectory()) {
          json(res, 200, { ok: false });
          return;
        }
        const st = fs.statSync(p);
        json(res, 200, { ok: true, content: fs.readFileSync(p, 'utf-8'), size: st.size, mtimeMs: st.mtimeMs });
        return;
      }

      if (url.pathname === '/api/bookbinary') {
        const dir = bookBase(url.searchParams.get('root') || '');
        const p = dir ? safeJoin(dir, url.searchParams.get('path') || '') : null;
        const found = p && fs.existsSync(p) && !fs.statSync(p).isDirectory();
        json(res, 200, found
          ? { ok: true, content: fs.readFileSync(p).toString('base64'), size: fs.statSync(p).size }
          : { ok: false });
        return;
      }

      if (url.pathname === '/api/bookimage' && req.method === 'POST') {
        readJson(req, EDIT_JSON_LIMIT).then((body) => {
          if (!body || body.__tooLarge) {
            json(res, body?.__tooLarge ? 413 : 400, { ok: false, message: 'payload too large' });
            return;
          }
          const base = bookBase(root) || root;
          if (!base || !fs.existsSync(base)) {
            json(res, 400, { ok: false, message: 'папка книги не найдена' });
            return;
          }
          const rawName = String(body.filename || 'image.png');
          const ext = path.extname(rawName).toLowerCase();
          const allowedExt = new Set(['.png', '.jpg', '.jpeg', '.gif', '.webp', '.svg']);
          if (!allowedExt.has(ext)) {
            json(res, 400, { ok: false, message: 'неподдерживаемый формат изображения' });
            return;
          }
          const rawStem = path.basename(rawName, ext);
          const cleanedStem = sanitizeName(rawStem)
            .replace(/[^a-zA-Zа-яА-ЯёЁ0-9_-]/g, '-')
            .replace(/^-+|-+$/g, '');
          const stem = cleanedStem || 'image';

          const rawContent = String(body.content || '');
          const base64Part = rawContent.includes(';base64,') ? rawContent.split(';base64,')[1] : rawContent;
          const bytes = Buffer.from(base64Part.trim(), 'base64');
          if (!bytes.length) {
            json(res, 400, { ok: false, message: 'пустое изображение' });
            return;
          }

          const imagesDir = path.join(base, 'images');
          fs.mkdirSync(imagesDir, { recursive: true });
          let candidate = `${stem}${ext}`;
          let idx = 2;
          while (fs.existsSync(path.join(imagesDir, candidate)) && idx < 1000) {
            candidate = `${stem}-${idx}${ext}`;
            idx += 1;
          }
          const rel = `images/${candidate}`;
          const target = safeJoin(base, rel);
          if (!target) {
            json(res, 400, { ok: false, message: 'недопустимый путь' });
            return;
          }
          fs.writeFileSync(target, bytes);
          json(res, 200, { ok: true, path: rel, name: candidate, size: bytes.length });
        });
        return;
      }

      // the markdown files of the opened book (book-relative paths, sorted): the
      // renderer builds the book-wide search and cross-reference corpus over every
      // markdown file in the folder and its subfolders, not only top-level chapters
      if (url.pathname === '/api/bookmd') {
        const base = bookBase(root);
        const files = [];
        if (base && fs.existsSync(base)) {
          collectMarkdownFiles(base, base, files);
          files.sort();
        }
        json(res, 200, files);
        return;
      }

      // a binary file by its absolute path (the book archive): the bytes as base64,
      // the renderer unzips them
      if (url.pathname === '/api/anybinary') {
        const p = url.searchParams.get('path') || '';
        const found = p && fs.existsSync(p) && !fs.statSync(p).isDirectory();
        json(res, 200, found
          ? { ok: true, content: fs.readFileSync(p).toString('base64'), size: fs.statSync(p).size }
          : { ok: false });
        return;
      }

      // the text formats the app writes (the reader edits markdown)
      const EDIT_EXT = ['.md', '.markdown', '.txt'];

      // a file the reader picked: it lives outside the book root, so the dev server
      // reads and writes it by its absolute path (the system dialog is not available
      // in the browser, the path is typed in the dialog of the app)
      if (url.pathname === '/api/anyfile') {
        if (req.method === 'GET') {
          const p = url.searchParams.get('path') || '';
          if (!p || !fs.existsSync(p) || fs.statSync(p).isDirectory()) {
            json(res, 200, { ok: false });
            return;
          }
          const st = fs.statSync(p);
          json(res, 200, { ok: true, content: fs.readFileSync(p, 'utf-8'), size: st.size, mtimeMs: st.mtimeMs });
          return;
        }
        if (req.method === 'PUT') {
          readJson(req, EDIT_JSON_LIMIT).then((body) => {
            if (!body || body.__tooLarge) {
              json(res, body?.__tooLarge ? 413 : 400, { ok: false });
              return;
            }
            const file = body.path || '';
            if (!file || !EDIT_EXT.includes(path.extname(file).toLowerCase())) {
              json(res, 200, { ok: false });
              return;
            }
            try {
              fs.writeFileSync(file, (body && body.content) || '');
              const st = fs.statSync(file);
              json(res, 200, { ok: true, size: st.size, mtimeMs: st.mtimeMs });
            } catch {
              json(res, 200, { ok: false });
            }
          });
          return;
        }
        json(res, 405, { ok: false });
        return;
      }

      // the dev-mode stand-in for the file association: the app is "started with" a
      // file, the renderer takes it once. POST sets the path, GET takes it
      if (url.pathname === '/api/startupfile') {
        if (req.method === 'POST') {
          readJson(req).then((body) => {
            startup = (body && body.path) || '';
            json(res, 200, { ok: true });
          });
          return;
        }
        const taken = startup;
        startup = '';
        json(res, 200, { path: taken || null });
        return;
      }

      // the list of files the reader has opened; the browser side has no native
      // dialog, so the app adds the typed path with the same action the Tauri
      // picker performs. The freshest file is first, the list is capped at 20
      if (url.pathname === '/api/openfiles') {
        const openList = () =>
          (readSettings().openFiles || []).map((p) => ({
            path: p,
            name: path.basename(p),
            // the file is not on disk any more: the row says so and cannot open it
            missing: !(fs.existsSync(p) && fs.statSync(p).isFile()),
          }));
        if (req.method === 'GET') {
          json(res, 200, openList());
          return;
        }
        if (req.method === 'POST') {
          readJson(req).then((body) => {
            const settings = readSettings();
            const list = (settings.openFiles || []).filter((p) => p !== (body && body.path));
            if (body && body.action === 'add') {
              list.unshift((body && body.path) || '');
              list.splice(20);
            }
            settings.openFiles = list;
            writeSettings(settings);
            json(res, 200, openList());
          });
          return;
        }
        json(res, 405, { ok: false });
        return;
      }

      if (url.pathname === '/api/file') {
        if (req.method === 'GET') {
          const p = safeJoin(root, url.searchParams.get('path') || '');
          if (!p) {
            json(res, 403, { ok: false });
            return;
          }
          if (!fs.existsSync(p) || fs.statSync(p).isDirectory()) {
            json(res, 404, { ok: false });
            return;
          }
          const st = fs.statSync(p);
          json(res, 200, { ok: true, content: fs.readFileSync(p, 'utf-8'), size: st.size, mtimeMs: st.mtimeMs });
          return;
        }
        if (req.method === 'PUT') {
          readJson(req, EDIT_JSON_LIMIT).then((body) => {
            if (!body || body.__tooLarge) {
              json(res, body?.__tooLarge ? 413 : 400, { ok: false });
              return;
            }
            try {
              const { path: rel, content } = body;
              const p = safeJoin(root, rel);
              if (!p) {
                json(res, 403, { ok: false });
                return;
              }
              fs.mkdirSync(path.dirname(p), { recursive: true });
              fs.writeFileSync(p, typeof content === 'string' ? content : '', 'utf-8');
              const st = fs.statSync(p);
              json(res, 200, { ok: true, size: st.size, mtimeMs: st.mtimeMs });
            } catch {
              json(res, 400, { ok: false });
            }
          });
          return;
        }
        json(res, 405, { ok: false });
        return;
      }

      if (viteMiddleware) {
        viteMiddleware(req, res, () => {
          res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
          res.end('Not found');
        });
        return;
      }

      // static files from dist (renderer build); '/' is index.html
      const rel = url.pathname === '/' ? 'index.html' : decodeURIComponent(url.pathname.slice(1));
      const p = safeJoin(distDir, rel);
      if (!p || !fs.existsSync(p) || fs.statSync(p).isDirectory()) {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Not found');
        return;
      }
      res.writeHead(200, { 'Content-Type': MIME[path.extname(p).toLowerCase()] || 'application/octet-stream' });
      fs.createReadStream(p).pipe(res);
    });

    server.listen(port, host, () => {
      if (host !== '127.0.0.1' && host !== '::1' && host !== 'localhost') {
        console.warn(
          `matan-viewer: serving on ${host} — the /api/anyfile and /api/anybinary endpoints stay loopback-only, but the book file API is exposed to the network`
        );
      }
      const handle = { port: server.address().port, server };
      // Electron can repoint the file root at a book folder chosen by the user
      handle.setRoot = (newRoot) => {
        root = newRoot;
      };
      resolve(handle);
    });
  });
}

// direct run: `node server.js` — the dev-mode file API on 127.0.0.1:3110 (the
// renderer is served by vite on 3101 and proxies /api here) plus the dist preview
// once the renderer is built. NODE_ENV=production (or the --prod flag, which every
// shell can pass) runs the built app as one process: the static renderer from dist
// and the file API, on the host PORT and HOST give
const selfPath = path.resolve(fileURLToPath(import.meta.url));
const isDirect = process.argv[1] && path.resolve(process.argv[1]) === selfPath;
if (isDirect) {
  const projectDir = path.dirname(selfPath);
  const useVite = process.argv.includes('--vite');
  const isProd = process.env.NODE_ENV === 'production' || process.argv.includes('--prod');
  const isWeb = useVite || isProd;
  const portFlagIdx = process.argv.indexOf('--port');
  const cliPort = portFlagIdx >= 0 ? Number(process.argv[portFlagIdx + 1]) : 0;
  const envPort =
    useVite &&
    process.env.PORT &&
    process.env.PORT === process.env.NGINX_PORT &&
    process.env.DEFAULT_APP_PORT
      ? Number(process.env.DEFAULT_APP_PORT)
      : Number(process.env.PORT);
  const listenPort = cliPort || envPort || (isWeb ? 3000 : 3110);
  Promise.resolve()
    .then(async () => {
      if (!useVite) return null;
      const { createServer } = await import('vite');
      const vite = await createServer({
        root: projectDir,
        server: { middlewareMode: true, hmr: false, allowedHosts: true },
        appType: 'spa',
      });
      return vite.middlewares;
    })
    .then((viteMiddleware) =>
      startServer({
        distDir: path.join(projectDir, 'dist'),
        root: process.env.MATAN_ROOT || path.resolve(projectDir, '..'),
        booksDir: process.env.MATAN_BOOKS || path.resolve(projectDir, '..', 'books'),
        port: listenPort,
        host: process.env.HOST || (isWeb ? '0.0.0.0' : '127.0.0.1'),
        viteMiddleware,
      })
    )
    .then(({ port }) => {
      const displayHost = process.env.HOST || (isWeb ? '0.0.0.0' : '127.0.0.1');
      console.log(`Matan Viewer server on http://${displayHost}:${port}`);
    });
}
