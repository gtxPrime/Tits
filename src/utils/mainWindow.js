const { BrowserWindow } = require('electron');

// The app owns more than one BrowserWindow (e.g. the full-screen pulse overlay), and
// BrowserWindow.getAllWindows() lists the newest first, so "windows[0]" is not the
// main window. Everything aimed at the main UI must go through getMainWindow().
let mainWindow = null;

function setMainWindow(win) {
    mainWindow = win || null;
}

function getMainWindow() {
    if (mainWindow && !mainWindow.isDestroyed()) {
        return mainWindow;
    }
    // Fallback: the main window is created first, so it has the lowest id.
    const windows = BrowserWindow.getAllWindows().filter(w => !w.isDestroyed());
    if (windows.length === 0) return null;
    return windows.reduce((oldest, w) => (w.id < oldest.id ? w : oldest));
}

function sendToMainWindow(channel, data) {
    const win = getMainWindow();
    if (win && !win.webContents.isDestroyed()) {
        win.webContents.send(channel, data);
    }
}

module.exports = { setMainWindow, getMainWindow, sendToMainWindow };
