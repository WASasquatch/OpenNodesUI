import "./rolldown-runtime-CaJFP20m.js";
import { t as LAYER_EDITOR_DIALOG_KEY } from "./layerEditorDialogKey-DsguPwOs.js";
import { n as LayerEditorDialogHeader, r as layerEditorDialogProps, t as LayerEditorDialogContent } from "./layerEditorDialog-1f-cyzbM.js";
import { d as t } from "./i18n-Cn5EEVxZ.js";
import { t as useToast } from "./toastStore-PdiVr2WE.js";
import { t as useDialogStore } from "./dialogStore-Crqspivj.js";
import { t as useNodeOutputStore } from "./nodeOutputStore-DDhoD-Ub.js";
// src/renderer/extensions/layerEditor/composables/useLayerEditor.ts
function useLayerEditor() {
	const openLayerEditor = (node) => {
		if (!node) {
			console.error("[LayerEditor] No node provided");
			return;
		}
		const imageUrls = useNodeOutputStore().getNodeImageUrls(node);
		if (!imageUrls || imageUrls.length < 2) {
			useToast().info(t("layerEditor.title"), { description: t("layerEditor.needsTwoImages") });
			return;
		}
		useDialogStore().showDialog({
			key: LAYER_EDITOR_DIALOG_KEY,
			headerComponent: LayerEditorDialogHeader,
			component: LayerEditorDialogContent,
			props: { node },
			dialogComponentProps: layerEditorDialogProps
		});
	};
	return { openLayerEditor };
}
export { useLayerEditor };
