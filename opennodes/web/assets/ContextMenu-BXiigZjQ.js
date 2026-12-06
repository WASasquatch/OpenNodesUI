import "./rolldown-runtime-CaJFP20m.js";
import { B as createVNode, H as defineComponent, I as createPropsRestProxy, L as createSlots, N as createBlock, Vt as unref, W as guardReactiveProps, Wt as normalizeProps, X as mergeProps, Y as mergeModels, at as openBlock, ct as renderSlot, mt as useModel, xt as withCtx, zt as toValue } from "./vendor-vue-core-BWdFOYbH.js";
import { At as ContextMenuPortal_default, Mt as ContextMenuRoot_default, Nt as injectContextMenuRootContext, jt as ContextMenuContent_default$1, kt as ContextMenuTrigger_default, wn as useForwardPropsEmits } from "./vendor-reka-ui-DqwK0Pos.js";
import { t as cn } from "./src-CRNdkwpF.js";
import { n as menuContentClass } from "./menuStyles-CY1HWrHK.js";
import { r as MenuItems_default } from "./Menu-CWT12fhN.js";
// packages/design-system/src/components/menu/ContextMenuContent.vue
var ContextMenuContent_default = /* @__PURE__ */ defineComponent({
	inheritAttrs: false,
	__name: "ContextMenuContent",
	props: {
		forceMount: { type: Boolean },
		loop: { type: Boolean },
		memoDependencies: {},
		sideFlip: { type: Boolean },
		alignOffset: {},
		alignFlip: { type: Boolean },
		avoidCollisions: { type: Boolean },
		collisionBoundary: {},
		collisionPadding: {},
		hideShiftedArrow: { type: Boolean },
		sticky: {},
		hideWhenDetached: { type: Boolean },
		positionStrategy: {},
		disableUpdateOnLayoutShift: { type: Boolean },
		prioritizePosition: { type: Boolean },
		reference: {},
		asChild: { type: Boolean },
		as: {},
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(__props, { emit: __emit }) {
		const restProps = createPropsRestProxy(__props, ["class"]);
		const forwarded = useForwardPropsEmits(restProps, __emit);
		const rootContext = injectContextMenuRootContext();
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(ContextMenuPortal_default), { key: Number(unref(rootContext).open.value) }, {
				default: withCtx(() => [createVNode(unref(ContextMenuContent_default$1), mergeProps({
					...unref(forwarded),
					..._ctx.$attrs
				}, { class: unref(cn)(unref(menuContentClass), __props.class) }), {
					default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
					_: 3
				}, 16, ["class"])]),
				_: 3
			});
		};
	}
});
// packages/design-system/src/components/menu/ContextMenu.vue
var ContextMenu_default = /* @__PURE__ */ defineComponent({
	inheritAttrs: false,
	__name: "ContextMenu",
	props: /*@__PURE__*/ mergeModels({
		id: {},
		model: {}
	}, {
		"open": {
			type: Boolean,
			default: false
		},
		"openModifiers": {}
	}),
	emits: ["update:open"],
	setup(__props) {
		const open = useModel(__props, "open");
		function setOpen(value) {
			open.value = value && __props.model.some((item) => toValue(item.visible) !== false);
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(ContextMenuRoot_default), {
				open: open.value,
				modal: false,
				"onUpdate:open": setOpen
			}, {
				default: withCtx(() => [createVNode(unref(ContextMenuTrigger_default), { "as-child": "" }, {
					default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
					_: 3
				}), createVNode(ContextMenuContent_default, mergeProps({ id: __props.id }, _ctx.$attrs, { class: "max-h-(--reka-context-menu-content-available-height)" }), {
					default: withCtx(() => [createVNode(MenuItems_default, {
						items: __props.model,
						onSelect: _cache[0] || (_cache[0] = ($event) => open.value = false)
					}, createSlots({ _: 2 }, [_ctx.$slots.item ? {
						name: "item",
						fn: withCtx((slotProps) => [renderSlot(_ctx.$slots, "item", normalizeProps(guardReactiveProps(slotProps)))]),
						key: "0"
					} : void 0]), 1032, ["items"])]),
					_: 3
				}, 16, ["id"])]),
				_: 3
			}, 8, ["open"]);
		};
	}
});
export { ContextMenuContent_default as n, ContextMenu_default as t };
