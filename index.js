const electron = require('electron');
const {app, BrowserWindow} = electron;
// const app = electron.app;

app.on('ready', function(){
    // console.log("App is now ready");
    const mainWindow = BrowserWindow({});
    mainWindow.loadUrl(`file://${__dirname}/index.html`)
});


