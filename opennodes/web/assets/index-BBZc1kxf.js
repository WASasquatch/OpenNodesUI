const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./main-BzeDPLBJ.js","./rolldown-runtime-CaJFP20m.js","./api-DwuB0M_n.js","./vendor-axios-ByofXV4D.js","./get-BYJThYXN.js","./vendor-vue-core-BWdFOYbH.js","./src-BHI45iAP.js","./toastStore-DE_Q0bQx.js","./vendor-zod-DJznGzG2.js","./i18n-B_N7DcLr.js","./vendor-i18n-Ax9tlxLp.js","./preload-helper-FdQ7vPQY.js","./formatUtil-BqHWqhxb.js","./commands-BV55imw-.js","./main-jHXdyfp3.js","./nodeDefs-jZlleJZ3.js","./settings-CnUHHQuw.js","./useFeatureFlags-D0qcVatK.js","./vendor-yjs-BoLd7eMu.js","./isEqual-B6BsMSSO.js","./isPlainObject-QWg9GD-c.js","./cloneDeep-DbsT4fSS.js","./isEqualsSameValueZero-1q7vZmgH.js","./litegraph-CV9PGAZW.js","./vendor-markdown-DTzIGW6W.js","./colorUtil-MhA7ESio.js","./isObject-DGJ6d2Px.js","./vendor-reka-ui-Bc6pe1Ln.js","./TooltipProvider-G0davZUW.js","./src-CRNdkwpF.js","./litegraphUtil-CHLVsf-h.js","./dialogService-DtftUYn_.js","./iteratee-JBYlw8-0.js","./Button-Bvo9i84s.js","./settingStore-P5KT2Sqq.js","./dialogStore-Crqspivj.js","./useCopyToClipboard-Bc-VAZsU.js","./appInstance-j-94Mmvn.js","./systemStatsStore-Yy4Gt52t.js","./Input-Dh553WsP.js","./inputSpecInterpreter-DX1IxEOT.js","./authStore-CJy556IB.js","./workspaceStore-B7XO6ftL.js","./downloadUtil-Cn8dPufO.js","./errorUtil-x3P4JtrD.js","./useErrorHandling-C6HtJewK.js","./utils-DPfzIjx4.js","./utils-CEbwBbc-.js","./nodeDefStore-BTIOSpVn.js","./vendor-vueuse-Ci8a59n_.js","./markdownRendererUtil-DlG-cgIG.js","./commandStore-WpS2VlmE.js","./groupBy-mKR0PMuP.js","./executionErrorStore-D-Gcp-6P.js","./canvasStore-xBNMGlGk.js","./graphLoadState-Cl0o-nKj.js","./sidebarTabStore-CZhd6ym0.js","./app-Cd-JDX9u.js","./litegraphService-bzwaCHdI.js","./nodeOutputStore-gJu1MixG.js","./resultItemUrl-bYLaECBC.js","./hdrFormatUtil-CsPxvl9c.js","./cloudPreviewUtil-D3eiWDbH.js","./createAnnotatedPath-Di0BN_kA.js","./mediaUploadUtil-8p1kQtmh.js","./debounce-CY34XcKM.js","./debounce-B1cxEjyf.js","./camelCase-Df3XvU_r.js","./deburr-Dbgg1RpO.js","./layerEditorDialogKey-DsguPwOs.js","./executionStore-CX2y0t_4.js","./subgraphNavigationStore-BuQNDe0F.js","./quick-lru-BBhMo6vu.js","./modalUtil-BAgnOuiJ.js","./useCurrentUser-C4PxYtVt.js","./extensionStore-CM0I06MB.js","./useChainCallback-BNpYOTY5.js","./controlWidget-DYWglQE9.js","./Badge-DFyUEssA.js","./usePopoverSizing-B3vPf2sR.js","./assetsStore-CGRcl8JY.js","./metadata-YMoBr7vu.js","./domWidget-DQyj5NvO.js","./widgetValue-DnnYEPAm.js","./lightsValue-CFUPriGl.js","./clamp-CAc31wBR.js","./linkedConcatSlots-CuNRCPfZ.js","./pngEncodeUtil-uT58fHsM.js","./desktopHostSession-BmsAkAmv.js","./embeddedChatNode-DpnC0gv1.js","./keybindingService-C-MVqt1a.js","./vintageClipboard-9uyCPp0-.js","./resolveWidgetValueAsset-DALszIQm.js","./constants-BorLrna2.js","./Load3dUtils-cvWffSp4.js","./uploadTempFile-D8X97-Tz.js","./userStore-CV6IlmiG.js","./ui-DhwyWink.js","./DialogPortal-eb5gmcJS.js","./DialogClose-BuSJtjGH.js","./envUtil-CrsvLcD0.js","./main-B8gcKx19.css"])))=>i.map(i=>d[i]);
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
await __vitePreload(() => import("./main-BzeDPLBJ.js"), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101]), import.meta.url);
