import "./rolldown-runtime-CaJFP20m.js";
import { B as createVNode, H as defineComponent, Mt as ref, N as createBlock, Vt as unref, Y as mergeModels, _t as watch, at as openBlock, j as computed, mt as useModel, pt as useId, xt as withCtx } from "./vendor-vue-core-BWdFOYbH.js";
import { u as widgetOptions } from "./widgetEntity-CvPJp3RF.js";
import { _ as toHexFromFormat, c as isColorFormat, r as hexToInt, s as intToHex } from "./colorUtil-MhA7ESio.js";
import { t as AppColorPicker_default } from "./AppColorPicker-H6N8kME8.js";
import { t as WidgetLayoutField_default } from "./WidgetLayoutField-CAPGkOeQ.js";
// src/renderer/extensions/vueNodes/widgets/components/WidgetColorPicker.vue
var WidgetColorPicker_default = /* @__PURE__ */ defineComponent({
	__name: "WidgetColorPicker",
	props: /*@__PURE__*/ mergeModels({
		widgetId: {},
		displayLabel: {}
	}, {
		"modelValue": { required: true },
		"modelModifiers": {}
	}),
	emits: ["update:modelValue"],
	setup(__props) {
		const modelValue = useModel(__props, "modelValue");
		const inputId = useId();
		const format = computed(() => {
			const { format: optionFormat } = widgetOptions(__props.widgetId);
			return optionFormat === "int" || isColorFormat(optionFormat) ? optionFormat : "hex";
		});
		function toPickerValue(value) {
			if (format.value === "int") return typeof value === "number" ? intToHex(value) : "#000000";
			return toHexFromFormat(value || "#000000", format.value);
		}
		const localValue = ref(toPickerValue(modelValue.value));
		watch([modelValue, format], ([newVal]) => {
			localValue.value = toPickerValue(newVal);
		});
		function onUpdate(val) {
			localValue.value = val;
			modelValue.value = format.value === "int" ? hexToInt(val) : val;
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(WidgetLayoutField_default, {
				"widget-id": __props.widgetId,
				"display-label": __props.displayLabel,
				"input-id": unref(inputId)
			}, {
				default: withCtx(() => [createVNode(AppColorPicker_default, {
					modelValue: localValue.value,
					"onUpdate:modelValue": [_cache[0] || (_cache[0] = ($event) => localValue.value = $event), onUpdate],
					"trigger-id": unref(inputId),
					alpha: format.value !== "int",
					align: "end",
					class: "bg-transparent"
				}, null, 8, [
					"modelValue",
					"trigger-id",
					"alpha"
				])]),
				_: 1
			}, 8, [
				"widget-id",
				"display-label",
				"input-id"
			]);
		};
	}
});
export { WidgetColorPicker_default as default };
