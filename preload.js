const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('hanuBrain', {
  read: () => ipcRenderer.invoke('brain:read'),
  addWorkingMemory: (item) => ipcRenderer.invoke('brain:addWorkingMemory', item),
  promoteFact: (factObj) => ipcRenderer.invoke('brain:promoteFact', factObj),
  openFolder: () => ipcRenderer.invoke('brain:openFolder'),
  commitBrain: (message) => ipcRenderer.invoke('brain:commit', message)
});
