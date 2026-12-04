import "./rolldown-runtime-CaJFP20m.js";
import { nr as useMagicKeys } from "./vendor-reka-ui-Bc6pe1Ln.js";
import { It as toRaw, Mt as ref, j as computed, l as defineStore } from "./vendor-vue-core-BWdFOYbH.js";
import { i as reportError, t as useToast } from "./toastStore-DE_Q0bQx.js";
import { t as useSettingStore } from "./settingStore-BCIEGMT2.js";
import { x as useWorkflowStore } from "./litegraphUtil--WPSglqj.js";
import { t as fromZodError } from "./vendor-zod-DJznGzG2.js";
import { ar as BUILT_IN_THEME_PRESETS, cr as DEFAULT_THEME_PRESET, fr as themeSchema, ir as usesThemeAliases, lr as comfyBaseSchema, n as LGraphCanvas, nr as useThemeStore, rr as resolveTheme, t as LiteGraph, ur as themePresetSchema } from "./litegraph-BUU4Q8EM.js";
import { t as downloadBlob } from "./downloadUtil-DEK5sojP.js";
import { t as useErrorHandling } from "./useErrorHandling-y_tKuDop.js";
import { a as safeLocalStorage } from "./api-3l3dXxIm.js";
import { n as useApp } from "./appInstance-DSTXvDjX.js";
import { a as uploadFile } from "./utils-D94__-T5.js";
import { i as useNodeDefStore } from "./nodeDefStore-DAS6TJek.js";
import { r as useExtensionDialogService } from "./dialogService-BtzGoAlB.js";
import { t as renderMarkdownToHtml } from "./markdownRendererUtil-DlG-cgIG.js";
import { t as useCommandStore } from "./commandStore-B-_XgDIy.js";
import { t as useExecutionErrorStore } from "./executionErrorStore-BrjyKMFu.js";
import { t as useAuthStore } from "./authStore-CJy556IB.js";
import { t as useSidebarTabStore } from "./sidebarTabStore-0FeBubsr.js";
// src/stores/workspace/bottomPanelStore.ts
var useBottomPanelStore = defineStore("bottomPanel", () => {
	const panels = ref({
		terminal: {
			tabs: [],
			activeTabId: "",
			visible: false
		},
		shortcuts: {
			tabs: [],
			activeTabId: "",
			visible: false
		}
	});
	const activePanel = ref(null);
	const activePanelState = computed(() => activePanel.value ? panels.value[activePanel.value] : null);
	const activeBottomPanelTab = computed(() => {
		const state = activePanelState.value;
		if (!state) return null;
		return state.tabs.find((tab) => tab.id === state.activeTabId) ?? null;
	});
	const bottomPanelVisible = computed({
		get: () => !!activePanel.value,
		set: (visible) => {
			if (!visible) activePanel.value = null;
		}
	});
	const bottomPanelTabs = computed(() => activePanelState.value?.tabs ?? []);
	const activeBottomPanelTabId = computed({
		get: () => activePanelState.value?.activeTabId ?? "",
		set: (tabId) => {
			const state = activePanelState.value;
			if (state) state.activeTabId = tabId;
		}
	});
	const togglePanel = (panelType) => {
		const panel = panels.value[panelType];
		if (panel.tabs.length === 0) return;
		if (activePanel.value === panelType) activePanel.value = null;
		else {
			activePanel.value = panelType;
			if (!panel.activeTabId && panel.tabs.length > 0) panel.activeTabId = panel.tabs[0].id;
		}
	};
	const toggleBottomPanel = () => {
		if (panels.value.terminal.tabs.length > 0) togglePanel("terminal");
		else togglePanel("shortcuts");
	};
	const setActiveTab = (tabId) => {
		const state = activePanelState.value;
		if (state) state.activeTabId = tabId;
	};
	const toggleBottomPanelTab = (tabId) => {
		for (const [panelType, panel] of Object.entries(panels.value)) if (panel.tabs.find((t) => t.id === tabId)) {
			if (activePanel.value === panelType && panel.activeTabId === tabId) activePanel.value = null;
			else {
				activePanel.value = panelType;
				panel.activeTabId = tabId;
			}
			return;
		}
	};
	const registerBottomPanelTab = (tab) => {
		const targetPanel = tab.targetPanel ?? "terminal";
		const panel = panels.value[targetPanel];
		panel.tabs = [...panel.tabs, tab];
		if (panel.tabs.length === 1) panel.activeTabId = tab.id;
		const tabName = tab.title || tab.titleKey || tab.id;
		useCommandStore().registerCommand({
			id: `Workspace.ToggleBottomPanelTab.${tab.id}`,
			icon: "icon-[lucide--list]",
			label: `Toggle ${tabName} Bottom Panel`,
			category: "view-controls",
			function: () => toggleBottomPanelTab(tab.id),
			source: "System"
		});
	};
	const registerExtensionBottomPanelTabs = (extension) => {
		if (extension.bottomPanelTabs) extension.bottomPanelTabs.forEach(registerBottomPanelTab);
	};
	return {
		panels,
		activePanel,
		togglePanel,
		bottomPanelVisible,
		toggleBottomPanel,
		bottomPanelTabs,
		activeBottomPanelTab,
		activeBottomPanelTabId,
		setActiveTab,
		toggleBottomPanelTab,
		registerBottomPanelTab,
		registerExtensionBottomPanelTabs
	};
});
// src/stores/apiKeyAuthStore.ts
var useApiKeyAuthStore = defineStore("apiKeyAuth", () => ({
	currentUser: ref(null),
	isAuthenticated: ref(false),
	getAuthHeader: (..._aRest) => null,
	storeApiKey: async (..._aRest) => void 0,
	clearStoredApiKey: async (..._aRest) => void 0,
	getApiKey: (..._aRest) => null
}));
// src/platform/theme/applyTheme.ts
var THEME_ALIASED_LEGACY_KEYS = /* @__PURE__ */ new Set([
	"fg-color",
	"bg-color",
	"comfy-menu-bg",
	"comfy-menu-secondary-bg",
	"descrip-text",
	"drag-text",
	"error-text",
	"tr-even-bg-color",
	"tr-odd-bg-color",
	"content-bg",
	"content-fg",
	"content-hover-bg",
	"content-hover-fg"
]);
function applyCssTokens(theme, style) {
	for (const key of themeSchema.keyof().options) {
		const value = theme.cssTokens[key];
		if (value) style.setProperty(`--${key}`, value);
		else style.removeProperty(`--${key}`);
	}
	style.setProperty("--node-widget-gap", `${theme.preset.colors.litegraph_base.NODE_WIDGET_GAP}px`);
	style.colorScheme = theme.colorScheme;
}
function applyLegacyCssVars(theme, target) {
	for (const key of comfyBaseSchema.keyof().options) {
		if (key === "bg-img") continue;
		const value = theme.legacyCss[key];
		if (value === void 0 || usesThemeAliases(theme.id) && THEME_ALIASED_LEGACY_KEYS.has(key)) target.style.removeProperty(`--${key}`);
		else target.style.setProperty(`--${key}`, value);
	}
}
function applyLiteGraphGlobals(theme) {
	const { NODE_LIGHTNESS, LINK_STYLE, ...values } = theme.preset.colors.litegraph_base;
	if (typeof values.NODE_DEFAULT_SHAPE === "string") console.warn(`litegraph_base.NODE_DEFAULT_SHAPE only accepts [${[
		LiteGraph.BOX_SHAPE,
		LiteGraph.ROUND_SHAPE,
		LiteGraph.CARD_SHAPE
	].join(", ")}] but got ${values.NODE_DEFAULT_SHAPE}`);
	Object.assign(LiteGraph, {
		...values,
		nodeLightness: NODE_LIGHTNESS,
		linkStyle: LINK_STYLE,
		NODE_DEFAULT_SHAPE: typeof values.NODE_DEFAULT_SHAPE === "string" ? LiteGraph.ROUND_SHAPE : values.NODE_DEFAULT_SHAPE
	});
}
function applyCanvasColors(theme, canvas, wallpaper) {
	canvas.node_title_color = theme.canvas.nodeTitleColor;
	canvas.default_link_color = theme.canvas.linkColor;
	canvas.background_image = wallpaper ? "" : theme.canvas.backgroundImage;
	canvas.clear_background_color = wallpaper ? "transparent" : theme.canvas.clearBackgroundColor;
	canvas._pattern = void 0;
}
function applyDataTypeColors(theme, target) {
	const colors = theme.dataTypeColors;
	const types = Array.from(target.dataTypes ?? Object.keys(colors));
	for (const type of types) {
		const value = colors[type];
		if (value) target.style.setProperty(`--color-datatype-${type}`, value);
		else target.style.removeProperty(`--color-datatype-${type}`);
	}
	if (target.canvas) {
		const reset = Object.fromEntries(types.map((type) => [type, ""]));
		Object.assign(target.canvas.default_connection_color_byType, reset, colors);
		Object.assign(LGraphCanvas.link_type_colors, reset, colors);
	}
}
function applyTheme(theme, target) {
	const wallpaper = target.backgroundImage || (theme.canvas.backgroundMode === "cover" ? theme.canvas.backgroundImage : "");
	if (wallpaper) target.style.setProperty("--bg-img", `url('${wallpaper}')`);
	else target.style.removeProperty("--bg-img");
	if (target.canvas) {
		applyLiteGraphGlobals(theme);
		applyCanvasColors(theme, target.canvas, wallpaper);
	}
	applyCssTokens(theme, target.style);
	applyDataTypeColors(theme, target);
	applyLegacyCssVars(theme, target);
	target.canvas?.setDirty(true, true);
}
// src/platform/theme/themeService.ts
var latestThemeSwitch = 0;
function availableCustomPresetId(id, presets) {
	let candidate = `${id}-custom`;
	let suffix = 2;
	while (Object.hasOwn(presets, candidate) || Object.hasOwn(BUILT_IN_THEME_PRESETS, candidate)) candidate = `${id}-custom-${suffix++}`;
	return candidate;
}
function persistSplashColors() {
	try {
		const body = getComputedStyle(document.body);
		if (safeLocalStorage.setItem("comfy-splash-bg", body.backgroundColor) !== "ok") return;
		safeLocalStorage.setItem("comfy-splash-fg", body.color);
	} catch {
		return;
	}
}
var useThemeService = () => {
	const themeStore = useThemeStore();
	const settingStore = useSettingStore();
	const nodeDefStore = useNodeDefStore();
	const { toastErrorHandler, wrapWithErrorHandling, wrapWithErrorHandlingAsync } = useErrorHandling();
	async function persistCustomThemePresets() {
		await settingStore.set("Comfy.CustomColorPalettes", themeStore.customPresets);
	}
	async function loadCustomThemePresets() {
		const presets = settingStore.exists("Comfy.CustomColorPalettes") ? settingStore.get("Comfy.CustomColorPalettes") : {};
		const conflicts = Object.keys(presets).filter((id) => Object.hasOwn(BUILT_IN_THEME_PRESETS, id));
		const migrated = { ...presets };
		const previousId = settingStore.exists("Comfy.ColorPalette") ? settingStore.get("Comfy.ColorPalette") : DEFAULT_THEME_PRESET.id;
		let activeId = previousId;
		for (const id of conflicts) {
			const newId = availableCustomPresetId(id, migrated);
			migrated[newId] = {
				...migrated[id],
				id: newId
			};
			delete migrated[id];
			if (activeId === id) activeId = newId;
		}
		themeStore.customPresets = migrated;
		if (!Object.hasOwn(themeStore.presetsLookup, activeId)) activeId = DEFAULT_THEME_PRESET.id;
		if (!conflicts.length && activeId === previousId) return;
		await settingStore.setMany({
			"Comfy.CustomColorPalettes": migrated,
			...activeId !== previousId ? { "Comfy.ColorPalette": activeId } : {}
		});
	}
	async function deleteCustomThemePreset(id) {
		if (!themeStore.deleteCustomPreset(id)) {
			toastErrorHandler(/* @__PURE__ */ new Error(`Palette with id ${id} does not exist`));
			return;
		}
		await persistCustomThemePresets();
	}
	function validateThemePreset(data) {
		const result = themePresetSchema.safeParse(data);
		if (!result.success) {
			toastErrorHandler(fromZodError(result.error));
			return false;
		}
		return true;
	}
	async function addCustomThemePreset(data) {
		if (!validateThemePreset(data)) return;
		if (!themeStore.addCustomPreset(data)) {
			toastErrorHandler(/* @__PURE__ */ new Error(`Palette with id ${data.id} already exists`));
			return;
		}
		await persistCustomThemePresets();
		return data;
	}
	async function setActiveTheme(id) {
		const preset = themeStore.presetsLookup[id];
		if (!preset) {
			toastErrorHandler(/* @__PURE__ */ new Error(`Color palette ${id} not found`));
			return;
		}
		const theme = resolveTheme(preset);
		const root = document.documentElement;
		const themeSwitch = ++latestThemeSwitch;
		root.dataset.paletteSwitching = "";
		try {
			applyTheme(theme, {
				style: root.style,
				canvas: useApp().canvas,
				dataTypes: nodeDefStore.nodeDataTypes,
				backgroundImage: settingStore.get("Comfy.Canvas.BackgroundImage")
			});
			if (theme.stylesheet) root.dataset.theme = theme.stylesheet;
			else delete root.dataset.theme;
			themeStore.activePresetId = id;
		} finally {
			requestAnimationFrame(() => requestAnimationFrame(() => {
				if (themeSwitch !== latestThemeSwitch) return;
				delete root.dataset.paletteSwitching;
				persistSplashColors();
			}));
		}
	}
	function exportThemePreset(id) {
		const preset = themeStore.presetsLookup[id];
		if (!preset) {
			toastErrorHandler(/* @__PURE__ */ new Error(`Color palette ${id} not found`));
			return;
		}
		downloadBlob(preset.id + ".json", new Blob([JSON.stringify(toRaw(preset), null, 2)], { type: "application/json" }));
	}
	async function importThemePreset() {
		const text = await (await uploadFile("application/json")).text();
		return addCustomThemePreset(JSON.parse(text));
	}
	return {
		getActiveTheme: () => themeStore.activeTheme,
		loadCustomThemePresets: wrapWithErrorHandlingAsync(loadCustomThemePresets),
		addCustomThemePreset: wrapWithErrorHandlingAsync(addCustomThemePreset),
		deleteCustomThemePreset: wrapWithErrorHandlingAsync(deleteCustomThemePreset),
		setActiveTheme: wrapWithErrorHandlingAsync(setActiveTheme),
		exportThemePreset: wrapWithErrorHandling(exportThemePreset),
		importThemePreset: wrapWithErrorHandlingAsync(importThemePreset)
	};
};
function useLegacyColorPaletteService() {
	const service = useThemeService();
	return {
		getActiveColorPalette: () => service.getActiveTheme().preset,
		addCustomColorPalette: service.addCustomThemePreset,
		deleteCustomColorPalette: service.deleteCustomThemePreset,
		loadColorPalette: service.setActiveTheme,
		exportColorPalette: service.exportThemePreset,
		importColorPalette: service.importThemePreset
	};
}
// src/platform/queue/stores/queueSettingsStore.ts
function isInstantMode(mode) {
	return mode === "instant-idle" || mode === "instant-running";
}
function isInstantRunningMode(mode) {
	return mode === "instant-running";
}
var useQueueSettingsStore = defineStore("queueSettingsStore", { state: () => ({
	mode: "disabled",
	batchCount: 1
}) });
// src/stores/workspaceStore.ts
var legacySeverityKinds = /* @__PURE__ */ new Map([
	["contrast", "info"],
	["error", "error"],
	["info", "info"],
	["secondary", "info"],
	["success", "success"],
	["warn", "warning"],
	["warning", "warning"]
]);
function workspaceStoreSetup() {
	const spinner = ref(false);
	const { shift: shiftDown } = useMagicKeys();
	/**
	* Whether the workspace is in focus mode.
	* When in focus mode, only the graph editor is visible.
	*/
	const focusMode = ref(false);
	const toastStore = useToast();
	let reportedWarningSeverity = false;
	function reportWarningSeverity() {
		if (reportedWarningSeverity) return;
		reportedWarningSeverity = true;
		reportError(/* @__PURE__ */ new Error("toast.add received severity \"warning\""), {
			surface: "platform",
			errorType: "deprecated_toast_warning_severity",
			level: "warning"
		});
	}
	const toast = {
		add: (message) => {
			const severity = message.severity ?? "info";
			if (severity === "warning") reportWarningSeverity();
			const kind = legacySeverityKinds.get(severity);
			if (!kind) {
				console.error(`toast.add: unsupported severity "${severity}"`);
				return;
			}
			toastStore[kind](message.summary ?? message.detail ?? "", {
				closable: message.closable,
				description: message.summary === void 0 ? void 0 : message.detail,
				duration: message.life || void 0
			});
		},
		addAlert: (message) => toastStore.warning(message),
		dismiss: toastStore.dismiss,
		dismissAll: toastStore.dismissAll,
		error: toastStore.error,
		info: toastStore.info,
		loading: toastStore.loading,
		success: toastStore.success,
		warning: toastStore.warning
	};
	const queueSettings = computed(() => useQueueSettingsStore());
	const command = computed(() => ({
		commands: useCommandStore().commands,
		execute: useCommandStore().execute
	}));
	const sidebarTab = computed(() => useSidebarTabStore());
	const setting = computed(() => ({
		settings: useSettingStore().settingsById,
		get: (key) => useSettingStore().get(key),
		set: (key, value) => useSettingStore().set(key, value)
	}));
	const workflow = computed(() => useWorkflowStore());
	const colorPalette = useLegacyColorPaletteService();
	const dialog = computed(() => useExtensionDialogService());
	const bottomPanel = useBottomPanelStore();
	const authStore = useAuthStore();
	const apiKeyStore = useApiKeyAuthStore();
	const isApiKeyLogin = computed(() => apiKeyStore.isAuthenticated);
	const partialUserStore = { isLoggedIn: computed(() => isApiKeyLogin.value || authStore.isAuthenticated) };
	/**
	* Registers a sidebar tab.
	* @param tab The sidebar tab to register.
	* @deprecated Use `sidebarTab.registerSidebarTab` instead.
	*/
	function registerSidebarTab(tab) {
		sidebarTab.value.registerSidebarTab(tab);
	}
	function registerSidebarTabForExtension(tab, extensionName) {
		sidebarTab.value.registerSidebarTab(tab, void 0, extensionName);
	}
	/**
	* Unregisters a sidebar tab.
	* @param id The id of the sidebar tab to unregister.
	* @deprecated Use `sidebarTab.unregisterSidebarTab` instead.
	*/
	function unregisterSidebarTab(id) {
		sidebarTab.value.unregisterSidebarTab(id);
	}
	/**
	* Gets all registered sidebar tabs.
	* @returns All registered sidebar tabs.
	* @deprecated Use `sidebarTab.sidebarTabs` instead.
	*/
	function getSidebarTabs() {
		return sidebarTab.value.sidebarTabs;
	}
	const executionErrorStore = useExecutionErrorStore();
	return {
		spinner,
		shiftDown,
		focusMode,
		toggleFocusMode: () => {
			focusMode.value = !focusMode.value;
		},
		toast,
		queueSettings,
		command,
		sidebarTab,
		setting,
		workflow,
		colorPalette,
		dialog,
		bottomPanel,
		user: partialUserStore,
		lastNodeErrors: computed(() => executionErrorStore.lastNodeErrors),
		lastExecutionError: computed(() => executionErrorStore.lastExecutionError),
		registerSidebarTab,
		registerSidebarTabForExtension,
		unregisterSidebarTab,
		getSidebarTabs,
		renderMarkdownToHtml
	};
}
var useWorkspaceStore = defineStore("workspace", workspaceStoreSetup);
export { useThemeService as a, useQueueSettingsStore as i, isInstantMode as n, useApiKeyAuthStore as o, isInstantRunningMode as r, useBottomPanelStore as s, useWorkspaceStore as t };
