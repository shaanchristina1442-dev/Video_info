const electron = require('electron');
const ffmpeg = require('fluent-ffmpeg');
const ffprobePath = require('ffprobe-static').path;
const { app, BrowserWindow, ipcMain } = electron;
const remote = require('@electron/remote/main');

ffmpeg.setFfprobePath(ffprobePath);
console.log("ffprobe path:", ffprobePath);

remote.initialize();

app.on('ready', function(){
    const mainWindow = new BrowserWindow({
        height: 800,
        width: 1000,
        webPreferences: {
            nodeIntegration: true,
            contextIsolation: false
        }
    });
    remote.enable(mainWindow.webContents);
    mainWindow.loadURL(`file://${__dirname}/index.html`);
});

ipcMain.on('video:submit', (event, path) => {
    ffmpeg.ffprobe(path, (err, metadata) => {
        if (err) {
            console.log("ffprobe error: ", err.message);
            return;
        }
        const duration = metadata.format.duration;
        console.log("Video duration is ", duration);
        event.reply('video:durationAnalyzed', duration);
    });
});