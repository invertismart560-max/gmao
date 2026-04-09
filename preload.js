const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
    guardarArchivo: (datos) => ipcRenderer.invoke('guardar-archivo', datos),
    abrirArchivo: () => ipcRenderer.invoke('abrir-archivo'),
    getVersion: () => '1.0.0',
    getPlataforma: () => process.platform
});