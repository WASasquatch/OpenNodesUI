import "./rolldown-runtime-CaJFP20m.js";
import { F as createElementBlock, H as defineComponent, Ut as normalizeClass, Vt as unref, at as openBlock } from "./vendor-vue-core-BWdFOYbH.js";
import { t as cn } from "./src-CRNdkwpF.js";
// packages/design-system/src/components/skeleton/Skeleton.vue
var Skeleton_default = /* @__PURE__ */ defineComponent({
	__name: "Skeleton",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				"data-slot": "skeleton",
				class: normalizeClass(unref(cn)("animate-pulse rounded-md bg-secondary", __props.class))
			}, null, 2);
		};
	}
});
export { Skeleton_default as t };
