import "./rolldown-runtime-CaJFP20m.js";
import { i as useNodeDefStore } from "./nodeDefStore-BTIOSpVn.js";
// src/platform/workflow/execution/embeddedChatNode.ts
function isEmbeddedChatNode(classType) {
	return (classType === "Chat" || classType === "ChatInput") && useNodeDefStore().getNodeDefByName(classType)?.python_module === "comfy_extras.nodes_chat";
}
export { isEmbeddedChatNode as t };
