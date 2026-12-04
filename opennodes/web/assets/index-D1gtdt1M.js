const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./main-JnNBtIp0.js","./rolldown-runtime-CaJFP20m.js","./api-DE-C0836.js","./vendor-axios-ByofXV4D.js","./get-BYJThYXN.js","./vendor-vue-core-BWdFOYbH.js","./src-BHI45iAP.js","./reportError-CbbPP0ts.js","./vendor-zod-DJznGzG2.js","./toastStore-PdiVr2WE.js","./i18n-B_N7DcLr.js","./vendor-i18n-Ax9tlxLp.js","./preload-helper-FdQ7vPQY.js","./formatUtil-BqHWqhxb.js","./commands-BV55imw-.js","./main-jHXdyfp3.js","./nodeDefs-jZlleJZ3.js","./settings-CnUHHQuw.js","./litegraph-DbfMF26N.js","./vendor-markdown-DTzIGW6W.js","./useFeatureFlags-Qb6h3p9D.js","./vendor-yjs-BoLd7eMu.js","./colorUtil-MhA7ESio.js","./isEqual-B6BsMSSO.js","./isPlainObject-QWg9GD-c.js","./cloneDeep-DbsT4fSS.js","./isEqualsSameValueZero-1q7vZmgH.js","./isObject-DGJ6d2Px.js","./vendor-reka-ui-Bc6pe1Ln.js","./TooltipProvider-BDQBoK7b.js","./src-CRNdkwpF.js","./litegraphUtil-CigenSCH.js","./dialogService-CciIrv3w.js","./iteratee-JBYlw8-0.js","./Button-Bvo9i84s.js","./settingStore-BUHfAh2R.js","./dialogStore-Crqspivj.js","./useCopyToClipboard-BV01VKk0.js","./appInstance-CKOGj5wY.js","./systemStatsStore-BQLhR0mZ.js","./Input-Dh553WsP.js","./inputSpecInterpreter-EPIf0qmS.js","./authStore-CJy556IB.js","./workspaceStore-DSBeFaZ2.js","./downloadUtil-XDfdu9CF.js","./errorUtil-x3P4JtrD.js","./useErrorHandling-BdwhXCcp.js","./utils-7NfmkTwt.js","./utils-CEbwBbc-.js","./nodeDefStore-DtwTqq3s.js","./vendor-vueuse-Ci8a59n_.js","./markdownRendererUtil-DlG-cgIG.js","./commandStore-DJQxPgbj.js","./groupBy-mKR0PMuP.js","./executionErrorStore-CQnLK2rc.js","./canvasStore-Dag2M2fh.js","./graphLoadState-Cl0o-nKj.js","./sidebarTabStore-CYnSeFuw.js","./app-CWz-iiWF.js","./litegraphService-BivGvRhg.js","./nodeOutputStore-DizCn2vy.js","./resultItemUrl-CW5GEjsI.js","./hdrFormatUtil-CyaPfGxm.js","./cloudPreviewUtil-D3eiWDbH.js","./createAnnotatedPath-Di0BN_kA.js","./mediaUploadUtil-Dx4lbFSi.js","./debounce-CY34XcKM.js","./debounce-B1cxEjyf.js","./camelCase-Df3XvU_r.js","./deburr-Dbgg1RpO.js","./layerEditorDialogKey-DsguPwOs.js","./executionStore-QtR0iCl0.js","./subgraphNavigationStore-DwwKE-rE.js","./quick-lru-BBhMo6vu.js","./modalUtil-BAgnOuiJ.js","./useCurrentUser-C4PxYtVt.js","./extensionStore-CehaFkzv.js","./useChainCallback-BNpYOTY5.js","./controlWidget-DYWglQE9.js","./Badge-DFyUEssA.js","./usePopoverSizing-B3vPf2sR.js","./assetsStore-DO5YyzMg.js","./metadata-YMoBr7vu.js","./domWidget-H0b6zMOS.js","./widgetValue-DnnYEPAm.js","./lightsValue-CFUPriGl.js","./clamp-CAc31wBR.js","./linkedConcatSlots-Bf1Qtza1.js","./pngEncodeUtil-uT58fHsM.js","./desktopHostSession-BmsAkAmv.js","./embeddedChatNode-C-0_F4nk.js","./keybindingService-Gshm9PRt.js","./vintageClipboard-10e03fFY.js","./resolveWidgetValueAsset-BA43q8mS.js","./constants-BorLrna2.js","./Load3dUtils-Bg2dhy1e.js","./uploadTempFile-DP7kg_oQ.js","./userStore-Ch4LHXuI.js","./ui-L8FR3UhX.js","./DialogPortal-eb5gmcJS.js","./DialogClose-BuSJtjGH.js","./envUtil-CrsvLcD0.js","./main-B8gcKx19.css","./reportError-C6g_BWgo.js"])))=>i.map(i=>d[i]);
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
	await __vitePreload(() => import("./main-JnNBtIp0.js"), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102]), import.meta.url);
} catch (error) {
	try {
		const { reportError } = await __vitePreload(async () => {
			const { reportError } = await import("./reportError-C6g_BWgo.js");
			return { reportError };
		}, __vite__mapDeps([103,7,1]), import.meta.url);
		reportError(error, {
			errorType: "failure_initializing_app",
			surface: "platform"
		});
	} catch (reporterFailure) {
		console.error("[bootstrap] failed to report app initialization failure", error, reporterFailure);
	}
}
