const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./TopBarHeader-Cnyt2JHE.js","./rolldown-runtime-CaJFP20m.js","./vendor-vue-core-BWdFOYbH.js","./vendor-i18n-Ax9tlxLp.js","./Button-BebKufe_.js","./vendor-reka-ui-DqwK0Pos.js","./src-CRNdkwpF.js","./Menu-CWT12fhN.js","./menuStyles-CY1HWrHK.js","./Badge-CIGBMB-A.js","./Switch-qd43FoBj.js","./layerFilenames-Cl3z0nKm.js","./colorUtil-MhA7ESio.js","./nodeWidgetValues-BXEuRmiw.js","./litegraph-Bvj9WUqe.js","./vendor-markdown-DTzIGW6W.js","./useFeatureFlags-Du65MoIX.js","./reportError-CbbPP0ts.js","./api-VCrl6gdc.js","./vendor-axios-ByofXV4D.js","./get-BYJThYXN.js","./src-BHI45iAP.js","./vendor-zod-DJznGzG2.js","./toastStore-PdiVr2WE.js","./i18n-Cn5EEVxZ.js","./preload-helper-FdQ7vPQY.js","./formatUtil-BqHWqhxb.js","./commands-BV55imw-.js","./main-D8XjhJP8.js","./nodeDefs-jZlleJZ3.js","./settings-D7B-8DWK.js","./vendor-yjs-BoLd7eMu.js","./isEqual-B6BsMSSO.js","./isPlainObject-QWg9GD-c.js","./cloneDeep-DbsT4fSS.js","./isEqualsSameValueZero-1q7vZmgH.js","./isObject-DGJ6d2Px.js","./maskEditorStore-CcxnwTIW.js","./useCanvasTransform-COSlTFwY.js","./brushDrawingUtils-8wf7cbmB.js","./quick-lru-BBhMo6vu.js","./nodeOutputStore-DDhoD-Ub.js","./litegraphUtil-D3eM2Ec9.js","./dialogService-BB1XGQtq.js","./iteratee-JBYlw8-0.js","./settingStore-B9EEb4F6.js","./dialogStore-Crqspivj.js","./useCopyToClipboard-BXVgXxwt.js","./appInstance-CKOGj5wY.js","./systemStatsStore-BymNiDHb.js","./Input-Dh553WsP.js","./inputSpecInterpreter-EPIf0qmS.js","./resultItemUrl-C-QXQ3ZS.js","./hdrFormatUtil-CXlb0_Yz.js","./cloudPreviewUtil-D3eiWDbH.js","./utils-DJvwxoEp.js","./utils-CEbwBbc-.js","./downloadUtil-ZplH1xVc.js","./errorUtil-x3P4JtrD.js","./createAnnotatedPath-Di0BN_kA.js","./pngEncodeUtil-uT58fHsM.js","./MaskEditorContent-Dgmi-ko3.js","./LoadingOverlay-ogWWEF6q.js","./StrokeProcessor-Bbm1WSGG.js","./_plugin-vue_export-helper-D6QAf96S.js","./Slider-mZr4Gkeb.js","./debounce-CY34XcKM.js","./debounce-B1cxEjyf.js"])))=>i.map(i=>d[i]);
import "./rolldown-runtime-CaJFP20m.js";
import { t as __vitePreload } from "./preload-helper-FdQ7vPQY.js";
import { n as reportError } from "./reportError-CbbPP0ts.js";
import { V as defineAsyncComponent } from "./vendor-vue-core-BWdFOYbH.js";
import { dt as ComfyWidgets } from "./litegraphService-CUW8oCBs.js";
import { Gn as useWidgetValueStore, n as LGraphCanvas, ri as widgetId, yn as resolveNodeRootGraphId } from "./litegraph-Bvj9WUqe.js";
import { n as useApp } from "./appInstance-CKOGj5wY.js";
import { t as useDialogStore } from "./dialogStore-Crqspivj.js";
import { r as addWidget, t as ComponentWidgetImpl } from "./domWidget-RqaXlufG.js";
import { w as bootstrapTracer } from "./stripUnsafeNodeNameCharacters-aEk7tG03.js";
import { t as WidgetTextPreview_default } from "./WidgetTextPreview-BS8_3NrZ.js";
// src/renderer/extensions/maskEditor/composables/useMaskEditor.ts
var TopBarHeader = defineAsyncComponent(() => __vitePreload(() => import("./TopBarHeader-Cnyt2JHE.js"), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60]), import.meta.url));
var MaskEditorContent = defineAsyncComponent(() => __vitePreload(() => import("./MaskEditorContent-Dgmi-ko3.js"), __vite__mapDeps([61,1,2,62,6,37,14,15,16,17,18,19,20,21,22,23,24,3,25,26,27,28,29,30,31,12,32,33,34,35,36,5,39,40,63,11,4,13,7,8,9,10,64,65,45,66,67,55,56,57,58,41,42,43,44,46,47,48,49,50,51,52,53,54,59]), import.meta.url));
function useMaskEditor() {
	const openMaskEditor = (node) => {
		if (!node) {
			console.error("[MaskEditor] No node provided");
			return;
		}
		if (!node.imgs?.length && node.previewMediaType !== "image") {
			console.error("[MaskEditor] Node has no images");
			return;
		}
		useDialogStore().showDialog({
			key: "global-mask-editor",
			headerComponent: TopBarHeader,
			component: MaskEditorContent,
			props: { node },
			dialogComponentProps: {
				flush: true,
				size: "full",
				maximizable: true,
				closable: true,
				dismissOnPointerDownOutside: false
			}
		});
	};
	return { openMaskEditor };
}
// src/extensions/core/textPreviewWidgets.ts
var PREVIEW_WIDGET_NAME = "preview_text";
var MODE_WIDGET_NAME = "preview_mode";
var inputSpecTextPreview = {
	name: PREVIEW_WIDGET_NAME,
	type: "TEXT_PREVIEW",
	isPreview: true
};
function addTextPreviewWidgets(node) {
	const widgetStore = useWidgetValueStore();
	let fallbackValue = "";
	const storedPreview = () => {
		const graphId = resolveNodeRootGraphId(node, useApp().rootGraphOrUndefined?.id);
		return graphId ? widgetStore.getWidget(widgetId(graphId, node.id, PREVIEW_WIDGET_NAME)) : void 0;
	};
	const preview = new ComponentWidgetImpl({
		node,
		name: PREVIEW_WIDGET_NAME,
		component: WidgetTextPreview_default,
		inputSpec: inputSpecTextPreview,
		type: "textPreview",
		options: {
			serialize: false,
			hideInPanel: true,
			getMinHeight: () => 60,
			getValue: () => {
				const stored = storedPreview()?.value;
				return typeof stored === "string" ? stored : fallbackValue;
			},
			setValue: (value) => {
				fallbackValue = typeof value === "string" ? value : "";
				const state = storedPreview();
				if (state) state.value = fallbackValue;
			}
		}
	});
	preview.serialize = false;
	addWidget(node, preview);
	const modeWidget = ComfyWidgets["BOOLEAN"](node, MODE_WIDGET_NAME, ["BOOLEAN", {
		label_on: "Markdown",
		label_off: "Plain text",
		default: false
	}], useApp()).widget;
	modeWidget.options.serialize = false;
	modeWidget.serialize = false;
}
function toPreviewText(text) {
	if (text == null) return "";
	if (Array.isArray(text)) return text.filter((part) => part != null).join("\n\n");
	return String(text);
}
window.comfyAPI = window.comfyAPI || {};
window.comfyAPI.textPreviewWidgets = window.comfyAPI.textPreviewWidgets || {};
window.comfyAPI.textPreviewWidgets.addTextPreviewWidgets = addTextPreviewWidgets;
window.comfyAPI.textPreviewWidgets.toPreviewText = toPreviewText;
// src/extensions/core/touchCanvasAccess.ts
var reportedEntryPoints = /* @__PURE__ */ new Set();
function reportMissingCanvas(entryPoint, e) {
	if (reportedEntryPoints.has(entryPoint)) return;
	reportedEntryPoints.add(entryPoint);
	const canvasEl = useApp().canvasElRef.value;
	const pointer = e instanceof PointerEvent ? e : void 0;
	reportError(/* @__PURE__ */ new Error("Canvas unavailable while handling touch input"), {
		errorType: "error_handling_touch_input_missing_canvas",
		surface: "graph",
		level: "warning",
		tags: {
			feature_area: "extensions",
			operation: entryPoint
		},
		context: {
			entryPoint,
			eventType: e.type,
			pointerType: pointer?.pointerType,
			isPrimary: pointer?.isPrimary,
			documentReadyState: document.readyState,
			bootstrapOutcome: bootstrapTracer.outcome,
			hasWindowApp: window.app !== void 0,
			hasCanvasEl: canvasEl !== void 0,
			canvasElConnected: canvasEl?.isConnected,
			targetIsCanvasEl: canvasEl !== void 0 && e.target === canvasEl
		}
	});
}
function canvasOrReport(entryPoint, e) {
	const canvas = useApp().canvasOrUndefined;
	if (!canvas) reportMissingCanvas(entryPoint, e);
	return canvas;
}
window.comfyAPI = window.comfyAPI || {};
window.comfyAPI.touchCanvasAccess = window.comfyAPI.touchCanvasAccess || {};
window.comfyAPI.touchCanvasAccess.canvasOrReport = canvasOrReport;
// src/extensions/core/touchPointerGuards.ts
/** Touch gesture state shared by the canvas pointer guards and the touch listeners. */
var touchGesture = {
	count: 0,
	zooming: false
};
var installed = false;
/**
* Wraps `LGraphCanvas.prototype.processMouseDown` and `processMouseMove` so
* canvas pointer handling yields to touch gestures. Later calls are no-ops.
*/
function installTouchPointerGuards() {
	if (installed) return;
	installed = true;
	const processMouseDown = LGraphCanvas.prototype.processMouseDown;
	LGraphCanvas.prototype.processMouseDown = function(e) {
		if (e.pointerType === "touch" && e.isPrimary) {
			touchGesture.count = 0;
			touchGesture.zooming = false;
		}
		if (touchGesture.zooming || touchGesture.count) return;
		canvasOrReport("processMouseDown", e);
		this.pointer.isDown = false;
		return processMouseDown.apply(this, [e]);
	};
	const processMouseMove = LGraphCanvas.prototype.processMouseMove;
	LGraphCanvas.prototype.processMouseMove = function(e) {
		if (touchGesture.zooming || touchGesture.count > 1) return;
		return processMouseMove.apply(this, [e]);
	};
}
window.comfyAPI = window.comfyAPI || {};
window.comfyAPI.touchPointerGuards = window.comfyAPI.touchPointerGuards || {};
window.comfyAPI.touchPointerGuards.touchGesture = touchGesture;
window.comfyAPI.touchPointerGuards.installTouchPointerGuards = installTouchPointerGuards;
// src/base/common/async.ts
/**
* Internal implementation function that handles the actual scheduling logic.
* Uses feature detection to determine whether to use native requestIdleCallback
* or fall back to setTimeout-based implementation.
*/
var _runWhenIdle;
/**
* Execute the callback during the next browser idle period.
* Falls back to setTimeout-based scheduling in browsers without native support.
*/
var runWhenGlobalIdle;
(function() {
	const safeGlobal = globalThis;
	if (typeof safeGlobal.requestIdleCallback !== "function" || typeof safeGlobal.cancelIdleCallback !== "function") _runWhenIdle = (_targetWindow, runner, _timeout) => {
		setTimeout(() => {
			if (disposed) return;
			const end = Date.now() + 15;
			runner(Object.freeze({
				didTimeout: true,
				timeRemaining() {
					return Math.max(0, end - Date.now());
				}
			}));
		});
		let disposed = false;
		return { dispose() {
			if (disposed) return;
			disposed = true;
		} };
	};
	else _runWhenIdle = (targetWindow, runner, timeout) => {
		const handle = targetWindow.requestIdleCallback(runner, typeof timeout === "number" ? { timeout } : void 0);
		let disposed = false;
		return { dispose() {
			if (disposed) return;
			disposed = true;
			targetWindow.cancelIdleCallback(handle);
		} };
	};
	runWhenGlobalIdle = (runner, timeout) => _runWhenIdle(globalThis, runner, timeout);
})();
export { addTextPreviewWidgets as a, canvasOrReport as i, installTouchPointerGuards as n, toPreviewText as o, touchGesture as r, useMaskEditor as s, runWhenGlobalIdle as t };
