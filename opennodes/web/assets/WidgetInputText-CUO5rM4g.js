import "./rolldown-runtime-CaJFP20m.js";
import { B as createVNode, H as defineComponent, N as createBlock, P as createCommentVNode, Vt as unref, X as mergeProps, Y as mergeModels, at as openBlock, j as computed, mt as useModel, pt as useId, xt as withCtx } from "./vendor-vue-core-BWdFOYbH.js";
import { t as Loader_default } from "./Loader-B85YifJu.js";
import { t as Input_default } from "./Input-Dh553WsP.js";
import { c as widgetName, u as widgetOptions } from "./widgetEntity-_ghioOkA.js";
import { t as cn } from "./src-CRNdkwpF.js";
import { a as filterWidgetProps, n as INPUT_EXCLUDED_PROPS } from "./widgetPropFilter-BmruJmtj.js";
import { t as WidgetInputBaseClass } from "./layout-ChteZZDZ.js";
import { t as WidgetLayoutField_default } from "./WidgetLayoutField-C9n7CGUD.js";
// src/renderer/extensions/vueNodes/widgets/components/WidgetInputText.vue
var WidgetInputText_default = /* @__PURE__ */ defineComponent({
	__name: "WidgetInputText",
	props: /*@__PURE__*/ mergeModels({
		widgetId: {},
		displayLabel: {},
		size: { default: "medium" },
		invalid: {
			type: Boolean,
			default: false
		},
		loading: {
			type: Boolean,
			default: false
		}
	}, {
		"modelValue": { default: "" },
		"modelModifiers": {}
	}),
	emits: ["update:modelValue"],
	setup(__props) {
		const options = computed(() => widgetOptions(__props.widgetId));
		const modelValue = useModel(__props, "modelValue");
		const inputId = useId();
		const filteredProps = computed(() => filterWidgetProps(options.value, INPUT_EXCLUDED_PROPS));
		const isReadOnly = computed(() => Boolean(options.value.read_only || options.value.disabled));
		return (_ctx, _cache) => {
			return openBlock(), createBlock(WidgetLayoutField_default, {
				"data-testid": "widget-text-row",
				"widget-id": __props.widgetId,
				"display-label": __props.displayLabel,
				"input-id": unref(inputId),
				"value-text": modelValue.value,
				"full-width-control": "",
				"root-class": unref(cn)(!isReadOnly.value && "hover:bg-muted", __props.size === "large" && "py-3 text-sm", __props.invalid && "border border-destructive")
			}, {
				default: withCtx(() => [__props.loading ? (openBlock(), createBlock(Loader_default, {
					key: 0,
					size: "sm",
					class: "absolute top-1/2 left-3 z-10 -translate-y-1/2 text-foreground"
				})) : createCommentVNode("", true), createVNode(unref(Input_default), mergeProps(filteredProps.value, {
					id: unref(inputId),
					modelValue: modelValue.value,
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => modelValue.value = $event),
					class: unref(cn)(unref(WidgetInputBaseClass), "h-auto min-w-[4ch] truncate", __props.size === "large" ? "py-3" : "text-xs", "absolute inset-0 h-full px-2 text-right not-disabled:bg-transparent focus-visible:ring-0 aria-invalid:ring-0", __props.loading && "pl-9"),
					size: 1,
					"data-part": "widget-text-input",
					"data-size": __props.size,
					"aria-label": unref(widgetName)(__props.widgetId),
					"aria-invalid": __props.invalid || void 0,
					readonly: isReadOnly.value
				}), null, 16, [
					"id",
					"modelValue",
					"class",
					"data-size",
					"aria-label",
					"aria-invalid",
					"readonly"
				])]),
				_: 1
			}, 8, [
				"widget-id",
				"display-label",
				"input-id",
				"value-text",
				"root-class"
			]);
		};
	}
});
export { WidgetInputText_default as default };
