import "./rolldown-runtime-CaJFP20m.js";
import { t as LiteGraph } from "./litegraph-DbfMF26N.js";
// src/services/graphLoadFailure.ts
var presentedGraphLoadFailures = /* @__PURE__ */ new WeakSet();
function normaliseGraphLoadFailure(error) {
	if (error instanceof Error) return error;
	return new Error(typeof error === "string" ? error : String(error));
}
function markGraphLoadFailurePresented(error) {
	const failure = normaliseGraphLoadFailure(error);
	presentedGraphLoadFailures.add(failure);
	return failure;
}
function isGraphLoadFailurePresented(error) {
	return typeof error === "object" && error !== null && presentedGraphLoadFailures.has(error);
}
// src/platform/telemetry/nodeAdded/nodeAddSource.ts
var withNodeAddSource = (_a0, _a1, ..._aRest) => _a1();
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
	const topLeft = topLeftPosition(deserialised.nodes, position);
	for (const info of deserialised.nodes) {
		const node = LiteGraph.createNode(info.type, void 0, { targetGraph: graph });
		nodesBySourceIndex.push(node);
		if (!node) continue;
		node.configure(info);
		node.pos = [node.pos[0] + position[0] - topLeft[0], node.pos[1] + position[1] - topLeft[1]];
		withNodeAddSource("paste", () => graph.add(node, true));
	}
	for (const info of deserialised.links) {
		const relativeId = info[0];
		const outNode = relativeId != null ? nodesBySourceIndex[relativeId] : void 0;
		const inNode = nodesBySourceIndex[info[2]];
		if (outNode && inNode) outNode.connect(info[1], inNode, info[3]);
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
export { markGraphLoadFailurePresented as i, withNodeAddSource as n, isGraphLoadFailurePresented as r, deserialiseAndCreate as t };
