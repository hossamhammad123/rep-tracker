const { contextBridge, ipcRenderer, webFrame } = require('electron');
if (location.origin === 'https://hossamhammad123.github.io' || location.hostname === 'localhost') {
  contextBridge.exposeInMainWorld('EGY_DESKTOP', { v: 2, wa: (ph, tx) => ipcRenderer.send('wa', ph, tx), show: () => ipcRenderer.send('show') });
  contextBridge.exposeInMainWorld('EGYAPP', { openAuth: u => ipcRenderer.send('auth', u) });   // same name as in our Android app
  webFrame.executeJavaScript('(()=>{const f=window.focus.bind(window);window.focus=()=>{f();try{EGY_DESKTOP.show()}catch(e){}}})()');   // a press on a notification brings the program to the front
}
