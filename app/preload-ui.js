const { contextBridge, ipcRenderer } = require('electron');
if (location.protocol === 'file:') contextBridge.exposeInMainWorld('egy', { send: m => ipcRenderer.send('ui', m), on: f => ipcRenderer.on('st', (e, s) => f(s)) });
