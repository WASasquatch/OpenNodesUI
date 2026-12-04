import "./rolldown-runtime-CaJFP20m.js";
import { Jn as useEventListener } from "./vendor-reka-ui-Bc6pe1Ln.js";
import { Ft as shallowRef, bt as watchSyncEffect, j as computed } from "./vendor-vue-core-BWdFOYbH.js";
import { n as useApp } from "./appInstance-DSTXvDjX.js";
// src/composables/useLiveGraphNode.ts
/** The node `resolve` returns, resolved again each time the root graph is configured. */
function useLiveGraphNode(resolve) {
	const node = shallowRef();
	const refresh = () => node.value = resolve() ?? void 0;
	watchSyncEffect(refresh);
	useEventListener(() => useApp().rootGraphOrUndefined?.events, "configured", refresh);
	return computed(() => node.value);
}
export { useLiveGraphNode as t };
