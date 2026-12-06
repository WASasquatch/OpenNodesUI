import "./rolldown-runtime-CaJFP20m.js";
import { B as createVNode, F as createElementBlock, H as defineComponent, M as createBaseVNode, N as createBlock, P as createCommentVNode, Ut as normalizeClass, Vt as unref, Y as mergeModels, at as openBlock, ct as renderSlot, mt as useModel, xt as withCtx } from "./vendor-vue-core-BWdFOYbH.js";
import { t as cn } from "./src-CRNdkwpF.js";
import { t as deburr } from "./deburr-Dbgg1RpO.js";
import { t as Button_default } from "./Button-BebKufe_.js";
// packages/design-system/src/components/table/tableUtils.ts
var collator = new Intl.Collator(void 0, { numeric: true });
function normalizeSearchText(text) {
	return deburr(text).toLocaleLowerCase();
}
function filterByQuery(items, query, getSearchFields) {
	const normalizedQuery = normalizeSearchText(query.trim());
	return items.filter((item) => getSearchFields(item).some((field) => normalizeSearchText(field).includes(normalizedQuery)));
}
function sortByText(items, direction, getText) {
	if (!direction) return [...items];
	return [...items].sort((a, b) => {
		const result = collator.compare(getText(a), getText(b));
		return direction === "ascending" ? result : -result;
	});
}
// packages/design-system/src/components/table/Table.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = { class: "w-full table-fixed caption-bottom border-separate border-spacing-0 text-sm" };
// packages/design-system/src/components/table/Table.vue
var Table_default = /* @__PURE__ */ defineComponent({
	__name: "Table",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass(unref(cn)("relative w-full overflow-auto rounded-lg border", __props.class)) }, [createBaseVNode("table", _hoisted_1, [renderSlot(_ctx.$slots, "default")])], 2);
		};
	}
});
// packages/design-system/src/components/table/TableBody.vue
var TableBody_default = /* @__PURE__ */ defineComponent({
	__name: "TableBody",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("tbody", { class: normalizeClass(unref(cn)("[&_tr:last-child]:border-0", __props.class)) }, [renderSlot(_ctx.$slots, "default")], 2);
		};
	}
});
// packages/design-system/src/components/table/TableCell.vue
var TableCell_default = /* @__PURE__ */ defineComponent({
	__name: "TableCell",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("td", { class: normalizeClass(unref(cn)("px-2 py-2.5 align-middle whitespace-nowrap", __props.class)) }, [renderSlot(_ctx.$slots, "default")], 2);
		};
	}
});
// packages/design-system/src/components/table/TableHead.vue
var TableHead_default = /* @__PURE__ */ defineComponent({
	__name: "TableHead",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("th", {
				scope: "col",
				class: normalizeClass(unref(cn)("h-10 px-2 text-left align-middle font-normal whitespace-nowrap text-muted-foreground", __props.class))
			}, [renderSlot(_ctx.$slots, "default")], 2);
		};
	}
});
// packages/design-system/src/components/table/TableHeader.vue
var TableHeader_default = /* @__PURE__ */ defineComponent({
	__name: "TableHeader",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("thead", { class: normalizeClass(unref(cn)("[&_tr]:border-b [&_tr]:border-border/30", __props.class)) }, [renderSlot(_ctx.$slots, "default")], 2);
		};
	}
});
// packages/design-system/src/components/table/TableRow.vue
var TableRow_default = /* @__PURE__ */ defineComponent({
	__name: "TableRow",
	props: { class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } },
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("tr", { class: normalizeClass(unref(cn)("border-b border-border/30 transition-colors hover:bg-secondary/50 focus-visible:outline-1 focus-visible:-outline-offset-1 focus-visible:outline-ring data-[state=selected]:bg-secondary/50", __props.class)) }, [renderSlot(_ctx.$slots, "default")], 2);
		};
	}
});
// packages/design-system/src/components/table/TableSortHead.vue
var TableSortHead_default = /* @__PURE__ */ defineComponent({
	__name: "TableSortHead",
	props: /*@__PURE__*/ mergeModels({ class: { type: [
		Boolean,
		null,
		String,
		Object,
		Array
	] } }, {
		"direction": { default: null },
		"directionModifiers": {}
	}),
	emits: ["update:direction"],
	setup(__props) {
		const direction = useModel(__props, "direction");
		function toggle() {
			direction.value = direction.value === "ascending" ? "descending" : "ascending";
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(TableHead_default, {
				class: normalizeClass(__props.class),
				"aria-sort": direction.value ?? "none"
			}, {
				default: withCtx(() => [createVNode(unref(Button_default), {
					variant: "link",
					size: "link",
					onClick: toggle
				}, {
					default: withCtx(() => [renderSlot(_ctx.$slots, "default"), direction.value ? (openBlock(), createElementBlock("i", {
						key: 0,
						class: normalizeClass(direction.value === "ascending" ? "icon-[lucide--arrow-up]" : "icon-[lucide--arrow-down]"),
						"aria-hidden": "true"
					}, null, 2)) : createCommentVNode("", true)]),
					_: 3
				})]),
				_: 3
			}, 8, ["class", "aria-sort"]);
		};
	}
});
export { TableCell_default as a, filterByQuery as c, TableHead_default as i, sortByText as l, TableRow_default as n, TableBody_default as o, TableHeader_default as r, Table_default as s, TableSortHead_default as t };
