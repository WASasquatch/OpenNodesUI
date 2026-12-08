const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./main-m_7clnlD.js","./rolldown-runtime-CaJFP20m.js","./api-ByTAjD9x.js","./vendor-axios-ByofXV4D.js","./get-BYJThYXN.js","./vendor-vue-core-BWdFOYbH.js","./src-BHI45iAP.js","./reportError-CbbPP0ts.js","./vendor-zod-DJznGzG2.js","./toastStore-PdiVr2WE.js","./i18n-D-wnQe3a.js","./vendor-i18n-Ax9tlxLp.js","./preload-helper-FdQ7vPQY.js","./formatUtil-BqHWqhxb.js","./commands-BV55imw-.js","./main-BLGruW7P.js","./nodeDefs-jZlleJZ3.js","./settings-D7B-8DWK.js","./litegraph-DK44SwdX.js","./vendor-markdown-DTzIGW6W.js","./useFeatureFlags-51nF2dG-.js","./vendor-yjs-BoLd7eMu.js","./colorUtil-MhA7ESio.js","./isEqual-B6BsMSSO.js","./isPlainObject-QWg9GD-c.js","./cloneDeep-DbsT4fSS.js","./isEqualsSameValueZero-1q7vZmgH.js","./isObject-DGJ6d2Px.js","./vendor-reka-ui-DqwK0Pos.js","./TooltipProvider-B3qE7Jao.js","./src-CRNdkwpF.js","./litegraphUtil-PYJK0O9h.js","./dialogService-BFHd445t.js","./iteratee-JBYlw8-0.js","./Button-BebKufe_.js","./settingStore-BfUO5nKb.js","./dialogStore-Crqspivj.js","./useCopyToClipboard-Ce6NwBbU.js","./appInstance-CKOGj5wY.js","./systemStatsStore-x82oG2zx.js","./Input-Dh553WsP.js","./inputSpecInterpreter-EPIf0qmS.js","./authStore-CII6gxnE.js","./workspaceStore-CFKESrWG.js","./downloadUtil-D4N5f0Ac.js","./errorUtil-x3P4JtrD.js","./useErrorHandling-x1CWkV9S.js","./utils-C3fzqwf_.js","./utils-CEbwBbc-.js","./nodeDefStore-BRgsjVvC.js","./vendor-vueuse-ZGGObJW7.js","./markdownRendererUtil-rj3A_81O.js","./commandStore-BYm13gYq.js","./groupBy-mKR0PMuP.js","./executionErrorStore-Cy4eesk6.js","./canvasStore-Blp_uXWY.js","./graphLoadState-Cl0o-nKj.js","./sidebarTabStore-II-dtzay.js","./stripUnsafeNodeNameCharacters-BJIWvHx9.js","./litegraphService-B2nOu9vf.js","./nodeOutputStore-B2UNoyOk.js","./resultItemUrl-B8hhwy9p.js","./hdrFormatUtil-CcEhEgDn.js","./cloudPreviewUtil-D3eiWDbH.js","./createAnnotatedPath-Di0BN_kA.js","./mediaUploadUtil-DWv3cbdX.js","./debounce-CY34XcKM.js","./debounce-B1cxEjyf.js","./camelCase-Df3XvU_r.js","./deburr-Dbgg1RpO.js","./layerEditorDialogKey-DsguPwOs.js","./executionStore-y2UjFywE.js","./subgraphNavigationStore-Dcqu5iIr.js","./quick-lru-BBhMo6vu.js","./modalUtil-CVqBSKEP.js","./useCurrentUser-BZzuPl41.js","./extensionStore-ChjuTQ7C.js","./useChainCallback-BNpYOTY5.js","./controlWidget-DYWglQE9.js","./Badge-CIGBMB-A.js","./usePopoverSizing-6veJRPa5.js","./assetsStore-CH_wc7N5.js","./metadata-YMoBr7vu.js","./domWidget-BiCOYoNi.js","./widgetValue-DnnYEPAm.js","./lightsValue-CFUPriGl.js","./clamp-CAc31wBR.js","./linkedConcatSlots-DZjAu5aP.js","./pngEncodeUtil-uT58fHsM.js","./resolveWidgetValueAsset-D9Gbbt4t.js","./userStore-BpvfVlkr.js","./ui-CdHj5s0h.js","./nodeAddSource-CG7Yeb_q.js","./DialogPortal-D6l5bq2J.js","./DialogClose-ABdjItxK.js","./app-B2yqUrCD.js","./desktopHostSession-BmsAkAmv.js","./embeddedChatNode-DkVgz02V.js","./keybindingService-B23OiTnA.js","./vintageClipboard-DS5modpP.js","./constants-BorLrna2.js","./Load3dUtils-BnqMRaKe.js","./uploadTempFile-Cg2qlEo7.js","./envUtil-CrsvLcD0.js","./main-C7RPDxde.css","./reportError-C6g_BWgo.js"])))=>i.map(i=>d[i]);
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
	await __vitePreload(() => import("./main-m_7clnlD.js"), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104]), import.meta.url);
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
