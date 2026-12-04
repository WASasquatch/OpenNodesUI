import "./rolldown-runtime-CaJFP20m.js";
import { x as useWorkflowStore } from "./litegraphUtil-CigenSCH.js";
// src/extensions/core/load3d/recordModelChange.ts
function recordModelChange() {
	useWorkflowStore().activeWorkflow?.changeTracker.captureCanvasState();
}
window.comfyAPI = window.comfyAPI || {};
window.comfyAPI.recordModelChange = window.comfyAPI.recordModelChange || {};
window.comfyAPI.recordModelChange.recordModelChange = recordModelChange;
export { recordModelChange as t };
