import "./rolldown-runtime-CaJFP20m.js";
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
export { isGraphLoadFailurePresented as n, markGraphLoadFailurePresented as r, withNodeAddSource as t };
