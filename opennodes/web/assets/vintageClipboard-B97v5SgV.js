import "./rolldown-runtime-CaJFP20m.js";
import { lt as liveSlotByName, t as LiteGraph } from "./litegraph-BuwPxCos.js";
import { t as withNodeAddSource } from "./nodeAddSource-CG7Yeb_q.js";
// src/core/graph/clipboard/vintageClipboard.ts
function topLeftPosition(nodes, fallback) {
	const topLeft = [Infinity, Infinity];
	for (const { pos = fallback } of nodes) {
		if (topLeft[0] > pos[0]) topLeft[0] = pos[0];
		if (topLeft[1] > pos[1]) topLeft[1] = pos[1];
	}
	return Number.isFinite(topLeft[0]) && Number.isFinite(topLeft[1]) ? topLeft : [fallback[0], fallback[1]];
}
function deserialiseIntoGraph(data, graph, position) {
	const deserialised = JSON.parse(data);
	const nodesBySourceIndex = [];
	const savedInputNames = [];
	const savedOutputNames = [];
	const topLeft = topLeftPosition(deserialised.nodes, position);
	for (const info of deserialised.nodes) {
		const node = LiteGraph.createNode(info.type, void 0, { targetGraph: graph });
		nodesBySourceIndex.push(node);
		savedInputNames.push((info.inputs ?? []).map(({ name }) => name));
		savedOutputNames.push((info.outputs ?? []).map(({ name }) => name));
		if (!node) continue;
		node.configure(info);
		node.pos = [node.pos[0] + position[0] - topLeft[0], node.pos[1] + position[1] - topLeft[1]];
		withNodeAddSource("paste", () => graph.add(node, true));
	}
	for (const info of deserialised.links) {
		const [outIndex, outSlot, inIndex, inSlot] = info;
		const outNode = outIndex != null ? nodesBySourceIndex[outIndex] : void 0;
		const inNode = nodesBySourceIndex[inIndex];
		if (outNode && inNode) outNode.connect(liveSlotByName(outNode.outputs, savedOutputNames[outIndex]?.[outSlot], outSlot), inNode, liveSlotByName(inNode.inputs, savedInputNames[inIndex]?.[inSlot], inSlot));
		else console.warn("Warning, nodes missing on pasting");
	}
	return nodesBySourceIndex.filter((node) => node !== null);
}
/** Inserts legacy relative-index payloads, configuring nodes before graph attachment. */
function deserialiseAndCreate(data, canvas) {
	if (!data) return;
	const { graph, graph_mouse } = canvas;
	if (!graph) return;
	canvas.emitBeforeChange();
	try {
		graph.beforeChange();
		canvas.selectNodes(deserialiseIntoGraph(data, graph, graph_mouse));
		graph.afterChange();
	} finally {
		canvas.emitAfterChange();
	}
}
export { deserialiseAndCreate as t };
