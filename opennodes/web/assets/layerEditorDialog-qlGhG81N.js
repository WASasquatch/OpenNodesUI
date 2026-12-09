const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./LayerEditorContent-2dcB75Vp.js","./rolldown-runtime-CaJFP20m.js","./vendor-vue-core-BWdFOYbH.js","./vendor-reka-ui-DqwK0Pos.js","./vendor-i18n-Ax9tlxLp.js","./Button-BebKufe_.js","./src-CRNdkwpF.js","./PopoverContent-QOADA_aj.js","./menuStyles-CY1HWrHK.js","./ToggleGroupItem-BS5yaW8O.js","./compositorSession-3p1ZMQyc.js","./preload-helper-FdQ7vPQY.js","./api-BEg5IDQV.js","./vendor-axios-ByofXV4D.js","./get-BYJThYXN.js","./src-BHI45iAP.js","./reportError-CbbPP0ts.js","./vendor-zod-DJznGzG2.js","./toastStore-PdiVr2WE.js","./i18n-C4o6F9ho.js","./formatUtil-BqHWqhxb.js","./commands-BV55imw-.js","./main-DheFHwEG.js","./nodeDefs-jZlleJZ3.js","./settings-D7B-8DWK.js","./clamp-CAc31wBR.js","./appInstance-CKOGj5wY.js","./downloadUtil-DQvDTTxN.js","./errorUtil-x3P4JtrD.js","./useCompositorLayers-tz9X808D.js","./useFeatureFlags-CSuaaH4C.js","./vendor-yjs-BoLd7eMu.js","./widgetValue-DnnYEPAm.js","./nodeWidgetValues-BV8e1Jji.js","./litegraph-GSGSIe_b.js","./vendor-markdown-DTzIGW6W.js","./colorUtil-MhA7ESio.js","./isEqual-B6BsMSSO.js","./isPlainObject-QWg9GD-c.js","./cloneDeep-DbsT4fSS.js","./isEqualsSameValueZero-1q7vZmgH.js","./isObject-DGJ6d2Px.js","./Input-Dh553WsP.js","./ColorPicker-A6qkTNdl.js","./SelectValue-DHIIJtfj.js","./debounce-B1cxEjyf.js","./litegraphUtil-C-ufLhNz.js","./dialogService-gADPJ3lI.js","./iteratee-JBYlw8-0.js","./settingStore-CKdRSCg0.js","./dialogStore-Crqspivj.js","./useCopyToClipboard-BvSLsaqw.js","./systemStatsStore-Crm6kKaF.js","./inputSpecInterpreter-EPIf0qmS.js","./nodeOutputStore-Cq13WXjq.js","./resultItemUrl-Dm50C4Jb.js","./hdrFormatUtil-COQqqUH_.js","./cloudPreviewUtil-D3eiWDbH.js","./utils-B-k5gk0J.js","./utils-CEbwBbc-.js","./createAnnotatedPath-Di0BN_kA.js"])))=>i.map(i=>d[i]);
import "./rolldown-runtime-CaJFP20m.js";
import { B as createVNode, F as createElementBlock, H as defineComponent, Kt as toDisplayString, M as createBaseVNode, V as defineAsyncComponent, Vt as unref, at as openBlock, xt as withCtx, z as createTextVNode } from "./vendor-vue-core-BWdFOYbH.js";
import { n as useI18n } from "./vendor-i18n-Ax9tlxLp.js";
import { t as Button_default } from "./Button-BebKufe_.js";
import { t as DialogClose_default } from "./DialogClose-ABdjItxK.js";
import { t as __vitePreload } from "./preload-helper-FdQ7vPQY.js";
// src/renderer/extensions/layerEditor/components/dialog/TopBarHeader.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: "flex w-full items-center justify-between gap-2 border-b p-2" };
var _hoisted_2 = { class: "flex items-center gap-2" };
var _hoisted_3 = { class: "m-0 text-sm font-semibold" };
var _hoisted_4 = { class: "flex items-center gap-2" };
// src/renderer/extensions/layerEditor/components/dialog/TopBarHeader.vue
var TopBarHeader_default = /* @__PURE__ */ defineComponent({
	__name: "TopBarHeader",
	setup(__props) {
		const { t } = useI18n();
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1, [createBaseVNode("div", _hoisted_2, [_cache[0] || (_cache[0] = createBaseVNode("i", { class: "icon-[lucide--layers-2]" }, null, -1)), createBaseVNode("h3", _hoisted_3, toDisplayString(unref(t)("layerEditor.title")), 1)]), createBaseVNode("div", _hoisted_4, [_cache[2] || (_cache[2] = createBaseVNode("div", {
				id: "layer-editor-header-actions",
				class: "flex items-center gap-2",
				role: "group"
			}, null, -1)), createVNode(unref(DialogClose_default), { "aria-label": _ctx.$t("g.close") }, {
				default: withCtx(() => [createVNode(unref(Button_default), {
					variant: "outline",
					size: "md"
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(unref(t)("g.close")) + " ", 1), _cache[1] || (_cache[1] = createBaseVNode("i", { class: "icon-[lucide--x]" }, null, -1))]),
					_: 1
				})]),
				_: 1
			}, 8, ["aria-label"])])]);
		};
	}
});
// src/renderer/extensions/layerEditor/composables/layerEditorDialog.ts
var LayerEditorDialogContent = defineAsyncComponent(() => __vitePreload(() => import("./LayerEditorContent-2dcB75Vp.js"), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60]), import.meta.url));
var LayerEditorDialogHeader = TopBarHeader_default;
var layerEditorDialogProps = {
	flush: true,
	size: "full",
	maximizable: false,
	maximized: true,
	closable: true,
	showCloseButton: false,
	dismissOnPointerDownOutside: false
};
export { LayerEditorDialogHeader as n, layerEditorDialogProps as r, LayerEditorDialogContent as t };
