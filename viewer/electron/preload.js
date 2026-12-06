const { contextBridge, ipcRenderer } = require('electron');

// menu shortcuts travel as document events; the renderer components listen on
// the document, no node integration is exposed
contextBridge.exposeInMainWorld('matanViewer', {
  onShortcut(callback) {
    ipcRenderer.on('shortcut', (_event, name) => {
      document.dispatchEvent(new CustomEvent('matan-shortcut', { detail: name }));
      if (callback) callback(name);
    });
  },
});
