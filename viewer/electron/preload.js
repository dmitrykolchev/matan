const { contextBridge, ipcRenderer } = require('electron');

// the shortcut listener is installed once, even if the viewer component
// reconnects (menu clicks arrive on this ipc channel and become DOM events)
let registered = false;

// menu shortcuts travel as document events; the renderer components listen on
// the document, no node integration is exposed
contextBridge.exposeInMainWorld('matanViewer', {
  onShortcut(callback) {
    if (!registered) {
      registered = true;
      ipcRenderer.on('shortcut', (_event, name) => {
        document.dispatchEvent(new CustomEvent('matan-shortcut', { detail: name }));
        if (callback) callback(name);
      });
    }
  },
  // folder picker in the main process; resolves to the chosen book root
  chooseBookRoot() {
    return ipcRenderer.invoke('choose-book-root');
  },
});
