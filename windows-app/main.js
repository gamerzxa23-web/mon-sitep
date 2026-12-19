const { app, BrowserWindow, dialog, ipcMain } = require('electron');
const path = require('node:path');
const fs = require('node:fs/promises');

function createWindow() {
  const win = new BrowserWindow({
    width: 1440, height: 920, minWidth: 980, minHeight: 650,
    backgroundColor: '#090a0f',
    title: 'Lyrics Studio',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });
  win.loadFile('index.html');
}
app.whenReady().then(() => {
  createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});
app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
ipcMain.handle('save-project', async (_event, data) => {
  const result = await dialog.showSaveDialog({ title: 'Enregistrer le projet', defaultPath: 'Mon projet Lyrics Studio.json', filters: [{ name: 'Projet Lyrics Studio', extensions: ['json'] }] });
  if (result.canceled || !result.filePath) return { canceled: true };
  await fs.writeFile(result.filePath, JSON.stringify(data, null, 2), 'utf8');
  return { canceled: false, filePath: result.filePath };
});
ipcMain.handle('open-project', async () => {
  const result = await dialog.showOpenDialog({ properties: ['openFile'], filters: [{ name: 'Projet Lyrics Studio', extensions: ['json'] }] });
  if (result.canceled || !result.filePaths[0]) return null;
  return JSON.parse(await fs.readFile(result.filePaths[0], 'utf8'));
});