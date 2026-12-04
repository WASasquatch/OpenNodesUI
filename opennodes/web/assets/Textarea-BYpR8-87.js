import "./rolldown-runtime-CaJFP20m.js";
import { F as createElementBlock, H as defineComponent, St as withDirectives, Ut as normalizeClass, Vt as unref, Y as mergeModels, at as openBlock, b as vModelText, gt as useTemplateRef, mt as useModel } from "./vendor-vue-core-BWdFOYbH.js";
import { t as cn } from "./src-CRNdkwpF.js";
// packages/design-system/src/components/textarea/Textarea.vue
var Textarea_default = /* @__PURE__ */ defineComponent({
	__name: "Textarea",
	props: /*@__PURE__*/ mergeModels({ class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } }, {
		"modelValue": {},
		"modelModifiers": {}
	}),
	emits: ["update:modelValue"],
	setup(__props, { expose: __expose }) {
		const modelValue = useModel(__props, "modelValue");
		const textareaEl = useTemplateRef("textareaEl");
		__expose({ focus: () => textareaEl.value?.focus() });
		return (_ctx, _cache) => {
			return withDirectives((openBlock(), createElementBlock("textarea", {
				ref_key: "textareaEl",
				ref: textareaEl,
				"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => modelValue.value = $event),
				class: normalizeClass(unref(cn)("flex min-h-16 w-full scrollbar-gutter-stable rounded-lg border-none bg-secondary px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 aria-invalid:ring-1 aria-invalid:ring-destructive", __props.class))
			}, null, 2)), [[vModelText, modelValue.value]]);
		};
	}
});
export { Textarea_default as t };
