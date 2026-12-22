
const { app, BrowserWindow } = require('electron');
const path = require('path');

const GAME_URL = 'https://kingdomwuaze.online/play.html';

let windows = [];

function createWindows() {
  for (let i = 0; i < 10; i++) {
    const win = new BrowserWindow({
      width: 380,
      height: 360,
      title: `KW 10 Akun - Akun ${i + 1}`,
      webPreferences: {
        partition: `persist:akun${i + 1}`,
        nodeIntegration: false,
        contextIsolation: true
      }
    });

    win.loadURL(GAME_URL);
    windows.push(win);
  }

  arrangeWindows();
}

function arrangeWindows() {
  const { screen } = require('electron');
  const display = screen.getPrimaryDisplay();
  const { width, height } = display.workAreaSize;

  const cols = 5;
  const rows = 2;
  const cellWidth = Math.floor(width / cols);
  const cellHeight = Math.floor(height / rows);

  windows.forEach((win, i) => {
    const col = i % cols;
    const row = Math.floor(i / cols);

    win.setBounds({
      x: col * cellWidth,
      y: row * cellHeight,
      width: cellWidth,
      height: cellHeight
    });
  });
}

app.whenReady().then(createWindows);

app.on('window-all-closed', () => {
  app.quit();
});
