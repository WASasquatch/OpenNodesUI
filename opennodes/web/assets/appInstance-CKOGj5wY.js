import "./rolldown-runtime-CaJFP20m.js";
// src/scripts/appRegistry.ts
var instance;
function registerApp(app) {
	instance = app;
}
function useApp() {
	if (!instance) throw new Error("ComfyApp accessed before registerApp");
	return instance;
}
window.comfyAPI = window.comfyAPI || {};
window.comfyAPI.appRegistry = window.comfyAPI.appRegistry || {};
window.comfyAPI.appRegistry.registerApp = registerApp;
window.comfyAPI.appRegistry.useApp = useApp;
export { useApp as n, registerApp as t };
