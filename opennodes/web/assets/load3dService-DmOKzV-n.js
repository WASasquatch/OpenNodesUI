const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./useLoad3d-BLRNo05o.js","./useLoad3d-oO4o9GbF.js","./rolldown-runtime-CaJFP20m.js","./vendor-reka-ui-Bc6pe1Ln.js","./vendor-vue-core-BWdFOYbH.js","./isEqual-B6BsMSSO.js","./isPlainObject-QWg9GD-c.js","./cloneDeep-DbsT4fSS.js","./isEqualsSameValueZero-1q7vZmgH.js","./toastStore-DE_Q0bQx.js","./useChainCallback-BNpYOTY5.js","./Load3dUtils-B3szsk-C.js","./i18n-Bj42D5re.js","./vendor-i18n-Ax9tlxLp.js","./preload-helper-FdQ7vPQY.js","./formatUtil-BqHWqhxb.js","./commands-BV55imw-.js","./main-Bxk5RA_H.js","./nodeDefs-jZlleJZ3.js","./settings-CnUHHQuw.js","./api-3l3dXxIm.js","./vendor-axios-ByofXV4D.js","./get-BYJThYXN.js","./src-BHI45iAP.js","./vendor-zod-DJznGzG2.js","./appInstance-DSTXvDjX.js","./useFeatureFlags-xRLZla2y.js","./vendor-yjs-BoLd7eMu.js","./uploadTempFile-Dys1IwzU.js","./errorUtil-x3P4JtrD.js","./load3dInstances-DAI9l-x1.js","./vendor-three-ClfngFdR.js","./constants-BorLrna2.js","./reportLoadModelOutcome-BNXEgEEV.js","./ViewHelperManager-B-hlp1DG.js","./settingStore-BCIEGMT2.js","./load3dHost-DSvrWtaM.js","./nodeTypes-DlxOIf1f.js","./recordModelChange-BpPfBisj.js","./litegraphUtil--WPSglqj.js","./dialogService-BtzGoAlB.js","./iteratee-JBYlw8-0.js","./isObject-DGJ6d2Px.js","./Button-Bvo9i84s.js","./src-CRNdkwpF.js","./dialogStore-Crqspivj.js","./useCopyToClipboard-tYUG2xur.js","./systemStatsStore-CXgUlhbs.js","./Input-Dh553WsP.js","./litegraph-BUU4Q8EM.js","./vendor-markdown-DTzIGW6W.js","./colorUtil-MhA7ESio.js","./inputSpecInterpreter-DX1IxEOT.js","./assetPreviewUtil-D99MET-b.js","./assetsStore-CWPB0yGE.js","./metadata-YMoBr7vu.js","./quick-lru-BBhMo6vu.js","./resultItemUrl-BEhKpdmk.js","./hdrFormatUtil-BapSGGwj.js","./cloudPreviewUtil-D3eiWDbH.js","./createAnnotatedPath-Di0BN_kA.js","./nodeDefStore-DAS6TJek.js","./vendor-vueuse-Ci8a59n_.js","./canvasStore-BWtg4EwE.js","./useLoad3dViewer-BMsPGFMk.js","./useLoad3dViewer-DOTcaws0.js"])))=>i.map(i=>d[i]);
import "./rolldown-runtime-CaJFP20m.js";
import { It as toRaw } from "./vendor-vue-core-BWdFOYbH.js";
import { r as getNodeToLoad3dMapSync, s as removeLoad3d, t as cacheNodeToLoad3dMap } from "./load3dInstances-DAI9l-x1.js";
import { t as __vitePreload } from "./preload-helper-FdQ7vPQY.js";
// src/extensions/core/load3d/services/load3dService.ts
/**
* Load3D Service - provides access to Load3D instances
*
* This service uses lazy imports to avoid pulling THREE.js into the main bundle.
* The nodeToLoad3dMap is accessed lazily - it will only be available after
* the load3d extension has been loaded.
*/
var cachedUseLoad3dViewer = null;
async function loadNodeToLoad3dMap() {
	const cached = getNodeToLoad3dMapSync();
	if (cached) return cached;
	const module = await __vitePreload(() => import("./useLoad3d-BLRNo05o.js"), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63]), import.meta.url);
	cacheNodeToLoad3dMap(module.nodeToLoad3dMap);
	return module.nodeToLoad3dMap;
}
async function loadUseLoad3dViewer() {
	if (!cachedUseLoad3dViewer) cachedUseLoad3dViewer = (await __vitePreload(() => import("./useLoad3dViewer-BMsPGFMk.js"), __vite__mapDeps([64,65,2,4,56,11,12,13,14,15,16,17,18,19,9,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,7,3,36,37,53,54,49,50,51,5,6,8,42,55,57,58,59,60,52,61,62]), import.meta.url)).useLoad3dViewer;
	return cachedUseLoad3dViewer;
}
var viewerInstances = /* @__PURE__ */ new Map();
var Load3dService = class Load3dService {
	static instance;
	constructor() {}
	static getInstance() {
		if (!Load3dService.instance) Load3dService.instance = new Load3dService();
		return Load3dService.instance;
	}
	/**
	* Get Load3d instance for a node (synchronous).
	* Returns null if the load3d module hasn't been loaded yet.
	*/
	getLoad3d(node) {
		const rawNode = toRaw(node);
		const map = getNodeToLoad3dMapSync();
		if (!map) return null;
		return map.get(rawNode) || null;
	}
	/**
	* Get Load3d instance for a node (async, loads module if needed).
	*/
	async getLoad3dAsync(node) {
		const rawNode = toRaw(node);
		return (await loadNodeToLoad3dMap()).get(rawNode) || null;
	}
	clear() {
		const map = getNodeToLoad3dMapSync();
		if (!map) return;
		for (const [node] of map) removeLoad3d(node);
	}
	/**
	* Get or create viewer (async, loads module if needed).
	* Use this for initial viewer creation.
	*/
	async getOrCreateViewer(node) {
		const nodeId = node.id;
		if (!viewerInstances.has(nodeId)) {
			const useLoad3dViewer = await loadUseLoad3dViewer();
			viewerInstances.set(nodeId, useLoad3dViewer(node));
		}
		return viewerInstances.get(nodeId);
	}
	/**
	* Get or create viewer (sync version).
	* Only works after useLoad3dViewer has been loaded.
	* Returns null if module not yet loaded - use async version instead.
	*/
	getOrCreateViewerSync(node, useLoad3dViewer) {
		const nodeId = node.id;
		if (!viewerInstances.has(nodeId)) viewerInstances.set(nodeId, useLoad3dViewer(node));
		return viewerInstances.get(nodeId);
	}
	removeViewer(node) {
		const nodeId = node.id;
		const viewer = viewerInstances.get(nodeId);
		if (viewer) viewer.cleanup();
		viewerInstances.delete(nodeId);
	}
	async handleViewerClose(node) {
		const viewer = await useLoad3dService().getOrCreateViewer(node);
		if (!viewer) return;
		if (viewer.needApplyChanges.value) {
			await viewer.applyChanges();
			const load3DNode = node;
			if (load3DNode.syncLoad3dConfig) load3DNode.syncLoad3dConfig();
		}
		useLoad3dService().removeViewer(node);
	}
};
var useLoad3dService = () => {
	return Load3dService.getInstance();
};
window.comfyAPI = window.comfyAPI || {};
window.comfyAPI.load3dService = window.comfyAPI.load3dService || {};
window.comfyAPI.load3dService.useLoad3dService = useLoad3dService;
export { useLoad3dService as t };
