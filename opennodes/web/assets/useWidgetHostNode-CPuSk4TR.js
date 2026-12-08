import "./rolldown-runtime-CaJFP20m.js";
import { zt as toValue } from "./vendor-vue-core-BWdFOYbH.js";
import { n as useCanvasStore } from "./canvasStore-Blp_uXWY.js";
import { t as useLiveGraphNode } from "./useLiveGraphNode-D57k4sKs.js";
import { Dr as useNodeDataStore } from "./litegraph-DK44SwdX.js";
import { b as getNodeByState, y as getNodeByLocatorId } from "./useFeatureFlags-51nF2dG-.js";
// src/renderer/extensions/vueNodes/widgets/composables/useWidgetHostNode.ts
function useWidgetHostNode(nodeId, nodeLocatorId) {
	const canvasStore = useCanvasStore();
	const nodeDataStore = useNodeDataStore();
	return useLiveGraphNode(() => {
		const root = canvasStore.currentGraph?.rootGraph;
		if (!root) return void 0;
		const locatorId = toValue(nodeLocatorId);
		const owner = locatorId && getNodeByLocatorId(root, locatorId);
		if (owner) return owner;
		const state = nodeDataStore.getNode(root.id, toValue(nodeId));
		return state && getNodeByState(root, state);
	});
}
export { useWidgetHostNode as t };
