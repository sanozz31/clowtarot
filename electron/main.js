const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("node:path");
const fs = require("node:fs/promises");

const appName = "今日库洛牌";

function createWindow() {
  const window = new BrowserWindow({
    width: 1280,
    height: 820,
    minWidth: 980,
    minHeight: 680,
    title: appName,
    icon: path.join(__dirname, "..", "assets", "icon.png"),
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false
    }
  });

  window.loadFile(path.join(__dirname, "..", "index.html"));
}

ipcMain.handle("records:saveMarkdown", async (_event, { fileName, markdown }) => {
  if (!fileName || !markdown) {
    throw new Error("Missing markdown record data");
  }

  const safeFileName = String(fileName).replace(/[\\/:*?"<>|]/g, "-");
  const recordsDir = path.join(app.getPath("documents"), appName, "records");
  await fs.mkdir(recordsDir, { recursive: true });

  const filePath = path.join(recordsDir, safeFileName);
  await fs.writeFile(filePath, markdown, "utf8");
  return { filePath };
});

app.whenReady().then(() => {
  app.setName(appName);
  createWindow();

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
