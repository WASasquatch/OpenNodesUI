import "./rolldown-runtime-CaJFP20m.js";
import { F as createElementBlock, H as defineComponent, N as createBlock, Vt as unref, X as mergeProps, at as openBlock, j as computed } from "./vendor-vue-core-BWdFOYbH.js";
import { r as purify_default } from "./vendor-markdown-DTzIGW6W.js";
import { t as renderMarkdownToHtml } from "./markdownRendererUtil-rj3A_81O.js";
// packages/design-system/src/components/common/SanitizedHtml.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = ["innerHTML"];
var _hoisted_2 = ["innerHTML"];
// packages/design-system/src/components/common/SanitizedHtml.vue
var SanitizedHtml_default = /* @__PURE__ */ defineComponent({
	inheritAttrs: false,
	__name: "SanitizedHtml",
	props: {
		html: {},
		as: { default: "div" },
		profile: { default: "default" }
	},
	setup(__props) {
		const purifier = purify_default(window);
		purifier.addHook("uponSanitizeAttribute", (node, data) => {
			if (data.attrName !== "style") return;
			if (__props.profile !== "highlighted-code" || !(node instanceof HTMLSpanElement)) {
				data.keepAttr = false;
				return;
			}
			const source = document.createElement("span").style;
			const allowed = document.createElement("span").style;
			source.cssText = data.attrValue;
			for (const property of [
				"color",
				"font-style",
				"font-weight"
			]) allowed.setProperty(property, source.getPropertyValue(property));
			data.attrValue = allowed.cssText;
			data.keepAttr = data.attrValue.length > 0;
		});
		const sanitizedHtml = computed(() => purifier.sanitize(__props.html, {
			ADD_TAGS: ["video", "source"],
			ADD_ATTR: [
				"controls",
				"autoplay",
				"loop",
				"muted",
				"preload",
				"poster",
				"target",
				"rel"
			],
			FORBID_TAGS: [
				"form",
				"input",
				"button"
			],
			FORBID_ATTR: __props.profile === "highlighted-code" ? [] : ["style"]
		}));
		return (_ctx, _cache) => {
			return __props.as === "span" ? (openBlock(), createElementBlock("span", mergeProps({ key: 0 }, _ctx.$attrs, { innerHTML: sanitizedHtml.value }), null, 16, _hoisted_1)) : (openBlock(), createElementBlock("div", mergeProps({ key: 1 }, _ctx.$attrs, { innerHTML: sanitizedHtml.value }), null, 16, _hoisted_2));
		};
	}
});
// src/renderer/extensions/vueNodes/widgets/components/MarkdownView.vue
var MarkdownView_default = /* @__PURE__ */ defineComponent({
	__name: "MarkdownView",
	props: { markdown: {} },
	setup(__props) {
		const html = computed(() => renderMarkdownToHtml(__props.markdown));
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(SanitizedHtml_default), {
				class: "comfy-markdown-content size-full min-h-16 overflow-y-auto rounded-lg text-foreground contain-size",
				tabindex: "0",
				"data-markdown-preview": "",
				"data-capture-wheel": "true",
				role: "region",
				html: html.value
			}, null, 8, ["html"]);
		};
	}
});
export { SanitizedHtml_default as n, MarkdownView_default as t };
