const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./boundingBoxesDialog-BBcdTdLN.js","./rolldown-runtime-CaJFP20m.js","./vendor-vue-core-BWdFOYbH.js","./BoundingBoxesEditor-hocr_I78.js","./src-CRNdkwpF.js","./vendor-i18n-Ax9tlxLp.js","./PaletteSwatchRow-C_U5q2hO.js","./AppColorPicker-H6N8kME8.js","./vendor-reka-ui-Bc6pe1Ln.js","./ColorPicker-DtZbjmqj.js","./colorUtil-MhA7ESio.js","./Button-Bvo9i84s.js","./PopoverContent-CtXCtS3V.js","./SelectValue-D8PwoA-B.js","./clamp-CAc31wBR.js","./Textarea-BYpR8-87.js","./widgetHistoryScope-BNIk76KW.js","./litegraph-CV9PGAZW.js","./vendor-markdown-DTzIGW6W.js","./useFeatureFlags-D0qcVatK.js","./api-DwuB0M_n.js","./vendor-axios-ByofXV4D.js","./get-BYJThYXN.js","./src-BHI45iAP.js","./toastStore-DE_Q0bQx.js","./vendor-zod-DJznGzG2.js","./i18n-B_N7DcLr.js","./preload-helper-FdQ7vPQY.js","./formatUtil-BqHWqhxb.js","./commands-BV55imw-.js","./main-jHXdyfp3.js","./nodeDefs-jZlleJZ3.js","./settings-CnUHHQuw.js","./vendor-yjs-BoLd7eMu.js","./isEqual-B6BsMSSO.js","./isPlainObject-QWg9GD-c.js","./cloneDeep-DbsT4fSS.js","./isEqualsSameValueZero-1q7vZmgH.js","./isObject-DGJ6d2Px.js","./appInstance-j-94Mmvn.js","./widgetEntity-CvPJp3RF.js","./controlWidget-DYWglQE9.js","./nodeDefStore-BTIOSpVn.js","./inputSpecInterpreter-DX1IxEOT.js","./settingStore-P5KT2Sqq.js","./vendor-vueuse-Ci8a59n_.js","./executionErrorStore-D-Gcp-6P.js","./groupBy-mKR0PMuP.js","./dialogService-DtftUYn_.js","./iteratee-JBYlw8-0.js","./dialogStore-Crqspivj.js","./useCopyToClipboard-Bc-VAZsU.js","./systemStatsStore-Yy4Gt52t.js","./Input-Dh553WsP.js","./canvasStore-xBNMGlGk.js","./litegraphUtil-CHLVsf-h.js","./graphLoadState-Cl0o-nKj.js","./useLiveGraphNode-asnnBwiq.js","./useWidgetValueHistory-_UHz3v3o.js","./widgetInputSource-Bd8xNzAq.js","./subgraphNavigationStore-BuQNDe0F.js","./quick-lru-BBhMo6vu.js","./savedImageUrls-s_GzhHkK.js","./nodeOutputStore-gJu1MixG.js","./resultItemUrl-bYLaECBC.js","./hdrFormatUtil-CsPxvl9c.js","./cloudPreviewUtil-D3eiWDbH.js","./utils-DPfzIjx4.js","./utils-CEbwBbc-.js","./downloadUtil-Cn8dPufO.js","./errorUtil-x3P4JtrD.js","./createAnnotatedPath-Di0BN_kA.js","./DialogClose-BuSJtjGH.js"])))=>i.map(i=>d[i]);
import "./rolldown-runtime-CaJFP20m.js";
import { B as createVNode, H as defineComponent, N as createBlock, Vt as unref, Y as mergeModels, at as openBlock, mt as useModel, xt as withCtx } from "./vendor-vue-core-BWdFOYbH.js";
import { t as BoundingBoxesEditor_default } from "./BoundingBoxesEditor-hocr_I78.js";
import { t as Button_default } from "./Button-Bvo9i84s.js";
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
				const { openBoundingBoxesDialog } = await import("./boundingBoxesDialog-BBcdTdLN.js");
				return { openBoundingBoxesDialog };
			}, __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72]), import.meta.url);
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
