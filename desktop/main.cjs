const path = require("node:path");
const fs = require("node:fs");
const { app, BrowserWindow, dialog, shell } = require("electron");

let mainWindow;

function getSiteDirectory() {
  // Packaged builds place the complete website in resources/site.
  // In development, use the repository root next to the desktop folder.
  return app.isPackaged
    ? path.join(process.resourcesPath, "site")
    : path.resolve(__dirname, "..");
}

async function createWindow() {
  const siteDirectory = getSiteDirectory();
  const indexFile = path.join(siteDirectory, "index.html");

  if (!fs.existsSync(indexFile)) {
    await dialog.showMessageBox({
      type: "error",
      title: "DELTARUNE MUSIC LIBRARY",
      message: "The music library files could not be found.",
      detail: `Expected the application page at:\n${indexFile}`
    });
    app.quit();
    return;
  }

  mainWindow = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 760,
    minHeight: 520,
    show: false,
    autoHideMenuBar: true,
    backgroundColor: "#080808",
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true,
      webSecurity: true
    }
  });

  // Keep the app window on its bundled local page. Open deliberate external
  // links in the user's default browser instead of navigating the app away.
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith("https://") || url.startsWith("http://")) {
      shell.openExternal(url);
    }
    return { action: "deny" };
  });

  mainWindow.webContents.on("will-navigate", (event, url) => {
    if (!url.startsWith("file://")) {
      event.preventDefault();
      if (url.startsWith("https://") || url.startsWith("http://")) {
        shell.openExternal(url);
      }
    }
  });

  mainWindow.once("ready-to-show", () => mainWindow.show());
  mainWindow.on("closed", () => {
    mainWindow = null;
  });

  await mainWindow.loadFile(indexFile);
}

app.whenReady().then(createWindow);

app.on("activate", () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});