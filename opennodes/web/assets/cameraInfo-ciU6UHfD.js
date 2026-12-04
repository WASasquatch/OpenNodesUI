import "./rolldown-runtime-CaJFP20m.js";
import { Z as nextTick } from "./vendor-vue-core-BWdFOYbH.js";
// src/extensions/core/load3d/cameraInfo.ts
var cameraInfoExtension = {
	name: "Comfy.CreateCameraInfo",
	async nodeCreated(node) {
		if (node.constructor.comfyClass !== "CreateCameraInfo") return;
		const [oldWidth, oldHeight] = node.size;
		node.setSize([Math.max(oldWidth, 360), Math.max(oldHeight, 480)]);
		await nextTick();
	}
};
window.comfyAPI = window.comfyAPI || {};
window.comfyAPI.cameraInfo = window.comfyAPI.cameraInfo || {};
window.comfyAPI.cameraInfo.cameraInfoExtension = cameraInfoExtension;
export { cameraInfoExtension };
