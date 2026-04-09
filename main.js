const { app, BrowserWindow, ipcMain, dialog } = require('electron');
const path = require('path');
const fs = require('fs');

let mainWindow;

function createWindow() {
    console.log('>>> Creando ventana...'); // DEBUG
    
    mainWindow = new BrowserWindow({
        width: 1400,
        height: 900,
        minWidth: 1200,
        minHeight: 700,
        title: 'GMAO - Alcoholes del Caribe',
        icon: path.join(__dirname, 'src', 'assets', 'icon.png'),
        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true,
            preload: path.join(__dirname, 'preload.js')
        },
        show: true // ← CAMBIA A TRUE temporalmente
    });

    const htmlPath = path.join(__dirname, 'src', 'index.html');
    console.log('>>> Cargando:', htmlPath); // DEBUG

    mainWindow.loadFile(htmlPath);

    // Manejo de errores de carga
    mainWindow.webContents.on('did-fail-load', (event, errorCode, errorDescription) => {
        console.error('>>> ERROR al cargar:', errorCode, errorDescription);
    });

    mainWindow.once('ready-to-show', () => {
        console.log('>>> Ventana lista para mostrar'); // DEBUG
        mainWindow.show();
    });

    // Abrir DevTools automáticamente para ver errores
    mainWindow.webContents.openDevTools();

    mainWindow.on('closed', () => {
        console.log('>>> Ventana cerrada'); // DEBUG
        mainWindow = null;
    });
}

app.whenReady().then(() => {
    console.log('>>> App lista'); // DEBUG
    createWindow();

    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) {
            createWindow();
        }
    });
});

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});

// IPC handlers
ipcMain.handle('guardar-archivo', async (event, datos) => {
    const { filePath } = await dialog.showSaveDialog({
        defaultPath: 'respaldo_gmao.json',
        filters: [{ name: 'JSON', extensions: ['json'] }]
    });
    
    if (filePath) {
        fs.writeFileSync(filePath, datos);
        return { success: true, path: filePath };
    }
    return { success: false };
});

ipcMain.handle('abrir-archivo', async () => {
    const { filePaths } = await dialog.showOpenDialog({
        properties: ['openFile'],
        filters: [{ name: 'JSON', extensions: ['json'] }]
    });
    
    if (filePaths && filePaths.length > 0) {
        const contenido = fs.readFileSync(filePaths[0], 'utf-8');
        return { success: true, data: contenido, path: filePaths[0] };
    }
    return { success: false };
});