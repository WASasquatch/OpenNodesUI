import "./rolldown-runtime-CaJFP20m.js";
import { B as createVNode, H as defineComponent, M as createBaseVNode, N as createBlock, Vt as unref, at as openBlock, ct as renderSlot, xt as withCtx } from "./vendor-vue-core-BWdFOYbH.js";
import { bn as DialogClose_default$1 } from "./vendor-reka-ui-Bc6pe1Ln.js";
import { t as Button_default } from "./Button-Bvo9i84s.js";
// packages/design-system/src/components/dialog/DialogClose.vue
var DialogClose_default = /* @__PURE__ */ defineComponent({
	__name: "DialogClose",
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(DialogClose_default$1), { "as-child": "" }, {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default", {}, () => [createVNode(unref(Button_default), {
					size: "icon",
					variant: "muted-textonly"
				}, {
					default: withCtx(() => [..._cache[0] || (_cache[0] = [createBaseVNode("i", { class: "icon-[lucide--x]" }, null, -1)])]),
					_: 1
				})])]),
				_: 3
			});
		};
	}
});
export { DialogClose_default as t };
