const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./i18n-BUbBfaLH.js","./i18n-C4o6F9ho.js","./rolldown-runtime-CaJFP20m.js","./vendor-vue-core-BWdFOYbH.js","./vendor-i18n-Ax9tlxLp.js","./preload-helper-FdQ7vPQY.js","./formatUtil-BqHWqhxb.js","./commands-BV55imw-.js","./main-DheFHwEG.js","./nodeDefs-jZlleJZ3.js","./settings-D7B-8DWK.js"])))=>i.map(i=>d[i]);
import "./rolldown-runtime-CaJFP20m.js";
import { t as __vitePreload } from "./preload-helper-FdQ7vPQY.js";
import { n as reportError } from "./reportError-CbbPP0ts.js";
import { F as createElementBlock, H as defineComponent, I as createPropsRestProxy, Mt as ref, N as createBlock, Ut as normalizeClass, Vt as unref, X as mergeProps, at as openBlock, ct as renderSlot, f as storeToRefs, l as defineStore, ot as provide, xt as withCtx } from "./vendor-vue-core-BWdFOYbH.js";
import { t as cn } from "./src-CRNdkwpF.js";
import { Rn as useAsyncState, Tn as useForwardProps, kr as until, u as TooltipProvider_default$1 } from "./vendor-reka-ui-DqwK0Pos.js";
import { o as safeSessionStorage, t as api } from "./api-BEg5IDQV.js";
import { x as useWorkflowStore } from "./litegraphUtil-C-ufLhNz.js";
import { i as appTooltipProviderDefaults, s as tooltipSkipDelayKey } from "./Button-BebKufe_.js";
import { t as useSettingStore } from "./settingStore-CKdRSCg0.js";
import { t as axios } from "./vendor-axios-ByofXV4D.js";
import { t as useDialogStore } from "./dialogStore-Crqspivj.js";
import "./authStore-CII6gxnE.js";
import "./workspaceStore-BI6dYyeL.js";
import { w as bootstrapTracer } from "./stripUnsafeNodeNameCharacters-CE-qc6qV.js";
import { t as isModalOpen } from "./modalUtil-CVqBSKEP.js";
import { t as useUserStore } from "./userStore-CNskuKyd.js";
// src/constants/primitiveNodeConstants.ts
var PRIMITIVE_NODE_TYPE = "PrimitiveNode";
var cloudSignIn = async (..._args) => "signed_out";
// src/platform/auth/composables/useAuthDialogs.ts
var useAuthDialogs = (..._aRest) => ({
	showApiNodesSignInDialog: async (_a0, ..._aRest) => false,
	showSignInDialog: async (..._aRest) => false,
	showUpdatePasswordDialog: async (..._aRest) => ({
		key: "",
		visible: false,
		title: void 0,
		headerComponent: void 0,
		headerProps: void 0,
		component: {
			setup: void 0,
			name: void 0,
			template: void 0,
			render: void 0,
			components: void 0,
			directives: void 0,
			inheritAttrs: void 0,
			emits: void 0,
			slots: void 0,
			expose: void 0,
			serverPrefetch: void 0,
			compilerOptions: void 0,
			call: void 0,
			__isFragment: void 0,
			__isTeleport: void 0,
			__isSuspense: void 0,
			__defaults: void 0,
			compatConfig: void 0,
			data: void 0,
			computed: void 0,
			methods: void 0,
			watch: void 0,
			provide: void 0,
			inject: void 0,
			filters: void 0,
			mixins: void 0,
			extends: void 0,
			beforeCreate: void 0,
			created: void 0,
			beforeMount: void 0,
			mounted: void 0,
			beforeUpdate: void 0,
			updated: void 0,
			activated: void 0,
			deactivated: void 0,
			beforeDestroy: void 0,
			beforeUnmount: void 0,
			destroyed: void 0,
			unmounted: void 0,
			renderTracked: void 0,
			renderTriggered: void 0,
			errorCaptured: void 0,
			delimiters: void 0,
			__differentiator: void 0,
			__isBuiltIn: void 0,
			__file: void 0,
			__name: void 0,
			i18n: void 0,
			__i18n: void 0,
			__INTLIFY_META__: void 0,
			beforeRouteEnter: void 0,
			beforeRouteUpdate: void 0,
			beforeRouteLeave: void 0
		},
		contentProps: {},
		footerComponent: void 0,
		footerProps: void 0,
		dialogComponentProps: {
			closable: void 0,
			dismissOnPointerDownOutside: void 0,
			flush: void 0,
			growsDown: void 0,
			headless: void 0,
			maximizable: void 0,
			maximized: void 0,
			onClose: void 0,
			onRemoved: void 0,
			returnFocusTo: void 0,
			showCloseButton: void 0,
			size: void 0
		},
		priority: 0
	})
});
// src/platform/navigation/preservedQueryNamespaces.ts
var PRESERVED_QUERY_NAMESPACES = {
	TEMPLATE: "template",
	INVITE: "invite",
	SHARE: "share",
	SHARE_AUTH: "share_auth",
	CREATE_WORKSPACE: "create_workspace",
	OAUTH: "oauth",
	PRICING: "pricing",
	TOPUP: "topup",
	SETTINGS: "settings",
	ASSETS: "assets",
	DESKTOP_LOGIN: "desktop_login",
	WORKSPACE: "workspace",
	DEPLOYMENT: "deployment",
	WORKFLOWS: "workflows",
	LOCAL_HANDOFF: "local_handoff",
	WORKFLOW_ID: "workflowId",
	PAYMENT_WORKSPACE: "payment_workspace"
};
// src/platform/navigation/preservedQueryManager.ts
var STORAGE_PREFIX = "Comfy.PreservedQuery.";
var preservedQueries = /* @__PURE__ */ new Map();
var readQueryParam = (value) => {
	if (typeof value === "string") return value;
	if (!Array.isArray(value)) return void 0;
	return value.find((entry) => typeof entry === "string" && entry !== "");
};
var getStorageKey = (namespace) => `${STORAGE_PREFIX}${namespace}`;
var isValidQueryRecord = (value) => {
	if (typeof value !== "object" || value === null || Array.isArray(value)) return false;
	return Object.values(value).every((v) => typeof v === "string");
};
var readFromStorage = (namespace) => {
	try {
		const raw = safeSessionStorage.getItem(getStorageKey(namespace));
		if (!raw) return null;
		const parsed = JSON.parse(raw);
		if (!isValidQueryRecord(parsed)) {
			console.warn("[preservedQuery] invalid storage format");
			safeSessionStorage.removeItem(getStorageKey(namespace));
			return null;
		}
		return parsed;
	} catch {
		console.warn("[preservedQuery] storage operation failed");
		removeFromStorage(namespace);
		return null;
	}
};
var removeFromStorage = (namespace) => {
	safeSessionStorage.removeItem(getStorageKey(namespace));
};
var writeToStorage = (namespace, payload) => {
	if (!payload || Object.keys(payload).length === 0) {
		safeSessionStorage.removeItem(getStorageKey(namespace));
		return;
	}
	const result = safeSessionStorage.setItem(getStorageKey(namespace), JSON.stringify(payload));
	if (result !== "ok") console.warn("[preservedQuery] failed to write storage", {
		namespace,
		result
	});
};
var hydratePreservedQuery = (namespace) => {
	if (preservedQueries.has(namespace)) return;
	const payload = readFromStorage(namespace);
	if (payload) preservedQueries.set(namespace, payload);
};
/**
* By default each capture replaces the namespace stash with the values present
* in the given query. With `merge`, values are merged into the existing stash
* and a key supplied with an empty value clears its stashed entry — for
* namespaces where the stash, not the URL, is the surviving carrier.
*/
var capturePreservedQuery = (namespace, query, keys, { merge = false } = {}) => {
	if (!merge) {
		const payload = {};
		keys.forEach((key) => {
			const value = readQueryParam(query[key]);
			if (value) payload[key] = value;
		});
		if (Object.keys(payload).length === 0) return;
		preservedQueries.set(namespace, payload);
		writeToStorage(namespace, payload);
		return;
	}
	hydratePreservedQuery(namespace);
	const payload = { ...preservedQueries.get(namespace) };
	const state = { changed: false };
	keys.forEach((key) => {
		if (!Object.hasOwn(query, key)) return;
		const value = readQueryParam(query[key]);
		if (value) {
			payload[key] = value;
			state.changed = true;
			return;
		}
		if (key in payload) {
			delete payload[key];
			state.changed = true;
		}
	});
	if (!state.changed) return;
	if (Object.keys(payload).length === 0) preservedQueries.delete(namespace);
	else preservedQueries.set(namespace, payload);
	writeToStorage(namespace, payload);
};
function getPreservedQueryParam(namespace, key) {
	hydratePreservedQuery(namespace);
	return preservedQueries.get(namespace)?.[key];
}
var mergePreservedQueryIntoQuery = (namespace, query) => {
	const payload = preservedQueries.get(namespace);
	if (!payload) return void 0;
	const nextQuery = { ...query };
	let changed = false;
	for (const [key, value] of Object.entries(payload)) {
		if (typeof nextQuery[key] === "string") continue;
		nextQuery[key] = value;
		changed = true;
	}
	return changed ? nextQuery : void 0;
};
var clearPreservedQuery = (namespace) => {
	if (!preservedQueries.has(namespace)) return;
	preservedQueries.delete(namespace);
	writeToStorage(namespace, null);
};
// src/platform/customNodes/safeExtensionBoot.ts
function isSafeExtensionBoot(search) {
	const value = new URLSearchParams(search).get("safe");
	return value === "" || value === "1" || value === "true";
}
var safeBootCaptured = false;
/** Takes `?safe` out of the URL before the router reads it, so it covers this load only. */
function captureSafeExtensionBoot() {
	const url = new URL(globalThis.location.href);
	safeBootCaptured = isSafeExtensionBoot(url.search);
	if (!safeBootCaptured) return;
	url.searchParams.delete("safe");
	globalThis.history.replaceState(globalThis.history.state, "", url);
}
/** Whether this load skips every custom extension. */
function isSafeExtensionBootActive() {
	return safeBootCaptured;
}
// src/stores/bootstrapStore.ts
/**
* Backends that vendor no custom-node locale files do not implement
* `/api/i18n`, so a 404 means "no custom-node translations", not a failure.
*/
async function fetchCustomNodesI18n() {
	try {
		return await api.getCustomNodesI18n();
	} catch (error) {
		if (axios.isAxiosError(error) && error.response?.status === 404) return;
		throw error;
	}
}
var useBootstrapStore = defineStore("bootstrap", () => {
	const settingStore = useSettingStore();
	const workflowStore = useWorkflowStore();
	const { isReady: isI18nReady, error: i18nError, execute: loadI18n } = useAsyncState(() => bootstrapTracer.settle("bootstrap/i18n", async () => {
		const { mergeCustomNodesI18n } = await __vitePreload(async () => {
			const { mergeCustomNodesI18n } = await import("./i18n-BUbBfaLH.js");
			return { mergeCustomNodesI18n };
		}, __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10]), import.meta.url);
		const i18nData = await fetchCustomNodesI18n();
		if (i18nData) mergeCustomNodesI18n(i18nData);
	}), void 0, { immediate: false });
	let storesLoaded = false;
	function loadAuthenticatedStores() {
		if (storesLoaded) return [];
		storesLoaded = true;
		return [bootstrapTracer.settle("bootstrap/settings", () => settingStore.load()), bootstrapTracer.settle("bootstrap/workflows", () => workflowStore.loadWorkflows())];
	}
	async function startStoreBootstrap() {
		loadI18n();
		const userStore = useUserStore();
		await bootstrapTracer.settle("auth-gate/user-store", () => userStore.initialize());
		const { needsLogin } = storeToRefs(userStore);
		await bootstrapTracer.settle("auth-gate/needs-login", () => until(needsLogin).toBe(false));
		api.prefetchNodeDefs();
		const storeLoads = loadAuthenticatedStores();
		Promise.allSettled(storeLoads).then(() => {
			bootstrapTracer.milestone("stores-ready");
		});
	}
	return {
		isI18nReady,
		i18nError,
		startStoreBootstrap
	};
});
// src/composables/useRunButtonTelemetry.ts
var useRunButtonTelemetry = (..._aRest) => ({ trackRunButton: (_a0, ..._aRest) => void 0 });
// src/scripts/ui/draggableList.ts
var draggableItemClass = "draggable-item drag-handle relative cursor-grab select-none will-change-transform [&.is-draggable]:z-10 [&.is-draggable]:cursor-grabbing [&.is-idle]:transition-transform [&.is-idle]:duration-250 [&.is-idle]:ease-[ease]";
var DraggableList = class extends EventTarget {
	listContainer;
	draggableItem = null;
	pointerStartX = 0;
	pointerStartY = 0;
	scrollYMax = 0;
	itemsGap = 0;
	items = [];
	itemSelector;
	handleClass = "drag-handle";
	off = [];
	offDrag = [];
	constructor(element, itemSelector) {
		super();
		this.listContainer = element;
		this.itemSelector = itemSelector;
		this.off.push(this.on(this.listContainer, "mousedown", this.dragStart));
		this.off.push(this.on(this.listContainer, "touchstart", this.dragStart));
		this.off.push(this.on(document, "mouseup", this.dragEnd));
		this.off.push(this.on(document, "touchend", this.dragEnd));
		this.off.push(this.on(document, "pointercancel", this.dragEnd));
	}
	getAllItems() {
		if (!this.items.length) {
			this.items = Array.from(this.listContainer.querySelectorAll(this.itemSelector));
			this.items.forEach((element) => {
				element.classList.add("is-idle");
			});
		}
		return this.items;
	}
	getIdleItems() {
		return this.getAllItems().filter((item) => item.classList.contains("is-idle"));
	}
	isItemAbove(item) {
		return item.hasAttribute("data-is-above");
	}
	isItemToggled(item) {
		return item.hasAttribute("data-is-toggled");
	}
	on(source, event, listener, options) {
		const boundListener = listener.bind(this);
		source.addEventListener(event, boundListener, options);
		return () => source.removeEventListener(event, boundListener);
	}
	dragStart(e) {
		if (e instanceof MouseEvent && e.button > 0) return;
		if (e.target instanceof Element && e.target.classList.contains(this.handleClass)) {
			const item = e.target.closest(this.itemSelector);
			this.draggableItem = item instanceof HTMLElement ? item : null;
		}
		if (!this.draggableItem) return;
		const pointer = this.getPointerPosition(e);
		if (!pointer) return;
		this.pointerStartX = pointer.x;
		this.pointerStartY = pointer.y;
		this.scrollYMax = this.listContainer.scrollHeight - this.listContainer.clientHeight;
		this.setItemsGap();
		this.initDraggableItem();
		this.initItemsState();
		this.offDrag.push(this.on(document, "mousemove", this.drag));
		this.offDrag.push(this.on(document, "touchmove", this.drag, { passive: false }));
		this.dispatchEvent(new CustomEvent("dragstart", { detail: {
			element: this.draggableItem,
			position: this.getAllItems().indexOf(this.draggableItem)
		} }));
	}
	setItemsGap() {
		if (this.getIdleItems().length <= 1) {
			this.itemsGap = 0;
			return;
		}
		const item1 = this.getIdleItems()[0];
		const item2 = this.getIdleItems()[1];
		const item1Rect = item1.getBoundingClientRect();
		const item2Rect = item2.getBoundingClientRect();
		this.itemsGap = Math.abs(item1Rect.bottom - item2Rect.top);
	}
	initItemsState() {
		const draggableItem = this.draggableItem;
		if (!draggableItem) return;
		this.getIdleItems().forEach((item, i) => {
			if (this.getAllItems().indexOf(draggableItem) > i) item.dataset.isAbove = "";
		});
	}
	initDraggableItem() {
		const draggableItem = this.draggableItem;
		if (!draggableItem) return;
		draggableItem.classList.remove("is-idle");
		draggableItem.classList.add("is-draggable");
	}
	drag(e) {
		if (!this.draggableItem) return;
		e.preventDefault();
		const pointer = this.getPointerPosition(e);
		if (!pointer) return;
		const clientX = pointer.x;
		const clientY = pointer.y;
		const listRect = this.listContainer.getBoundingClientRect();
		if (clientY > listRect.bottom) {
			if (this.listContainer.scrollTop < this.scrollYMax) {
				this.listContainer.scrollBy(0, 10);
				this.pointerStartY -= 10;
			}
		} else if (clientY < listRect.top && this.listContainer.scrollTop > 0) {
			this.pointerStartY += 10;
			this.listContainer.scrollBy(0, -10);
		}
		const pointerOffsetX = clientX - this.pointerStartX;
		const pointerOffsetY = clientY - this.pointerStartY;
		this.updateIdleItemsStateAndPosition();
		this.draggableItem.style.transform = `translate(${pointerOffsetX}px, ${pointerOffsetY}px)`;
	}
	updateIdleItemsStateAndPosition() {
		const draggableItem = this.draggableItem;
		if (!draggableItem) return;
		const draggableItemRect = draggableItem.getBoundingClientRect();
		const draggableItemY = draggableItemRect.top + draggableItemRect.height / 2;
		this.getIdleItems().forEach((item) => {
			const itemRect = item.getBoundingClientRect();
			const itemY = itemRect.top + itemRect.height / 2;
			if (this.isItemAbove(item)) {
				if (draggableItemY <= itemY) item.dataset.isToggled = "";
				else delete item.dataset.isToggled;
			} else if (draggableItemY >= itemY) item.dataset.isToggled = "";
			else delete item.dataset.isToggled;
		});
		this.getIdleItems().forEach((item) => {
			if (this.isItemToggled(item)) {
				const direction = this.isItemAbove(item) ? 1 : -1;
				item.style.transform = `translateY(${direction * (draggableItemRect.height + this.itemsGap)}px)`;
			} else item.style.transform = "";
		});
	}
	dragEnd() {
		if (!this.draggableItem) return;
		this.applyNewItemsOrder();
		this.cleanup();
	}
	getReorderedItems(draggableItem) {
		const allItems = this.getAllItems();
		const reorderedItems = [];
		let oldPosition = -1;
		allItems.forEach((item, index) => {
			if (item === draggableItem) {
				oldPosition = index;
				return;
			}
			if (!this.isItemToggled(item)) {
				reorderedItems[index] = item;
				return;
			}
			const newIndex = this.isItemAbove(item) ? index + 1 : index - 1;
			reorderedItems[newIndex] = item;
		});
		return {
			items: Array.from({ length: allItems.length }, (_, index) => reorderedItems[index] ?? draggableItem),
			oldPosition
		};
	}
	applyNewItemsOrder() {
		const draggableItem = this.draggableItem;
		if (!draggableItem) return;
		const { items, oldPosition } = this.getReorderedItems(draggableItem);
		items.forEach((item) => this.listContainer.appendChild(item));
		this.items = items;
		this.dispatchEvent(new CustomEvent("dragend", { detail: {
			element: draggableItem,
			oldPosition,
			newPosition: items.indexOf(draggableItem)
		} }));
	}
	cleanup() {
		this.itemsGap = 0;
		this.items = [];
		this.unsetDraggableItem();
		this.unsetItemState();
		this.offDrag.forEach((f) => f());
		this.offDrag = [];
	}
	unsetDraggableItem() {
		if (!this.draggableItem) return;
		this.draggableItem.removeAttribute("style");
		this.draggableItem.classList.remove("is-draggable");
		this.draggableItem = null;
	}
	unsetItemState() {
		this.getIdleItems().forEach((item) => {
			delete item.dataset.isAbove;
			delete item.dataset.isToggled;
			item.style.transform = "";
			item.classList.remove("is-idle");
			requestAnimationFrame(() => {
				item.classList.add("is-idle");
			});
		});
	}
	dispose() {
		this.off.forEach((f) => f());
	}
	getPointerPosition(event) {
		if (event instanceof MouseEvent) return {
			x: event.clientX,
			y: event.clientY
		};
		if (event instanceof TouchEvent) {
			const touch = event.touches[0];
			return {
				x: touch.clientX,
				y: touch.clientY
			};
		}
	}
};
window.comfyAPI = window.comfyAPI || {};
window.comfyAPI.draggableList = window.comfyAPI.draggableList || {};
window.comfyAPI.draggableList.draggableItemClass = draggableItemClass;
window.comfyAPI.draggableList.DraggableList = DraggableList;
// src/workbench/extensions/agent/composables/agent/useOpenAgentPanel.ts
var useOpenAgentPanel = (_a0, ..._aRest) => ({
	enabled: ref(false),
	isOpening: ref(false),
	open: async (_a0, _a1, ..._aRest) => false
});
// packages/design-system/src/components/dialog/DialogFooter.vue
var DialogFooter_default = /* @__PURE__ */ defineComponent({
	__name: "DialogFooter",
	props: { class: {
		type: [
			Boolean,
			null,
			String,
			Object,
			Array
		],
		default: ""
	} },
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass(unref(cn)("flex shrink-0 items-center justify-end gap-2 px-4 pt-2 pb-4", __props.class)) }, [renderSlot(_ctx.$slots, "default")], 2);
		};
	}
});
// packages/design-system/src/components/dialog/DialogHeader.vue
var DialogHeader_default = /* @__PURE__ */ defineComponent({
	__name: "DialogHeader",
	props: { class: {
		type: [
			Boolean,
			null,
			String,
			Object,
			Array
		],
		default: ""
	} },
	setup(__props) {
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("div", { class: normalizeClass(unref(cn)("flex shrink-0 items-center justify-between gap-2 px-4 pt-4 pb-2", __props.class)) }, [renderSlot(_ctx.$slots, "default")], 2);
		};
	}
});
// src/components/dialog/inputModality.ts
var lastInput = "pointer";
var isTracking = false;
/** Starts recording whether the user last pressed a key or a pointer, once per page. */
function trackInputModality() {
	if (isTracking) return;
	isTracking = true;
	window.addEventListener("keydown", (event) => {
		if (!event.repeat) lastInput = "keyboard";
	}, true);
	window.addEventListener("pointerdown", () => lastInput = "pointer", true);
}
/** Whether the user's last input was a key press. */
function lastInputWasKeyboard() {
	return lastInput === "keyboard";
}
// src/components/dialog/dialogDismissGuards.ts
var OWNED_LAYER_SELECTORS = `[data-dismissable-layer], [data-reka-popper-content-wrapper], [data-toast-kind], [data-toast-dock]`;
var IME_PROCESS_KEY_CODE = 229;
function isInsideOverlay(target) {
	return target instanceof Element && target.closest(OWNED_LAYER_SELECTORS) !== null;
}
function onRekaPointerDownOutside(options, event) {
	if (isInsideOverlay(event.detail.originalEvent.target)) {
		event.preventDefault();
		return;
	}
	if (options.dismissOnPointerDownOutside === false) event.preventDefault();
}
function returnFocusTarget(options) {
	try {
		return options.returnFocusTo?.() ?? null;
	} catch (error) {
		reportError(error, {
			surface: "platform",
			errorType: "dialog_return_focus_failed"
		});
		return null;
	}
}
function onRekaCloseAutoFocus(options, event) {
	if (!options.returnFocusTo || !lastInputWasKeyboard()) return;
	const closing = event.target instanceof Element ? event.target : void 0;
	if (isModalOpen(useDialogStore().dialogStack.length, closing)) return;
	const target = returnFocusTarget(options);
	if (!target?.isConnected) return;
	target.focus();
	if (document.activeElement === target) event.preventDefault();
}
function onRekaEscapeKeyDown(options, event) {
	const isImeKey = event.isComposing || event.keyCode === IME_PROCESS_KEY_CODE;
	if (options.closable === false || isImeKey) event.preventDefault();
}
// src/platform/workflowErrors/askAgentPort.ts
var AskAgentPortKey = Symbol("askAgentPort");
var useAskAgentPort = (..._aRest) => ({
	canAskAgent: ref(false),
	askAgentAboutIssues: async (_a0, _a1, ..._aRest) => void 0
});
// src/config.ts
var config_default = {
	app_title: "OpenNodes UI",
	app_version: "1.62.0"
};
// packages/design-system/src/components/tooltip/TooltipProvider.vue
var TooltipProvider_default = /* @__PURE__ */ defineComponent({
	__name: "TooltipProvider",
	props: {
		delayDuration: { default: () => appTooltipProviderDefaults.delayDuration },
		skipDelayDuration: { default: () => appTooltipProviderDefaults.skipDelayDuration },
		disableClosingTrigger: { type: Boolean },
		disabled: { type: Boolean },
		ignoreNonKeyboardFocus: {
			type: Boolean,
			default: () => appTooltipProviderDefaults.ignoreNonKeyboardFocus
		},
		content: {}
	},
	setup(__props) {
		const restProps = createPropsRestProxy(__props, [
			"delayDuration",
			"skipDelayDuration",
			"ignoreNonKeyboardFocus"
		]);
		const forwarded = useForwardProps(restProps);
		provide(tooltipSkipDelayKey, () => __props.skipDelayDuration);
		return (_ctx, _cache) => {
			return openBlock(), createBlock(unref(TooltipProvider_default$1), mergeProps(unref(forwarded), {
				"delay-duration": __props.delayDuration,
				"skip-delay-duration": __props.skipDelayDuration,
				"ignore-non-keyboard-focus": __props.ignoreNonKeyboardFocus,
				"disable-hoverable-content": unref(appTooltipProviderDefaults).disableHoverableContent
			}), {
				default: withCtx(() => [renderSlot(_ctx.$slots, "default")]),
				_: 3
			}, 16, [
				"delay-duration",
				"skip-delay-duration",
				"ignore-non-keyboard-focus",
				"disable-hoverable-content"
			]);
		};
	}
});
export { PRESERVED_QUERY_NAMESPACES as C, PRIMITIVE_NODE_TYPE as E, mergePreservedQueryIntoQuery as S, cloudSignIn as T, isSafeExtensionBootActive as _, onRekaCloseAutoFocus as a, getPreservedQueryParam as b, trackInputModality as c, useOpenAgentPanel as d, DraggableList as f, captureSafeExtensionBoot as g, useBootstrapStore as h, useAskAgentPort as i, DialogHeader_default as l, useRunButtonTelemetry as m, config_default as n, onRekaEscapeKeyDown as o, draggableItemClass as p, AskAgentPortKey as r, onRekaPointerDownOutside as s, TooltipProvider_default as t, DialogFooter_default as u, capturePreservedQuery as v, useAuthDialogs as w, hydratePreservedQuery as x, clearPreservedQuery as y };
