import "./rolldown-runtime-CaJFP20m.js";
import { B as createVNode, C as withModifiers, Dt as isRef, F as createElementBlock, Ft as shallowRef, H as defineComponent, Kt as toDisplayString, M as createBaseVNode, Mt as ref, N as createBlock, Nt as shallowReactive, P as createCommentVNode, Rt as toRefs, T as Fragment, Tt as effectScope, Vt as unref, X as mergeProps, Z as nextTick, _t as watch, at as openBlock, gt as useTemplateRef, j as computed, kt as onScopeDispose, l as defineStore, st as renderList, ut as resolveDynamicComponent, xt as withCtx, z as createTextVNode } from "./vendor-vue-core-BWdFOYbH.js";
import { n as useCanvasStore } from "./canvasStore-B88TA1iX.js";
import { fr as useResizeObserver } from "./vendor-reka-ui-DqwK0Pos.js";
import { n as useI18n } from "./vendor-i18n-Ax9tlxLp.js";
import { t as Button_default } from "./Button-BebKufe_.js";
import { t as Textarea_default } from "./Textarea-BYpR8-87.js";
import { t as showConfirmDialog } from "./confirmDialog-Dd3S1vTI.js";
import { t as useDialogStore } from "./dialogStore-Crqspivj.js";
import { f as zJobDetail, t as api } from "./api-BBOSRGbY.js";
import { d as t } from "./i18n-kQ_8pkLb.js";
import { C as string, a as _enum, b as number, l as array, x as object } from "./vendor-zod-DJznGzG2.js";
import { St as graphScopeOf, Tt as useLinkStore, b as getNodeByState, h as getExecutionIdByNode, v as getNodeByExecutionId } from "./useFeatureFlags-D9KeOGUj.js";
import { Kr as widgetId, Rt as createUuidv4, Tt as graphNodeEvents, t as LiteGraph, xr as useNodeDataStore, zn as useWidgetValueStore } from "./litegraph-BuwPxCos.js";
import { n as reportError } from "./reportError-CbbPP0ts.js";
import { i as isGraphLoading, r as getGraphLoadGeneration } from "./graphLoadState-Cl0o-nKj.js";
import { t as isEmbeddedChatNode } from "./embeddedChatNode-DNCSl9J_.js";
import { n as useApp } from "./appInstance-CKOGj5wY.js";
// src/renderer/extensions/embeddedChat/chatTranscript.ts
function restoreMessages(history, current) {
	const byId = new Map(current.map((message) => [message.message_id, message]));
	return history.map((message) => ({
		...message,
		historical: true,
		replacements: byId.get(message.message_id)?.replacements ?? []
	}));
}
function upsertMessage(messages, message) {
	const index = messages.findIndex(({ message_id }) => message_id === message.message_id);
	return index < 0 ? [...messages, message] : messages.map((previous, i) => i === index ? message : previous);
}
function assistantPreview(raw, { thinking }) {
	const marker = raw.indexOf("</think>");
	if (marker >= 0) return raw.slice(marker + 8).trimStart();
	return thinking || raw.trimStart().startsWith("<think>") ? "" : raw;
}
function messageParts(message) {
	const points = Array.from(message.text);
	const parts = [];
	let at = 0;
	function text(end) {
		if (end <= at) return;
		const raw = points.slice(at, end).join("");
		parts.push({
			key: `text:${at}`,
			text: message.kind === "user" ? raw : raw.replace(/<image>[\s\S]*?(?:<\/image>|$)/g, message.historical ? t("chat.image") : t("chat.renderingImage"))
		});
	}
	for (const range of message.replacements) {
		if (range.start < at || range.end <= range.start || range.end > points.length) continue;
		text(range.start);
		parts.push({
			key: `media:${range.start}:${range.end}`,
			items: range.items
		});
		at = range.end;
	}
	text(points.length);
	return parts;
}
// src/renderer/extensions/embeddedChat/ChatTranscriptMessage.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1$1 = { class: "chat-entry mb-4 border-l-2 border-(--color-border-default) pl-3" };
var _hoisted_2$1 = { class: "text-xs text-muted-foreground" };
var _hoisted_3$1 = { class: "wrap-anywhere whitespace-pre-wrap" };
var _hoisted_4$1 = {
	key: 1,
	class: "chat-media"
};
// src/renderer/extensions/embeddedChat/ChatTranscriptMessage.vue
var ChatTranscriptMessage_default = /* @__PURE__ */ defineComponent({
	__name: "ChatTranscriptMessage",
	props: { message: {} },
	emits: ["mediaLoaded"],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		const { t } = useI18n();
		function mediaAttributes({ kind, filename, subfolder, type }) {
			const src = api.apiURL("/view?" + new URLSearchParams({
				filename,
				subfolder,
				type
			}));
			if (kind === "image") return {
				src,
				alt: t("chat.generatedImage"),
				class: "my-2 block max-w-full"
			};
			return {
				src,
				controls: true,
				preload: "metadata",
				class: kind === "audio" ? "my-2 block w-full" : "my-2 block max-w-full"
			};
		}
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("article", _hoisted_1$1, [createBaseVNode("div", _hoisted_2$1, toDisplayString(__props.message.kind === "user" ? unref(t)("chat.you") : unref(t)("chat.assistant")), 1), createBaseVNode("div", _hoisted_3$1, [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(messageParts)(__props.message), (part) => {
				return openBlock(), createElementBlock(Fragment, { key: part.key }, ["text" in part ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [createTextVNode(toDisplayString(part.text), 1)], 64)) : (openBlock(), createElementBlock("div", _hoisted_4$1, [(openBlock(true), createElementBlock(Fragment, null, renderList(part.items, (item, index) => {
					return openBlock(), createBlock(resolveDynamicComponent(item.kind === "image" ? "img" : item.kind), mergeProps({ key: index }, { ref_for: true }, mediaAttributes(item), {
						onLoad: _cache[0] || (_cache[0] = ($event) => emit("mediaLoaded")),
						onLoadedmetadata: _cache[1] || (_cache[1] = ($event) => emit("mediaLoaded"))
					}), null, 16);
				}), 128))]))], 64);
			}), 128))])]);
		};
	}
});
// src/renderer/extensions/embeddedChat/ChatConversation.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = ["aria-label"];
var _hoisted_2 = ["aria-label"];
var _hoisted_3 = ["aria-live"];
var _hoisted_4 = { class: "mt-2 flex items-center gap-2" };
var _hoisted_5 = { class: "flex-1 text-xs text-muted-foreground" };
// src/renderer/extensions/embeddedChat/ChatConversation.vue
var ChatConversation_default = /* @__PURE__ */ defineComponent({
	__name: "ChatConversation",
	props: { session: {} },
	setup(__props) {
		const { t } = useI18n();
		const dialogStore = useDialogStore();
		const { messages, draft, run, error, status, canSend, filename, send, stop, reset } = __props.session;
		const transcript = useTemplateRef("transcript");
		const content = useTemplateRef("content");
		const pinned = ref(true);
		function scrollToBottom() {
			if (pinned.value && transcript.value) transcript.value.scrollTop = transcript.value.scrollHeight;
		}
		function onScroll() {
			const el = transcript.value;
			if (el) pinned.value = el.scrollHeight - el.scrollTop - el.clientHeight < 48;
		}
		function onKeydown(event) {
			if (event.key !== "Enter" || event.shiftKey || event.isComposing) return;
			event.preventDefault();
			send();
		}
		function confirmReset() {
			const name = filename();
			if (typeof name !== "string" || !name) return;
			const dialog = showConfirmDialog({
				headerProps: { title: t("chat.resetTitle") },
				props: { promptText: t("chat.resetMessage", { filename: name }, { escapeParameter: false }) },
				footerProps: {
					cancelText: t("g.cancel"),
					confirmText: t("chat.reset"),
					confirmVariant: "destructive",
					onCancel: () => dialogStore.closeDialog(dialog),
					onConfirm: () => {
						dialogStore.closeDialog(dialog);
						if (name === filename()) reset();
					}
				}
			});
		}
		watch(messages, async () => {
			await nextTick();
			scrollToBottom();
		});
		useResizeObserver(content, scrollToBottom);
		return (_ctx, _cache) => {
			return openBlock(), createElementBlock("section", {
				class: "comfy-chat-node flex size-full min-h-140 flex-col bg-(--color-base-background) text-(--color-base-foreground)",
				"aria-label": unref(t)("chat.title"),
				onPointerdown: _cache[2] || (_cache[2] = withModifiers(() => {}, ["stop"])),
				onKeydown: _cache[3] || (_cache[3] = withModifiers(() => {}, ["stop"])),
				onWheel: _cache[4] || (_cache[4] = withModifiers(() => {}, ["stop"]))
			}, [
				createBaseVNode("div", {
					ref_key: "transcript",
					ref: transcript,
					class: "chat-transcript min-h-0 flex-1 overflow-auto p-3 focus-visible:outline-1 focus-visible:-outline-offset-1 focus-visible:outline-ring",
					role: "log",
					"aria-label": unref(t)("chat.conversation"),
					tabindex: "0",
					onScrollPassive: onScroll
				}, [createBaseVNode("div", {
					ref_key: "content",
					ref: content
				}, [(openBlock(true), createElementBlock(Fragment, null, renderList(unref(messages), (message) => {
					return openBlock(), createBlock(ChatTranscriptMessage_default, {
						key: message.message_id,
						message,
						onMediaLoaded: scrollToBottom
					}, null, 8, ["message"]);
				}), 128))], 512)], 40, _hoisted_2),
				createBaseVNode("p", {
					class: "chat-status m-0 px-3 py-1 text-xs",
					role: "status",
					"aria-live": unref(error) ? "assertive" : "polite"
				}, toDisplayString(unref(status)), 9, _hoisted_3),
				createBaseVNode("form", {
					class: "border-t border-(--color-border-default) p-3",
					onSubmit: _cache[1] || (_cache[1] = withModifiers((...args) => unref(send) && unref(send)(...args), ["prevent"]))
				}, [createVNode(unref(Textarea_default), {
					modelValue: unref(draft),
					"onUpdate:modelValue": _cache[0] || (_cache[0] = ($event) => isRef(draft) ? draft.value = $event : null),
					class: "chat-message min-h-18 resize-y",
					placeholder: unref(t)("chat.messagePlaceholder"),
					"aria-label": unref(t)("chat.message"),
					onKeydown
				}, null, 8, [
					"modelValue",
					"placeholder",
					"aria-label"
				]), createBaseVNode("div", _hoisted_4, [
					createBaseVNode("span", _hoisted_5, toDisplayString(unref(t)("chat.keyboardHint")), 1),
					createVNode(unref(Button_default), {
						type: "button",
						variant: "secondary",
						disabled: unref(run).phase !== "idle",
						onClick: confirmReset
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(t)("chat.reset")), 1)]),
						_: 1
					}, 8, ["disabled"]),
					unref(run).phase === "turn" ? (openBlock(), createBlock(unref(Button_default), {
						key: 0,
						type: "button",
						variant: "secondary",
						disabled: unref(run).submission === "pending" || unref(run).stopping,
						onClick: unref(stop)
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(t)("chat.stop")), 1)]),
						_: 1
					}, 8, ["disabled", "onClick"])) : createCommentVNode("", true),
					createVNode(unref(Button_default), {
						type: "submit",
						disabled: !unref(canSend)
					}, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(t)("chat.send")), 1)]),
						_: 1
					}, 8, ["disabled"])
				])], 32)
			], 40, _hoisted_1);
		};
	}
});
// src/renderer/extensions/embeddedChat/chatGraph.ts
var generators = /* @__PURE__ */ new Set(["TextGenerate", "TextGenerateV2"]);
var automaticLinks = /* @__PURE__ */ new WeakSet();
function isOutputSlot(value) {
	return typeof value === "number" && Number.isInteger(value) && value >= 0;
}
function linkSource(value, slot) {
	if (!Array.isArray(value) || value.length !== 2) return;
	const [id, index] = value;
	if (!isOutputSlot(index) || index !== (slot ?? index)) return;
	if (typeof id === "number" || typeof id === "string") return String(id);
}
function matchesOptionalLink(value, source, slot) {
	return value === void 0 || linkSource(value, slot) === source;
}
function chatTurn(output, chatId) {
	const nodes = new Map(Object.entries(output));
	const chat = nodes.get(chatId);
	const generatorId = linkSource(chat?.inputs.text, 0);
	const generator = generatorId === void 0 ? void 0 : nodes.get(generatorId);
	if (!chat || generatorId === void 0 || !generator || !generators.has(generator.class_type)) return {
		ok: false,
		reason: "generator"
	};
	const inputId = linkSource(generator.inputs.prompt, 0);
	if (inputId === void 0 || nodes.get(inputId)?.class_type !== "ChatInput") return {
		ok: false,
		reason: "input"
	};
	if (!matchesOptionalLink(generator.inputs.model_state, inputId, 1) || !matchesOptionalLink(chat.inputs.model_state, generatorId, 2) || !matchesOptionalLink(chat.inputs.user_message, inputId, 0)) return {
		ok: false,
		reason: "input"
	};
	const keep = /* @__PURE__ */ new Set();
	function visit(id) {
		if (keep.has(id)) return;
		keep.add(id);
		for (const value of Object.values(nodes.get(id)?.inputs ?? {})) {
			const source = linkSource(value);
			if (source !== void 0) visit(source);
		}
	}
	visit(chatId);
	for (const id of keep) if (id !== inputId && nodes.get(id)?.class_type === "ChatInput") return {
		ok: false,
		reason: "input"
	};
	return {
		ok: true,
		generatorId,
		output: Object.fromEntries(Object.entries(output).filter(([id]) => keep.has(id)))
	};
}
function wireChatInput(target, inputName, source, outputSlot) {
	const slot = target.findInputSlot(inputName);
	if (slot < 0) return;
	const current = target.getInputLink(slot);
	if (current ? !canRewire(current, source?.id, outputSlot) : target.isInputConnected(slot)) return;
	const link = source?.connect(outputSlot, target, slot);
	if (link) automaticLinks.add(link);
	else if (current && target.getInputLink(slot) === current) target.disconnectInput(slot);
}
function canRewire(link, id, slot) {
	return automaticLinks.has(link) && link.parentId == null && (link.origin_id !== id || link.origin_slot !== slot);
}
function connectedOutputZero(node, slot) {
	return node.getInputLink(slot)?.origin_slot === 0 ? node.getInputNode(slot) : null;
}
function createChatInput(generator, promptSlot) {
	const graph = generator.graph;
	if (!graph || promptSlot < 0 || generator.isInputConnected(promptSlot)) return;
	const input = LiteGraph.createNode("ChatInput");
	if (!input) return;
	input.pos = [generator.pos[0] - 300, generator.pos[1]];
	graph.add(input);
	if (input.connect(0, generator, promptSlot)) return input;
	graph.remove(input);
}
function connectChat(node) {
	const source = connectedOutputZero(node, node.findInputSlot("text"));
	const generator = source && generators.has(source.type) ? source : null;
	const { chatInput, draft } = generator ? resolveChatInput(generator) : {
		chatInput: null,
		draft: ""
	};
	wireChatInput(node, "model_state", chatInput ? generator : null, 2);
	wireChatInput(node, "user_message", chatInput, 0);
	return draft;
}
function resolveChatInput(generator) {
	const slot = generator.findInputSlot("prompt");
	const created = createChatInput(generator, slot);
	const input = created ?? connectedOutputZero(generator, slot);
	const chatInput = input?.type === "ChatInput" ? input : null;
	wireChatInput(generator, "model_state", chatInput, 1);
	const value = created && generator.widgets?.find(({ name }) => name === "prompt")?.value;
	return {
		chatInput,
		draft: typeof value === "string" ? value : ""
	};
}
// src/renderer/extensions/embeddedChat/chatSchema.ts
var zChatHistoryMessage = object({
	message_id: string(),
	kind: _enum(["user", "assistant"]),
	text: string()
});
var zChatMedia = object({
	kind: _enum([
		"image",
		"audio",
		"video"
	]),
	filename: string(),
	subfolder: string(),
	type: _enum([
		"temp",
		"output",
		"input"
	])
});
var zChatMessage = zChatHistoryMessage.extend({
	prompt_id: string(),
	node_id: string(),
	replacements: array(object({
		start: number().int().nonnegative(),
		end: number().int().nonnegative(),
		items: array(zChatMedia)
	}))
});
var zChatWaiter = object({
	prompt_id: string(),
	request_id: string(),
	node_id: string(),
	input_node_id: string(),
	generator_node_id: string(),
	filename: string(),
	history: array(zChatHistoryMessage)
});
var zChatInputClosed = object({
	prompt_id: string(),
	request_id: string(),
	node_id: string()
});
// src/renderer/extensions/embeddedChat/chatSessionStore.ts
var zJobState = zJobDetail.pick({ status: true });
var useChatSessionStore = defineStore("embeddedChatSessions", () => {
	const nodes = useNodeDataStore();
	const effects = effectScope();
	const sessions = shallowReactive(/* @__PURE__ */ new Map());
	const prompts = /* @__PURE__ */ new Map();
	const abandonedPrompts = /* @__PURE__ */ new Set();
	const cancellingAbandoned = /* @__PURE__ */ new Set();
	const listeners = new AbortController();
	let executingPromptId;
	let connection = 0;
	async function cancelAbandoned(promptId) {
		if (cancellingAbandoned.has(promptId)) return;
		cancellingAbandoned.add(promptId);
		try {
			if ((await api.cancelJob(promptId))?.cancelled) abandonedPrompts.delete(promptId);
		} catch (problem) {
			reportError(problem, {
				surface: "graph",
				errorType: "chat_stop_failed"
			});
		} finally {
			cancellingAbandoned.delete(promptId);
		}
	}
	function waiting(waiter) {
		if (abandonedPrompts.has(waiter.prompt_id)) {
			cancelAbandoned(waiter.prompt_id);
			return;
		}
		prompts.get(waiter.prompt_id)?.waiting(waiter);
	}
	function reconcileAbandonedWaiters(waiters) {
		for (const { prompt_id } of waiters) if (abandonedPrompts.has(prompt_id)) cancelAbandoned(prompt_id);
	}
	async function resume(promptId) {
		if (!prompts.size && !abandonedPrompts.size || !api.clientId) return;
		const requestedConnection = connection;
		const turns = [...prompts].flatMap(([id, protocol]) => {
			if (promptId && id !== promptId) return [];
			const turn = protocol.activeTurn();
			return turn ? [{
				protocol,
				turn
			}] : [];
		});
		const result = await chatRequest(`/chat/waiting?client_id=${encodeURIComponent(api.clientId)}`, async (response) => array(zChatWaiter).parse(await response.json()));
		if (connection !== requestedConnection) return;
		if (!result.ok) {
			for (const { protocol, turn } of turns) protocol.resumeFailed(turn.promptId, result.error);
			return;
		}
		const waiters = new Map(result.data.map((waiter) => [waiter.prompt_id, waiter]));
		reconcileAbandonedWaiters(result.data);
		for (const { protocol, turn } of turns) protocol.reconcileWaiterSnapshot(turn, waiters.get(turn.promptId));
	}
	const options = { signal: listeners.signal };
	graphNodeEvents.addEventListener("node:attached", ({ detail: { node } }) => {
		const root = node.graph?.rootGraph;
		if (node.comfyClass === "Chat" && root && !isGraphLoading(root) && !useApp().configuringGraph) attachNode(node);
	}, options);
	api.addCustomEventListener("chat.waiting", ({ detail }) => {
		const result = zChatWaiter.safeParse(detail);
		if (result.success) waiting(result.data);
	}, options);
	api.addCustomEventListener("chat.input_closed", ({ detail }) => {
		const result = zChatInputClosed.safeParse(detail);
		if (result.success) prompts.get(result.data.prompt_id)?.inputClosed(result.data);
	}, options);
	api.addCustomEventListener("chat.output", ({ detail }) => {
		const result = zChatMessage.safeParse(detail);
		if (result.success) prompts.get(result.data.prompt_id)?.output(result.data);
	}, options);
	api.addEventListener("executed", ({ detail }) => {
		const protocol = prompts.get(detail.prompt_id);
		if (!protocol || protocol.activeTurn()?.nodeId !== String(detail.display_node || detail.node)) return;
		const result = object({ chat: array(zChatMessage) }).safeParse(detail.output);
		if (result.success) result.data.chat.forEach((message) => protocol.output(message));
	}, options);
	api.addEventListener("execution_start", ({ detail }) => {
		executingPromptId = detail.prompt_id;
	}, options);
	api.addEventListener("progress_text", ({ detail }) => {
		const promptId = detail.prompt_id ?? executingPromptId;
		if (promptId) prompts.get(promptId)?.preview(promptId, String(detail.nodeId), detail.text);
	}, options);
	for (const type of [
		"execution_success",
		"execution_interrupted",
		"execution_error"
	]) api.addEventListener(type, ({ detail }) => {
		const promptId = detail.prompt_id;
		abandonedPrompts.delete(promptId);
		if (executingPromptId === promptId) executingPromptId = void 0;
		const protocol = prompts.get(promptId);
		protocol?.finish(promptId, type === "execution_error" ? t("chat.executionFailed") : "", type === "execution_success" && !protocol.activeTurn()?.receivedReply);
	}, options);
	api.addEventListener("reconnecting", () => {
		executingPromptId = void 0;
		connection++;
	}, options);
	api.addEventListener("reconnected", () => void resume(), options);
	api.addEventListener("status", () => {
		for (const protocol of prompts.values()) protocol.reconcileStatus();
	}, options);
	function getSession(rootId, nodeId) {
		return sessions.get(widgetId(rootId, nodeId, "conversation"))?.controller;
	}
	function attachNode(node) {
		if (node.comfyClass !== "Chat" || !isEmbeddedChatNode(node.comfyClass)) return;
		const root = node.graph?.rootGraph;
		if (!root) return;
		const session = openSession(root, node.id);
		if (!session) return;
		session.seedDraft(connectChat(node));
		session.loadHistory(true);
	}
	function openSession(root, nodeId) {
		const id = widgetId(root.id, nodeId, "conversation");
		const existing = sessions.get(id);
		if (existing) return existing.controller;
		return effects.run(() => {
			const owner = () => nodes.getNode(root.id, nodeId);
			if (!owner()) return;
			const { controller, dispose, protocol } = createChatSession(root, nodeId, {
				claim: (promptId) => prompts.set(promptId, protocol),
				release: (promptId) => prompts.delete(promptId),
				abandon: (promptId) => abandonedPrompts.add(promptId),
				isExecuting: (promptId) => executingPromptId === promptId,
				resume
			});
			const stopWatchingOwner = watch(owner, () => close(), { flush: "sync" });
			function close() {
				stopWatchingOwner();
				dispose();
				sessions.delete(id);
			}
			sessions.set(id, {
				controller,
				dispose: close
			});
			return controller;
		});
	}
	onScopeDispose(() => {
		for (const session of sessions.values()) session.dispose();
		listeners.abort();
		connection++;
		prompts.clear();
		abandonedPrompts.clear();
	});
	return {
		getSession,
		attachNode
	};
});
async function chatRequest(path, read, options) {
	try {
		const response = await api.fetchApi(path, options);
		if (!response.ok) return {
			ok: false,
			error: /* @__PURE__ */ new Error(`${path.split("?")[0]}: ${response.status}`)
		};
		return {
			ok: true,
			data: await read(response)
		};
	} catch (error) {
		return {
			ok: false,
			error
		};
	}
}
function postChat(path, body) {
	return chatRequest(path, async () => void 0, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(body)
	});
}
function createChatSession(root, nodeId, prompts) {
	const app = useApp();
	const rootId = root.id;
	const nodes = useNodeDataStore();
	const links = useLinkStore();
	const widgets = useWidgetValueStore();
	const filenameId = widgetId(rootId, nodeId, "filename");
	const session = shallowReactive({
		messages: [],
		draft: "",
		error: "",
		run: { phase: "idle" }
	});
	const { messages, error, run } = toRefs(session);
	let draftRevision = 0;
	const draft = computed({
		get: () => session.draft,
		set: (text) => {
			if (text === session.draft) return;
			draftRevision++;
			session.draft = text;
		}
	});
	const pendingAnswer = shallowRef();
	let detached = false;
	function activeTurn() {
		const current = run.value;
		return current.phase === "turn" ? current : void 0;
	}
	function turnFor(promptId) {
		const current = activeTurn();
		return current?.promptId === promptId ? current : void 0;
	}
	let historyFilename = null;
	let historyRequest = 0;
	let reconcilingPromptId;
	let jobLookup;
	function reportFailure(problem, message, errorType) {
		error.value = message;
		reportError(problem, {
			surface: "graph",
			errorType
		});
	}
	function liveNode() {
		const state = nodes.getNode(rootId, nodeId);
		return state && getNodeByState(root, state);
	}
	function filename() {
		const value = widgets.getWidget(filenameId)?.value;
		return typeof value === "string" ? value : "";
	}
	function thinking(generatorId) {
		return !!getNodeByExecutionId(root, generatorId)?.widgets?.find(({ name }) => name === "thinking")?.value;
	}
	const canSend = computed(() => !!draft.value.trim() && !pendingAnswer.value && (run.value.phase === "idle" || run.value.phase === "turn" && !!run.value.waiter && !run.value.stopping));
	const status = computed(() => {
		if (error.value) return error.value;
		switch (run.value.phase) {
			case "loading": return t("chat.loading");
			case "resetting": return t("chat.resetting");
			case "queueing": return t("chat.running");
			case "turn":
				if (run.value.submission === "unknown") return t("chat.queueUnknown");
				return run.value.waiter ? t("chat.yourTurn") : t("chat.running");
			default: return t("chat.oneTurn");
		}
	});
	function canLoadHistory() {
		return !detached && (run.value.phase === "idle" || run.value.phase === "loading");
	}
	async function loadHistory(force = false) {
		if (!canLoadHistory()) return;
		const name = filename();
		if (!force && historyFilename === name) return;
		const request = ++historyRequest;
		if (historyFilename !== name) {
			messages.value = [];
			historyFilename = null;
		}
		run.value = { phase: "loading" };
		const result = await chatRequest(`/chat/history?filename=${encodeURIComponent(name)}`, async (response) => array(zChatHistoryMessage).parse(await response.json()));
		if (request !== historyRequest) return;
		run.value = { phase: "idle" };
		if (!result.ok) {
			reportFailure(result.error, t("chat.historyFailed"), "chat_loading_history");
			return;
		}
		if (name === filename()) {
			if (error.value === t("chat.historyFailed")) error.value = "";
			restoreHistory(name, result.data);
		}
	}
	function restoreHistory(name, history) {
		messages.value = restoreMessages(history, historyFilename === name ? messages.value : []);
		historyFilename = name;
	}
	function output(message, isPreview = false) {
		const current = activeTurn();
		if (detached || message.node_id !== current?.nodeId || message.prompt_id !== current.promptId) return;
		confirmUserEcho(message);
		messages.value = upsertMessage(messages.value, message);
		if (!isPreview && message.kind === "assistant" && !current.receivedReply) run.value = {
			...current,
			submission: "accepted",
			receivedReply: true
		};
	}
	function confirmUserEcho(message) {
		const answer = pendingAnswer.value;
		if (answer?.waiter.prompt_id === message.prompt_id && message.kind === "user" && message.text === answer.draft.text) acceptAnswer(answer);
	}
	function finish(promptId, message = "", refreshHistory = false) {
		if (activeTurn()?.promptId !== promptId) return;
		prompts.release(promptId);
		reconcilingPromptId = void 0;
		run.value = { phase: "idle" };
		if (detached) return;
		error.value = message;
		return loadHistory(refreshHistory);
	}
	async function submitWaiting(submittedDraft) {
		const current = activeTurn();
		if (!current?.waiter || pendingAnswer.value || current.stopping) return;
		const waiter = current.waiter;
		const answer = {
			draft: submittedDraft,
			waiter
		};
		pendingAnswer.value = answer;
		run.value = {
			...current,
			initial: null
		};
		const result = await postChat("/chat/input", {
			prompt_id: waiter.prompt_id,
			request_id: waiter.request_id,
			client_id: api.clientId,
			text: submittedDraft.text
		});
		if (pendingAnswer.value !== answer) return;
		if (result.ok) acceptAnswer(answer);
		else {
			pendingAnswer.value = void 0;
			if (!detached) reportFailure(result.error, t("chat.sendFailed"), "chat_sending_answer");
		}
	}
	function acceptAnswer(answer) {
		pendingAnswer.value = void 0;
		if (draftRevision === answer.draft.revision) draft.value = "";
		const current = turnFor(answer.waiter.prompt_id);
		if (current?.waiter?.request_id === answer.waiter.request_id) run.value = {
			...current,
			waiter: null
		};
	}
	async function send() {
		if (detached || !canSend.value) return;
		const submittedDraft = {
			text: draft.value,
			revision: draftRevision
		};
		error.value = "";
		if (run.value.phase === "turn") return submitWaiting(submittedDraft);
		const node = liveNode();
		if (!node) return;
		const graph = root;
		const generation = getGraphLoadGeneration(graph);
		const name = filename();
		const promptId = createUuidv4();
		const canPrepare = () => app.rootGraph === graph && getGraphLoadGeneration(graph) === generation && !detached;
		run.value = {
			phase: "queueing",
			promptId
		};
		try {
			connectChat(node);
			const nodeId = getExecutionIdByNode(root, node);
			if (!nodeId) {
				error.value = t("chat.queueFailed");
				run.value = { phase: "idle" };
				return;
			}
			settleSubmission(promptId, await new Promise((resolve, reject) => {
				app.queuePrompt(0, 1, {
					queueNodeIds: [nodeId],
					submission: {
						promptId,
						prepare(output) {
							if (!canPrepare() || name !== filename()) return;
							const turn = chatTurn(output, nodeId);
							if (!turn.ok) {
								error.value = t(turn.reason === "generator" ? "chat.connectGenerator" : "chat.connectInput");
								return;
							}
							run.value = {
								phase: "turn",
								promptId,
								nodeId,
								filename: name,
								generatorId: turn.generatorId,
								thinking: thinking(turn.generatorId),
								submission: "pending",
								stopping: false,
								waiter: null,
								seen: /* @__PURE__ */ new Set(),
								initial: submittedDraft,
								receivedReply: false
							};
							prompts.claim(promptId);
							return turn.output;
						},
						settle: resolve
					}
				}).catch(reject);
			}));
		} catch (problem) {
			prompts.release(promptId);
			reportFailure(problem, t("chat.queueFailed"), "chat_queueing_turn");
			run.value = { phase: "idle" };
		}
	}
	function settleSubmission(promptId, outcome) {
		const current = run.value;
		if (!("promptId" in current) || current.promptId !== promptId) return;
		if (current.phase === "queueing" || outcome === "rejected") rejectSubmission(promptId);
		else {
			run.value = {
				...current,
				submission: current.submission === "accepted" ? "accepted" : outcome
			};
			if (detached) stop();
			else if (outcome === "unknown") prompts.resume(promptId);
		}
	}
	function rejectSubmission(promptId) {
		prompts.release(promptId);
		run.value = { phase: "idle" };
		if (detached) return;
		error.value ||= t("chat.queueFailed");
		loadHistory();
	}
	function turnForWaiter(waiter) {
		const current = turnFor(waiter.prompt_id);
		if (current?.nodeId === waiter.node_id && current.filename === waiter.filename && current.generatorId === waiter.generator_node_id) return current;
	}
	function waiting(waiter) {
		const current = turnForWaiter(waiter);
		if (!current) return;
		if (detached) {
			run.value = {
				...current,
				submission: "accepted"
			};
			stop();
			return;
		}
		if (current.seen.has(waiter.request_id)) return;
		reconcilingPromptId = void 0;
		historyRequest++;
		restoreHistory(waiter.filename, waiter.history);
		run.value = {
			...current,
			submission: "accepted",
			waiter,
			seen: /* @__PURE__ */ new Set([...current.seen, waiter.request_id])
		};
		if (current.initial !== null) submitWaiting(current.initial);
	}
	function resumeFailed(promptId, error) {
		if (turnFor(promptId) && !detached) reportFailure(error, t("chat.resumeFailed"), "chat_resuming_turn");
	}
	async function reconcileWaiterSnapshot(current, waiter) {
		const updated = turnFor(current.promptId);
		if (!updated || updated.waiter !== current.waiter) return;
		if (waiter && turnForWaiter(waiter)) return waiting(waiter);
		if (current.waiter) run.value = {
			...updated,
			waiter: null
		};
		reconcilingPromptId = updated.promptId;
		await reconcileJob(updated.promptId);
	}
	function reconcileStatus() {
		if (reconcilingPromptId) reconcileJob(reconcilingPromptId);
	}
	async function applyJobResponse(promptId, response, missingIsTerminal) {
		if (response.status === 404) {
			if (missingIsTerminal && reconcilingPromptId === promptId) await finish(promptId, "", true);
			return;
		}
		if (!response.ok) return resumeFailed(promptId, /* @__PURE__ */ new Error(`Chat job lookup: ${response.status}`));
		const { status } = zJobState.parse(await response.json());
		switch (status) {
			case "completed":
			case "cancelled": return finish(promptId, "", true);
			case "failed": return finish(promptId, t("chat.executionFailed"), true);
		}
	}
	async function reconcileJob(promptId) {
		if (jobLookup === promptId) return;
		const missingIsTerminal = reconcilingPromptId === promptId && turnFor(promptId)?.submission === "accepted";
		jobLookup = promptId;
		try {
			await applyJobResponse(promptId, await api.fetchApi(`/jobs/${encodeURIComponent(promptId)}`), missingIsTerminal);
		} catch (problem) {
			resumeFailed(promptId, problem);
		} finally {
			if (jobLookup === promptId) jobLookup = void 0;
		}
	}
	async function stop() {
		const current = activeTurn();
		if (!current || current.submission === "pending" || current.stopping) return;
		run.value = {
			...current,
			stopping: true
		};
		let cancelled;
		try {
			cancelled = (await api.cancelJob(current.promptId))?.cancelled;
			await settleCancellation(current.promptId, cancelled);
		} catch (problem) {
			if (turnFor(current.promptId)) reportFailure(problem, t("chat.stopFailed"), "chat_stopping_turn");
		} finally {
			finishStopping(current.promptId, cancelled === false);
		}
	}
	function finishStopping(promptId, refused) {
		const current = turnFor(promptId);
		if (!current) return;
		run.value = {
			...current,
			stopping: false
		};
		if (refused && !detached && current.initial) submitWaiting(current.initial);
	}
	async function settleCancellation(promptId, cancelled) {
		const current = turnFor(promptId);
		if (!current) return;
		if (cancelled === void 0) return reportFailure(/* @__PURE__ */ new Error("Chat cancellation failed"), t("chat.stopFailed"), "chat_stopping_turn");
		if (!cancelled) return settleUnconfirmedStop(current);
		if (!prompts.isExecuting(promptId) && !current.seen.size) return finish(promptId);
		return reconcileJob(promptId);
	}
	function canAbandonUnconfirmedTurn(turn) {
		return turn.submission === "unknown" && !detached;
	}
	async function settleUnconfirmedStop(turn) {
		if (!canAbandonUnconfirmedTurn(turn)) return reconcileJob(turn.promptId);
		const { promptId } = turn;
		const job = await api.fetchApi(`/jobs/${encodeURIComponent(promptId)}`);
		const current = turnFor(promptId);
		if (!current) return;
		if (job.status !== 404 || !canAbandonUnconfirmedTurn(current)) return reconcileJob(promptId);
		prompts.abandon(promptId);
		await finish(promptId);
	}
	function reset() {
		if (detached || run.value.phase !== "idle") return;
		const name = filename();
		const confirmedRevision = draftRevision;
		run.value = { phase: "resetting" };
		error.value = "";
		return postChat("/chat/reset", { filename: name }).then((result) => {
			if (detached) return;
			if (result.ok) {
				restoreHistory(name, []);
				if (draftRevision === confirmedRevision) draft.value = "";
				historyRequest++;
			} else reportFailure(result.error, t("chat.resetFailed"), "chat_resetting_conversation");
			run.value = { phase: "idle" };
			if (name !== filename()) loadHistory();
		});
	}
	function inputClosed(detail) {
		const current = turnFor(detail.prompt_id);
		if (current?.nodeId !== detail.node_id) return;
		run.value = {
			...current,
			seen: /* @__PURE__ */ new Set([...current.seen, detail.request_id]),
			waiter: current.waiter?.request_id === detail.request_id ? null : current.waiter
		};
	}
	function preview(promptId, generatorId, rawText) {
		const current = turnFor(promptId);
		if (!current || generatorId !== current.generatorId) return;
		const text = assistantPreview(rawText, { thinking: current.thinking });
		if (text) output({
			node_id: current.nodeId,
			prompt_id: promptId,
			message_id: `${promptId}:${current.nodeId}:assistant:0`,
			kind: "assistant",
			text,
			replacements: []
		}, true);
	}
	function seedDraft(value) {
		if (!draft.value) draft.value = value;
	}
	const stopWatchingFilename = watch(filename, () => {
		if (!app.configuringGraph) loadHistory(true);
	});
	const stopWatchingLink = watch(() => {
		const node = liveNode();
		if (node?.graph) return links.getInputSlotLink(graphScopeOf(node.graph), nodeId, node.findInputSlot("text"));
	}, () => {
		const node = liveNode();
		if (node?.graph && !app.configuringGraph) seedDraft(connectChat(node));
	});
	function dispose() {
		stopWatchingFilename();
		stopWatchingLink();
		detached = true;
		historyRequest++;
		const current = activeTurn();
		if (current && current.submission !== "pending") stop();
	}
	return {
		controller: {
			identity: Symbol(),
			messages,
			draft,
			run,
			error,
			status,
			canSend,
			filename,
			send,
			stop,
			reset,
			loadHistory,
			seedDraft
		},
		dispose,
		protocol: {
			activeTurn,
			finish,
			inputClosed,
			output,
			preview,
			reconcileStatus,
			reconcileWaiterSnapshot,
			resumeFailed,
			waiting
		}
	};
}
// src/renderer/extensions/embeddedChat/ChatWidget.vue
var ChatWidget_default = /* @__PURE__ */ defineComponent({
	__name: "ChatWidget",
	props: { nodeId: {} },
	setup(__props) {
		const canvas = useCanvasStore();
		const sessions = useChatSessionStore();
		const root = computed(() => canvas.currentGraph?.rootGraph);
		const session = computed(() => root.value && sessions.getSession(root.value.id, __props.nodeId));
		return (_ctx, _cache) => {
			return session.value ? (openBlock(), createBlock(ChatConversation_default, {
				key: session.value.identity,
				session: session.value
			}, null, 8, ["session"])) : createCommentVNode("", true);
		};
	}
});
export { useChatSessionStore as n, ChatWidget_default as t };
