const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('zieDesktop', {
  saveProject: (data) => ipcRenderer.invoke('save-project', data),
  openProject: () => ipcRenderer.invoke('open-project'),
  isDesktop: true
});