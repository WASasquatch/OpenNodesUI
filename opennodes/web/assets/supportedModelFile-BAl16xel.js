import "./rolldown-runtime-CaJFP20m.js";
import { r as SUPPORTED_EXTENSIONS } from "./constants-BorLrna2.js";
// src/extensions/core/load3d/supportedModelFile.ts
function isSupportedModelFilename(filename) {
	const name = filename.toLowerCase();
	return SUPPORTED_EXTENSIONS.has(name.slice(name.lastIndexOf(".")));
}
window.comfyAPI = window.comfyAPI || {};
window.comfyAPI.supportedModelFile = window.comfyAPI.supportedModelFile || {};
window.comfyAPI.supportedModelFile.isSupportedModelFilename = isSupportedModelFilename;
export { isSupportedModelFilename as t };
