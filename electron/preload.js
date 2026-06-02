const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("clowTarotRecords", {
  saveMarkdownRecord(record) {
    return ipcRenderer.invoke("records:saveMarkdown", record);
  }
});
