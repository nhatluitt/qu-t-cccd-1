const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      nodeIntegration: true
    }
  });

  // Thay đổi dòng loadFile thành thế này:
  const indexPath = path.join(__dirname, 'dist', 'index.html');
  console.log("Loading file from:", indexPath); // Để debug
  // Thay đổi đường dẫn để khớp với thư mục 'app' mà electron-builder tạo ra
win.loadFile(path.join(__dirname, 'app', 'dist', 'index.html'));

}

app.whenReady().then(createWindow);