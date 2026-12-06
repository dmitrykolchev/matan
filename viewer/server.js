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

// join the requested relative path into the root, rejecting traversal outside
function safeJoin(root, rel) {
  if (!rel) return null;
  const p = path.normalize(path.join(root, rel));
  if (p !== root && !p.startsWith(root + path.sep)) return null;
  return p;
}

export function startServer({ distDir, root, port = 0 }) {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const url = new URL(req.url, 'http://127.0.0.1');

      if (url.pathname === '/api/config') {
        json(res, 200, { root, contents: 'book/contents.md', toc: 'book/toc.yaml' });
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
          let body = '';
          req.on('data', (c) => {
            body += c;
          });
          req.on('end', () => {
            try {
              const { path: rel, content } = JSON.parse(body);
              const p = safeJoin(root, rel);
              if (!p) {
                json(res, 403, { ok: false });
                return;
              }
              fs.mkdirSync(path.dirname(p), { recursive: true });
              fs.writeFileSync(p, content, 'utf-8');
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

    server.listen(port, '127.0.0.1', () => {
      const handle = { port: server.address().port, server };
      // Electron can repoint the file root at a book folder chosen by the user
      handle.setRoot = (newRoot) => {
        root = newRoot;
      };
      resolve(handle);
    });
  });
}

// direct run: `node server.js` — the dev-mode API (+ dist preview when built)
const selfPath = path.resolve(fileURLToPath(import.meta.url));
const isDirect = process.argv[1] && path.resolve(process.argv[1]) === selfPath;
if (isDirect) {
  const projectDir = path.dirname(selfPath);
  startServer({
    distDir: path.join(projectDir, 'dist'),
    root: process.env.MATAN_ROOT || path.resolve(projectDir, '..'),
    port: 3110,
  }).then(({ port }) => {
    console.log(`Matan Viewer server on http://127.0.0.1:${port}`);
  });
}
