/**
 * Letras Quietas — Electron Main Process
 * 
 * Fix: Node.js resolves require('electron') to node_modules/electron/index.js
 * (which exports the binary path) instead of Electron's internal module.
 * We fix this by patching Module._resolveFilename to intercept 'electron' requests.
 */

const Module = require('module');
const path = require('path');

// Patch Node's module resolution to properly resolve 'electron'
// when running inside the Electron process
const originalResolveFilename = Module._resolveFilename;
Module._resolveFilename = function (request, parent, isMain, options) {
  if (request === 'electron') {
    // Check if we're inside Electron by looking for the internal binding
    try {
      // Electron's internal module is available through a special hook
      // in the 'electron' binary. We need to bypass node_modules resolution.
      const electronPath = path.join(
        path.dirname(process.execPath),
        'resources',
        'electron.asar',
        'browser',
        'api',
        'exports',
        'electron.js'
      );
      return electronPath;
    } catch (e) {
      // Fallback to default resolution
    }
  }
  return originalResolveFilename.call(this, request, parent, isMain, options);
};

const { app, BrowserWindow, Menu, shell } = require('electron');

let mainWindow = null;

function createWindow() {
  Menu.setApplicationMenu(null);

  mainWindow = new BrowserWindow({
    width: 960,
    height: 720,
    minWidth: 640,
    minHeight: 520,
    title: 'Letras Quietas',
    icon: path.join(__dirname, 'public', 'icon.png'),
    backgroundColor: '#08080a',
    show: false,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
    },
    autoHideMenuBar: true,
  });

  const indexPath = path.join(__dirname, 'dist', 'index.html');
  mainWindow.loadFile(indexPath);

  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
  });

  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    shell.openExternal(url);
    return { action: 'deny' };
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  app.quit();
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});
