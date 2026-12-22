import fs from 'fs';
import path from 'path';

export function handleBookRoutes(ctx, req, res, url) {
  const {
    json,
    readJson,
    readSettings,
    writeSettings,
    readLibrariesList,
    resolveLibraryFileSafe,
    remember,
    listBooks,
    bookBase,
    safeJoin,
    sanitizeName,
    collectMarkdownFiles,
    isEditableTextFile,
    isBufferLikelyBinary,
    readFileSliceBase64,
    getRoot,
    setRoot,
    getBooksDir,
    setBooksDir,
    getStartup,
    setStartup,
    IMAGE_MIME_MAP,
    MAX_TEXT_READ_BYTES,
    MAX_BINARY_FULL_BYTES,
    MAX_BINARY_SLICE_BYTES,
    EDIT_JSON_LIMIT,
    BOOK_JSON_LIMIT,
  } = ctx;

  if (url.pathname === '/api/anyraw' && req.method === 'GET') {
    const p = url.searchParams.get('path') || '';
    if (!p || !fs.existsSync(p) || fs.statSync(p).isDirectory()) {
      json(res, 404, { ok: false });
      return true;
    }
    const ext = path.extname(p).toLowerCase();
    const mime = IMAGE_MIME_MAP.get(ext);
    if (!mime) {
      json(res, 415, { ok: false });
      return true;
    }
    try {
      const buf = fs.readFileSync(p);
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
      return true;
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
    return true;
  }

  // the books library: subfolders of the library folder with the book marker,
  // plus the current book when it lives outside the library
  if (url.pathname === '/api/books') {
    json(res, 200, listBooks());
    return true;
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
        setBooksDir(dir);
        const settings = readSettings();
        settings.booksDir = dir;
        writeSettings(settings);
        json(res, 200, { ok: true, root: dir });
      } catch (e) {
        json(res, 400, { ok: false, message: String(e) });
      }
    });
    return true;
  }

  // update check: the time of the last version check (unix ms), the same single
  // key as settings.json of the app
  if (url.pathname === '/api/updatecheck') {
    if (req.method === 'GET') {
      json(res, 200, { at: Number(readSettings().updateCheckAt) || 0 });
      return true;
    }
    if (req.method === 'POST') {
      readJson(req).then((body) => {
        const settings = readSettings();
        settings.updateCheckAt = Number(body && body.at) || 0;
        writeSettings(settings);
        json(res, 200, { at: settings.updateCheckAt });
      });
      return true;
    }
  }

  // first launch: has the reader already been asked to download the demo books,
  // the same single key as the settings.json of the app
  if (url.pathname === '/api/demoasked') {
    if (req.method === 'GET') {
      json(res, 200, { asked: readSettings().demoAsked === true });
      return true;
    }
    if (req.method === 'POST') {
      readJson(req).then((body) => {
        const settings = readSettings();
        settings.demoAsked = body && body.asked === true;
        writeSettings(settings);
        json(res, 200, { asked: settings.demoAsked });
      });
      return true;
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
    return true;
  }

  // just downloaded); the folder is normalized by bookBase as in the app
  if (url.pathname === '/api/bookroot' && req.method === 'POST') {
    readJson(req).then((body) => {
      const book = bookBase((body && body.root) || '');
      if (!book) {
        json(res, 400, { ok: false, message: 'не папка книги' });
        return;
      }
      setRoot(book);
      const settings = readSettings();
      settings.bookRoot = book;
      // opening a book that was taken out of the list brings it back: the
      // removal covers the list, not the files
      settings.removedBooks = (settings.removedBooks || []).filter((dir) => dir !== book);
      writeSettings(settings);
      remember(book);
      json(res, 200, { ok: true, root: book });
    });
    return true;
  }

  // write a downloaded book into the library: booksDir/<name>/<file>, the layout
  // the renderer's paths expect (the markdown, the cover, the images)
  if (url.pathname === '/api/book' && req.method === 'POST') {
    readJson(req, BOOK_JSON_LIMIT).then((body) => {
      if (body && body.__tooLarge) {
        json(res, 413, { ok: false, message: 'payload too large' });
        return;
      }
      const booksDir = getBooksDir();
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
      const settings = readSettings();
      if (Array.isArray(settings.removedBooks) && settings.removedBooks.includes(base)) {
        settings.removedBooks = settings.removedBooks.filter((dir) => dir !== base);
        writeSettings(settings);
      }
      json(res, 200, { ok: true, root: base, name, written });
    });
    return true;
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
      return true;
    }
    const dir = bookBase(url.searchParams.get('root') || '');
    const p = dir ? safeJoin(dir, url.searchParams.get('path') || '') : null;
    if (!p || !fs.existsSync(p) || fs.statSync(p).isDirectory()) {
      json(res, 200, { ok: false });
      return true;
    }
    const st = fs.statSync(p);
    json(res, 200, { ok: true, content: fs.readFileSync(p, 'utf-8'), size: st.size, mtimeMs: st.mtimeMs });
    return true;
  }

  if (url.pathname === '/api/bookbinary') {
    const dir = bookBase(url.searchParams.get('root') || '');
    const p = dir ? safeJoin(dir, url.searchParams.get('path') || '') : null;
    const found = p && fs.existsSync(p) && !fs.statSync(p).isDirectory();
    json(res, 200, found
      ? { ok: true, content: fs.readFileSync(p).toString('base64'), size: fs.statSync(p).size }
      : { ok: false });
    return true;
  }

  if (url.pathname === '/api/bookimage' && req.method === 'POST') {
    readJson(req, EDIT_JSON_LIMIT).then((body) => {
      if (!body || body.__tooLarge) {
        json(res, body?.__tooLarge ? 413 : 400, { ok: false, message: 'payload too large' });
        return;
      }
      // the image lands in the images/ folder that matches its target: for a
      // library file that is the folder holding the file, otherwise the open
      // book's folder
      const libId = String(body.libraryId || '');
      let base = null;
      if (libId) {
        const lib = readLibrariesList(readSettings).find((item) => item.id === libId);
        if (lib) base = resolveLibraryFileSafe(lib.path, String(body.dir || '') || '.');
      }
      const root = getRoot();
      if (!base || !fs.existsSync(base) || !fs.statSync(base).isDirectory()) {
        base = bookBase(root) || root;
      }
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
    return true;
  }

  // the markdown files of the opened book (book-relative paths, sorted): the
  // renderer builds the book-wide search and cross-reference corpus over every
  // markdown file in the folder and its subfolders, not only top-level chapters
  if (url.pathname === '/api/bookmd') {
    const base = bookBase(getRoot());
    const files = [];
    if (base && fs.existsSync(base)) {
      collectMarkdownFiles(base, base, files);
      files.sort();
    }
    json(res, 200, files);
    return true;
  }

  // a binary file by its absolute path (the book archive): the bytes as base64,
  if (url.pathname === '/api/anybinary') {
    const p = url.searchParams.get('path') || '';
    const found = p && fs.existsSync(p) && !fs.statSync(p).isDirectory();
    if (!found) {
      json(res, 200, { ok: false });
      return true;
    }
    const hasOffset = url.searchParams.has('offset') || url.searchParams.has('length');
    try {
      if (hasOffset) {
        const offset = Number(url.searchParams.get('offset') || 0);
        const length = Number(url.searchParams.get('length') || MAX_BINARY_SLICE_BYTES);
        json(res, 200, readFileSliceBase64(p, offset, length));
        return true;
      }
      const st = fs.statSync(p);
      if (st.size > MAX_BINARY_FULL_BYTES) {
        json(res, 200, { ok: false, size: st.size, tooLarge: true });
        return true;
      }
      json(res, 200, { ok: true, content: fs.readFileSync(p).toString('base64'), size: st.size, mtimeMs: st.mtimeMs });
    } catch {
      json(res, 200, { ok: false });
    }
    return true;
  }

  if (url.pathname === '/api/anyfile') {
    if (req.method === 'GET') {
      const p = url.searchParams.get('path') || '';
      if (!p || !fs.existsSync(p) || fs.statSync(p).isDirectory()) {
        json(res, 200, { ok: false });
        return true;
      }
      try {
        const st = fs.statSync(p);
        const readLen = Math.min(st.size, MAX_TEXT_READ_BYTES);
        const buf = Buffer.alloc(readLen);
        if (readLen > 0) {
          const fd = fs.openSync(p, 'r');
          try {
            fs.readSync(fd, buf, 0, readLen, 0);
          } finally {
            fs.closeSync(fd);
          }
        }
        const isBinary = isBufferLikelyBinary(buf);
        json(res, 200, {
          ok: true,
          isBinary,
          content: isBinary ? '' : buf.toString('utf-8'),
          size: st.size,
          mtimeMs: st.mtimeMs,
          truncated: st.size > MAX_TEXT_READ_BYTES,
        });
      } catch {
        json(res, 200, { ok: false });
      }
      return true;
    }
    if (req.method === 'PUT') {
      readJson(req, EDIT_JSON_LIMIT).then((body) => {
        if (!body || body.__tooLarge) {
          json(res, body?.__tooLarge ? 413 : 400, { ok: false });
          return;
        }
        const file = body.path || '';
        if (!file || !isEditableTextFile(file)) {
          json(res, 200, { ok: false });
          return;
        }
        try {
          fs.mkdirSync(path.dirname(file), { recursive: true });
          fs.writeFileSync(file, (body && body.content) || '', 'utf-8');
          const st = fs.statSync(file);
          json(res, 200, { ok: true, size: st.size, mtimeMs: st.mtimeMs });
        } catch {
          json(res, 200, { ok: false });
        }
      });
      return true;
    }
    json(res, 405, { ok: false });
    return true;
  }

  // the dev-mode stand-in for the file association: the app is "started with" a
  // file, the renderer takes it once. POST sets the path, GET takes it
  if (url.pathname === '/api/startupfile') {
    if (req.method === 'POST') {
      readJson(req).then((body) => {
        setStartup((body && body.path) || '');
        json(res, 200, { ok: true });
      });
      return true;
    }
    const taken = getStartup();
    setStartup('');
    json(res, 200, { path: taken || null });
    return true;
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
      return true;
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
      return true;
    }
    json(res, 405, { ok: false });
    return true;
  }

  if (url.pathname === '/api/file') {
    const root = getRoot();
    if (req.method === 'GET') {
      const p = safeJoin(root, url.searchParams.get('path') || '');
      if (!p) {
        json(res, 403, { ok: false });
        return true;
      }
      if (!fs.existsSync(p) || fs.statSync(p).isDirectory()) {
        json(res, 404, { ok: false });
        return true;
      }
      const st = fs.statSync(p);
      json(res, 200, { ok: true, content: fs.readFileSync(p, 'utf-8'), size: st.size, mtimeMs: st.mtimeMs });
      return true;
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
      return true;
    }
    json(res, 405, { ok: false });
    return true;
  }

  return false;
}
