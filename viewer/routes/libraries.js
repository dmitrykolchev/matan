import { spawn } from 'node:child_process';
import fs from 'fs';
import path from 'path';

export function handleWebLibraryRoutes(ctx, req, res, url) {
  const {
    json,
    isWebLibrary,
    libraryDir,
    coverCache,
    listLibraryBooks,
    isValidLibraryId,
    resolveLibraryZipPath,
    safeJoin,
    extractLibraryCover,
  } = ctx;

  if (url.pathname === '/api/library' && req.method === 'GET') {
    if (!isWebLibrary) {
      json(res, 404, { ok: false, message: 'web library mode is not active' });
      return true;
    }
    json(res, 200, listLibraryBooks(libraryDir, coverCache));
    return true;
  }

  if (url.pathname === '/api/library/book' && req.method === 'GET') {
    if (!isWebLibrary) {
      json(res, 404, { ok: false, message: 'web library mode is not active' });
      return true;
    }
    const id = url.searchParams.get('id') || '';
    if (!isValidLibraryId(id)) {
      json(res, 400, { ok: false, message: 'invalid book id' });
      return true;
    }
    const zipPath = resolveLibraryZipPath(libraryDir, id);
    if (!zipPath) {
      json(res, 404, { ok: false, message: 'book not found' });
      return true;
    }
    try {
      const st = fs.statSync(zipPath);
      res.writeHead(200, {
        'Content-Type': 'application/zip',
        'Content-Length': String(st.size),
        'Cache-Control': 'public, max-age=60',
      });
      fs.createReadStream(zipPath).pipe(res);
    } catch {
      json(res, 404, { ok: false, message: 'book not readable' });
    }
    return true;
  }

  if (url.pathname === '/api/library/cover' && req.method === 'GET') {
    if (!isWebLibrary) {
      json(res, 404, { ok: false, message: 'web library mode is not active' });
      return true;
    }
    const id = url.searchParams.get('id') || '';
    if (!isValidLibraryId(id)) {
      json(res, 400, { ok: false, message: 'invalid book id' });
      return true;
    }
    const zipPath = resolveLibraryZipPath(libraryDir, id);
    if (!zipPath) {
      json(res, 404, { ok: false, message: 'book not found' });
      return true;
    }
    const base = path.resolve(libraryDir);
    let metaYaml = '';
    for (const ext of ['.yaml', '.yml']) {
      const yc = safeJoin(base, `${id}${ext}`);
      if (yc && fs.existsSync(yc)) {
        try {
          metaYaml = fs.readFileSync(yc, 'utf8');
          break;
        } catch {
          // ignore
        }
      }
    }
    const cover = extractLibraryCover(zipPath, metaYaml, coverCache);
    if (!cover) {
      res.writeHead(404);
      res.end();
      return true;
    }
    res.writeHead(200, {
      'Content-Type': cover.mime,
      'Content-Length': String(cover.bytes.length),
      'Cache-Control': 'public, max-age=300',
    });
    res.end(cover.bytes);
    return true;
  }

  return false;
}

export function handleLibraryRoutes(ctx, req, res, url) {
  const {
    json,
    readJson,
    readSettings,
    writeSettings,
    readLibrariesList,
    isDirExists,
    scanLibraryDir,
    countLibraryFiles,
    searchLibrary,
    resolveLibraryFileSafe,
    isEditableTextFile,
    isBufferLikelyBinary,
    readFileSliceBase64,
    IMAGE_MIME_MAP,
    MAX_TEXT_READ_BYTES,
    MAX_BINARY_SLICE_BYTES,
    DEFAULT_JSON_LIMIT,
    EDIT_JSON_LIMIT,
  } = ctx;

  if (url.pathname === '/api/libraries') {
    if (req.method === 'GET') {
      json(res, 200, readLibrariesList(readSettings));
      return true;
    }
    if (req.method === 'POST') {
      readJson(req, DEFAULT_JSON_LIMIT).then((body) => {
        if (!body || body.__tooLarge) {
          json(res, body?.__tooLarge ? 413 : 400, { ok: false, message: 'invalid request' });
          return;
        }
        const rawPath = String(body.path || '').trim();
        if (!rawPath || !isDirExists(rawPath)) {
          json(res, 400, { ok: false, message: 'directory does not exist' });
          return;
        }
        const resolved = path.resolve(rawPath);
        let real;
        try {
          real = fs.realpathSync(resolved);
        } catch {
          real = resolved;
        }
        const settings = readSettings();
        const existing = Array.isArray(settings.libraries) ? settings.libraries : [];
        const duplicate = existing.find((item) => {
          if (!item || typeof item.path !== 'string') return false;
          try {
            return fs.realpathSync(item.path) === real;
          } catch {
            return path.resolve(item.path) === resolved;
          }
        });
        if (duplicate) {
          json(res, 200, {
            ok: true,
            library: {
              id: duplicate.id,
              name: duplicate.name || path.basename(duplicate.path),
              path: duplicate.path,
              exists: true,
              addedAt: Number(duplicate.addedAt) || Date.now(),
            },
            libraries: readLibrariesList(readSettings),
            duplicate: true,
          });
          return;
        }
        const name = String(body.name || '').trim() || path.basename(resolved) || resolved;
        const id = `lib-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
        const entry = { id, name, path: resolved, addedAt: Date.now() };
        settings.libraries = [...existing, entry];
        writeSettings(settings);
        json(res, 200, {
          ok: true,
          library: { ...entry, exists: true },
          libraries: readLibrariesList(readSettings),
        });
      });
      return true;
    }
    if (req.method === 'PATCH') {
      readJson(req, DEFAULT_JSON_LIMIT).then((body) => {
        if (!body || body.__tooLarge || !body.id) {
          json(res, 400, { ok: false, message: 'invalid request' });
          return;
        }
        const settings = readSettings();
        const list = Array.isArray(settings.libraries) ? settings.libraries : [];
        const idx = list.findIndex((item) => item && item.id === body.id);
        if (idx < 0) {
          json(res, 404, { ok: false, message: 'library not found' });
          return;
        }
        const next = { ...list[idx] };
        if (typeof body.name === 'string' && body.name.trim()) {
          next.name = body.name.trim();
        }
        if (typeof body.path === 'string' && body.path.trim()) {
          if (!isDirExists(body.path.trim())) {
            json(res, 400, { ok: false, message: 'directory does not exist' });
            return;
          }
          next.path = path.resolve(body.path.trim());
        }
        list[idx] = next;
        settings.libraries = list;
        writeSettings(settings);
        json(res, 200, { ok: true, libraries: readLibrariesList(readSettings) });
      });
      return true;
    }
    if (req.method === 'DELETE') {
      const id = url.searchParams.get('id') || '';
      const settings = readSettings();
      const list = Array.isArray(settings.libraries) ? settings.libraries : [];
      settings.libraries = list.filter((item) => item && item.id !== id);
      writeSettings(settings);
      json(res, 200, { ok: true, libraries: readLibrariesList(readSettings) });
      return true;
    }
    json(res, 405, { ok: false });
    return true;
  }

  if (url.pathname === '/api/lib/tree' && req.method === 'GET') {
    const id = url.searchParams.get('id') || '';
    const dir = url.searchParams.get('dir') || '';
    const lib = readLibrariesList(readSettings).find((item) => item.id === id);
    if (!lib) {
      json(res, 404, { ok: false, nodes: [], truncated: false, totalFiles: 0 });
      return true;
    }
    const out = scanLibraryDir(lib.path, dir);
    // the root listing also carries the library-wide file count for the badge
    if (!String(dir).replace(/\\/g, '/').replace(/^\/+/, '')) {
      out.totalFiles = countLibraryFiles(lib.path);
    }
    json(res, 200, out);
    return true;
  }

  if (url.pathname === '/api/lib/search' && req.method === 'GET') {
    const id = url.searchParams.get('id') || '';
    const q = url.searchParams.get('q') || '';
    const lib = readLibrariesList(readSettings).find((item) => item.id === id);
    if (!lib) {
      json(res, 404, { ok: false, matches: [], total: 0, truncated: false });
      return true;
    }
    json(res, 200, searchLibrary(lib.path, q));
    return true;
  }

  if (url.pathname === '/api/lib/file') {
    if (req.method === 'GET') {
      const id = url.searchParams.get('id') || '';
      const rel = url.searchParams.get('path') || '';
      const lib = readLibrariesList(readSettings).find((item) => item.id === id);
      if (!lib) {
        json(res, 404, { ok: false });
        return true;
      }
      const abs = resolveLibraryFileSafe(lib.path, rel);
      if (!abs || !fs.existsSync(abs) || fs.statSync(abs).isDirectory()) {
        json(res, 404, { ok: false });
        return true;
      }
      try {
        const st = fs.statSync(abs);
        const readLen = Math.min(st.size, MAX_TEXT_READ_BYTES);
        const buf = Buffer.alloc(readLen);
        if (readLen > 0) {
          const fd = fs.openSync(abs, 'r');
          try {
            fs.readSync(fd, buf, 0, readLen, 0);
          } finally {
            fs.closeSync(fd);
          }
        }
        const isBinary = isBufferLikelyBinary(buf);
        if (isBinary) {
          json(res, 200, { ok: true, isBinary: true, content: '', size: st.size, mtimeMs: st.mtimeMs });
          return true;
        }
        json(res, 200, {
          ok: true,
          isBinary: false,
          content: buf.toString('utf-8'),
          size: st.size,
          mtimeMs: st.mtimeMs,
          truncated: st.size > MAX_TEXT_READ_BYTES,
        });
      } catch {
        json(res, 500, { ok: false });
      }
      return true;
    }
    if (req.method === 'PUT') {
      readJson(req, EDIT_JSON_LIMIT).then((body) => {
        if (!body || body.__tooLarge) {
          json(res, body?.__tooLarge ? 413 : 400, { ok: false });
          return;
        }
        const lib = readLibrariesList(readSettings).find((item) => item.id === body.id);
        if (!lib) {
          json(res, 404, { ok: false });
          return;
        }
        const rel = String(body.path || '');
        if (!rel || !isEditableTextFile(rel)) {
          json(res, 403, { ok: false, message: 'file type is read-only' });
          return;
        }
        const abs = resolveLibraryFileSafe(lib.path, rel);
        if (!abs) {
          json(res, 403, { ok: false });
          return;
        }
        try {
          // the «new file» action must never clobber an existing file
          if (body.createOnly && fs.existsSync(abs)) {
            json(res, 409, { ok: false, message: 'file already exists' });
            return;
          }
          fs.mkdirSync(path.dirname(abs), { recursive: true });
          fs.writeFileSync(abs, typeof body.content === 'string' ? body.content : '', 'utf-8');
          const st = fs.statSync(abs);
          json(res, 200, { ok: true, size: st.size, mtimeMs: st.mtimeMs });
        } catch {
          json(res, 500, { ok: false });
        }
      });
      return true;
    }
    json(res, 405, { ok: false });
    return true;
  }

  if (url.pathname === '/api/lib/binary' && req.method === 'GET') {
    const id = url.searchParams.get('id') || '';
    const rel = url.searchParams.get('path') || '';
    const lib = readLibrariesList(readSettings).find((item) => item.id === id);
    if (!lib) {
      json(res, 404, { ok: false });
      return true;
    }
    const abs = resolveLibraryFileSafe(lib.path, rel);
    if (!abs || !fs.existsSync(abs) || fs.statSync(abs).isDirectory()) {
      json(res, 404, { ok: false });
      return true;
    }
    const offset = Number(url.searchParams.get('offset') || 0);
    const length = Number(url.searchParams.get('length') || MAX_BINARY_SLICE_BYTES);
    try {
      json(res, 200, readFileSliceBase64(abs, offset, length));
    } catch {
      json(res, 500, { ok: false });
    }
    return true;
  }

  if (url.pathname === '/api/lib/raw' && req.method === 'GET') {
    const id = url.searchParams.get('id') || '';
    const rel = url.searchParams.get('path') || '';
    const lib = readLibrariesList(readSettings).find((item) => item.id === id);
    if (!lib) {
      json(res, 404, { ok: false });
      return true;
    }
    const abs = resolveLibraryFileSafe(lib.path, rel);
    if (!abs || !fs.existsSync(abs) || fs.statSync(abs).isDirectory()) {
      json(res, 404, { ok: false });
      return true;
    }
    const ext = path.extname(abs).toLowerCase();
    const mime = IMAGE_MIME_MAP.get(ext);
    if (!mime) {
      json(res, 415, { ok: false });
      return true;
    }
    try {
      const buf = fs.readFileSync(abs);
      res.writeHead(200, {
        'Content-Type': mime,
        'Content-Length': String(buf.length),
        'X-Content-Type-Options': 'nosniff',
        'Content-Security-Policy': "default-src 'none'; img-src data:; style-src 'unsafe-inline'; sandbox",
      });
      res.end(buf);
    } catch {
      json(res, 500, { ok: false });
    }
    return true;
  }

  // create a folder inside a library (the tree's «new folder» action):
  // the parent must exist and the name must be free, nothing is overwritten
  if (url.pathname === '/api/lib/mkdir' && req.method === 'POST') {
    readJson(req, DEFAULT_JSON_LIMIT).then((body) => {
      if (!body || body.__tooLarge) {
        json(res, body?.__tooLarge ? 413 : 400, { ok: false, code: 'invalid_request', message: 'Invalid request body' });
        return;
      }
      const lib = readLibrariesList(readSettings).find((item) => item.id === body.id);
      if (!lib) {
        json(res, 404, { ok: false });
        return;
      }
      const abs = resolveLibraryFileSafe(lib.path, String(body.dir || ''));
      if (!abs) {
        json(res, 403, { ok: false });
        return;
      }
      try {
        if (fs.existsSync(abs)) {
          json(res, 409, { ok: false, message: 'folder already exists' });
          return;
        }
        fs.mkdirSync(abs);
        json(res, 200, { ok: true });
      } catch {
        json(res, 500, { ok: false });
      }
    });
    return true;
  }

  // rename a library entry (file or folder): the new name lives in the same
  // folder, the target name must be free, nothing is overwritten
  if (url.pathname === '/api/lib/rename' && req.method === 'POST') {
    readJson(req, DEFAULT_JSON_LIMIT).then((body) => {
      if (!body || body.__tooLarge) {
        json(res, body?.__tooLarge ? 413 : 400, { ok: false, code: 'invalid_request', message: 'Invalid request body' });
        return;
      }
      const lib = readLibrariesList(readSettings).find((item) => item.id === body.id);
      if (!lib) {
        json(res, 404, { ok: false });
        return;
      }
      const from = String(body.from || '');
      const name = String(body.name || '').trim();
      if (!from || !name || name.includes('/') || name.includes('\\')) {
        json(res, 400, { ok: false, message: 'invalid name' });
        return;
      }
      const srcAbs = resolveLibraryFileSafe(lib.path, from);
      if (!srcAbs || !fs.existsSync(srcAbs)) {
        json(res, 404, { ok: false });
        return;
      }
      const relFrom = from.replace(/\\/g, '/').replace(/^\/+/, '');
      const slash = relFrom.lastIndexOf('/');
      const parentRel = slash > 0 ? relFrom.slice(0, slash) : '';
      const toRel = parentRel ? `${parentRel}/${name}` : name;
      if (toRel === relFrom) {
        json(res, 409, { ok: false, message: 'same name' });
        return;
      }
      const dstAbs = resolveLibraryFileSafe(lib.path, toRel);
      if (!dstAbs || fs.existsSync(dstAbs)) {
        json(res, 409, { ok: false, message: 'target already exists' });
        return;
      }
      try {
        fs.renameSync(srcAbs, dstAbs);
        json(res, 200, { ok: true, to: toRel });
      } catch {
        json(res, 500, { ok: false });
      }
    });
    return true;
  }

  // move a library entry (file or folder) into another folder: the target
  // folder must exist, the landing path must be free, a folder never lands
  // inside its own subtree
  if (url.pathname === '/api/lib/move' && req.method === 'POST') {
    readJson(req, DEFAULT_JSON_LIMIT).then((body) => {
      if (!body || body.__tooLarge) {
        json(res, body?.__tooLarge ? 413 : 400, { ok: false, code: 'invalid_request', message: 'Invalid request body' });
        return;
      }
      const lib = readLibrariesList(readSettings).find((item) => item.id === body.id);
      if (!lib) {
        json(res, 404, { ok: false });
        return;
      }
      const from = String(body.from || '');
      const dir = String(body.dir || '').replace(/\\/g, '/').replace(/^\/+/, '');
      if (!from) {
        json(res, 400, { ok: false, message: 'invalid path' });
        return;
      }
      const relFrom = from.replace(/\\/g, '/').replace(/^\/+/, '');
      const srcAbs = resolveLibraryFileSafe(lib.path, relFrom);
      if (!srcAbs || !fs.existsSync(srcAbs)) {
        json(res, 404, { ok: false });
        return;
      }
      const dirAbs = dir ? resolveLibraryFileSafe(lib.path, dir) : resolveLibraryFileSafe(lib.path, '.');
      if (!dirAbs || !fs.existsSync(dirAbs) || !fs.statSync(dirAbs).isDirectory()) {
        json(res, 400, { ok: false, message: 'target folder is missing' });
        return;
      }
      const base = relFrom.split('/').pop();
      const toRel = dir ? `${dir}/${base}` : base;
      if (toRel === relFrom) {
        json(res, 409, { ok: false, message: 'same location' });
        return;
      }
      if (fs.statSync(srcAbs).isDirectory() && toRel.startsWith(relFrom + '/')) {
        json(res, 400, { ok: false, message: 'cannot move a folder into itself' });
        return;
      }
      const dstAbs = resolveLibraryFileSafe(lib.path, toRel);
      if (!dstAbs || fs.existsSync(dstAbs)) {
        json(res, 409, { ok: false, message: 'target already exists' });
        return;
      }
      try {
        fs.renameSync(srcAbs, dstAbs);
        json(res, 200, { ok: true, to: toRel });
      } catch {
        json(res, 500, { ok: false });
      }
    });
    return true;
  }

  // delete a library file: the file is removed from disk for good; folders
  // are not deletable through this endpoint
  if (url.pathname === '/api/lib/delete' && req.method === 'POST') {
    readJson(req, DEFAULT_JSON_LIMIT).then((body) => {
      if (!body || body.__tooLarge) {
        json(res, body?.__tooLarge ? 413 : 400, { ok: false, code: 'invalid_request', message: 'Invalid request body' });
        return;
      }
      const lib = readLibrariesList(readSettings).find((item) => item.id === body.id);
      if (!lib) {
        json(res, 404, { ok: false });
        return;
      }
      const from = String(body.from || '');
      if (!from) {
        json(res, 400, { ok: false, message: 'invalid path' });
        return;
      }
      const abs = resolveLibraryFileSafe(lib.path, from);
      if (!abs || !fs.existsSync(abs) || fs.statSync(abs).isDirectory()) {
        json(res, 404, { ok: false });
        return;
      }
      try {
        fs.rmSync(abs);
        json(res, 200, { ok: true });
      } catch {
        json(res, 500, { ok: false });
      }
    });
    return true;
  }

  // open a library folder in the system file manager (the server runs on the
  // machine that holds the files, like the desktop reveal command)
  if (url.pathname === '/api/lib/open' && req.method === 'GET') {
    const id = url.searchParams.get('id') || '';
    const dir = url.searchParams.get('dir') || '';
    const lib = readLibrariesList(readSettings).find((item) => item.id === id);
    if (!lib) {
      json(res, 404, { ok: false });
      return true;
    }
    const abs = resolveLibraryFileSafe(lib.path, dir || '.');
    if (!abs || !fs.existsSync(abs) || !fs.statSync(abs).isDirectory()) {
      json(res, 404, { ok: false });
      return true;
    }
    const spawned = (() => {
      if (process.platform === 'win32') return spawn('explorer', [abs]);
      if (process.platform === 'darwin') return spawn('open', [abs]);
      return spawn('xdg-open', [abs]);
    })();
    spawned.on('error', () => {});
    spawned.unref();
    json(res, 200, { ok: true });
    return true;
  }

  return false;
}
