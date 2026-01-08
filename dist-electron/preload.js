import { contextBridge } from 'electron';
contextBridge.exposeInMainWorld('electronAPI', {
// Add API functions here
});
//# sourceMappingURL=preload.js.map