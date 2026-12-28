const { app, BrowserWindow, ipcMain, shell } = require('electron');
const path = require('path');
const fs = require('fs');

const BRAIN_DIR = path.join(__dirname, 'brain');
const LEDGER_PATH = path.join(BRAIN_DIR, 'locked_ledger', 'source_of_truth.json');
const WM_PATH = path.join(BRAIN_DIR, 'working_memory.json');
const AUDIT_PATH = path.join(BRAIN_DIR, 'audit_log.json');

function ensureFiles() {
  fs.mkdirSync(path.join(BRAIN_DIR, 'locked_ledger'), { recursive: true });
  if (!fs.existsSync(LEDGER_PATH)) {
    fs.writeFileSync(LEDGER_PATH, JSON.stringify({
      schema: 'hanuos.source_of_truth.v1',
      owner: 'Hanuma',
      updated: new Date().toISOString().slice(0, 10),
      facts: []
    }, null, 2));
  }
  if (!fs.existsSync(WM_PATH)) fs.writeFileSync(WM_PATH, '[]');
  if (!fs.existsSync(AUDIT_PATH)) fs.writeFileSync(AUDIT_PATH, '[]');
}

function createWindow() {
  ensureFiles();
  const win = new BrowserWindow({
    width: 1520,
    height: 960,
    minWidth: 1024,
    minHeight: 700,
    backgroundColor: '#060f14',
    title: 'HanuOS v1.0 — Command Center',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      webviewTag: true
    }
  });

  win.webContents.on('did-attach-webview', (_event, webContents) => {
    webContents.setWindowOpenHandler(({ url }) => {
      const authHosts = ['accounts.google.com', 'appleid.apple.com', 'login.microsoftonline.com', 'auth0.com', 'x.com', 'twitter.com', 'accounts.x.ai', 'auth.openai.com', 'claude.ai'];
      try {
        const host = new URL(url).hostname;
        if (authHosts.some(h => host === h || host.endsWith('.' + h))) return { action: 'allow' };
      } catch (e) {}
      shell.openExternal(url);
      return { action: 'deny' };
    });
  });

  win.loadFile('index.html');
}

ipcMain.handle('brain:read', () => {
  ensureFiles();
  return {
    ledger: JSON.parse(fs.readFileSync(LEDGER_PATH, 'utf8')),
    workingMemory: JSON.parse(fs.readFileSync(WM_PATH, 'utf8')),
    auditLog: JSON.parse(fs.readFileSync(AUDIT_PATH, 'utf8'))
  };
});

ipcMain.handle('brain:addWorkingMemory', (_e, item) => {
  ensureFiles();
  const wm = JSON.parse(fs.readFileSync(WM_PATH, 'utf8'));
  wm.unshift(item);
  fs.writeFileSync(WM_PATH, JSON.stringify(wm, null, 2));
  return wm;
});

ipcMain.handle('brain:promoteFact', (_e, factObj) => {
  ensureFiles();
  const ledger = JSON.parse(fs.readFileSync(LEDGER_PATH, 'utf8'));
  ledger.facts.unshift(factObj);
  ledger.updated = new Date().toISOString().slice(0, 10);
  fs.writeFileSync(LEDGER_PATH, JSON.stringify(ledger, null, 2));
  return ledger;
});

ipcMain.handle('brain:openFolder', () => {
  shell.openPath(BRAIN_DIR);
  return true;
});

app.whenReady().then(createWindow);
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
