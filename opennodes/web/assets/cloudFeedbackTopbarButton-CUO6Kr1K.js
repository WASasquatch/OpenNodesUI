// src/extensions/core/cloudFeedbackTopbarButton.ts
var feedbackButtonExtension = {
	name: "",
	provenance: void 0,
	commands: void 0,
	keybindings: void 0,
	menuCommands: void 0,
	settings: void 0,
	bottomPanelTabs: void 0,
	aboutPageBadges: void 0,
	topbarBadges: void 0,
	actionBarButtons: void 0,
	init: void 0,
	setup: void 0,
	addCustomNodeDefs: void 0,
	getCustomWidgets: void 0,
	getSelectionToolboxCommands: void 0,
	getCanvasMenuItems: void 0,
	getNodeMenuItems: void 0,
	beforeRegisterNodeDef: void 0,
	beforeRegisterVueAppNodeDefs: void 0,
	registerCustomNodes: void 0,
	loadedGraphNode: void 0,
	nodeCreated: void 0,
	beforeLoadGraph: void 0,
	afterLoadGraph: void 0,
	onGraphLoadError: void 0,
	beforeConfigureGraph: void 0,
	afterConfigureGraph: void 0,
	onAuthUserResolved: void 0,
	onAuthTokenRefreshed: void 0,
	onAuthUserLogout: void 0,
	onNodeOutputsUpdated: void 0
};
window.comfyAPI = window.comfyAPI || {};
window.comfyAPI.cloudFeedbackTopbarButton = window.comfyAPI.cloudFeedbackTopbarButton || {};
window.comfyAPI.cloudFeedbackTopbarButton.feedbackButtonExtension = feedbackButtonExtension;
export { feedbackButtonExtension };
