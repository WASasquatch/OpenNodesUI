import "./rolldown-runtime-CaJFP20m.js";
import { nn as assert } from "./useFeatureFlags-D0qcVatK.js";
// src/scripts/appRegistry.ts
var instance;
function registerApp(app) {
	instance = app;
}
function useApp() {
	assert(instance, "ComfyApp accessed before registerApp");
	return instance;
}
window.comfyAPI = window.comfyAPI || {};
window.comfyAPI.appRegistry = window.comfyAPI.appRegistry || {};
window.comfyAPI.appRegistry.registerApp = registerApp;
window.comfyAPI.appRegistry.useApp = useApp;
export { useApp as n, registerApp as t };
