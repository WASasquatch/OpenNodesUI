const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./missingModelMetadata-c8F_sdD2.js","./missingModelMetadata-jahtYW75.js","./rolldown-runtime-CaJFP20m.js","./formatUtil-BqHWqhxb.js","./reportError-CbbPP0ts.js","./vendor-vue-core-BWdFOYbH.js","./envUtil-CrsvLcD0.js","./sidebarTabStore-CYnSeFuw.js","./i18n-B_N7DcLr.js","./vendor-i18n-Ax9tlxLp.js","./preload-helper-FdQ7vPQY.js","./commands-BV55imw-.js","./main-jHXdyfp3.js","./nodeDefs-jZlleJZ3.js","./settings-CnUHHQuw.js","./commandStore-DJQxPgbj.js","./groupBy-mKR0PMuP.js","./iteratee-JBYlw8-0.js","./get-BYJThYXN.js","./cloneDeep-DbsT4fSS.js","./isEqualsSameValueZero-1q7vZmgH.js","./isObject-DGJ6d2Px.js","./useErrorHandling-BdwhXCcp.js","./toastStore-PdiVr2WE.js"])))=>i.map(i=>d[i]);
import { r as __name } from "./rolldown-runtime-CaJFP20m.js";
import { Ar as createBounds, Bn as withGraphIntentSource, Br as resolveConcretePromotedWidget, Dt as selectedCanvasNodes, Er as DEFAULT_MIN_SCALE, Jt as captureWidgetRestorationSlots, Lr as buildPromotedWidgetExecutionSources, Mr as snapPoint, On as NodeOutputSlot, Rr as hasActivePromotedWidgetConsumer, Rt as ensureNonZeroUuid, Sr as createMutationView, Ut as LGraphNode, an as promotedInputSource, ct as insertItems, dt as LGraph, f as anyItemOverlapsRect, gn as NodeInputSlot, gr as inputAsSerialisable, ht as ExecutableNodeDTO, in as inputForWidget, n as LGraphCanvas, pt as normalizeSubgraphDefinitionIds, rn as resolvePromotedWidgetSource, sn as promotedInputWidgets, t as LiteGraph, zr as resolveActivePromotedWidgetConsumers } from "./litegraph-DbfMF26N.js";
import { Jn as useEventListener, Wn as useElementBounding, fr as useResizeObserver } from "./vendor-reka-ui-Bc6pe1Ln.js";
import { $ as pasteFromClipspace, Bt as nextValueForLinkedTarget, F as useWorkflowService, Gt as toolkit, L as useDeprecatedNodesStore, Nt as syncPromotedComboHostOptions, Pt as getComboWidgetInventory, Q as copyToClipspace, R as presentRootGraph, X as markOpenGraphsAwaitingNodeTypes, Y as graphsAwaitingNodeTypes, Yt as omit, Z as clipspace, _t as extractFilesFromDragEvent, a as pasteAudioNodes, at as isGraphLoadHookOrigin, bt as hasVideoType, c as pasteVideoNode, ct as useWidgetStore, et as buildSubgraphExecutionPaths, i as pasteAudioNode, it as useNodeReplacementStore, l as pasteVideoNodes, n as useLitegraphService, nt as flattenWorkflowNodes, o as pasteImageNode, on as keyBy, ot as useExtensionService, q as beginChangeCaptureSuppression, rt as parseFlattenableSubgraphDefinitions, s as pasteImageNodes, st as applyLegacyGraphPatches, tt as collectSubgraphDefinitions, u as createNode, vt as hasAudioType, xt as isMediaFile, yt as hasImageType, zt as isValueControlWidget } from "./litegraphService-BivGvRhg.js";
import { At as reactive, Ft as shallowRef, Mt as ref, Vt as unref, j as computed, l as defineStore } from "./vendor-vue-core-BWdFOYbH.js";
import { n as createToastId, t as useToast } from "./toastStore-PdiVr2WE.js";
import { D as zClipboardItems, E as validateComfyWorkflow, F as toLinkId, M as zNodePackMetadata, a as safeLocalStorage, k as zDeclaredModelFile, q as zModelDownloadData, s as PromptExecutionError, t as api } from "./api-DE-C0836.js";
import { a as visibleCanvasViewport, n as useCanvasStore, s as getWorkflowMode } from "./canvasStore-Dag2M2fh.js";
import { t as useTelemetry } from "./src-BHI45iAP.js";
import { n as reportError } from "./reportError-CbbPP0ts.js";
import "./useErrorHandling-BdwhXCcp.js";
import { $t as parseNodeId, Bt as tryNormalizeNodeExecutionId, C as isCandidateScopeActive, Ft as getAncestorExecutionIds, G as outputLinkIds, It as getParentExecutionIds, S as isAncestorPathActive, T as isMissingCandidateActive, Ut as LGraphEventMode, d as forEachNode, gt as applyViewport, h as getExecutionIdByNode, j as triggerCallbackOnAllNodes, o as collectAllNodes, t as useFeatureFlags, tn as toNodeId, v as getNodeByExecutionId, vt as measureViewportFromElement, w as isExecutionPathActive } from "./useFeatureFlags-Qb6h3p9D.js";
import { i as isGraphLoading, n as endGraphLoad, r as getGraphLoadGeneration, t as beginGraphLoad } from "./graphLoadState-Cl0o-nKj.js";
import { t as useSettingStore } from "./settingStore-BUHfAh2R.js";
import { M as zDynamicGroupInputSpec, S as isComboInputSpecV2, j as zDynamicComboInputSpec, x as isComboInputSpecV1 } from "./inputSpecInterpreter-EPIf0qmS.js";
import { c as st, d as t, s as setBackendNodeText } from "./i18n-B_N7DcLr.js";
import { t as isDesktopHostSignedIn } from "./desktopHostSession-BmsAkAmv.js";
import { t as isEmbeddedChatNode } from "./embeddedChatNode-C-0_F4nk.js";
import { n as toError, t as getErrorMessage } from "./errorUtil-x3P4JtrD.js";
import { L as normalizePromptError, _ as promptErrorNeedsGoogleSignIn, b as retryAfterSeconds, g as promptErrorHasLockedCredits, h as ownerBudgetRefusal, m as isBudgetCheckUnavailable, t as useDialogService, v as promptRefusalPrecondition, x as servedRunRefusal, y as resolveAccountPrecondition } from "./dialogService-CciIrv3w.js";
import { c as updatePendingWarnings, d as useMissingModelStore, l as useMissingMediaStore, n as useMissingNodesErrorStore, t as useExecutionErrorStore } from "./executionErrorStore-CQnLK2rc.js";
import { C as ComfyWorkflow, M as getDefaultWorkflow, N as initDefaultWorkflow, l as isImageNode, m as isVideoNode, n as compressWidgetInputSlots, p as isSelectOnly, r as executeWidgetsCallback, v as resolveComboValues, x as useWorkflowStore } from "./litegraphUtil-CigenSCH.js";
import { A as useTeamWorkspaceStore, M as assetService, N as useModelToNodeStore, t as useAssetsStore } from "./assetsStore-DO5YyzMg.js";
import { o as useApiKeyAuthStore, t as useWorkspaceStore } from "./workspaceStore-DSBeFaZ2.js";
import { t as useAuthStore } from "./authStore-CJy556IB.js";
import { i as useJobPreviewStore, n as useExecutionStore } from "./executionStore-QtR0iCl0.js";
import { d as resolveDynamicInputSpec, i as useNodeDefStore, t as SYSTEM_NODE_DEFS } from "./nodeDefStore-DtwTqq3s.js";
import { t as clamp } from "./clamp-CAc31wBR.js";
import { a as useCanvasScheduler, n as useSubgraphNavigationStore } from "./subgraphNavigationStore-DwwKE-rE.js";
import { l as getAssetFilename } from "./metadata-YMoBr7vu.js";
import { E as normalizeI18nKey } from "./formatUtil-BqHWqhxb.js";
import { n as useApp, t as registerApp } from "./appInstance-CKOGj5wY.js";
import { t as useKeybindingService } from "./keybindingService-Gshm9PRt.js";
import { n as DOMWidgetImpl, o as useDomWidgetStore, t as ComponentWidgetImpl } from "./domWidget-H0b6zMOS.js";
import { i as markGraphLoadFailurePresented, r as isGraphLoadFailurePresented, t as deserialiseAndCreate } from "./vintageClipboard-10e03fFY.js";
import { t as useCommandStore } from "./commandStore-DJQxPgbj.js";
import { t as useExtensionStore } from "./extensionStore-CehaFkzv.js";
import { n as createSharedObjectUrl, r as releaseSharedObjectUrl, t as useNodeOutputStore } from "./nodeOutputStore-DizCn2vy.js";
import { u as isComboInputSpec } from "./mediaUploadUtil-Dx4lbFSi.js";
import { t as __vitePreload } from "./preload-helper-FdQ7vPQY.js";
import { t as groupBy } from "./groupBy-mKR0PMuP.js";
import { t as resolveWidgetValueAsset } from "./resolveWidgetValueAsset-BA43q8mS.js";
import { n as parseAnnotatedPath } from "./createAnnotatedPath-Di0BN_kA.js";
import { t as cloneDeep } from "./cloneDeep-DbsT4fSS.js";
import { t as clone } from "./utils-7NfmkTwt.js";
import { t as isObject } from "./isObject-DGJ6d2Px.js";
import { s as SUPPORTED_MESH_EXTENSIONS } from "./constants-BorLrna2.js";
import { t as Load3dUtils } from "./Load3dUtils-Bg2dhy1e.js";
// packages/telemetry/src/types.ts
var TelemetryEvents = {};
var normalizeExecutionTriggerSource = (_a0, ..._aRest) => "button";
// src/core/graph/subgraph/promotedWidgetControl.ts
function collectPromotedControlTargets(node) {
	if (!node.isSubgraphNode()) return [];
	const targets = [];
	for (const [index, input] of node.inputs.entries()) {
		if (!input.widgetId) continue;
		if (node.isInputConnected(index)) continue;
		const source = promotedInputSource(node, input);
		if (!source) continue;
		const resolution = resolveConcretePromotedWidget(node, source.nodeId, source.widgetName);
		if (resolution.status !== "resolved") continue;
		const { linkedWidgets } = resolution.resolved.widget;
		if (!linkedWidgets?.some(isValueControlWidget)) continue;
		const hostWidget = node.getWidgetFromSlot(input);
		if (!hostWidget) continue;
		targets.push({
			hostWidget,
			linkedWidgets
		});
	}
	return targets;
}
function applyTarget(target, nodeId) {
	const next = nextValueForLinkedTarget({
		target: target.hostWidget,
		linkedWidgets: target.linkedWidgets,
		nodeId
	});
	if (next === void 0) return;
	target.hostWidget.value = next;
	target.hostWidget.callback?.(next);
}
function controlValueRunBefore() {
	return useSettingStore().get("Comfy.WidgetControlMode") === "before";
}
/**
* Host widgets that have run control at least once, so `before` mode can skip
* the first execution (mirroring the interior control widget's HAS_EXECUTED).
*
* Keyed by the widget instance so entries are released when the graph is
* cleared and its widgets are recreated, avoiding stale state across reloads.
*/
var executedWidgets = /* @__PURE__ */ new WeakSet();
/**
* Applies `control_after_generate` to a subgraph host node's promoted widgets.
*
* The interior control widget short-circuits for promoted inputs because the
* interior widget is link-fed by the subgraph boundary, so its value is dead.
* The authoritative value lives on the host node (store-backed), and this
* applies the next controlled value there.
*/
function applyPromotedWidgetControl(node, phase) {
	const runBefore = controlValueRunBefore();
	if (phase === "beforeQueued" && !runBefore) return;
	if (phase === "afterQueued" && runBefore) return;
	for (const target of collectPromotedControlTargets(node)) {
		if (phase === "afterQueued") {
			applyTarget(target, node.id);
			continue;
		}
		if (executedWidgets.has(target.hostWidget)) applyTarget(target, node.id);
		executedWidgets.add(target.hostWidget);
	}
}
// src/platform/auth/partnerNode/partnerNodeQueueToken.ts
var queueAuthToken = async (_a0, _a1, ..._aRest) => void 0;
// src/platform/auth/partnerNode/usePartnerNodesRunGate.ts
var partnerRunGateBlocksAutoQueue = (..._aRest) => false;
// src/platform/billing/subscription/composables/useAccountPreconditionDialog.ts
var useAccountPreconditionDialog = (..._aRest) => ({ open: async (_a0, _a1, ..._aRest) => false });
// src/platform/billing/subscription/composables/useFreeTierQuota.ts
var useFreeTierQuota = (..._aRest) => ({
	available: ref(0),
	freeTierExecutionPermitted: computed(() => false),
	hasInvalidNodes: computed(() => false),
	maxAvailable: ref(0),
	quotaEnabled: computed(() => false),
	trackRun: (..._aRest) => void 0
});
// src/platform/telemetry/utils/getExecutionContext.ts
var getExecutionContext = (..._aRest) => ({
	is_template: false,
	workflow_name: void 0,
	template_source: void 0,
	template_category: void 0,
	template_tags: void 0,
	template_models: void 0,
	template_use_case: void 0,
	template_license: void 0,
	custom_node_count: 0,
	api_node_count: 0,
	subgraph_count: 0,
	total_node_count: 0,
	has_api_nodes: false,
	api_node_names: [],
	has_toolkit_nodes: false,
	toolkit_node_names: [],
	toolkit_node_count: 0,
	trigger_source: void 0
});
// src/platform/telemetry/utils/workflowExecutionContext.ts
var toWorkflowExecutionContext = (_a0, _a1, ..._aRest) => ({
	workflow_type: "template",
	view_mode: "graph",
	execution_scope: "full",
	total_node_count: 0,
	executable_node_count: 0,
	custom_node_count: 0,
	api_node_count: 0,
	subgraph_count: 0
});
// src/platform/workflow/execution/promptBuildErrorFingerprint.ts
var IDENTITY_POSITIONS = [
	[/^(Circular reference detected while resolving (?:input|output) \d+ of node) [\s\S]*$/, "$1 N"],
	[/ in node [\s\S]*? of subgraph [\s\S]*$/, " in node N of subgraph N"],
	[/\b(Subgraph)?Node \S+ has no graph/, "$1Node N has no graph"],
	[/^(No link found in parent graph for id \[[^\]]*\] slot \[[^\]]*\])\s+[\s\S]*$/, "$1"],
	[/\[[^\]]*\]/g, "[]"],
	[/: \S+$/, ": N"],
	[/\d+/g, "N"]
];
/** Groups prompt build failures independently of workflow instance details. */
function promptBuildErrorFingerprint(error) {
	const { name, message } = toError(error);
	return [
		"error_building_prompt",
		name,
		IDENTITY_POSITIONS.reduce((text, [position, placeholder]) => text.replace(position, placeholder), message)
	];
}
// src/platform/workflowErrors/nodeReplacement/cnrIdUtil.ts
/**
* Extracts the custom node registry ID (cnr_id or aux_id) from a raw
* properties bag.
*
* @param properties - The properties object to inspect
* @returns The cnrId string, or undefined if not found
*/
function getCnrIdFromProperties(properties) {
	if (typeof properties?.cnr_id === "string" && properties.cnr_id.length > 0) return properties.cnr_id;
	if (typeof properties?.aux_id === "string") return properties.aux_id;
}
/**
* Extracts the custom node registry ID (cnr_id or aux_id) from a node's properties.
* Returns undefined if neither property is present.
*
* @param node - The graph node to inspect
* @returns The cnrId string, or undefined if not found
*/
function getCnrIdFromNode(node) {
	return getCnrIdFromProperties(node.properties);
}
// src/platform/workflowErrors/nodeReplacement/missingNodeScan.ts
function replacementFieldsFor(nodeType) {
	const replacement = useNodeReplacementStore().getReplacementFor(nodeType);
	return {
		isReplaceable: replacement !== null,
		replacement: replacement ?? void 0
	};
}
function withCurrentReplacement(nodeType) {
	if (typeof nodeType === "string") return nodeType;
	return {
		...nodeType,
		...replacementFieldsFor(nodeType.type)
	};
}
/** Scan the live graph for unregistered node types and build a full MissingNodeType list. */
function scanMissingNodes(rootGraph) {
	const missingNodeTypes = [];
	const allNodes = collectAllNodes(rootGraph);
	for (const node of allNodes) {
		if (node.mode === LGraphEventMode.NEVER || node.mode === LGraphEventMode.BYPASS) continue;
		const originalType = node.last_serialization?.type ?? node.type;
		if (originalType in LiteGraph.registered_node_types) continue;
		const cnrId = getCnrIdFromNode(node);
		const executionId = getExecutionIdByNode(rootGraph, node);
		missingNodeTypes.push({
			type: originalType,
			nodeId: executionId ?? String(node.id),
			cnrId,
			...replacementFieldsFor(originalType)
		});
	}
	return missingNodeTypes;
}
/** Re-scan the graph for missing nodes and update the error store. */
function rescanAndSurfaceMissingNodes(rootGraph) {
	const types = scanMissingNodes(rootGraph);
	if (useMissingNodesErrorStore().surfaceMissingNodes(types)) useExecutionErrorStore().showErrorOverlay();
}
/** Re-resolve replacements on surfaced and pending missing nodes, for replacements that loaded after the workflow. */
function refreshMissingNodeReplacements() {
	const store = useMissingNodesErrorStore();
	const surfaced = store.missingNodesError?.nodeTypes;
	if (surfaced) store.setMissingNodeTypes(surfaced.map(withCurrentReplacement));
	for (const workflow of useWorkflowStore().openWorkflows) {
		const pending = workflow.pendingWarnings?.missingNodeTypes;
		if (!pending) continue;
		updatePendingWarnings(workflow, { missingNodeTypes: pending.map(withCurrentReplacement) });
	}
}
// src/platform/workspace/loadedRelease.ts
var handledReleaseChange = (_a0, ..._aRest) => false;
var loadedReleaseId = (..._aRest) => void 0;
// src/platform/queue/submission/queueSubmission.ts
function ordinaryRunWithoutChat(output, requested) {
	const blocked = new Set(Object.keys(output).filter((id) => isEmbeddedChatNode(output[id].class_type)));
	if (!blocked.size) return void 0;
	const consumers = /* @__PURE__ */ new Map();
	for (const [id, { inputs }] of Object.entries(output)) for (const value of Object.values(inputs)) {
		if (!Array.isArray(value) || value.length !== 2 || !Number.isInteger(value[1])) continue;
		const source = String(value[0]);
		const destinations = consumers.get(source);
		if (destinations) destinations.push(id);
		else consumers.set(source, [id]);
	}
	for (const id of blocked) for (const consumer of consumers.get(id) ?? []) blocked.add(consumer);
	const remaining = Object.entries(output).filter(([id]) => !blocked.has(id));
	const targets = requested?.length ? requested.filter((id) => !blocked.has(id)) : void 0;
	const { getNodeDefByName } = useNodeDefStore();
	return {
		targets,
		output: Object.fromEntries(remaining),
		hasOutputs: targets ? targets.length > 0 : remaining.some(([, node]) => getNodeDefByName(node.class_type)?.output_node !== false)
	};
}
function hasQueueingGraphReloadedInPlace(graph, queueingGraphGeneration) {
	return isGraphLoading(graph) || getGraphLoadGeneration(graph) !== queueingGraphGeneration;
}
function hasQueueingScopeChanged(rootGraph, { queueingWorkflowKey, queueingGraph, queueingGraphGeneration }) {
	const currentWorkflow = useWorkspaceStore().workflow.activeWorkflow;
	return (currentWorkflow?.instanceId ?? currentWorkflow?.path) !== queueingWorkflowKey || rootGraph !== queueingGraph || hasQueueingGraphReloadedInPlace(queueingGraph, queueingGraphGeneration);
}
function servedBudgetRefusal(error) {
	const { flags } = useFeatureFlags();
}
function servedOwnerBudgetRefusal(error) {
	const refusal = servedBudgetRefusal(error);
	return refusal && ownerBudgetRefusal(refusal.response);
}
function servedBudgetCheckOutage(error) {
	const refusal = servedBudgetRefusal(error);
	return refusal && isBudgetCheckUnavailable(refusal.response) ? retryAfterSeconds(refusal.retryAfter) : void 0;
}
function servedRefusal(error) {
	const { flags } = useFeatureFlags();
	if (!flags.billingNewUxEnabled) return void 0;
	return error instanceof PromptExecutionError ? servedRunRefusal(error.response, { readsBudgetCaps: flags.workspaceBudgetsHardCapsEnabled }) : void 0;
}
function unshapedPromptFailure(error) {
	if (Object.keys(error.response.node_errors ?? {}).length > 0) return null;
	return {
		type: "server_error",
		message: error.toString() || `HTTP ${error.status ?? "error"}`,
		details: ""
	};
}
function withCloudRefusalReason(promptError, error) {
	return promptError;
}
var QueueSubmission = class {
	app;
	queueItems = [];
	nextQueueRequestId = 1;
	processingQueue = false;
	constructor(app) {
		this.app = app;
	}
	async queuePrompt(number, batchCount, optionsOrQueueNodeIds) {
		const options = Array.isArray(optionsOrQueueNodeIds) ? { queueNodeIds: optionsOrQueueNodeIds } : optionsOrQueueNodeIds;
		const { queueNodeIds, intent } = options;
		const submission = options.submission;
		if (submission && (batchCount !== 1 || !api.clientId)) {
			submission.settle("rejected");
			return false;
		}
		if (intent?.trigger_source === "auto_queue" && partnerRunGateBlocksAutoQueue()) return false;
		const requestId = this.nextQueueRequestId++;
		const queueingWorkflow = useWorkspaceStore().workflow.activeWorkflow;
		this.queueItems.push({
			number,
			batchCount,
			queueNodeIds,
			requestId,
			workflowQueueIntent: intent,
			submission: options.submission,
			queueingWorkflowKey: queueingWorkflow?.instanceId ?? queueingWorkflow?.path,
			queueingGraph: queueingWorkflow?.graph ?? this.app.rootGraph,
			queueingGraphGeneration: getGraphLoadGeneration(queueingWorkflow?.graph ?? this.app.rootGraph)
		});
		api.dispatchCustomEvent("promptQueueing", {
			requestId,
			batchCount
		});
		if (this.processingQueue) return false;
		this.processingQueue = true;
		const executionStore = useExecutionStore();
		const executionErrorStore = useExecutionErrorStore();
		const telemetry = useTelemetry();
		executionErrorStore.clearRunErrors();
		let queueResultOverride = null;
		let activeSubmission;
		try {
			const teamWorkspaceStore = useTeamWorkspaceStore();
			try {
				await teamWorkspaceStore.waitForWorkspaceSwitch();
			} catch (error) {
				useDialogService().showErrorDialog(error, {
					title: t("errorDialog.promptExecutionError"),
					reportType: "promptExecutionError"
				});
				for (const item of this.queueItems.splice(0)) item.submission?.settle("rejected");
				this.processingQueue = false;
				return false;
			}
			const workspaceIdBeforeAuthentication = teamWorkspaceStore.activeWorkspaceId;
			const workspaceGenerationBeforeAuthentication = teamWorkspaceStore.workspaceTransitionGeneration;
			const workspaceAuthToken = await useAuthStore().getWorkspaceAuthToken();
			const executionWorkspaceId = teamWorkspaceStore.activeWorkspaceId;
			const executionWorkspaceGeneration = teamWorkspaceStore.workspaceTransitionGeneration;
			const comfyOrgAuthToken = await queueAuthToken(workspaceAuthToken, executionWorkspaceId);
			const workspaceChangedWhileAuthenticating = (workspaceIdBeforeAuthentication !== executionWorkspaceId || workspaceGenerationBeforeAuthentication !== executionWorkspaceGeneration) && workspaceIdBeforeAuthentication !== null;
			const desktopHostAuth = isDesktopHostSignedIn();
			const comfyOrgApiKey = desktopHostAuth ? null : useApiKeyAuthStore().getApiKey();
			const isApiKeySessionExecution = !desktopHostAuth && !useAuthStore().currentUser && !useAuthStore().sessionOnlyUser && useApiKeyAuthStore().isAuthenticated;
			if (executionWorkspaceId && !comfyOrgAuthToken && !isApiKeySessionExecution) {
				useDialogService().showErrorDialog(new Error(t("toastMessages.userNotAuthenticated")), {
					title: t("errorDialog.promptExecutionError"),
					reportType: "promptExecutionError"
				});
				for (const item of this.queueItems.splice(0)) item.submission?.settle("rejected");
				this.processingQueue = false;
				return false;
			}
			while (this.queueItems.length) {
				const { number, batchCount, queueNodeIds, requestId, workflowQueueIntent, submission, ...queueingScope } = this.queueItems.pop();
				activeSubmission = submission;
				const { queueingGraph, queueingGraphGeneration } = queueingScope;
				let queuedCount = 0;
				let acceptedCount = 0;
				const workflowExecutionIntent = { trigger_source: normalizeExecutionTriggerSource(workflowQueueIntent?.trigger_source) };
				const previewMethod = useSettingStore().get("Comfy.Execution.PreviewMethod");
				const isPartialExecution = !!queueNodeIds?.length;
				let stoppedOnWorkflowChange = false;
				for (let i = 0; i < batchCount; i++) {
					if (hasQueueingScopeChanged(this.app.rootGraph, queueingScope)) {
						stoppedOnWorkflowChange = true;
						break;
					}
					let executionContext;
					let submissionAccepted = false;
					if (telemetry) try {
						executionContext = getExecutionContext();
					} catch (error) {
						console.error("[Telemetry] Workflow context collection failed", error);
					}
					const queuedNodes = collectAllNodes(queueingGraph);
					forEachNode(queueingGraph, (node) => {
						for (const widget of node.widgets ?? []) widget.beforeQueued?.({ isPartialExecution });
						applyPromotedWidgetControl(node, "beforeQueued");
					});
					const queuedWorkflow = useWorkspaceStore().workflow.activeWorkflow;
					const queuedRunErrorKey = executionErrorStore.captureRunErrorKey();
					const queuedMode = getWorkflowMode(queuedWorkflow);
					const startTime = performance.now();
					const p = await this.app.graphToPrompt(queueingGraph).catch((error) => {
						telemetry?.trackExecutionOutcome({
							startTime,
							endTime: performance.now(),
							success: false,
							failureReason: "prompt_build_failed",
							...workflowExecutionIntent
						});
						reportError(error, {
							surface: "graph",
							errorType: "error_building_prompt",
							fingerprint: promptBuildErrorFingerprint(error),
							logToConsole: false
						});
						throw error;
					});
					if (hasQueueingGraphReloadedInPlace(queueingGraph, queueingGraphGeneration)) {
						stoppedOnWorkflowChange = true;
						break;
					}
					let workflowContext;
					if (executionContext) workflowContext = toWorkflowExecutionContext(executionContext, {
						executableNodeCount: Object.keys(p.output).length,
						executionScope: isPartialExecution ? "partial" : "full",
						viewMode: queuedMode
					});
					if (workspaceChangedWhileAuthenticating || executionWorkspaceId !== teamWorkspaceStore.activeWorkspaceId || executionWorkspaceGeneration !== teamWorkspaceStore.workspaceTransitionGeneration) {
						useDialogService().showErrorDialog(new Error(t("errorDialog.workspaceChangedDuringExecution")), {
							title: t("errorDialog.promptExecutionError"),
							reportType: "promptExecutionError"
						});
						queueResultOverride = false;
						break;
					}
					const ordinaryRun = submission ? void 0 : ordinaryRunWithoutChat(p.output, queueNodeIds);
					const output = submission ? submission.prepare(p.output) : ordinaryRun?.output ?? p.output;
					if (!output) break;
					const targets = ordinaryRun?.targets;
					if (ordinaryRun && !ordinaryRun.hasOutputs) {
						useToast().warning(t("chat.useSend"));
						queueResultOverride = false;
						break;
					}
					if (submission && !api.clientId) break;
					try {
						api.authToken = comfyOrgAuthToken;
						api.apiKey = comfyOrgApiKey ?? void 0;
						api.loadedReleaseId = loadedReleaseId();
						executionErrorStore.recordNodeErrors(null, queuedRunErrorKey);
						const res = await api.queuePrompt(number, {
							...p,
							output
						}, {
							partialExecutionTargets: ordinaryRun ? targets : queueNodeIds,
							previewMethod,
							promptId: submission?.promptId
						});
						const responseReceivedAt = performance.now();
						delete api.authToken;
						delete api.apiKey;
						delete api.loadedReleaseId;
						submissionAccepted = Boolean(res.prompt_id);
						activeSubmission?.settle(res.prompt_id === submission?.promptId ? "accepted" : "unknown");
						activeSubmission = void 0;
						if (!res.prompt_id) telemetry?.trackExecutionOutcome({
							startTime,
							endTime: responseReceivedAt,
							success: false,
							failureReason: "submission_failed",
							...workflowExecutionIntent,
							...workflowContext && { workflowContext }
						});
						executionErrorStore.recordSubmissionNodeErrors(res.node_errors, queuedRunErrorKey, res.prompt_id);
						queueResultOverride = null;
						try {
							if (res.prompt_id) executionStore.storeJob({
								id: res.prompt_id,
								nodes: Object.keys(output),
								promptOutput: output,
								startTime,
								submissionAcceptedAt: responseReceivedAt,
								workflow: queuedWorkflow,
								mode: queuedMode,
								workflowContext,
								workflowExecutionIntent
							});
						} catch (error) {
							console.warn("Failed to store queued job metadata", {
								promptId: res.prompt_id,
								error
							});
						}
						if (executionErrorStore.hasNodeError) {
							if (useSettingStore().get("Comfy.RightSidePanel.ShowErrorsTab")) executionErrorStore.showErrorOverlay();
							this.app.canvas.draw(true, true);
						}
					} catch (error) {
						const outageRetryAfterSeconds = servedBudgetCheckOutage(error);
						const outcome = outageRetryAfterSeconds !== void 0 || error instanceof PromptExecutionError && error.status !== void 0 && error.status < 500 ? "rejected" : "unknown";
						activeSubmission?.settle(outcome);
						activeSubmission = void 0;
						telemetry?.trackExecutionOutcome({
							startTime,
							endTime: performance.now(),
							success: false,
							failureReason: error instanceof PromptExecutionError ? "submission_rejected" : "submission_failed",
							...workflowExecutionIntent,
							...workflowContext && { workflowContext }
						});
						if (error instanceof PromptExecutionError) queueResultOverride = !error.response.node_errors;
						if (handledReleaseChange(error)) {
							queueResultOverride = false;
							break;
						}
						if (submission && outcome === "unknown") {
							queueResultOverride = false;
							break;
						}
						if (outageRetryAfterSeconds !== void 0) {
							batchCount - i;
							if (!submission);
							reportError(error, {
								surface: "billing",
								errorType: "error_checking_workspace_budget"
							});
							break;
						}
						if (servedOwnerBudgetRefusal(error)) {
							console.error(error);
							break;
						}
						servedBudgetRefusal(error)?.response;
						const hasPromptNodeErrors = error instanceof PromptExecutionError && Object.keys(error.response.node_errors ?? {}).length > 0;
						const promptError = error instanceof PromptExecutionError ? normalizePromptError(error.response.error) ?? unshapedPromptFailure(error) : null;
						const promptPrecondition = promptError ? resolveAccountPrecondition({
							exceptionType: promptError.type,
							exceptionMessage: promptError.message
						}) ?? promptRefusalPrecondition(servedRefusal(error)) : void 0;
						if (promptPrecondition) {
							if (await useAccountPreconditionDialog().open(promptPrecondition, {
								runRefused: true,
								creditsLocked: promptErrorHasLockedCredits(error instanceof PromptExecutionError ? error.response.error : null),
								...promptError?.type && promptError.type !== "error" && { refusalType: promptError.type },
								...error instanceof PromptExecutionError && promptErrorNeedsGoogleSignIn(error.response.error) && { googleSignInRequired: true }
							})) {
								console.error(error);
								break;
							}
						}
						if (error instanceof PromptExecutionError && promptError?.type === "missing_node_type") rescanAndSurfaceMissingNodes(this.app.rootGraph);
						else if (error instanceof PromptExecutionError && error.status === 403 && !hasPromptNodeErrors) {
							const raw = error.response;
							const rawError = raw.error && typeof raw.error === "object" ? raw.error : void 0;
							const detail = typeof raw.message === "string" ? raw.message : typeof rawError?.message === "string" ? rawError.message : typeof raw.error === "string" ? raw.error : t("errorDialog.accessRestrictedMessage");
							useDialogService().showErrorDialog(new Error(detail), {
								title: t("errorDialog.accessRestrictedTitle"),
								reportType: "accessRestrictedError"
							});
						} else if (!useSettingStore().get("Comfy.RightSidePanel.ShowErrorsTab") || !(error instanceof PromptExecutionError)) useDialogService().showErrorDialog(error, {
							title: t("errorDialog.promptExecutionError"),
							reportType: "promptExecutionError"
						});
						console.error(error);
						if (error instanceof PromptExecutionError) {
							const nodeErrors = error.response.node_errors;
							executionErrorStore.recordNodeErrors(nodeErrors ?? null, queuedRunErrorKey);
							if ((!nodeErrors || Object.keys(nodeErrors).length === 0) && promptError) executionErrorStore.recordPromptError(withCloudRefusalReason(promptError, error), queuedRunErrorKey);
							if (useSettingStore().get("Comfy.RightSidePanel.ShowErrorsTab")) executionErrorStore.showErrorOverlay();
							this.app.canvas.draw(true, true);
						}
						break;
					}
					queuedCount++;
					if (submissionAccepted) acceptedCount++;
					executeWidgetsCallback(queuedNodes, "afterQueued", { isPartialExecution });
					for (const node of queuedNodes) applyPromotedWidgetControl(node, "afterQueued");
					useFreeTierQuota().trackRun();
				}
				activeSubmission?.settle("rejected");
				activeSubmission = void 0;
				if (stoppedOnWorkflowChange) useToast().warning(t("toastMessages.batchStoppedOnWorkflowChange", {
					queued: acceptedCount,
					requested: batchCount
				}));
				if (queuedCount > 0) {
					this.app.canvas.draw(true, true);
					this.app.ui.queue.update().catch((error) => {
						reportError(error, {
							surface: "graph",
							errorType: "queue_ui_update_failure"
						});
					});
					api.dispatchCustomEvent("promptQueued", {
						number,
						batchCount: queuedCount,
						requestId
					});
				}
			}
		} finally {
			activeSubmission?.settle("rejected");
			this.queueItems = this.queueItems.filter((item) => {
				if (!item.submission) return true;
				item.submission.settle("rejected");
				return false;
			});
			this.processingQueue = false;
		}
		return queueResultOverride ?? !executionErrorStore.lastNodeErrors;
	}
};
// src/composables/element/useCanvasPositionConversion.ts
var sharedConverter = null;
/**
* Convert between canvas and client positions
* @param canvasElement - The canvas element
* @param lgCanvas - The litegraph canvas
* @returns The canvas position conversion functions
*/
var useCanvasPositionConversion = (canvasElement, lgCanvas) => {
	const { left, top, update } = useElementBounding(canvasElement);
	const clientPosToCanvasPos = (pos) => {
		const { offset, scale } = lgCanvas.ds;
		return [(pos[0] - left.value) / scale - offset[0], (pos[1] - top.value) / scale - offset[1]];
	};
	const canvasPosToClientPos = (pos) => {
		const { offset, scale } = lgCanvas.ds;
		return [(pos[0] + offset[0]) * scale + left.value, (pos[1] + offset[1]) * scale + top.value];
	};
	return {
		clientPosToCanvasPos,
		canvasPosToClientPos,
		update
	};
};
function useSharedCanvasPositionConversion() {
	if (sharedConverter) return sharedConverter;
	const lgCanvas = useCanvasStore().getCanvas();
	sharedConverter = useCanvasPositionConversion(lgCanvas.canvas, lgCanvas);
	return sharedConverter;
}
// src/renderer/core/canvas/cameraState.ts
var defaultScaleRange = {
	minScale: DEFAULT_MIN_SCALE,
	maxScale: 10
};
function normalizeCameraState(value, { minScale, maxScale } = defaultScaleRange) {
	if (!value || typeof value !== "object" || !("offset" in value) || !("scale" in value) || typeof value.offset !== "object" || value.offset === null) return null;
	if ("0" in value.offset && "1" in value.offset && typeof value.offset[0] === "number" && Number.isFinite(value.offset[0]) && typeof value.offset[1] === "number" && Number.isFinite(value.offset[1]) && typeof value.scale === "number" && Number.isFinite(value.scale) && value.scale > 0) return {
		offset: [value.offset[0], value.offset[1]],
		scale: clamp(value.scale, minScale, maxScale)
	};
	return null;
}
// src/platform/workflow/core/utils/modelRequirements.ts
function getModelFileKey(model) {
	return JSON.stringify([model.name, model.directory]);
}
function declaredModels(models) {
	if (!Array.isArray(models)) return [];
	return models.flatMap((entry) => {
		const model = zDeclaredModelFile.safeParse(entry);
		return model.success ? [model.data] : [];
	});
}
/**
* The declared models a node actually has selected in its widgets.
*
* Returns `undefined` when there is nothing to match against - the node
* declares no models, or carries no widget values to select them with - and
* an empty array when it declares models but none of them are selected.
* Callers that only care whether a node contributes requirements can treat
* both as "nothing"; callers that distinguish "no metadata" from "metadata
* that matched nothing" have to check for `undefined`.
*/
function getSelectedModelsMetadata(node) {
	const models = declaredModels(node.properties?.models);
	if (!models.length || !node.widgets_values) return;
	const widgetValues = Array.isArray(node.widgets_values) ? node.widgets_values : Object.values(node.widgets_values);
	if (!widgetValues.length) return;
	const selectedNames = new Set(widgetValues.filter((value) => typeof value === "string" && value.trim().length > 0));
	return models.filter((model) => selectedNames.has(model.name));
}
function isInactiveWorkflowNodeMode(mode) {
	return mode === LGraphEventMode.NEVER || mode === LGraphEventMode.BYPASS;
}
function isNodeAndAncestorsActive(node, nodesById) {
	if (isInactiveWorkflowNodeMode(node.mode)) return false;
	return getParentExecutionIds(String(node.id)).every((ancestorId) => !isInactiveWorkflowNodeMode(nodesById.get(ancestorId)?.mode));
}
// src/platform/workflowErrors/missingModel/modelReplacements.ts
var MAX_REPLACEMENTS = 3;
var QUANTIZATION_TAG = new RegExp(String.raw`(?<![a-z0-9])(?:` + [
	String.raw`(?:nv|mx)?fp\d+(?:[_-]?e\d+m\d+(?:fn)?(?:uz)?)?`,
	String.raw`e\d+m\d+(?:fn)?(?:uz)?`,
	String.raw`bf16`,
	String.raw`f(?:16|32)`,
	String.raw`u?int\d+`,
	String.raw`\d+bit`,
	String.raw`nf4`,
	String.raw`w\d+a\d+`,
	String.raw`a\d+w\d+`,
	String.raw`[it]?q\d+(?:[_-](?:k|\d|xxs|xs|nl|s|m|l))*`,
	String.raw`gptq|awq|bnb|svdq|convrot`
].join("|") + String.raw`)(?:[_-]?(?:mixed|scaled|quant(?:ized)?))*(?![a-z0-9])`, "g");
function parseModelPath(path) {
	const parts = path.toLowerCase().replace(/\\/g, "/").split("/");
	const fileName = parts.pop() ?? "";
	const dot = fileName.lastIndexOf(".");
	const stem = dot > 0 ? fileName.slice(0, dot) : fileName;
	const extension = dot > 0 ? fileName.slice(dot) : "";
	const stemKey = stem.replace(QUANTIZATION_TAG, " ").split(/[^a-z0-9.]+/).map((part) => part.replace(/^\.+|\.+$/g, "")).filter(Boolean).join("_");
	return {
		fileName,
		folder: parts.join("/"),
		variantKey: stemKey && stemKey + extension
	};
}
function isSameFolderOrUnfoldered(a, b) {
	return !a.folder || !b.folder || a.folder === b.folder;
}
/**
* Available options likely meant by a missing model value: the same file in
* another folder first, then the same model at a different quantization.
*/
function findModelReplacements(missingName, options) {
	const missing = parseModelPath(missingName);
	const candidates = options.flatMap((option) => {
		if (typeof option !== "string" || option === missingName) return [];
		const path = parseModelPath(option);
		return isSameFolderOrUnfoldered(missing, path) ? [{
			option,
			path
		}] : [];
	});
	const sameFile = candidates.filter(({ path }) => path.fileName === missing.fileName);
	const sameModel = missing.variantKey ? candidates.filter(({ path }) => path.fileName !== missing.fileName && path.variantKey === missing.variantKey) : [];
	return [...new Set([...sameFile, ...sameModel].map(({ option }) => option))].slice(0, MAX_REPLACEMENTS);
}
// src/platform/workflowErrors/missingModel/missingModelScan.ts
var pendingVerifications = /* @__PURE__ */ new WeakMap();
function hasPendingVerification(candidate) {
	return pendingVerifications.has(candidate);
}
function copyCandidate(candidate, overrides = {}) {
	const copy = {
		...candidate,
		...overrides
	};
	const verify = pendingVerifications.get(candidate);
	if (verify) pendingVerifications.set(copy, verify);
	return copy;
}
function isComboWidget$1(widget) {
	return widget.type === "combo";
}
__name(isComboWidget$1, "isComboWidget");
/**
* Fills url/hash/directory onto a candidate from the node's embedded
* `properties.models` metadata when the names match. The full pipeline
* does this via enrichWithEmbeddedMetadata + graphData.models, but the
* realtime single-node scan (paste, un-bypass) otherwise loses these
* fields — making the Missing Model row's download/copy-url buttons
* disappear after a bypass/un-bypass cycle.
*/
function enrichCandidateFromNodeProperties(candidate, embeddedModels) {
	if (!embeddedModels?.length) return candidate;
	const match = embeddedModels.find((m) => m.name === candidate.name && (!candidate.directory || candidate.directory === m.directory));
	if (!match) return candidate;
	return copyCandidate(candidate, {
		directory: candidate.directory ?? match.directory,
		url: candidate.url ?? match.url,
		hash: candidate.hash ?? match.hash,
		hashType: candidate.hashType ?? match.hash_type
	});
}
function isAssetWidget(widget) {
	return widget.type === "asset";
}
var MODEL_FILE_EXTENSIONS = /* @__PURE__ */ new Set([
	".safetensors",
	".ckpt",
	".pt",
	".pth",
	".bin",
	".sft",
	".onnx",
	".gguf"
]);
function isModelFileName(name) {
	const lower = name.toLowerCase();
	return Array.from(MODEL_FILE_EXTENSIONS).some((ext) => lower.endsWith(ext));
}
/**
* Scan COMBO and asset widgets on configured graph nodes for model-like values.
* Must be called after `graph.configure()` so widget name/value mappings are accurate.
*
* `isMissing` resolves immediately from static combo options and stays
* `undefined` for asset-supported nodes and loading remote combos.
*/
function scanAllModelCandidates(rootGraph, isAssetSupported, getDirectory, releaseModelOptions) {
	const allNodes = collectAllNodes(rootGraph);
	const candidates = [];
	for (const node of allNodes) {
		if (isInactiveWorkflowNodeMode(node.mode)) continue;
		candidates.push(...scanNodeModelCandidates(rootGraph, node, isAssetSupported, getDirectory, releaseModelOptions));
	}
	return candidates;
}
/** Scan a single node's widgets for missing model candidates (OSS immediate resolution). */
function scanNodeModelCandidates(rootGraph, node, isAssetSupported, getDirectory, releaseModelOptions) {
	const widgets = typeof node.isSubgraphNode === "function" && node.isSubgraphNode() ? promotedInputWidgets(node) : node.widgets ?? [];
	if (!widgets.length) return [];
	const executionId = getExecutionIdByNode(rootGraph, node);
	if (!executionId) return [];
	const candidates = [];
	for (const widget of widgets) {
		const target = getModelWidgetScanTarget(rootGraph, node, widget, executionId);
		if (!target) continue;
		let candidate = null;
		if (isAssetScanTarget(target)) candidate = scanAssetWidget(target, getDirectory, releaseModelOptions);
		else if (isComboScanTarget(target)) candidate = scanComboWidget(target, isAssetSupported, getDirectory, releaseModelOptions);
		if (!candidate) continue;
		if (target.promotedSources) candidate.promotedSources = target.promotedSources;
		candidates.push(enrichCandidateFromNodeProperties(candidate, target.embeddedModels));
	}
	return candidates;
}
function getModelWidgetScanTarget(rootGraph, node, widget, executionId) {
	const input = getInputForWidget(node, widget);
	if (input && node.isInputConnected(node.inputs.indexOf(input))) return null;
	if (!(typeof node.isSubgraphNode === "function" && node.isSubgraphNode())) return {
		executionId,
		nodeType: node.type,
		candidateWidgetName: widget.name,
		definitionWidgetName: widget.name,
		valueWidget: widget,
		definitionWidget: widget,
		embeddedModels: getEmbeddedModels(node)
	};
	if (!input) return null;
	const source = resolvePromotedWidgetSource(rootGraph, node, widget);
	const sourceExecutionId = source?.sourceExecutionId;
	if (!sourceExecutionId) return null;
	const consumers = resolveActivePromotedWidgetConsumers(node, widget.name);
	const promotedSources = buildPromotedWidgetExecutionSources(executionId, consumers);
	if (!promotedSources.some((source) => isExecutionPathActive(rootGraph, source.executionId))) return null;
	return {
		executionId,
		nodeType: source.sourceNode.type,
		candidateWidgetName: widget.name,
		definitionWidgetName: source.sourceWidgetName,
		sourceExecutionId,
		promotedSources,
		valueWidget: widget,
		definitionWidget: source.sourceWidget,
		embeddedModels: getEmbeddedModels(source.sourceNode)
	};
}
function getInputForWidget(node, widget) {
	if (typeof node.getSlotFromWidget !== "function") return void 0;
	return inputForWidget(node, widget);
}
function getEmbeddedModels(node) {
	return node.properties?.models;
}
function isAssetScanTarget(target) {
	return isAssetWidget(target.definitionWidget);
}
function isComboScanTarget(target) {
	return isComboWidget$1(target.definitionWidget);
}
/**
* Verification then takes a model the deployment's Release lists for this
* loader as present, whatever Cloud's model library holds. A model the
* Release does not list, and every model on Comfy Cloud, falls through to
* the library check.
*/
function deferToReleaseOptions(candidate, target, releaseModelOptions) {
	if (!releaseModelOptions) return;
	pendingVerifications.set(candidate, async (signal) => {
		return { isMissing: (await releaseModelOptions(target.nodeType, target.definitionWidgetName, signal))?.includes(candidate.name) ? false : void 0 };
	});
}
function scanAssetWidget(target, getDirectory, releaseModelOptions) {
	const value = target.valueWidget.value;
	if (typeof value !== "string" || !value.trim()) return null;
	if (!isModelFileName(value)) return null;
	const candidate = {
		nodeId: target.executionId,
		...target.sourceExecutionId && { sourceExecutionId: target.sourceExecutionId },
		nodeType: target.nodeType,
		widgetName: target.candidateWidgetName,
		isAssetSupported: true,
		name: value,
		directory: getDirectory?.(target.nodeType),
		isMissing: void 0
	};
	deferToReleaseOptions(candidate, target, releaseModelOptions);
	return candidate;
}
function scanComboWidget(target, isAssetSupported, getDirectory, releaseModelOptions) {
	const value = target.valueWidget.value;
	if (typeof value !== "string" || !value.trim()) return null;
	if (!isModelFileName(value)) return null;
	const nodeIsAssetSupported = isAssetSupported(target.nodeType, target.definitionWidgetName);
	const candidate = {
		nodeId: target.executionId,
		...target.sourceExecutionId && { sourceExecutionId: target.sourceExecutionId },
		nodeType: target.nodeType,
		widgetName: target.candidateWidgetName,
		isAssetSupported: nodeIsAssetSupported,
		name: value,
		directory: getDirectory?.(target.nodeType),
		isMissing: void 0
	};
	if (nodeIsAssetSupported) {
		deferToReleaseOptions(candidate, target, releaseModelOptions);
		return candidate;
	}
	const verifyAgainstOptions = () => {
		const options = resolveComboValues(target.definitionWidget);
		if (options.includes(value)) return { isMissing: false };
		const replacements = findModelReplacements(value, options);
		return replacements.length ? {
			isMissing: true,
			replacements
		} : { isMissing: true };
	};
	const inventory = getComboWidgetInventory(target.definitionWidget);
	if (inventory && inventory.getStatus() !== "ready") {
		pendingVerifications.set(candidate, async (signal) => {
			await untilSettledOrAborted(inventory.waitForSettled(signal), signal);
			if (signal?.aborted || inventory.getStatus() !== "ready") return { isMissing: void 0 };
			if (target.valueWidget.value !== value) return { isMissing: void 0 };
			return verifyAgainstOptions();
		});
		return candidate;
	}
	return Object.assign(candidate, verifyAgainstOptions());
}
async function untilSettledOrAborted(settled, signal) {
	if (!signal) return settled;
	if (signal.aborted) return;
	let onAbort = () => {};
	const aborted = new Promise((resolve) => {
		onAbort = resolve;
		signal.addEventListener("abort", onAbort, { once: true });
	});
	try {
		await Promise.race([settled, aborted]);
	} finally {
		signal.removeEventListener("abort", onAbort);
	}
}
function enrichWithEmbeddedMetadata(candidates, graphData) {
	const embeddedModels = collectEmbeddedModels(flattenWorkflowNodes(graphData), graphData);
	const enriched = candidates.map((c) => copyCandidate(c));
	const candidatesByKey = /* @__PURE__ */ new Map();
	for (const c of enriched) {
		const dirKey = `${c.name}::${c.directory ?? ""}`;
		const dirList = candidatesByKey.get(dirKey);
		if (dirList) dirList.push(c);
		else candidatesByKey.set(dirKey, [c]);
		const nameKey = c.name;
		const nameList = candidatesByKey.get(nameKey);
		if (nameList) nameList.push(c);
		else candidatesByKey.set(nameKey, [c]);
	}
	const deduped = [];
	const enrichedKeys = /* @__PURE__ */ new Set();
	for (const model of embeddedModels) {
		const dedupeKey = `${model.name}::${model.directory}`;
		if (enrichedKeys.has(dedupeKey)) continue;
		enrichedKeys.add(dedupeKey);
		deduped.push(model);
	}
	for (const model of deduped) {
		const dirKey = `${model.name}::${model.directory}`;
		const exact = candidatesByKey.get(dirKey);
		const fallback = candidatesByKey.get(model.name);
		const existing = exact?.length ? exact : fallback;
		if (!existing) continue;
		for (const c of existing) {
			if (c.directory && c.directory !== model.directory) continue;
			c.directory ??= model.directory;
			c.url ??= model.url;
			c.hash ??= model.hash;
			c.hashType ??= model.hash_type;
		}
	}
	return enriched;
}
function collectEmbeddedModels(allNodes, graphData) {
	const result = [];
	const nodesById = new Map(allNodes.map((node) => [String(node.id), node]));
	for (const node of allNodes) {
		if (!isNodeAndAncestorsActive(node, nodesById)) continue;
		const selected = getSelectedModelsMetadata(node);
		if (!selected?.length) continue;
		result.push(...selected);
	}
	if (graphData.models?.length) result.push(...graphData.models);
	return result;
}
var ASSET_LOAD_ATTEMPTS = 2;
async function loadAssetsOrFailure(store, nodeType) {
	try {
		await store.updateModelsForNodeType(nodeType);
		return store.getError(nodeType);
	} catch (err) {
		return err ?? /* @__PURE__ */ new Error("asset load failed");
	}
}
async function verifyAssetSupportedCandidates(candidates, signal) {
	if (signal?.aborted) return;
	await Promise.all(candidates.map(async (candidate) => {
		const verify = pendingVerifications.get(candidate);
		if (!verify) return;
		pendingVerifications.delete(candidate);
		const verification = await verify(signal);
		if (!signal?.aborted) Object.assign(candidate, verification);
	}));
	if (signal?.aborted) return;
	const pendingCandidates = candidates.filter((c) => c.isAssetSupported && c.isMissing === void 0);
	if (pendingCandidates.length === 0) return;
	const pendingNodeTypes = new Set(pendingCandidates.map((candidate) => candidate.nodeType));
	const store = useAssetsStore();
	const failedNodeTypes = /* @__PURE__ */ new Set();
	await Promise.allSettled([...pendingNodeTypes].map(async (nodeType) => {
		for (let attempt = 1; !signal?.aborted; attempt++) {
			const failure = await loadAssetsOrFailure(store, nodeType);
			if (failure === void 0) return;
			if (attempt < ASSET_LOAD_ATTEMPTS && !signal?.aborted) continue;
			failedNodeTypes.add(nodeType);
			console.warn(`[Missing Model Pipeline] Failed to load assets for ${nodeType}:`, failure);
			return;
		}
	}));
	if (signal?.aborted) return;
	for (const c of candidates) {
		if (!c.isAssetSupported || c.isMissing !== void 0) continue;
		if (failedNodeTypes.has(c.nodeType)) continue;
		c.isMissing = !isAssetInstalled(c, store.getAssets(c.nodeType));
	}
}
function normalizePath(path) {
	return path.replace(/\\/g, "/");
}
function isAssetInstalled(candidate, assets) {
	if (candidate.hash && candidate.hashType) {
		const candidateHash = `${candidate.hashType}:${candidate.hash}`;
		if (assets.some((a) => a.hash === candidateHash)) return true;
	}
	const normalizedName = normalizePath(candidate.name);
	return assets.some((a) => {
		const f = normalizePath(getAssetFilename(a));
		return f === normalizedName || f.endsWith("/" + normalizedName);
	});
}
// src/core/graph/loadSerialisedNode.ts
function createMissingNode(type, title = "", serialization) {
	const node = new LGraphNode(title, type);
	node.has_errors = true;
	node.last_serialization = serialization;
	return node;
}
function loadSerialisedNode(graph, info, { resetInvalidValues = false, snapTo = LiteGraph.alwaysSnapToGrid ? graph.getSnapToGridSize() : 0 } = {}) {
	const node = "configuredNode" in info ? info.configuredNode : LiteGraph.createNode(info.type, info.title) ?? createMissingNode(info.type, "", info);
	if (!("configuredNode" in info)) {
		node.id = toNodeId(info.id);
		captureWidgetRestorationSlots(node);
		graph.add(node, true);
		node.configure(info);
		if (LiteGraph.alwaysSnapToGrid) node.snapToGrid(snapTo);
	}
	const size = node.computeSize();
	size[0] = Math.max(node.size[0], size[0]);
	size[1] = Math.max(node.size[1], size[1]);
	snapPoint(size, snapTo, "ceil");
	node.setSize(size);
	for (const widget of node.widgets ?? []) {
		migrateLegacyWidgetValue(node, widget);
		resetInvalidComboValue(widget, resetInvalidValues);
	}
	useExtensionService().invokeExtensions("loadedGraphNode", node);
	return node;
}
function migrateLegacyWidgetValue(node, widget) {
	if (["KSampler", "KSamplerAdvanced"].includes(node.type) && widget.name === "sampler_name" && typeof widget.value === "string" && widget.value.startsWith("sample_")) widget.value = widget.value.slice(7);
	if ([
		"KSampler",
		"KSamplerAdvanced",
		"PrimitiveNode"
	].includes(node.type) && widget.name === "control_after_generate") {
		if (widget.value === true) widget.value = "randomize";
		else if (widget.value === false) widget.value = "fixed";
	}
}
function resetInvalidComboValue(widget, resetInvalidValues) {
	if (widget.type !== "combo") return;
	const values = widget.options.values;
	if (!Array.isArray(values) || values.length === 0) return;
	const availableValues = values;
	if (widget.value == null || resetInvalidValues && !availableValues.includes(widget.value) && !(typeof widget.value === "string" && isModelFileName(widget.value))) widget.value = values[0];
}
// src/core/graph/withGraphConfiguring.ts
var configuringGraphLevel = 0;
function isGraphConfiguring() {
	return configuringGraphLevel > 0;
}
function withGraphConfiguring(fn) {
	configuringGraphLevel++;
	try {
		return fn();
	} finally {
		configuringGraphLevel--;
	}
}
// src/scripts/altDropHint.ts
var SHOWN_COUNT_KEY = "Comfy.AltDropHint.ShownCount";
var MAX_SHOWS = 3;
var HINT_DURATION_MS = 6e3;
var HINT_TOAST_ID = createToastId();
var sessionCount = 0;
function shownCount() {
	const stored = Number(safeLocalStorage.getItem(SHOWN_COUNT_KEY));
	return Math.max(Number.isFinite(stored) ? stored : 0, sessionCount);
}
function recordCount(count) {
	sessionCount = count;
	safeLocalStorage.setItem(SHOWN_COUNT_KEY, String(count));
}
/**
* Tells the user once in a while that Alt-drop adds a dropped media file as a
* Load node, after a drop opened the file's embedded workflow instead.
*/
function showAltDropHint() {
	const count = shownCount();
	if (count >= MAX_SHOWS) return;
	recordCount(count + 1);
	useToast().info(t("toastMessages.altDropHint"), {
		id: HINT_TOAST_ID,
		duration: HINT_DURATION_MS
	});
}
/** The user already knows Alt-drop, so the hint is never shown again. */
function markAltDropUsed() {
	recordCount(MAX_SHOWS);
}
window.comfyAPI = window.comfyAPI || {};
window.comfyAPI.altDropHint = window.comfyAPI.altDropHint || {};
window.comfyAPI.altDropHint.showAltDropHint = showAltDropHint;
window.comfyAPI.altDropHint.markAltDropUsed = markAltDropUsed;
// src/platform/telemetry/perf/bootstrapTracer.ts
var bootstrapTracer = {
	_spans: /* @__PURE__ */ new Map(),
	_timings: [],
	_completed: false,
	_outcome: void 0,
	_timeoutReported: false,
	_watchdog: void 0,
	_hidden: {
		_hiddenMs: 0,
		_hiddenSince: void 0,
		_listening: void 0,
		_record: (_a0, _a1, ..._aRest) => void 0,
		stop: (..._aRest) => void 0,
		hiddenMsUntil: (_a0, ..._aRest) => 0
	},
	_failurePhases: /* @__PURE__ */ new Map(),
	startPhase: (_a0, ..._aRest) => ({ stop: (..._aRest) => 0 }),
	_stopPhase: (_a0, ..._aRest) => 0,
	settle: async (_a0, _a1, ..._aRest) => await _a1(),
	noteFailure: (_a0, _a1, ..._aRest) => void 0,
	recordSinceTimeOrigin: (_a0, ..._aRest) => void 0,
	milestone: (_a0, ..._aRest) => void 0,
	_publishRumTiming: (_a0, ..._aRest) => void 0,
	summary: (..._aRest) => [],
	outcome: "pending",
	complete: (_a0, _a1, ..._aRest) => void 0,
	_failureCause: (_a0, ..._aRest) => ({
		failure_phase: void 0,
		failure_error: void 0
	}),
	armWatchdog: (_a0, ..._aRest) => void 0,
	suspendWatchdog: (..._aRest) => void 0,
	resumeWatchdog: (..._aRest) => void 0,
	_report: (_a0, _a1, _a2, ..._aRest) => void 0,
	_logSummary: (_a0, _a1, ..._aRest) => void 0
};
// src/platform/telemetry/utils/groupMissingNodesByPack.ts
var groupMissingNodesByPack = (_a0, ..._aRest) => [];
// src/platform/workflow/core/utils/restoreDynamicGroupInputs.ts
function restoreDynamicGroupInputs(node, inputs) {
	const definition = useNodeDefStore().fromLGraphNode(node);
	const names = /* @__PURE__ */ new Map();
	const restoredCombos = /* @__PURE__ */ new Set();
	const groups = [];
	function restore(specs, prefix = "") {
		for (const [key, spec] of Object.entries({
			...specs.required,
			...specs.optional
		})) {
			const name = `${prefix}${key}`;
			const controller = node.widgets?.find((widget) => widget.name === name);
			if (!controller) continue;
			const combo = zDynamicComboInputSpec.safeParse(spec).data;
			if (combo) {
				const selected = combo[1].options.find((option) => option.key === inputs[name]);
				if (selected) {
					controller.value = selected.key;
					controller.callback?.(selected.key);
					restoredCombos.add(name);
					restore(selected.inputs, `${name}.`);
				}
				continue;
			}
			const group = zDynamicGroupInputSpec.safeParse(spec).data;
			if (!group) continue;
			groups.push(name);
			restoreRows(name, {
				...group[1].template.required,
				...group[1].template.optional
			}, controller);
		}
	}
	function restoreRows(name, fields, controller) {
		const rows = /* @__PURE__ */ new Map();
		for (const input of Object.keys(inputs)) {
			if (!input.startsWith(`${name}.`)) continue;
			const suffix = input.slice(name.length + 1);
			const separator = suffix.indexOf(".");
			if (separator === -1) continue;
			const index = suffix.slice(0, separator);
			const field = suffix.slice(separator + 1);
			if (!/^(0|[1-9][0-9]*)$/.test(index) || !Object.hasOwn(fields, field)) continue;
			if (!rows.has(index)) rows.set(index, rows.size);
			names.set(input, `${name}.${rows.get(index)}.${field}`);
		}
		controller.value = rows.size;
	}
	if (definition) restore(definition.input);
	return Object.fromEntries(Object.entries(inputs).filter(([name]) => !restoredCombos.has(name) && (names.has(name) || !groups.some((group) => name === group || name.startsWith(`${group}.`)))).map(([name, value]) => [names.get(name) ?? name, value]));
}
// src/utils/linkFixer.ts
function isLiveGraph(graph) {
	return "getNodeById" in graph;
}
function getNodeById(graph, id) {
	if (isLiveGraph(graph)) {
		const parsedNodeId = parseNodeId(id);
		return parsedNodeId ? graph.getNodeById(parsedNodeId) : null;
	}
	return graph.nodes.find((node) => node.id == id);
}
function outputLinkIdsOf(node, slot) {
	const slotData = node.outputs?.[slot];
	if (!slotData) return void 0;
	if (!(slotData instanceof NodeOutputSlot)) return slotData.links ?? void 0;
	const { graph, id } = slotData.node;
	if (!graph) return void 0;
	const ids = outputLinkIds(graph, id, slot);
	return ids.length ? ids : void 0;
}
function extendLink(link) {
	return {
		link,
		id: link[0],
		origin_id: link[1],
		origin_slot: link[2],
		target_id: link[3],
		target_slot: link[4],
		type: link[5]
	};
}
/**
* Takes a ISerialisedGraph or live LGraph and inspects the links and nodes to ensure the linking
* makes logical sense. Can apply fixes when passed the `fix` argument as true.
*
* Note that fixes are a best-effort attempt. Seems to get it correct in most cases, but there is a
* chance it correct an anomaly that results in placing an incorrect link (say, if there were two
* links in the data). Users should take care to not overwrite work until manually checking the
* result.
*/
function fixBadLinks(graph, options = {}) {
	const { fix = false, silent = false, logger: _logger = console } = options;
	const logger = { log: (...args) => {
		if (!silent) _logger.log(...args);
	} };
	const patchedNodeSlots = {};
	const data = {
		patchedNodes: [],
		deletedLinks: []
	};
	/**
	* Internal patch node. We keep track of changes in patchedNodeSlots in case we're in a dry run.
	*/
	function patchNodeSlot(node, ioDir, slot, linkId, op) {
		const patchedNode = patchedNodeSlots[node.id] ?? {};
		patchedNodeSlots[node.id] = patchedNode;
		if (ioDir == 0) {
			patchedNode["inputs"] = patchedNode["inputs"] || {};
			if (patchedNode["inputs"][slot] !== void 0) {
				logger.log(` > Already set ${node.id}.inputs[${slot}] to ${patchedNode["inputs"][slot]} Skipping.`);
				return false;
			}
			const linkIdToSet = op === "REMOVE" ? null : linkId;
			const inputSlot = node.inputs?.[slot];
			if (fix && !inputSlot) {
				logger.log(` > Cannot patch ${node.id}.inputs[${slot}] because the input slot is missing.`);
				return false;
			}
			patchedNode["inputs"][slot] = linkIdToSet;
			if (fix && !(inputSlot instanceof NodeInputSlot)) {
				const writable = inputSlot;
				writable.link = linkIdToSet;
			}
		} else {
			patchedNode["outputs"] = patchedNode["outputs"] || {};
			patchedNode["outputs"][slot] = patchedNode["outputs"][slot] || {
				links: [...outputLinkIdsOf(node, slot) ?? []],
				changes: {}
			};
			if (patchedNode["outputs"][slot]["changes"][linkId] !== void 0) {
				logger.log(` > Already set ${node.id}.outputs[${slot}] to ${patchedNode["inputs"][slot]}! Skipping.`);
				return false;
			}
			patchedNode["outputs"][slot]["changes"][linkId] = op;
			if (op === "ADD") {
				if (patchedNode["outputs"][slot]["links"].indexOf(linkId) !== -1) {
					logger.log(` > Hmmm.. asked to add ${linkId} but it is already in list...`);
					return false;
				}
				patchedNode["outputs"][slot]["links"].push(linkId);
				if (fix && !(node.outputs?.[slot] instanceof NodeOutputSlot)) {
					node.outputs = node.outputs || [];
					const writable = node.outputs[slot] ??= {};
					writable.links = writable.links || [];
					writable.links.push(linkId);
				}
			} else {
				const linkIdIndex = patchedNode["outputs"][slot]["links"].indexOf(linkId);
				if (linkIdIndex === -1) {
					logger.log(` > Hmmm.. asked to remove ${linkId} but it doesn't exist...`);
					return false;
				}
				patchedNode["outputs"][slot]["links"].splice(linkIdIndex, 1);
				if (fix && !(node.outputs?.[slot] instanceof NodeOutputSlot)) (node.outputs?.[slot]).links?.splice(linkIdIndex, 1);
			}
		}
		data.patchedNodes.push(node);
		return true;
	}
	/**
	* Internal to check if a node (or patched data) has a linkId.
	*/
	function nodeHasLinkId(node, ioDir, slot, linkId) {
		let has;
		const patchedNode = patchedNodeSlots[node.id];
		if (ioDir === 0) {
			const nodeHasIt = node.inputs?.[slot]?.link === linkId;
			if (patchedNode?.inputs) {
				const patchedHasIt = patchedNode.inputs[slot] === linkId;
				if (fix && nodeHasIt !== patchedHasIt) throw Error("Error. Expected node to match patched data.");
				has = patchedHasIt;
			} else has = nodeHasIt;
		} else {
			const nodeHasIt = outputLinkIdsOf(node, slot)?.includes(toLinkId(linkId));
			const patchedOutput = patchedNode?.outputs?.[slot];
			if (patchedOutput?.changes[linkId]) {
				const patchedHasIt = patchedOutput.links.includes(linkId);
				if (fix && nodeHasIt !== patchedHasIt) throw Error("Error. Expected node to match patched data.");
				has = patchedHasIt;
			} else has = !!nodeHasIt;
		}
		return has;
	}
	/**
	* Internal to check if a node (or patched data) has a linkId.
	*/
	function nodeHasAnyLink(node, ioDir, slot) {
		let hasAny;
		const patchedNode = patchedNodeSlots[node.id];
		if (ioDir === 0) {
			const nodeHasAny = node.inputs?.[slot]?.link != null;
			if (patchedNode?.inputs) {
				const patchedHasAny = patchedNode.inputs[slot] != null;
				if (fix && nodeHasAny !== patchedHasAny) throw Error("Error. Expected node to match patched data.");
				hasAny = patchedHasAny;
			} else hasAny = nodeHasAny;
		} else {
			const nodeHasAny = outputLinkIdsOf(node, slot)?.length;
			const patchedOutput = patchedNode?.outputs?.[slot];
			if (patchedOutput?.changes) {
				const patchedHasAny = patchedOutput.links.length;
				if (fix && nodeHasAny !== patchedHasAny) throw Error("Error. Expected node to match patched data.");
				hasAny = !!patchedHasAny;
			} else hasAny = !!nodeHasAny;
		}
		return hasAny;
	}
	const linksReverse = [...isLiveGraph(graph) ? Array.from(graph.links.values()) : graph.links];
	linksReverse.reverse();
	for (const l of linksReverse) {
		if (!l) continue;
		const link = !Array.isArray(l) ? l : extendLink(l);
		const originNode = getNodeById(graph, link.origin_id);
		const originHasLink = () => nodeHasLinkId(originNode, 1, link.origin_slot, link.id);
		const patchOrigin = (op, id = link.id) => patchNodeSlot(originNode, 1, link.origin_slot, id, op);
		const targetNode = getNodeById(graph, link.target_id);
		const targetHasLink = () => nodeHasLinkId(targetNode, 0, link.target_slot, link.id);
		const targetHasAnyLink = () => nodeHasAnyLink(targetNode, 0, link.target_slot);
		const patchTarget = (op, id = link.id) => patchNodeSlot(targetNode, 0, link.target_slot, id, op);
		const originLog = `origin(${link.origin_id}).outputs[${link.origin_slot}].links`;
		const targetLog = `target(${link.target_id}).inputs[${link.target_slot}].link`;
		if (!originNode || !targetNode) {
			if (!originNode && !targetNode) logger.log(`Link ${link.id} is invalid, both origin ${link.origin_id} and target ${link.target_id} do not exist`);
			else if (!originNode) {
				logger.log(`Link ${link.id} is funky... origin ${link.origin_id} does not exist, but target ${link.target_id} does.`);
				if (targetHasLink()) {
					logger.log(` > [PATCH] ${targetLog} does have link, will remove the inputs' link first.`);
					patchTarget("REMOVE", -1);
				}
			} else if (!targetNode) {
				logger.log(`Link ${link.id} is funky... target ${link.target_id} does not exist, but origin ${link.origin_id} does.`);
				if (originHasLink()) {
					logger.log(` > [PATCH] Origin's links' has ${link.id}; will remove the link first.`);
					patchOrigin("REMOVE");
				}
			}
			continue;
		}
		if (targetHasLink() || originHasLink()) {
			if (!originHasLink()) {
				logger.log(`${link.id} is funky... ${originLog} does NOT contain it, but ${targetLog} does.`);
				logger.log(` > [PATCH] Attempt a fix by adding this ${link.id} to ${originLog}.`);
				patchOrigin("ADD");
			} else if (!targetHasLink()) {
				logger.log(`${link.id} is funky... ${targetLog} is NOT correct (is ${targetNode.inputs?.[link.target_slot]?.link}), but ${originLog} contains it`);
				if (!targetHasAnyLink()) {
					logger.log(` > [PATCH] ${targetLog} is not defined, will set to ${link.id}.`);
					if (!patchTarget("ADD")) {
						logger.log(` > [PATCH] Nvm, ${targetLog} already patched. Removing ${link.id} from ${originLog}.`);
						patchOrigin("REMOVE");
					}
				} else {
					logger.log(` > [PATCH] ${targetLog} is defined, removing ${link.id} from ${originLog}.`);
					patchOrigin("REMOVE");
				}
			}
		}
	}
	for (const l of linksReverse) {
		if (!l) continue;
		const link = !Array.isArray(l) ? l : extendLink(l);
		const originNode = getNodeById(graph, link.origin_id);
		const targetNode = getNodeById(graph, link.target_id);
		if ((!originNode || !nodeHasLinkId(originNode, 1, link.origin_slot, link.id)) && (!targetNode || !nodeHasLinkId(targetNode, 0, link.target_slot, link.id))) {
			logger.log(`${link.id} is def invalid; BOTH origin node ${link.origin_id} ${!originNode ? "is removed" : `doesn't have ${link.id}`} and ${link.origin_id} target node ${!targetNode ? "is removed" : `doesn't have ${link.id}`}.`);
			data.deletedLinks.push(link.id);
			continue;
		}
	}
	if (fix) {
		for (let i = data.deletedLinks.length - 1; i >= 0; i--) {
			logger.log(`Deleting link #${data.deletedLinks[i]}.`);
			if (isLiveGraph(graph)) graph._removeLink(toLinkId(data.deletedLinks[i]));
			else {
				const links = graph.links;
				const idx = links.findIndex((l) => l != null && (l[0] === data.deletedLinks[i] || "id" in l && l.id === data.deletedLinks[i]));
				if (idx === -1) logger.log(`INDEX NOT FOUND for #${data.deletedLinks[i]}`);
				logger.log(`splicing ${idx} from links`);
				links.splice(idx, 1);
			}
		}
		if (!isLiveGraph(graph)) graph.links = graph.links.filter((link) => link !== null);
	}
	if (!data.patchedNodes.length && !data.deletedLinks.length) return {
		hasBadLinks: false,
		fixed: false,
		graph,
		patched: data.patchedNodes.length,
		deleted: data.deletedLinks.length
	};
	logger.log(`${fix ? "Made" : "Would make"} ${data.patchedNodes.length || "no"} node link patches, and ${data.deletedLinks.length || "no"} stale link removals.`);
	const hasChanges = !!(data.patchedNodes.length || data.deletedLinks.length);
	let hasBadLinks = hasChanges;
	if (fix) hasBadLinks = fixBadLinks(graph, {
		fix: false,
		silent: true
	}).hasBadLinks;
	return {
		hasBadLinks,
		fixed: fix && hasChanges && !hasBadLinks,
		graph,
		patched: data.patchedNodes.length,
		deleted: data.deletedLinks.length
	};
}
// src/platform/workflow/validation/composables/useWorkflowValidation.ts
function useWorkflowValidation() {
	const toast = useToast();
	function tryFixLinks(graphData, options = {}) {
		const { silent = false } = options;
		const logs = [];
		const linkValidation = fixBadLinks(graphData, {
			fix: true,
			silent,
			logger: { log: (...args) => {
				logs.push(args.join(" "));
			} }
		});
		if (!silent && logs.length > 0) toast.warning(t("toastMessages.workflowValidationTitle"), { description: logs.join("\n") });
		if (linkValidation.fixed) {
			if (!silent) toast.success(t("toastMessages.workflowLinksFixedTitle"), { description: t("toastMessages.workflowLinksFixed", {
				patched: linkValidation.patched,
				deleted: linkValidation.deleted
			}) });
		}
		return linkValidation.graph;
	}
	/**
	* Validates a workflow, including link validation and schema validation
	*/
	async function validateWorkflow(graphData, options = {}) {
		const { silent = false } = options;
		let validatedData = null;
		const validatedGraphData = await validateComfyWorkflow(graphData, (err) => {
			if (!silent) toast.warning(err);
		});
		if (validatedGraphData) try {
			validatedData = tryFixLinks(validatedGraphData, { silent });
		} catch (err) {
			console.error(err);
		}
		return { graphData: validatedData };
	}
	return { validateWorkflow };
}
// src/scripts/rootGraphDomWidgets.ts
function domWidgetsOf(node) {
	return (node.widgets ?? []).filter((w) => w instanceof DOMWidgetImpl || w instanceof ComponentWidgetImpl);
}
function registerDomWidgets(graph) {
	const store = useDomWidgetStore();
	forEachNode(graph, (node) => {
		for (const widget of domWidgetsOf(node)) store.registerWidget(widget);
	});
}
function unregisterDomWidgets(graph) {
	const store = useDomWidgetStore();
	forEachNode(graph, (node) => {
		for (const widget of domWidgetsOf(node)) store.unregisterWidget(widget.id);
	});
}
window.comfyAPI = window.comfyAPI || {};
window.comfyAPI.rootGraphDomWidgets = window.comfyAPI.rootGraphDomWidgets || {};
window.comfyAPI.rootGraphDomWidgets.registerDomWidgets = registerDomWidgets;
window.comfyAPI.rootGraphDomWidgets.unregisterDomWidgets = unregisterDomWidgets;
// src/platform/queue/stores/jobModelDownloadStore.ts
var zModelDownloadMessage = zModelDownloadData.pick({
	status: true,
	name: true,
	index: true,
	count: true,
	bytes_downloaded: true,
	bytes_total: true,
	progress: true,
	prompt_id: true
});
/**
* Model downloads of queued Cloud jobs, by job id, from `model_download`
* events; a job's entry ends when its file stops downloading, or the job
* starts running or ends.
*/
var useJobModelDownloadStore = defineStore("jobModelDownload", () => {
	const downloads = shallowRef(/* @__PURE__ */ new Map());
	let reportedMalformed = false;
	function update(jobId, download) {
		if (!download && !downloads.value.has(jobId)) return;
		const next = new Map(downloads.value);
		if (download) next.set(jobId, download);
		else next.delete(jobId);
		downloads.value = next;
	}
	function handleModelDownload(event) {
		const parsed = zModelDownloadMessage.safeParse(event.detail);
		if (!parsed.success) {
			if (!reportedMalformed) {
				reportedMalformed = true;
				reportError(parsed.error, {
					surface: "platform",
					errorType: "error_parsing_model_download_message",
					level: "warning"
				});
			}
			return;
		}
		const message = parsed.data;
		update(message.prompt_id, message.status === "downloading" ? {
			name: message.name,
			index: message.index,
			count: message.count,
			bytesDownloaded: message.bytes_downloaded,
			bytesTotal: message.bytes_total,
			progress: message.progress
		} : void 0);
	}
	function handleJobMoved(event) {
		update(event.detail.prompt_id, void 0);
	}
	api.addEventListener("model_download", handleModelDownload);
	api.addEventListener("execution_start", handleJobMoved);
	api.addEventListener("progress", handleJobMoved);
	api.addEventListener("progress_state", handleJobMoved);
	api.addEventListener("execution_success", handleJobMoved);
	api.addEventListener("execution_error", handleJobMoved);
	api.addEventListener("execution_interrupted", handleJobMoved);
	function downloadFor(jobId) {
		return downloads.value.get(jobId);
	}
	function reconcileActiveJobs(activeJobIds) {
		const ended = [...downloads.value.keys()].filter((jobId) => !activeJobIds.has(jobId));
		if (!ended.length) return;
		const next = new Map(downloads.value);
		for (const jobId of ended) next.delete(jobId);
		downloads.value = next;
	}
	return {
		downloadFor,
		reconcileActiveJobs
	};
});
// src/services/subgraphService.ts
var useSubgraphService = () => {
	const nodeDefStore = useNodeDefStore();
	/** Loads a single subgraph definition and registers it with the node def store */
	function registerLitegraphNode(nodeDef, subgraph, exportedSubgraph) {
		const instanceData = {
			id: -1,
			type: exportedSubgraph.id,
			pos: [0, 0],
			size: [100, 100],
			inputs: [],
			outputs: [],
			flags: {},
			order: 0,
			mode: 0
		};
		useLitegraphService().registerSubgraphNodeDef(nodeDef, subgraph, instanceData);
	}
	function createNodeDef(exportedSubgraph) {
		const { id, name } = exportedSubgraph;
		const nodeDef = {
			input: { required: {} },
			output: [],
			output_is_list: [],
			output_name: [],
			output_tooltips: [],
			name: id,
			display_name: name,
			description: exportedSubgraph.description || `Subgraph node for ${name}`,
			category: "subgraph",
			output_node: false,
			python_module: "nodes"
		};
		nodeDefStore.addNodeDef(nodeDef);
		return nodeDef;
	}
	/** Loads all exported subgraph definitions from workflow into `graph`. */
	function loadSubgraphs(graphData, graph) {
		const subgraphs = graphData.definitions?.subgraphs;
		if (!subgraphs) return;
		const normalized = normalizeSubgraphDefinitionIds(subgraphs, graphData.nodes);
		graphData.definitions.subgraphs = normalized.subgraphs;
		if (normalized.rootNodes) graphData.nodes = normalized.rootNodes;
		const exportedSubgraphs = normalized.subgraphs;
		const missingSubgraphs = exportedSubgraphs.filter(({ id }) => !graph.subgraphs.has(id));
		const createdSubgraphs = graph.createSubgraphs(missingSubgraphs);
		const loadedSubgraphs = new Map(graph.subgraphs);
		for (const [index, data] of missingSubgraphs.entries()) loadedSubgraphs.set(data.id, createdSubgraphs[index]);
		for (const subgraphData of exportedSubgraphs) {
			const subgraph = loadedSubgraphs.get(subgraphData.id);
			if (!subgraph) continue;
			registerNewSubgraph(subgraph, subgraphData);
		}
	}
	/** Registers a new subgraph (e.g. user converted from nodes) */
	function registerNewSubgraph(subgraph, exportedSubgraph) {
		registerLitegraphNode(createNodeDef(exportedSubgraph), subgraph, exportedSubgraph);
	}
	return {
		loadSubgraphs,
		registerNewSubgraph
	};
};
// src/renderer/core/canvas/interaction/canvasInteractionMode.ts
function createCanvasInteractionMode() {
	const canvasStore = useCanvasStore();
	return { isSelectOnly: () => canvasStore.isPickingNodes };
}
// src/utils/executionUtil.ts
function isExportedWidgetValueWrapper(value) {
	return typeof value === "object" && value !== null && !Array.isArray(value) && "__value__" in value;
}
/**
* Inverse of the wrapping applied during Export (API). Curve values carry a
* type marker and may be objects; untyped wrappers are reserved for arrays so
* ordinary objects containing a `__value__` property pass through unchanged.
*/
function unwrapExportedWidgetValue(value) {
	if (isExportedWidgetValueWrapper(value) && (value.__type__ === "CURVE" || Array.isArray(value.__value__))) return value.__value__;
	return value;
}
/**
* Converts the current graph workflow for sending to the API.
* @note Node widgets are updated before serialization to prepare queueing.
*
* @param graph The graph to convert.
* @param options The options for the conversion.
*  - `sortNodes`: Whether to sort the nodes by execution order.
* @returns The workflow and node links
*/
var graphToPrompt = async (graph, options = {}) => {
	const { sortNodes = false } = options;
	for (const node of graph.computeExecutionOrder(false)) {
		const innerNodes = node.getInnerNodes ? node.getInnerNodes(/* @__PURE__ */ new Map()) : [node];
		for (const innerNode of innerNodes) if (innerNode.isVirtualNode) innerNode.applyToGraph?.();
	}
	const workflow = graph.serialize({ sortNodes });
	for (const node of workflow.nodes) {
		for (const slot of node.inputs ?? []) delete slot.localized_name;
		for (const slot of node.outputs ?? []) delete slot.localized_name;
	}
	compressWidgetInputSlots(workflow);
	workflow.extra ??= {};
	workflow.extra.frontendVersion = "1.62.0";
	const nodeDtoMap = /* @__PURE__ */ new Map();
	for (const node of graph.computeExecutionOrder(false)) {
		const dto = new ExecutableNodeDTO(node, [], nodeDtoMap);
		nodeDtoMap.set(dto.id, dto);
		if (node.mode === LGraphEventMode.NEVER || node.mode === LGraphEventMode.BYPASS) continue;
		for (const innerNode of dto.getInnerNodes()) nodeDtoMap.set(innerNode.id, innerNode);
	}
	const output = {};
	for (const node of nodeDtoMap.values()) {
		if (node.isVirtualNode || node.mode === LGraphEventMode.NEVER || node.mode === LGraphEventMode.BYPASS) continue;
		const inputs = {};
		const { widgets } = node;
		if (widgets) for (const [i, widget] of widgets.entries()) {
			if (!widget.name || widget.options.serialize === false) continue;
			const widgetValue = widget.serializeValue ? await widget.serializeValue(node, i) : widget.value;
			inputs[widget.name] = widget.type === "curve" && widgetValue != null ? {
				__type__: "CURVE",
				__value__: widgetValue
			} : Array.isArray(widgetValue) ? { __value__: widgetValue } : widgetValue;
		}
		for (const [i, input] of node.inputs.entries()) {
			const resolvedInput = node.resolveInput(i);
			if (!resolvedInput) continue;
			if (resolvedInput.widgetInfo) {
				const { value } = resolvedInput.widgetInfo;
				inputs[input.name] = Array.isArray(value) ? { __value__: value } : value;
				continue;
			}
			inputs[input.name] = [resolvedInput.origin_id, resolvedInput.origin_slot];
		}
		const cnrId = zNodePackMetadata.shape.cnr_id.safeParse(node.properties.cnr_id).data;
		const auxId = zNodePackMetadata.shape.aux_id.safeParse(node.properties.aux_id).data;
		const packVersion = zNodePackMetadata.shape.ver.safeParse(node.properties.ver).data;
		output[node.id] = {
			inputs,
			class_type: node.comfyClass,
			_meta: {
				title: node.title,
				...cnrId && { cnr_id: cnrId },
				...auxId && { aux_id: auxId },
				...packVersion && { ver: packVersion }
			}
		};
	}
	for (const { inputs } of Object.values(output)) for (const [i, input] of Object.entries(inputs)) if (Array.isArray(input) && input.length === 2 && !Object.hasOwn(output, input[0])) delete inputs[i];
	return {
		workflow,
		output
	};
};
// src/utils/jsonUtil.ts
function parseJsonWithNonFinite(text) {
	try {
		return JSON.parse(text);
	} catch {
		return JSON.parse(replaceNonFiniteTokens(text));
	}
}
var NON_FINITE_TOKEN = /(?<![\w.-])(?:-?Infinity|NaN)(?![\w.])/y;
function replaceNonFiniteTokens(text) {
	const parts = [];
	let inString = false;
	let segmentStart = 0;
	for (let index = 0; index < text.length; index++) {
		const char = text[index];
		if (inString && char === "\\") {
			index++;
			continue;
		}
		if (char === "\"") {
			inString = !inString;
			continue;
		}
		if (inString) continue;
		NON_FINITE_TOKEN.lastIndex = index;
		if (!NON_FINITE_TOKEN.test(text)) continue;
		parts.push(text.slice(segmentStart, index), "null");
		segmentStart = NON_FINITE_TOKEN.lastIndex;
		index = segmentStart - 1;
	}
	if (!parts.length) return text;
	console.warn("JSON contained non-finite numeric tokens (NaN/Infinity); they were replaced with null.");
	parts.push(text.slice(segmentStart));
	return parts.join("");
}
// src/platform/workspace/composables/waitForDeploymentPick.ts
var couldBootOnDeployment = (..._aRest) => false;
var waitForDeploymentPick = async (_a0, ..._aRest) => false;
/**
* `releaseModelOptions` on Comfy Cloud unless this page is known to boot on
* Comfy Cloud's own models (`couldBootOnDeployment`), undefined elsewhere
* so a scan never waits on the listing.
*/
function cloudReleaseModelOptions() {}
// src/platform/workflowErrors/missingModel/missingModelPipeline.ts
function endOnAbort(work, signal) {
	const aborted = new Promise((resolve) => {
		if (signal.aborted) resolve();
		else signal.addEventListener("abort", () => resolve(), { once: true });
	});
	return Promise.race([work, aborted]);
}
function cacheModelCandidates(wf, confirmed) {
	if (!wf) return;
	updatePendingWarnings(wf, { missingModelCandidates: confirmed });
}
function clearMissingModels(wf, silent) {
	useExecutionErrorStore().surfaceMissingModels([], { silent });
	cacheModelCandidates(wf, []);
}
function hasDownloadMetadata(candidate) {
	return !!candidate.url && !!candidate.directory;
}
function toModelFile(candidate) {
	return {
		name: candidate.name,
		url: candidate.url,
		directory: candidate.directory,
		hash: candidate.hash,
		hash_type: candidate.hashType
	};
}
function getCurrentMissingModelMetadata(missingModelStore) {
	return missingModelStore.missingModelCandidates?.filter(hasDownloadMetadata).map(toModelFile) ?? [];
}
async function runMissingModelPipeline(options) {
	const { missingModelStore } = options;
	const controller = missingModelStore.createVerificationAbortController();
	const run = scanAndVerify(controller, options);
	const endScan = () => missingModelStore.endScan(controller);
	run.then(({ surfaced }) => surfaced).then(endScan, endScan);
	return run;
}
async function scanAndVerify(controller, { graph, graphData, missingModelStore, missingNodeTypes, silent = false, onVerified }) {
	const getDirectory = (nodeType) => useModelToNodeStore().getCategoryForNodeType(nodeType);
	const isAssetBrowserWidget = assetService.shouldUseWidgetAssetPicker;
	const enrichedCandidates = enrichWithEmbeddedMetadata(scanAllModelCandidates(graph, isAssetBrowserWidget, getDirectory, void 0), graphData).filter((c) => isCandidateScopeActive(graph, c));
	const confirmedCandidates = enrichedCandidates.filter((c) => c.isMissing === true);
	const hasDeferredCandidates = enrichedCandidates.some(hasPendingVerification);
	const missingModels = confirmedCandidates.filter(hasDownloadMetadata).map(toModelFile);
	const activeWf = useWorkspaceStore().workflow.activeWorkflow;
	updatePendingWarnings(activeWf, {
		...missingNodeTypes ? { missingNodeTypes } : {},
		missingModelCandidates: confirmedCandidates
	});
	if (!enrichedCandidates.length) {
		clearMissingModels(activeWf, silent);
		onVerified?.([]);
		return {
			missingModels,
			confirmedCandidates,
			surfaced: Promise.resolve()
		};
	}
	const isStillSelected = (candidate) => {
		if (candidate.nodeId == null) return true;
		return (getNodeByExecutionId(graph, String(candidate.nodeId))?.widgets?.find((w) => w.name === candidate.widgetName))?.value === candidate.name;
	};
	const surfaceActiveCandidates = () => {
		const confirmed = enrichedCandidates.filter((c) => isMissingCandidateActive(graph, c) && isStillSelected(c));
		useExecutionErrorStore().surfaceMissingModels(confirmed, { silent });
		cacheModelCandidates(activeWf, confirmed);
		onVerified?.(enrichedCandidates.filter((c) => isCandidateScopeActive(graph, c) && isStillSelected(c)));
	};
	const reportVerificationFailure = (err) => {
		if (controller.signal.aborted) return;
		console.warn("[Missing Model Pipeline] Missing model verification failed:", err);
		reportError(err, {
			surface: "assets",
			errorType: "missing_model_verification_failed"
		});
		useToast().warning(st("toastMessages.missingModelVerificationFailed", "Failed to verify missing models. Some models may not be shown in the Issues tab."), { duration: 5e3 });
	};
	if (!confirmedCandidates.length && !hasDeferredCandidates) {
		surfaceActiveCandidates();
		return {
			missingModels,
			confirmedCandidates,
			surfaced: Promise.resolve()
		};
	}
	return {
		missingModels,
		confirmedCandidates,
		surfaced: endOnAbort((hasDeferredCandidates ? verifyAssetSupportedCandidates(enrichedCandidates, controller.signal) : Promise.resolve()).then(async () => {
			if (controller.signal.aborted) return;
			if (!enrichedCandidates.some((c) => isMissingCandidateActive(graph, c))) {
				surfaceActiveCandidates();
				return;
			}
			const verifiedDownloadableCandidates = enrichedCandidates.filter((c) => c.isMissing === true).filter(hasDownloadMetadata);
			const missingModelMetadata = __vitePreload(() => import("./missingModelMetadata-c8F_sdD2.js"), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23]), import.meta.url);
			Promise.allSettled(verifiedDownloadableCandidates.map(async (c) => {
				const { fetchAndStoreModelMetadata } = await missingModelMetadata;
				await fetchAndStoreModelMetadata(c.url, missingModelStore, controller.signal);
			}));
			await api.getFolderPaths({ signal: controller.signal }).then((paths) => {
				if (controller.signal.aborted) return;
				missingModelStore.setFolderPaths(paths);
			}).catch((err) => {
				if (controller.signal.aborted) return;
				console.warn("[Missing Model Pipeline] Failed to fetch folder paths:", err);
			}).finally(() => {
				if (controller.signal.aborted) return;
				surfaceActiveCandidates();
			});
		}).catch(reportVerificationFailure), controller.signal)
	};
}
async function refreshMissingModelPipeline({ graph, reloadNodeDefs, missingModelStore, silent = true }) {
	await reloadNodeDefs?.();
	await missingModelStore.untilScanEnds();
	const scannedGraph = graph ?? useApp().rootGraph;
	const graphData = scannedGraph.serialize();
	const activeWorkflowState = useWorkspaceStore().workflow.activeWorkflow?.activeState;
	const currentModelMetadata = getCurrentMissingModelMetadata(missingModelStore);
	const models = activeWorkflowState?.models?.length ? activeWorkflowState.models : currentModelMetadata;
	return runMissingModelPipeline({
		graph: scannedGraph,
		graphData: models.length ? {
			...graphData,
			models
		} : graphData,
		missingModelStore,
		silent
	});
}
// src/platform/workflowErrors/missingMedia/missingMediaScan.ts
function isComboWidget(widget) {
	return widget.type === "combo";
}
/** The widget a user can actually edit. */
function isEditableValueOwner(node, widget) {
	const input = node.getSlotFromWidget(widget);
	if (input?.link != null) return false;
	if (!node.isSubgraphNode()) return true;
	return !!input?.widgetId && hasActivePromotedWidgetConsumer(node, input.name);
}
function mediaTypeFromSpec(spec) {
	if (!spec || !isComboInputSpec(spec)) return void 0;
	if (spec.video_upload) return "video";
	if (spec.image_upload || spec.animated_image_upload) return "image";
	if (spec.audio_upload) return "audio";
}
/**
* Scan combo widgets on media nodes for file values that may be missing.
*
* With the asset API enabled, `isMissing` is left `undefined` so
* `verifyMediaCandidates` resolves it against the asset listing on every
* backend. Without it, `isMissing` is resolved immediately from widget
* options unless an output annotation needs generated-history verification.
*/
function scanAllMediaCandidates(rootGraph) {
	const allNodes = collectAllNodes(rootGraph);
	const candidates = [];
	for (const node of allNodes) {
		if (!node.widgets?.length) continue;
		if (node.mode === LGraphEventMode.NEVER || node.mode === LGraphEventMode.BYPASS) continue;
		candidates.push(...scanNodeMediaCandidates(rootGraph, node));
	}
	return candidates;
}
function resolveMediaMissingState(widget, value) {
	if (useFeatureFlags().flags.assetsEnabled) return void 0;
	const options = resolveComboValues(widget);
	const { filepath, rootFolder } = parseAnnotatedPath(value);
	if (rootFolder !== "input") return options.includes(value) ? false : void 0;
	if (options.includes(value) || options.includes(filepath)) return false;
	return filepath.includes("/") ? void 0 : true;
}
/** Scan media; includeTemp is only for known deletions, not verification. */
function scanNodeMediaCandidates(rootGraph, node, { includeTemp = false } = {}) {
	if (!node.widgets?.length) return [];
	const executionId = getExecutionIdByNode(rootGraph, node);
	if (!executionId) return [];
	if (node.isUploading) return [];
	const nodeDefStore = useNodeDefStore();
	const candidates = [];
	for (const widget of node.widgets) {
		if (!isComboWidget(widget)) continue;
		const mediaType = mediaTypeFromSpec(nodeDefStore.getInputSpecForWidget(node, widget.name));
		if (!mediaType) continue;
		if (!isEditableValueOwner(node, widget)) continue;
		const value = widget.value;
		if (typeof value !== "string" || !value.trim()) continue;
		if (!includeTemp && parseAnnotatedPath(value).rootFolder === "temp") continue;
		const isMissing = resolveMediaMissingState(widget, value);
		const candidate = {
			nodeId: executionId,
			nodeType: (resolvePromotedWidgetSource(rootGraph, node, widget)?.sourceNode ?? node).type,
			widgetName: widget.name,
			mediaType,
			name: value,
			isMissing
		};
		if (node.isSubgraphNode()) {
			const consumers = resolveActivePromotedWidgetConsumers(node, widget.name);
			candidate.promotedSources = buildPromotedWidgetExecutionSources(executionId, consumers);
		}
		candidates.push(candidate);
	}
	return candidates;
}
function isMissingMediaCandidateScopeActive(rootGraph, candidate) {
	if (!rootGraph) return false;
	const executionId = String(candidate.nodeId);
	if (!isExecutionPathActive(rootGraph, executionId)) return false;
	const node = getNodeByExecutionId(rootGraph, executionId);
	if (!node) return false;
	const widget = node.widgets?.find((candidateWidget) => candidateWidget.name === candidate.widgetName);
	if (!widget) return false;
	return widget.value === candidate.name && isEditableValueOwner(node, widget);
}
function isMissingMediaCandidateActive(rootGraph, candidate) {
	return candidate.isMissing === true && isMissingMediaCandidateScopeActive(rootGraph, candidate);
}
/** Resolve pending candidates against the asset store, then a remote hash lookup when assets are enabled. */
async function verifyMediaCandidates(candidates, { signal } = {}) {
	if (signal?.aborted) return;
	const pending = candidates.filter((c) => c.isMissing === void 0);
	const firstRejection = (await Promise.allSettled(Object.entries(groupBy(pending, (p) => p.name)).map(async ([name, candidateGroup]) => {
		const asset = await resolveWidgetValueAsset(name, { signal });
		const isMissing = asset === void 0 ? void 0 : asset === null;
		for (const candidate of candidateGroup) candidate.isMissing = isMissing;
	}))).find((r) => r.status === "rejected");
	if (firstRejection && !signal?.aborted) throw firstRejection.reason;
}
/** Group confirmed-missing candidates by file name into view models. */
function groupCandidatesByName(candidates) {
	const map = /* @__PURE__ */ new Map();
	for (const c of candidates) {
		const existing = map.get(c.name);
		if (existing) existing.referencingNodes.push({
			nodeId: c.nodeId,
			nodeType: c.nodeType,
			widgetName: c.widgetName
		});
		else map.set(c.name, {
			name: c.name,
			mediaType: c.mediaType,
			representative: c,
			referencingNodes: [{
				nodeId: c.nodeId,
				nodeType: c.nodeType,
				widgetName: c.widgetName
			}]
		});
	}
	return Array.from(map.values());
}
/** Group confirmed-missing candidates by media type. */
function groupCandidatesByMediaType(candidates) {
	const grouped = groupBy(candidates, (c) => c.mediaType);
	return [
		"image",
		"video",
		"audio"
	].filter((t) => t in grouped).map((mediaType) => ({
		mediaType,
		items: groupCandidatesByName(grouped[mediaType])
	}));
}
// src/platform/workflowErrors/missingMedia/missingMediaPipeline.ts
function cacheMediaCandidates(wf, confirmed) {
	if (!wf) return;
	updatePendingWarnings(wf, { missingMediaCandidates: confirmed });
}
async function runMissingMediaPipeline({ rootGraph, silent = false, onVerified }) {
	const missingMediaStore = useMissingMediaStore();
	const activeWf = useWorkspaceStore().workflow.activeWorkflow;
	const candidates = scanAllMediaCandidates(rootGraph).filter((candidate) => isMissingMediaCandidateScopeActive(rootGraph, candidate));
	if (!candidates.length) {
		cacheMediaCandidates(activeWf, []);
		onVerified?.([]);
		return;
	}
	if (candidates.some((c) => c.isMissing === void 0)) {
		const controller = missingMediaStore.createVerificationAbortController();
		verifyMediaCandidates(candidates, { signal: controller.signal }).then(() => {
			if (controller.signal.aborted) return;
			const confirmed = candidates.filter((candidate) => isMissingMediaCandidateActive(rootGraph, candidate));
			if (confirmed.length) useExecutionErrorStore().surfaceMissingMedia(confirmed, { silent });
			cacheMediaCandidates(activeWf, confirmed);
			onVerified?.(candidates.filter((candidate) => isMissingMediaCandidateScopeActive(rootGraph, candidate)));
		}).catch((err) => {
			console.warn("[Missing Media Pipeline] Asset verification failed:", err);
			useToast().warning(st("toastMessages.missingMediaVerificationFailed", "Failed to verify missing media. Some inputs may not be shown in the Issues tab."), { duration: 5e3 });
		});
	} else {
		const confirmed = candidates.filter((c) => c.isMissing === true);
		useExecutionErrorStore().surfaceMissingMedia(confirmed, { silent });
		cacheMediaCandidates(activeWf, confirmed);
		onVerified?.(candidates);
	}
}
// src/utils/slowHasSelectorUtil.ts
var ROOT_HAS = /(?:^|[\s>+~,(])(?::root|html|body)(?![\w-])(?:[^\s>+~,()]|\([^()]*\))*:has\(\s*(?![>+~\s])/;
function isSlowHasSelector(selector) {
	return ROOT_HAS.test(selector);
}
function describeSheet(sheet) {
	if (sheet.href) return sheet.href.replace(/[?#].*$/, "");
	const owner = sheet.ownerNode;
	if (owner && "id" in owner && owner.id) return `<style id="${owner.id}">`;
	return "an inline <style>";
}
function collectSlowHasSelectors(rules, found, imported) {
	for (const rule of rules) {
		if ("styleSheet" in rule && rule.styleSheet) imported.push(rule.styleSheet);
		if ("selectorText" in rule && typeof rule.selectorText === "string" && isSlowHasSelector(rule.selectorText)) found.push(rule.selectorText);
		if ("cssRules" in rule) collectSlowHasSelectors(rule.cssRules, found, imported);
	}
}
function warnAboutSheet(sheet) {
	const found = [];
	const imported = [];
	try {
		collectSlowHasSelectors(sheet.cssRules, found, imported);
	} catch {
		return;
	}
	for (const selector of found) console.warn(`[ComfyUI] Slow selector in ${describeSheet(sheet)}: ${selector}\n:has() on :root, html or body can make the browser restyle the whole document on every DOM insertion. Put :has() on the closest container, or match direct children with :has(> ...).`);
	imported.forEach(warnAboutSheet);
}
function warnAboutSlowHasSelectors(sheets = document.styleSheets) {
	for (const sheet of sheets) warnAboutSheet(sheet);
}
// src/utils/migration/migrateReroute.ts
/**
* Identifies all legacy Reroute nodes in a workflow
*/
function findLegacyRerouteNodes(workflow) {
	return workflow.nodes.filter((node) => node.type === "Reroute");
}
/**
* Checks if the workflow has no native reroutes
*/
function noNativeReroutes(workflow) {
	return !workflow.extra?.reroutes?.length && !workflow.extra?.linkExtensions?.length;
}
/**
* Gets the center position of a node
*/
function getNodeCenter(node) {
	return [node.pos[0] + node.size[0] / 2, node.pos[1] + node.size[1] / 2];
}
var ConversionContext = class {
	workflow;
	nodeById;
	linkById;
	rerouteById;
	rerouteByNodeId;
	linkExtensions;
	/** Reroutes that has at least a valid link pass through it */
	validReroutes;
	_rerouteIdCounter = 0;
	constructor(workflow) {
		this.workflow = workflow;
		this.nodeById = keyBy(workflow.nodes.map(cloneDeep), "id");
		this.linkById = keyBy(workflow.links.map((l) => ({
			id: l[0],
			origin_id: l[1],
			origin_slot: l[2],
			target_id: l[3],
			target_slot: l[4],
			type: l[5]
		})), "id");
		const reroutes = findLegacyRerouteNodes(workflow).map((node, index) => ({
			nodeId: node.id,
			id: index + 1,
			pos: getNodeCenter(node),
			linkIds: []
		}));
		this._rerouteIdCounter = reroutes.length + 1;
		this.rerouteByNodeId = keyBy(reroutes, "nodeId");
		this.rerouteById = keyBy(reroutes, "id");
		this.linkExtensions = [];
		this.validReroutes = /* @__PURE__ */ new Set();
	}
	/**
	* Gets the chain of reroute nodes leading to the given node
	*/
	_getRerouteChain(node) {
		const nodes = [];
		let currentNode = node;
		while (currentNode?.type === "Reroute") {
			nodes.push(currentNode);
			const linkId = currentNode.inputs?.[0]?.link ?? 0;
			const inputLink = Object.hasOwn(this.linkById, linkId) ? this.linkById[linkId] : void 0;
			if (!inputLink) break;
			currentNode = this.nodeById[inputLink.origin_id];
		}
		return nodes;
	}
	_connectRerouteChain(rerouteNodes) {
		const reroutes = rerouteNodes.map((node) => this.rerouteByNodeId[node.id]);
		for (const reroute of reroutes) this.validReroutes.add(reroute);
		for (let i = 0; i < rerouteNodes.length - 1; i++) {
			const to = reroutes[i];
			to.parentId = reroutes[i + 1].id;
		}
		return reroutes;
	}
	_createNewLink(startingLink, endingLink, rerouteNodes) {
		if (rerouteNodes.length === 0) throw new Error("No reroute nodes found");
		const reroute = this.rerouteByNodeId[rerouteNodes[0].id];
		this.linkExtensions.push({
			id: endingLink.id,
			parentId: reroute.id
		});
		const reroutes = this._connectRerouteChain(rerouteNodes);
		for (const reroute of reroutes) {
			reroute.linkIds ??= [];
			reroute.linkIds.push(endingLink.id);
			delete reroute.floating;
		}
		return {
			id: endingLink.id,
			origin_id: startingLink.origin_id,
			origin_slot: startingLink.origin_slot,
			target_id: endingLink.target_id,
			target_slot: endingLink.target_slot,
			type: endingLink.type
		};
	}
	_createNewInputFloatingLink(endingLink, rerouteNodes) {
		const reroutes = this._connectRerouteChain(rerouteNodes);
		for (const reroute of reroutes) if (!reroute.linkIds?.length) reroute.floating = { slotType: "input" };
		return {
			id: this._rerouteIdCounter++,
			origin_id: -1,
			origin_slot: -1,
			target_id: endingLink.target_id,
			target_slot: endingLink.target_slot,
			type: endingLink.type,
			parentId: reroutes[0].id
		};
	}
	_createNewOutputFloatingLink(startingLink, rerouteNodes) {
		const reroutes = this._connectRerouteChain(rerouteNodes);
		for (const reroute of reroutes) if (!reroute.linkIds?.length) reroute.floating = { slotType: "output" };
		return {
			id: this._rerouteIdCounter++,
			origin_id: startingLink.origin_id,
			origin_slot: startingLink.origin_slot,
			target_id: -1,
			target_slot: -1,
			type: startingLink.type,
			parentId: reroutes[0].id
		};
	}
	_reconnectLinks(nodes, links) {
		for (const node of nodes) {
			for (const input of node.inputs ?? []) input.link = null;
			for (const output of node.outputs ?? []) output.links = [];
		}
		const nodesById = keyBy(nodes, "id");
		for (const link of links) {
			nodesById[link.origin_id].outputs[link.origin_slot].links.push(link.id);
			const targetNode = nodesById[link.target_id];
			targetNode.inputs[link.target_slot].link = link.id;
		}
	}
	migrateReroutes() {
		const links = [];
		const floatingLinks = [];
		const endingLinks = [];
		for (const link of Object.values(this.linkById)) {
			const sourceIsReroute = Boolean(this.rerouteByNodeId[link.origin_id]);
			const targetIsReroute = Boolean(this.rerouteByNodeId[link.target_id]);
			if (!sourceIsReroute && !targetIsReroute) links.push(link);
			else if (sourceIsReroute && !targetIsReroute) endingLinks.push(link);
		}
		for (const endingLink of endingLinks) {
			const endingRerouteNode = this.nodeById[endingLink.origin_id];
			const rerouteNodes = this._getRerouteChain(endingRerouteNode);
			const startingLinkId = rerouteNodes[rerouteNodes.length - 1]?.inputs?.[0]?.link ?? -1;
			if (Object.hasOwn(this.linkById, startingLinkId)) {
				const startingLink = this.linkById[startingLinkId];
				links.push(this._createNewLink(startingLink, endingLink, rerouteNodes));
			} else floatingLinks.push(this._createNewInputFloatingLink(endingLink, rerouteNodes));
		}
		const floatingEndingRerouteNodes = Object.keys(this.rerouteByNodeId).map((nodeId) => this.nodeById[nodeId]).filter((rerouteNode) => {
			const output = rerouteNode.outputs?.[0];
			if (!output) return false;
			return !output.links?.length;
		});
		for (const rerouteNode of floatingEndingRerouteNodes) {
			const rerouteNodes = this._getRerouteChain(rerouteNode);
			const startingLinkId = rerouteNodes[rerouteNodes.length - 1]?.inputs?.[0]?.link ?? -1;
			if (Object.hasOwn(this.linkById, startingLinkId)) {
				const startingLink = this.linkById[startingLinkId];
				floatingLinks.push(this._createNewOutputFloatingLink(startingLink, rerouteNodes));
			}
		}
		const nodes = Object.values(this.nodeById).filter((node) => node.type !== "Reroute");
		this._reconnectLinks(nodes, links);
		return {
			...this.workflow,
			nodes,
			links: links.map((link) => [
				link.id,
				link.origin_id,
				link.origin_slot,
				link.target_id,
				link.target_slot,
				link.type
			]),
			floatingLinks: floatingLinks.length > 0 ? floatingLinks : void 0,
			extra: {
				...this.workflow.extra,
				reroutes: Array.from(this.validReroutes).map((reroute) => omit(reroute, "nodeId")),
				linkExtensions: this.linkExtensions
			}
		};
	}
};
/**
* Main function to migrate legacy reroute nodes to native reroute points
*/
var migrateLegacyRerouteNodes = (workflow) => {
	if (findLegacyRerouteNodes(workflow).length === 0) return workflow;
	const newWorkflow = JSON.parse(JSON.stringify(workflow));
	if (!newWorkflow.extra) newWorkflow.extra = {};
	return new ConversionContext(newWorkflow).migrateReroutes();
};
// src/types/metadataTypes.ts
/**
* Tag names used in ComfyUI metadata
*/
var ComfyMetadataTags = /* @__PURE__ */ function(ComfyMetadataTags) {
	ComfyMetadataTags["PROMPT"] = "PROMPT";
	ComfyMetadataTags["WORKFLOW"] = "WORKFLOW";
	return ComfyMetadataTags;
}({});
var ASCII$1 = /* @__PURE__ */ function(ASCII) {
	ASCII[ASCII["GLTF"] = 1179937895] = "GLTF";
	ASCII[ASCII["JSON"] = 1313821514] = "JSON";
	ASCII[ASCII["OPEN_BRACE"] = 123] = "OPEN_BRACE";
	return ASCII;
}({});
var GltfSizeBytes = /* @__PURE__ */ function(GltfSizeBytes) {
	GltfSizeBytes[GltfSizeBytes["HEADER"] = 12] = "HEADER";
	GltfSizeBytes[GltfSizeBytes["CHUNK_HEADER"] = 8] = "CHUNK_HEADER";
	return GltfSizeBytes;
}({});
// src/utils/fileUtil.ts
/**
* Reads a file (optionally capped to its first `maxBytes`) into an ArrayBuffer.
* Resolves `null` when the read errors, aborts, or yields no result, so callers
* can guard with a single truthiness check before parsing. The underlying
* `FileReader` error reason is intentionally not surfaced; callers treat any
* failure as "no metadata" rather than distinguishing causes.
* @param file - The file to read.
* @param maxBytes - Optional cap; when set, only the first `maxBytes` are read.
*/
function readFileAsArrayBuffer(file, maxBytes) {
	return new Promise((resolve) => {
		const reader = new FileReader();
		reader.onload = () => {
			resolve(reader.result instanceof ArrayBuffer ? reader.result : null);
		};
		reader.onerror = () => resolve(null);
		reader.onabort = () => resolve(null);
		const blob = maxBytes === void 0 ? file : file.slice(0, maxBytes);
		reader.readAsArrayBuffer(blob);
	});
}
// src/scripts/metadata/avif.ts
var readNullTerminatedString = (dataView, start, end) => {
	let length = 0;
	while (start + length < end && dataView.getUint8(start + length) !== 0) length++;
	return {
		str: new TextDecoder("utf-8").decode(new Uint8Array(dataView.buffer, dataView.byteOffset + start, length)),
		length: length + 1
	};
};
var parseInfeBox = (dataView, start) => {
	const version = dataView.getUint8(start);
	const flags = dataView.getUint32(start) & 16777215;
	let offset = start + 4;
	let item_ID;
	let item_protection_index;
	let item_type;
	if (version >= 2) {
		if (version === 2) {
			item_ID = dataView.getUint16(offset);
			offset += 2;
		} else {
			item_ID = dataView.getUint32(offset);
			offset += 4;
		}
		item_protection_index = dataView.getUint16(offset);
		offset += 2;
		item_type = String.fromCharCode(...new Uint8Array(dataView.buffer, dataView.byteOffset + offset, 4));
		offset += 4;
		const { str: item_name, length: name_len } = readNullTerminatedString(dataView, offset, dataView.byteLength);
		offset += name_len;
		const content_type = readNullTerminatedString(dataView, offset, dataView.byteLength).str;
		return {
			box_header: {
				size: 0,
				type: "infe"
			},
			version,
			flags,
			item_ID,
			item_protection_index,
			item_type,
			item_name,
			content_type
		};
	}
	throw new Error(`Unsupported infe box version: ${version}`);
};
var parseIinfBox = (dataView, range) => {
	if (!range) throw new Error("iinf box not found");
	const version = dataView.getUint8(range.start);
	const flags = dataView.getUint32(range.start) & 16777215;
	let offset = range.start + 4;
	const entry_count = version === 0 ? dataView.getUint16(offset) : dataView.getUint32(offset);
	offset += version === 0 ? 2 : 4;
	const entries = [];
	for (let i = 0; i < entry_count; i++) {
		const boxSize = dataView.getUint32(offset);
		if (String.fromCharCode(...new Uint8Array(dataView.buffer, dataView.byteOffset + offset + 4, 4)) === "infe") {
			const infe = parseInfeBox(dataView, offset + 8);
			infe.box_header.size = boxSize;
			entries.push(infe);
		}
		offset += boxSize;
	}
	return {
		box_header: {
			size: range.end - range.start + 8,
			type: "iinf"
		},
		version,
		flags,
		entry_count,
		entries
	};
};
var parseIlocBox = (dataView, range) => {
	if (!range) throw new Error("iloc box not found");
	const version = dataView.getUint8(range.start);
	const flags = dataView.getUint32(range.start) & 16777215;
	let offset = range.start + 4;
	const sizes = dataView.getUint8(offset++);
	const offset_size = sizes >> 4 & 15;
	const length_size = sizes & 15;
	const base_offset_size = dataView.getUint8(offset) >> 4 & 15;
	const index_size = version === 1 || version === 2 ? dataView.getUint8(offset) & 15 : 0;
	offset++;
	const item_count = version < 2 ? dataView.getUint16(offset) : dataView.getUint32(offset);
	offset += version < 2 ? 2 : 4;
	const items = [];
	for (let i = 0; i < item_count; i++) {
		const item_ID = version < 2 ? dataView.getUint16(offset) : dataView.getUint32(offset);
		offset += version < 2 ? 2 : 4;
		if (version === 1 || version === 2) offset += 2;
		const data_reference_index = dataView.getUint16(offset);
		offset += 2;
		const base_offset = base_offset_size > 0 ? dataView.getUint32(offset) : 0;
		offset += base_offset_size;
		const extent_count = dataView.getUint16(offset);
		offset += 2;
		const extents = [];
		for (let j = 0; j < extent_count; j++) {
			if ((version === 1 || version === 2) && index_size > 0) offset += index_size;
			const extent_offset = dataView.getUint32(offset);
			offset += offset_size;
			const extent_length = dataView.getUint32(offset);
			offset += length_size;
			extents.push({
				extent_offset,
				extent_length
			});
		}
		items.push({
			item_ID,
			data_reference_index,
			base_offset,
			extent_count,
			extents
		});
	}
	return {
		box_header: {
			size: range.end - range.start + 8,
			type: "iloc"
		},
		version,
		flags,
		offset_size,
		length_size,
		base_offset_size,
		index_size,
		item_count,
		items
	};
};
function findBox(dataView, start, end, type) {
	let offset = start;
	while (offset < end) {
		if (offset + 8 > end) break;
		const boxLength = dataView.getUint32(offset);
		const boxType = String.fromCharCode(...new Uint8Array(dataView.buffer, dataView.byteOffset + offset + 4, 4));
		if (boxLength === 0) break;
		if (boxType === type) return {
			start: offset + 8,
			end: offset + boxLength
		};
		if (offset + boxLength > end) break;
		offset += boxLength;
	}
	return null;
}
function parseAvifMetadata(buffer) {
	const metadata = {};
	const dataView = new DataView(buffer);
	if (dataView.getUint32(4) !== 1718909296 || dataView.getUint32(8) !== 1635150182) {
		console.error("Not a valid AVIF file");
		return {};
	}
	const metaBox = findBox(dataView, 0, dataView.byteLength, "meta");
	if (!metaBox) return {};
	const metaBoxContentStart = metaBox.start + 4;
	const exifInfe = parseIinfBox(dataView, findBox(dataView, metaBoxContentStart, metaBox.end, "iinf")).entries.find((e) => e.item_type === "Exif");
	if (!exifInfe) return {};
	const exifIloc = parseIlocBox(dataView, findBox(dataView, metaBoxContentStart, metaBox.end, "iloc")).items.find((i) => i.item_ID === exifInfe.item_ID);
	if (!exifIloc || exifIloc.extents.length === 0) return {};
	const exifExtent = exifIloc.extents[0];
	const itemData = new Uint8Array(buffer, exifExtent.extent_offset, exifExtent.extent_length);
	let tiffHeaderOffset = -1;
	for (let i = 0; i < itemData.length - 4; i++) if (itemData[i] === 77 && itemData[i + 1] === 77 && itemData[i + 2] === 0 && itemData[i + 3] === 42 || itemData[i] === 73 && itemData[i + 1] === 73 && itemData[i + 2] === 42 && itemData[i + 3] === 0) {
		tiffHeaderOffset = i;
		break;
	}
	if (tiffHeaderOffset !== -1) {
		const data = parseExifData$1(itemData.subarray(tiffHeaderOffset));
		for (const key in data) {
			const value = data[key];
			if (typeof value === "string") {
				if (key === "usercomment") try {
					const metadataJson = parseJsonWithNonFinite(value);
					if (metadataJson.prompt) metadata[ComfyMetadataTags.PROMPT] = metadataJson.prompt;
					if (metadataJson.workflow) metadata[ComfyMetadataTags.WORKFLOW] = metadataJson.workflow;
				} catch (e) {
					console.error("Failed to parse usercomment JSON", e);
				}
				else {
					const [metadataKey, ...metadataValueParts] = value.split(":");
					const metadataValue = metadataValueParts.join(":").trim();
					if (metadataKey.toLowerCase() === ComfyMetadataTags.PROMPT.toLowerCase() || metadataKey.toLowerCase() === ComfyMetadataTags.WORKFLOW.toLowerCase()) try {
						const jsonValue = parseJsonWithNonFinite(metadataValue);
						metadata[metadataKey.toLowerCase()] = jsonValue;
					} catch (e) {
						console.error(`Failed to parse JSON for ${metadataKey}`, e);
					}
				}
			}
		}
	} else console.warn("TIFF header not found in EXIF data.");
	return metadata;
}
function parseExifData$1(exifData) {
	const isLittleEndian = String.fromCharCode(...exifData.slice(0, 2)) === "II";
	function readInt(offset, isLittleEndian, length) {
		const arr = exifData.slice(offset, offset + length);
		if (length === 2) return new DataView(arr.buffer, arr.byteOffset, arr.byteLength).getUint16(0, isLittleEndian);
		return new DataView(arr.buffer, arr.byteOffset, arr.byteLength).getUint32(0, isLittleEndian);
	}
	const ifdOffset = readInt(4, isLittleEndian, 4);
	function parseIFD(offset) {
		const numEntries = readInt(offset, isLittleEndian, 2);
		const result = {};
		for (let i = 0; i < numEntries; i++) {
			const entryOffset = offset + 2 + i * 12;
			const tag = readInt(entryOffset, isLittleEndian, 2);
			const type = readInt(entryOffset + 2, isLittleEndian, 2);
			const numValues = readInt(entryOffset + 4, isLittleEndian, 4);
			const valueOffset = readInt(entryOffset + 8, isLittleEndian, 4);
			let value;
			if (type === 2) value = new TextDecoder("utf-8").decode(exifData.subarray(valueOffset, valueOffset + numValues - 1));
			result[tag] = value;
		}
		return result;
	}
	return parseIFD(ifdOffset);
}
__name(parseExifData$1, "parseExifData");
async function getFromAvifFile(file) {
	const buffer = await readFileAsArrayBuffer(file);
	if (!buffer) return {};
	try {
		const comfyMetadata = parseAvifMetadata(buffer);
		const result = {};
		if (comfyMetadata.prompt) result.prompt = JSON.stringify(comfyMetadata.prompt);
		if (comfyMetadata.workflow) result.workflow = JSON.stringify(comfyMetadata.workflow);
		return result;
	} catch (e) {
		console.error("Parser: Error parsing AVIF metadata:", e);
		return {};
	}
}
window.comfyAPI = window.comfyAPI || {};
window.comfyAPI.avif = window.comfyAPI.avif || {};
window.comfyAPI.avif.getFromAvifFile = getFromAvifFile;
// src/scripts/metadata/flac.ts
function getFromFlacBuffer(buffer) {
	const dataView = new DataView(buffer);
	if (String.fromCharCode(...new Uint8Array(buffer, 0, 4)) !== "fLaC") {
		console.error("Not a valid FLAC file");
		return {};
	}
	let offset = 4;
	let vorbisComment = null;
	while (offset < dataView.byteLength) {
		const isLastBlock = dataView.getUint8(offset) & 128;
		const blockType = dataView.getUint8(offset) & 127;
		const blockSize = dataView.getUint32(offset, false) & 16777215;
		offset += 4;
		if (blockType === 4) vorbisComment = parseVorbisComment(new DataView(buffer, offset, blockSize));
		offset += blockSize;
		if (isLastBlock) break;
	}
	return vorbisComment ?? {};
}
async function getFromFlacFile(file) {
	const buffer = await readFileAsArrayBuffer(file);
	if (!buffer) return {};
	try {
		return getFromFlacBuffer(buffer);
	} catch (e) {
		console.error("Parser: Error parsing FLAC metadata:", e);
		return {};
	}
}
function parseVorbisComment(dataView) {
	let offset = 0;
	const vendorLength = dataView.getUint32(offset, true);
	offset += 4 + vendorLength;
	const userCommentListLength = dataView.getUint32(offset, true);
	offset += 4;
	const comments = {};
	for (let i = 0; i < userCommentListLength; i++) {
		const commentLength = dataView.getUint32(offset, true);
		offset += 4;
		const comment = getString(dataView, offset, commentLength);
		offset += commentLength;
		const ind = comment.indexOf("=");
		const key = comment.substring(0, ind);
		comments[key] = comment.substring(ind + 1);
	}
	return comments;
}
function getString(dataView, offset, length) {
	let string = "";
	for (let i = 0; i < length; i++) string += String.fromCharCode(dataView.getUint8(offset + i));
	return string;
}
window.comfyAPI = window.comfyAPI || {};
window.comfyAPI.flac = window.comfyAPI.flac || {};
window.comfyAPI.flac.getFromFlacBuffer = getFromFlacBuffer;
window.comfyAPI.flac.getFromFlacFile = getFromFlacFile;
// src/scripts/metadata/latent.ts
function getFromLatentFile(file) {
	return new Promise((r) => {
		const reader = new FileReader();
		reader.onload = (event) => {
			try {
				const safetensorsData = new Uint8Array(event.target?.result);
				const headerSize = new DataView(safetensorsData.buffer).getUint32(0, true);
				const offset = 8;
				r(JSON.parse(new TextDecoder().decode(safetensorsData.slice(offset, offset + headerSize))).__metadata__);
			} catch {
				r(void 0);
			}
		};
		reader.onerror = () => r(void 0);
		reader.onabort = () => r(void 0);
		const slice = file.slice(0, 4194304);
		reader.readAsArrayBuffer(slice);
	});
}
window.comfyAPI = window.comfyAPI || {};
window.comfyAPI.latent = window.comfyAPI.latent || {};
window.comfyAPI.latent.getFromLatentFile = getFromLatentFile;
// src/scripts/metadata/png.ts
async function decompressZlib(data) {
	const decompressed = new Blob([data]).stream().pipeThrough(new DecompressionStream("deflate"));
	return new Uint8Array(await new Response(decompressed).arrayBuffer());
}
async function getFromPngBuffer(buffer) {
	const pngData = new Uint8Array(buffer);
	const dataView = new DataView(pngData.buffer);
	if (dataView.getUint32(0) !== 2303741511) {
		console.error("Not a valid PNG file");
		return {};
	}
	let offset = 8;
	const txt_chunks = {};
	while (offset < pngData.length) {
		const length = dataView.getUint32(offset);
		const type = String.fromCharCode(...pngData.slice(offset + 4, offset + 8));
		const chunkEnd = offset + 8 + length;
		if (type === "IEND") break;
		if (chunkEnd > pngData.length) {
			console.error(`PNG chunk "${type}" runs past the end of the file`);
			break;
		}
		if (type === "tEXt" || type === "comf" || type === "iTXt") {
			const keywordLength = pngData.subarray(offset + 8, chunkEnd).indexOf(0);
			if (keywordLength === -1) {
				console.error(`PNG chunk "${type}" has an unterminated keyword`);
				offset += 12 + length;
				continue;
			}
			const keyword_end = offset + 8 + keywordLength;
			const keyword = String.fromCharCode(...pngData.slice(offset + 8, keyword_end));
			let textStart = keyword_end + 1;
			let isCompressed = false;
			let compressionMethod = 0;
			if (type === "iTXt") {
				isCompressed = pngData[textStart] === 1;
				compressionMethod = pngData[textStart + 1];
				textStart += 2;
				while (pngData[textStart] !== 0 && textStart < chunkEnd) textStart++;
				if (textStart < chunkEnd) textStart++;
				while (pngData[textStart] !== 0 && textStart < chunkEnd) textStart++;
				if (textStart < chunkEnd) textStart++;
			}
			let contentArraySegment = pngData.slice(textStart, chunkEnd);
			if (isCompressed) {
				if (compressionMethod === 0) try {
					contentArraySegment = await decompressZlib(contentArraySegment);
				} catch (e) {
					console.error(`Failed to decompress iTXt chunk "${keyword}":`, e);
					offset += 12 + length;
					continue;
				}
				else {
					console.warn(`Unsupported compression method ${compressionMethod} for iTXt chunk "${keyword}"`);
					offset += 12 + length;
					continue;
				}
			}
			txt_chunks[keyword] = new TextDecoder("utf-8").decode(contentArraySegment);
		}
		offset += 12 + length;
	}
	return txt_chunks;
}
async function getFromPngFile(file) {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onload = async (event) => {
			const buffer = event.target?.result;
			if (!(buffer instanceof ArrayBuffer)) {
				reject(/* @__PURE__ */ new Error("Failed to read file as ArrayBuffer"));
				return;
			}
			try {
				resolve(await getFromPngBuffer(buffer));
			} catch (error) {
				reject(error);
			}
		};
		reader.onerror = () => reject(reader.error);
		reader.onabort = () => reject(/* @__PURE__ */ new Error("FileReader aborted"));
		reader.readAsArrayBuffer(file);
	});
}
window.comfyAPI = window.comfyAPI || {};
window.comfyAPI.png = window.comfyAPI.png || {};
window.comfyAPI.png.getFromPngBuffer = getFromPngBuffer;
window.comfyAPI.png.getFromPngFile = getFromPngFile;
// src/scripts/metadata/webp.ts
function parseExifData(exifData) {
	const isLittleEndian = String.fromCharCode(...exifData.slice(0, 2)) === "II";
	function readInt(offset, isLittleEndian, length) {
		const arr = exifData.slice(offset, offset + length);
		const view = new DataView(arr.buffer, arr.byteOffset, arr.byteLength);
		return length === 2 ? view.getUint16(0, isLittleEndian) : view.getUint32(0, isLittleEndian);
	}
	const ifdOffset = readInt(4, isLittleEndian, 4);
	function parseIFD(offset) {
		const numEntries = readInt(offset, isLittleEndian, 2);
		const result = {};
		for (let i = 0; i < numEntries; i++) {
			const entryOffset = offset + 2 + i * 12;
			const tag = readInt(entryOffset, isLittleEndian, 2);
			const type = readInt(entryOffset + 2, isLittleEndian, 2);
			const numValues = readInt(entryOffset + 4, isLittleEndian, 4);
			const valueOffset = readInt(entryOffset + 8, isLittleEndian, 4);
			let value;
			if (type === 2) value = new TextDecoder("utf-8").decode(exifData.subarray(valueOffset, valueOffset + numValues - 1));
			result[tag] = value;
		}
		return result;
	}
	return parseIFD(ifdOffset);
}
function getFromWebpFile(file) {
	return file.arrayBuffer().then((buffer) => {
		const webp = new Uint8Array(buffer);
		const dataView = new DataView(webp.buffer);
		if (dataView.getUint32(0) !== 1380533830 || dataView.getUint32(8) !== 1464156752) {
			console.error("Not a valid WEBP file");
			return {};
		}
		let offset = 12;
		const txt_chunks = {};
		while (offset < webp.length) {
			const chunk_length = dataView.getUint32(offset + 4, true);
			if (String.fromCharCode(...webp.slice(offset, offset + 4)) === "EXIF") {
				let exifOffset = offset + 8;
				let exifLength = chunk_length;
				if (String.fromCharCode(...webp.slice(exifOffset, exifOffset + 6)) == "Exif\0\0") {
					exifOffset += 6;
					exifLength -= 6;
				}
				const data = parseExifData(webp.slice(exifOffset, exifOffset + exifLength));
				for (const key in data) {
					const value = data[Number(key)];
					if (typeof value === "string") {
						const index = value.indexOf(":");
						txt_chunks[value.slice(0, index)] = value.slice(index + 1);
					}
				}
				break;
			}
			offset += 8 + chunk_length + chunk_length % 2;
		}
		return txt_chunks;
	}).catch(() => ({}));
}
window.comfyAPI = window.comfyAPI || {};
window.comfyAPI.webp = window.comfyAPI.webp || {};
window.comfyAPI.webp.getFromWebpFile = getFromWebpFile;
// src/scripts/pnginfo.ts
var getAvifMetadata = getFromAvifFile;
var getFlacMetadata = getFromFlacFile;
var getLatentMetadata = getFromLatentFile;
var getPngMetadata = getFromPngFile;
var getWebpMetadata = getFromWebpFile;
var A1111_NEGATIVE_PROMPT_PREFIX = "\nNegative prompt:";
function normalizeA1111Parameters(parameters) {
	const stepsIndex = parameters.lastIndexOf("\nSteps:");
	if (stepsIndex === -1 || parameters.lastIndexOf(A1111_NEGATIVE_PROMPT_PREFIX, stepsIndex) > -1) return parameters;
	return `${parameters.slice(0, stepsIndex)}${A1111_NEGATIVE_PROMPT_PREFIX}${parameters.slice(stepsIndex)}`;
}
async function importA1111(initialGraph, parameters, beforeGraphClear) {
	let graph = initialGraph;
	const normalizedParameters = normalizeA1111Parameters(parameters);
	const p = normalizedParameters.lastIndexOf("\nSteps:");
	if (p > -1) {
		const matchResult = normalizedParameters.substr(p).split("\n")[1].match(/* @__PURE__ */ new RegExp("\\s*([^:]+:\\s*([^\"\\{].*?|\".*?\"|\\{.*?\\}))\\s*(,|$)", "g"));
		if (!matchResult) return "not-a1111";
		const opts = matchResult.reduce((acc, n) => {
			const s = n.split(":");
			if (s[1].endsWith(",")) s[1] = s[1].substr(0, s[1].length - 1);
			acc[s[0].trim().toLowerCase()] = s[1].trim();
			return acc;
		}, {});
		const p2 = normalizedParameters.lastIndexOf(A1111_NEGATIVE_PROMPT_PREFIX, p);
		if (p2 > -1) {
			let positive = normalizedParameters.substr(0, p2).trim();
			let negative = normalizedParameters.substring(p2 + 17, p).trim();
			const ckptNode = LiteGraph.createNode("CheckpointLoaderSimple");
			const clipSkipNode = LiteGraph.createNode("CLIPSetLastLayer");
			const positiveNode = LiteGraph.createNode("CLIPTextEncode");
			const negativeNode = LiteGraph.createNode("CLIPTextEncode");
			const samplerNode = LiteGraph.createNode("KSampler");
			const imageNode = LiteGraph.createNode("EmptyLatentImage");
			const vaeNode = LiteGraph.createNode("VAEDecode");
			const saveNode = LiteGraph.createNode("SaveImage");
			if (!ckptNode || !clipSkipNode || !positiveNode || !negativeNode || !samplerNode || !imageNode || !vaeNode || !saveNode) {
				console.error("Failed to create required nodes for A1111 import");
				return "core-nodes-unavailable";
			}
			const hires = { samplerNode: null };
			const ceil64 = (v) => Math.ceil(v / 64) * 64;
			function getWidget(node, name) {
				return node?.widgets?.find((w) => w.name === name);
			}
			function setWidgetValue(node, name, value, isOptionPrefix) {
				const w = getWidget(node, name);
				if (!w) return;
				if (isOptionPrefix) {
					const o = w.options.values?.find((v) => v.startsWith(String(value)));
					if (o) w.value = o;
					else {
						console.warn(`Unknown value '${value}' for widget '${name}'`, node);
						w.value = value;
					}
				} else w.value = value;
			}
			function createLoraNodes(clipNode, text, prevClip, prevModel, targetSamplerNode) {
				const loras = [];
				text = text.replace(/<lora:([^:]+:[^>]+)>/g, (_m, c) => {
					const s = c.split(":");
					const weight = parseFloat(s[1]);
					if (isNaN(weight)) console.warn("Invalid LORA", _m);
					else loras.push({
						name: s[0],
						weight
					});
					return "";
				});
				for (const l of loras) {
					const loraNode = LiteGraph.createNode("LoraLoader");
					if (!loraNode) continue;
					graph.add(loraNode);
					setWidgetValue(loraNode, "lora_name", l.name, true);
					setWidgetValue(loraNode, "strength_model", l.weight);
					setWidgetValue(loraNode, "strength_clip", l.weight);
					prevModel.node.connect(prevModel.index, loraNode, 0);
					prevClip.node.connect(prevClip.index, loraNode, 1);
					prevModel = {
						node: loraNode,
						index: 0
					};
					prevClip = {
						node: loraNode,
						index: 1
					};
				}
				prevClip.node.connect(1, clipNode, 0);
				prevModel.node.connect(0, targetSamplerNode, 0);
				if (hires.samplerNode) prevModel.node.connect(0, hires.samplerNode, 0);
				return {
					text,
					prevModel,
					prevClip
				};
			}
			function replaceEmbeddings(text) {
				if (!embeddings.length) return text;
				return text.replaceAll(new RegExp("\\b(" + embeddings.map((e) => e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("\\b|\\b") + ")\\b", "ig"), "embedding:$1");
			}
			function popOpt(name) {
				const v = opts[name];
				delete opts[name];
				return v;
			}
			const { embeddings, embeddingsLoaded } = await api.getEmbeddings().then((embeddings) => ({
				embeddings,
				embeddingsLoaded: true
			})).catch((error) => {
				console.error("Failed to load embeddings for A1111 import:", error);
				return {
					embeddings: [],
					embeddingsLoaded: false
				};
			});
			graph = await beforeGraphClear?.() ?? graph;
			withGraphIntentSource("load", () => {
				graph.clear();
				graph.add(ckptNode);
				graph.add(clipSkipNode);
				graph.add(positiveNode);
				graph.add(negativeNode);
				graph.add(samplerNode);
				graph.add(imageNode);
				graph.add(vaeNode);
				graph.add(saveNode);
				ckptNode.connect(1, clipSkipNode, 0);
				clipSkipNode.connect(0, positiveNode, 0);
				clipSkipNode.connect(0, negativeNode, 0);
				ckptNode.connect(0, samplerNode, 0);
				positiveNode.connect(0, samplerNode, 1);
				negativeNode.connect(0, samplerNode, 2);
				imageNode.connect(0, samplerNode, 3);
				vaeNode.connect(0, saveNode, 0);
				samplerNode.connect(0, vaeNode, 0);
				ckptNode.connect(2, vaeNode, 1);
				const handlers = {
					model(v) {
						setWidgetValue(ckptNode, "ckpt_name", v, true);
					},
					vae() {},
					"cfg scale"(v) {
						setWidgetValue(samplerNode, "cfg", +v);
					},
					"clip skip"(v) {
						setWidgetValue(clipSkipNode, "stop_at_clip_layer", -Number(v));
					},
					sampler(v) {
						let name = v.toLowerCase().replace("++", "pp").replaceAll(" ", "_");
						if (name.includes("karras")) {
							name = name.replace("karras", "").replace(/_+$/, "");
							setWidgetValue(samplerNode, "scheduler", "karras");
						} else setWidgetValue(samplerNode, "scheduler", "normal");
						const o = (getWidget(samplerNode, "sampler_name")?.options.values)?.find((v) => v === name || v === "sample_" + name);
						if (o) setWidgetValue(samplerNode, "sampler_name", o);
					},
					size(v) {
						const wxh = v.split("x");
						const w = ceil64(+wxh[0]);
						const h = ceil64(+wxh[1]);
						const hrUp = popOpt("hires upscale");
						const hrSz = popOpt("hires resize");
						hires.steps = popOpt("hires steps");
						let hrMethod = popOpt("hires upscaler");
						setWidgetValue(imageNode, "width", w);
						setWidgetValue(imageNode, "height", h);
						if (hrUp || hrSz) {
							let uw;
							let uh;
							if (hrUp) {
								uw = w * Number(hrUp);
								uh = h * Number(hrUp);
							} else if (hrSz) {
								const s = hrSz.split("x");
								uw = +s[0];
								uh = +s[1];
							} else return;
							let upscaleNode;
							let latentNode;
							if (hrMethod?.startsWith("Latent")) {
								latentNode = upscaleNode = LiteGraph.createNode("LatentUpscale");
								if (!upscaleNode) return;
								graph.add(upscaleNode);
								samplerNode.connect(0, upscaleNode, 0);
								switch (hrMethod) {
									case "Latent (nearest-exact)": hrMethod = "nearest-exact";
								}
								setWidgetValue(upscaleNode, "upscale_method", hrMethod, true);
							} else {
								const decode = LiteGraph.createNode("VAEDecodeTiled");
								if (!decode) return;
								graph.add(decode);
								samplerNode.connect(0, decode, 0);
								ckptNode.connect(2, decode, 1);
								const upscaleLoaderNode = LiteGraph.createNode("UpscaleModelLoader");
								if (!upscaleLoaderNode) return;
								graph.add(upscaleLoaderNode);
								setWidgetValue(upscaleLoaderNode, "model_name", hrMethod ?? "", true);
								const modelUpscaleNode = LiteGraph.createNode("ImageUpscaleWithModel");
								if (!modelUpscaleNode) return;
								graph.add(modelUpscaleNode);
								decode.connect(0, modelUpscaleNode, 1);
								upscaleLoaderNode.connect(0, modelUpscaleNode, 0);
								upscaleNode = LiteGraph.createNode("ImageScale");
								if (!upscaleNode) return;
								graph.add(upscaleNode);
								modelUpscaleNode.connect(0, upscaleNode, 0);
								const vaeEncodeNode = LiteGraph.createNode("VAEEncodeTiled");
								if (!vaeEncodeNode) return;
								latentNode = vaeEncodeNode;
								graph.add(vaeEncodeNode);
								upscaleNode.connect(0, vaeEncodeNode, 0);
								ckptNode.connect(2, vaeEncodeNode, 1);
							}
							setWidgetValue(upscaleNode, "width", ceil64(uw));
							setWidgetValue(upscaleNode, "height", ceil64(uh));
							const hrSamplerNode = LiteGraph.createNode("KSampler");
							if (!hrSamplerNode || !latentNode) return;
							hires.samplerNode = hrSamplerNode;
							graph.add(hrSamplerNode);
							ckptNode.connect(0, hrSamplerNode, 0);
							positiveNode.connect(0, hrSamplerNode, 1);
							negativeNode.connect(0, hrSamplerNode, 2);
							latentNode.connect(0, hrSamplerNode, 3);
							hrSamplerNode.connect(0, vaeNode, 0);
						}
					},
					steps(v) {
						setWidgetValue(samplerNode, "steps", +v);
					},
					seed(v) {
						setWidgetValue(samplerNode, "seed", +v);
					}
				};
				for (const opt in opts) {
					const handler = handlers[opt];
					if (handler) {
						const value = popOpt(opt);
						if (value !== void 0) handler(value);
					}
				}
				const { samplerNode: hrSamplerNode, steps: hrSteps } = hires;
				if (hrSamplerNode) {
					setWidgetValue(hrSamplerNode, "steps", hrSteps ? +hrSteps : getWidget(samplerNode, "steps")?.value);
					setWidgetValue(hrSamplerNode, "cfg", getWidget(samplerNode, "cfg")?.value);
					setWidgetValue(hrSamplerNode, "scheduler", getWidget(samplerNode, "scheduler")?.value);
					setWidgetValue(hrSamplerNode, "sampler_name", getWidget(samplerNode, "sampler_name")?.value);
					setWidgetValue(hrSamplerNode, "denoise", +(popOpt("denoising strength") ?? "1"));
				}
				let n = createLoraNodes(positiveNode, positive, {
					node: clipSkipNode,
					index: 0
				}, {
					node: ckptNode,
					index: 0
				}, samplerNode);
				positive = n.text;
				n = createLoraNodes(negativeNode, negative, n.prevClip, n.prevModel, samplerNode);
				negative = n.text;
				setWidgetValue(positiveNode, "text", replaceEmbeddings(positive));
				setWidgetValue(negativeNode, "text", replaceEmbeddings(negative));
				graph.arrange();
			});
			for (const opt of [
				"model hash",
				"ensd",
				"version",
				"vae hash",
				"ti hashes",
				"lora hashes",
				"hashes"
			]) delete opts[opt];
			if (Object.keys(opts).length) console.warn("Unhandled parameters:", opts);
			return embeddingsLoaded ? "imported" : "imported-without-embeddings";
		}
	}
	return "not-a1111";
}
window.comfyAPI = window.comfyAPI || {};
window.comfyAPI.pnginfo = window.comfyAPI.pnginfo || {};
window.comfyAPI.pnginfo.getAvifMetadata = getAvifMetadata;
window.comfyAPI.pnginfo.getFlacMetadata = getFlacMetadata;
window.comfyAPI.pnginfo.getLatentMetadata = getLatentMetadata;
window.comfyAPI.pnginfo.getPngMetadata = getPngMetadata;
window.comfyAPI.pnginfo.getWebpMetadata = getWebpMetadata;
window.comfyAPI.pnginfo.importA1111 = importA1111;
// src/renderer/core/layout/transform/graphRenderTransform.ts
var RENDER_SCALE_FACTOR = 1.2;
var anchorCache = /* @__PURE__ */ new WeakMap();
/**
* Returns a render anchor for a graph.
*
* @remarks
* The anchor is computed once per graph instance and cached for that graph's
* lifetime. This is intended for one-shot normalization passes.
*/
function getGraphRenderAnchor(graph) {
	const cached = anchorCache.get(graph);
	if (cached) return cached;
	const bounds = graph.nodes.length ? createBounds(graph.nodes) : void 0;
	const anchor = bounds ? {
		x: bounds[0],
		y: bounds[1]
	} : {
		x: 0,
		y: 0
	};
	anchorCache.set(graph, anchor);
	return anchor;
}
function unprojectPoint(point, anchor, scale) {
	if (scale === 1) return point;
	return {
		x: anchor.x + (point.x - anchor.x) / scale,
		y: anchor.y + (point.y - anchor.y) / scale
	};
}
function unprojectBounds(bounds, anchor, scale) {
	const topLeft = unprojectPoint({
		x: bounds.x,
		y: bounds.y
	}, anchor, scale);
	return {
		x: topLeft.x,
		y: topLeft.y,
		width: bounds.width / scale,
		height: bounds.height / scale
	};
}
// src/renderer/extensions/vueNodes/layout/ensureCorrectLayoutScale.ts
/**
* One-time legacy normalizer for workflows saved with Vue-scaled coordinates.
*
* Detects workflows saved in the old Vue coordinate space (where positions
* were mutated by 1.2x at runtime) and normalizes them back to canonical
* LiteGraph coordinates. Runs once per graph, then marks it as normalized.
*
* After normalization, rendering applies the 1.2x scale visually via CSS
* transforms rather than mutating persisted geometry.
*
* @param rendererVersion - Override for the renderer version check. When
*   graph metadata is missing, this value is used as a fallback.
* @param targetGraph - The graph to normalize.
*/
function ensureCorrectLayoutScale(rendererVersion, graph) {
	const currentRenderer = graph.extra.workflowRendererVersion;
	if (currentRenderer === "Vue-corrected") return false;
	if ((currentRenderer ?? rendererVersion) !== "Vue") return false;
	const anchor = getGraphRenderAnchor(graph);
	function applySnap(pos, method = "round") {
		if (LiteGraph.alwaysSnapToGrid) {
			const snapTo = graph.getSnapToGridSize();
			if (snapTo) snapPoint(pos, snapTo, method);
		}
	}
	function normalizedBounds(item) {
		const c = unprojectBounds({
			x: item.pos[0],
			y: item.pos[1],
			width: item.size[0],
			height: item.size[1]
		}, anchor, RENDER_SCALE_FACTOR);
		const pos = [c.x, c.y];
		const size = [c.width, c.height];
		applySnap(pos);
		applySnap(size, "ceil");
		return [
			pos[0],
			pos[1],
			size[0],
			size[1]
		];
	}
	function normalize(item) {
		const [x, y, width, height] = normalizedBounds(item);
		item.pos = [x, y];
		item.size = [width, height];
	}
	for (const node of graph.nodes) normalize(node);
	for (const reroute of graph.reroutes.values()) {
		const p = unprojectPoint({
			x: reroute.pos[0],
			y: reroute.pos[1]
		}, anchor, RENDER_SCALE_FACTOR);
		const pos = [p.x, p.y];
		applySnap(pos);
		reroute.pos = pos;
	}
	for (const group of graph.groups) group.boundingRect.set(normalizedBounds(group));
	if ("inputNode" in graph && "outputNode" in graph) {
		for (const ioNode of [graph.inputNode, graph.outputNode]) if (ioNode) normalize(ioNode);
	}
	graph.extra.workflowRendererVersion = "Vue-corrected";
	return true;
}
// src/scripts/metadata/legacyComment.ts
var parseBlob = (comment) => {
	try {
		const parsed = parseJsonWithNonFinite(comment);
		if (typeof parsed !== "object" || parsed === null) return null;
		return Array.isArray(parsed) ? null : parsed;
	} catch {
		return null;
	}
};
/** Old VHS stored `prompt` as a JSON string inside the JSON comment. */
var readField = (value) => {
	if (typeof value !== "string") return value;
	try {
		const parsed = parseJsonWithNonFinite(value);
		return typeof parsed === "object" && parsed !== null ? parsed : void 0;
	} catch {
		return;
	}
};
/**
* Reads the workflow and prompt out of a `comment` tag that holds the whole
* metadata dict as one JSON object, as VideoHelperSuite's Video Combine wrote
* MP4/WebM/MKV outputs before January 2026.
*/
function getFromLegacyComment(comment) {
	const blob = parseBlob(comment);
	if (!blob) return {};
	const metadata = {};
	const workflow = readField(blob.workflow);
	if (workflow) metadata.workflow = workflow;
	const prompt = readField(blob.prompt);
	if (prompt) metadata.prompt = prompt;
	return metadata;
}
/**
* Fills `workflow`/`prompt` from a legacy JSON `comment` when the file has
* neither under its own key. Files that do carry the keys are left alone.
*/
function withLegacyCommentFallback(metadata, comment) {
	if (metadata.workflow || metadata.prompt) return metadata;
	if (typeof comment !== "string") return metadata;
	return {
		...metadata,
		...getFromLegacyComment(comment)
	};
}
window.comfyAPI = window.comfyAPI || {};
window.comfyAPI.legacyComment = window.comfyAPI.legacyComment || {};
window.comfyAPI.legacyComment.getFromLegacyComment = getFromLegacyComment;
window.comfyAPI.legacyComment.withLegacyCommentFallback = withLegacyCommentFallback;
// src/scripts/metadata/ebml.ts
var WEBM_SIGNATURE = [
	26,
	69,
	223,
	163
];
var MAX_READ_BYTES$2 = 2097152;
var EBML_ID = {
	SIMPLE_TAG: new Uint8Array([103, 200]),
	TAG_NAME: new Uint8Array([69, 163]),
	TAG_VALUE: new Uint8Array([68, 135])
};
var ASCII = {
	OPEN_BRACE: 123,
	NULL: 0,
	PRINTABLE_MIN: 32,
	PRINTABLE_MAX: 126
};
var MASK = {
	MSB: 128,
	ALL_BITS_SET: -1
};
var hasWebmSignature = (data) => WEBM_SIGNATURE.every((byte, index) => data[index] === byte);
var readVint = (data, pos) => {
	if (pos >= data.length) return null;
	const byte = data[pos];
	if ((byte & MASK.MSB) === MASK.MSB) return {
		value: byte & ~MASK.MSB,
		length: 1
	};
	const length = findFirstSetBitPosition(byte);
	if (length === 0 || pos + length > data.length) return null;
	return {
		value: calculateVintValue(data, pos, length),
		length
	};
};
var calculateVintValue = (data, pos, length) => {
	let value = data[pos] & 255 >> length;
	for (let i = 1; i < length; i++) value = value << 8 | data[pos + i];
	const allBitsSet = Math.pow(2, 7 * length) - 1;
	return value === allBitsSet ? MASK.ALL_BITS_SET : value;
};
var findFirstSetBitPosition = (byte) => {
	for (let mask = MASK.MSB, position = 1; mask !== 0; mask >>= 1, position++) if ((byte & mask) !== 0) return position;
	return 0;
};
var matchesId = (data, pos, id) => {
	if (pos + id.length > data.length) return false;
	for (let i = 0; i < id.length; i++) if (data[pos + i] !== id[i]) return false;
	return true;
};
var findNextTag = (data, pos) => {
	if (!matchesId(data, pos, EBML_ID.SIMPLE_TAG)) return null;
	const tagSize = readVint(data, pos + 2);
	if (!tagSize || tagSize.value <= 0) return null;
	const tagEnd = pos + 2 + tagSize.length + tagSize.value;
	if (tagEnd > data.length) return null;
	return {
		tagEnd,
		contents: extractTagContents(data, pos + 2 + tagSize.length, tagEnd)
	};
};
var extractTagContents = (data, start, end) => {
	const nameInfo = findElementsInTag(data, start, end, EBML_ID.TAG_NAME);
	const valueInfo = findElementsInTag(data, start, end, EBML_ID.TAG_VALUE);
	if (!nameInfo || !valueInfo) return null;
	return {
		name: nameInfo,
		value: valueInfo
	};
};
var findElementsInTag = (data, start, end, id) => {
	for (let pos = start; pos < end - 1;) {
		if (matchesId(data, pos, id)) {
			const size = readVint(data, pos + 2);
			if (size && size.value > 0) return {
				pos: pos + 2 + size.length,
				len: size.value
			};
		}
		pos++;
	}
	return null;
};
var processTagContents = (data, contents, meta) => {
	try {
		const name = extractEbmlTagName(data, contents.name.pos, contents.name.len);
		if (!name) return;
		const value = extractEbmlTagValue(data, name, contents.value.pos, contents.value.len);
		if (value !== null) meta[name.toLowerCase()] = value;
	} catch {}
};
var extractEbmlTagValue = (data, name, pos, len) => {
	if (name === ComfyMetadataTags.PROMPT || name === ComfyMetadataTags.WORKFLOW) return readJson(data, pos, len);
	return ebmlToString(data, pos, len);
};
var extractEbmlTagName = (data, start, length) => {
	if (length <= 0) return null;
	const textRange = findReadableTextRange(data, start, length);
	if (!textRange) return null;
	return new TextDecoder().decode(data.subarray(textRange.start, textRange.end)).trim();
};
var findReadableTextRange = (data, start, length) => {
	const isPrintableAscii = (byte) => byte >= ASCII.PRINTABLE_MIN && byte <= ASCII.PRINTABLE_MAX;
	let textStart = start;
	while (textStart < start + length && !isPrintableAscii(data[textStart])) textStart++;
	if (textStart >= start + length) return null;
	let textEnd = textStart;
	while (textEnd < start + length && data[textEnd] !== ASCII.NULL) textEnd++;
	return {
		start: textStart,
		end: textEnd
	};
};
var readJson = (data, start, length) => {
	if (length <= 0) return null;
	const nullTerminatorPos = findNullTerminator(data, start, length);
	const jsonStartPos = findJsonStart(data, start, nullTerminatorPos - start);
	if (jsonStartPos === null) return null;
	return parseJsonText(decodeJsonText(data, jsonStartPos, nullTerminatorPos));
};
var decodeJsonText = (data, start, end) => {
	return new TextDecoder().decode(data.subarray(start, end));
};
var parseJsonText = (jsonText) => {
	const jsonEndPos = findJsonEnd(jsonText);
	if (jsonEndPos === null) return null;
	try {
		return parseJsonWithNonFinite(jsonText.substring(0, jsonEndPos));
	} catch {
		return null;
	}
};
var findNullTerminator = (data, start, maxLength) => {
	const end = Math.min(start + maxLength, data.length);
	for (let pos = start; pos < end; pos++) if (data[pos] === ASCII.NULL) return pos;
	return end;
};
var findJsonStart = (data, start, length) => {
	for (let pos = start; pos < start + length; pos++) if (data[pos] === ASCII.OPEN_BRACE) return pos;
	return null;
};
var findJsonEnd = (text) => {
	let braceCount = 1;
	let pos = 1;
	while (braceCount > 0 && pos < text.length) {
		if (text[pos] === "{") braceCount++;
		if (text[pos] === "}") braceCount--;
		pos++;
	}
	return braceCount === 0 ? pos : null;
};
var ebmlToString = (data, start, length) => {
	if (length <= 0) return "";
	const endPos = findNullTerminator(data, start, length);
	return new TextDecoder().decode(data.subarray(start, endPos)).trim();
};
var parseMetadata = (data) => {
	const meta = {};
	for (let pos = 0; pos < data.length - 2;) {
		const tagInfo = findNextTag(data, pos);
		if (!tagInfo) {
			pos++;
			continue;
		}
		const { tagEnd, contents } = tagInfo;
		if (contents) processTagContents(data, contents, meta);
		pos = tagEnd;
	}
	return withLegacyCommentFallback(meta, meta.comment);
};
var parseWebmBuffer = (buffer) => {
	try {
		const data = new Uint8Array(buffer);
		if (data.length < 4 || !hasWebmSignature(data)) return {};
		return parseMetadata(data);
	} catch {
		return {};
	}
};
/**
* Extracts ComfyUI Workflow metadata from a WebM file
* @param file - The WebM file to extract metadata from
*/
async function getFromWebmFile(file) {
	const buffer = await readFileAsArrayBuffer(file, MAX_READ_BYTES$2);
	if (!buffer) return {};
	return parseWebmBuffer(buffer);
}
window.comfyAPI = window.comfyAPI || {};
window.comfyAPI.ebml = window.comfyAPI.ebml || {};
window.comfyAPI.ebml.getFromWebmFile = getFromWebmFile;
// src/scripts/metadata/gltf.ts
var MAX_READ_BYTES$1 = 1 << 20;
var isJsonChunk = (chunk) => !!chunk && chunk.chunkTypeIdentifier === ASCII$1.JSON;
var isValidChunkRange = (start, length, bufferSize) => start + length <= bufferSize;
var byteArrayToString = (bytes) => new TextDecoder().decode(bytes);
var parseGltfBinaryHeader = (dataView) => {
	if (dataView.byteLength < GltfSizeBytes.HEADER) return null;
	const magicNumber = dataView.getUint32(0, true);
	if (magicNumber !== ASCII$1.GLTF) return null;
	return {
		magicNumber,
		gltfFormatVersion: dataView.getUint32(4, true),
		totalLengthBytes: dataView.getUint32(8, true)
	};
};
var parseChunkHeaderAtOffset = (dataView, offset) => {
	if (offset + GltfSizeBytes.CHUNK_HEADER > dataView.byteLength) return null;
	return {
		chunkLengthBytes: dataView.getUint32(offset, true),
		chunkTypeIdentifier: dataView.getUint32(offset + 4, true)
	};
};
var extractJsonChunk = (buffer) => {
	const dataView = new DataView(buffer);
	if (!parseGltfBinaryHeader(dataView)) return null;
	const chunkOffset = GltfSizeBytes.HEADER;
	const firstChunk = parseChunkHeaderAtOffset(dataView, chunkOffset);
	if (!firstChunk || !isJsonChunk(firstChunk)) return null;
	const jsonStart = chunkOffset + GltfSizeBytes.CHUNK_HEADER;
	if (!isValidChunkRange(jsonStart, firstChunk.chunkLengthBytes, dataView.byteLength)) return null;
	return {
		start: jsonStart,
		length: firstChunk.chunkLengthBytes
	};
};
var extractJsonChunkData = (buffer) => {
	const chunkLocation = extractJsonChunk(buffer);
	if (!chunkLocation) return null;
	return new Uint8Array(buffer, chunkLocation.start, chunkLocation.length);
};
var parseJson = (text) => {
	try {
		return parseJsonWithNonFinite(text);
	} catch {
		return null;
	}
};
var isJsonObject = (value) => typeof value === "object" && value !== null;
var parseMetadataValue = (value) => {
	const parsed = typeof value === "string" ? parseJson(value) : value;
	return isJsonObject(parsed) ? parsed : void 0;
};
var extractComfyMetadata = (jsonData) => {
	const metadata = {};
	const { asset } = jsonData;
	if (!isJsonObject(asset) || !isJsonObject(asset.extras)) return metadata;
	const { extras } = asset;
	if (extras.workflow) {
		const parsedValue = parseMetadataValue(extras.workflow);
		if (parsedValue) metadata[ComfyMetadataTags.WORKFLOW.toLowerCase()] = parsedValue;
	}
	if (extras.prompt) {
		const parsedValue = parseMetadataValue(extras.prompt);
		if (parsedValue) metadata[ComfyMetadataTags.PROMPT.toLowerCase()] = parsedValue;
	}
	return metadata;
};
var processGltfFileBuffer = (buffer) => {
	const jsonChunk = extractJsonChunkData(buffer);
	if (!jsonChunk) return {};
	const parsedJson = parseJson(byteArrayToString(jsonChunk));
	if (!isJsonObject(parsedJson)) return {};
	return extractComfyMetadata(parsedJson);
};
/**
* Extract ComfyUI metadata from a GLTF binary file (GLB)
*/
async function getGltfBinaryMetadata(file) {
	const buffer = await readFileAsArrayBuffer(file, MAX_READ_BYTES$1);
	if (!buffer) return {};
	try {
		return processGltfFileBuffer(buffer);
	} catch {
		return {};
	}
}
window.comfyAPI = window.comfyAPI || {};
window.comfyAPI.gltf = window.comfyAPI.gltf || {};
window.comfyAPI.gltf.getGltfBinaryMetadata = getGltfBinaryMetadata;
// src/scripts/metadata/isobmff.ts
var MAX_READ_BYTES = 67108864;
var LARGE_HEADER_BYTES = 16;
var BOX_TYPES = {
	USER_DATA: [
		117,
		100,
		116,
		97
	],
	META_DATA: [
		109,
		101,
		116,
		97
	],
	ITEM_LIST: [
		105,
		108,
		115,
		116
	],
	KEYS: [
		107,
		101,
		121,
		115
	],
	DATA: [
		100,
		97,
		116,
		97
	],
	MOVIE: [
		109,
		111,
		111,
		118
	],
	COMMENT: [
		169,
		99,
		109,
		116
	]
};
var SIZES = {
	HEADER: 8,
	VERSION: 4,
	LOCALE: 4,
	ITEM_MIN: 8
};
var bufferMatchesBoxType = (data, pos, boxType) => {
	if (pos + 4 > data.length) return false;
	for (let i = 0; i < 4; i++) if (data[pos + i] !== boxType[i]) return false;
	return true;
};
var readUint32 = (data, pos) => {
	if (pos + 4 > data.length) return 0;
	return data[pos] << 24 | data[pos + 1] << 16 | data[pos + 2] << 8 | data[pos + 3];
};
var findIsobmffBoxByType = (data, startPos, endPos, boxType) => {
	for (let pos = startPos; pos < endPos - 8; pos++) {
		const size = readUint32(data, pos);
		if (size < SIZES.ITEM_MIN) continue;
		if (bufferMatchesBoxType(data, pos + 4, boxType)) return {
			start: pos + SIZES.HEADER,
			end: pos + size
		};
		if (pos + size > endPos) return null;
		pos += size - 1;
	}
	return null;
};
var extractJson = (data, start, end) => {
	let jsonStart = start;
	while (jsonStart < end && data[jsonStart] !== ASCII$1.OPEN_BRACE) jsonStart++;
	if (jsonStart >= end) return null;
	try {
		return parseJsonWithNonFinite(new TextDecoder().decode(data.slice(jsonStart, end)));
	} catch {
		return null;
	}
};
var readUtf8String = (data, start, end) => new TextDecoder().decode(data.slice(start, end));
var parseKeysBox = (data, keysBoxStart, keysBoxEnd) => {
	const keysMap = /* @__PURE__ */ new Map();
	let pos = keysBoxStart + 4;
	if (pos + 4 > keysBoxEnd) return keysMap;
	const entryCount = readUint32(data, pos);
	pos += 4;
	for (let i = 1; i <= entryCount; i++) {
		if (pos + SIZES.HEADER > keysBoxEnd) break;
		const keySize = readUint32(data, pos);
		pos += SIZES.HEADER;
		const keyNameEnd = pos + keySize - SIZES.HEADER;
		if (keySize < SIZES.ITEM_MIN || keyNameEnd > keysBoxEnd) break;
		const keyName = readUtf8String(data, pos, keyNameEnd);
		keysMap.set(i, keyName);
		pos = keyNameEnd;
	}
	return keysMap;
};
var extractMetadataValueFromDataBox = (data, dataBoxStart, dataBoxEnd, keyName) => {
	const valueStart = dataBoxStart + SIZES.VERSION + SIZES.LOCALE;
	if (valueStart >= dataBoxEnd) return null;
	const lowerKeyName = keyName.toLowerCase();
	if (lowerKeyName === ComfyMetadataTags.PROMPT.toLowerCase() || lowerKeyName === ComfyMetadataTags.WORKFLOW.toLowerCase()) return extractJson(data, valueStart, dataBoxEnd);
	return null;
};
var parseIlstItem = (data, itemStart, itemEnd, keysMap, metadata) => {
	if (itemStart + SIZES.HEADER > itemEnd) return;
	const itemIndex = readUint32(data, itemStart + 4);
	const keyName = keysMap.get(itemIndex);
	if (!keyName) {
		if (bufferMatchesBoxType(data, itemStart + 4, BOX_TYPES.COMMENT)) readCommentItem(data, itemStart, itemEnd, metadata);
		return;
	}
	const dataBox = findIsobmffBoxByType(data, itemStart + SIZES.HEADER, itemEnd, BOX_TYPES.DATA);
	if (dataBox) {
		const value = extractMetadataValueFromDataBox(data, dataBox.start, dataBox.end, keyName);
		if (value !== null) metadata[keyName.toLowerCase()] = value;
	}
};
var readCommentItem = (data, itemStart, itemEnd, metadata) => {
	const dataBox = findIsobmffBoxByType(data, itemStart + SIZES.HEADER, itemEnd, BOX_TYPES.DATA);
	if (!dataBox) return;
	const valueStart = dataBox.start + SIZES.VERSION + SIZES.LOCALE;
	if (valueStart >= dataBox.end) return;
	metadata.comment = readUtf8String(data, valueStart, dataBox.end);
};
var parseIlstBox = (data, ilstStart, ilstEnd, keysMap, metadata) => {
	let pos = ilstStart;
	while (pos < ilstEnd - SIZES.HEADER) {
		const itemSize = readUint32(data, pos);
		if (itemSize <= SIZES.HEADER || pos + itemSize > ilstEnd) break;
		parseIlstItem(data, pos, pos + itemSize, keysMap, metadata);
		pos += itemSize;
	}
};
var findUserDataBox = (data) => {
	const topLevelBox = findIsobmffBoxByType(data, 0, data.length, BOX_TYPES.USER_DATA);
	if (topLevelBox) return topLevelBox;
	const moovBox = findIsobmffBoxByType(data, 0, data.length, BOX_TYPES.MOVIE);
	if (!moovBox) return null;
	return findIsobmffBoxByType(data, moovBox.start, moovBox.end, BOX_TYPES.USER_DATA);
};
var parseIsobmffMetadata = (data) => {
	const metadata = {};
	const userDataBox = findUserDataBox(data);
	if (!userDataBox) return metadata;
	const metaBox = findIsobmffBoxByType(data, userDataBox.start, userDataBox.end, BOX_TYPES.META_DATA);
	if (!metaBox) return metadata;
	const metaContentStart = metaBox.start + SIZES.VERSION;
	const keysBox = findIsobmffBoxByType(data, metaContentStart, metaBox.end, BOX_TYPES.KEYS);
	const keysMap = keysBox ? parseKeysBox(data, keysBox.start, keysBox.end) : /* @__PURE__ */ new Map();
	const ilstBox = findIsobmffBoxByType(data, metaContentStart, metaBox.end, BOX_TYPES.ITEM_LIST);
	if (!ilstBox) return metadata;
	parseIlstBox(data, ilstBox.start, ilstBox.end, keysMap, metadata);
	return withLegacyCommentFallback(metadata, metadata.comment);
};
var readFileRange = async (file, start, end) => {
	const buffer = await readFileAsArrayBuffer(new File([file.slice(start, end)], file.name));
	return buffer ? new Uint8Array(buffer) : null;
};
var readBoxSize = (header) => {
	if (header.length < SIZES.HEADER) return null;
	const size = readUint32(header, 0) >>> 0;
	if (size !== 1) return size >= SIZES.HEADER ? size : null;
	if (header.length < LARGE_HEADER_BYTES) return null;
	const largeSize = (readUint32(header, 8) >>> 0) * 2 ** 32 + (readUint32(header, 12) >>> 0);
	return largeSize >= LARGE_HEADER_BYTES ? largeSize : null;
};
var findTopLevelMetadataBox = async (file) => {
	let movieBox = null;
	let pos = 0;
	while (pos + SIZES.HEADER <= file.size) {
		const header = await readFileRange(file, pos, pos + LARGE_HEADER_BYTES);
		if (!header) break;
		const size = readBoxSize(header);
		if (!size || size > file.size - pos) break;
		const box = {
			start: pos,
			end: pos + size
		};
		if (bufferMatchesBoxType(header, 4, BOX_TYPES.USER_DATA)) return box;
		if (!movieBox && bufferMatchesBoxType(header, 4, BOX_TYPES.MOVIE)) movieBox = box;
		pos += size;
	}
	return movieBox;
};
var readMetadataRegion = async (file) => {
	if (file.size > MAX_READ_BYTES) {
		const box = await findTopLevelMetadataBox(file);
		if (box && box.end - box.start <= MAX_READ_BYTES) return readFileRange(file, box.start, box.end);
	}
	const buffer = await readFileAsArrayBuffer(file, MAX_READ_BYTES);
	return buffer ? new Uint8Array(buffer) : null;
};
/**
* Extracts ComfyUI Workflow metadata from an ISO Base Media File Format (ISOBMFF) file
* (e.g., MP4, MOV) by parsing the `udta.meta.keys` and `udta.meta.ilst` boxes,
* falling back to a JSON '©cmt' comment (legacy VideoHelperSuite outputs).
* @param file - The file to extract metadata from.
*/
async function getFromIsobmffFile(file) {
	const data = await readMetadataRegion(file);
	if (!data) return {};
	try {
		return parseIsobmffMetadata(data);
	} catch (e) {
		console.error("Parser: Error parsing ISOBMFF metadata:", e);
		return {};
	}
}
window.comfyAPI = window.comfyAPI || {};
window.comfyAPI.isobmff = window.comfyAPI.isobmff || {};
window.comfyAPI.isobmff.getFromIsobmffFile = getFromIsobmffFile;
// src/scripts/metadata/json.ts
function getDataFromJSON(file) {
	return new Promise((resolve) => {
		const reader = new FileReader();
		reader.onload = async () => {
			try {
				if (typeof reader.result !== "string") {
					resolve(void 0);
					return;
				}
				const jsonContent = parseJsonWithNonFinite(reader.result);
				if (jsonContent.templates) {
					resolve({ templates: jsonContent.templates });
					return;
				}
				if (isApiJson(jsonContent)) {
					resolve({ prompt: jsonContent });
					return;
				}
				resolve({ workflow: jsonContent });
			} catch {
				resolve(void 0);
			}
		};
		reader.onerror = () => resolve(void 0);
		reader.onabort = () => resolve(void 0);
		reader.readAsText(file);
	});
}
function isApiJson(data) {
	return isObject(data) && Object.values(data).every((v) => v.class_type);
}
window.comfyAPI = window.comfyAPI || {};
window.comfyAPI.json = window.comfyAPI.json || {};
window.comfyAPI.json.getDataFromJSON = getDataFromJSON;
// src/scripts/metadata/mp3.ts
var NULL$1 = "\0";
/** Extracts the JSON text from an `<key>\0{...}\0` ID3 text frame. */
function readNullTerminatedJson(header, key) {
	const frameStart = header.indexOf(`${key}${NULL$1}{`);
	if (frameStart === -1) return void 0;
	const jsonStart = frameStart + key.length + 1;
	const jsonEnd = header.indexOf(`}${NULL$1}`, jsonStart);
	if (jsonEnd === -1) return void 0;
	return header.slice(jsonStart, jsonEnd + 1);
}
async function getMp3Metadata(file) {
	const arrayBuffer = await readFileAsArrayBuffer(file);
	if (!arrayBuffer) return {
		prompt: void 0,
		workflow: void 0
	};
	const sig_bytes = new Uint8Array(arrayBuffer, 0, 3);
	if ((sig_bytes[0] != 255 || sig_bytes[1] != 251) && (sig_bytes[0] != 73 || sig_bytes[1] != 68 || sig_bytes[2] != 51)) console.error("Invalid file signature.");
	let header = "";
	while (header.length < arrayBuffer.byteLength) {
		const page = String.fromCharCode(...new Uint8Array(arrayBuffer, header.length, Math.min(4096, arrayBuffer.byteLength - header.length)));
		header += page;
		if (page.match("ÿû")) break;
	}
	let workflow;
	let prompt;
	const prompt_s = readNullTerminatedJson(header, "prompt");
	if (prompt_s) try {
		prompt = parseJsonWithNonFinite(prompt_s);
	} catch (e) {
		console.error("Failed to parse MP3 prompt metadata", e);
	}
	const workflow_s = readNullTerminatedJson(header, "workflow");
	if (workflow_s) try {
		workflow = parseJsonWithNonFinite(workflow_s);
	} catch (e) {
		console.error("Failed to parse MP3 workflow metadata", e);
	}
	return {
		prompt,
		workflow
	};
}
window.comfyAPI = window.comfyAPI || {};
window.comfyAPI.mp3 = window.comfyAPI.mp3 || {};
window.comfyAPI.mp3.getMp3Metadata = getMp3Metadata;
// src/scripts/metadata/ogg.ts
var NULL = "\0";
/** Extracts the JSON text from a `<key>={...}` Vorbis comment ending at a null byte. */
function readVorbisCommentJson(header, key) {
	const commentStart = header.indexOf(`${key}={`);
	if (commentStart === -1) return void 0;
	const jsonStart = commentStart + key.length + 1;
	const firstClose = header.indexOf("}", jsonStart);
	if (firstClose === -1) return void 0;
	const commentEnd = header.indexOf(NULL, firstClose);
	if (commentEnd === -1) return void 0;
	return header.slice(jsonStart, commentEnd).match(/\{.*\}/)?.[0];
}
async function getOggMetadata(file) {
	const arrayBuffer = await readFileAsArrayBuffer(file);
	if (!arrayBuffer) return {
		prompt: void 0,
		workflow: void 0
	};
	if (String.fromCharCode(...new Uint8Array(arrayBuffer, 0, 4)) !== "OggS") console.error("Invalid file signature.");
	let oggs = 0;
	let header = "";
	while (header.length < arrayBuffer.byteLength) {
		const page = String.fromCharCode(...new Uint8Array(arrayBuffer, header.length, Math.min(4096, arrayBuffer.byteLength - header.length)));
		if (page.match("OggS\0")) oggs++;
		header += page;
		if (oggs > 1) break;
	}
	let workflow;
	let prompt;
	const prompt_s = readVorbisCommentJson(header, "prompt");
	if (prompt_s) try {
		prompt = parseJsonWithNonFinite(prompt_s);
	} catch (e) {
		console.error("Failed to parse Ogg prompt metadata", e);
	}
	const workflow_s = readVorbisCommentJson(header, "workflow");
	if (workflow_s) try {
		workflow = parseJsonWithNonFinite(workflow_s);
	} catch (e) {
		console.error("Failed to parse Ogg workflow metadata", e);
	}
	return {
		prompt,
		workflow
	};
}
window.comfyAPI = window.comfyAPI || {};
window.comfyAPI.ogg = window.comfyAPI.ogg || {};
window.comfyAPI.ogg.getOggMetadata = getOggMetadata;
// src/scripts/metadata/svg.ts
async function getSvgMetadata(file) {
	const text = await file.text();
	const metadataMatch = /<metadata>\s*<!\[CDATA\[([\s\S]*?)\]\]>\s*<\/metadata>/i.exec(text);
	if (metadataMatch && metadataMatch[1]) try {
		return parseJsonWithNonFinite(metadataMatch[1].trim());
	} catch (error) {
		console.error("Error parsing SVG metadata:", error);
		return {};
	}
	return {};
}
window.comfyAPI = window.comfyAPI || {};
window.comfyAPI.svg = window.comfyAPI.svg || {};
window.comfyAPI.svg.getSvgMetadata = getSvgMetadata;
// src/scripts/metadata/parser.ts
async function getWorkflowDataFromFile(file) {
	if (file.type === "image/png") return await getFromPngFile(file);
	if (file.type === "image/avif") return await getFromAvifFile(file);
	if (file.type === "image/webp") {
		const pngInfo = await getFromWebpFile(file);
		return {
			workflow: pngInfo.workflow || pngInfo.Workflow,
			prompt: pngInfo.prompt || pngInfo.Prompt
		};
	}
	if (file.type === "audio/mpeg") return await getMp3Metadata(file);
	if (file.type === "audio/ogg") return await getOggMetadata(file);
	if (file.type === "audio/flac" || file.type === "audio/x-flac") {
		const pngInfo = await getFromFlacFile(file);
		return {
			workflow: pngInfo.workflow || pngInfo.Workflow,
			prompt: pngInfo.prompt || pngInfo.Prompt
		};
	}
	if (file.type === "video/webm" || file.type === "video/x-matroska" || file.type === "video/matroska" || file.name.toLowerCase().endsWith(".mkv")) return await getFromWebmFile(file);
	if (file.name.endsWith(".mp4") || file.name.endsWith(".mov") || file.name.endsWith(".m4v") || file.type === "video/mp4" || file.type === "video/quicktime" || file.type === "video/x-m4v") return await getFromIsobmffFile(file);
	if (file.type === "image/svg+xml" || file.name.endsWith(".svg")) return await getSvgMetadata(file);
	if (file.type === "model/gltf-binary" || file.name.endsWith(".glb")) return await getGltfBinaryMetadata(file);
	if (file.name.endsWith(".latent") || file.name.endsWith(".safetensors")) return await getFromLatentFile(file);
	if (file.type === "application/json" || file.name.endsWith(".json")) return getDataFromJSON(file);
}
window.comfyAPI = window.comfyAPI || {};
window.comfyAPI.parser = window.comfyAPI.parser || {};
window.comfyAPI.parser.getWorkflowDataFromFile = getWorkflowDataFromFile;
// src/scripts/app.ts
function isMeshModelFile(file) {
	const name = file.name.toLowerCase();
	return SUPPORTED_MESH_EXTENSIONS.has(name.slice(name.lastIndexOf(".")));
}
var dropActivationCollector = Symbol("dropActivationCollector");
function reportActiveWorkflowIfCurrent(workflow) {
	if (!workflow) return;
	const workflowStore = useWorkflowStore();
	if (workflowStore.isActive(workflow)) workflowStore.reportUserActivation(workflow);
}
function reportUserGraphActivation(workflow, options) {
	if (!workflow) return;
	const collect = options?.[dropActivationCollector];
	if (collect) {
		collect(workflow);
		return;
	}
	if (options?.initiator === "user") reportActiveWorkflowIfCurrent(workflow);
}
function forwardActivationOptions(options) {
	const collect = options?.[dropActivationCollector];
	return {
		...options?.initiator && { initiator: options.initiator },
		...collect && { [dropActivationCollector]: collect }
	};
}
function sanitizeNodeName(string) {
	const entityMap = {
		"&": "",
		"<": "",
		">": "",
		"\"": "",
		"'": "",
		"`": "",
		"=": ""
	};
	return string.replace(/[&<>"'`=]/g, function fromEntityMap(s) {
		return entityMap[s];
	});
}
function isOwnedByWorkflow(graph) {
	return useWorkflowStore().workflows.some((workflow) => workflow.graph === graph);
}
function createNodeOutputsMutationView(outputs, commit) {
	const views = /* @__PURE__ */ new WeakMap();
	const wrapNestedValue = (id, value) => {
		if (value === null || typeof value !== "object") return value;
		const existing = views.get(value)?.get(id);
		if (existing) return existing;
		const view = createMutationView(value, {
			commit: () => commit(id, outputs[id]),
			mapValue: (_property, nestedValue) => wrapNestedValue(id, nestedValue)
		});
		const viewsById = views.get(value) ?? /* @__PURE__ */ new Map();
		viewsById.set(id, view);
		views.set(value, viewsById);
		return view;
	};
	return new Proxy(outputs, {
		get(target, property) {
			const value = Reflect.get(target, property, target);
			if (typeof value === "function") return value.bind(target);
			return wrapNestedValue(String(property), value);
		},
		set(target, property, value) {
			const previous = Reflect.get(target, property, target);
			const updated = Reflect.set(target, property, value, target);
			if (updated && previous !== value) commit(String(property), value);
			return updated;
		},
		deleteProperty(target, property) {
			const existed = Reflect.has(target, property);
			const deleted = Reflect.deleteProperty(target, property);
			if (deleted && existed) commit(String(property), void 0);
			return deleted;
		}
	});
}
function toNodeDefs(response) {
	const translateNodeDef = (def) => {
		return {
			...def,
			category: (typeof def.category === "string" ? def.category : "").split("/").map((category) => st(`nodeCategories.${normalizeI18nKey(category)}`, category)).join("/")
		};
	};
	const isNodeDef = (value) => typeof value === "object" && value !== null && typeof value.name === "string";
	const entries = typeof response === "object" && response !== null && !Array.isArray(response) ? Object.entries(response) : [];
	const defs = Object.fromEntries(entries.filter((entry) => isNodeDef(entry[1])));
	setBackendNodeText(Object.values(defs));
	return toolkit.mapValues(defs, (def) => translateNodeDef(def));
}
var ComfyApp = class ComfyApp {
	queueSubmission = new QueueSubmission(this);
	/**
	* Content Clipboard, kept as statics for custom-node compatibility.
	* State lives in `@/scripts/clipspace`.
	*/
	static get clipspace() {
		return clipspace.current;
	}
	static set clipspace(value) {
		clipspace.current = value;
	}
	static get clipspace_invalidate_handler() {
		return clipspace.invalidateHandler;
	}
	static set clipspace_invalidate_handler(value) {
		clipspace.invalidateHandler = value;
	}
	static get clipspace_return_node() {
		return clipspace.returnNode;
	}
	static set clipspace_return_node(value) {
		clipspace.returnNode = value;
	}
	static open_maskeditor = null;
	static get maskeditor_is_opended() {
		return clipspace.maskEditorIsOpened;
	}
	static set maskeditor_is_opended(value) {
		clipspace.maskEditorIsOpened = value;
	}
	static copyToClipspace = copyToClipspace;
	static pasteFromClipspace = pasteFromClipspace;
	vueAppReady;
	api;
	ui;
	extensionManager;
	nodeOutputsData = {};
	_nodeOutputs = createNodeOutputsMutationView(this.nodeOutputsData, (id, output) => {
		if (!this.vueAppReady) return;
		const store = useNodeOutputStore();
		if (output === void 0) store.removeOutputFromLegacy(id);
		else store.setOutputFromLegacy(id, output);
	});
	nodePreviewImages;
	rootGraphRef = shallowRef(void 0);
	get rootGraphInternal() {
		return this.rootGraphRef.value;
	}
	set rootGraphInternal(graph) {
		this.rootGraphRef.value = graph;
	}
	/** @deprecated Use {@link rootGraph} instead */
	get graph() {
		return this.rootGraphInternal;
	}
	get rootGraph() {
		if (!this.rootGraphInternal) console.error("ComfyApp graph accessed before initialization");
		return this.rootGraphInternal;
	}
	get rootGraphOrUndefined() {
		return this.rootGraphInternal;
	}
	/**
	* Whether the root graph has been initialized. Safe to check without
	* triggering error logs, and reactive, so it can be watched.
	*/
	get isGraphReady() {
		return !!this.rootGraphInternal;
	}
	canvasInternal;
	/** The canvas, once {@link setup} has created it. Accessing it earlier is a bug. */
	get canvas() {
		return this.canvasInternal;
	}
	set canvas(value) {
		this.canvasInternal = value;
	}
	/** Same as {@link canvas}, but `undefined` before {@link setup} creates it. */
	get canvasOrUndefined() {
		return this.canvasInternal;
	}
	dragOverNode = null;
	canvasElRef = shallowRef();
	get canvasEl() {
		return unref(this.canvasElRef);
	}
	graphLoadQueue = Promise.resolve();
	fileLoadDiscoveryQueue = Promise.resolve();
	pendingCameras = /* @__PURE__ */ new WeakMap();
	get configuringGraph() {
		return isGraphConfiguring();
	}
	ctx;
	bodyTop;
	bodyLeft;
	bodyRight;
	bodyBottom;
	canvasContainer;
	menu;
	openClipspace = () => {};
	positionConversion;
	/**
	* The node errors from the previous execution.
	* @deprecated Use app.extensionManager.lastNodeErrors instead
	*/
	get lastNodeErrors() {
		return useExecutionErrorStore().lastNodeErrors;
	}
	/**
	* The error from the previous execution.
	* @deprecated Use app.extensionManager.lastExecutionError instead
	*/
	get lastExecutionError() {
		return useExecutionErrorStore().lastExecutionError;
	}
	/**
	* @deprecated Use useExecutionStore().executingNodeId instead
	* TODO: Update to support multiple executing nodes. This getter returns only the first executing node.
	* Consider updating consumers to handle multiple nodes or use executingNodeIds array.
	*/
	get runningNodeId() {
		return useExecutionStore().executingNodeId;
	}
	/**
	* @deprecated Use useWorkspaceStore().shiftDown instead
	*/
	get shiftDown() {
		return useWorkspaceStore().shiftDown;
	}
	/**
	* @deprecated Use useWidgetStore().widgets instead
	*/
	get widgets() {
		const widgetStore = useWidgetStore();
		return Object.assign(Object.fromEntries(widgetStore.widgets.entries()), widgetStore.coreWidgets);
	}
	/**
	* @deprecated storageLocation is always 'server' since
	* https://github.com/comfyanonymous/ComfyUI/commit/53c8a99e6c00b5e20425100f6680cd9ea2652218
	*/
	get storageLocation() {
		return "server";
	}
	/**
	* @deprecated storage migration is no longer needed.
	*/
	get isNewUserSession() {
		return false;
	}
	/**
	* @deprecated Use useExtensionStore().extensions instead
	*/
	get extensions() {
		return useExtensionStore().extensions;
	}
	/**
	* The progress on the current executing node, if the node reports any.
	* @deprecated Use useExecutionStore().executingNodeProgress instead
	*/
	get progress() {
		return useExecutionStore()._executingNodeProgress;
	}
	/**
	* @deprecated Use {@link isImageNode} from @/utils/litegraphUtil instead
	*/
	static isImageNode(node) {
		return isImageNode(node);
	}
	/**
	* Resets the canvas view to the default
	* @deprecated Use {@link useLitegraphService().resetView} instead
	*/
	resetView() {
		useLitegraphService().resetView();
	}
	constructor() {
		this.vueAppReady = false;
		this.api = api;
		this.nodeOutputs = {};
		this.nodePreviewImages = {};
	}
	get nodeOutputs() {
		return this._nodeOutputs;
	}
	set nodeOutputs(value) {
		if (value !== this._nodeOutputs) {
			for (const key of Object.keys(this.nodeOutputsData)) delete this.nodeOutputsData[key];
			Object.assign(this.nodeOutputsData, value);
		}
		if (this.vueAppReady) {
			useNodeOutputStore().replaceOutputsFromLegacy(this.nodeOutputsData);
			useExtensionService().invokeExtensions("onNodeOutputsUpdated", value);
		}
	}
	/**
	* If the user has specified a preferred format to receive preview images in,
	* this function will return that format as a url query param.
	* If the node's outputs are not images, this param should not be used, as it will
	* force the server to load the output file as an image.
	*/
	getPreviewFormatParam() {
		const preview_format = useSettingStore().get("Comfy.PreviewFormat");
		if (preview_format) return `&preview=${preview_format}`;
		else return "";
	}
	getRandParam() {
		return "&rand=" + Math.random();
	}
	static onClipspaceEditorSave() {
		if (clipspace.returnNode) ComfyApp.pasteFromClipspace(clipspace.returnNode);
	}
	static onClipspaceEditorClosed() {
		clipspace.returnNode = null;
	}
	/**
	* Adds a handler allowing drag+drop of files onto the window to load workflows
	*/
	addDropHandler() {
		useEventListener(document, "drop", async (event) => {
			try {
				if (event.defaultPrevented) return;
				event.preventDefault();
				event.stopPropagation();
				const canvas = this.canvas;
				canvas.adjustMouseEvent(event);
				canvas.graph_mouse[0] = event.canvasX;
				canvas.graph_mouse[1] = event.canvasY;
				const n = this.dragOverNode;
				this.dragOverNode = null;
				if (isSelectOnly(canvas)) return;
				if (await n?.onDragDrop?.(event)) return;
				const files = await extractFilesFromDragEvent(event);
				if (files.length === 0) {
					if (event.dataTransfer?.types.includes("application/x-comfy-asset-info")) {
						reportError(/* @__PURE__ */ new Error("Dropped asset card yielded no file"), {
							surface: "graph",
							errorType: "asset_drop_load_failure"
						});
						useToast().warning(t("toastMessages.assetDropFailed"));
					}
					return;
				}
				const workspace = useWorkspaceStore();
				let activatedByDrop;
				try {
					workspace.spinner = true;
					const imageFiles = files.filter(hasImageType);
					const audioFiles = files.filter(hasAudioType);
					const videoFiles = files.filter(hasVideoType);
					const totalMedia = imageFiles.length + audioFiles.length + videoFiles.length;
					const hasMultipleMedia = totalMedia > 1;
					const dropAsMedia = event.altKey && totalMedia > 0;
					const createdNodes = [];
					const handleFileOptions = {
						deferWarnings: true,
						onNodeCreated: (node) => createdNodes.push(node),
						[dropActivationCollector]: (workflow) => {
							activatedByDrop = workflow;
						}
					};
					if (hasMultipleMedia || dropAsMedia) {
						for (const file of files.filter((f) => !isMediaFile(f))) await this.handleFile(file, "file_drop", handleFileOptions);
						if (imageFiles.length > 0) await this.handleFileList(imageFiles);
						if (audioFiles.length > 0) await this.handleAudioFileList(audioFiles);
						if (videoFiles.length > 0) await this.handleVideoFileList(videoFiles);
					} else for (const file of files) await this.handleFile(file, "file_drop", handleFileOptions);
					this.positionNodes(createdNodes);
					if (dropAsMedia) markAltDropUsed();
					else if (activatedByDrop && files.length === 1 && totalMedia === 1) showAltDropHint();
				} finally {
					workspace.spinner = false;
					reportActiveWorkflowIfCurrent(activatedByDrop);
				}
				useWorkflowService().showPendingWarnings(void 0, activatedByDrop ? { opening: "brought_in" } : void 0);
			} catch (error) {
				if (isGraphLoadFailurePresented(error)) return;
				useToast().warning(t("toastMessages.dropFileError", { error: getErrorMessage(error) ?? t("g.unknownError") }));
			}
		});
		useEventListener(this.canvasElRef, "dragleave", async () => {
			if (!this.dragOverNode) return;
			this.dragOverNode = null;
			this.canvas.setDirty(false, true);
		});
		useEventListener(document, "dragover", (e) => e.preventDefault());
		useEventListener(this.canvasElRef, "dragover", (event) => {
			const canvas = this.canvas;
			canvas.adjustMouseEvent(event);
			const node = canvas.graph?.getNodeOnPos(event.canvasX, event.canvasY);
			if (!node?.onDragOver?.(event)) {
				this.dragOverNode = null;
				return;
			}
			this.dragOverNode = node;
			requestAnimationFrame(() => {
				this.canvas.setDirty(false, true);
			});
		}, false);
	}
	/**
	* Handle keypress
	*/
	addProcessKeyHandler() {
		const origProcessKey = LGraphCanvas.prototype.processKey;
		LGraphCanvas.prototype.processKey = function(e) {
			if (!this.graph) return;
			if (e.target instanceof Element && e.target.localName == "input") return;
			if (useKeybindingService().executeCanvasKeybinding(e)) {
				this.graph.change();
				return;
			}
			return origProcessKey.apply(this, [e]);
		};
	}
	/**
	* Handles updates from the API socket
	*/
	addApiUpdateHandlers() {
		api.addEventListener("status", ({ detail }) => {
			this.ui.setStatus(detail);
		});
		api.addEventListener("progress", () => {
			this.canvas.setDirty(true, false);
		});
		api.addEventListener("executing", () => {
			this.canvas.setDirty(true, false);
		});
		api.addEventListener("executed", ({ detail }) => {
			const executionStore = useExecutionStore();
			const isActive = executionStore.rememberStampAndCheckOutputOwner(detail.prompt_id, detail.workflow_id);
			const workflow = executionStore.queuedJobs[detail.prompt_id]?.workflow;
			const graph = workflow ? workflow.graph : isActive ? this.rootGraph : null;
			const executionId = tryNormalizeNodeExecutionId(detail.display_node || detail.node);
			if (!executionId) return;
			if (!isActive) return;
			useNodeOutputStore().setNodeOutputsByExecutionId(executionId, detail.output, { merge: detail.merge });
			if (!graph) return;
			const node = getNodeByExecutionId(graph, executionId);
			if (node && node.onExecuted) node.onExecuted(detail.output);
		});
		api.addEventListener("execution_start", ({ detail }) => {
			const executionStore = useExecutionStore();
			const isActive = executionStore.rememberStampAndCheckActiveWorkflow(detail.prompt_id, detail.workflow_id);
			const workflow = executionStore.queuedJobs[detail.prompt_id]?.workflow;
			const graph = workflow ? workflow.graph : isActive ? this.rootGraph : null;
			if (graph) triggerCallbackOnAllNodes(graph, "onExecutionStart");
		});
		api.addEventListener("execution_error", ({ detail }) => {
			const precondition = resolveAccountPrecondition({
				exceptionType: detail.exception_type,
				exceptionMessage: detail.exception_message
			});
			if (precondition) useAccountPreconditionDialog().open(precondition, {
				nodeType: detail.node_type,
				runRefused: true
			});
			this.canvas.draw(true, true);
		});
		api.addEventListener("b_preview_with_metadata", ({ detail }) => {
			const { blob, displayNodeId, jobId, workflowId } = detail;
			const { setNodePreviewsByExecutionId, revokePreviewsByExecutionId } = useNodeOutputStore();
			const displayNodeExecutionId = tryNormalizeNodeExecutionId(displayNodeId);
			if (!displayNodeExecutionId) return;
			const blobUrl = createSharedObjectUrl(blob);
			useJobPreviewStore().setPreviewUrl(jobId, blobUrl, displayNodeId);
			if (!useExecutionStore().rememberStampAndCheckOutputOwner(jobId, workflowId)) {
				releaseSharedObjectUrl(blobUrl);
				return;
			}
			revokePreviewsByExecutionId(displayNodeExecutionId);
			for (const executionId of getAncestorExecutionIds(displayNodeExecutionId)) setNodePreviewsByExecutionId(executionId, [blobUrl]);
			releaseSharedObjectUrl(blobUrl);
		});
		api.addEventListener("feature_flags", async () => {
			await useNodeReplacementStore().load();
			useDeprecatedNodesStore().rescan(this.rootGraphOrUndefined);
			refreshMissingNodeReplacements();
		});
		useJobModelDownloadStore();
		api.init();
	}
	addConfigureHandler() {
		const configure = LGraph.prototype.configure;
		LGraph.prototype.configure = function(...args) {
			return withGraphConfiguring(() => configure.apply(this, args));
		};
	}
	addAfterConfigureHandler(graph) {
		const { onConfigure } = graph;
		graph.onConfigure = function(...args) {
			triggerCallbackOnAllNodes(this, "onGraphConfigured");
			const r = onConfigure?.apply(this, args);
			triggerCallbackOnAllNodes(this, "onAfterGraphConfigured");
			return r;
		};
	}
	/** Create a root graph wired with the app's per-graph lifecycle hooks. */
	createRootGraph() {
		const graph = new LGraph();
		graph.events.addEventListener("subgraph-created", (e) => {
			try {
				const { subgraph, data } = e.detail;
				useSubgraphService().registerNewSubgraph(subgraph, data);
			} catch (err) {
				console.error("Failed to register subgraph", err);
				useToast().error(t("toastMessages.failedToRegisterSubgraph"), { description: getErrorMessage(err) ?? t("g.unknownError") });
			}
		});
		this.addAfterConfigureHandler(graph);
		applyLegacyGraphPatches(this, graph);
		return graph;
	}
	activateRootGraph(graph) {
		const previous = this.rootGraphInternal;
		if (previous === graph) {
			this.canvas.setGraph(graph);
			return;
		}
		for (const subgraph of graph.subgraphs.values()) useSubgraphService().registerNewSubgraph(subgraph, subgraph.asSerialisable());
		if (previous) unregisterDomWidgets(previous);
		this.emptyWorkflowReturn?.dispose();
		this.rootGraphInternal = graph;
		registerDomWidgets(graph);
		this.canvas.setGraph(graph);
		this.scheduleCameraRestore(graph);
		if (previous && !isOwnedByWorkflow(previous)) previous.clear();
	}
	/** Whether `graph` still waits for the camera restore of its last load to run on a visible canvas. */
	hasPendingCamera(graph) {
		return this.pendingCameras.has(graph);
	}
	scheduleCameraRestore(graph) {
		const pending = this.pendingCameras.get(graph);
		if (!pending) return;
		useCanvasScheduler().schedule({
			key: "graph-load-camera",
			element: this.canvasEl,
			isCurrent: () => this.rootGraphInternal === graph && this.pendingCameras.get(graph) === pending,
			run: () => {
				const viewport = measureViewportFromElement(this.canvasEl);
				applyViewport(viewport, this.canvasEl, this.canvas.bgcanvas, this.canvas);
				pending.fit();
				this.canvas.draw(true, true);
				this.pendingCameras.delete(graph);
			}
		});
	}
	cancelPendingCamera(graph) {
		useCanvasScheduler().cancel("graph-load-camera");
		this.pendingCameras.delete(graph);
	}
	scheduleImportFit(graph) {
		if (!useSettingStore().get("Comfy.EnableWorkflowViewRestore")) return;
		this.pendingCameras.set(graph, {
			workflow: null,
			fit: () => this.fitViewUnlessGraphInView(graph)
		});
		this.scheduleCameraRestore(graph);
	}
	emptyWorkflowReturn;
	/** Frames the first nodes to reach a tab left empty, unless the camera moves. */
	frameNodesArrivingInEmptyWorkflow(graph) {
		this.emptyWorkflowReturn?.dispose();
		const { ds } = this.canvas;
		const scale = ds.scale;
		const [x, y] = ds.offset;
		const cameraMoved = () => ds.scale !== scale || ds.offset[0] !== x || ds.offset[1] !== y;
		const isCurrent = () => this.emptyWorkflowReturn === armed && this.rootGraphInternal === graph && this.canvas.graph === graph;
		const frame = () => useCanvasScheduler().schedule({
			key: "empty-workflow-return-camera",
			element: this.canvasEl,
			isCurrent,
			run: () => {
				armed.dispose();
				if (cameraMoved()) return;
				this.fitViewUnlessGraphInView(graph);
				this.canvas.setDirty(true, true);
			}
		});
		const onNodeAdded = () => {
			if (!isCurrent()) return armed.dispose();
			requestAnimationFrame(frame);
		};
		const armed = { dispose: () => {
			graph.events.removeEventListener("node:added", onNodeAdded);
			if (this.emptyWorkflowReturn === armed) this.emptyWorkflowReturn = void 0;
		} };
		this.emptyWorkflowReturn = armed;
		graph.events.addEventListener("node:added", onNodeAdded);
		if (graph.nodes.length > 0) requestAnimationFrame(frame);
	}
	fitViewUnlessGraphInView(graph) {
		const { ds } = this.canvas;
		const [x, y, width, height] = visibleCanvasViewport(this.canvas);
		const [left, top] = ds.convertCanvasToOffset([x, y]);
		if (width && height && !anyItemOverlapsRect(graph._nodes, [
			left,
			top,
			width / ds.scale,
			height / ds.scale
		])) useLitegraphService().fitView();
	}
	rootGraphForLoad(workflow, clean) {
		if (workflow?.graph) return workflow.graph;
		const current = this.rootGraph;
		if (!clean) return current;
		return isOwnedByWorkflow(current) ? this.createRootGraph() : current;
	}
	/**
	* Set up the app on the page
	*/
	async setup(canvasEl) {
		this.bodyTop = document.getElementById("comfyui-body-top");
		this.bodyLeft = document.getElementById("comfyui-body-left");
		this.bodyRight = document.getElementById("comfyui-body-right");
		this.bodyBottom = document.getElementById("comfyui-body-bottom");
		this.canvasContainer = document.getElementById("graph-canvas-container");
		this.canvasElRef.value = canvasEl;
		const defaultWorkflowReady = initDefaultWorkflow();
		await bootstrapTracer.settle("bootstrap/sync-workflows", () => useWorkspaceStore().workflow.syncWorkflows());
		this.addProcessKeyHandler();
		this.addConfigureHandler();
		this.addApiUpdateHandlers();
		const graph = this.createRootGraph();
		this.rootGraphInternal = graph;
		const interactionMode = createCanvasInteractionMode();
		this.canvas = new LGraphCanvas(canvasEl, graph, { interactionMode });
		useCommandStore().setInteractionMode(interactionMode);
		this.canvas.state = reactive(this.canvas.state);
		this.ctx = canvasEl.getContext("2d");
		LiteGraph.alt_drag_do_clone_nodes = true;
		LiteGraph.macGesturesRequireMac = false;
		this.canvas.canvas.addEventListener("litegraph:set-graph", (e) => {
			const { newGraph } = e.detail;
			const widgetStore = useDomWidgetStore();
			const activeWidgets = Object.fromEntries(newGraph.nodes.flatMap((node) => node.widgets ?? []).filter((w) => w instanceof DOMWidgetImpl || w instanceof ComponentWidgetImpl).map((w) => [w.id, w]));
			for (const [widgetId, widgetState] of widgetStore.widgetStates.entries()) if (widgetId in activeWidgets) {
				widgetState.active = true;
				widgetState.widget = activeWidgets[widgetId];
			} else widgetState.active = false;
		});
		this.canvas.canvas.addEventListener("litegraph:set-graph", (e) => {
			const { newGraph, oldGraph } = e.detail;
			if (oldGraph) ensureCorrectLayoutScale(newGraph.extra.workflowRendererVersion, newGraph);
		});
		useResizeObserver(this.canvasElRef, ([canvasEl]) => {
			if (canvasEl.target instanceof HTMLCanvasElement) this.resizeCanvas(canvasEl.target);
		});
		await useSettingStore().activateExtensionSettingCallbacks();
		await bootstrapTracer.settle("bootstrap/extensions-init", () => useExtensionService().invokeExtensionsAsync("init"));
		await this.registerNodes();
		this.addDropHandler();
		await bootstrapTracer.settle("bootstrap/extensions-setup", () => useExtensionService().invokeExtensionsAsync("setup"));
		warnAboutSlowHasSelectors();
		await defaultWorkflowReady;
		this.positionConversion = useCanvasPositionConversion(this.canvasContainer, this.canvas);
	}
	resizeCanvas(canvas) {
		const viewport = measureViewportFromElement(canvas);
		applyViewport(viewport, canvas, this.canvas.bgcanvas, this.canvas);
		useCanvasScheduler().flush();
		this.canvas.draw(true, true);
	}
	updateVueAppNodeDefs(defs) {
		const frontendOnlyDefs = {};
		for (const [name, node] of Object.entries(LiteGraph.registered_node_types)) {
			if (name in defs || name in SYSTEM_NODE_DEFS || node.skip_list) continue;
			frontendOnlyDefs[name] = {
				name,
				display_name: name,
				category: node.category || "__frontend_only__",
				input: {
					required: {},
					optional: {}
				},
				output: [],
				output_name: [],
				output_is_list: [],
				output_node: false,
				python_module: "custom_nodes.frontend_only",
				description: node.description ?? `Frontend only node for ${name}`
			};
		}
		const allNodeDefs = {
			...frontendOnlyDefs,
			...defs,
			...SYSTEM_NODE_DEFS
		};
		const nodeDefStore = useNodeDefStore();
		const nodeDefArray = Object.values(allNodeDefs);
		useExtensionService().invokeExtensions("beforeRegisterVueAppNodeDefs", nodeDefArray);
		nodeDefStore.updateNodeDefs(nodeDefArray);
		for (const [name, nodeType] of Object.entries(LiteGraph.registered_node_types)) if (name in SYSTEM_NODE_DEFS) {
			const nodeDef = nodeDefStore.nodeDefsByName[name];
			nodeType.nodeData ??= nodeDef;
			nodeType.nodeData.isCoreNode ??= nodeDef.isCoreNode;
		}
		useModelToNodeStore().registerDefaults();
	}
	async getNodeDefs() {
		return toNodeDefs(await api.getNodeDefs());
	}
	/** Fetches the node definitions, or the HTTP status when the server refused, instead of reading the refusal as definitions. */
	async fetchNodeDefs() {
		const response = await api.fetchNodeDefs();
		if (!response.ok) return {
			ok: false,
			status: response.status
		};
		return {
			ok: true,
			defs: toNodeDefs(await response.json())
		};
	}
	/**
	* Registers nodes with the graph
	*/
	async registerNodes() {
		const defs = await bootstrapTracer.settle("bootstrap/object-info", () => this.getNodeDefs());
		await bootstrapTracer.settle("bootstrap/extensions", async () => {
			await this.registerNodesFromDefs(defs);
			await useExtensionService().invokeExtensionsAsync("registerCustomNodes");
		});
		if (this.vueAppReady) {
			const phase = bootstrapTracer.startPhase("bootstrap/vue-node-defs");
			try {
				this.updateVueAppNodeDefs(defs);
			} finally {
				phase.stop();
			}
		}
	}
	async registerNodeDef(nodeId, nodeDef) {
		return await useLitegraphService().registerNodeDef(nodeId, nodeDef);
	}
	async registerNodesFromDefs(defs) {
		await useExtensionService().invokeExtensionsAsync("addCustomNodeDefs", defs);
		await Promise.all(Object.keys(defs).map((nodeId) => this.registerNodeDef(nodeId, defs[nodeId])));
	}
	loadTemplateData(templateData) {
		if (!templateData.templates) return;
		for (const template of templateData.templates) {
			if (!template.data) continue;
			const data = parseJsonWithNonFinite(template.data);
			if (!data.reroutes) deserialiseAndCreate(template.data, this.canvas);
			else {
				const parsed = zClipboardItems.safeParse(data);
				if (!parsed.success) {
					reportError(parsed.error, {
						errorType: "failure_parsing_node_template",
						surface: "graph"
					});
					continue;
				}
				insertItems(this.canvas, parsed.data);
			}
			let maxY;
			for (const node of selectedCanvasNodes(this.canvas)) {
				const nodeBottom = node.pos[1] + node.size[1];
				if (maxY === void 0 || nodeBottom > maxY) maxY = nodeBottom;
			}
			if (maxY !== void 0) this.canvas.graph_mouse[1] = maxY + 50;
		}
	}
	showMissingNodesError(missingNodeTypes, options) {
		const activeWorkflow = useWorkspaceStore().workflow.activeWorkflow;
		updatePendingWarnings(activeWorkflow, { missingNodeTypes });
		if (!options?.deferWarnings) useWorkflowService().showPendingWarnings(activeWorkflow);
	}
	async reportGraphLoadFailure(error, options = {}) {
		const { notifyExtensions = true } = options;
		const failure = markGraphLoadFailurePresented(error);
		useDialogService().showErrorDialog(failure, {
			title: t("errorDialog.loadWorkflowTitle"),
			reportType: "loadWorkflowError"
		});
		console.error(failure);
		if (notifyExtensions) await useExtensionService().invokeExtensionsAsync("onGraphLoadError", failure);
		return failure;
	}
	/** Run `operation` after every earlier graph load or root graph switch has settled. */
	enqueueGraphLoad(operation) {
		const result = this.graphLoadQueue.then(operation);
		this.graphLoadQueue = result.then(() => void 0, () => void 0);
		return result;
	}
	async loadGraphData(graphData, clean = true, restore_view = true, workflow = null, options = {}) {
		return useMissingModelStore().whileWorkflowLoads(async () => {
			const { loaded, surfaceWarnings } = await this.enqueueGraphLoad(() => this.loadGraphDataNow(graphData, clean, restore_view, workflow, options));
			if (loaded === false && clean && !(workflow instanceof ComfyWorkflow)) await useWorkflowService().restoreRetainedWorkflow();
			await surfaceWarnings?.();
			if (loaded && typeof loaded !== "boolean") reportUserGraphActivation(loaded, options);
			return loaded;
		});
	}
	async enqueueImport(operation) {
		try {
			return await this.enqueueGraphLoad(operation);
		} catch (error) {
			await useWorkflowService().restoreRetainedWorkflow();
			throw error;
		}
	}
	async loadGraphDataNow(graphData, clean, restore_view, workflow, options) {
		if (options.isCurrent?.() === false || options.isReady?.() === false) return { loaded: false };
		if (!clean && workflow instanceof ComfyWorkflow && !workflow.graph) return { loaded: false };
		const { checkForRerouteMigration = false, openSource, shareId, deferWarnings = false, opening, skipAssetScans = false, silentAssetErrors = false, workflowNavigationId, isCurrent, isReady, resolveGraphData } = options;
		const backgroundRestore = !clean && workflow instanceof ComfyWorkflow && workflow.graph !== this.rootGraph;
		if (!backgroundRestore) await useExtensionService().invokeExtensionsAsync("beforeLoadGraph");
		if (!clean && workflow instanceof ComfyWorkflow && !workflow.graph) {
			await useExtensionService().invokeExtensionsAsync("onGraphLoadError", /* @__PURE__ */ new Error("The workflow graph was released while preparing the load"));
			return { loaded: false };
		}
		const skipUnreadyLoad = async () => {
			await useExtensionService().invokeExtensionsAsync("onGraphLoadError", new DOMException("Workflow load was replaced", "AbortError"));
			useSubgraphNavigationStore().updateHash("workflow-load", workflowNavigationId);
			return { loaded: false };
		};
		if (isReady?.() === false) return skipUnreadyLoad();
		const targetWorkflow = workflow instanceof ComfyWorkflow ? workflow : null;
		const graph = this.rootGraphForLoad(targetWorkflow, clean);
		const configureContext = {
			graph,
			workflow: targetWorkflow
		};
		const contentsBeforeReload = clean && targetWorkflow?.graph === graph ? graph.serialize() : void 0;
		const restoreContentsBeforeReload = () => {
			if (!contentsBeforeReload) return;
			try {
				withGraphIntentSource("load", () => graph.configure(contentsBeforeReload));
			} catch (error) {
				reportError(error, {
					surface: "graph",
					errorType: "failure_restoring_graph_after_reload"
				});
			}
		};
		try {
			beginGraphLoad(graph);
			let reset_invalid_values = false;
			const missingNodeTypes = [];
			try {
				if (resolveGraphData) {
					const resolved = resolveGraphData();
					if (!resolved) {
						endGraphLoad(graph);
						return await skipUnreadyLoad();
					}
					graphData = resolved;
				}
				if (!backgroundRestore) useWorkflowService().beforeLoadNewGraph(clean)();
				if (clean || graph === this.rootGraph) presentRootGraph(this, graph, {
					clean,
					skipAssetScans
				});
				if (clean) withGraphIntentSource("load", () => this.clean());
				if (!graphData || typeof graphData !== "object" || Array.isArray(graphData)) {
					graphData = getDefaultWorkflow();
					reset_invalid_values = true;
				}
				graphData = clone(graphData);
				if (useSettingStore().get("Comfy.Validation.Workflows")) {
					const { graphData: validatedGraphData } = await useWorkflowValidation().validateWorkflow(graphData);
					graphData = validatedGraphData ?? graphData;
				}
				if (checkForRerouteMigration && graphData.version === .4 && findLegacyRerouteNodes(graphData).length && noNativeReroutes(graphData)) {
					const toast = useToast();
					const migrationToastId = toast.warning(t("toastMessages.migrateToLitegraphReroute"), { action: {
						label: t("g.migrate"),
						onClick: async () => {
							await this.loadGraphData(migrateLegacyRerouteNodes(this.rootGraph.serialize()), false, false, useWorkflowStore().activeWorkflow);
							toast.dismiss(migrationToastId);
						}
					} });
				}
				useSubgraphService().loadSubgraphs(graphData, graph);
				await useExtensionService().invokeExtensionsAsync("beforeConfigureGraph", graphData, missingNodeTypes, configureContext);
				const nodeReplacementStore = useNodeReplacementStore();
				await nodeReplacementStore.load();
				const collectMissingNodes = (nodes, pathPrefix = "", displayName = "") => {
					if (!Array.isArray(nodes)) {
						console.warn("Workflow nodes data is missing or invalid, skipping node processing", {
							nodes,
							pathPrefix
						});
						return;
					}
					for (const n of nodes) if (!(n.type in LiteGraph.registered_node_types)) {
						if (!(n.mode === LGraphEventMode.NEVER || n.mode === LGraphEventMode.BYPASS)) {
							const replacement = nodeReplacementStore.getReplacementFor(n.type);
							const cnrId = getCnrIdFromProperties(n.properties);
							const executionId = pathPrefix ? `${pathPrefix}:${n.id}` : String(n.id);
							missingNodeTypes.push({
								type: n.type,
								nodeId: executionId,
								cnrId,
								...displayName && { hint: t("g.inSubgraph", { name: displayName }) },
								isReplaceable: replacement !== null,
								replacement: replacement ?? void 0
							});
						}
						n.type = sanitizeNodeName(n.type);
					}
				};
				collectMissingNodes(graphData.nodes);
				const subgraphDefs = collectSubgraphDefinitions(parseFlattenableSubgraphDefinitions(graphData.definitions?.subgraphs ?? []));
				const subgraphContainerIdMap = buildSubgraphExecutionPaths(graphData.nodes, subgraphDefs);
				for (const subgraph of subgraphDefs) {
					const paths = subgraphContainerIdMap.get(subgraph.id) ?? [];
					for (const pathPrefix of paths) collectMissingNodes(subgraph.nodes, pathPrefix, subgraph.name || subgraph.id);
				}
			} catch (error) {
				restoreContentsBeforeReload();
				try {
					if (clean) graphsAwaitingNodeTypes.add(graph);
					await this.reportGraphLoadFailure(error);
				} finally {
					endGraphLoad(graph);
				}
				useSubgraphNavigationStore().updateHash("workflow-load", workflowNavigationId);
				return { loaded: false };
			}
			const cancelReplacedLoad = () => useExtensionService().invokeExtensionsAsync("onGraphLoadError", new DOMException("Workflow load was replaced", "AbortError"));
			if (isCurrent?.() === false) {
				restoreContentsBeforeReload();
				endGraphLoad(graph);
				await cancelReplacedLoad();
				useSubgraphNavigationStore().updateHash("workflow-load", workflowNavigationId);
				return { loaded: false };
			}
			const workflowCameraState = graphData.extra?.ds;
			const fitView = () => {
				const savedCameraState = normalizeCameraState(workflowCameraState, {
					minScale: this.canvas.ds.min_scale,
					maxScale: this.canvas.ds.max_scale
				});
				if (restore_view && useSettingStore().get("Comfy.EnableWorkflowViewRestore")) {
					if (openSource === "template") useLitegraphService().fitView();
					else if (savedCameraState) {
						this.canvas.ds.offset = savedCameraState.offset;
						this.canvas.ds.scale = savedCameraState.scale;
						this.fitViewUnlessGraphInView(graph);
					} else useLitegraphService().fitView();
				}
			};
			let activatedWorkflow;
			const awaitedNodeTypes = graphsAwaitingNodeTypes.delete(graph);
			let loadSucceeded = false;
			try {
				if (!clean && workflow instanceof ComfyWorkflow && workflow.graph !== graph) {
					await useExtensionService().invokeExtensionsAsync("onGraphLoadError", /* @__PURE__ */ new Error("The workflow graph was released while preparing the load"));
					return { loaded: false };
				}
				try {
					graph.configure(graphData, void 0, { preserveMountedNodeSizes: options.restoreHistory });
					const originalMainGraphRenderer = graph.extra.workflowRendererVersion;
					ensureCorrectLayoutScale(originalMainGraphRenderer, graph);
					for (const subgraph of graph.subgraphs.values()) ensureCorrectLayoutScale(subgraph.extra.workflowRendererVersion || originalMainGraphRenderer, subgraph);
					const preservesPendingCamera = !restore_view && workflow !== null && workflow === this.pendingCameras.get(graph)?.workflow;
					if (!backgroundRestore && !preservesPendingCamera) {
						useCanvasScheduler().cancel("graph-load-camera");
						this.pendingCameras.delete(graph);
						if (restore_view) {
							this.pendingCameras.set(graph, {
								workflow,
								fit: fitView
							});
							this.scheduleCameraRestore(graph);
						}
					}
				} catch (error) {
					restoreContentsBeforeReload();
					if (clean) graphsAwaitingNodeTypes.add(graph);
					await this.reportGraphLoadFailure(error);
					return { loaded: false };
				}
				const snapTo = LiteGraph.alwaysSnapToGrid ? graph.getSnapToGridSize() : 0;
				withGraphIntentSource("load", () => forEachNode(graph, (node) => {
					loadSerialisedNode(graph, { configuredNode: node }, {
						resetInvalidValues: reset_invalid_values,
						snapTo
					});
				}));
				await withGraphIntentSource("load", () => useExtensionService().invokeExtensionsAsync("afterConfigureGraph", missingNodeTypes, configureContext));
				if (isCurrent?.() === false) {
					await cancelReplacedLoad();
					return { loaded: false };
				}
				const configuredGraphData = graph.serialize();
				if (!clean && workflow instanceof ComfyWorkflow && graph !== this.rootGraph) {
					workflow.changeTracker?.reset(configuredGraphData);
					loadSucceeded = true;
					return { loaded: true };
				}
				const effectiveShareId = shareId ?? (workflow instanceof ComfyWorkflow ? workflow.shareId : void 0);
				const telemetryPayload = {
					missing_node_count: missingNodeTypes.length,
					missing_node_types: missingNodeTypes.map((node) => typeof node === "string" ? node : node.type),
					missing_node_packs: groupMissingNodesByPack(missingNodeTypes),
					open_source: openSource ?? "unknown",
					...effectiveShareId ? { share_id: effectiveShareId } : {}
				};
				useTelemetry()?.trackWorkflowOpened(telemetryPayload);
				useTelemetry()?.trackWorkflowImported(telemetryPayload);
				try {
					await useWorkflowService().afterLoadNewGraph(workflow, configuredGraphData, graph, effectiveShareId);
				} catch (error) {
					if (this.rootGraph === graph) throw error;
					await useExtensionService().invokeExtensionsAsync("onGraphLoadError", error);
					return { loaded: void 0 };
				}
				await useExtensionService().invokeExtensionsAsync("afterLoadGraph");
				endGraphLoad(graph);
				activatedWorkflow = useWorkflowStore().activeWorkflow ?? void 0;
				const activeMissingNodeTypes = missingNodeTypes.filter((n) => typeof n === "string" || n.nodeId == null || isAncestorPathActive(graph, String(n.nodeId)));
				const loadedGraphData = graphData;
				const scanAssets = async () => {
					const errorStore = useExecutionErrorStore();
					const resourceScanKey = errorStore.captureRunErrorKey();
					let models;
					let media;
					const reconcile = () => {
						if (!models && !media) return;
						errorStore.retireResolvedMissingResourceErrors({
							models,
							media
						}, resourceScanKey);
					};
					await runMissingModelPipeline({
						graph,
						graphData: loadedGraphData,
						missingModelStore: useMissingModelStore(),
						missingNodeTypes: activeMissingNodeTypes,
						silent: silentAssetErrors,
						onVerified: (candidates) => {
							models = candidates;
							reconcile();
						}
					});
					await runMissingMediaPipeline({
						rootGraph: graph,
						silent: silentAssetErrors,
						onVerified: (candidates) => {
							media = candidates;
							reconcile();
						}
					});
				};
				const surfaceWarnings = async () => {
					if (this.rootGraph !== graph) return;
					if (!skipAssetScans) await scanAssets();
					if (deferWarnings || this.rootGraph !== graph) return;
					useWorkflowService().showPendingWarnings(void 0, {
						silent: silentAssetErrors,
						opening: opening ?? "brought_in"
					});
				};
				requestAnimationFrame(() => {
					this.canvas.setDirty(true, true);
				});
				loadSucceeded = true;
				return {
					loaded: activatedWorkflow ?? true,
					surfaceWarnings
				};
			} catch (error) {
				restoreContentsBeforeReload();
				if (clean) graphsAwaitingNodeTypes.add(graph);
				throw error;
			} finally {
				if (awaitedNodeTypes && !loadSucceeded) graphsAwaitingNodeTypes.add(graph);
				useSubgraphNavigationStore().updateHash("workflow-load", workflowNavigationId);
				endGraphLoad(graph);
				useExecutionErrorStore().retireResolvedMissingNodePromptError();
			}
		} finally {
			if (graph !== this.rootGraph) for (const subgraph of this.rootGraph.subgraphs.values()) useSubgraphService().registerNewSubgraph(subgraph, subgraph.asSerialisable());
		}
	}
	async refreshMissingModels(options = {}) {
		return refreshMissingModelPipeline({
			reloadNodeDefs: options.reloadDefs === false ? void 0 : async () => {
				await this.reloadNodeDefs();
			},
			missingModelStore: useMissingModelStore(),
			silent: options.silent ?? true
		});
	}
	async graphToPrompt(graph = this.rootGraph) {
		return graphToPrompt(graph, { sortNodes: useSettingStore().get("Comfy.Workflow.SortNodeIdOnSave") });
	}
	async queuePrompt(number, batchCount = 1, optionsOrQueueNodeIds = {}) {
		return this.queueSubmission.queuePrompt(number, batchCount, optionsOrQueueNodeIds);
	}
	showErrorOnFileLoad(file) {
		useToast().warning(t("toastMessages.fileLoadError", { fileName: file.name }));
	}
	/**
	* Loads workflow data from the specified file
	* @param {File} file
	*/
	async handleFile(file, openSource, options) {
		const fromGraphLoadHook = isGraphLoadHookOrigin(options);
		const previousDiscovery = this.fileLoadDiscoveryQueue;
		let releaseDiscovery;
		this.fileLoadDiscoveryQueue = new Promise((resolve) => {
			releaseDiscovery = resolve;
		});
		let workflowData;
		try {
			workflowData = await getWorkflowDataFromFile(file);
		} catch (error) {
			await previousDiscovery;
			releaseDiscovery();
			throw error;
		}
		await previousDiscovery;
		try {
			return this.handleParsedFile(file, openSource, options, workflowData, fromGraphLoadHook);
		} finally {
			releaseDiscovery();
		}
	}
	async handleParsedFile(file, openSource, options, workflowData, fromGraphLoadHook) {
		const fileName = file.name.replace(/\.\w+$/, "");
		const { workflow, prompt, parameters, templates } = workflowData ?? {};
		if (fromGraphLoadHook && Boolean(workflow || prompt || parameters)) return false;
		if (!(workflow || prompt || parameters || templates)) {
			const mediaNodeTypes = {
				image: ["LoadImage", pasteImageNode],
				audio: ["LoadAudio", pasteAudioNode],
				video: ["LoadVideo", pasteVideoNode]
			};
			const mediaType = Object.keys(mediaNodeTypes).find((t) => file.type.startsWith(t));
			if (mediaType) {
				const [nodeType, pasteFn] = mediaNodeTypes[mediaType];
				const transfer = new DataTransfer();
				transfer.items.add(file);
				const node = await createNode(this.canvas, nodeType);
				await pasteFn(this.canvas, transfer.items, node);
				if (node) options?.onNodeCreated?.(node);
				return;
			}
			if (isMeshModelFile(file)) {
				const node = await this.handleMeshFile(file);
				if (node) options?.onNodeCreated?.(node);
				return;
			}
			this.showErrorOnFileLoad(file);
			return;
		}
		if (templates && typeof templates === "object" && Array.isArray(templates)) this.loadTemplateData({ templates });
		if (workflow) try {
			const workflowObj = typeof workflow === "string" ? parseJsonWithNonFinite(workflow) : workflow;
			if (workflowObj && typeof workflowObj === "object" && !Array.isArray(workflowObj)) {
				const graphData = workflowObj;
				return await this.loadGraphData(graphData, true, true, fileName, {
					openSource,
					deferWarnings: options?.deferWarnings,
					...forwardActivationOptions(options)
				}) === false ? false : void 0;
			} else console.error("Invalid workflow structure, trying parameters fallback");
		} catch (err) {
			console.error("Failed to parse workflow:", err);
		}
		if (prompt) try {
			const promptObj = typeof prompt === "string" ? parseJsonWithNonFinite(prompt) : prompt;
			if (this.isApiJson(promptObj)) {
				try {
					return await this.loadApiJson(promptObj, fileName, {
						deferWarnings: options?.deferWarnings,
						...forwardActivationOptions(options)
					}) === false ? false : void 0;
				} catch (err) {
					reportError(err, {
						surface: "graph",
						errorType: "api_prompt_load_failure"
					});
					if (!isGraphLoadFailurePresented(err)) this.showErrorOnFileLoad(file);
				}
				return;
			}
		} catch (err) {
			console.error("Failed to parse prompt:", err);
		}
		if (parameters && typeof parameters === "string") return await this.enqueueImport(async () => {
			const lifecycle = { started: false };
			let releaseCaptureSuppression;
			let graph = this.rootGraph;
			try {
				const outcome = await importA1111(graph, parameters, async () => {
					try {
						await useExtensionService().invokeExtensionsAsync("beforeLoadGraph");
						lifecycle.started = true;
						useWorkflowService().beforeLoadNewGraph(false)();
					} finally {
						useMissingNodesErrorStore().setMissingNodeTypes([]);
					}
					releaseCaptureSuppression = beginChangeCaptureSuppression();
					graph = this.rootGraphForLoad(null, true);
					this.activateRootGraph(graph);
					return graph;
				});
				switch (outcome) {
					case "core-nodes-unavailable":
						useToast().warning(t("toastMessages.a1111CoreNodesUnavailable"));
						return;
					case "not-a1111":
						this.showErrorOnFileLoad(file);
						return;
					case "imported-without-embeddings":
						useToast().warning(t("g.warning"), { description: t("toastMessages.a1111EmbeddingsUnavailable") });
						break;
					case "imported": break;
					default: throw new Error(`Unhandled A1111 import outcome: ${outcome}`);
				}
				this.cancelPendingCamera(graph);
				await withGraphIntentSource("load", () => useExtensionService().invokeExtensionsAsync("afterConfigureGraph", [], {
					graph,
					workflow: null
				}));
				await useWorkflowService().afterLoadNewGraph(fileName, graph.serialize(), graph);
				const activatedWorkflow = useWorkflowStore().activeWorkflow;
				this.scheduleImportFit(graph);
				await useExtensionService().invokeExtensionsAsync("afterLoadGraph");
				reportUserGraphActivation(activatedWorkflow, options);
				return;
			} catch (error) {
				if (!lifecycle.started) throw error;
				throw await this.reportGraphLoadFailure(error);
			} finally {
				releaseCaptureSuppression?.();
			}
		});
		this.showErrorOnFileLoad(file);
	}
	/**
	* Uploads a mesh model file and creates a Load3DAdvanced node displaying it
	* @param {File} file
	*/
	async handleMeshFile(file) {
		const uploadedPath = await Load3dUtils.uploadFile(file, "3d");
		if (!uploadedPath) return null;
		const node = await createNode(this.canvas, "Load3DAdvanced");
		if (!node) return null;
		const modelWidget = node.widgets?.find((w) => w.name === "model_file");
		if (!modelWidget) return node;
		const values = modelWidget.options?.values;
		if (values && !values.includes(uploadedPath)) values.push(uploadedPath);
		modelWidget.value = uploadedPath;
		return node;
	}
	/**
	* Loads multiple files, connects to a batch node, and selects them
	* @param {FileList} fileList
	*/
	async handleFileList(fileList) {
		if (fileList.length === 0) return;
		if (!fileList[0].type.startsWith("image")) return;
		const imageNodes = await pasteImageNodes(this.canvas, fileList);
		if (imageNodes.length === 0) return;
		if (imageNodes.length > 1) {
			const batchImagesNode = await createNode(this.canvas, "BatchImagesNode");
			if (!batchImagesNode) return;
			this.positionBatchNodes(imageNodes, batchImagesNode);
			this.canvas.selectItems([...imageNodes, batchImagesNode]);
			imageNodes.forEach((imageNode, index) => {
				imageNode.connect(0, batchImagesNode, index);
			});
		} else this.canvas.selectItems(imageNodes);
	}
	async handleAudioFileList(fileList) {
		const audioNodes = await pasteAudioNodes(this.canvas, fileList);
		if (audioNodes.length === 0) return;
		this.positionNodes(audioNodes);
		this.canvas.selectItems(audioNodes);
	}
	async handleVideoFileList(fileList) {
		const videoNodes = await pasteVideoNodes(this.canvas, fileList);
		if (videoNodes.length === 0) return;
		this.positionNodes(videoNodes);
		this.canvas.selectItems(videoNodes);
	}
	/**
	* Positions batched nodes in drag and drop
	* @param nodes
	* @param batchNode
	*/
	positionNodes(nodes) {
		if (nodes.length <= 1) return;
		const [x, y] = nodes[0].getBounding();
		const nodeHeight = 150;
		nodes.forEach((node, index) => {
			if (index > 0) node.pos = [x, y + nodeHeight * index + 25 * (index + 1)];
		});
		this.canvas.graph?.change();
	}
	positionBatchNodes(nodes, batchNode) {
		const [x, y, width] = nodes[0].getBounding();
		batchNode.pos = [x + width + 100, y + 30];
		let height = 0;
		if (nodes[0].type === "LoadImage") height = 344;
		nodes.forEach((node, index) => {
			if (index > 0) node.pos = [x, y + height * index + 25 * (index + 1)];
		});
		this.canvas.graph?.change();
	}
	isApiJson(data) {
		if (!toolkit.isObject(data) || Array.isArray(data)) return false;
		if (Object.keys(data).length === 0) return false;
		return Object.values(data).every((node) => {
			if (!node || typeof node !== "object" || Array.isArray(node)) return false;
			const { class_type: classType, inputs } = node;
			const inputsIsRecord = toolkit.isObject(inputs) && !Array.isArray(inputs);
			return typeof classType === "string" && inputsIsRecord;
		});
	}
	async loadApiJson(apiData, fileName, options = {}) {
		return this.enqueueImport(() => this.loadApiJsonNow(apiData, fileName, options));
	}
	async loadApiJsonNow(apiData, fileName, options) {
		let lifecycleStarted = false;
		let lifecycleCompleted = false;
		let releaseCaptureSuppression;
		try {
			await useExtensionService().invokeExtensionsAsync("beforeLoadGraph");
			lifecycleStarted = true;
			useWorkflowService().beforeLoadNewGraph(false)();
			releaseCaptureSuppression = beginChangeCaptureSuppression();
			const graph = this.rootGraphForLoad(null, true);
			this.activateRootGraph(graph);
			withGraphIntentSource("load", () => this.clean());
			const ids = Object.keys(apiData);
			const localNodeIdsByApiId = /* @__PURE__ */ new Map();
			{
				const taken = new Set(ids.filter((id) => !id.includes(":")));
				for (const id of ids) {
					if (!id.includes(":")) {
						localNodeIdsByApiId.set(id, toNodeId(isNaN(+id) ? id : +id));
						continue;
					}
					let candidate = id.replaceAll(":", "_");
					while (taken.has(candidate)) candidate = `${candidate}_`;
					taken.add(candidate);
					localNodeIdsByApiId.set(id, toNodeId(candidate));
				}
			}
			const missingNodeTypes = [];
			const nodeReplacementStore = useNodeReplacementStore();
			await nodeReplacementStore.load();
			withGraphIntentSource("load", () => {
				for (const id of ids) {
					const data = apiData[id];
					const nodeId = localNodeIdsByApiId.get(id) ?? toNodeId(id);
					let node = LiteGraph.createNode(data.class_type, void 0, { targetGraph: graph });
					let placeholderEntry;
					if (!node) {
						const cnrId = zNodePackMetadata.shape.cnr_id.safeParse(data._meta?.cnr_id).data;
						const auxId = zNodePackMetadata.shape.aux_id.safeParse(data._meta?.aux_id).data;
						const packVersion = zNodePackMetadata.shape.ver.safeParse(data._meta?.ver).data;
						const missingNode = createMissingNode(sanitizeNodeName(data.class_type), data._meta?.title ?? data.class_type);
						node = missingNode;
						const widgetValues = [];
						const widgetValuesNamed = Object.create(null);
						for (const [input, value] of Object.entries(data.inputs)) if (value instanceof Array) node.addInput(input, "*");
						else {
							const widgetValue = unwrapExportedWidgetValue(value);
							widgetValues.push(widgetValue);
							widgetValuesNamed[input] = widgetValue;
						}
						if (cnrId) node.properties.cnr_id = cnrId;
						if (auxId) node.properties.aux_id = auxId;
						if (packVersion) node.properties.ver = packVersion;
						node.last_serialization = {
							id: nodeId,
							type: data.class_type,
							pos: [node.pos[0], node.pos[1]],
							size: [node.size[0], node.size[1]],
							flags: {},
							order: 0,
							mode: node.mode,
							title: data._meta?.title ?? data.class_type,
							inputs: node.inputs.map((input, i) => inputAsSerialisable(input, missingNode, i)),
							properties: { ...node.properties },
							widgets_values: widgetValues,
							widgets_values_named: widgetValuesNamed
						};
						const replacement = nodeReplacementStore.getReplacementFor(data.class_type);
						placeholderEntry = {
							type: data.class_type,
							cnrId: getCnrIdFromProperties(node.properties),
							isReplaceable: replacement !== null,
							replacement: replacement ?? void 0
						};
						missingNodeTypes.push(placeholderEntry);
					}
					node.id = nodeId;
					node.title = data._meta?.title ?? node.title;
					graph.add(node);
					if (placeholderEntry && node.last_serialization) {
						node.last_serialization.id = node.id;
						placeholderEntry.nodeId = String(node.id);
					}
				}
				const unresolvedInputs = [];
				const processNodeInputs = (id) => {
					const data = apiData[id];
					const currentNodeId = localNodeIdsByApiId.get(id) ?? toNodeId(id);
					const node = graph.getNodeById(currentNodeId);
					if (!node) return;
					const targetNode = node;
					const inputs = restoreDynamicGroupInputs(node, data.inputs);
					for (const input in inputs) {
						const value = inputs[input];
						if (value instanceof Array) {
							const connectInput = () => {
								const [fromId, fromSlot] = value;
								const fromNode = graph.getNodeById(localNodeIdsByApiId.get(String(fromId)) ?? toNodeId(fromId));
								if (!fromNode?.outputs[fromSlot]) return false;
								let toSlot = targetNode.inputs.findIndex((inp) => inp.name === input);
								if (toSlot === -1) try {
									const widget = targetNode.widgets?.find((w) => w.name === input);
									const convertFn = targetNode.convertWidgetToInput;
									if (widget && convertFn?.(widget)) toSlot = targetNode.inputs.findIndex((inp) => inp.name === input);
								} catch {
									return false;
								}
								if (toSlot === -1) return false;
								fromNode.connect(fromSlot, targetNode, toSlot);
								return true;
							};
							if (!connectInput()) unresolvedInputs.push(connectInput);
						} else {
							function applyWidgetValue() {
								const widget = targetNode.widgets?.find((w) => w.name === input);
								if (!widget) return false;
								const widgetValue = unwrapExportedWidgetValue(value);
								widget.value = widgetValue;
								try {
									widget.callback?.(widgetValue);
								} catch (error) {
									reportError(error, {
										surface: "graph",
										errorType: "failure_invoking_api_workflow_widget_callback",
										tags: {
											node_type: targetNode.type,
											widget_name: input
										},
										context: { fileName }
									});
								}
								return true;
							}
							if (!applyWidgetValue()) unresolvedInputs.push(applyWidgetValue);
						}
					}
				};
				for (const id of ids) processNodeInputs(id);
				let pendingInputs = unresolvedInputs;
				while (pendingInputs.length > 0) {
					const remainingInputs = pendingInputs.filter((applyInput) => !applyInput());
					if (remainingInputs.length === pendingInputs.length) break;
					pendingInputs = remainingInputs;
				}
				for (const node of graph.nodes) {
					if (!node.last_serialization) continue;
					node.last_serialization.inputs = node.inputs.map((input, i) => inputAsSerialisable(input, node, i));
				}
				graph.arrange();
			});
			this.cancelPendingCamera(graph);
			await withGraphIntentSource("load", () => useExtensionService().invokeExtensionsAsync("afterConfigureGraph", missingNodeTypes, {
				graph,
				workflow: null
			}));
			await useWorkflowService().afterLoadNewGraph(fileName ?? null, graph.serialize(), graph);
			const activatedWorkflow = useWorkflowStore().activeWorkflow;
			this.scheduleImportFit(graph);
			await useExtensionService().invokeExtensionsAsync("afterLoadGraph");
			reportUserGraphActivation(activatedWorkflow, options);
			lifecycleCompleted = true;
			if (missingNodeTypes.length) this.showMissingNodesError(missingNodeTypes, options);
		} catch (error) {
			if (!lifecycleCompleted) throw await this.reportGraphLoadFailure(error, { notifyExtensions: lifecycleStarted });
			throw error;
		} finally {
			releaseCaptureSuppression?.();
		}
	}
	/**
	* Registers a Comfy web extension with the app
	* @param {ComfyExtension} extension
	*/
	registerExtension(extension) {
		useExtensionService().registerExtension(extension);
	}
	/**
	* Collects context menu items from all extensions for canvas menus
	* @param canvas The canvas instance
	* @returns Array of context menu items from all extensions
	*/
	collectCanvasMenuItems(canvas) {
		return useExtensionService().invokeExtensions("getCanvasMenuItems", canvas).flat();
	}
	/**
	* Collects context menu items from all extensions for node menus
	* @param node The node being right-clicked
	* @returns Array of context menu items from all extensions
	*/
	collectNodeMenuItems(node) {
		return useExtensionService().invokeExtensions("getNodeMenuItems", node).flat();
	}
	/**
	* Reload node definitions, or register `given` ones, and refresh combo lists on all nodes; definitions owed to `addCustomNodeDefs` go through it first.
	* Resolves false, changing nothing, when the server refuses the definitions while they are owed.
	*/
	async reloadNodeDefs(given) {
		const defs = given ?? await this.fetchReloadedNodeDefs();
		if (!defs) return false;
		if (useExtensionStore().takeOwedNodeDefHooks()) await useExtensionService().invokeExtensionsAsync("addCustomNodeDefs", defs);
		for (const nodeId in defs) await this.registerNodeDef(nodeId, defs[nodeId]);
		markOpenGraphsAwaitingNodeTypes({ except: this.rootGraphOrUndefined });
		const nodeOutputStore = useNodeOutputStore();
		forEachNode(this.rootGraph, (node) => {
			const def = defs[node.type];
			node.refreshComboInNode?.(defs);
			if (!def?.input) return;
			if (node.widgets) {
				const nodeInputs = def.input;
				for (const widget of node.widgets) if (widget.type === "combo") {
					const inputSpec = resolveDynamicInputSpec(nodeInputs, widget.name, (name) => node.widgets?.find((item) => item.name === name)?.value)?.spec;
					if (inputSpec && isComboInputSpecV2(inputSpec)) widget.options.values = inputSpec[1]?.options;
					else if (inputSpec && isComboInputSpecV1(inputSpec)) widget.options.values = inputSpec[0];
				}
			}
			if (isImageNode(node) || isVideoNode(node)) nodeOutputStore.refreshNodeOutputs(node);
		});
		await useExtensionService().invokeExtensionsAsync("refreshComboInNodes", defs);
		syncPromotedComboHostOptions(this.rootGraph);
		if (this.vueAppReady) this.updateVueAppNodeDefs(defs);
		return true;
	}
	async fetchReloadedNodeDefs() {
		const fetched = await this.fetchNodeDefs();
		if (fetched.ok) return fetched.defs;
		reportError(/* @__PURE__ */ new Error(`GET /object_info answered ${fetched.status}`), {
			errorType: "late_extension_failed",
			surface: "platform",
			level: "warning",
			tags: { step: "reloadNodeDefs" }
		});
	}
	/**
	* Refresh combo list on whole nodes. False when the server refused to answer
	* with node definitions, so nothing was reloaded.
	*/
	async refreshComboInNodes() {
		const requestToastId = this.vueAppReady ? useToast().info(t("g.update"), { description: t("toastMessages.updateRequested") }) : void 0;
		try {
			const reloaded = await this.reloadNodeDefs();
			if (this.vueAppReady && reloaded) useToast().success(t("g.updated"), {
				description: t("toastMessages.nodeDefinitionsUpdated"),
				duration: 1e3
			});
			else if (this.vueAppReady) useToast().error(t("g.error"), { description: t("toastMessages.nodeDefinitionsUpdateFailed") });
			return reloaded;
		} catch (error) {
			if (this.vueAppReady) useToast().error(t("g.error"), { description: t("toastMessages.nodeDefinitionsUpdateFailed") });
			throw error;
		} finally {
			if (requestToastId !== void 0) useToast().dismiss(requestToastId);
		}
	}
	/**
	* Clean current state
	*/
	clean() {
		useNodeOutputStore().resetAllOutputsAndPreviews();
		const executionErrorStore = useExecutionErrorStore();
		executionErrorStore.setActiveGraph(null);
		useMissingNodesErrorStore().setMissingNodeTypes([]);
		if (!this.canvas.subgraph) {
			this.rootGraph.clear();
			ensureNonZeroUuid(this.rootGraph);
		}
		executionErrorStore.setActiveGraph(this.rootGraph.id);
	}
	clientPosToCanvasPos(pos) {
		if (!this.positionConversion) throw new Error("clientPosToCanvasPos called before setup");
		return this.positionConversion.clientPosToCanvasPos(pos);
	}
	canvasPosToClientPos(pos) {
		if (!this.positionConversion) throw new Error("canvasPosToClientPos called before setup");
		return this.positionConversion.canvasPosToClientPos(pos);
	}
};
var app = new ComfyApp();
registerApp(app);
window.comfyAPI = window.comfyAPI || {};
window.comfyAPI.app = window.comfyAPI.app || {};
window.comfyAPI.app.sanitizeNodeName = sanitizeNodeName;
window.comfyAPI.app.ComfyApp = ComfyApp;
window.comfyAPI.app.app = app;
export { useSharedCanvasPositionConversion as C, TelemetryEvents as E, useCanvasPositionConversion as S, partnerRunGateBlocksAutoQueue as T, scanNodeModelCandidates as _, groupCandidatesByMediaType as a, getSelectedModelsMetadata as b, scanAllMediaCandidates as c, cloudReleaseModelOptions as d, couldBootOnDeployment as f, bootstrapTracer as g, useJobModelDownloadStore as h, runMissingMediaPipeline as i, scanNodeMediaCandidates as l, parseJsonWithNonFinite as m, sanitizeNodeName as n, isMissingMediaCandidateActive as o, waitForDeploymentPick as p, getWorkflowDataFromFile as r, isMissingMediaCandidateScopeActive as s, ComfyApp as t, verifyMediaCandidates as u, verifyAssetSupportedCandidates as v, getCnrIdFromNode as w, isNodeAndAncestorsActive as x, getModelFileKey as y };
