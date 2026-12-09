const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./boundingBoxesDialog-Bptqs1Zu.js","./rolldown-runtime-CaJFP20m.js","./vendor-vue-core-BWdFOYbH.js","./BoundingBoxesEditor-CBKMz2Xe.js","./src-CRNdkwpF.js","./vendor-i18n-Ax9tlxLp.js","./PaletteSwatchRow-pw3jInKz.js","./AppColorPicker-BxkSx04u.js","./vendor-reka-ui-DqwK0Pos.js","./ColorPicker-A6qkTNdl.js","./colorUtil-MhA7ESio.js","./Button-BebKufe_.js","./PopoverContent-QOADA_aj.js","./SelectValue-DHIIJtfj.js","./clamp-CAc31wBR.js","./Textarea-BYpR8-87.js","./widgetHistoryScope-gVaO99no.js","./litegraph-GSGSIe_b.js","./vendor-markdown-DTzIGW6W.js","./useFeatureFlags-CSuaaH4C.js","./reportError-CbbPP0ts.js","./api-BEg5IDQV.js","./vendor-axios-ByofXV4D.js","./get-BYJThYXN.js","./src-BHI45iAP.js","./vendor-zod-DJznGzG2.js","./toastStore-PdiVr2WE.js","./i18n-C4o6F9ho.js","./preload-helper-FdQ7vPQY.js","./formatUtil-BqHWqhxb.js","./commands-BV55imw-.js","./main-DheFHwEG.js","./nodeDefs-jZlleJZ3.js","./settings-D7B-8DWK.js","./vendor-yjs-BoLd7eMu.js","./isEqual-B6BsMSSO.js","./isPlainObject-QWg9GD-c.js","./cloneDeep-DbsT4fSS.js","./isEqualsSameValueZero-1q7vZmgH.js","./isObject-DGJ6d2Px.js","./appInstance-CKOGj5wY.js","./widgetEntity-Bt4ztz5w.js","./controlWidget-DYWglQE9.js","./nodeDefStore-BKrB7XZ2.js","./inputSpecInterpreter-EPIf0qmS.js","./settingStore-CKdRSCg0.js","./vendor-vueuse-ZGGObJW7.js","./executionErrorStore-5tm6h522.js","./groupBy-mKR0PMuP.js","./dialogService-gADPJ3lI.js","./iteratee-JBYlw8-0.js","./dialogStore-Crqspivj.js","./useCopyToClipboard-BvSLsaqw.js","./systemStatsStore-Crm6kKaF.js","./Input-Dh553WsP.js","./canvasStore-Ca1H89n6.js","./litegraphUtil-C-ufLhNz.js","./graphLoadState-Cl0o-nKj.js","./useLiveGraphNode-D57k4sKs.js","./useWidgetValueHistory-F4aCvpsW.js","./widgetInputSource-kUqnWC35.js","./subgraphNavigationStore-B9OVHyBI.js","./quick-lru-BBhMo6vu.js","./savedImageUrls-CIoLQhs5.js","./nodeOutputStore-Cq13WXjq.js","./resultItemUrl-Dm50C4Jb.js","./hdrFormatUtil-COQqqUH_.js","./cloudPreviewUtil-D3eiWDbH.js","./utils-B-k5gk0J.js","./utils-CEbwBbc-.js","./downloadUtil-DQvDTTxN.js","./errorUtil-x3P4JtrD.js","./createAnnotatedPath-Di0BN_kA.js","./DialogClose-ABdjItxK.js"])))=>i.map(i=>d[i]);
import "./rolldown-runtime-CaJFP20m.js";
import { B as createVNode, H as defineComponent, N as createBlock, Vt as unref, Y as mergeModels, at as openBlock, mt as useModel, xt as withCtx } from "./vendor-vue-core-BWdFOYbH.js";
import { t as BoundingBoxesEditor_default } from "./BoundingBoxesEditor-CBKMz2Xe.js";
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
				const { openBoundingBoxesDialog } = await import("./boundingBoxesDialog-Bptqs1Zu.js");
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
