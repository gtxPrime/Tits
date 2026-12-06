if (require('electron-squirrel-startup')) {
    process.exit(0);
}

const { app, BrowserWindow, shell, ipcMain } = require('electron');

// Enable DevTools remote debugging port for diagnostic inspection
app.commandLine.appendSwitch('remote-debugging-port', '9222');
const { createWindow, updateGlobalShortcuts } = require('./utils/window');
const { setupGeminiIpcHandlers, stopMacOSAudioCapture, sendToRenderer } = require('./utils/gemini');
const { initTray, setTrayAnswer, destroyTray } = require('./utils/tray');
const { startClickHoldMonitor, stopClickHoldMonitor } = require('./utils/mouseTrigger');
const { solveCurrentExamQuestion } = require('./utils/examSolver');
const storage = require('./storage');
const debugLogger = require('./utils/debugLogger');
const remoteServer = require('./utils/remoteServer');

const geminiSessionRef = { current: null };
let mainWindow = null;

function createMainWindow() {
    mainWindow = createWindow(sendToRenderer, geminiSessionRef);
    require('./utils/mainWindow').setMainWindow(mainWindow);
    return mainWindow;
}

app.whenReady().then(async () => {
    // Initialize storage (checks version, resets if needed)
    storage.initializeStorage();

    try {
        debugLogger.init();
        debugLogger.info('App', 'TITS initialized and storage verified', { platform: process.platform, version: app.getVersion() });
    } catch (e) {
        console.error('Failed to initialize debug logger:', e);
    }

    // Trigger screen recording permission prompt on macOS if not already granted
    if (process.platform === 'darwin') {
        const { desktopCapturer } = require('electron');
        desktopCapturer.getSources({ types: ['screen'] }).catch(() => {});
    }

    createMainWindow();
    initTray(mainWindow, () => solveCurrentExamQuestion(mainWindow));
    try {
        const { initPulseWindow } = require('./utils/screenPulse');
        initPulseWindow();
    } catch (e) {
        console.warn('Failed to pre-initialize screen pulse window:', e);
    }

    try {
        setupGeminiIpcHandlers(geminiSessionRef);
    } catch (e) {
        console.error('Failed to setup Gemini IPC handlers:', e);
    }
    try {
        setupStorageIpcHandlers();
    } catch (e) {
        console.error('Failed to setup Storage IPC handlers:', e);
    }
    try {
        setupGeneralIpcHandlers();
    } catch (e) {
        console.error('Failed to setup General IPC handlers:', e);
    }
    try {
        setupExamIpcHandlers();
    } catch (e) {
        console.error('Failed to setup Exam IPC handlers:', e);
    }
    try {
        setupLogsIpcHandlers();
    } catch (e) {
        console.error('Failed to setup Logs IPC handlers:', e);
    }
    try {
        setupRemoteIpcHandlers();
    } catch (e) {
        console.error('Failed to setup Remote IPC handlers:', e);
    }
    try {
        require('./utils/readerIpc').setupReaderIpcHandlers();
    } catch (e) {
        console.error('Failed to setup Reader IPC handlers:', e);
    }
    try {
        require('./utils/chatIpc').setupChatIpcHandlers();
    } catch (e) {
        console.error('Failed to setup Chat IPC handlers:', e);
    }
});

app.on('window-all-closed', () => {
    stopMacOSAudioCapture();
    if (process.platform !== 'darwin') {
        app.quit();
    }
});

app.on('before-quit', () => {
    stopMacOSAudioCapture();
    stopClickHoldMonitor();
    try {
        const { destroyPulseWindow } = require('./utils/screenPulse');
        destroyPulseWindow();
    } catch (e) {}
    destroyTray();
    try {
        require('./utils/localai').closeLocalSession();
    } catch (e) {}
    try {
        remoteServer.stopServer();
    } catch (e) {}
});

app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
        createMainWindow();
    }
});

function setupStorageIpcHandlers() {
    // ============ CONFIG ============
    ipcMain.handle('storage:get-config', async () => {
        try {
            return { success: true, data: storage.getConfig() };
        } catch (error) {
            console.error('Error getting config:', error);
            return { success: false, error: error.message };
        }
    });

    ipcMain.handle('storage:set-config', async (event, config) => {
        try {
            storage.setConfig(config);
            return { success: true };
        } catch (error) {
            console.error('Error setting config:', error);
            return { success: false, error: error.message };
        }
    });

    ipcMain.handle('storage:update-config', async (event, key, value) => {
        try {
            storage.updateConfig(key, value);
            return { success: true };
        } catch (error) {
            console.error('Error updating config:', error);
            return { success: false, error: error.message };
        }
    });

    // ============ CREDENTIALS ============
    ipcMain.handle('storage:get-credentials', async () => {
        try {
            return { success: true, data: storage.getCredentials() };
        } catch (error) {
            console.error('Error getting credentials:', error);
            return { success: false, error: error.message };
        }
    });

    ipcMain.handle('storage:set-credentials', async (event, credentials) => {
        try {
            storage.setCredentials(credentials);
            return { success: true };
        } catch (error) {
            console.error('Error setting credentials:', error);
            return { success: false, error: error.message };
        }
    });

    ipcMain.handle('storage:get-api-key', async () => {
        try {
            return { success: true, data: storage.getApiKey() };
        } catch (error) {
            console.error('Error getting API key:', error);
            return { success: false, error: error.message };
        }
    });

    ipcMain.handle('storage:set-api-key', async (event, apiKey) => {
        try {
            storage.setApiKey(apiKey);
            return { success: true };
        } catch (error) {
            console.error('Error setting API key:', error);
            return { success: false, error: error.message };
        }
    });

    ipcMain.handle('storage:get-groq-api-key', async () => {
        try {
            return { success: true, data: storage.getGroqApiKey() };
        } catch (error) {
            console.error('Error getting Groq API key:', error);
            return { success: false, error: error.message };
        }
    });

    ipcMain.handle('storage:set-groq-api-key', async (event, groqApiKey) => {
        try {
            storage.setGroqApiKey(groqApiKey);
            return { success: true };
        } catch (error) {
            console.error('Error setting Groq API key:', error);
            return { success: false, error: error.message };
        }
    });

    // ============ PREFERENCES ============
    ipcMain.handle('storage:get-preferences', async () => {
        try {
            return { success: true, data: storage.getPreferences() };
        } catch (error) {
            console.error('Error getting preferences:', error);
            return { success: false, error: error.message };
        }
    });

    ipcMain.handle('storage:set-preferences', async (event, preferences) => {
        try {
            storage.setPreferences(preferences);
            if (preferences && typeof preferences.backgroundTransparency === 'number' && mainWindow && !mainWindow.isDestroyed()) {
                const val = Math.max(0.1, Math.min(1.0, preferences.backgroundTransparency));
                mainWindow.setOpacity(val);
            }
            return { success: true };
        } catch (error) {
            console.error('Error setting preferences:', error);
            return { success: false, error: error.message };
        }
    });

    ipcMain.handle('storage:update-preference', async (event, key, value) => {
        try {
            storage.updatePreference(key, value);
            if (key === 'backgroundTransparency' && mainWindow && !mainWindow.isDestroyed()) {
                const val = typeof value === 'number' ? Math.max(0.1, Math.min(1.0, value)) : 1.0;
                mainWindow.setOpacity(val);
            }
            return { success: true };
        } catch (error) {
            console.error('Error updating preference:', error);
            return { success: false, error: error.message };
        }
    });

    // ============ KEYBINDS ============
    ipcMain.handle('storage:get-keybinds', async () => {
        try {
            return { success: true, data: storage.getKeybinds() };
        } catch (error) {
            console.error('Error getting keybinds:', error);
            return { success: false, error: error.message };
        }
    });

    ipcMain.handle('storage:set-keybinds', async (event, keybinds) => {
        try {
            storage.setKeybinds(keybinds);
            if (mainWindow && !mainWindow.isDestroyed()) {
                updateGlobalShortcuts(keybinds, mainWindow, sendToRenderer, geminiSessionRef);
            }
            return { success: true };
        } catch (error) {
            console.error('Error setting keybinds:', error);
            return { success: false, error: error.message };
        }
    });

    // ============ HISTORY ============
    ipcMain.handle('storage:get-all-sessions', async () => {
        try {
            return { success: true, data: storage.getAllSessions() };
        } catch (error) {
            console.error('Error getting sessions:', error);
            return { success: false, error: error.message };
        }
    });

    ipcMain.handle('storage:get-session', async (event, sessionId) => {
        try {
            return { success: true, data: storage.getSession(sessionId) };
        } catch (error) {
            console.error('Error getting session:', error);
            return { success: false, error: error.message };
        }
    });

    ipcMain.handle('storage:save-session', async (event, sessionId, data) => {
        try {
            storage.saveSession(sessionId, data);
            return { success: true };
        } catch (error) {
            console.error('Error saving session:', error);
            return { success: false, error: error.message };
        }
    });

    ipcMain.handle('storage:delete-session', async (event, sessionId) => {
        try {
            storage.deleteSession(sessionId);
            return { success: true };
        } catch (error) {
            console.error('Error deleting session:', error);
            return { success: false, error: error.message };
        }
    });

    ipcMain.handle('storage:delete-all-sessions', async () => {
        try {
            storage.deleteAllSessions();
            return { success: true };
        } catch (error) {
            console.error('Error deleting all sessions:', error);
            return { success: false, error: error.message };
        }
    });

    // ============ LIMITS ============
    ipcMain.handle('storage:get-today-limits', async () => {
        try {
            return { success: true, data: storage.getTodayLimits() };
        } catch (error) {
            console.error('Error getting today limits:', error);
            return { success: false, error: error.message };
        }
    });

    ipcMain.handle('storage:get-model-usage', async (event, model) => {
        try {
            return { success: true, data: storage.getModelUsage(model) };
        } catch (error) {
            console.error('Error getting model usage:', error);
            return { success: false, error: error.message };
        }
    });

    ipcMain.handle('storage:get-all-model-usages', async () => {
        try {
            return { success: true, data: storage.getAllModelUsages() };
        } catch (error) {
            console.error('Error getting all model usages:', error);
            return { success: false, error: error.message };
        }
    });

    // ============ CLEAR ALL ============
    ipcMain.handle('storage:clear-all', async () => {
        try {
            storage.clearAllData();
            return { success: true };
        } catch (error) {
            console.error('Error clearing all data:', error);
            return { success: false, error: error.message };
        }
    });
}

function setupGeneralIpcHandlers() {
    ipcMain.handle('get-app-version', async () => {
        return app.getVersion();
    });

    ipcMain.handle('quit-application', async event => {
        try {
            stopMacOSAudioCapture();
            app.quit();
            return { success: true };
        } catch (error) {
            console.error('Error quitting application:', error);
            return { success: false, error: error.message };
        }
    });

    ipcMain.handle('open-external', async (event, url) => {
        try {
            await shell.openExternal(url);
            return { success: true };
        } catch (error) {
            console.error('Error opening external URL:', error);
            return { success: false, error: error.message };
        }
    });

    ipcMain.handle('toggle-click-through', () => {
        if (!mainWindow || mainWindow.isDestroyed()) return { success: false };
        // Toggle click through
        const isIgnored = mainWindow.isIgnoreMouseEvents ? !mainWindow.isIgnoreMouseEvents() : true;
        mainWindow.setIgnoreMouseEvents(isIgnored, { forward: true });
        mainWindow.webContents.send('click-through-toggled', isIgnored);
        return { success: true, isClickThrough: isIgnored };
    });

    // Debug logging from renderer
    ipcMain.on('log-message', (event, msg) => {
        console.log(msg);
        try {
            debugLogger.info('Renderer', typeof msg === 'string' ? msg : JSON.stringify(msg));
        } catch (e) {}
    });
}

function setupLogsIpcHandlers() {
    ipcMain.handle('logs:get-content', async () => {
        try {
            return { success: true, content: debugLogger.getLogContent(), path: debugLogger.getLogPath() };
        } catch (error) {
            return { success: false, error: error.message };
        }
    });

    ipcMain.handle('logs:get-path', async () => {
        try {
            return { success: true, path: debugLogger.getLogPath() };
        } catch (error) {
            return { success: false, error: error.message };
        }
    });

    ipcMain.handle('logs:copy-clipboard', async () => {
        try {
            return debugLogger.copyLogsToClipboard();
        } catch (error) {
            return { success: false, error: error.message };
        }
    });

    ipcMain.handle('logs:open-folder', async () => {
        try {
            return debugLogger.openLogInFolder();
        } catch (error) {
            return { success: false, error: error.message };
        }
    });

    ipcMain.handle('logs:export', async () => {
        try {
            return await debugLogger.exportLogs(mainWindow);
        } catch (error) {
            return { success: false, error: error.message };
        }
    });

    ipcMain.handle('logs:clear', async () => {
        try {
            return debugLogger.clearLogs();
        } catch (error) {
            return { success: false, error: error.message };
        }
    });
}

function setupExamIpcHandlers() {
    ipcMain.handle('exam:solve', async (event, options) => {
        try {
            return await solveCurrentExamQuestion(mainWindow, options);
        } catch (error) {
            console.error('Error in exam:solve IPC handler:', error);
            return { success: false, error: error.message };
        }
    });

    ipcMain.handle('exam:reset-solve-state', () => {
        try {
            const { resetSolveState } = require('./utils/examSolver');
            resetSolveState();
            return { success: true };
        } catch (e) {
            return { success: false, error: e.message };
        }
    });

    ipcMain.handle('exam:set-tray-answer', (event, letter, summary) => {
        setTrayAnswer(letter, summary);
        return { success: true };
    });

    ipcMain.handle('exam:clear-tray-answer', () => {
        setTrayAnswer(null);
        return { success: true };
    });

    ipcMain.handle('exam:update-mouse-trigger', (event, enabled, duration) => {
        if (enabled) {
            startClickHoldMonitor(duration || 5, () => {
                solveCurrentExamQuestion(mainWindow);
            });
        } else {
            stopClickHoldMonitor();
        }
        return { success: true };
    });

    ipcMain.handle('exam:trigger-screen-pulse', (event, count, color) => {
        const { triggerFullscreenPulse } = require('./utils/screenPulse');
        triggerFullscreenPulse(count || 2, color || '#facc15');
        return { success: true };
    });

    ipcMain.handle('exam:refresh-tray-icon', () => {
        const { refreshTrayIcon } = require('./utils/tray');
        refreshTrayIcon();
        return { success: true };
    });

    ipcMain.handle('exam:trigger-capslock-pulse', (event, count) => {
        const { pulseCapsLock } = require('./utils/capsLock');
        pulseCapsLock(count || 2, 180);
        return { success: true };
    });

    ipcMain.handle('exam:toggle-capslock', () => {
        const { toggleCapsLock } = require('./utils/capsLock');
        toggleCapsLock();
        return { success: true };
    });
}

function setupRemoteIpcHandlers() {
    ipcMain.handle('remote:start', async (event, port) => {
        try {
            const result = remoteServer.startServer(port || 59432);
            return { success: true, ...result };
        } catch (error) {
            console.error('Error starting remote server:', error);
            return { success: false, error: error.message };
        }
    });

    ipcMain.handle('remote:stop', async () => {
        try {
            remoteServer.stopServer();
            return { success: true };
        } catch (error) {
            console.error('Error stopping remote server:', error);
            return { success: false, error: error.message };
        }
    });

    ipcMain.handle('remote:status', async () => {
        try {
            return { success: true, ...remoteServer.getStatus() };
        } catch (error) {
            return { success: false, error: error.message };
        }
    });
}
