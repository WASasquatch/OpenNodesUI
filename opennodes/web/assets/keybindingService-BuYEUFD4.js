import "./rolldown-runtime-CaJFP20m.js";
import { t as useSettingStore } from "./settingStore-BCIEGMT2.js";
import { i as KeyComboImpl, n as useKeybindingStore, r as KeybindingImpl, t as useCommandStore } from "./commandStore-B-_XgDIy.js";
import { t as useDialogStore } from "./dialogStore-Crqspivj.js";
import { t as isModalOpen } from "./modalUtil-BAgnOuiJ.js";
// src/platform/keybindings/defaults.ts
var CORE_KEYBINDINGS = [
	{
		combo: {
			ctrl: true,
			key: "Enter"
		},
		commandId: "Comfy.QueuePrompt"
	},
	{
		combo: {
			ctrl: true,
			shift: true,
			key: "Enter"
		},
		commandId: "Comfy.QueuePromptFront"
	},
	{
		combo: {
			ctrl: true,
			alt: true,
			key: "Enter"
		},
		commandId: "Comfy.Interrupt"
	},
	{
		combo: { key: "r" },
		commandId: "Comfy.RefreshNodeDefinitions"
	},
	{
		combo: { key: "w" },
		commandId: "Workspace.ToggleSidebarTab.workflows"
	},
	{
		combo: { key: "n" },
		commandId: "Workspace.ToggleSidebarTab.node-library"
	},
	{
		combo: { key: "m" },
		commandId: "Workspace.ToggleSidebarTab.model-library"
	},
	{
		combo: { key: "a" },
		commandId: "Workspace.ToggleSidebarTab.assets"
	},
	{
		combo: {
			alt: true,
			key: "m"
		},
		commandId: "Comfy.ToggleLinear"
	},
	{
		combo: {
			alt: true,
			key: "µ"
		},
		commandId: "Comfy.ToggleLinear"
	},
	{
		combo: {
			key: "s",
			ctrl: true
		},
		commandId: "Comfy.SaveWorkflow"
	},
	{
		combo: {
			key: "o",
			ctrl: true
		},
		commandId: "Comfy.OpenWorkflow"
	},
	{
		combo: {
			key: "g",
			ctrl: true
		},
		commandId: "Comfy.Graph.GroupSelectedNodes"
	},
	{
		combo: {
			key: ",",
			ctrl: true
		},
		commandId: "Comfy.ShowSettingsDialog"
	},
	{
		combo: {
			key: "=",
			alt: true
		},
		commandId: "Comfy.Canvas.ZoomIn",
		targetElementId: "graph-canvas"
	},
	{
		combo: {
			key: "+",
			alt: true,
			shift: true
		},
		commandId: "Comfy.Canvas.ZoomIn",
		targetElementId: "graph-canvas"
	},
	{
		combo: {
			key: "+",
			alt: true
		},
		commandId: "Comfy.Canvas.ZoomIn",
		targetElementId: "graph-canvas"
	},
	{
		combo: {
			key: "-",
			alt: true
		},
		commandId: "Comfy.Canvas.ZoomOut",
		targetElementId: "graph-canvas"
	},
	{
		combo: { key: "." },
		commandId: "Comfy.Canvas.FitView",
		targetElementId: "graph-canvas-container"
	},
	{
		combo: { key: "p" },
		commandId: "Comfy.Canvas.ToggleSelected.Pin",
		targetElementId: "graph-canvas-container"
	},
	{
		combo: {
			key: "c",
			alt: true
		},
		commandId: "Comfy.Canvas.ToggleSelectedNodes.Collapse",
		targetElementId: "graph-canvas-container"
	},
	{
		combo: {
			key: "b",
			ctrl: true
		},
		commandId: "Comfy.Canvas.ToggleSelectedNodes.Bypass",
		targetElementId: "graph-canvas-container"
	},
	{
		combo: {
			key: "m",
			ctrl: true
		},
		commandId: "Comfy.Canvas.ToggleSelectedNodes.Mute",
		targetElementId: "graph-canvas-container"
	},
	{
		combo: { key: "l" },
		commandId: "Comfy.Canvas.ToggleSelectedNodes.Links",
		targetElementId: "graph-canvas-container"
	},
	{
		combo: {
			key: "`",
			ctrl: true
		},
		commandId: "Workspace.ToggleBottomPanelTab.logs-terminal"
	},
	{
		combo: {
			key: "e",
			ctrl: true,
			shift: true
		},
		commandId: "Comfy.Graph.ConvertToSubgraph"
	},
	{
		combo: {
			key: "m",
			alt: true,
			shift: true
		},
		commandId: "Comfy.Canvas.ToggleMinimap"
	},
	{
		combo: {
			ctrl: true,
			shift: true,
			key: "k"
		},
		commandId: "Workspace.ToggleBottomPanel.Shortcuts"
	},
	{
		combo: { key: "v" },
		commandId: "Comfy.Canvas.Unlock"
	},
	{
		combo: { key: "h" },
		commandId: "Comfy.Canvas.Lock"
	},
	{
		combo: { key: "Escape" },
		commandId: "Comfy.Graph.ExitSubgraph"
	},
	{
		combo: {
			ctrl: true,
			key: "a"
		},
		commandId: "Comfy.Canvas.SelectAll",
		targetElementId: "graph-canvas-container"
	},
	{
		combo: {
			ctrl: true,
			shift: true,
			key: "v"
		},
		commandId: "Comfy.Canvas.PasteFromClipboardWithConnect",
		targetElementId: "graph-canvas-container"
	},
	{
		combo: { key: "Delete" },
		commandId: "Comfy.Canvas.DeleteSelectedItems",
		targetElementId: "graph-canvas-container"
	},
	{
		combo: { key: "Backspace" },
		commandId: "Comfy.Canvas.DeleteSelectedItems",
		targetElementId: "graph-canvas-container"
	}
];
// src/platform/keybindings/escapeOverride.ts
var overrides = [];
/**
* Registers a handler consulted on every bare Escape keydown that would
* otherwise dispatch the default keybinding. Returns an unregister function.
*
* Handlers are consulted most-recently-registered first, and the first one
* to return true wins. In practice there is at most one registrant at a
* time, so this ordering rarely matters.
*/
function registerEscapeOverride(handler) {
	overrides.push(handler);
	return () => {
		const index = overrides.indexOf(handler);
		if (index !== -1) overrides.splice(index, 1);
	};
}
/** True if a registered handler claimed the event. */
function consultEscapeOverride(event) {
	for (let i = overrides.length - 1; i >= 0; i--) if (overrides[i](event)) return true;
	return false;
}
// src/platform/keybindings/keybindingService.ts
function isExcludedFromDistribution(keybinding) {
	return false;
}
function useKeybindingService() {
	const keybindingStore = useKeybindingStore();
	const commandStore = useCommandStore();
	const settingStore = useSettingStore();
	const dialogStore = useDialogStore();
	function getExecutableKeybinding(keyCombo) {
		const keybinding = keybindingStore.getKeybinding(keyCombo);
		return keybinding && commandStore.isRegistered(keybinding.commandId) ? keybinding : void 0;
	}
	function executeCanvasKeybinding(event) {
		if (event.type !== "keydown" || event.repeat) return false;
		if (isModalOpen(dialogStore.dialogStack.length)) return false;
		const keybinding = getExecutableKeybinding(KeyComboImpl.fromEvent(event));
		if (keybinding?.targetElementId !== "graph-canvas-container") return false;
		commandStore.execute(keybinding.commandId);
		event.preventDefault();
		event.stopImmediatePropagation();
		return true;
	}
	async function keybindHandler(event) {
		const keyCombo = KeyComboImpl.fromEvent(event);
		if (keyCombo.isModifier) return;
		const target = event.composedPath()[0];
		if (event.key === "Escape" && target instanceof Element && target.closest("[role=\"menu\"], [role=\"menubar\"], [role=\"dialog\"]")) return;
		if (keyCombo.isReservedByTextInput && (target.tagName === "TEXTAREA" || target.tagName === "INPUT" || target.contentEditable === "true" || target.tagName === "SPAN" && target.classList.contains("property_value"))) return;
		const keybinding = getExecutableKeybinding(keyCombo);
		if (keybinding) {
			const targetElementId = keybinding.targetElementId === "graph-canvas" ? "graph-canvas-container" : keybinding.targetElementId;
			if (targetElementId) {
				if (!document.getElementById(targetElementId)?.contains(target)) return;
			}
			if (isModalOpen(dialogStore.dialogStack.length)) {
				if (keyCombo.ctrl) event.preventDefault();
				return;
			}
			if (event.key === "Escape" && consultEscapeOverride(event)) {
				if (!event.defaultPrevented) event.preventDefault();
				return;
			}
			event.preventDefault();
			if (event.repeat && keybinding.targetElementId === "graph-canvas-container") return;
			if ((/* @__PURE__ */ new Set([
				"Comfy.QueuePrompt",
				"Comfy.QueuePromptFront",
				"Comfy.QueueSelectedOutputNodes"
			])).has(keybinding.commandId)) await commandStore.execute(keybinding.commandId, { metadata: { trigger_source: "keybinding" } });
			else await commandStore.execute(keybinding.commandId);
			return;
		}
		if (event.ctrlKey || event.altKey || event.metaKey) return;
		if (event.key === "Escape") {
			const modals = document.querySelectorAll(".comfy-modal");
			for (const modal of modals) if (window.getComputedStyle(modal).getPropertyValue("display") !== "none") {
				modal.style.display = "none";
				break;
			}
			for (const d of document.querySelectorAll("dialog")) d.close();
		}
	}
	function registerCoreKeybindings() {
		for (const keybinding of CORE_KEYBINDINGS) {
			if (isExcludedFromDistribution(keybinding)) continue;
			keybindingStore.addDefaultKeybinding(new KeybindingImpl(keybinding));
		}
	}
	function registerUserKeybindings() {
		const unsetBindings = settingStore.get("Comfy.Keybinding.UnsetBindings");
		for (const keybinding of unsetBindings) {
			if (isExcludedFromDistribution(keybinding)) continue;
			keybindingStore.addUserUnsetKeybinding(new KeybindingImpl(keybinding));
		}
		const newBindings = settingStore.get("Comfy.Keybinding.NewBindings");
		for (const keybinding of newBindings) {
			if (isExcludedFromDistribution(keybinding)) continue;
			keybindingStore.addUserKeybinding(new KeybindingImpl(keybinding));
		}
	}
	async function persistUserKeybindings() {
		await settingStore.setMany({
			"Comfy.Keybinding.NewBindings": keybindingStore.getUserKeybindingValues(),
			"Comfy.Keybinding.UnsetBindings": keybindingStore.getUserUnsetKeybindingValues()
		});
	}
	return {
		executeCanvasKeybinding,
		keybindHandler,
		registerCoreKeybindings,
		registerUserKeybindings,
		persistUserKeybindings
	};
}
export { registerEscapeOverride as n, useKeybindingService as t };
