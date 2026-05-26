/* Electron 主进程：开窗加载本地的 红柳平台.html */
const { app, BrowserWindow, Menu, shell } = require('electron');
const path = require('path');

let mainWindow = null;

function createWindow() {
    mainWindow = new BrowserWindow({
        width: 1440,
        height: 900,
        minWidth: 1024,
        minHeight: 700,
        title: '红柳民族团结进步教育工作室',
        backgroundColor: '#0a1628',
        icon: path.join(__dirname, '..', 'icons', 'icon.ico'),
        autoHideMenuBar: true,
        webPreferences: {
            contextIsolation: true,
            nodeIntegration: false,
            webSecurity: true
        }
    });

    Menu.setApplicationMenu(null);

    mainWindow.loadFile(path.join(__dirname, '..', '红柳平台.html'));

    // 外链跳浏览器
    mainWindow.webContents.setWindowOpenHandler(({ url }) => {
        if (/^https?:\/\//i.test(url)) {
            shell.openExternal(url);
            return { action: 'deny' };
        }
        return { action: 'allow' };
    });

    mainWindow.webContents.on('will-navigate', (e, url) => {
        if (/^https?:\/\//i.test(url)) {
            e.preventDefault();
            shell.openExternal(url);
        }
    });

    // 开发模式：F12 打开 DevTools
    mainWindow.webContents.on('before-input-event', (e, input) => {
        if (input.key === 'F12') {
            mainWindow.webContents.toggleDevTools();
        } else if (input.control && input.key.toLowerCase() === 'r') {
            mainWindow.reload();
        }
    });
}

app.whenReady().then(() => {
    createWindow();
    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) createWindow();
    });
});

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit();
});
