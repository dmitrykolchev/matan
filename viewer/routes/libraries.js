import { spawn } from 'node:child_process';
import fs from 'fs';
import path from 'path';
import trash from 'trash';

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
    libHasGit,
    scanLibraryDir,
    countLibraryFiles,
    searchLibrary,
    searchLibraryContent,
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
              isGit: libHasGit(duplicate.path),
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
    const mode = url.searchParams.get('mode') || '';
    const lib = readLibrariesList(readSettings).find((item) => item.id === id);
    if (!lib) {
      json(res, 404, { ok: false, matches: [], total: 0, truncated: false });
      return true;
    }
    if (mode === 'content' && typeof searchLibraryContent === 'function') {
      json(res, 200, searchLibraryContent(lib.path, q));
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

  // Del moves a library file to the OS Trash; Shift+Del permanently removes it.
  // Folders are not deletable through this endpoint.
  if (url.pathname === '/api/lib/delete' && req.method === 'POST') {
    readJson(req, DEFAULT_JSON_LIMIT).then(async (body) => {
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
        if (body.permanent === true) {
          fs.rmSync(abs);
        } else {
          await trash(abs, { glob: false });
          if (fs.existsSync(abs)) throw new Error('file still exists after trashing');
        }
        json(res, 200, { ok: true });
      } catch {
        json(res, 500, { ok: false });
      }
    });
    return true;
  }

  // open a library folder or reveal a library file in the system file manager
  // (the server runs on the machine that holds the files, like the desktop reveal command)
  if (url.pathname === '/api/lib/open' && req.method === 'GET') {
    const id = url.searchParams.get('id') || '';
    const file = url.searchParams.get('file') || '';
    const dir = url.searchParams.get('dir') || '';
    const lib = readLibrariesList(readSettings).find((item) => item.id === id);
    if (!lib) {
      json(res, 404, { ok: false });
      return true;
    }

    if (file) {
      const abs = resolveLibraryFileSafe(lib.path, file);
      if (!abs || !fs.existsSync(abs)) {
        json(res, 404, { ok: false });
        return true;
      }
      const isDir = fs.statSync(abs).isDirectory();
      const spawned = (() => {
        if (process.platform === 'win32') {
          return isDir ? spawn('explorer', [abs]) : spawn('explorer', [`/select,${abs}`]);
        }
        if (process.platform === 'darwin') {
          return isDir ? spawn('open', [abs]) : spawn('open', ['-R', abs]);
        }
        return spawn('xdg-open', [isDir ? abs : path.dirname(abs)]);
      })();
      spawned.on('error', () => {});
      spawned.unref();
      json(res, 200, { ok: true });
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

  // watch a library directory for filesystem changes and stream debounced SSE
  // notifications listing affected relative parent directories ('' = root, '*' = refresh all)
  if (url.pathname === '/api/lib/watch' && req.method === 'GET') {
    const id = url.searchParams.get('id') || '';
    const lib = readLibrariesList(readSettings).find((item) => item.id === id);
    if (!lib || !lib.path || !fs.existsSync(lib.path) || !fs.statSync(lib.path).isDirectory()) {
      json(res, 404, { ok: false });
      return true;
    }

    res.writeHead(200, {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
      'X-Accel-Buffering': 'no',
    });
    res.flushHeaders?.();
    res.write(`event: ready\ndata: ${JSON.stringify({ id })}\n\n`);

    const pendingDirs = new Set();
    let flushAll = false;
    let debounceTimer = null;
    let closed = false;
    let watcher = null;

    const sendChange = () => {
      debounceTimer = null;
      if (closed || res.writableEnded) return;
      const dirs = flushAll ? ['*'] : Array.from(pendingDirs);
      pendingDirs.clear();
      flushAll = false;
      if (dirs.length === 0) return;
      try {
        res.write(`event: change\ndata: ${JSON.stringify({ id, dirs })}\n\n`);
      } catch {
        cleanup();
      }
    };

    const scheduleChange = (filename) => {
      if (closed) return;
      if (!filename) {
        flushAll = true;
      } else {
        const rel = String(filename).replace(/\\/g, '/').replace(/^\/+/, '');
        if (!rel || rel === '.') {
          pendingDirs.add('');
        } else {
          const slash = rel.lastIndexOf('/');
          const parent = slash > 0 ? rel.slice(0, slash) : '';
          pendingDirs.add(parent);
          // also notify parent when a subfolder itself may have been created/removed
          const grandSlash = parent.lastIndexOf('/');
          if (grandSlash > 0) pendingDirs.add(parent.slice(0, grandSlash));
          else if (parent) pendingDirs.add('');
        }
      }
      if (!debounceTimer) {
        debounceTimer = setTimeout(sendChange, 250);
      }
    };

    const heartbeat = setInterval(() => {
      if (closed || res.writableEnded) {
        cleanup();
        return;
      }
      try {
        res.write(': keep-alive\n\n');
      } catch {
        cleanup();
      }
    }, 25000);
    heartbeat.unref?.();

    const cleanup = () => {
      if (closed) return;
      closed = true;
      clearInterval(heartbeat);
      if (debounceTimer) {
        clearTimeout(debounceTimer);
        debounceTimer = null;
      }
      try {
        watcher?.close();
      } catch {
        // ignore close errors
      }
      watcher = null;
      if (!res.writableEnded) {
        try {
          res.end();
        } catch {
          // ignore
        }
      }
    };

    try {
      watcher = fs.watch(lib.path, { recursive: true }, (_event, filename) => {
        scheduleChange(filename);
      });
    } catch {
      try {
        watcher = fs.watch(lib.path, (_event, filename) => {
          scheduleChange(filename);
        });
      } catch {
        // unsupported filesystem watcher; keep stream open harmlessly until close
        watcher = null;
      }
    }

    watcher?.on?.('error', () => {
      cleanup();
    });

    req.on('close', cleanup);
    return true;
  }

  // return filesystem attributes and lightweight metadata for a library file or directory
  if (url.pathname === '/api/lib/meta' && req.method === 'GET') {
    const id = url.searchParams.get('id') || '';
    const rawRel = url.searchParams.get('path') || '';
    const lib = readLibrariesList(readSettings).find((item) => item.id === id);
    if (!lib) {
      json(res, 404, { ok: false });
      return true;
    }
    const normRel = String(rawRel).replace(/\\/g, '/').replace(/^\/+/, '');
    const isRoot = !normRel || normRel === '.';
    const abs = resolveLibraryFileSafe(lib.path, isRoot ? '.' : normRel);
    if (!abs || !fs.existsSync(abs)) {
      json(res, 404, { ok: false });
      return true;
    }

    try {
      const lst = fs.lstatSync(abs);
      const isSymlink = lst.isSymbolicLink();
      const st = isSymlink ? fs.statSync(abs) : lst;
      const isDir = st.isDirectory();
      const modeOctal = (st.mode & 0o777).toString(8).padStart(4, '0');
      const readonly = process.platform === 'win32'
        ? (st.mode & 0o222) === 0
        : (() => {
            try {
              fs.accessSync(abs, fs.constants.W_OK);
              return false;
            } catch {
              return true;
            }
          })();

      const out = {
        ok: true,
        name: isRoot ? (lib.name || path.basename(abs)) : path.basename(abs),
        path: isRoot ? '' : normRel,
        absPath: abs,
        kind: isDir ? 'dir' : 'file',
        isRoot,
        isSymlink,
        size: isDir ? 0 : st.size,
        mtimeMs: st.mtimeMs || 0,
        birthtimeMs: st.birthtimeMs || 0,
        atimeMs: st.atimeMs || 0,
        readonly,
        permissions: process.platform === 'win32' ? '' : modeOctal,
        ext: isDir ? '' : path.extname(abs).toLowerCase(),
      };

      if (isDir) {
        let directFiles = 0;
        let directDirs = 0;
        try {
          const entries = fs.readdirSync(abs, { withFileTypes: true });
          for (const entry of entries) {
            if (entry.isDirectory()) directDirs++;
            else if (entry.isFile()) directFiles++;
          }
        } catch {
          // ignore unreadable dir entries
        }

        const MAX_ENTRIES = 5000;
        const MAX_MS = 120;
        const start = Date.now();
        let totalFiles = 0;
        let totalDirs = 0;
        let totalSize = 0;
        let truncated = false;
        let visited = 0;
        const stack = [abs];
        while (stack.length > 0) {
          if (visited >= MAX_ENTRIES || Date.now() - start > MAX_MS) {
            truncated = true;
            break;
          }
          const current = stack.pop();
          let entries;
          try {
            entries = fs.readdirSync(current, { withFileTypes: true });
          } catch {
            continue;
          }
          for (const entry of entries) {
            if (visited >= MAX_ENTRIES || Date.now() - start > MAX_MS) {
              truncated = true;
              break;
            }
            visited++;
            const child = path.join(current, entry.name);
            if (entry.isDirectory()) {
              totalDirs++;
              if (entry.name !== 'node_modules' && entry.name !== '.git') {
                stack.push(child);
              } else {
                truncated = true;
              }
            } else if (entry.isFile()) {
              totalFiles++;
              try {
                totalSize += fs.statSync(child).size;
              } catch {
                // ignore stat error
              }
            }
          }
        }

        out.directFiles = directFiles;
        out.directDirs = directDirs;
        out.totalFiles = totalFiles;
        out.totalDirs = totalDirs;
        out.totalSize = totalSize;
        out.truncated = truncated;
      } else {
        const mimeByExt = new Map([
          ['.md', 'text/markdown'],
          ['.markdown', 'text/markdown'],
          ['.txt', 'text/plain'],
          ['.json', 'application/json'],
          ['.yaml', 'application/yaml'],
          ['.yml', 'application/yaml'],
          ['.toml', 'application/toml'],
          ['.csv', 'text/csv'],
          ['.tsv', 'text/tab-separated-values'],
          ['.xml', 'application/xml'],
          ['.html', 'text/html'],
          ['.htm', 'text/html'],
          ['.css', 'text/css'],
          ['.js', 'text/javascript'],
          ['.mjs', 'text/javascript'],
          ['.cjs', 'text/javascript'],
          ['.ts', 'text/typescript'],
          ['.mts', 'text/typescript'],
          ['.py', 'text/x-python'],
          ['.rs', 'text/x-rust'],
          ['.go', 'text/x-go'],
          ['.java', 'text/x-java'],
          ['.c', 'text/x-c'],
          ['.cpp', 'text/x-c++'],
          ['.h', 'text/x-c-header'],
          ['.sql', 'application/sql'],
          ['.sh', 'application/x-sh'],
          ['.ps1', 'text/plain'],
          ['.tex', 'application/x-tex'],
          ['.pdf', 'application/pdf'],
          ['.zip', 'application/zip'],
          ['.gz', 'application/gzip'],
        ]);
        out.mime = IMAGE_MIME_MAP.get(out.ext) || mimeByExt.get(out.ext) || '';

        const sniffLen = Math.min(st.size, 4096);
        let isBinary = false;
        if (sniffLen > 0) {
          const fd = fs.openSync(abs, 'r');
          try {
            const sniffBuf = Buffer.alloc(sniffLen);
            fs.readSync(fd, sniffBuf, 0, sniffLen, 0);
            isBinary = isBufferLikelyBinary(sniffBuf);
          } finally {
            fs.closeSync(fd);
          }
        }
        out.isBinary = isBinary;

        const TEXT_STATS_LIMIT = Math.min(MAX_TEXT_READ_BYTES, 2 * 1024 * 1024);
        if (!isBinary && st.size <= TEXT_STATS_LIMIT) {
          const buf = fs.readFileSync(abs);
          const hasUtf8Bom = buf.length >= 3 && buf[0] === 0xef && buf[1] === 0xbb && buf[2] === 0xbf;
          const hasUtf16LeBom = buf.length >= 2 && buf[0] === 0xff && buf[1] === 0xfe;
          const hasUtf16BeBom = buf.length >= 2 && buf[0] === 0xfe && buf[1] === 0xff;
          let encoding = 'UTF-8';
          if (hasUtf8Bom) encoding = 'UTF-8 BOM';
          else if (hasUtf16LeBom) encoding = 'UTF-16 LE';
          else if (hasUtf16BeBom) encoding = 'UTF-16 BE';
          else {
            let asciiOnly = true;
            for (let i = 0; i < buf.length; i++) {
              if (buf[i] > 0x7f) {
                asciiOnly = false;
                break;
              }
            }
            if (asciiOnly) encoding = 'ASCII';
          }
          const text = buf.toString('utf8').replace(/^\uFEFF/, '');
          const lines = text.length === 0 ? 0 : text.split(/\r\n|\r|\n/).length;
          const words = text.trim() ? text.trim().split(/\s+/).length : 0;
          out.encoding = encoding;
          out.lines = lines;
          out.words = words;
          out.chars = text.length;
        }
      }

      json(res, 200, out);
    } catch {
      json(res, 500, { ok: false });
    }
    return true;
  }

  return false;
}
