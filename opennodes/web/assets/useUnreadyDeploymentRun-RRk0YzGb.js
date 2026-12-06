import "./rolldown-runtime-CaJFP20m.js";
import { F as createElementBlock, H as defineComponent, I as createPropsRestProxy, M as createBaseVNode, N as createBlock, Ut as normalizeClass, Vt as unref, X as mergeProps, at as openBlock, ct as renderSlot, j as computed, xt as withCtx } from "./vendor-vue-core-BWdFOYbH.js";
import { t as cn } from "./src-CRNdkwpF.js";
import { Cn as Primitive, Tn as useForwardProps } from "./vendor-reka-ui-DqwK0Pos.js";
// packages/design-system/src/components/icon/TinyChevronIcon.vue
var TinyChevronIcon_default = /* @__PURE__ */ defineComponent({
	__name: "TinyChevronIcon",
	props: { rotateUp: {
		type: Boolean,
		default: false
	} },
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("svg", {
				class: normalizeClass(["h-[5px] min-h-[5px] w-[8px] min-w-[8px]", { "rotate-180": __props.rotateUp }]),
				xmlns: "http://www.w3.org/2000/svg",
				width: "8",
				height: "5",
				viewBox: "0 0 8 5",
				fill: "none",
				"aria-hidden": "true"
			}, [..._cache[0] || (_cache[0] = [createBaseVNode("path", {
				d: "M0.650391 0.649902L3.65039 3.6499L6.65039 0.649902",
				stroke: "currentColor",
				"stroke-width": "1.3",
				"stroke-linecap": "round",
				"stroke-linejoin": "round"
			}, null, -1)])], 2);
		};
	}
});
// packages/design-system/src/components/button-group/ButtonGroup.vue
var ButtonGroup_default = /* @__PURE__ */ defineComponent({
	__name: "ButtonGroup",
	props: {
		class: {
			type: [
				Boolean,
				null,
				String,
				Object,
				Array
			],
			default: ""
		},
		asChild: { type: Boolean },
		as: { default: "div" }
	},
	setup(__props) {
		const restProps = createPropsRestProxy(__props, ["as", "class"]);
		const forwardedProps = useForwardProps(restProps);
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Primitive), mergeProps(unref(forwardedProps), {
				as: __props.as,
				class: unref(cn)("inline-flex items-stretch overflow-hidden rounded-md", __props.class)
			}), {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 16, ["as", "class"]);
		};
	}
});
// src/platform/workspace/composables/useUnreadyDeploymentRun.ts
var useUnreadyDeploymentRun = (..._aRest) => ({
	isSwitcherOnScreen: computed(() => false),
	unreadyReason: computed(() => null),
	openSwitcherInsteadOfRun: async (_a0, ..._aRest) => false
});
export { ButtonGroup_default as n, TinyChevronIcon_default as r, useUnreadyDeploymentRun as t };
