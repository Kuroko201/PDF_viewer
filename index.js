console.log("Hello Wolrd")
const electron = require("electron");
const app = electron.app;
const Window = electron.BrowserView;
const path = require("path");
const url = require("url");

let win;

function createWindow(){
    win = new electron.BrowserWindow();
    win.loadURL(url.format({
        pathname: path.join(__dirname, "front_end/index.html"),
        protocol: "file",
        slashes: true,
    }));

    win.on('closed', ()=>{
        win = null;

    })
}

app.whenReady().then(() => {
  createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })

})

app.on('window-all-closed', ()=>{
    if(process.platform != 'darwin'){
        app.quit();
    }
})