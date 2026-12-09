const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./main-Z7BP2CpZ.js","./rolldown-runtime-CaJFP20m.js","./api-VCrl6gdc.js","./vendor-axios-ByofXV4D.js","./get-BYJThYXN.js","./vendor-vue-core-BWdFOYbH.js","./src-BHI45iAP.js","./reportError-CbbPP0ts.js","./vendor-zod-DJznGzG2.js","./toastStore-PdiVr2WE.js","./i18n-Cn5EEVxZ.js","./vendor-i18n-Ax9tlxLp.js","./preload-helper-FdQ7vPQY.js","./formatUtil-BqHWqhxb.js","./commands-BV55imw-.js","./main-D8XjhJP8.js","./nodeDefs-jZlleJZ3.js","./settings-D7B-8DWK.js","./litegraph-Bvj9WUqe.js","./vendor-markdown-DTzIGW6W.js","./useFeatureFlags-Du65MoIX.js","./vendor-yjs-BoLd7eMu.js","./colorUtil-MhA7ESio.js","./isEqual-B6BsMSSO.js","./isPlainObject-QWg9GD-c.js","./cloneDeep-DbsT4fSS.js","./isEqualsSameValueZero-1q7vZmgH.js","./isObject-DGJ6d2Px.js","./vendor-reka-ui-DqwK0Pos.js","./TooltipProvider-D4ADhUxM.js","./src-CRNdkwpF.js","./litegraphUtil-D3eM2Ec9.js","./dialogService-BB1XGQtq.js","./iteratee-JBYlw8-0.js","./Button-BebKufe_.js","./settingStore-B9EEb4F6.js","./dialogStore-Crqspivj.js","./useCopyToClipboard-BXVgXxwt.js","./appInstance-CKOGj5wY.js","./systemStatsStore-BymNiDHb.js","./Input-Dh553WsP.js","./inputSpecInterpreter-EPIf0qmS.js","./authStore-CII6gxnE.js","./workspaceStore-YeJGB4Y-.js","./downloadUtil-ZplH1xVc.js","./errorUtil-x3P4JtrD.js","./useErrorHandling-C4zVs8EY.js","./utils-DJvwxoEp.js","./utils-CEbwBbc-.js","./nodeDefStore-2ihy5ObI.js","./vendor-vueuse-ZGGObJW7.js","./markdownRendererUtil-rj3A_81O.js","./commandStore-BuvMTUGP.js","./groupBy-mKR0PMuP.js","./executionErrorStore-BGMIGOVV.js","./canvasStore-BtTGkL8n.js","./graphLoadState-Cl0o-nKj.js","./sidebarTabStore-CmzNge1E.js","./stripUnsafeNodeNameCharacters-aEk7tG03.js","./litegraphService-CUW8oCBs.js","./nodeOutputStore-DDhoD-Ub.js","./resultItemUrl-C-QXQ3ZS.js","./hdrFormatUtil-CXlb0_Yz.js","./cloudPreviewUtil-D3eiWDbH.js","./createAnnotatedPath-Di0BN_kA.js","./mediaUploadUtil-DgsimqcQ.js","./debounce-CY34XcKM.js","./debounce-B1cxEjyf.js","./camelCase-Df3XvU_r.js","./deburr-Dbgg1RpO.js","./layerEditorDialogKey-DsguPwOs.js","./executionStore-DpbCDPoY.js","./subgraphNavigationStore-IzltDHOx.js","./quick-lru-BBhMo6vu.js","./modalUtil-CVqBSKEP.js","./useCurrentUser-BZzuPl41.js","./extensionStore-3DhdRtq-.js","./useChainCallback-BNpYOTY5.js","./controlWidget-DYWglQE9.js","./Badge-CIGBMB-A.js","./usePopoverSizing-6veJRPa5.js","./assetsStore-Upxuquzj.js","./metadata-YMoBr7vu.js","./domWidget-RqaXlufG.js","./widgetValue-DnnYEPAm.js","./lightsValue-CFUPriGl.js","./clamp-CAc31wBR.js","./linkedConcatSlots-B3D0JX5Z.js","./pngEncodeUtil-uT58fHsM.js","./resolveWidgetValueAsset-CjTqv_2i.js","./userStore-9BVsauux.js","./ui-B19rqP2v.js","./nodeAddSource-CG7Yeb_q.js","./DialogPortal-D6l5bq2J.js","./DialogClose-ABdjItxK.js","./app-D4xMuc1h.js","./desktopHostSession-BmsAkAmv.js","./embeddedChatNode-B5M3D7K5.js","./keybindingService-BezvRPlf.js","./vintageClipboard-C2t4gamU.js","./constants-BorLrna2.js","./Load3dUtils-B8hNqcqX.js","./uploadTempFile-Bdy6trky.js","./envUtil-CrsvLcD0.js","./main-CDKKY9vV.css","./reportError-C6g_BWgo.js"])))=>i.map(i=>d[i]);
import "./rolldown-runtime-CaJFP20m.js";
import { t as __vitePreload } from "./preload-helper-FdQ7vPQY.js";
// \0vite/modulepreload-polyfill.js
(function polyfill() {
	const relList = document.createElement("link").relList;
	if (relList && relList.supports && relList.supports("modulepreload")) return;
	for (const link of document.querySelectorAll("link[rel=\"modulepreload\"]")) processPreload(link);
	new MutationObserver((mutations) => {
		for (const mutation of mutations) {
			if (mutation.type !== "childList") continue;
			for (const node of mutation.addedNodes) if (node.tagName === "LINK" && node.rel === "modulepreload") processPreload(node);
		}
	}).observe(document, {
		childList: true,
		subtree: true
	});
	function getFetchOpts(link) {
		const fetchOpts = {};
		if (link.integrity) fetchOpts.integrity = link.integrity;
		if (link.referrerPolicy) fetchOpts.referrerPolicy = link.referrerPolicy;
		if (link.crossOrigin === "use-credentials") fetchOpts.credentials = "include";
		else if (link.crossOrigin === "anonymous") fetchOpts.credentials = "omit";
		else fetchOpts.credentials = "same-origin";
		return fetchOpts;
	}
	function processPreload(link) {
		if (link.ep) return;
		link.ep = true;
		const fetchOpts = getFetchOpts(link);
		fetch(link.href, fetchOpts);
	}
})();
// src/bootstrap.ts
try {
	await __vitePreload(() => import("./main-Z7BP2CpZ.js"), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104]), import.meta.url);
} catch (error) {
	try {
		const { reportError } = await __vitePreload(async () => {
			const { reportError } = await import("./reportError-C6g_BWgo.js");
			return { reportError };
		}, __vite__mapDeps([105,7,1]), import.meta.url);
		reportError(error, {
			errorType: "failure_initializing_app",
			surface: "platform"
		});
	} catch (reporterFailure) {
		console.error("[bootstrap] failed to report app initialization failure", error, reporterFailure);
	}
}
