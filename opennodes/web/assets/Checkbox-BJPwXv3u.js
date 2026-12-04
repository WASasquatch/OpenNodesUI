import "./rolldown-runtime-CaJFP20m.js";
import { B as createVNode, H as defineComponent, M as createBaseVNode, N as createBlock, Ut as normalizeClass, Vt as unref, W as guardReactiveProps, Wt as normalizeProps, X as mergeProps, at as openBlock, ct as renderSlot, xt as withCtx } from "./vendor-vue-core-BWdFOYbH.js";
import { Cr as reactiveOmit, Lt as CheckboxIndicator_default, Rt as CheckboxRoot_default, wn as useForwardPropsEmits } from "./vendor-reka-ui-Bc6pe1Ln.js";
import { t as cn } from "./src-CRNdkwpF.js";
// packages/design-system/src/components/checkbox/Checkbox.vue
var Checkbox_default = /* @__PURE__ */ defineComponent({
	__name: "Checkbox",
	props: {
		defaultValue: {},
		modelValue: {},
		disabled: { type: Boolean },
		value: {},
		id: {},
		trueValue: {},
		falseValue: {},
		asChild: { type: Boolean },
		as: {},
		name: {},
		required: { type: Boolean },
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	emits: ["update:modelValue"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emits = __emit;
		const forwarded = useForwardPropsEmits(reactiveOmit(props, "class"), emits);
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(CheckboxRoot_default), mergeProps(unref(forwarded), {
				"data-slot": "checkbox",
				class: unref(cn)("inline-flex size-4 shrink-0 cursor-pointer items-center justify-center rounded-sm border bg-transparent text-background transition-colors outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:border-foreground data-[state=checked]:bg-foreground data-[state=indeterminate]:border-foreground data-[state=indeterminate]:bg-foreground", props.class)
			}), {
				default: withCtx((slotProps) => [createVNode(unref(CheckboxIndicator_default), { class: "flex items-center justify-center" }, {
					default: withCtx(() => [renderSlot(_ctx.$slots, "default", normalizeProps(guardReactiveProps(slotProps)), () => [createBaseVNode("i", { class: normalizeClass(unref(cn)("size-3", slotProps.state === "indeterminate" ? "icon-[lucide--minus]" : "icon-[lucide--check]")) }, null, 2)])]),
					_: 2
				}, 1024)]),
				_: 3
			}, 16, ["class"]);
		};
	}
});
export { Checkbox_default as t };
