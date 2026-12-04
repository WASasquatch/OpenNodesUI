import "./rolldown-runtime-CaJFP20m.js";
import { t as LAYER_EDITOR_DIALOG_KEY } from "./layerEditorDialogKey-DsguPwOs.js";
import { n as LayerEditorDialogHeader, r as layerEditorDialogProps, t as LayerEditorDialogContent } from "./layerEditorDialog-DOHwnARD.js";
import { d as t } from "./i18n-Bj42D5re.js";
import { t as useToast } from "./toastStore-DE_Q0bQx.js";
import { t as useDialogStore } from "./dialogStore-Crqspivj.js";
import { t as useNodeOutputStore } from "./nodeOutputStore-6I_9M6Gw.js";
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
