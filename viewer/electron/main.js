import { app, BrowserWindow, Menu, dialog, ipcMain } from 'electron';
import path from 'path';
import { fileURLToPath } from 'url';
import { startServer } from '../server.js';

const dirname = path.dirname(fileURLToPath(import.meta.url));

let server = null;

async function createWindow() {
  const appPath = app.getAppPath();
  const distDir = path.join(appPath, 'dist');
  // the book lives next to the viewer folder (E:\Matan) by default; the user can
  // repoint it with the "Папка книги…" picker (persisted in electron settings)
  // or the MATAN_ROOT environment variable
  const savedRoot = app.settings.get('bookRoot');
  const root =
    process.env.MATAN_ROOT ||
    (typeof savedRoot === 'string' && savedRoot ? savedRoot : path.resolve(appPath, '..'));
  server = await startServer({ distDir, root });

  const win = new BrowserWindow({
    width: 1400,
    height: 900,
    minWidth: 1000,
    minHeight: 640,
    show: false,
    title: 'Matan Viewer',
    backgroundColor: '#f8fafc',
    webPreferences: {
      preload: path.join(dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  const send = (name) => win.webContents.send('shortcut', name);

  // folder picker: choose the book root (the folder containing book/contents.md)
  const pickRoot = async () => {
    const res = await dialog.showOpenDialog(win, {
      title: 'Папка книги',
      buttonLabel: 'Выбрать',
      properties: ['openDirectory'],
    });
    if (res.canceled || res.filePaths.length === 0) return null;
    const chosen = res.filePaths[0];
    server.setRoot(chosen);
    app.settings.set('bookRoot', chosen);
    // tell the renderer to reload the TOC from the new root
    win.webContents.send('shortcut', 'root-changed');
    return chosen;
  };
  ipcMain.handle('choose-book-root', () => pickRoot());

  Menu.setApplicationMenu(
    Menu.buildFromTemplate([
      {
        label: 'Файл',
        submenu: [
          { label: 'Сохранить файл', accelerator: 'CmdOrCtrl+S', click: () => send('save') },
          { label: 'Открыть оглавление', accelerator: 'CmdOrCtrl+O', click: () => send('contents') },
          { type: 'separator' },
          { label: 'Папка книги…', click: () => void pickRoot() },
          { type: 'separator' },
          { role: 'quit', label: 'Выход' },
        ],
      },
      {
        label: 'Правка',
        submenu: [
          { role: 'undo' },
          { role: 'redo' },
          { type: 'separator' },
          { role: 'cut' },
          { role: 'copy' },
          { role: 'paste' },
          { role: 'delete' },
          { type: 'separator' },
          { role: 'selectAll' },
        ],
      },
      {
        label: 'Вид',
        submenu: [
          { label: 'Увеличить текст', accelerator: 'CmdOrCtrl+Plus', click: () => send('zoom-in') },
          { label: 'Уменьшить текст', accelerator: 'CmdOrCtrl+-', click: () => send('zoom-out') },
          { label: 'Сбросить масштаб', accelerator: 'CmdOrCtrl+0', click: () => send('zoom-reset') },
          { type: 'separator' },
          { role: 'reload', label: 'Обновить' },
          { role: 'toggleDevTools', label: 'DevTools' },
        ],
      },
      {
        label: 'Настройки',
        submenu: [{ label: 'Тема и палитра…', click: () => send('settings') }],
      },
    ])
  );

  win.loadURL(`http://127.0.0.1:${server.port}`);
  win.once('ready-to-show', () => win.show());
}

app.setName('Matan Viewer');
if (!app.requestSingleInstanceLock()) {
  app.quit();
} else {
  app.on('second-instance', () => {
    const win = BrowserWindow.getAllWindows()[0];
    if (win) {
      if (win.isMinimized()) win.restore();
      win.focus();
    }
  });
  app.whenReady().then(createWindow);
  app.on('window-all-closed', () => app.quit());
}
