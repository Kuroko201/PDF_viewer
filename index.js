const electron = require("electron");
const app = electron.app;
const Window = electron.BrowserView;
const path = require("path");
const url = require("url");
const Menu = electron.Menu;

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
  Menu.setApplicationMenu(null)
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  })

})

app.on('window-all-closed', ()=>{
    if(process.platform != 'darwin'){
        app.quit();
    }
})