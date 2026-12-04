import "./rolldown-runtime-CaJFP20m.js";
import { Jn as useEventListener } from "./vendor-reka-ui-Bc6pe1Ln.js";
import { zt as toValue } from "./vendor-vue-core-BWdFOYbH.js";
// src/composables/useDismissableOverlay.ts
var isNode = (value) => value instanceof Node;
var isInside = (target, element) => !!element?.contains(target);
function useDismissableOverlay({ isOpen, getOverlayEl, onDismiss, getTriggerEl, dismissOnScroll = false }) {
	const dismissIfOutside = (event) => {
		if (!toValue(isOpen)) return;
		const overlay = getOverlayEl();
		if (!overlay) return;
		if (!isNode(event.target)) {
			onDismiss();
			return;
		}
		if (isInside(event.target, overlay) || isInside(event.target, getTriggerEl?.())) return;
		onDismiss();
	};
	useEventListener(window, "pointerdown", dismissIfOutside, { capture: true });
	if (dismissOnScroll) useEventListener(window, "scroll", dismissIfOutside, {
		capture: true,
		passive: true
	});
}
export { useDismissableOverlay as t };
