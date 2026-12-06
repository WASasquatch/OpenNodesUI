const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./boundingBoxesDialog-mU_ABn72.js","./rolldown-runtime-CaJFP20m.js","./vendor-vue-core-BWdFOYbH.js","./BoundingBoxesEditor-CjBKjVfN.js","./src-CRNdkwpF.js","./vendor-i18n-Ax9tlxLp.js","./PaletteSwatchRow-pw3jInKz.js","./AppColorPicker-BxkSx04u.js","./vendor-reka-ui-DqwK0Pos.js","./ColorPicker-A6qkTNdl.js","./colorUtil-MhA7ESio.js","./Button-BebKufe_.js","./PopoverContent-QOADA_aj.js","./SelectValue-DHIIJtfj.js","./clamp-CAc31wBR.js","./Textarea-BYpR8-87.js","./widgetHistoryScope-D0NiDeWK.js","./litegraph-BuwPxCos.js","./vendor-markdown-DTzIGW6W.js","./useFeatureFlags-D9KeOGUj.js","./reportError-CbbPP0ts.js","./api-BBOSRGbY.js","./vendor-axios-ByofXV4D.js","./get-BYJThYXN.js","./src-BHI45iAP.js","./vendor-zod-DJznGzG2.js","./toastStore-PdiVr2WE.js","./i18n-kQ_8pkLb.js","./preload-helper-FdQ7vPQY.js","./formatUtil-BqHWqhxb.js","./commands-BV55imw-.js","./main-D71rXenJ.js","./nodeDefs-jZlleJZ3.js","./settings-DScDCKnV.js","./vendor-yjs-BoLd7eMu.js","./isEqual-B6BsMSSO.js","./isPlainObject-QWg9GD-c.js","./cloneDeep-DbsT4fSS.js","./isEqualsSameValueZero-1q7vZmgH.js","./isObject-DGJ6d2Px.js","./appInstance-CKOGj5wY.js","./widgetEntity-q4KkKrKV.js","./controlWidget-DYWglQE9.js","./nodeDefStore-BFZ8TwPN.js","./inputSpecInterpreter-EPIf0qmS.js","./settingStore-Bw65DTeF.js","./vendor-vueuse-ZGGObJW7.js","./executionErrorStore-_pC9u7Da.js","./groupBy-mKR0PMuP.js","./dialogService-Dgfrtn-9.js","./iteratee-JBYlw8-0.js","./dialogStore-Crqspivj.js","./useCopyToClipboard-CDGTSNVx.js","./systemStatsStore-Bcse7Eyi.js","./Input-Dh553WsP.js","./canvasStore-B88TA1iX.js","./litegraphUtil-OXnD66SU.js","./graphLoadState-Cl0o-nKj.js","./useLiveGraphNode-D57k4sKs.js","./useWidgetValueHistory-PreiX8Ti.js","./widgetInputSource-CUsIfvZG.js","./subgraphNavigationStore-BGKwEqLO.js","./quick-lru-BBhMo6vu.js","./savedImageUrls-pdhK06_m.js","./nodeOutputStore-_lxSNSEV.js","./resultItemUrl-DukmSyXz.js","./hdrFormatUtil-CsDNxxWZ.js","./cloudPreviewUtil-D3eiWDbH.js","./utils-eX21OCNQ.js","./utils-CEbwBbc-.js","./downloadUtil-Cqq1rUYr.js","./errorUtil-x3P4JtrD.js","./createAnnotatedPath-Di0BN_kA.js","./DialogClose-ABdjItxK.js"])))=>i.map(i=>d[i]);
import "./rolldown-runtime-CaJFP20m.js";
import { B as createVNode, H as defineComponent, N as createBlock, Vt as unref, Y as mergeModels, at as openBlock, mt as useModel, xt as withCtx } from "./vendor-vue-core-BWdFOYbH.js";
import { t as BoundingBoxesEditor_default } from "./BoundingBoxesEditor-CjBKjVfN.js";
import { t as Button_default } from "./Button-BebKufe_.js";
import { t as __vitePreload } from "./preload-helper-FdQ7vPQY.js";
// src/components/boundingBoxes/WidgetBoundingBoxes.vue
var WidgetBoundingBoxes_default = /* @__PURE__ */ defineComponent({
	__name: "WidgetBoundingBoxes",
	props: /*@__PURE__*/ mergeModels({
		nodeId: {},
		widgetId: {}
	}, {
		"modelValue": { default: () => [] },
		"modelModifiers": {}
	}),
	emits: ["update:modelValue"],
	setup(__props) {
		const modelValue = useModel(__props, "modelValue");
		async function openFullscreen() {
			const { openBoundingBoxesDialog } = await __vitePreload(async () => {
				const { openBoundingBoxesDialog } = await import("./boundingBoxesDialog-mU_ABn72.js");
				return { openBoundingBoxesDialog };
			}, __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73]), import.meta.url);
			openBoundingBoxesDialog(__props.nodeId, __props.widgetId);
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(BoundingBoxesEditor_default, {
				modelValue: modelValue.value,
				"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => modelValue.value = $event),
				"node-id": __props.nodeId,
				"widget-id": __props.widgetId
			}, {
				"toolbar-end": withCtx(() => [createVNode(unref(Button_default), {
					variant: "textonly",
					size: "icon",
					icon: "icon-[lucide--maximize-2]",
					"aria-label": _ctx.$t("boundingBoxes.openFullscreen"),
					tooltip: _ctx.$t("boundingBoxes.openFullscreen"),
					onClick: openFullscreen
				}, null, 8, ["aria-label", "tooltip"])]),
				_: 1
			}, 8, [
				"modelValue",
				"node-id",
				"widget-id"
			]);
		};
	}
});
export { WidgetBoundingBoxes_default as default };
