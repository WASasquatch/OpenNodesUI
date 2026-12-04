import "./rolldown-runtime-CaJFP20m.js";
import { B as createVNode, F as createElementBlock, H as defineComponent, I as createPropsRestProxy, Kt as toDisplayString, L as createSlots, Mt as ref, N as createBlock, P as createCommentVNode, Ut as normalizeClass, Vt as unref, W as guardReactiveProps, Wt as normalizeProps, X as mergeProps, Y as mergeModels, at as openBlock, ct as renderSlot, j as computed, mt as useModel, xt as withCtx, z as createTextVNode, zt as toValue } from "./vendor-vue-core-BWdFOYbH.js";
import { t as cn } from "./src-CRNdkwpF.js";
import { At as ContextMenuPortal_default, Mt as ContextMenuRoot_default, Nt as injectContextMenuRootContext, jt as ContextMenuContent_default$1, kt as ContextMenuTrigger_default, wn as useForwardPropsEmits } from "./vendor-reka-ui-Bc6pe1Ln.js";
import { t as Button_default } from "./Button-Bvo9i84s.js";
import { t as useDialogStore } from "./dialogStore-Crqspivj.js";
import { n as menuContentClass } from "./menuStyles-CY1HWrHK.js";
import { r as MenuItems_default } from "./Menu-B9pk4k3V.js";
// packages/design-system/src/components/confirm/ConfirmBody.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$2 = { class: "flex flex-col border-t p-4 text-sm/5 wrap-break-word text-muted-foreground" };
// packages/design-system/src/components/confirm/ConfirmBody.vue
var ConfirmBody_default = /* @__PURE__ */ defineComponent({
	__name: "ConfirmBody",
	props: {
		promptText: {},
		preserveNewlines: {
			type: Boolean,
			default: false
		}
	},
	setup(__props) {
		const promptTextReal = computed(() => toValue(__props.promptText));
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$2, [promptTextReal.value ? (openBlock(), createElementBlock("p", {
				key: 0,
				class: normalizeClass(unref(cn)("m-0", __props.preserveNewlines && "whitespace-pre-line"))
			}, toDisplayString(promptTextReal.value), 3)) : createCommentVNode("", true)]);
		};
	}
});
// packages/design-system/src/components/confirm/ConfirmFooter.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$1 = { class: "flex w-full flex-wrap items-center justify-end gap-4 p-4" };
// packages/design-system/src/components/confirm/ConfirmFooter.vue
var ConfirmFooter_default = /* @__PURE__ */ defineComponent({
	__name: "ConfirmFooter",
	props: {
		cancelText: {},
		confirmText: {},
		confirmClass: {},
		confirmVariant: {},
		optionsDisabled: {}
	},
	emits: ["cancel", "confirm"],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		const settled = ref(false);
		const disabled = computed(() => settled.value || toValue(__props.optionsDisabled));
		function settle(choice) {
			if (settled.value) return;
			settled.value = true;
			if (choice === "cancel") emit("cancel");
			else emit("confirm");
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("section", _hoisted_1$1, [createVNode(unref(Button_default), {
				disabled: disabled.value,
				variant: "muted-textonly",
				size: "lg",
				autofocus: "",
				onClick: _cache[0] || (_cache[0] = ($event) => settle("cancel"))
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(__props.cancelText), 1)]),
				_: 1
			}, 8, ["disabled"]), createVNode(unref(Button_default), {
				disabled: disabled.value,
				variant: __props.confirmVariant ?? "textonly",
				size: "lg",
				class: normalizeClass(__props.confirmClass),
				onClick: _cache[1] || (_cache[1] = ($event) => settle("confirm"))
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(__props.confirmText), 1)]),
				_: 1
			}, 8, [
				"disabled",
				"variant",
				"class"
			])]);
		};
	}
});
// packages/design-system/src/components/confirm/ConfirmHeader.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: "flex items-center gap-2 p-4 text-sm font-normal" };
var _hoisted_2 = {
	key: 1,
	class: "flex-auto"
};
// packages/design-system/src/components/confirm/ConfirmHeader.vue
var ConfirmHeader_default = /* @__PURE__ */ defineComponent({
	__name: "ConfirmHeader",
	props: {
		title: {},
		icon: {}
	},
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1, [__props.icon ? (openBlock(), createElementBlock("i", {
				key: 0,
				class: normalizeClass(__props.icon),
				"aria-hidden": "true"
			}, null, 2)) : createCommentVNode("", true), __props.title ? (openBlock(), createElementBlock("span", _hoisted_2, toDisplayString(__props.title), 1)) : createCommentVNode("", true)]);
		};
	}
});
// src/components/dialog/confirm/confirmDialog.ts
function showConfirmDialog(options) {
	const dialogStore = useDialogStore();
	const { key, headerProps, props, footerProps } = options;
	return dialogStore.showDialog({
		key,
		headerComponent: ConfirmHeader_default,
		component: ConfirmBody_default,
		footerComponent: ConfirmFooter_default,
		headerProps,
		props,
		footerProps,
		dialogComponentProps: { flush: true }
	});
}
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
export { ContextMenuContent_default as n, showConfirmDialog as r, ContextMenu_default as t };
