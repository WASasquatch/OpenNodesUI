import { r as __name } from "./rolldown-runtime-CaJFP20m.js";
import { n as reportError } from "./reportError-CbbPP0ts.js";
import { B as createVNode, C as withModifiers, Dt as isRef, F as createElementBlock, Ft as shallowRef, Gt as normalizeStyle, H as defineComponent, Kt as toDisplayString, Lt as toRef, M as createBaseVNode, Mt as ref, N as createBlock, P as createCommentVNode, S as withKeys, St as withDirectives, T as Fragment, Ut as normalizeClass, Vt as unref, X as mergeProps, Y as mergeModels, Z as nextTick, _t as watch, at as openBlock, b as vModelText, ct as renderSlot, et as onBeforeUnmount, j as computed, kt as onScopeDispose, lt as resolveComponent, mt as useModel, nt as onMounted, pt as useId, st as renderList, xt as withCtx, z as createTextVNode, zt as toValue } from "./vendor-vue-core-BWdFOYbH.js";
import { t as cn } from "./src-CRNdkwpF.js";
import { n as useI18n } from "./vendor-i18n-Ax9tlxLp.js";
import { $n as useInfiniteScroll, Er as refDebounced, Fr as whenever, Jn as useEventListener, Kn as useElementSize, Rn as useAsyncState, Un as useDropZone, fn as VisuallyHidden_default, mr as useStorage, pr as useScroll, xr as createSharedComposable } from "./vendor-reka-ui-DqwK0Pos.js";
import { E as DialogTitle_default, k as useSettingsDialog } from "./dialogService-BB1XGQtq.js";
import { G as zErrorResponse, S as throwIfAborted, W as zCompleteModelUploadResponse, a as safeLocalStorage, b as combineAbortSignals, et as zStartModelUploadResponse, o as safeSessionStorage, t as api, x as createTimeoutSignal, y as awaitWithAbort } from "./api-VCrl6gdc.js";
import { fi as clamp } from "./litegraph-Bvj9WUqe.js";
import { y as uniqWith } from "./mediaUploadUtil-DgsimqcQ.js";
import { t as debounce } from "./debounce-CY34XcKM.js";
import { t as Button_default } from "./Button-BebKufe_.js";
import { t as clamp$1 } from "./clamp-CAc31wBR.js";
import { n as useApp } from "./appInstance-CKOGj5wY.js";
import { t as useFeatureFlags } from "./useFeatureFlags-Du65MoIX.js";
import { c as st } from "./i18n-Cn5EEVxZ.js";
import { u as formatSize } from "./formatUtil-BqHWqhxb.js";
import { t as useDialogStore } from "./dialogStore-Crqspivj.js";
import { t as Input_default } from "./Input-Dh553WsP.js";
import { t as Loader_default } from "./Loader-B85YifJu.js";
import { t as _plugin_vue_export_helper_default } from "./_plugin-vue_export-helper-D6QAf96S.js";
import { A as useTeamWorkspaceStore, F as useDeploymentPickStore, M as assetService, N as useModelToNodeStore, n as isDownloadCancelled, r as useAssetDownloadStore, t as useAssetsStore } from "./assetsStore-Upxuquzj.js";
import { T as toModelTypeTag, i as getAssetBaseModels, l as getAssetFilename, o as getAssetCategories, w as stripModelTypePrefix } from "./metadata-YMoBr7vu.js";
import { i as Dialog_default, n as DialogOverlay_default, r as DialogContent_default, t as DialogPortal_default } from "./DialogPortal-D6l5bq2J.js";
import { t as AppSingleSelect_default } from "./AppSingleSelect-D7EXWrof.js";
import { n as RadioGroup_default, t as RadioGroupItem_default } from "./RadioGroupItem-BsHolbMa.js";
// src/platform/storage/useSafeStorage.ts
/** VueUse `useStorage` bound to `safeLocalStorage`; never throws when storage is blocked. */
function useSafeLocalStorage(key, defaults, options) {
	return useStorage(key, defaults, safeLocalStorage.asStorage(), options);
}
function useSafeSessionStorage(key, defaults, options) {
	return useStorage(key, defaults, safeSessionStorage.asStorage(), options);
}
// packages/design-system/src/components/common/virtualGridAnchor.ts
/** The item under `focus` (relative to the scroller's top-left), given the first track's left edge and the track-plus-gap stride, and how far into its row the focus sits. */
function anchorAt(focus, grid) {
	const rows = (grid.scrollTop + focus.y - grid.rowTop) / grid.rowPitch;
	const row = Math.max(0, Math.floor(rows));
	const col = clamp$1(Math.floor((focus.x - grid.trackLeft) / grid.stride), 0, grid.cols - 1);
	return {
		index: row * grid.cols + col,
		rowFraction: Math.max(0, rows - row),
		focusY: focus.y
	};
}
/** The scroll offset that puts `anchor` back under its focus point after the grid reflows. */
function scrollTopFor(anchor, cols, { rowTop, rowPitch }) {
	const row = Math.floor(anchor.index / cols);
	return Math.max(0, rowTop + (row + anchor.rowFraction) * rowPitch - anchor.focusY);
}
// packages/design-system/src/components/common/VirtualGrid.vue
var VirtualGrid_default = /* @__PURE__ */ defineComponent({
	__name: "VirtualGrid",
	props: {
		items: {},
		gridStyle: {},
		bufferRows: { default: 1 },
		resizeDebounce: { default: 64 },
		defaultItemHeight: { default: 200 },
		defaultItemWidth: { default: 200 },
		maxColumns: { default: () => Infinity },
		minItemWidth: {},
		maxItemWidth: {},
		onLoadMore: { type: Function },
		canLoadMore: {
			type: Boolean,
			default: false
		}
	},
	setup(__props) {
		const itemHeight = ref(__props.defaultItemHeight);
		const itemWidth = ref(__props.defaultItemWidth);
		const rowGap = ref(0);
		const rowTop = ref(0);
		const rowPitch = computed(() => itemHeight.value + rowGap.value);
		const container = ref(null);
		const grid = ref(null);
		const { width, height } = useElementSize(container);
		const { y: scrollY } = useScroll(container, { eventListenerOptions: { passive: true } });
		const cols = computed(() => {
			if (__props.maxColumns === Infinity) return Math.floor(width.value / itemWidth.value) || 1;
			if (!__props.minItemWidth) return __props.maxColumns;
			return clamp(Math.floor(width.value / __props.minItemWidth), 1, __props.maxColumns);
		});
		const mergedGridStyle = computed(() => {
			if (__props.maxColumns === Infinity) return __props.gridStyle;
			return {
				...__props.gridStyle,
				gridTemplateColumns: `repeat(${cols.value}, minmax(0, ${__props.maxItemWidth ? `${__props.maxItemWidth}px` : "1fr"}))`
			};
		});
		const viewRows = computed(() => Math.ceil(height.value / itemHeight.value));
		const offsetRows = computed(() => Math.floor(Math.max(0, scrollY.value - rowTop.value) / rowPitch.value));
		const isValidGrid = computed(() => height.value && width.value && __props.items?.length);
		const state = computed(() => {
			const fromRow = offsetRows.value - __props.bufferRows;
			const toRow = offsetRows.value + __props.bufferRows + viewRows.value;
			const fromCol = fromRow * cols.value;
			const toCol = toRow * cols.value;
			const total = __props.items?.length ?? 0;
			const windowSize = Math.max(toCol - fromCol, 0);
			const end = clamp(toCol, 0, total);
			let start = clamp(fromCol, 0, end);
			if (start === end && total > 0) start = Math.max(0, end - windowSize);
			return {
				start,
				end
			};
		});
		const renderedItems = computed(() => isValidGrid.value ? __props.items.slice(state.value.start, state.value.end) : []);
		function rowsToHeight(itemsCount) {
			return `${Math.ceil(itemsCount / cols.value) * rowPitch.value}px`;
		}
		const topSpacerStyle = computed(() => ({ height: rowsToHeight(state.value.start) }));
		const bottomSpacerStyle = computed(() => ({ height: rowsToHeight(__props.items.length - state.value.end) }));
		const distance = 2 * __props.defaultItemHeight * (1 + __props.bufferRows);
		useInfiniteScroll(container, async () => {
			await __props.onLoadMore?.();
		}, {
			canLoadMore: () => __props.canLoadMore,
			distance
		});
		function updateItemSize() {
			if (container.value) {
				const firstItem = container.value.querySelector("[data-virtual-grid-item]");
				if (!firstItem?.clientHeight || !firstItem?.clientWidth) return;
				if (itemHeight.value !== firstItem.clientHeight) itemHeight.value = firstItem.clientHeight;
				if (itemWidth.value !== firstItem.clientWidth) itemWidth.value = firstItem.clientWidth;
				if (grid.value) {
					const style = getComputedStyle(grid.value);
					rowGap.value = pixels(style.rowGap);
					rowTop.value = pixels(style.paddingTop);
				}
			}
		}
		let pointer;
		useEventListener(container, "pointermove", ({ clientX, clientY }) => {
			pointer = {
				clientX,
				clientY
			};
		}, { passive: true });
		useEventListener(container, "pointerleave", () => {
			pointer = void 0;
		});
		function focusPoint(el) {
			if (!pointer) return {
				x: 0,
				y: 0
			};
			const rect = el.getBoundingClientRect();
			return {
				x: pointer.clientX - rect.left,
				y: pointer.clientY - rect.top
			};
		}
		function pixels(length) {
			const value = Number.parseFloat(length);
			return Number.isFinite(value) ? value : 0;
		}
		function trackGeometry(el, trackCols) {
			const firstItem = grid.value?.querySelector("[data-virtual-grid-item]");
			if (!grid.value || !firstItem) return {
				trackLeft: 0,
				stride: width.value / trackCols
			};
			const itemRect = firstItem.getBoundingClientRect();
			return {
				trackLeft: itemRect.left - el.getBoundingClientRect().left,
				stride: itemRect.width + pixels(getComputedStyle(grid.value).columnGap)
			};
		}
		watch([cols, () => __props.maxItemWidth], async ([nextCols], [prevCols]) => {
			const el = container.value;
			if (!el || !isValidGrid.value) return;
			const anchor = anchorAt(focusPoint(el), {
				scrollTop: el.scrollTop,
				rowTop: rowTop.value,
				rowPitch: rowPitch.value,
				cols: prevCols,
				...trackGeometry(el, prevCols)
			});
			await nextTick();
			updateItemSize();
			await nextTick();
			el.scrollTop = scrollTopFor(anchor, nextCols, {
				rowTop: rowTop.value,
				rowPitch: rowPitch.value
			});
		});
		const onResize = debounce(updateItemSize, __props.resizeDebounce);
		watch([width, height], onResize, { flush: "post" });
		watch(() => __props.gridStyle, updateItemSize, { flush: "post" });
		whenever(() => __props.items, updateItemSize, { flush: "post" });
		onBeforeUnmount(() => {
			onResize.cancel();
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", {
				ref_key: "container",
				ref: container,
				class: "h-full scrollbar-thin scrollbar-thumb-(--muted) scrollbar-track-transparent scrollbar-gutter-stable overflow-y-auto [overflow-anchor:none]"
			}, [
				createBaseVNode("div", { style: normalizeStyle(topSpacerStyle.value) }, null, 4),
				createBaseVNode("div", {
					ref_key: "grid",
					ref: grid,
					style: normalizeStyle(mergedGridStyle.value)
				}, [(openBlock(true), createElementBlock(Fragment, null, renderList(renderedItems.value, (item, i) => {
					return openBlock(), createElementBlock("div", {
						key: item.key ?? item.id,
						"data-virtual-grid-item": ""
					}, [renderSlot(_ctx.$slots, "item", {
						item,
						index: state.value.start + i
					})]);
				}), 128))], 4),
				createBaseVNode("div", { style: normalizeStyle(bottomSpacerStyle.value) }, null, 4)
			], 512);
		};
	}
});
// packages/design-system/src/components/search-input/AsyncSearchInput.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$11 = [
	"placeholder",
	"aria-label",
	"autofocus"
];
var _hoisted_2$10 = ["aria-label"];
// packages/design-system/src/components/search-input/AsyncSearchInput.vue
var AsyncSearchInput_default = /* @__PURE__ */ defineComponent({
	__name: "AsyncSearchInput",
	props: /*@__PURE__*/ mergeModels({
		accessibleLabel: {},
		clearLabel: {},
		placeholder: {},
		searcher: {
			type: Function,
			default: async () => {}
		},
		updateKey: {},
		autofocus: {
			type: Boolean,
			default: false
		},
		debounceMs: { default: 250 },
		debounceMaxWaitMs: { default: 1e3 },
		class: { type: [
			Boolean,
			null,
			String,
			Object,
			Array
		] }
	}, {
		"modelValue": { default: "" },
		"modelModifiers": {}
	}),
	emits: /*@__PURE__*/ mergeModels(["enter"], ["update:modelValue"]),
	setup(__props, { expose: __expose, emit: __emit }) {
		const emit = __emit;
		const searchQuery = useModel(__props, "modelValue");
		const inputRef = ref();
		onMounted(() => {
			if (!__props.autofocus) return;
			nextTick(() => inputRef.value?.focus());
		});
		__expose({ focus: () => inputRef.value?.focus() });
		const isQuerying = ref(false);
		const debouncedSearchQuery = refDebounced(searchQuery, __props.debounceMs, { maxWait: __props.debounceMaxWaitMs });
		watch(searchQuery, (value) => {
			isQuerying.value = value !== debouncedSearchQuery.value;
		});
		const updateKeyRef = toRef(() => toValue(__props.updateKey));
		watch([debouncedSearchQuery, updateKeyRef], (_, __, onCleanup) => {
			let isCleanup = false;
			let cleanupFn;
			onCleanup(() => {
				isCleanup = true;
				cleanupFn?.();
			});
			__props.searcher(debouncedSearchQuery.value, (cb) => cleanupFn = cb).catch((error) => {
				console.error("[AsyncSearchInput] searcher failed", error);
			}).finally(() => {
				if (!isCleanup) isQuerying.value = false;
			});
		}, { immediate: true });
		function handleFocus(event) {
			const target = event.target;
			if (target instanceof HTMLInputElement) target.select();
		}
		function handleKeydownEnter(event) {
			if (event.isComposing) return;
			emit("enter", event);
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("label", { class: normalizeClass(unref(cn)("group", "rounded-lg bg-secondary transition-all duration-150", "flex flex-1 items-center", "border-0 text-foreground", "focus-within:ring focus-within:ring-ring", __props.class)) }, [
				createBaseVNode("i", { class: normalizeClass(unref(cn)("ml-2 transition-colors duration-150", isQuerying.value ? "icon-[lucide--loader-circle] animate-spin" : "icon-[lucide--search]", searchQuery.value?.trim() !== "" ? "text-foreground" : "text-muted-foreground group-focus-within:text-foreground group-hover:text-foreground")) }, null, 2),
				withDirectives(createBaseVNode("input", {
					ref_key: "inputRef",
					ref: inputRef,
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => searchQuery.value = $event),
					type: "text",
					class: "mx-2 my-1.5 h-5 w-full min-w-0 border-0 bg-transparent text-sm ring-0 outline-0",
					placeholder: __props.placeholder,
					"aria-label": __props.accessibleLabel,
					autofocus: __props.autofocus,
					onFocus: handleFocus,
					onKeydown: withKeys(handleKeydownEnter, ["enter"])
				}, null, 40, _hoisted_1$11), [[vModelText, searchQuery.value]]),
				searchQuery.value.trim().length > 0 ? (openBlock(), createElementBlock("button", {
					key: 0,
					class: "m-0 flex shrink-0 items-center justify-center border-0 bg-transparent p-0 pr-3 pl-1 text-muted-foreground ring-0 outline-0 transition-all duration-150 hover:scale-108 hover:text-foreground",
					"aria-label": __props.clearLabel,
					onClick: _cache[1] || (_cache[1] = ($event) => searchQuery.value = "")
				}, [createBaseVNode("i", { class: normalizeClass(unref(cn)("icon-[lucide--delete] cursor-pointer")) }, null, 2)], 8, _hoisted_2$10)) : createCommentVNode("", true)
			], 2);
		};
	}
});
// packages/assets-core/src/filtering.ts
function filterByCategory(category, modelTypeMode) {
	return (asset) => {
		if (category === "all") return true;
		return getAssetCategories(asset, modelTypeMode).includes(category);
	};
}
function filterByFileFormats(formats) {
	return (asset) => {
		if (formats.length === 0) return true;
		const formatSet = new Set(formats);
		const extension = asset.name.split(".").pop()?.toLowerCase();
		return extension ? formatSet.has(extension) : false;
	};
}
function filterByBaseModels(models) {
	const modelSet = models instanceof Set ? models : new Set(models);
	return (asset) => {
		if (modelSet.size === 0) return true;
		return getAssetBaseModels(asset).some((model) => modelSet.has(model));
	};
}
function filterByOwnership(ownership) {
	return (asset) => {
		if (ownership === "all") return true;
		if (ownership === "my-models") return asset.is_immutable !== true;
		return asset.is_immutable === true;
	};
}
function filterItemByOwnership(items, ownership) {
	if (ownership === "all") return items;
	if (ownership === "public-models") return items.filter((item) => item.is_immutable === true);
	return items.filter((item) => item.is_immutable !== true);
}
function filterItemByBaseModels(items, selectedModels) {
	if (selectedModels.size === 0) return items;
	return items.filter((item) => item.base_models?.some((model) => selectedModels.has(model)));
}
function getDisplayName(item) {
	return item.label ?? item.name;
}
function sortAssets(items, sortBy) {
	if (sortBy === "default") return items.slice();
	const sorted = items.slice();
	switch (sortBy) {
		case "name-desc": return sorted.sort((a, b) => getDisplayName(b).localeCompare(getDisplayName(a), void 0, {
			numeric: true,
			sensitivity: "base"
		}));
		case "recent": return sorted.sort((a, b) => new Date(b.created_at ?? 0).getTime() - new Date(a.created_at ?? 0).getTime());
		default: return sorted.sort((a, b) => getDisplayName(a).localeCompare(getDisplayName(b), void 0, {
			numeric: true,
			sensitivity: "base"
		}));
	}
}
// src/platform/assets/composables/useModelTypes.ts
/**
* Format folder name to display name
* Converts "upscale_models" -> "Upscale Model"
* Converts "loras" -> "LoRA"
*/
function formatDisplayName(folderName) {
	const specialCases = {
		loras: "LoRA",
		ipadapter: "IP-Adapter",
		sams: "SAM",
		clip_vision: "CLIP Vision",
		animatediff_motion_lora: "AnimateDiff Motion LoRA",
		animatediff_models: "AnimateDiff Model",
		vae: "VAE",
		sam2: "SAM 2",
		controlnet: "ControlNet",
		gligen: "GLIGEN"
	};
	if (specialCases[folderName]) return specialCases[folderName];
	return folderName.split("_").map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
}
var DISALLOWED_MODEL_TYPES = ["nlf"];
/**
* Composable for fetching and managing model types from the API
* Uses shared state to ensure data is only fetched once
*/
var useModelTypes = createSharedComposable(() => {
	const { state: modelTypes, isReady, isLoading, error, execute } = useAsyncState(async () => {
		return (await api.getModelFolders()).filter((folder) => !DISALLOWED_MODEL_TYPES.includes(folder.name)).map((folder) => ({
			name: formatDisplayName(folder.name),
			value: folder.name
		})).sort((a, b) => a.name.localeCompare(b.name));
	}, [], {
		immediate: false,
		onError: (err) => {
			console.error("Failed to fetch model types:", err);
		}
	});
	async function fetchModelTypes() {
		if (isLoading.value || isReady.value && modelTypes.value.length > 0) return;
		await execute();
	}
	return {
		modelTypes,
		isLoading,
		error,
		fetchModelTypes
	};
});
// src/platform/assets/components/UploadModelConfirmation.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$10 = { class: "flex flex-col gap-4 text-sm text-muted-foreground" };
var _hoisted_2$9 = { class: "flex flex-col gap-2" };
var _hoisted_3$5 = { class: "m-0" };
var _hoisted_4$4 = { class: "flex items-center gap-3 rounded-lg bg-secondary px-4 py-2" };
var _hoisted_5$3 = ["src", "alt"];
var _hoisted_6$3 = { class: "m-0 min-w-0 flex-1 truncate text-foreground" };
var _hoisted_7$3 = {
	key: 0,
	class: "flex flex-col gap-2 rounded-lg bg-secondary px-4 py-3"
};
var _hoisted_8$3 = { class: "m-0 list-none space-y-1 p-0" };
var _hoisted_9$3 = { class: "min-w-0 truncate" };
var _hoisted_10$3 = { class: "shrink-0" };
var _hoisted_11$3 = { class: "flex flex-col gap-2" };
var _hoisted_12$3 = { class: "flex flex-col gap-1" };
var _hoisted_13$3 = { class: "flex items-center gap-2" };
var _hoisted_14$3 = { key: 0 };
// src/platform/assets/components/UploadModelConfirmation.vue
var UploadModelConfirmation_default = /* @__PURE__ */ defineComponent({
	__name: "UploadModelConfirmation",
	props: /*@__PURE__*/ mergeModels({
		metadata: {},
		previewImage: {},
		uploadContext: {}
	}, {
		"modelValue": {},
		"modelModifiers": {}
	}),
	emits: ["update:modelValue"],
	setup(__props) {
		const modelValue = useModel(__props, "modelValue");
		const { modelTypes, isLoading } = useModelTypes();
		const isMissingModelResolution = computed(() => __props.uploadContext?.kind === "missing-model-resolution");
		const missingModelName = computed(() => __props.uploadContext?.kind === "missing-model-resolution" ? __props.uploadContext.missingModelName : "");
		const replacementTargets = computed(() => __props.uploadContext?.kind === "missing-model-resolution" ? __props.uploadContext.replacementTargets : []);
		const selectedModelTypeLabel = computed(() => {
			const value = __props.uploadContext?.kind === "missing-model-resolution" ? __props.uploadContext.requiredModelType : modelValue.value;
			return modelTypes.value.find((option) => option.value === value)?.name ?? value;
		});
		return (_ctx, _cache) => {
			const _component_i18n_t = resolveComponent("i18n-t");
			return openBlock(), createElementBlock("div", _hoisted_1$10, [
				createBaseVNode("div", _hoisted_2$9, [createBaseVNode("p", _hoisted_3$5, toDisplayString(_ctx.$t("assetBrowser.modelAssociatedWithLink")), 1), createBaseVNode("div", _hoisted_4$4, [__props.previewImage ? (openBlock(), createElementBlock("img", {
					key: 0,
					src: __props.previewImage,
					alt: __props.metadata?.filename || __props.metadata?.name || "Model preview",
					class: "size-14 shrink-0 rounded-sm object-cover"
				}, null, 8, _hoisted_5$3)) : createCommentVNode("", true), createBaseVNode("p", _hoisted_6$3, toDisplayString(__props.metadata?.filename || __props.metadata?.name), 1)])]),
				isMissingModelResolution.value ? (openBlock(), createElementBlock("div", _hoisted_7$3, [createVNode(_component_i18n_t, {
					keypath: "assetBrowser.missingModelImportWillReplace",
					tag: "p",
					class: "m-0 text-foreground"
				}, {
					model: withCtx(() => [createBaseVNode("span", null, toDisplayString(missingModelName.value), 1)]),
					_: 1
				}), createBaseVNode("ul", _hoisted_8$3, [(openBlock(true), createElementBlock(Fragment, null, renderList(replacementTargets.value, (target) => {
					return openBlock(), createElementBlock("li", {
						key: `${target.nodeId}:${target.widgetName}`,
						class: "flex min-w-0 items-center gap-2"
					}, [createBaseVNode("span", _hoisted_9$3, toDisplayString(target.nodeLabel), 1), createBaseVNode("span", _hoisted_10$3, " - " + toDisplayString(target.widgetName), 1)]);
				}), 128))])])) : createCommentVNode("", true),
				createBaseVNode("div", _hoisted_11$3, [
					createBaseVNode("div", _hoisted_12$3, [createBaseVNode("div", _hoisted_13$3, [
						createBaseVNode("label", null, toDisplayString(_ctx.$t("assetBrowser.modelTypeSelectorLabel")), 1),
						_cache[1] || (_cache[1] = createBaseVNode("i", {
							"aria-hidden": "true",
							class: "icon-[lucide--circle-question-mark]"
						}, null, -1)),
						!isMissingModelResolution.value ? (openBlock(), createElementBlock("span", _hoisted_14$3, toDisplayString(_ctx.$t("assetBrowser.notSureLeaveAsIs")), 1)) : createCommentVNode("", true)
					])]),
					createVNode(AppSingleSelect_default, {
						modelValue: modelValue.value,
						"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => modelValue.value = $event),
						label: unref(isLoading) ? _ctx.$t("g.loading") : _ctx.$t("assetBrowser.modelTypeSelectorPlaceholder"),
						options: unref(modelTypes),
						disabled: unref(isLoading) || isMissingModelResolution.value,
						"data-attr": "upload-model-step2-type-selector"
					}, null, 8, [
						"modelValue",
						"label",
						"options",
						"disabled"
					]),
					isMissingModelResolution.value ? (openBlock(), createBlock(_component_i18n_t, {
						key: 0,
						keypath: "assetBrowser.missingModelImportTypeLocked",
						tag: "span",
						class: "text-muted-foreground"
					}, {
						type: withCtx(() => [createBaseVNode("span", null, toDisplayString(selectedModelTypeLabel.value), 1)]),
						_: 1
					})) : createCommentVNode("", true)
				])
			]);
		};
	}
});
// src/platform/assets/components/UploadModelDestination.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$9 = { class: "flex flex-col gap-2 text-sm" };
var _hoisted_2$8 = ["id"];
// src/platform/assets/components/UploadModelDestination.vue
var UploadModelDestination_default = /* @__PURE__ */ defineComponent({
	__name: "UploadModelDestination",
	props: /*@__PURE__*/ mergeModels({
		disabled: {
			type: Boolean,
			default: false
		},
		buildOffered: {
			type: Boolean,
			default: false
		}
	}, {
		"modelValue": { required: true },
		"modelModifiers": {}
	}),
	emits: /*@__PURE__*/ mergeModels(["build"], ["update:modelValue"]),
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		const destination = useModel(__props, "modelValue");
		const { t } = useI18n();
		const labelId = useId();
		const options = computed(() => [{
			value: "library",
			label: t("assetBrowser.fileUpload.toLibrary")
		}, {
			value: "deployment",
			label: t("assetBrowser.fileUpload.toDeployment")
		}]);
		function choose(value) {
			const option = options.value.find((candidate) => candidate.value === value);
			if (option) destination.value = option.value;
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$9, [
				createBaseVNode("span", {
					id: unref(labelId),
					class: "text-muted-foreground"
				}, toDisplayString(_ctx.$t("assetBrowser.fileUpload.destination")), 9, _hoisted_2$8),
				createVNode(unref(RadioGroup_default), {
					"model-value": destination.value,
					"aria-labelledby": unref(labelId),
					disabled: __props.disabled,
					class: "flex-wrap gap-4",
					"data-attr": "upload-model-destination",
					"onUpdate:modelValue": choose
				}, {
					default: withCtx(() => [(openBlock(true), createElementBlock(Fragment, null, renderList(options.value, (option) => {
						return openBlock(), createElementBlock("label", {
							key: option.value,
							class: "flex cursor-pointer items-center gap-2 text-foreground"
						}, [createVNode(unref(RadioGroupItem_default), { value: option.value }, null, 8, ["value"]), createTextVNode(" " + toDisplayString(option.label), 1)]);
					}), 128))]),
					_: 1
				}, 8, [
					"model-value",
					"aria-labelledby",
					"disabled"
				]),
				__props.buildOffered ? (openBlock(), createBlock(unref(Button_default), {
					key: 0,
					variant: "link",
					size: "link",
					class: "self-start",
					"data-attr": "upload-model-add-to-build",
					onClick: _cache[0] || (_cache[0] = ($event) => emit("build"))
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("assetBrowser.fileUpload.addToBuild")), 1)]),
					_: 1
				})) : createCommentVNode("", true)
			]);
		};
	}
});
// src/platform/assets/components/UploadModelFilePicker.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$8 = { class: "flex flex-col gap-2" };
var _hoisted_2$7 = { class: "text-muted-foreground" };
var _hoisted_3$4 = { class: "rounded-md bg-secondary px-3 py-1.5 font-medium text-foreground" };
var _hoisted_4$3 = {
	key: 0,
	class: "m-0 text-destructive"
};
// src/platform/assets/components/UploadModelFilePicker.vue
var UploadModelFilePicker_default = /* @__PURE__ */ defineComponent({
	__name: "UploadModelFilePicker",
	props: {
		error: {},
		fileOnly: {
			type: Boolean,
			default: false
		}
	},
	emits: ["choose"],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		const dropRef = ref(null);
		const { isOverDropZone } = useDropZone(dropRef, {
			multiple: false,
			onDrop(files) {
				const file = files?.[0];
				if (file) emit("choose", file);
			}
		});
		function onFileChange(event) {
			if (!(event.target instanceof HTMLInputElement)) return;
			const file = event.target.files?.[0];
			event.target.value = "";
			if (file) emit("choose", file);
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$8, [createBaseVNode("label", {
				ref_key: "dropRef",
				ref: dropRef,
				class: normalizeClass(unref(cn)("flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border border-dashed p-4 text-center transition-colors focus-within:border-muted-foreground", unref(isOverDropZone) ? "border-muted-foreground" : "border-border hover:border-muted-foreground")),
				"data-attr": "upload-model-file-drop",
				onDragenter: _cache[0] || (_cache[0] = withModifiers(() => {}, ["stop"])),
				onDragleave: _cache[1] || (_cache[1] = withModifiers(() => {}, ["stop"])),
				onDragover: _cache[2] || (_cache[2] = withModifiers(() => {}, ["prevent", "stop"])),
				onDrop: _cache[3] || (_cache[3] = withModifiers(() => {}, ["prevent", "stop"]))
			}, [
				createBaseVNode("input", {
					type: "file",
					accept: ".safetensors",
					class: "sr-only",
					"data-testid": "upload-model-file-input",
					onChange: onFileChange
				}, null, 32),
				createBaseVNode("span", _hoisted_2$7, toDisplayString(_ctx.$t(__props.fileOnly ? "assetBrowser.fileUpload.dropAlone" : "assetBrowser.fileUpload.drop")), 1),
				createBaseVNode("span", _hoisted_3$4, toDisplayString(_ctx.$t("assetBrowser.fileUpload.choose")), 1)
			], 34), __props.error ? (openBlock(), createElementBlock("p", _hoisted_4$3, toDisplayString(__props.error), 1)) : createCommentVNode("", true)]);
		};
	}
});
// src/platform/assets/components/UploadModelFileUpload.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$7 = { class: "flex min-h-0 flex-auto flex-col gap-6" };
var _hoisted_2$6 = { class: "flex min-h-0 flex-auto basis-0 flex-col gap-4 overflow-y-auto text-sm text-muted-foreground" };
var _hoisted_3$3 = { class: "relative flex min-w-0 flex-1 flex-col gap-1" };
var _hoisted_4$2 = ["title"];
var _hoisted_5$2 = { class: "m-0" };
var _hoisted_6$2 = {
	key: 0,
	role: "alert",
	class: "m-0 text-destructive"
};
var _hoisted_7$2 = {
	key: 2,
	class: "flex flex-col gap-2"
};
var _hoisted_8$2 = {
	key: 0,
	class: "flex items-center gap-2"
};
var _hoisted_9$2 = {
	role: "alert",
	class: "m-0 text-destructive"
};
var _hoisted_10$2 = {
	key: 3,
	class: "flex flex-col gap-2"
};
var _hoisted_11$2 = { class: "m-0 font-bold text-foreground" };
var _hoisted_12$2 = { class: "m-0" };
var _hoisted_13$2 = {
	key: 4,
	class: "m-0"
};
var _hoisted_14$2 = { class: "flex w-full shrink-0 justify-end gap-2" };
// src/platform/assets/components/UploadModelFileUpload.vue
var UploadModelFileUpload_default = /* @__PURE__ */ defineComponent({
	__name: "UploadModelFileUpload",
	props: /*@__PURE__*/ mergeModels({
		state: {},
		folders: {},
		canChooseDestination: {
			type: Boolean,
			default: false
		}
	}, {
		"modelValue": { required: true },
		"modelModifiers": {},
		"destination": { default: "library" },
		"destinationModifiers": {}
	}),
	emits: /*@__PURE__*/ mergeModels([
		"upload",
		"cancel",
		"back",
		"close",
		"check"
	], ["update:modelValue", "update:destination"]),
	setup(__props, { emit: __emit }) {
		const modelType = useModel(__props, "modelValue");
		const destination = useModel(__props, "destination");
		const emit = __emit;
		const { t, locale } = useI18n();
		const { modelTypes, isLoading, fetchModelTypes } = useModelTypes();
		const typesUnavailable = computed(() => !isLoading.value && __props.folders.length === 0);
		const typeSelectorLabel = computed(() => isLoading.value ? t("g.loading") : t("assetBrowser.modelTypeSelectorPlaceholder"));
		const isTransferring = computed(() => __props.state.status === "uploading" || __props.state.status === "reconnecting");
		const percent = computed(() => (__props.state.status === "uploading" || __props.state.status === "reconnecting") && __props.state.file.size > 0 ? Math.round(__props.state.sent / __props.state.file.size * 100) : 0);
		const canCancel = computed(() => isTransferring.value || __props.state.status === "stopping" || __props.state.status === "removing" || __props.state.status === "checking");
		const transferEstimate = computed(() => {
			if (__props.state.status === "uploading" && __props.state.bytesPerSecond && __props.state.bytesPerSecond > 0) return t("assetBrowser.fileUpload.transferEstimate", {
				rate: formatSize(Math.max(1, Math.round(__props.state.bytesPerSecond))),
				time: formatTimeLeft(Math.ceil((__props.state.file.size - __props.state.sent) / __props.state.bytesPerSecond))
			});
		});
		const statusLine = computed(() => {
			if (__props.state.status === "reconnecting") return t("assetBrowser.fileUpload.reconnecting");
			if (__props.state.status === "saving") return t("assetBrowser.fileUpload.saving");
			if (__props.state.status === "stopping") return t("assetBrowser.fileUpload.stopping");
			if (__props.state.status === "checking") return t("assetBrowser.fileUpload.checking");
			if (__props.state.status === "removing") return t("assetBrowser.fileUpload.removingEarlier");
			if (__props.state.status === "stillAdding") return t("assetBrowser.fileUpload.stillAdding");
			if (__props.state.status === "adding") return t("assetBrowser.fileUpload.addingToDeployment");
		});
		const showDestination = computed(() => __props.canChooseDestination && (__props.state.status === "chosen" || __props.state.status === "failed"));
		const isWaitingOnServer = computed(() => __props.state.status === "saving" || __props.state.status === "adding");
		const doneTitle = computed(() => __props.state.status === "done" && __props.state.onDeployment ? t("assetBrowser.fileUpload.ready") : t("assetBrowser.modelUploaded"));
		const doneDetail = computed(() => __props.state.status === "done" && __props.state.onDeployment ? t("assetBrowser.fileUpload.findInLoader") : t("assetBrowser.findInLibrary", { type: modelTypeLabel.value }));
		const uploadLabel = computed(() => {
			if (__props.state.status !== "failed") return t("assetBrowser.fileUpload.upload");
			return __props.state.libraryOffered && destination.value === "library" ? t("assetBrowser.fileUpload.uploadToLibrary") : t("assetBrowser.fileUpload.tryAgain");
		});
		function formatTimeLeft(seconds) {
			return [
				{
					unit: "hour",
					count: Math.floor(seconds / 3600)
				},
				{
					unit: "minute",
					count: Math.floor(seconds % 3600 / 60)
				},
				{
					unit: "second",
					count: seconds % 60
				}
			].filter(({ unit, count }) => count > 0 || unit === "second" && seconds === 0).map(({ unit, count }) => new Intl.NumberFormat(locale.value, {
				style: "unit",
				unit,
				unitDisplay: "narrow"
			}).format(count)).join(" ");
		}
		const progressAttrs = computed(() => isTransferring.value ? {
			role: "progressbar",
			"aria-label": title.value,
			"aria-valuemin": 0,
			"aria-valuemax": 100,
			"aria-valuenow": percent.value
		} : {});
		const title = computed(() => isTransferring.value ? t("assetBrowser.fileUpload.uploading", { name: __props.state.file.name }) : __props.state.file.name);
		const sizeText = computed(() => __props.state.status === "uploading" || __props.state.status === "reconnecting" ? t("assetBrowser.fileUpload.progress", {
			sent: formatSize(__props.state.sent),
			total: formatSize(__props.state.file.size)
		}) : formatSize(__props.state.file.size));
		const typeOptions = computed(() => __props.folders.map((value) => ({
			value,
			name: modelTypes.value.find((type) => type.value === value)?.name ?? value
		})));
		const modelTypeLabel = computed(() => {
			const folder = __props.state.status === "done" ? __props.state.modelType : modelType.value;
			return typeOptions.value.find((option) => option.value === folder)?.name ?? folder;
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$7, [createBaseVNode("div", _hoisted_2$6, [
				createBaseVNode("div", mergeProps({ class: "relative flex items-center gap-3 overflow-hidden rounded-lg bg-secondary px-4 py-3" }, progressAttrs.value), [
					isTransferring.value ? (openBlock(), createElementBlock("div", {
						key: 0,
						class: "pointer-events-none absolute inset-y-0 left-0 bg-primary/30 transition-[width]",
						style: normalizeStyle({ width: `${percent.value}%` })
					}, null, 4)) : createCommentVNode("", true),
					_cache[10] || (_cache[10] = createBaseVNode("i", {
						"aria-hidden": "true",
						class: "relative icon-[lucide--box] size-5"
					}, null, -1)),
					createBaseVNode("div", _hoisted_3$3, [createBaseVNode("p", {
						class: "m-0 truncate text-foreground",
						title: __props.state.file.name
					}, toDisplayString(title.value), 9, _hoisted_4$2), createBaseVNode("p", _hoisted_5$2, toDisplayString(sizeText.value), 1)])
				], 16),
				__props.state.status === "failed" ? (openBlock(), createElementBlock("p", _hoisted_6$2, toDisplayString(__props.state.error), 1)) : createCommentVNode("", true),
				showDestination.value ? (openBlock(), createBlock(UploadModelDestination_default, {
					key: 1,
					modelValue: destination.value,
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => destination.value = $event)
				}, null, 8, ["modelValue"])) : createCommentVNode("", true),
				__props.state.status === "chosen" || __props.state.status === "failed" ? (openBlock(), createElementBlock("div", _hoisted_7$2, [
					createBaseVNode("span", null, toDisplayString(_ctx.$t("assetBrowser.modelTypeSelectorLabel")), 1),
					createVNode(AppSingleSelect_default, {
						modelValue: modelType.value,
						"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => modelType.value = $event),
						label: typeSelectorLabel.value,
						"accessible-label": _ctx.$t("assetBrowser.modelTypeSelectorLabel"),
						options: typeOptions.value,
						disabled: unref(isLoading),
						"data-attr": "upload-model-file-type-selector"
					}, null, 8, [
						"modelValue",
						"label",
						"accessible-label",
						"options",
						"disabled"
					]),
					typesUnavailable.value ? (openBlock(), createElementBlock("div", _hoisted_8$2, [createBaseVNode("p", _hoisted_9$2, toDisplayString(_ctx.$t("assetBrowser.fileUpload.typesNotLoaded")), 1), createVNode(unref(Button_default), {
						variant: "muted-textonly",
						size: "sm",
						"data-attr": "upload-model-file-types-retry-button",
						onClick: unref(fetchModelTypes)
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("assetBrowser.fileUpload.tryAgain")), 1)]),
						_: 1
					}, 8, ["onClick"])])) : createCommentVNode("", true)
				])) : __props.state.status === "done" ? (openBlock(), createElementBlock("div", _hoisted_10$2, [createBaseVNode("p", _hoisted_11$2, toDisplayString(doneTitle.value), 1), createBaseVNode("p", _hoisted_12$2, toDisplayString(doneDetail.value), 1)])) : createCommentVNode("", true),
				transferEstimate.value ? (openBlock(), createElementBlock("p", _hoisted_13$2, toDisplayString(transferEstimate.value), 1)) : createCommentVNode("", true),
				createBaseVNode("p", {
					role: "status",
					class: normalizeClass(unref(cn)("m-0", !statusLine.value && "sr-only"))
				}, toDisplayString(statusLine.value), 3)
			]), createBaseVNode("div", _hoisted_14$2, [canCancel.value ? (openBlock(), createBlock(unref(Button_default), {
				key: 0,
				variant: "secondary",
				size: "lg",
				"data-attr": "upload-model-file-cancel-button",
				onClick: _cache[2] || (_cache[2] = ($event) => emit("cancel"))
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("g.cancel")), 1)]),
				_: 1
			})) : isWaitingOnServer.value ? (openBlock(), createBlock(unref(Button_default), {
				key: 1,
				variant: "secondary",
				size: "lg",
				"data-attr": "upload-model-file-close-button",
				onClick: _cache[3] || (_cache[3] = ($event) => emit("close"))
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("g.close")), 1)]),
				_: 1
			})) : __props.state.status === "stillAdding" ? (openBlock(), createElementBlock(Fragment, { key: 2 }, [createVNode(unref(Button_default), {
				variant: "muted-textonly",
				size: "lg",
				"data-attr": "upload-model-file-close-button",
				onClick: _cache[4] || (_cache[4] = ($event) => emit("close"))
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("g.close")), 1)]),
				_: 1
			}), createVNode(unref(Button_default), {
				variant: "secondary",
				size: "lg",
				"data-attr": "upload-model-file-check-button",
				onClick: _cache[5] || (_cache[5] = ($event) => emit("check"))
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("assetBrowser.fileUpload.checkAgain")), 1)]),
				_: 1
			})], 64)) : __props.state.status === "done" ? (openBlock(), createElementBlock(Fragment, { key: 3 }, [createVNode(unref(Button_default), {
				variant: "muted-textonly",
				size: "lg",
				"data-attr": "upload-model-file-another-button",
				onClick: _cache[6] || (_cache[6] = ($event) => emit("back"))
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("assetBrowser.importAnother")), 1)]),
				_: 1
			}), createVNode(unref(Button_default), {
				variant: "secondary",
				size: "lg",
				"data-attr": "upload-model-file-finish-button",
				onClick: _cache[7] || (_cache[7] = ($event) => emit("close"))
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("assetBrowser.finish")), 1)]),
				_: 1
			})], 64)) : (openBlock(), createElementBlock(Fragment, { key: 4 }, [createVNode(unref(Button_default), {
				variant: "muted-textonly",
				size: "lg",
				"data-attr": "upload-model-file-back-button",
				onClick: _cache[8] || (_cache[8] = ($event) => emit("back"))
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("g.back")), 1)]),
				_: 1
			}), createVNode(unref(Button_default), {
				variant: "secondary",
				size: "lg",
				"data-attr": "upload-model-file-upload-button",
				disabled: !modelType.value,
				onClick: _cache[9] || (_cache[9] = ($event) => emit("upload"))
			}, {
				default: withCtx(() => [createTextVNode(toDisplayString(uploadLabel.value), 1)]),
				_: 1
			}, 8, ["disabled"])], 64))])]);
		};
	}
});
// src/platform/assets/components/VideoHelpDialog.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$6 = { class: "relative" };
var _hoisted_2$5 = ["aria-label", "src"];
// src/platform/assets/components/VideoHelpDialog.vue
var VideoHelpDialog_default = /* @__PURE__ */ defineComponent({
	__name: "VideoHelpDialog",
	props: /*@__PURE__*/ mergeModels({
		videoUrl: {},
		ariaLabel: { default: "Help video" }
	}, {
		"modelValue": {
			type: Boolean,
			required: true
		},
		"modelModifiers": {}
	}),
	emits: ["update:modelValue"],
	setup(__props) {
		const isVisible = useModel(__props, "modelValue");
		function onEscapeKeyDown(event) {
			event.preventDefault();
			event.stopPropagation();
			isVisible.value = false;
		}
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(Dialog_default), {
				open: isVisible.value,
				"onUpdate:open": _cache[1] || (_cache[1] = ($event) => isVisible.value = $event)
			}, {
				default: withCtx(() => [createVNode(unref(DialogPortal_default), null, {
					default: withCtx(() => [createVNode(unref(DialogOverlay_default)), createVNode(unref(DialogContent_default), {
						size: "full",
						class: "border-0 bg-transparent p-0 shadow-none",
						"aria-label": __props.ariaLabel,
						onEscapeKeyDown
					}, {
						default: withCtx(() => [createVNode(unref(VisuallyHidden_default), { "as-child": "" }, {
							default: withCtx(() => [createVNode(unref(DialogTitle_default), null, {
								default: withCtx(() => [createTextVNode(toDisplayString(__props.ariaLabel), 1)]),
								_: 1
							})]),
							_: 1
						}), createBaseVNode("div", _hoisted_1$6, [createVNode(unref(Button_default), {
							variant: "textonly",
							size: "icon",
							class: "absolute top-4 right-6 z-10",
							"aria-label": _ctx.$t("g.close"),
							onClick: _cache[0] || (_cache[0] = ($event) => isVisible.value = false)
						}, {
							default: withCtx(() => [..._cache[2] || (_cache[2] = [createBaseVNode("i", { class: "icon-[lucide--x] size-3.5" }, null, -1)])]),
							_: 1
						}, 8, ["aria-label"]), createBaseVNode("video", {
							autoplay: "",
							muted: "",
							loop: "",
							"aria-label": __props.ariaLabel,
							class: "w-full rounded-lg",
							src: __props.videoUrl
						}, toDisplayString(_ctx.$t("g.videoFailedToLoad")), 9, _hoisted_2$5)])]),
						_: 1
					}, 8, ["aria-label"])]),
					_: 1
				})]),
				_: 1
			}, 8, ["open"]);
		};
	}
});
// src/platform/assets/components/UploadModelFooter.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$5 = { class: "flex w-full justify-end gap-2" };
var _hoisted_2$4 = {
	key: 0,
	class: "mr-auto flex items-center gap-2"
};
var _hoisted_3$2 = { key: 3 };
// src/platform/assets/components/UploadModelFooter.vue
var UploadModelFooter_default = /* @__PURE__ */ defineComponent({
	__name: "UploadModelFooter",
	props: {
		currentStep: {},
		isFetchingMetadata: { type: Boolean },
		isUploading: { type: Boolean },
		canFetchMetadata: { type: Boolean },
		canUploadModel: { type: Boolean },
		uploadStatus: {},
		canImportAnother: {
			type: Boolean,
			default: true
		},
		linkImport: {
			type: Boolean,
			default: true
		}
	},
	emits: [
		"back",
		"fetchMetadata",
		"upload",
		"close",
		"importAnother"
	],
	setup(__props, { emit: __emit }) {
		const showCivitaiHelp = ref(false);
		const showHuggingFaceHelp = ref(false);
		const emit = __emit;
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$5, [
				__props.currentStep === 1 && __props.linkImport ? (openBlock(), createElementBlock("div", _hoisted_2$4, [
					_cache[12] || (_cache[12] = createBaseVNode("i", { class: "icon-[lucide--circle-question-mark] text-muted-foreground" }, null, -1)),
					createVNode(unref(Button_default), {
						variant: "muted-textonly",
						size: "sm",
						"data-attr": "upload-model-step1-help-civitai",
						onClick: _cache[0] || (_cache[0] = ($event) => showCivitaiHelp.value = true)
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("assetBrowser.providerCivitai")), 1)]),
						_: 1
					}),
					createVNode(unref(Button_default), {
						variant: "muted-textonly",
						size: "sm",
						"data-attr": "upload-model-step1-help-huggingface",
						onClick: _cache[1] || (_cache[1] = ($event) => showHuggingFaceHelp.value = true)
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("assetBrowser.providerHuggingFace")), 1)]),
						_: 1
					})
				])) : createCommentVNode("", true),
				__props.currentStep === 1 ? (openBlock(), createBlock(unref(Button_default), {
					key: 1,
					variant: "muted-textonly",
					size: "lg",
					"data-attr": "upload-model-step1-cancel-button",
					disabled: __props.isFetchingMetadata || __props.isUploading,
					onClick: _cache[2] || (_cache[2] = ($event) => emit("close"))
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("g.cancel")), 1)]),
					_: 1
				}, 8, ["disabled"])) : createCommentVNode("", true),
				__props.currentStep !== 1 && __props.currentStep !== 3 ? (openBlock(), createBlock(unref(Button_default), {
					key: 2,
					variant: "muted-textonly",
					size: "lg",
					"data-attr": `upload-model-step${__props.currentStep}-back-button`,
					disabled: __props.isFetchingMetadata || __props.isUploading,
					onClick: _cache[3] || (_cache[3] = ($event) => emit("back"))
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("g.back")), 1)]),
					_: 1
				}, 8, ["data-attr", "disabled"])) : (openBlock(), createElementBlock("span", _hoisted_3$2)),
				__props.currentStep === 1 && __props.linkImport ? (openBlock(), createBlock(unref(Button_default), {
					key: 4,
					variant: "secondary",
					size: "lg",
					"data-attr": "upload-model-step1-continue-button",
					disabled: !__props.canFetchMetadata || __props.isFetchingMetadata,
					onClick: _cache[4] || (_cache[4] = ($event) => emit("fetchMetadata"))
				}, {
					default: withCtx(() => [__props.isFetchingMetadata ? (openBlock(), createBlock(Loader_default, { key: 0 })) : createCommentVNode("", true), createBaseVNode("span", null, toDisplayString(_ctx.$t("g.continue")), 1)]),
					_: 1
				}, 8, ["disabled"])) : __props.currentStep === 2 ? (openBlock(), createBlock(unref(Button_default), {
					key: 5,
					variant: "secondary",
					size: "lg",
					"data-attr": "upload-model-step2-confirm-button",
					disabled: !__props.canUploadModel || __props.isUploading,
					onClick: _cache[5] || (_cache[5] = ($event) => emit("upload"))
				}, {
					default: withCtx(() => [__props.isUploading ? (openBlock(), createBlock(Loader_default, { key: 0 })) : createCommentVNode("", true), createBaseVNode("span", null, toDisplayString(_ctx.$t("assetBrowser.upload")), 1)]),
					_: 1
				}, 8, ["disabled"])) : __props.currentStep === 3 && (__props.uploadStatus === "success" || __props.uploadStatus === "processing") ? (openBlock(), createElementBlock(Fragment, { key: 6 }, [createVNode(unref(Button_default), {
					variant: "muted-textonly",
					size: "lg",
					"data-attr": "upload-model-step3-import-another-button",
					disabled: !__props.canImportAnother,
					onClick: _cache[6] || (_cache[6] = ($event) => emit("importAnother"))
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("assetBrowser.importAnother")), 1)]),
					_: 1
				}, 8, ["disabled"]), createVNode(unref(Button_default), {
					variant: "secondary",
					size: "lg",
					"data-attr": "upload-model-step3-finish-button",
					onClick: _cache[7] || (_cache[7] = ($event) => emit("close"))
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(__props.uploadStatus === "processing" ? _ctx.$t("g.close") : _ctx.$t("assetBrowser.finish")), 1)]),
					_: 1
				})], 64)) : __props.currentStep === 3 && __props.uploadStatus === "error" ? (openBlock(), createElementBlock(Fragment, { key: 7 }, [createVNode(unref(Button_default), {
					variant: "muted-textonly",
					size: "lg",
					"data-attr": "upload-model-step3-back-button",
					onClick: _cache[8] || (_cache[8] = ($event) => emit("back"))
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("g.back")), 1)]),
					_: 1
				}), createVNode(unref(Button_default), {
					variant: "secondary",
					size: "lg",
					"data-attr": "upload-model-step3-close-button",
					onClick: _cache[9] || (_cache[9] = ($event) => emit("close"))
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("g.close")), 1)]),
					_: 1
				})], 64)) : createCommentVNode("", true),
				createVNode(VideoHelpDialog_default, {
					modelValue: showCivitaiHelp.value,
					"onUpdate:modelValue": _cache[10] || (_cache[10] = ($event) => showCivitaiHelp.value = $event),
					"video-url": "https://media.comfy.org/compressed_768/civitai_howto.webm",
					"aria-label": _ctx.$t("assetBrowser.uploadModelHelpVideo")
				}, null, 8, ["modelValue", "aria-label"]),
				createVNode(VideoHelpDialog_default, {
					modelValue: showHuggingFaceHelp.value,
					"onUpdate:modelValue": _cache[11] || (_cache[11] = ($event) => showHuggingFaceHelp.value = $event),
					"video-url": "https://media.comfy.org/byom/huggingfacehowto.mp4",
					"aria-label": _ctx.$t("assetBrowser.uploadModelHelpVideo")
				}, null, 8, ["modelValue", "aria-label"])
			]);
		};
	}
});
// src/platform/assets/components/UploadModelProgress.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$4 = {
	key: 0,
	class: "flex flex-col gap-2"
};
var _hoisted_2$3 = { class: "m-0 font-bold" };
var _hoisted_3$1 = { class: "m-0" };
var _hoisted_4$1 = { class: "flex items-center gap-3 rounded-lg bg-secondary p-4" };
var _hoisted_5$1 = ["src", "alt"];
var _hoisted_6$1 = { class: "flex min-w-0 flex-1 flex-col items-start justify-center gap-1" };
var _hoisted_7$1 = { class: "m-0 w-full truncate text-foreground" };
var _hoisted_8$1 = { class: "m-0" };
var _hoisted_9$1 = {
	key: 1,
	class: "flex flex-col gap-2"
};
var _hoisted_10$1 = { class: "m-0 font-bold" };
var _hoisted_11$1 = { class: "m-0" };
var _hoisted_12$1 = { class: "flex items-center gap-3 rounded-lg bg-secondary p-4" };
var _hoisted_13$1 = ["src", "alt"];
var _hoisted_14$1 = { class: "flex min-w-0 flex-1 flex-col items-start justify-center gap-1" };
var _hoisted_15 = { class: "m-0 w-full truncate text-foreground" };
var _hoisted_16 = { class: "m-0" };
var _hoisted_17 = {
	key: 2,
	class: "flex flex-1 flex-col items-center justify-center gap-6"
};
var _hoisted_18 = {
	key: 0,
	class: "flex max-w-2xl flex-col gap-3 text-center"
};
var _hoisted_19 = { class: "m-0 font-bold" };
var _hoisted_20 = {
	key: 1,
	class: "text-center"
};
var _hoisted_21 = { class: "m-0 font-bold" };
var _hoisted_22 = {
	key: 0,
	class: "mb-0"
};
// src/platform/assets/components/UploadModelProgress.vue
var UploadModelProgress_default = /* @__PURE__ */ defineComponent({
	__name: "UploadModelProgress",
	props: {
		result: {},
		error: {},
		metadata: {},
		modelType: {},
		previewImage: {},
		typeMismatch: {}
	},
	setup(__props) {
		const { t } = useI18n();
		const isTypeMismatchError = computed(() => __props.typeMismatch != null);
		const actualModelTypeLabel = computed(() => __props.typeMismatch?.importedModelTypeLabel ?? t("assetBrowser.missingModelImportUnknownType"));
		return (_ctx, _cache) => {
			const _component_i18n_t = resolveComponent("i18n-t");
			return openBlock(), createElementBlock("div", { class: normalizeClass(unref(cn)("flex flex-1 flex-col gap-6 text-sm text-muted-foreground", isTypeMismatchError.value && "min-h-full justify-center")) }, [__props.result === "processing" ? (openBlock(), createElementBlock("div", _hoisted_1$4, [
				createBaseVNode("p", _hoisted_2$3, toDisplayString(_ctx.$t("assetBrowser.processingModel")), 1),
				createBaseVNode("p", _hoisted_3$1, toDisplayString(_ctx.$t("assetBrowser.processingModelDescription")), 1),
				createBaseVNode("div", _hoisted_4$1, [__props.previewImage ? (openBlock(), createElementBlock("img", {
					key: 0,
					src: __props.previewImage,
					alt: __props.metadata?.filename || __props.metadata?.name || "Model preview",
					class: "size-14 shrink-0 rounded-sm object-cover"
				}, null, 8, _hoisted_5$1)) : createCommentVNode("", true), createBaseVNode("div", _hoisted_6$1, [createBaseVNode("p", _hoisted_7$1, toDisplayString(__props.metadata?.filename || __props.metadata?.name), 1), createBaseVNode("p", _hoisted_8$1, toDisplayString(__props.modelType), 1)])])
			])) : __props.result === "success" ? (openBlock(), createElementBlock("div", _hoisted_9$1, [
				createBaseVNode("p", _hoisted_10$1, toDisplayString(_ctx.$t("assetBrowser.modelUploaded")), 1),
				createBaseVNode("p", _hoisted_11$1, toDisplayString(_ctx.$t("assetBrowser.findInLibrary", { type: __props.modelType })), 1),
				createBaseVNode("div", _hoisted_12$1, [__props.previewImage ? (openBlock(), createElementBlock("img", {
					key: 0,
					src: __props.previewImage,
					alt: __props.metadata?.filename || __props.metadata?.name || "Model preview",
					class: "size-14 shrink-0 rounded-sm object-cover"
				}, null, 8, _hoisted_13$1)) : createCommentVNode("", true), createBaseVNode("div", _hoisted_14$1, [createBaseVNode("p", _hoisted_15, toDisplayString(__props.metadata?.filename || __props.metadata?.name), 1), createBaseVNode("p", _hoisted_16, toDisplayString(__props.modelType), 1)])])
			])) : __props.result === "error" ? (openBlock(), createElementBlock("div", _hoisted_17, [createBaseVNode("i", {
				"aria-hidden": "true",
				class: normalizeClass(["text-destructive", __props.typeMismatch ? "icon-[lucide--circle-alert] size-12" : "icon-[lucide--x-circle] size-16"])
			}, null, 2), __props.typeMismatch ? (openBlock(), createElementBlock("div", _hoisted_18, [
				createBaseVNode("p", _hoisted_19, toDisplayString(_ctx.$t("assetBrowser.missingModelImportTypeMismatchTitle")), 1),
				createVNode(_component_i18n_t, {
					keypath: "assetBrowser.missingModelImportTypeMismatchAlreadyImported",
					tag: "p",
					class: "m-0 text-sm text-muted-foreground"
				}, {
					actual: withCtx(() => [createBaseVNode("span", null, toDisplayString(actualModelTypeLabel.value), 1)]),
					_: 1
				}),
				createVNode(_component_i18n_t, {
					keypath: "assetBrowser.missingModelImportTypeMismatchRequired",
					tag: "p",
					class: "m-0 text-sm text-muted-foreground"
				}, {
					required: withCtx(() => [createBaseVNode("span", null, toDisplayString(__props.typeMismatch.requiredModelTypeLabel), 1)]),
					_: 1
				}),
				createVNode(_component_i18n_t, {
					keypath: "assetBrowser.missingModelImportTypeMismatchNextAction",
					tag: "p",
					class: "m-0 text-sm text-foreground"
				}, {
					required: withCtx(() => [createBaseVNode("span", null, toDisplayString(__props.typeMismatch.requiredModelTypeLabel), 1)]),
					_: 1
				})
			])) : (openBlock(), createElementBlock("div", _hoisted_20, [createBaseVNode("p", _hoisted_21, toDisplayString(_ctx.$t("assetBrowser.uploadFailed")), 1), __props.error ? (openBlock(), createElementBlock("p", _hoisted_22, toDisplayString(__props.error), 1)) : createCommentVNode("", true)]))])) : createCommentVNode("", true)], 2);
		};
	}
});
// src/platform/assets/components/UploadModelUrlInput.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$3 = { class: "flex h-full flex-col justify-between gap-6 text-sm" };
var _hoisted_2$2 = { class: "flex flex-col gap-6" };
var _hoisted_3 = { class: "flex flex-col gap-2" };
var _hoisted_4 = { class: "m-0" };
var _hoisted_5 = { class: "m-0 text-muted-foreground" };
var _hoisted_6 = { class: "mt-2 inline-flex flex-wrap items-center gap-1" };
var _hoisted_7 = { class: "inline-flex items-center gap-1" };
var _hoisted_8 = ["alt"];
var _hoisted_9 = { class: "inline-flex items-center gap-1" };
var _hoisted_10 = ["alt"];
var _hoisted_11 = { class: "flex flex-col gap-2" };
var _hoisted_12 = {
	key: 0,
	class: "text-destructive"
};
var _hoisted_13 = {
	key: 0,
	class: "flex flex-col gap-6 text-muted-foreground"
};
var _hoisted_14 = { key: 0 };
var civitaiIcon = "/assets/images/civitai.svg";
var civitaiUrl = "https://civitai.com/models";
var huggingFaceIcon = "/assets/images/hf-logo.svg";
var huggingFaceUrl = "https://huggingface.co";
// src/platform/assets/components/UploadModelUrlInput.vue
var UploadModelUrlInput_default = /* @__PURE__ */ defineComponent({
	__name: "UploadModelUrlInput",
	props: {
		modelValue: {},
		error: {},
		linkImport: {
			type: Boolean,
			default: true
		}
	},
	emits: ["update:modelValue"],
	setup(__props, { emit: __emit }) {
		const { flags } = useFeatureFlags();
		const settingsDialog = useSettingsDialog();
		const showSecretsHint = computed(() => flags.userSecretsEnabled);
		function openSecretsSettings() {
			settingsDialog.show("secrets");
		}
		const emit = __emit;
		const url = computed({
			get: () => __props.modelValue,
			set: (value) => emit("update:modelValue", value)
		});
		return (_ctx, _cache) => {
			const _component_i18n_t = resolveComponent("i18n-t");
			return openBlock(), createElementBlock("div", _hoisted_1$3, [createBaseVNode("div", _hoisted_2$2, [__props.linkImport ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createBaseVNode("div", _hoisted_3, [createBaseVNode("p", _hoisted_4, toDisplayString(_ctx.$t("assetBrowser.uploadModelDescription1Generic")), 1), createBaseVNode("div", null, [createBaseVNode("p", _hoisted_5, toDisplayString(_ctx.$t("assetBrowser.uploadModelDescription2Generic")), 1), createBaseVNode("span", _hoisted_6, [createBaseVNode("span", _hoisted_7, [
				createBaseVNode("img", {
					src: civitaiIcon,
					alt: _ctx.$t("assetBrowser.providerCivitai"),
					class: "size-4"
				}, null, 8, _hoisted_8),
				createBaseVNode("a", {
					href: civitaiUrl,
					target: "_blank",
					rel: "noopener noreferrer",
					class: "text-muted-foreground underline"
				}, toDisplayString(_ctx.$t("assetBrowser.providerCivitai")), 1),
				_cache[1] || (_cache[1] = createBaseVNode("span", null, ",", -1))
			]), createBaseVNode("span", _hoisted_9, [createBaseVNode("img", {
				src: huggingFaceIcon,
				alt: _ctx.$t("assetBrowser.providerHuggingFace"),
				class: "size-4"
			}, null, 8, _hoisted_10), createBaseVNode("a", {
				href: huggingFaceUrl,
				target: "_blank",
				rel: "noopener noreferrer",
				class: "text-muted-foreground underline"
			}, toDisplayString(_ctx.$t("assetBrowser.providerHuggingFace")), 1)])])])]), createBaseVNode("div", _hoisted_11, [createVNode(unref(Input_default), {
				modelValue: url.value,
				"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => url.value = $event),
				autofocus: "",
				placeholder: _ctx.$t("assetBrowser.genericLinkPlaceholder"),
				"data-attr": "upload-model-step1-url-input"
			}, null, 8, ["modelValue", "placeholder"]), __props.error ? (openBlock(), createElementBlock("p", _hoisted_12, toDisplayString(__props.error), 1)) : createCommentVNode("", true)])], 64)) : createCommentVNode("", true), renderSlot(_ctx.$slots, "default")]), __props.linkImport ? (openBlock(), createElementBlock("div", _hoisted_13, [showSecretsHint.value ? (openBlock(), createElementBlock("div", _hoisted_14, [createVNode(_component_i18n_t, {
				keypath: "assetBrowser.apiKeyHint",
				tag: "span"
			}, {
				link: withCtx(() => [createVNode(unref(Button_default), {
					variant: "muted-textonly",
					size: "unset",
					class: "p-0 underline",
					onClick: openSecretsSettings
				}, {
					default: withCtx(() => [createTextVNode(toDisplayString(_ctx.$t("assetBrowser.apiKeyHintLink")), 1)]),
					_: 1
				})]),
				_: 1
			})])) : createCommentVNode("", true), createBaseVNode("div", null, toDisplayString(_ctx.$t("assetBrowser.uploadModelHelpFooterText")), 1)])) : createCommentVNode("", true)]);
		};
	}
});
// src/platform/assets/services/modelFileUploadApi.ts
var UPLOADS_ENDPOINT = "/assets/uploads";
var ModelUploadRolloutDisabled = class extends Error {};
var STORAGE_OBJECT_ALREADY_WRITTEN = 412;
var UPLOAD_CLIENT = "editor";
var TRANSFER_REPORT_TIMEOUT_MS = 5e3;
function isSupportedModelFileName(name) {
	return name.toLowerCase().endsWith(".safetensors");
}
var FAILURE_BY_CODE = {
	FEATURE_DISABLED: "featureDisabled",
	UNSUPPORTED_FILE_TYPE: "unsupportedFile",
	UNSUPPORTED_MODEL_TYPE: "unsupportedType",
	PRIVATE_MODELS_DISABLED: "privateModelsDisabled",
	PRIVATE_MODELS_UNAVAILABLE: "planUnavailable",
	UPLOAD_NOT_FOUND: "sessionExpired"
};
async function readFailure(res) {
	const body = zErrorResponse.safeParse(await res.json().catch(() => null));
	if (body.success) {
		const { code, message } = body.data;
		if (code === "FILE_TOO_LARGE") return {
			ok: false,
			reason: "tooLarge",
			message
		};
		if (code === "MODEL_STORAGE_LIMIT_REACHED") return {
			ok: false,
			reason: "storageLimit",
			message
		};
		const reason = FAILURE_BY_CODE[code];
		if (reason) return {
			ok: false,
			reason
		};
	}
	if (res.status === 401 || res.status === 403) return {
		ok: false,
		reason: "accessDenied"
	};
	return {
		ok: false,
		reason: "failed",
		cause: `${res.status} ${body.success ? body.data.code : ""}`
	};
}
async function putFile(start, file, { signal, onProgress, canStartTransfer, canSendBytes }, contentRange) {
	const granted = file && canSendBytes && !signal.aborted ? await awaitWithAbort(canSendBytes(), signal) : void 0;
	if (signal.aborted) return {
		ok: false,
		reason: "cancelled"
	};
	if (file && (granted === false || canStartTransfer?.() === false)) return {
		ok: false,
		reason: "featureDisabled"
	};
	return new Promise((resolve) => {
		const request = new XMLHttpRequest();
		let timer;
		let loaded = 0;
		const resetDeadline = () => {
			if (!contentRange) return;
			clearTimeout(timer);
			timer = setTimeout(() => {
				resolve({
					status: 0,
					range: null
				});
				request.abort();
			}, 3e4);
		};
		request.upload.onprogress = (event) => {
			if (event.loaded > loaded) {
				loaded = event.loaded;
				resetDeadline();
			}
			if (file) onProgress(event.loaded);
		};
		request.onload = () => resolve({
			status: request.status,
			range: request.getResponseHeader("Range")
		});
		request.onerror = request.ontimeout = () => resolve({
			status: 0,
			range: null
		});
		request.onabort = () => resolve({
			ok: false,
			reason: "cancelled"
		});
		const abort = () => request.abort();
		const cleanup = () => {
			clearTimeout(timer);
			signal.removeEventListener("abort", abort);
		};
		request.onloadend = cleanup;
		signal.addEventListener("abort", abort, { once: true });
		try {
			request.open(start.method, start.upload_url);
			for (const [name, value] of Object.entries(start.headers)) request.setRequestHeader(name, value);
			if (contentRange) request.setRequestHeader("Content-Range", contentRange);
			resetDeadline();
			request.send(file);
		} catch {
			cleanup();
			resolve({
				ok: false,
				reason: "failed",
				cause: "storage request failed"
			});
		}
	});
}
function readStorageAnswer(status) {
	if (status >= 200 && status < 300) return void 0;
	if (status === STORAGE_OBJECT_ALREADY_WRITTEN) return void 0;
	return {
		ok: false,
		reason: "failed",
		cause: `storage ${status}`
	};
}
function retryWait(delay, signal) {
	if (signal.aborted) return Promise.resolve(false);
	return new Promise((resolve) => {
		const finish = () => {
			clearTimeout(timer);
			signal.removeEventListener("abort", finish);
			resolve(!signal.aborted);
		};
		const timer = setTimeout(finish, delay);
		signal.addEventListener("abort", finish, { once: true });
	});
}
function heldBytes(range, size) {
	if (range === null) return 0;
	const match = /^bytes=0-(\d+)$/.exec(range);
	const next = match ? Number(match[1]) + 1 : NaN;
	return Number.isSafeInteger(next) && next > 0 && next <= size ? next : void 0;
}
function readResumableAnswer(answer, size) {
	const { status, range } = answer;
	if ([
		200,
		201,
		412
	].includes(status)) return { status: "complete" };
	if (status === 404 || status === 410) return {
		ok: false,
		reason: "sessionExpired"
	};
	if (status === 308) {
		const bytes = heldBytes(range, size);
		return bytes === void 0 ? {
			ok: false,
			reason: "failed",
			cause: "invalid storage range"
		} : {
			status: "held",
			bytes
		};
	}
	if ([
		0,
		408,
		429
	].includes(status) || status >= 500) return { status: "retry" };
	return {
		ok: false,
		reason: "failed",
		cause: `storage ${status}`
	};
}
async function sendPiece(start, file, options, { offset, query }) {
	const chunkSize = Number(start.chunk_size_bytes ?? 67108864);
	if (!Number.isSafeInteger(chunkSize) || chunkSize <= 0) return {
		ok: false,
		reason: "failed",
		cause: "invalid upload piece size"
	};
	const end = Math.min(offset + chunkSize, file.size);
	if (!query) options.onReconnecting?.(false);
	const answer = await putFile(start, query ? null : file.slice(offset, end), {
		...options,
		onProgress: (sent) => options.onProgress(offset + sent)
	}, query ? `bytes */${file.size}` : `bytes ${offset}-${end - 1}/${file.size}`);
	return "status" in answer ? readResumableAnswer(answer, file.size) : answer;
}
function nextPosition(previous, next, size) {
	return {
		offset: next,
		query: next >= size || !previous.query && next <= previous.offset,
		delay: next > previous.offset ? 1e3 : previous.delay,
		resumed: previous.resumed || previous.query && next > 0 && next < size
	};
}
async function putResumable(start, file, options) {
	let position = {
		offset: 0,
		query: false,
		delay: 1e3,
		resumed: false
	};
	while (!options.signal.aborted) {
		const outcome = await sendPiece(start, file, options, position);
		if ("ok" in outcome) return {
			stopped: outcome,
			resumed: position.resumed
		};
		if (outcome.status === "complete") {
			options.onProgress(file.size);
			options.onReconnecting?.(false);
			return { resumed: position.resumed };
		}
		if (outcome.status === "held") {
			position = nextPosition(position, outcome.bytes, file.size);
			options.onProgress(position.offset);
			if (!position.query) continue;
		}
		options.onReconnecting?.(true);
		if (!await retryWait(position.delay, options.signal)) break;
		position = {
			...position,
			query: true,
			delay: Math.min(position.delay * 2, 6e4)
		};
	}
	return {
		stopped: {
			ok: false,
			reason: "cancelled"
		},
		resumed: position.resumed
	};
}
async function putOnce(start, file, options) {
	const answer = await putFile(start, file, options);
	return { stopped: "status" in answer ? readStorageAnswer(answer.status) : answer };
}
var sameServer = (route, init) => api.fetchApi(route, init);
async function postJson(route, body, signal, request = sameServer) {
	return request(route, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(body),
		signal
	});
}
async function startFileUpload(file, options) {
	if (options.canStartTransfer?.() === false) return;
	throwIfAborted(options.signal);
	const body = {
		filename: file.name,
		size_bytes: file.size,
		resumable: true,
		tags: options.tags,
		upload_analytics: { client: UPLOAD_CLIENT }
	};
	const response = await postJson(UPLOADS_ENDPOINT, body, options.signal, options.request);
	if (response.status !== 403) return response;
	const refusal = zErrorResponse.safeParse(await response.clone().json().catch(() => null));
	if (!refusal.success || refusal.data.code !== "FEATURE_DISABLED") return response;
	if (options.canStartTransfer?.() === false) return;
	throwIfAborted(options.signal);
	return postJson(UPLOADS_ENDPOINT, {
		...body,
		resumable: false
	}, options.signal, options.request);
}
function transferReason({ reason, cause }) {
	if (reason === "cancelled") return "canceled";
	if (reason === "sessionExpired") return "session_expired";
	const status = typeof cause === "string" && /^storage (\d+)$/.exec(cause);
	if (!status) return "unknown";
	return status[1] === "0" ? "network" : "http";
}
function reportTransferStop(uploadId, report, request) {
	const controller = new AbortController();
	const timer = setTimeout(() => controller.abort(), TRANSFER_REPORT_TIMEOUT_MS);
	postJson(`${UPLOADS_ENDPOINT}/${encodeURIComponent(uploadId)}/events`, report, controller.signal, request).catch(() => void 0).finally(() => clearTimeout(timer));
}
async function readUploadStart(file, options) {
	const startRes = await startFileUpload(file, options);
	if (!startRes) return {
		ok: false,
		reason: "featureDisabled"
	};
	if (!startRes.ok) return await readFailure(startRes);
	const start = zStartModelUploadResponse.safeParse(await startRes.json());
	if (!start.success) return {
		ok: false,
		reason: "failed",
		cause: start.error
	};
	return start.data;
}
async function stageFile(file, options) {
	const signal = options.startTimeoutMs === void 0 ? options.signal : combineAbortSignals([options.signal, createTimeoutSignal(options.startTimeoutMs)]);
	const start = await awaitWithAbort(readUploadStart(file, {
		...options,
		signal
	}), signal);
	if ("ok" in start) return start;
	const uploadId = start.upload_id;
	const { stopped, resumed } = start.upload_mode === "resumable" ? await putResumable(start, file, options) : await putOnce(start, file, options);
	if (!stopped) return {
		uploadId,
		resumed
	};
	if (start.upload_analytics_version === 1) reportTransferStop(uploadId, {
		client: UPLOAD_CLIENT,
		size_bytes: file.size,
		model_folder: options.tags.find((tag) => tag !== "models") ?? "",
		reason: transferReason(stopped),
		resumed
	}, options.request);
	return stopped;
}
async function completeStagedFile(file, staged, { tags, signal, completionTimeoutMs, request }) {
	const completionSignal = completionTimeoutMs === void 0 ? signal : combineAbortSignals([signal, createTimeoutSignal(completionTimeoutMs)]);
	const completeRes = await postJson(`${UPLOADS_ENDPOINT}/${encodeURIComponent(staged.uploadId)}/complete`, {
		filename: file.name,
		tags,
		upload_analytics: {
			client: UPLOAD_CLIENT,
			resumed: staged.resumed
		}
	}, completionSignal, request);
	if (!completeRes.ok) return await readFailure(completeRes);
	const task = zCompleteModelUploadResponse.safeParse(await completeRes.json());
	if (!task.success) return {
		ok: false,
		reason: "failed",
		cause: task.error
	};
	return {
		ok: true,
		taskId: task.data.task_id
	};
}
async function uploadModelFile(file, options) {
	const { signal } = options;
	try {
		const staged = options.resumeFrom ?? await stageFile(file, options);
		if ("ok" in staged) return staged;
		if (signal.aborted) return {
			ok: false,
			reason: "cancelled"
		};
		options.onCompleting?.(staged);
		return await completeStagedFile(file, staged, options);
	} catch (cause) {
		if (signal.aborted) return {
			ok: false,
			reason: "cancelled"
		};
		if (cause instanceof ModelUploadRolloutDisabled) return {
			ok: false,
			reason: "featureDisabled"
		};
		return {
			ok: false,
			reason: "failed",
			cause
		};
	}
}
/** Sends a model file from the computer into the workspace library; never throws. */
var modelFileUploadApi = { uploadModelFile };
// src/platform/workspace/api/deploymentModelUploadApi.ts
var deploymentModelUploadApi = {
	uploadModelToDeployment: async (_a0, _a1, _a2, ..._aRest) => ({
		ok: true,
		modelId: ""
	}),
	waitForDeploymentModel: async (_a0, _a1, _a2, ..._aRest) => void 0,
	clearDeploymentModel: async (_a0, _a1, _a2, ..._aRest) => false
};
// src/platform/assets/composables/useUploadModelFile.ts
var DEFAULT_MODEL_TYPE = "loras";
var ADDING_WAIT_MS = 36e5;
var FAILURE_COPY = {
	accessDenied: "assetBrowser.fileUpload.accessDenied",
	cancelled: "assetBrowser.fileUpload.cancelled",
	featureDisabled: "assetBrowser.fileUpload.featureDisabled",
	sessionExpired: "assetBrowser.fileUpload.sessionExpired",
	unsupportedFile: "assetBrowser.fileUpload.notSafetensors",
	unsupportedType: "assetBrowser.fileUpload.unsupportedType",
	privateModelsDisabled: "assetBrowser.fileUpload.privateModelsDisabled",
	planUnavailable: "assetBrowser.fileUpload.planUnavailable",
	notOn: "assetBrowser.fileUpload.deploymentModelsOff"
};
/**
* Uploads one model file into the workspace library or onto the booted
* deployment, with its type, destination, progress and cancel.
*/
function useUploadModelFile(initialDestination = "library") {
	const { t } = useI18n();
	const { flags } = useFeatureFlags();
	const downloads = useAssetDownloadStore();
	const deploymentPick = useDeploymentPickStore();
	const workspaceStore = useTeamWorkspaceStore();
	const { modelTypes, fetchModelTypes } = useModelTypes();
	const uploadFolders = computed(() => flags.modelUploadFolders);
	const deploymentFolders = computed(() => modelTypes.value.map(({ value }) => value));
	const isAvailable = computed(() => uploadFolders.value.length > 0);
	const deploymentTarget = computed(() => {
		const deploymentId = deploymentPick.bootDeployment?.deployment_id;
		const workspaceId = workspaceStore.workspaceId;
		return deploymentId && workspaceId ? {
			workspaceId,
			deploymentId
		} : void 0;
	});
	const canChooseDestination = computed(() => deploymentTarget.value !== void 0);
	const destination = ref(initialDestination);
	const goesToDeployment = computed(() => canChooseDestination.value && destination.value === "deployment");
	const typeFolders = computed(() => goesToDeployment.value ? deploymentFolders.value : uploadFolders.value);
	function defaultModelType() {
		return typeFolders.value.includes(DEFAULT_MODEL_TYPE) ? DEFAULT_MODEL_TYPE : typeFolders.value[0] ?? "";
	}
	const state = shallowRef({ status: "idle" });
	const modelType = ref(defaultModelType());
	watch(typeFolders, (folders) => {
		if (!folders.includes(modelType.value)) modelType.value = defaultModelType();
	});
	fetchModelTypes();
	let controller;
	let task;
	let stopTaskWatch;
	let generation = 0;
	function stopFollowing() {
		stopTaskWatch?.();
		stopTaskWatch = void 0;
		task = void 0;
	}
	function stop() {
		generation++;
		controller?.abort();
		stopFollowing();
	}
	onScopeDispose(stop);
	function choose(file) {
		stop();
		if (!isSupportedModelFileName(file.name)) {
			state.value = {
				status: "idle",
				error: t("assetBrowser.fileUpload.notSafetensors")
			};
			return;
		}
		modelType.value = defaultModelType();
		state.value = {
			status: "chosen",
			file
		};
	}
	function failureText(failure) {
		const copy = FAILURE_COPY[failure.reason];
		if (copy) return t(copy);
		return failure.message ?? t("assetBrowser.fileUpload.failed");
	}
	function progressRow(taskId) {
		return downloads.downloadList.find((d) => d.taskId === taskId);
	}
	function taskOutcome(followed) {
		const { status, file, id: taskId } = followed;
		if (status === "completed") return {
			status: "done",
			file,
			modelType: followed.modelType
		};
		if (status === "failed") return {
			status: "failed",
			file,
			taskId,
			error: followed.error || t("assetBrowser.fileUpload.failed")
		};
		if (status && isDownloadCancelled(status)) return {
			status: "failed",
			file,
			taskId,
			error: t("assetBrowser.fileUpload.cancelled")
		};
	}
	function heldBack(followed, error) {
		const outcome = taskOutcome(followed);
		if (outcome?.status === "done") return outcome;
		return {
			status: "failed",
			file: followed.file,
			taskId: followed.id,
			error
		};
	}
	function watchTask(followed) {
		return watch(() => {
			if (downloads.lastCompletedDownload?.taskId === followed.id) return {
				status: "completed",
				error: void 0
			};
			const row = progressRow(followed.id);
			return {
				status: row?.status,
				error: row?.error
			};
		}, ({ status, error }) => {
			if (!status || followed.status === "completed") return;
			if (status === followed.status && error === followed.error) return;
			followed.status = status;
			followed.error = error;
			const outcome = taskOutcome(followed);
			if (task === followed && state.value.status !== "stopping" && outcome) state.value = outcome;
		}, {
			immediate: true,
			flush: "sync"
		});
	}
	function followTask(taskId, file, type) {
		downloads.trackDownload(taskId, type, file.name, { source: "upload" });
		state.value = {
			status: "saving",
			file
		};
		const followed = {
			id: taskId,
			file,
			modelType: type
		};
		task = followed;
		stopTaskWatch = watchTask(followed);
	}
	function cancellationSettled(taskId, signal) {
		const pending = () => progressRow(taskId)?.status === "cancellation_pending";
		if (signal.aborted || !pending()) return Promise.resolve();
		return new Promise((resolve) => {
			const settle = () => {
				unwatch();
				signal.removeEventListener("abort", settle);
				resolve();
			};
			const unwatch = watch(pending, (stillPending) => {
				if (!stillPending) settle();
			});
			signal.addEventListener("abort", settle);
		});
	}
	function hasStopped(followed) {
		return followed.status === "cancelled" || followed.status === "failed";
	}
	function followedTaskOf(previous) {
		return previous.status === "failed" && previous.taskId === task?.id ? task : void 0;
	}
	async function requestStop(followed, signal) {
		if (!progressRow(followed.id)) downloads.trackDownload(followed.id, followed.modelType, followed.file.name, { source: "upload" });
		const cancelled = await downloads.cancelDownload(followed.id);
		if (!cancelled.ok) {
			reportError(cancelled.error, {
				surface: "assets",
				errorType: "asset_download_cancellation_failure",
				level: "warning"
			});
			return false;
		}
		await cancellationSettled(followed.id, signal);
		return true;
	}
	async function settleFollowedTask(followed, run, signal) {
		if (followed.status === "cancelled") return true;
		state.value = {
			status: "stopping",
			file: followed.file
		};
		const requested = await requestStop(followed, signal);
		if (run !== generation) return false;
		if (signal.aborted) {
			state.value = heldBack(followed, t("assetBrowser.fileUpload.cancelled"));
			return false;
		}
		if (requested && hasStopped(followed)) return true;
		state.value = heldBack(followed, t("assetBrowser.fileUpload.notStopped"));
		return false;
	}
	function beginAttempt() {
		generation++;
		controller?.abort();
		controller = new AbortController();
		return {
			run: generation,
			signal: controller.signal
		};
	}
	function progressHandlers(run, signal, file) {
		let sampleTime = performance.now();
		let sampleBytes = 0;
		const isCurrent = () => run === generation && !signal.aborted;
		return {
			startSending() {
				if (!isCurrent()) return;
				sampleTime = performance.now();
				sampleBytes = 0;
				state.value = {
					status: "uploading",
					file,
					sent: 0
				};
			},
			onProgress(sent) {
				if (!isCurrent()) return;
				const current = state.value;
				if (current.status !== "uploading" && current.status !== "reconnecting") return;
				const seconds = (performance.now() - sampleTime) / 1e3;
				const bytesPerSecond = current.status === "uploading" && seconds > 0 && sent >= sampleBytes ? (sent - sampleBytes) / seconds : void 0;
				state.value = {
					...current,
					sent,
					bytesPerSecond
				};
			},
			onReconnecting(reconnecting) {
				if (!isCurrent()) return;
				const current = state.value;
				if (current.status !== "uploading" && current.status !== "reconnecting") return;
				const status = reconnecting ? "reconnecting" : "uploading";
				if (current.status === status) return;
				sampleTime = performance.now();
				sampleBytes = current.sent;
				state.value = {
					status,
					file,
					sent: current.sent
				};
			}
		};
	}
	function failedUpload(file, result, to) {
		if (result.reason === "failed") reportError(result.cause, {
			surface: "assets",
			errorType: "error_uploading_model_file",
			level: "warning",
			tags: { destination: to }
		});
		const error = failureText(result);
		if (result.reason !== "notOn" || !isAvailable.value) return {
			status: "failed",
			file,
			error
		};
		destination.value = "library";
		return {
			status: "failed",
			file,
			error,
			libraryOffered: true
		};
	}
	function failedOnDeployment(file, result, freshUpload) {
		const failed = {
			...failedUpload(file, result, "deployment"),
			...freshUpload && { freshUpload }
		};
		if (result.mayBeListed) return {
			...failed,
			error: t("assetBrowser.fileUpload.mayBeListed")
		};
		if (!result.modelId) return failed;
		const error = result.stillListed ? t("assetBrowser.fileUpload.stillListed") : failed.error;
		return {
			...failed,
			error,
			listedModelId: result.modelId
		};
	}
	function outcomeOnDeployment(outcome, file, type, modelId) {
		if (outcome === void 0) return {
			status: "stillAdding",
			file,
			modelType: type,
			modelId
		};
		if (outcome === "ready") return {
			status: "done",
			file,
			modelType: type,
			onDeployment: true
		};
		return {
			status: "failed",
			file,
			error: t("assetBrowser.fileUpload.notAddedToDeployment", { name: file.name }),
			listedModelId: modelId,
			freshUpload: true
		};
	}
	async function followDeploymentModel(target, modelId, file, type, run) {
		const outcome = await deploymentModelUploadApi.waitForDeploymentModel(target, modelId, createTimeoutSignal(ADDING_WAIT_MS));
		if (outcome === "ready") useApp().refreshComboInNodes().catch((error) => reportError(error, {
			surface: "assets",
			errorType: "error_refreshing_deployment_models",
			level: "warning"
		}));
		if (run !== generation || state.value.status !== "adding") return;
		state.value = outcomeOnDeployment(outcome, file, type, modelId);
	}
	function checkAgain() {
		const current = state.value;
		const target = deploymentTarget.value;
		if (current.status !== "stillAdding" || !target) return;
		state.value = {
			status: "adding",
			file: current.file
		};
		followDeploymentModel(target, current.modelId, current.file, current.modelType, generation);
	}
	async function clearListedModel(failed, target, listedModelId, run, signal) {
		state.value = {
			status: "removing",
			file: failed.file
		};
		const cleared = await deploymentModelUploadApi.clearDeploymentModel(target, listedModelId, signal);
		if (run !== generation) return false;
		if (cleared) return true;
		state.value = {
			...failed,
			listedModelId,
			error: t(signal.aborted ? "assetBrowser.fileUpload.cancelled" : "assetBrowser.fileUpload.stillListed")
		};
		return false;
	}
	async function uploadToDeployment(current, type, target, run, signal) {
		const { file } = current;
		const failed = current.status === "failed" ? current : void 0;
		if (failed?.listedModelId && !await clearListedModel(failed, target, failed.listedModelId, run, signal)) return null;
		state.value = {
			status: "checking",
			file
		};
		const progress = progressHandlers(run, signal, file);
		const result = await deploymentModelUploadApi.uploadModelToDeployment(file, target, {
			type,
			signal,
			freshUpload: failed?.freshUpload,
			onSending: progress.startSending,
			onProgress: progress.onProgress
		});
		if (run !== generation) return null;
		if (!result.ok) {
			state.value = failedOnDeployment(file, result, failed?.freshUpload);
			return null;
		}
		state.value = {
			status: "adding",
			file
		};
		followDeploymentModel(target, result.modelId, file, type, run);
		return {
			filename: file.name,
			modelType: type,
			status: "processing"
		};
	}
	async function uploadToLibrary(current, type, run, signal) {
		const { file } = current;
		const progress = progressHandlers(run, signal, file);
		progress.startSending();
		const result = await modelFileUploadApi.uploadModelFile(file, {
			tags: ["models", type],
			signal,
			onProgress: progress.onProgress,
			onReconnecting: progress.onReconnecting
		});
		if (run !== generation) return null;
		if (!result.ok) {
			state.value = failedUpload(file, result, "library");
			return null;
		}
		followTask(result.taskId, file, type);
		return {
			filename: file.name,
			modelType: type,
			taskId: result.taskId,
			status: "processing"
		};
	}
	async function upload() {
		const current = state.value;
		if (current.status !== "chosen" && current.status !== "failed") return null;
		const { run, signal } = beginAttempt();
		const type = modelType.value;
		const target = goesToDeployment.value ? deploymentTarget.value : void 0;
		const followed = followedTaskOf(current);
		if (followed && !await settleFollowedTask(followed, run, signal)) return null;
		stopFollowing();
		if (!target) return uploadToLibrary(current, type, run, signal);
		return uploadToDeployment(current, type, target, run, signal);
	}
	function cancel() {
		controller?.abort();
	}
	function reset() {
		stop();
		state.value = { status: "idle" };
		modelType.value = defaultModelType();
	}
	return {
		isAvailable,
		typeFolders,
		canChooseDestination,
		destination,
		goesToDeployment,
		state,
		modelType,
		choose,
		upload,
		checkAgain,
		cancel,
		reset
	};
}
// packages/assets-core/src/imports.ts
var civitaiImportSource = {
	type: "civitai",
	name: "Civitai",
	hostnames: ["civitai.com", "civitai.red"]
};
var huggingfaceImportSource = {
	type: "huggingface",
	name: "Hugging Face",
	hostnames: ["huggingface.co"]
};
function validateSourceUrl(url, source) {
	try {
		const hostname = new URL(url).hostname.toLowerCase();
		return source.hostnames.some((h) => hostname === h || hostname.endsWith(`.${h}`));
	} catch {
		return false;
	}
}
// src/platform/assets/composables/useUploadModelWizard.ts
var MODEL_ROOT_TAG = "models";
function useUploadModelWizard(modelTypes, options = {}) {
	const { t } = useI18n();
	const { flags } = useFeatureFlags();
	const assetsStore = useAssetsStore();
	const assetDownloadStore = useAssetDownloadStore();
	const modelToNodeStore = useModelToNodeStore();
	const requiredModelType = options.requiredModelType;
	const currentStep = ref(1);
	const isFetchingMetadata = ref(false);
	const isUploading = ref(false);
	const uploadStatus = ref();
	const uploadError = ref("");
	const uploadTypeMismatch = ref(null);
	let stopAsyncWatch;
	let activeAsyncTaskId;
	let uploadGeneration = 0;
	let disposed = false;
	const isStaleUpload = (generation) => disposed || generation !== uploadGeneration;
	onScopeDispose(() => {
		disposed = true;
		uploadGeneration++;
		stopAsyncWatch?.();
	});
	const wizardData = ref({
		url: "",
		name: "",
		tags: []
	});
	const selectedModelType = ref(requiredModelType);
	const resolvedModelType = computed(() => requiredModelType ?? selectedModelType.value);
	const importSources = [civitaiImportSource, huggingfaceImportSource];
	const detectedSource = computed(() => {
		const url = wizardData.value.url.trim();
		if (!url) return null;
		return importSources.find((source) => validateSourceUrl(url, source)) ?? null;
	});
	watch(() => wizardData.value.url, () => {
		uploadError.value = "";
		uploadTypeMismatch.value = null;
	});
	if (requiredModelType) watch(selectedModelType, (value) => {
		if (value !== requiredModelType) selectedModelType.value = requiredModelType;
	}, { immediate: true });
	const canFetchMetadata = computed(() => {
		return detectedSource.value !== null;
	});
	const canUploadModel = computed(() => {
		return !!resolvedModelType.value;
	});
	async function fetchMetadata() {
		if (!canFetchMetadata.value) return;
		let cleanedUrl = wizardData.value.url.trim();
		try {
			cleanedUrl = new URL(encodeURI(cleanedUrl)).toString();
		} catch {}
		wizardData.value.url = cleanedUrl;
		if (!detectedSource.value) {
			const supportedSources = importSources.map((s) => s.name).join(", ");
			uploadError.value = t("assetBrowser.unsupportedUrlSource", { sources: supportedSources });
			return;
		}
		isFetchingMetadata.value = true;
		try {
			const metadata = await assetService.getAssetMetadata(wizardData.value.url);
			if (metadata.filename) try {
				metadata.filename = decodeURIComponent(metadata.filename);
			} catch {}
			if (metadata.name) try {
				metadata.name = decodeURIComponent(metadata.name);
			} catch {}
			wizardData.value.metadata = metadata;
			wizardData.value.name = metadata.filename || metadata.name || "";
			wizardData.value.previewImage = metadata.preview_image;
			if (requiredModelType) selectedModelType.value = requiredModelType;
			else if (metadata.tags && metadata.tags.length > 0) {
				wizardData.value.tags = metadata.tags;
				const typeTag = metadata.tags.find((tag) => modelTypes.value.some((type) => type.value === tag));
				if (typeTag) selectedModelType.value = typeTag;
			}
			currentStep.value = 2;
		} catch (error) {
			console.error("Failed to retrieve metadata:", error);
			uploadError.value = error instanceof Error ? error.message : st("assetBrowser.uploadModelFailedToRetrieveMetadata", "Failed to retrieve metadata. Please check the link and try again.");
			currentStep.value = 1;
		} finally {
			isFetchingMetadata.value = false;
		}
	}
	async function uploadPreviewImage(filename) {
		if (!wizardData.value.previewImage) return void 0;
		try {
			const baseFilename = filename.split(".")[0];
			let extension = "png";
			const mimeMatch = wizardData.value.previewImage.match(/^data:image\/([^;]+);/);
			if (mimeMatch) extension = mimeMatch[1] === "jpeg" ? "jpg" : mimeMatch[1];
			const previewAsset = await assetService.uploadAssetFromBase64({
				data: wizardData.value.previewImage,
				name: `${baseFilename}_preview.${extension}`,
				tags: ["preview"]
			});
			return {
				id: previewAsset.id,
				createdNew: previewAsset.created_new
			};
		} catch (error) {
			console.error("Failed to upload preview image:", error);
			return;
		}
	}
	async function refreshModelCaches(modelType = resolvedModelType.value) {
		if (!modelType) return;
		const providers = modelToNodeStore.getAllNodeProviders(modelType);
		(await Promise.allSettled(providers.map((provider) => assetsStore.updateModelsForNodeType(provider.nodeDef.name)))).forEach((result, index) => {
			if (result.status === "rejected") console.error(`Failed to refresh ${providers[index].nodeDef.name}:`, result.reason);
		});
	}
	function getModelTypeLabel(modelType) {
		return modelTypes.value.find((type) => type.value === modelType)?.name ?? modelType;
	}
	function getImportedModelType(asset) {
		const subtypeTags = asset.tags.filter((tag) => tag !== MODEL_ROOT_TAG).map(stripModelTypePrefix);
		return subtypeTags.find((tag) => modelTypes.value.some((type) => type.value === tag)) ?? subtypeTags[0];
	}
	function blockMismatchedImportedModel(asset, requiredType) {
		if (asset.tags.map(stripModelTypePrefix).includes(requiredType)) return false;
		const importedType = getImportedModelType(asset);
		uploadStatus.value = "error";
		uploadError.value = "";
		uploadTypeMismatch.value = {
			importedModelType: importedType,
			importedModelTypeLabel: importedType ? getModelTypeLabel(importedType) : void 0,
			requiredModelType: requiredType,
			requiredModelTypeLabel: getModelTypeLabel(requiredType)
		};
		return true;
	}
	function watchAsyncUpload(taskId, filename, modelType) {
		uploadStatus.value = "processing";
		const uploadSuccess = {
			filename,
			modelType,
			taskId,
			status: "processing"
		};
		activeAsyncTaskId = taskId;
		const watchState = { resolved: false };
		const stop = watch(() => assetDownloadStore.downloadList.find((d) => d.taskId === taskId)?.status, async (status) => {
			if (activeAsyncTaskId !== taskId) {
				watchState.stop?.();
				return;
			}
			if (status === "completed") {
				watchState.resolved = true;
				uploadStatus.value = "success";
				uploadError.value = "";
				await refreshModelCaches();
				watchState.stop?.();
				if (stopAsyncWatch === watchState.stop) stopAsyncWatch = void 0;
				if (activeAsyncTaskId === taskId) activeAsyncTaskId = void 0;
				return;
			}
			if (status === "failed" || status === "cancellation_pending" || status === "cancelled") {
				const download = assetDownloadStore.downloadList.find((d) => d.taskId === taskId);
				uploadStatus.value = "error";
				uploadError.value = status === "cancelled" || status === "cancellation_pending" ? t("electronFileDownload.cancelled") : download?.error || t("assetBrowser.downloadFailed", { name: download?.assetName || "" });
			}
		}, { immediate: true });
		watchState.stop = stop;
		if (watchState.resolved) {
			stop();
			stopAsyncWatch = void 0;
		} else stopAsyncWatch = stop;
		return uploadSuccess;
	}
	async function uploadModel() {
		if (isUploading.value) return null;
		if (!canUploadModel.value) return null;
		const source = detectedSource.value;
		if (!source) {
			uploadError.value = t("assetBrowser.noValidSourceDetected");
			return null;
		}
		isUploading.value = true;
		const generation = ++uploadGeneration;
		stopAsyncWatch?.();
		stopAsyncWatch = void 0;
		activeAsyncTaskId = void 0;
		uploadTypeMismatch.value = null;
		let uploadSuccess = null;
		try {
			const modelType = resolvedModelType.value;
			const subtypeTag = modelType && flags.supportsModelTypeTags ? toModelTypeTag(modelType) : modelType;
			const tags = subtypeTag ? [MODEL_ROOT_TAG, subtypeTag] : [MODEL_ROOT_TAG];
			const filename = wizardData.value.metadata?.filename || wizardData.value.metadata?.name || "model";
			const preview = await uploadPreviewImage(filename);
			if (isStaleUpload(generation)) {
				if (preview?.createdNew) try {
					await assetService.deleteAsset(preview.id);
				} catch (error) {
					console.error("Failed to clean up stale preview image:", error);
				}
				return null;
			}
			const userMetadata = {
				source: source.type,
				source_url: wizardData.value.url,
				model_type: modelType
			};
			const result = await assetService.uploadAssetAsync({
				source_url: wizardData.value.url,
				tags,
				user_metadata: userMetadata,
				preview_id: preview?.id
			});
			if (result.type === "async" && result.task.status !== "completed") {
				if (modelType) assetDownloadStore.trackDownload(result.task.task_id, modelType, filename);
			}
			if (isStaleUpload(generation)) {
				if (result.type === "sync" || result.task.status === "completed") await refreshModelCaches(modelType);
				return null;
			}
			if (result.type === "async" && result.task.status !== "completed") uploadSuccess = watchAsyncUpload(result.task.task_id, filename, modelType);
			else {
				if (requiredModelType && result.type === "sync" && modelType && blockMismatchedImportedModel(result.asset, modelType)) {
					currentStep.value = 3;
					return null;
				}
				uploadStatus.value = "success";
				await refreshModelCaches();
				if (isStaleUpload(generation)) return null;
				uploadSuccess = {
					filename: result.type === "sync" ? getAssetFilename(result.asset) : filename,
					modelType,
					status: "success"
				};
			}
			currentStep.value = 3;
		} catch (error) {
			if (isStaleUpload(generation)) return null;
			console.error("Failed to upload asset:", error);
			uploadStatus.value = "error";
			uploadError.value = error instanceof Error ? error.message : "Failed to upload model";
			currentStep.value = 3;
		} finally {
			if (!isStaleUpload(generation)) isUploading.value = false;
		}
		return uploadSuccess;
	}
	function goToPreviousStep() {
		if (currentStep.value > 1) currentStep.value = currentStep.value - 1;
	}
	function resetWizard() {
		uploadGeneration++;
		stopAsyncWatch?.();
		stopAsyncWatch = void 0;
		activeAsyncTaskId = void 0;
		currentStep.value = 1;
		isFetchingMetadata.value = false;
		isUploading.value = false;
		uploadStatus.value = void 0;
		uploadError.value = "";
		uploadTypeMismatch.value = null;
		wizardData.value = {
			url: "",
			name: "",
			tags: []
		};
		selectedModelType.value = requiredModelType;
	}
	return {
		currentStep,
		isFetchingMetadata,
		isUploading,
		uploadStatus,
		uploadError,
		uploadTypeMismatch,
		wizardData,
		selectedModelType,
		canFetchMetadata,
		canUploadModel,
		detectedSource,
		fetchMetadata,
		uploadModel,
		goToPreviousStep,
		resetWizard
	};
}
// src/platform/workspace/platformFrame/useDeploymentModelsFrame.ts
var useDeploymentModelsFrame = (..._aRest) => ({
	bootDeploymentId: computed(() => void 0),
	addModels: (..._aRest) => false
});
// src/platform/assets/components/UploadModelDialog.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$2 = { class: "upload-model-dialog flex flex-col gap-6 border-t p-4 pt-6" };
var _hoisted_2$1 = {
	key: 2,
	class: "min-h-0 flex-auto basis-0 overflow-y-auto"
};
// src/platform/assets/components/UploadModelDialog.vue
var UploadModelDialog_default = /*#__PURE__*/ _plugin_vue_export_helper_default(/* @__PURE__ */ defineComponent({
	__name: "UploadModelDialog",
	props: {
		uploadContext: {},
		initialDestination: {}
	},
	emits: ["upload-success"],
	setup(__props, { emit: __emit }) {
		const dialogStore = useDialogStore();
		const buildModels = useDeploymentModelsFrame();
		const fileUpload = useUploadModelFile(__props.initialDestination);
		const { state: fileState, modelType: fileModelType, destination: fileDestination } = fileUpload;
		const { modelTypes, fetchModelTypes } = useModelTypes();
		const emit = __emit;
		const isMissingModelResolution = computed(() => __props.uploadContext?.kind === "missing-model-resolution");
		const { currentStep, isFetchingMetadata, isUploading, uploadStatus, uploadError, uploadTypeMismatch, wizardData, selectedModelType, canFetchMetadata, canUploadModel, fetchMetadata, uploadModel, goToPreviousStep, resetWizard } = useUploadModelWizard(modelTypes, { requiredModelType: computed(() => __props.uploadContext?.kind === "missing-model-resolution" ? __props.uploadContext.requiredModelType : void 0).value });
		const fileError = computed(() => fileState.value.status === "idle" ? fileState.value.error : void 0);
		const canUploadFile = computed(() => (fileUpload.isAvailable.value || fileUpload.goesToDeployment.value) && !isMissingModelResolution.value);
		const showDestination = computed(() => fileUpload.canChooseDestination.value && !isMissingModelResolution.value);
		const showFileDestination = computed(() => showDestination.value && fileUpload.isAvailable.value);
		const showStartDestination = computed(() => showDestination.value && currentStep.value === 1 && fileState.value.status === "idle");
		async function handleUploadFile() {
			const result = await fileUpload.upload();
			if (result) emit("upload-success", result);
		}
		async function handleFetchMetadata() {
			await fetchMetadata();
		}
		async function handleUploadModel() {
			const result = await uploadModel();
			if (result) emit("upload-success", result);
		}
		function handleClose() {
			dialogStore.closeDialog({ key: "upload-model" });
		}
		function openBuildModels() {
			if (buildModels.addModels()) handleClose();
		}
		onMounted(() => {
			fetchModelTypes();
		});
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", _hoisted_1$2, [
				showStartDestination.value ? (openBlock(), createBlock(UploadModelDestination_default, {
					key: 0,
					modelValue: unref(fileDestination),
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => isRef(fileDestination) ? fileDestination.value = $event : null),
					"build-offered": unref(buildModels).bootDeploymentId.value !== void 0,
					onBuild: openBuildModels
				}, null, 8, ["modelValue", "build-offered"])) : createCommentVNode("", true),
				unref(fileState).status !== "idle" ? (openBlock(), createBlock(UploadModelFileUpload_default, {
					key: 1,
					modelValue: unref(fileModelType),
					"onUpdate:modelValue": _cache[1] || (_cache[1] = ($event) => isRef(fileModelType) ? fileModelType.value = $event : null),
					destination: unref(fileDestination),
					"onUpdate:destination": _cache[2] || (_cache[2] = ($event) => isRef(fileDestination) ? fileDestination.value = $event : null),
					state: unref(fileState),
					folders: unref(fileUpload).typeFolders.value,
					"can-choose-destination": showFileDestination.value,
					onUpload: handleUploadFile,
					onCheck: unref(fileUpload).checkAgain,
					onCancel: unref(fileUpload).cancel,
					onBack: unref(fileUpload).reset,
					onClose: handleClose
				}, null, 8, [
					"modelValue",
					"destination",
					"state",
					"folders",
					"can-choose-destination",
					"onCheck",
					"onCancel",
					"onBack"
				])) : (openBlock(), createElementBlock("div", _hoisted_2$1, [unref(currentStep) === 1 ? (openBlock(), createBlock(UploadModelUrlInput_default, {
					key: 0,
					modelValue: unref(wizardData).url,
					"onUpdate:modelValue": _cache[3] || (_cache[3] = ($event) => unref(wizardData).url = $event),
					error: unref(uploadError),
					"link-import": !unref(fileUpload).goesToDeployment.value
				}, {
					default: withCtx(() => [canUploadFile.value ? (openBlock(), createBlock(UploadModelFilePicker_default, {
						key: 0,
						error: fileError.value,
						"file-only": unref(fileUpload).goesToDeployment.value,
						onChoose: unref(fileUpload).choose
					}, null, 8, [
						"error",
						"file-only",
						"onChoose"
					])) : createCommentVNode("", true)]),
					_: 1
				}, 8, [
					"modelValue",
					"error",
					"link-import"
				])) : unref(currentStep) === 2 ? (openBlock(), createBlock(UploadModelConfirmation_default, {
					key: 1,
					modelValue: unref(selectedModelType),
					"onUpdate:modelValue": _cache[4] || (_cache[4] = ($event) => isRef(selectedModelType) ? selectedModelType.value = $event : null),
					metadata: unref(wizardData).metadata,
					"preview-image": unref(wizardData).previewImage,
					"upload-context": __props.uploadContext
				}, null, 8, [
					"modelValue",
					"metadata",
					"preview-image",
					"upload-context"
				])) : unref(currentStep) === 3 && unref(uploadStatus) != null ? (openBlock(), createBlock(UploadModelProgress_default, {
					key: 2,
					result: unref(uploadStatus),
					error: unref(uploadError),
					"type-mismatch": unref(uploadTypeMismatch),
					metadata: unref(wizardData).metadata,
					"model-type": unref(selectedModelType),
					"preview-image": unref(wizardData).previewImage
				}, null, 8, [
					"result",
					"error",
					"type-mismatch",
					"metadata",
					"model-type",
					"preview-image"
				])) : createCommentVNode("", true)])),
				unref(fileState).status === "idle" ? (openBlock(), createBlock(UploadModelFooter_default, {
					key: 3,
					class: "shrink-0",
					"current-step": unref(currentStep),
					"is-fetching-metadata": unref(isFetchingMetadata),
					"is-uploading": unref(isUploading),
					"can-fetch-metadata": unref(canFetchMetadata),
					"can-upload-model": unref(canUploadModel),
					"upload-status": unref(uploadStatus),
					"can-import-another": !isMissingModelResolution.value,
					"link-import": !unref(fileUpload).goesToDeployment.value,
					onBack: unref(goToPreviousStep),
					onFetchMetadata: handleFetchMetadata,
					onUpload: handleUploadModel,
					onClose: handleClose,
					onImportAnother: unref(resetWizard)
				}, null, 8, [
					"current-step",
					"is-fetching-metadata",
					"is-uploading",
					"can-fetch-metadata",
					"can-upload-model",
					"upload-status",
					"can-import-another",
					"link-import",
					"onBack",
					"onImportAnother"
				])) : createCommentVNode("", true)
			]);
		};
	}
}), [["__scopeId", "data-v-3571c360"]]);
// src/platform/assets/components/UploadModelDialogHeader.vue
var _sfc_main$1 = {};
var _hoisted_1$1 = { class: "flex items-center gap-2 p-4 font-bold" };
var _hoisted_2 = { class: "rounded-full bg-white px-1.5 py-0 text-2xs font-semibold text-black uppercase" };
function _sfc_render$1(_ctx, _cache) {
	return openBlock(), createElementBlock("div", _hoisted_1$1, [createBaseVNode("span", null, toDisplayString(_ctx.$t("assetBrowser.uploadModelGeneric")), 1), createBaseVNode("span", _hoisted_2, toDisplayString(_ctx.$t("g.beta")), 1)]);
}
__name(_sfc_render$1, "_sfc_render");
var UploadModelDialogHeader_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$1, [["render", _sfc_render$1]]);
// src/platform/assets/components/UploadModelUpgradeModal.vue
var UploadModelUpgradeModal_default = {
	name: "UploadModelUpgradeModal",
	inheritAttrs: false,
	render: () => null
};
// src/platform/assets/components/UploadModelUpgradeModalHeader.vue
var _sfc_main = {};
var _hoisted_1 = { class: "flex items-center gap-2 p-4 font-bold" };
function _sfc_render(_ctx, _cache) {
	return openBlock(), createElementBlock("div", _hoisted_1, [createBaseVNode("span", null, toDisplayString(_ctx.$t("assetBrowser.upgradeToUnlockFeature")), 1)]);
}
var UploadModelUpgradeModalHeader_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main, [["render", _sfc_render]]);
// src/platform/assets/composables/useModelUpload.ts
var uploadDialogComponentProps = {
	flush: true,
	size: "fit"
};
function useModelUpload(onUploadSuccess, uploadContext) {
	const dialogStore = useDialogStore();
	const { flags } = useFeatureFlags();
	const isUploadButtonEnabled = computed(() => flags.modelUploadButtonEnabled);
	function resolveUploadContext() {
		return typeof uploadContext === "function" ? uploadContext() : uploadContext;
	}
	function openUploadDialog(initialDestination) {
		dialogStore.showDialog({
			key: "upload-model",
			headerComponent: UploadModelDialogHeader_default,
			component: UploadModelDialog_default,
			props: {
				uploadContext: resolveUploadContext(),
				initialDestination,
				onUploadSuccess: async (result) => {
					await onUploadSuccess?.(result);
				}
			},
			dialogComponentProps: uploadDialogComponentProps
		});
	}
	function showUploadDialog() {
		if (!flags.privateModelsEnabled) dialogStore.showDialog({
			key: "upload-model-upgrade",
			headerComponent: UploadModelUpgradeModalHeader_default,
			component: UploadModelUpgradeModal_default,
			dialogComponentProps: uploadDialogComponentProps
		});
		else openUploadDialog();
	}
	function showDeploymentUploadDialog() {
		openUploadDialog("deployment");
	}
	return {
		isUploadButtonEnabled,
		showUploadDialog,
		showDeploymentUploadDialog
	};
}
// src/platform/assets/composables/useAssetFilterOptions.ts
/**
* Composable that extracts available filter options from asset data
* Provides reactive computed properties for file formats, base models, and ownership
*/
function useAssetFilterOptions(assets) {
	const { t } = useI18n();
	const ownershipOptions = computed(() => [
		{
			name: t("assetBrowser.ownershipAll"),
			value: "all"
		},
		{
			name: t("assetBrowser.ownershipMyModels"),
			value: "my-models"
		},
		{
			name: t("assetBrowser.ownershipPublicModels"),
			value: "public-models"
		}
	]);
	return {
		availableFileFormats: computed(() => {
			const extensions = toValue(assets).map((asset) => {
				const extension = asset.name.split(".").pop();
				return extension && extension !== asset.name ? extension : null;
			}).filter((extension) => extension !== null);
			return uniqWith(extensions, (a, b) => a === b).sort().map((format) => ({
				name: `.${format}`,
				value: format
			}));
		}),
		availableBaseModels: computed(() => {
			const models = toValue(assets).flatMap((asset) => getAssetBaseModels(asset));
			return uniqWith(models, (a, b) => a === b).sort().map((model) => ({
				name: model,
				value: model
			}));
		}),
		ownershipOptions
	};
}
export { filterByBaseModels as a, filterByOwnership as c, sortAssets as d, AsyncSearchInput_default as f, useSafeSessionStorage as h, useModelTypes as i, filterItemByBaseModels as l, useSafeLocalStorage as m, useModelUpload as n, filterByCategory as o, VirtualGrid_default as p, useDeploymentModelsFrame as r, filterByFileFormats as s, useAssetFilterOptions as t, filterItemByOwnership as u };
