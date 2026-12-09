import { r as __name } from "./rolldown-runtime-CaJFP20m.js";
import { t as axios } from "./vendor-axios-ByofXV4D.js";
import { t as get } from "./get-BYJThYXN.js";
import { Ft as shallowRef, Mt as ref } from "./vendor-vue-core-BWdFOYbH.js";
import { t as useTelemetry } from "./src-BHI45iAP.js";
import { n as reportError } from "./reportError-CbbPP0ts.js";
import { C as string, D as url, E as unknown, O as uuid, S as record, T as union, _ as lazy, a as _enum, b as number, c as any, d as custom, f as discriminatedUnion, g as intersection, h as int, i as ZodIssueCode, l as array, m as guid, n as bigint, o as _null, p as email, r as datetime, s as _void, t as fromZodError, u as boolean, v as literal, w as tuple, x as object } from "./vendor-zod-DJznGzG2.js";
import { t as useToast } from "./toastStore-PdiVr2WE.js";
import { d as t } from "./i18n-Cn5EEVxZ.js";
// node_modules/.pnpm/es-toolkit@1.49.0/node_modules/es-toolkit/dist/array/chunk.mjs
/**
* Splits an array into smaller arrays of a specified length.
*
* This function takes an input array and divides it into multiple smaller arrays,
* each of a specified length. If the input array cannot be evenly divided,
* the final sub-array will contain the remaining elements.
*
* @template T The type of elements in the array.
* @param arr - The array to be chunked into smaller arrays.
* @param size - The size of each smaller array. Must be a positive integer.
* @returns A two-dimensional array where each sub-array has a maximum length of `size`.
* @throws {Error} Throws an error if `size` is not a positive integer.
*
* @example
* // Splits an array of numbers into sub-arrays of length 2
* chunk([1, 2, 3, 4, 5], 2);
* // Returns: [[1, 2], [3, 4], [5]]
*
* @example
* // Splits an array of strings into sub-arrays of length 3
* chunk(['a', 'b', 'c', 'd', 'e', 'f', 'g'], 3);
* // Returns: [['a', 'b', 'c'], ['d', 'e', 'f'], ['g']]
*/
function chunk(arr, size) {
	if (!Number.isInteger(size) || size <= 0) throw new Error("Size must be an integer greater than zero.");
	const chunkLength = Math.ceil(arr.length / size);
	const result = Array(chunkLength);
	for (let index = 0; index < chunkLength; index++) {
		const start = index * size;
		const end = start + size;
		result[index] = arr.slice(start, end);
	}
	return result;
}
// node_modules/.pnpm/es-toolkit@1.49.0/node_modules/es-toolkit/dist/string/trimEnd.mjs
/**
* Removes trailing whitespace or specified characters from a string.
*
* If `chars` is a string, it should be a single character. To trim a string with multiple characters,
* provide an array instead.
*
* @param str - The string from which trailing characters will be trimmed.
* @param chars - The character(s) to remove from the end of the string.
* @returns The resulting string after the specified trailing character has been removed.
*
* @example
* const trimmedStr1 = trimEnd('hello---', '-') // returns 'hello'
* const trimmedStr2 = trimEnd('123000', '0') // returns '123'
* const trimmedStr3 = trimEnd('abcabcabc', 'c') // returns 'abcabcab'
* const trimmedStr4 = trimEnd('trimmedxxx', 'x') // returns 'trimmed'
*/
function trimEnd(str, chars) {
	if (chars === void 0) return str.trimEnd();
	let endIndex = str.length;
	switch (typeof chars) {
		case "string":
			if (chars.length !== 1) throw new Error(`The 'chars' parameter should be a single character string.`);
			while (endIndex > 0 && str[endIndex - 1] === chars) endIndex--;
			break;
		case "object": while (endIndex > 0 && chars.includes(str[endIndex - 1])) endIndex--;
	}
	return str.substring(0, endIndex);
}
object({
	workspace_id: string(),
	workspace_name: string()
});
/**
* The auto top-up settings a purchase was accepted with, echoed so checkout and its done state show exactly what turns on. Present only on a purchase sent with auto_top_up.
*/
var zAcceptedAutoTopUpSettings = object({
	monthly_budget_cents: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	monthly_budget_is_default: boolean(),
	target_credits: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	threshold_credits: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" })
});
/**
* A person named in an access change.
*/
var zAccessEventPerson = object({
	name: string(),
	user_id: string()
});
/**
* One change to who can access what in the workspace.
*/
var zAccessEvent = object({
	action: string(),
	actor: zAccessEventPerson,
	after: record(string(), unknown()).optional(),
	before: record(string(), unknown()).optional(),
	create_time: datetime(),
	id: uuid(),
	project_id: string().optional(),
	project_name: string().optional(),
	target: zAccessEventPerson.optional()
});
/**
* Where the next page of access changes starts.
*/
var zAccessEventsPagination = object({
	has_more: boolean(),
	next_cursor: string().optional()
});
object({
	blobId: string(),
	filename: string(),
	type: string()
});
object({
	blobId: string(),
	filename: string().optional(),
	type: string()
});
object({
	other_text: string().optional(),
	selected: array(string()),
	status: _enum(["answered"])
});
object({
	other_text: string().optional(),
	selected: array(string())
});
/**
* Which card renders an ask. `ask_user` is the generic prompt raised by the ask_user tool. `run_approval` is the run consent card raised when the caller's ask_approval run mode gates a run: exactly the Run and Cancel options, never free text. `paused` is the admission pause card: one Resume option, never free text. `delete_approval` is the delete consent card for nodes the user made: exactly the Delete and Keep options, never free text. The same value is the agent_ask event's `kind`, the message list's `pending_ask.kind`, and an entry of `ask_kinds` on the message POST.
*/
var zAgentAskKind = _enum([
	"ask_user",
	"run_approval",
	"paused",
	"delete_approval"
]);
/**
* One node a `delete_approval` ask names, read from the turn's workflow.
*/
var zAgentAskNodeRef = object({
	id: string(),
	title: string().optional(),
	type: string().optional()
});
var zAgentAskOption = object({
	description: string().optional(),
	id: string(),
	label: string()
});
/**
* How an ask left pending, as stored on the ask row. `answered` means an answer was committed and delivered to the turn; `cancelled` means the turn ended, was stopped, or could not take the answer; `expired` means the ask timed out. There is no "unknown" status: when an answer request fails with a 5xx the client does not know the outcome and should wait for agent_ask_resolved or refetch the thread.
*/
var zAgentAskStatus = _enum([
	"answered",
	"cancelled",
	"expired"
]);
object({
	error: string(),
	other_text: string().optional(),
	selected: array(string()).nullish(),
	status: zAgentAskStatus.optional()
});
/**
* The `data` of an agent_ask_resolved WebSocket event: the outcome the server committed to the ask row. Every open tab gets the same frame, including tabs that did not send the answer, so a client reads the answer that won from here and never infers it from what it sent.
*/
var zAgentAskResolvedData = object({
	ask_id: string(),
	message_id: string(),
	other_text: string().optional(),
	selected: array(string()).nullable(),
	status: zAgentAskStatus,
	thread_id: string()
});
/**
* Server-to-client agent_ask_resolved frame on /ws. An ask left pending.
*/
var zAgentAskResolvedFrame = object({
	data: zAgentAskResolvedData,
	type: _enum(["agent_ask_resolved"])
});
var zAgentAttachmentBoundsExceeded = object({
	error: string(),
	limits: object({
		max_item_length: int(),
		max_items: int()
	}),
	overlong_ref: string(),
	received_count: int(),
	type: _enum(["ATTACHMENT_BOUNDS_EXCEEDED"])
});
/**
* One on-demand skill the agent itself ships.
*/
var zAgentBuiltinSkill = object({
	description: string(),
	name: string()
});
object({ skills: array(zAgentBuiltinSkill) });
object({ status: _enum(["cancelling"]) });
object({
	code: _enum(["cancel_not_requested", "cancel_outcome_unknown"]),
	error: string(),
	retryable: boolean()
});
/**
* Consent to the in-app Agent panel. `true` is the only value that can be written — consent is revoked by DELETE, not by writing `false`, so the audit trail records a revocation rather than a value flip.
*/
var zAgentConsentSettingValue = object({
	key: _enum(["Comfy.AgentPanel.ConsentAccepted"]),
	value: literal(true)
});
/**
* The `context` of a `delete_approval` ask: the user-made nodes the agent's delete would remove. The server always lists at least one node, and lists at most 50; any more are counted in `hidden_node_count`, so the card can say how many it did not list.
*/
var zAgentDeleteApprovalContext = object({
	action: _enum(["delete_nodes"]),
	hidden_node_count: int().gte(1).optional(),
	nodes: array(zAgentAskNodeRef).min(1).max(50)
});
object({
	content: record(string(), unknown()),
	version: int()
});
/**
* Error body authored by the comfy-agent service and proxied verbatim through ingest. Errors raised by ingest itself (authentication, an unreachable agent service) use the standard ErrorResponse shape instead.
*/
var zAgentError = object({
	code: string().optional(),
	error: string(),
	kind: _enum(["unauthenticated", "not_provisioned"]).optional()
});
/**
* The `data` of an agent_extension_changed WebSocket event. The local agent sends it after turning a custom node pack on or off, or removing it. The change is already on disk; dropping the event loses only the informational card.
*/
var zAgentExtensionChangedData = object({
	action: _enum([
		"enabled",
		"disabled",
		"removed"
	]),
	agent_created: boolean(),
	message_id: string(),
	pack: string().min(1),
	restart_required: boolean(),
	thread_id: string()
});
object({
	data: zAgentExtensionChangedData,
	type: _enum(["agent_extension_changed"])
});
object({
	user_id: string(),
	workspace_id: string()
});
object({
	error: object({
		message: string(),
		reason: string().optional(),
		type: string()
	}),
	type: _enum(["error"])
});
object({ error: object({
	code: string().nullish(),
	message: string(),
	type: string()
}) });
/**
* The model for this send. With `option_id` it is a selection's `send` object from GET /api/agent/features, posted verbatim; without it, an exact model id (an eval or a script). Unknown properties are refused with 400 so a newer intent is never silently ignored by an older server. The role name `title` is refused with 422 `model_unavailable`.
*/
var zAgentModelSelection = object({
	model_id: string().regex(/^[A-Za-z0-9][A-Za-z0-9._:\/-]{0,127}$/),
	option_id: string().optional()
});
/**
* One entry of the model control.
*/
var zAgentFeatureSelection = object({
	cost_tier: int().optional(),
	description: string().optional(),
	group: string().optional(),
	id: string(),
	kind: string().optional(),
	label: string(),
	model_label: string().optional(),
	send: zAgentModelSelection,
	show_model: boolean().optional()
});
object({
	default_selection: string().optional(),
	enabled: boolean(),
	groups: array(object({
		id: string(),
		label: string()
	})).optional(),
	selected: object({
		selection: string(),
		source: string().optional()
	}).optional(),
	selections: array(zAgentFeatureSelection).optional()
});
/**
* The immutable model selection receipt for an accepted exact-id turn (a `model_selection` with no `option_id`); no other send gets one.
*/
var zAgentModelReceipt = object({
	contract: _enum(["v1"]),
	model_id: string().regex(/^[A-Za-z0-9][A-Za-z0-9._:\/-]{0,127}$/),
	requested: zAgentModelSelection.nullable(),
	source: _enum(["request", "deployment_default"]),
	strategy: _enum(["anthropic"]),
	wire: _enum([
		"anthropic_messages",
		"openai_chat",
		"openai_responses"
	])
});
zAgentError.and(object({ code: _enum(["model_selection_disabled"]) }));
object({ selection: string() });
zAgentError.and(object({ code: _enum(["model_unavailable"]) }));
/**
* The `context` of a `paused` ask.
*/
var zAgentPausedContext = object({
	message: string(),
	reason: string(),
	recheck_after_seconds: int()
});
/**
* The fields every pending ask carries, whatever its kind.
*/
var zAgentPendingAskBase = object({
	allow_other: boolean(),
	ask_id: string(),
	expires_at: datetime().optional(),
	kind: zAgentAskKind,
	max_selections: int(),
	message_id: string(),
	min_selections: int(),
	options: array(zAgentAskOption),
	prompt: string()
});
/**
* A pending `ask_user` prompt. It carries no context.
*/
var zAgentPendingAskUser = zAgentPendingAskBase.and(object({ kind: _enum(["ask_user"]) }));
/**
* A pending `delete_approval` consent card.
*/
var zAgentPendingDeleteApproval = zAgentPendingAskBase.and(object({
	context: zAgentDeleteApprovalContext,
	kind: _enum(["delete_approval"])
}));
/**
* A pending `paused` admission card.
*/
var zAgentPendingPaused = zAgentPendingAskBase.and(object({
	context: zAgentPausedContext,
	kind: _enum(["paused"])
}));
object({
	ask_kinds: array(zAgentAskKind).optional(),
	attachments: array(string().max(256)).max(25).optional(),
	canvas_selection: record(string(), unknown()).optional(),
	client_id: string().optional(),
	client_message_id: string().max(128).optional(),
	client_version: string().optional(),
	content: string(),
	current_tab: string().optional(),
	current_tab_unbound: boolean().optional(),
	draft: object({ content: record(string(), unknown()).optional() }).optional(),
	model_selection: zAgentModelSelection.optional(),
	open_tabs: array(object({
		name: string().optional(),
		workflow_id: string()
	})).optional(),
	selection: record(string(), unknown()).optional(),
	workflow_id: string().optional(),
	workflow_references: array(object({
		name: string().optional(),
		workflow_id: string()
	})).optional()
});
/**
* User-by-workspace assignment for the proactive greeting experiment.
*/
var zAgentProactiveGreetingAssignment = object({
	group_key: string().min(1),
	user_id: string().min(1),
	variant: _enum([
		"control",
		"generic",
		"canvas-prefill",
		"canvas-only"
	]),
	workspace_id: string().min(1)
});
/**
* Attachment extensions the agent can only describe from metadata. A subset of the containers
* ingest sorts into a load node's video/audio lists: that categoriser also accepts .wmv, .flv,
* .aac and .wma, which the agreed attachment list rejects.
*
*/
var zAgentProbeableAttachmentExtension = _enum([
	".mp4",
	".webm",
	".mov",
	".m4v",
	".avi",
	".mkv",
	".mp3",
	".wav",
	".ogg",
	".opus",
	".flac",
	".m4a"
]);
/**
* Attachment extensions whose contents the agent reads verbatim, with read_asset. The bytes
* are decoded as UTF-8 and returned as text, bounded and truncation-marked.
*
* This tier describes CONTENT ACCESS only and says nothing about whether the file can be
* wired into a graph. Those are separate questions, so a format becoming a node input later
* does not move it out of this tier.
*
* .svg is here rather than with the images because it is XML: view_asset cannot decode it,
* but its markup is exactly what a caller would want read.
*
*/
var zAgentReadableAttachmentExtension = _enum([
	".md",
	".markdown",
	".txt",
	".json",
	".csv",
	".yaml",
	".yml",
	".xml",
	".log",
	".svg"
]);
/**
* Attachment extensions the agent cannot open but wires into a load node by filename. The 3D
* models go into Load3D's model_file widget and are exactly the set Load3D accepts
* (comfy_extras/nodes_load_3d.py); .usdz is absent from both lists, so it is not an exclusion
* this tier makes. .exr goes into LoadImage's image widget: ComfyUI core v0.40.0 registers it
* as an image type, but it is HDR, so view_asset cannot decode it and it is not on the view
* tier.
*
*/
var zAgentReferenceAttachmentExtension = _enum([
	".glb",
	".obj",
	".fbx",
	".gltf",
	".stl",
	".ply",
	".spz",
	".splat",
	".ksplat",
	".exr"
]);
/**
* Attachment extensions that are accepted so a user can keep them beside a workflow, and
* nothing more — the agent can neither read the contents nor wire the file in.
*
* .avif is the only one: it is an image the turn cannot decode (no registry entry, so
* view_asset would fail) and it is not text, so read_asset would return mojibake. It stays
* accepted because it was attachable before the policy existed.
*
*/
var zAgentRetainedAttachmentExtension = _enum([".avif"]);
/**
* The `context` of a `run_approval` ask. It names the workflow and, for cards opened by content-binding builds, the exact canonical graph the user approved. Older in-flight cards may omit graph_binding; consumers must preserve that explicit legacy compatibility case.
*/
var zAgentRunApprovalContext = object({
	doc_seq: bigint().gte(BigInt(1)).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	graph_binding: _enum([
		"sha256",
		"identity_only",
		"unavailable"
	]).optional(),
	graph_sha256: string().regex(/^[0-9a-f]{64}$/).optional(),
	workflow_id: string(),
	workflow_name: string().optional()
});
/**
* A pending `run_approval` consent card.
*/
var zAgentPendingRunApproval = zAgentPendingAskBase.and(object({
	context: zAgentRunApprovalContext,
	kind: _enum(["run_approval"])
}));
/**
* An unanswered ask attached to its assistant message, so a reload rehydrates the prompt from the ROW rather than from the agent_ask WebSocket event the client missed. Present only while the ask is pending; answer it via POST /agent/threads/{id}/asks/{ask_id}/answer. Discriminated on `kind`: narrowing on it gives the kind's `context` schema. The agent_ask WebSocket event's `data` is this same shape plus `thread_id`.
*/
var zAgentPendingAsk = union([
	object({ kind: literal("ask_user") }).and(zAgentPendingAskUser),
	object({ kind: literal("run_approval") }).and(zAgentPendingRunApproval),
	object({ kind: literal("paused") }).and(zAgentPendingPaused),
	object({ kind: literal("delete_approval") }).and(zAgentPendingDeleteApproval)
]);
/**
* Server-to-client agent_ask frame on /ws. A turn is parked on this ask.
*/
var zAgentAskFrame = object({
	data: zAgentPendingAsk.and(object({ thread_id: string() })),
	type: _enum(["agent_ask"])
});
union([zAgentAskFrame, zAgentAskResolvedFrame]);
object({
	credit_limit: int().gte(1).lte(2147483647).nullable(),
	mode: _enum([
		"ask_approval",
		"auto",
		"auto_limited"
	])
});
object({
	credit_limit: int().gte(1).lte(2147483647).nullish(),
	mode: _enum([
		"ask_approval",
		"auto",
		"auto_limited"
	])
});
/**
* One of the caller's user-authored skill packs.
*/
var zAgentSkill = object({
	body: string(),
	body_hash: string(),
	created_at: string(),
	description: string(),
	id: string(),
	name: string(),
	updated_at: string()
});
object({ skills: array(zAgentSkill) });
object({
	always: boolean().optional().default(false),
	body: string(),
	description: string().max(1024),
	name: string().max(64).regex(/^[A-Za-z0-9._-]*[A-Za-z0-9_-][A-Za-z0-9._-]*$/)
});
/**
* One model round's thinking as persisted on an assistant message's content.thinking (services/agent/internal/loop.persistedThinking): the round's reasoning text, then its narration, scrubbed exactly as the live agent_thinking frames were. Display data only.
*/
var zAgentThinkingEntry = object({
	text: string(),
	tool_call_id: string().optional(),
	truncated: boolean().optional()
});
object({ workflow_id: string().optional() });
object({ thread_id: string() });
/**
* One agent thread row for the history sidebar.
*/
var zAgentThreadSummary = object({
	created_at: string(),
	id: string(),
	last_message_at: string(),
	message_count: int().gte(0),
	preview: string(),
	status: _enum(["active", "archived"]),
	title: string(),
	updated_at: string(),
	workflow_id: string()
});
/**
* The `data` of an agent_tool_call WebSocket event: one tool invocation's lifecycle. Mirrors `$defs.agent_tool_call.data` in services/agent/api/agent_events.schema.json, which also states the presence rules: the document correlation fields appear only on a terminal (success or error) frame, workflow_id and op_ids appear together, doc_seq and doc_lineage_seq appear together and only with both of them, and job_id and job_workflow_id appear together only on a terminal run frame when a job was submitted. This schema leaves those rules out on purpose. A oneOf over closed variants could express them, but it would turn the generated frontend type into a union the consumer cannot extend field by field. The producer enforces them instead: the Publisher omits incomplete correlation, and TestToolCallEmissionsSatisfyBothContracts validates every emitted shape against the canonical schema. Consumers treat correlation as advisory and use it only when workflow_id and op_ids are both present on a terminal frame. TestToolCallFrameMatchesContract holds the two definitions to the same fields and constraints.
*/
var zAgentToolCallData = object({
	compare_pairs: array(object({
		after: object({
			filename: string().min(1).max(512),
			node_id: string().min(1).max(512),
			subfolder: string().max(512),
			type: _enum([
				"input",
				"output",
				"temp"
			])
		}),
		align: _enum(["exact", "cover"]),
		before: object({
			filename: string().min(1).max(512),
			subfolder: string().max(512),
			type: _enum([
				"input",
				"output",
				"temp"
			])
		}),
		job_id: string().min(1).max(128),
		job_started_at: datetime(),
		kind: _enum(["upscale", "edit"]),
		v: literal(1)
	})).min(1).max(16).optional(),
	doc_lineage_seq: int().gte(1).optional(),
	doc_seq: int().gte(1).optional(),
	download: string().min(1).max(255).regex(/^[^\x00\n\r\t]+$/).optional(),
	download_bytes: int().gte(0).optional(),
	download_total_bytes: int().gte(1).optional(),
	duration_ms: int().optional(),
	error_code: string().optional(),
	job_id: string().min(1).max(128).regex(/^[^\x00\n\r\t]+$/).optional(),
	job_workflow_id: string().min(1).optional(),
	message_id: string(),
	op_ids: array(string().min(1).max(128).regex(/^[^\x00\n\r\t]+$/)).min(1).max(256).optional(),
	skill: string().optional(),
	status: _enum([
		"running",
		"success",
		"error"
	]),
	thread_id: string(),
	tool_call_id: string(),
	tool_name: string(),
	workflow_id: string().min(1).optional()
});
object({
	data: zAgentToolCallData,
	type: _enum(["agent_tool_call"])
});
object({
	message_id: string(),
	model_selection: zAgentModelReceipt.optional(),
	thread_id: string()
});
/**
* Present on agent_message_done only when the model service refused the turn. Mirrors `$defs.agent_message_done.data.refusal` in services/agent/api/agent_events.schema.json, which states the full rendering rules. Absence must not be read as the account having credit.
*/
var zAgentTurnRefusal = object({
	can_add_credit: boolean(),
	kind: _enum([
		"no_funds",
		"manual_block",
		"payment_required",
		"auth",
		"rate_limit"
	]),
	reason: string().optional()
});
/**
* Usage of a completed turn, as carried on agent_message_done. Mirrors `$defs.agent_message_done.data.usage` in services/agent/api/agent_events.schema.json; TestMessageDoneFrameMatchesContract holds the two definitions to the same fields and constraints. charge_micro_usd appears only when the server durably captured priced billing for at least one round. It is the exact charge in millionths of a US dollar; clients convert that denomination to catalog credits for display and must not read its absence as a zero charge. On a local-agent turn it is the proxy-reported lower bound, and priced_rounds / unpriced_rounds count the rounds that did and did not report a price.
*/
var zAgentTurnUsage = object({
	cache_creation_input_tokens: int().gte(0),
	cache_read_input_tokens: int().gte(0),
	charge_micro_usd: int().gte(1).optional(),
	input_tokens: int().gte(0),
	output_tokens: int().gte(0),
	priced_rounds: int().gte(0).optional(),
	total_tokens: int().gte(0),
	unpriced_rounds: int().gte(0).optional()
});
/**
* The `data` of an agent_message_done WebSocket event: the assistant message is complete. Mirrors `$defs.agent_message_done.data` in services/agent/api/agent_events.schema.json.
*/
var zAgentMessageDoneData = object({
	message_id: string(),
	refusal: zAgentTurnRefusal.optional(),
	thread_id: string(),
	usage: zAgentTurnUsage.nullable()
});
object({
	data: zAgentMessageDoneData,
	type: _enum(["agent_message_done"])
});
object({
	has_used_agent: boolean(),
	scope: _enum(["local_installation"]).optional()
});
/**
* Attachment extensions whose content the model can see: the raster formats Go's image
* package decodes, plus HEIC/HEIF stills (iPhone photos), which view_asset converts to JPEG
* first. view_asset always re-encodes to PNG or JPEG, so the provider's own four-type image
* allowlist is satisfied by construction rather than by matching this list.
*
*/
var zAgentViewableAttachmentExtension = _enum([
	".png",
	".jpg",
	".jpeg",
	".gif",
	".webp",
	".bmp",
	".tif",
	".tiff",
	".heic",
	".heif"
]);
/**
* Every extension the agent accepts as an attachment, grouped by what it can actually DO with
* one. The grouping is the point: the tiers differ sharply, and a client that renders them as
* one flat "supported files" list tells the user something false (PM-1855).
*
* - `view`: the model sees the content. view_asset decodes the still (converting HEIC/HEIF to
* JPEG first) and re-encodes it as PNG/JPEG into the turn, so the model reasons about actual
* pixels.
* - `probe`: metadata only. probe_media reports duration, resolution, frame rate and codecs;
* nothing in the model's input can carry a clip, so the CONTENT stays unreadable. Seeing a
* video means cutting a frame out with process_media and viewing that.
* - `reference`: the agent knows what the file is, with its kind and id, and wires its
* filename into the load node that takes it: a 3D model into a Load3D node's model_file
* widget, an .exr into a LoadImage node's image widget. No tool opens the file itself: the
* cloud turn registers neither a shell nor a file-read tool, by design, as it is a shared
* multi-tenant pod, and view_asset cannot decode an EXR.
* - `read`: the agent reads the contents verbatim with read_asset — UTF-8 decoded, bounded
* and truncation-marked. The tier describes CONTENT ACCESS only; whether the file can also
* be wired into a graph is a separate axis, so a format gaining an upload-backed node input
* later stays in this tier.
* - `retain`: the file is attached and nothing more — neither readable nor wirable. Only
* .avif, which the turn cannot decode as an image and is not text.
*
* The union of the five arrays is the accepted list. Anything absent is rejected.
*
*/
var zAgentAttachmentPolicy = object({
	probe: array(zAgentProbeableAttachmentExtension),
	read: array(zAgentReadableAttachmentExtension),
	reference: array(zAgentReferenceAttachmentExtension),
	retain: array(zAgentRetainedAttachmentExtension),
	view: array(zAgentViewableAttachmentExtension)
});
/**
* 422 body when a posted attachment's extension is outside the accepted list. It carries the
* policy rather than only an error string so a client never has to hardcode the list to
* explain the refusal — the same reason the list is expressed as enums the frontend generates
* its types from.
*
*/
var zAgentAttachmentRejected = object({
	accepted: zAgentAttachmentPolicy,
	error: string(),
	rejected: array(string()),
	rejected_count: int(),
	type: _enum(["ATTACHMENT_TYPE_NOT_ACCEPTED"])
});
discriminatedUnion("type", [zAgentAttachmentRejected.extend({ type: literal("ATTACHMENT_TYPE_NOT_ACCEPTED") }), zAgentAttachmentBoundsExceeded.extend({ type: literal("ATTACHMENT_BOUNDS_EXCEEDED") })]);
/**
* Represents a user-owned asset (image, video, or other generated output).
*/
var zAsset = object({
	blocked_by_model_policy: boolean().optional(),
	created_at: datetime(),
	display_name: string().nullish(),
	file_path: string().nullish(),
	hash: string().regex(/^blake3:[a-f0-9]{64}$/).optional(),
	id: uuid(),
	is_immutable: boolean().optional(),
	job_id: uuid().nullish(),
	last_access_time: datetime().optional(),
	loader_path: string().nullish(),
	metadata: record(string(), unknown()).readonly().optional(),
	mime_type: string().optional(),
	name: string(),
	preview_id: uuid().nullish(),
	preview_url: url().optional(),
	project_id: string().optional(),
	short_url: string().nullish(),
	size: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	tags: array(string()).optional(),
	updated_at: datetime(),
	user_metadata: record(string(), unknown()).optional()
});
/**
* Response returned when a new asset is successfully created.
*/
var zAssetCreated = zAsset.and(object({ created_new: boolean() }));
/**
* Acknowledgement of an async asset download task; clients poll GET /api/tasks/{task_id} for status.
*/
var zAssetDownloadResponse = object({
	message: string().optional(),
	status: _enum([
		"created",
		"running",
		"completed",
		"failed",
		"cancelled"
	]),
	task_id: uuid()
});
/**
* Lightweight asset reference used in workflow publishing payloads.
*/
var zAssetInfo = object({
	id: string(),
	in_library: boolean(),
	model: boolean(),
	name: string(),
	preview_url: string(),
	public: boolean(),
	storage_url: string()
});
object({ tag_counts: record(string(), int()) });
/**
* Response returned when an existing asset is successfully updated.
*/
var zAssetUpdated = object({
	display_name: string().nullish(),
	file_path: string().nullish(),
	hash: string().regex(/^blake3:[a-f0-9]{64}$/).optional(),
	id: uuid(),
	job_id: uuid().nullish(),
	loader_path: string().nullish(),
	mime_type: string().optional(),
	name: string().optional(),
	tags: array(string()).optional(),
	updated_at: datetime(),
	user_metadata: record(string(), unknown()).optional()
});
/**
* 403 for a credential the route does not take. `accepted` names the ones it does, as `WWW-Authenticate` does.
*/
var zAuthTypeNotAllowedError = object({
	accepted: array(string()),
	error: object({
		message: string(),
		type: _enum(["auth_type_not_allowed"])
	})
});
object({
	code: string(),
	message: string(),
	organization_id: string().optional(),
	start_url: string().optional()
});
object({
	email: string().max(320),
	password: string().max(4096).optional()
});
object({
	expires_in: int().optional(),
	method: _enum([
		"sso",
		"password",
		"session",
		"firebase"
	]),
	organization_name: string().optional(),
	start_url: string().optional()
});
/**
* Expiry of the default card. Carries no identifier.
*/
var zAutoReloadCardExpiry = object({
	expired: boolean(),
	month: int().gte(1).lte(12),
	year: int().gte(1e3).lte(9999)
});
/**
* Display facts about a declined payment method. Carries no identifier.
*/
var zAutoReloadDeclinedPaymentMethod = object({
	brand: string().nullable(),
	last4: string().nullable(),
	type: string()
});
object({
	balance_after_credits: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).nullish(),
	capped: boolean().optional(),
	charge_cents: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).nullable(),
	charge_credits: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).nullable(),
	charges_now: boolean(),
	monthly_budget_remaining_cents: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	not_charging_reason: _enum([
		"above_threshold",
		"monthly_budget",
		"paused_by_decline"
	]).nullable()
});
object({
	auto_top_up_conflict: boolean(),
	card_expiring_soon: boolean().nullish(),
	card_expiry: zAutoReloadCardExpiry.nullable(),
	configured: boolean(),
	cycle_resets_at: datetime().nullable(),
	declined_payment_method: zAutoReloadDeclinedPaymentMethod.nullable(),
	disabled_reason: string().nullable(),
	enabled: boolean(),
	last_failure_at: datetime().nullable(),
	last_failure_reason: string().nullable(),
	max_monthly_budget_cents: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	max_reload_credits: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).nullable(),
	min_reload_credits: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	monthly_budget_cents: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).nullable(),
	monthly_budget_is_default: boolean(),
	paused_by_budget: boolean(),
	paused_by_budget_remainder: boolean(),
	paused_by_decline: boolean(),
	reload_amount_cents: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).nullable(),
	reload_credits: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).nullable(),
	spent_this_cycle_cents: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	status: _enum([
		"failed",
		"off",
		"on_hold",
		"paused_by_budget",
		"on"
	]),
	target_credits: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).nullable(),
	threshold_credits: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).nullable()
});
object({
	enabled: boolean(),
	monthly_budget_cents: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).nullable(),
	reload_credits: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	target_credits: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	threshold_credits: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" })
});
/**
* Did auto top-up turn on with a purchase sent with auto_top_up; absent otherwise, so absence is not "off". pending: payment or activation has not finished; keep polling. on: on with auto_top_up's settings. failed: payment and credits stand but auto top-up did not turn on; send the owner to set it up in Billing. not_attempted: the payment did not succeed (or the checkout expired). Not the current status; read GET /api/billing/auto-reload.
*/
var zAutoTopUpActivation = _enum([
	"pending",
	"on",
	"failed",
	"not_attempted"
]);
/**
* Only when auto_top_up_activation is failed. An auto_top_up_setup reason (GET /api/billing/capabilities) or activation_error. For support and analytics, not copy.
*/
var zAutoTopUpActivationReason = string();
/**
* Read-only auto top-up display for non-owner workspace members. Omitted when unavailable, hidden, or unsupported by an older server; keep the member discoverability notice as the fallback. Never grants management access and contains no limit amounts, spending or payment details.
*/
var zAutoTopUpMemberView = object({
	cycle_resets_at: datetime().nullable(),
	disabled_reason: _enum(["consecutive_declines"]).optional(),
	monthly_budget_is_default: boolean(),
	status: _enum([
		"off",
		"on",
		"on_hold",
		"paused_by_budget",
		"failed"
	]),
	target_credits: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).nullable(),
	threshold_credits: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).nullable()
});
/**
* Recorded account setup guidance, separate from owner authority in
* can_manage_auto_top_up. Frozen prevents enabling/editing; unavailable
* means setup is not available. Owner read/disable authority remains separate.
* These states do not determine surface visibility. Unified billing settings
* show the auto top-up card only when capabilities.can_view_auto_top_up is
* true. Paused or payment-failed billing hides it; the manual-purchase
* switch does not.
* Ready does not authorize a charge or guarantee an off-session payment method.
* This fact ignores saved consent and monthly budget. An absent fact is unknown.
*
*/
var zAutoTopUpSetup = object({
	reason: _enum([
		"workspace_deleted",
		"workspace_blocked",
		"billing_not_provisioned",
		"billing_rail_not_supported",
		"billing_status_unrecognized",
		"payment_past_due",
		"billing_paused",
		"billing_awaiting_payment_method",
		"billing_payment_pending",
		"subscription_tier_unrecognized",
		"subscription_status_unrecognized",
		"subscription_state_unknown",
		"billing_operation_parked",
		"default_payment_method_missing",
		"default_payment_method_unsupported",
		"creator_only_provisioning"
	]).optional(),
	state: _enum([
		"ready",
		"frozen",
		"unavailable"
	])
});
/**
* A billing address for a company Stripe customer. city and postal_code
* are optional because some countries (e.g. Hong Kong, the UAE, Panama)
* have no postal code and are not collected for them; Stripe validates
* what a given country actually requires.
*
*/
var zBillingAddress = object({
	city: string().optional(),
	country: string(),
	line1: string(),
	line2: string().optional(),
	postal_code: string().optional(),
	state: string().optional()
});
/**
* Conservative UI guidance. These values do not authorize billing writes;
* each write endpoint independently enforces its permission policy.
*
* Each field answers one UI question for the authenticated user in the
* authenticated workspace. Render each as received and never combine fields
* into a new decision. False without a matching key in denied_reasons means no
* recognised explanation, not necessarily a refusal. A field is never
* per-surface: one value serves every screen. The plan-lifecycle fields
* (can_subscribe_self_serve, can_cancel, can_reactivate,
* can_revert_scheduled_change) require the workspace's creator only when the
* rollout mode is not `owner`; every other owner-level field stays open to
* every owner.
*
* When the deployment has billing disabled, this endpoint answers without
* consulting billing-api: can_top_up is true; can_view_workspace_usage
* follows the same rule as with billing enabled; can_manage_members,
* can_invite_members, can_manage_subscription, can_manage_auto_top_up and
* can_view_auto_top_up follow the owner role, and
* can_view_auto_top_up_member_notice is true for a non-owner. Other billing-action fields are false. These role
* facts do not promise that billing endpoints are available.
*
*/
var zBillingCapabilities = object({
	can_cancel: boolean(),
	can_change_seats: boolean(),
	can_delete_workspace: boolean(),
	can_downgrade_to_personal: boolean(),
	can_edit_workspace: boolean(),
	can_invite_members: boolean(),
	can_leave_workspace: boolean(),
	can_manage_auto_top_up: boolean(),
	can_manage_billing: boolean(),
	can_manage_members: boolean(),
	can_manage_partner_node_access: boolean(),
	can_manage_subscription: boolean(),
	can_open_plans: boolean(),
	can_reactivate: boolean(),
	can_revert_scheduled_change: boolean(),
	can_run_workflows: boolean(),
	can_set_budgets: boolean(),
	can_set_hard_caps: boolean(),
	can_subscribe_self_serve: boolean(),
	can_top_up: boolean(),
	can_upgrade: boolean(),
	can_view_auto_top_up: boolean(),
	can_view_auto_top_up_member_notice: boolean(),
	can_view_own_usage: boolean().optional(),
	can_view_pending_invites: boolean(),
	can_view_projects_owner_notice: boolean().optional(),
	can_view_team_usage: boolean(),
	can_view_unallocated_usage: boolean(),
	can_view_workspace_usage: boolean()
});
/**
* Why a capability resolved false, keyed by the capability. The value
* names the policy branch that decided, not customer-facing wording: the
* client owns the message.
*
* How to read this: render each capability from `capabilities` as received, and
* use a reason only to explain a capability that is false. Never recombine
* capabilities or reasons into a new decision, and never derive a reason from
* tier, role, status or plan slug. A missing reason is not a grant. A refused
* capability usually has a key here naming the branch that refused it. A false
* capability with no matching key is an unexplained refusal: no recognised
* explanation, still false. A true capability never has a key.
* Within a key the values are listed in the order the resolver reaches them,
* and the first one reached is the one reported. Capabilities are UI guidance,
* not authorization: the write endpoints decide.
*
* The invariant runs one way only. **Presence implies refusal**: a key is
* present only alongside `capabilities.<key> == false`, reconciled before
* the response is built, so a reason never accompanies a granted
* capability. **Absence implies nothing**: on a false capability it
* means no recognised explanation, and on a true capability it is the
* expected state. Consult `capabilities`, which stays authoritative for what
* the client may offer.
*
* A key is absent for a refused capability whenever this service is
* talking to a billing-api that predates the field, and whenever it drops
* a reason it does not recognise rather than forwarding a value outside
* the enum below. Both are supported states, so a client must never infer
* a capability's value from a missing reason -- only from `capabilities`.
*
* This endpoint omits the entire `denied_reasons` object when no recognised
* reason survives. The billing-api endpoint may emit `{}` for the same
* logical state, so object presence must not be used to detect support.
*
*/
var zBillingCapabilityDenials = object({
	can_cancel: _enum([
		"not_a_member",
		"not_workspace_owner",
		"not_original_owner",
		"free_plan",
		"no_subscription",
		"tier_not_self_serve",
		"billing_operation_in_progress",
		"billing_operation_parked",
		"cancellation_scheduled",
		"subscription_ended",
		"subscription_not_started",
		"subscription_status_unrecognized"
	]).optional(),
	can_change_seats: _enum([
		"not_a_member",
		"not_workspace_owner",
		"no_subscription",
		"tier_not_self_serve",
		"subscription_ended",
		"subscription_not_started",
		"subscription_status_unrecognized"
	]).optional(),
	can_delete_workspace: _enum([
		"not_a_member",
		"sales_managed_plan",
		"not_workspace_owner",
		"not_original_owner",
		"workspace_sso_attached",
		"personal_workspace",
		"billing_operation_in_progress",
		"billing_operation_parked",
		"plan_not_ended",
		"plan_ending"
	]).optional(),
	can_downgrade_to_personal: _enum([
		"not_a_member",
		"not_workspace_owner",
		"not_original_owner",
		"no_subscription",
		"tier_not_self_serve",
		"subscription_change_in_progress",
		"subscription_ended",
		"subscription_not_started",
		"subscription_status_unrecognized",
		"rollout_disabled"
	]).optional(),
	can_edit_workspace: _enum(["not_a_member", "not_workspace_owner"]).optional(),
	can_invite_members: _enum([
		"not_a_member",
		"not_workspace_owner",
		"invite_capacity_reached"
	]).optional(),
	can_leave_workspace: _enum([
		"not_a_member",
		"membership_managed_by_directory",
		"personal_workspace_creator",
		"workspace_creator",
		"only_owner"
	]).optional(),
	can_manage_auto_top_up: _enum(["not_a_member", "not_workspace_owner"]).optional(),
	can_manage_billing: _enum([
		"not_a_member",
		"not_workspace_owner",
		"creator_only_provisioning"
	]).optional(),
	can_manage_members: _enum(["not_a_member", "not_workspace_owner"]).optional(),
	can_manage_partner_node_access: _enum([
		"not_a_member",
		"not_workspace_owner",
		"partner_governance_not_entitled"
	]).optional(),
	can_manage_subscription: _enum(["not_a_member", "not_workspace_owner"]).optional(),
	can_open_plans: _enum([
		"not_a_member",
		"not_workspace_owner",
		"not_original_owner",
		"creator_only_provisioning",
		"tier_not_self_serve",
		"subscription_not_started",
		"subscription_status_unrecognized"
	]).optional(),
	can_reactivate: _enum([
		"not_a_member",
		"not_workspace_owner",
		"not_original_owner",
		"no_subscription",
		"tier_not_self_serve",
		"billing_operation_in_progress",
		"billing_operation_parked",
		"cancellation_not_scheduled",
		"subscription_ended",
		"subscription_not_started",
		"subscription_status_unrecognized"
	]).optional(),
	can_revert_scheduled_change: _enum([
		"not_a_member",
		"not_workspace_owner",
		"not_original_owner",
		"tier_not_self_serve",
		"subscription_ended",
		"subscription_not_started",
		"subscription_status_unrecognized",
		"no_revertible_scheduled_change"
	]).optional(),
	can_run_workflows: _enum([
		"manual_block",
		"subscription_inactive",
		"payment_past_due",
		"no_funds",
		"workspace_cap_exceeded",
		"project_cap_exceeded",
		"user_cap_exceeded",
		"free_tier_exhausted"
	]).optional(),
	can_set_budgets: _enum([
		"not_a_member",
		"not_workspace_owner",
		"creator_only_provisioning",
		"no_subscription",
		"free_plan",
		"subscription_ended",
		"subscription_not_started",
		"subscription_status_unrecognized"
	]).optional(),
	can_set_hard_caps: _enum([
		"not_a_member",
		"not_workspace_owner",
		"creator_only_provisioning",
		"no_subscription",
		"free_plan",
		"subscription_ended",
		"subscription_not_started",
		"subscription_status_unrecognized",
		"plan_not_enterprise"
	]).optional(),
	can_subscribe_self_serve: _enum([
		"not_a_member",
		"not_workspace_owner",
		"not_original_owner",
		"creator_only_provisioning",
		"tier_not_self_serve",
		"subscription_change_in_progress",
		"subscription_not_started",
		"subscription_status_unrecognized"
	]).optional(),
	can_top_up: _enum([
		"not_a_member",
		"not_workspace_owner",
		"creator_only_provisioning",
		"payment_past_due",
		"tier_not_self_serve",
		"subscription_status_unrecognized",
		"topup_purchases_paused",
		"free_plan",
		"no_subscription",
		"subscription_ended"
	]).optional(),
	can_upgrade: _enum([
		"not_a_member",
		"not_workspace_owner",
		"not_original_owner",
		"creator_only_provisioning",
		"tier_not_self_serve",
		"subscription_change_in_progress",
		"subscription_not_started",
		"subscription_status_unrecognized",
		"billing_state_unknown",
		"no_subscription",
		"subscription_ended",
		"payment_past_due",
		"billing_operation_parked",
		"billing_operation_in_progress",
		"sales_managed",
		"no_upgrade_available"
	]).optional(),
	can_view_auto_top_up: _enum([
		"not_a_member",
		"not_workspace_owner",
		"creator_only_provisioning",
		"payment_past_due",
		"tier_not_self_serve",
		"subscription_status_unrecognized",
		"topup_purchases_paused"
	]).optional(),
	can_view_auto_top_up_member_notice: _enum([
		"not_a_member",
		"workspace_owner",
		"payment_past_due",
		"tier_not_self_serve",
		"subscription_status_unrecognized",
		"topup_purchases_paused"
	]).optional(),
	can_view_own_usage: _enum(["not_a_member", "usage_attribution_unavailable"]).optional(),
	can_view_pending_invites: _enum(["not_a_member", "not_workspace_owner"]).optional(),
	can_view_team_usage: _enum([
		"not_a_member",
		"not_workspace_owner",
		"usage_attribution_unavailable"
	]).optional(),
	can_view_workspace_usage: _enum(["not_a_member", "not_workspace_owner"]).optional()
});
/**
* Identifies capability values currently using safe rollout defaults
* instead of deterministic policy results. A true value is UI guidance,
* not evidence that the corresponding write will succeed.
*
*/
var zBillingCapabilityRolloutDefaults = object({
	can_downgrade_to_personal: boolean(),
	can_subscribe_self_serve: boolean(),
	can_top_up: boolean()
});
var zBillingCapabilityScope = object({
	user_id: string(),
	workspace_id: string()
});
/**
* A single history event. The cloud history-events store is the single source of truth for both billing events (charges, credits, adjustments) and user-facing usage events.
*/
var zBillingEvent = object({
	api_key_name: string().optional(),
	api_key_prefix: string().optional(),
	api_key_revoked: boolean().optional(),
	createdAt: datetime(),
	deployment_id: string().optional(),
	deployment_name: string().optional(),
	event_id: string(),
	event_type: string(),
	member_display_name: string().optional(),
	member_email: string().optional(),
	member_former: boolean().optional(),
	member_user_id: string().optional(),
	params: record(string(), unknown()).optional(),
	unattributed: boolean().optional()
});
object({
	attribution_since: datetime().optional(),
	events: array(zBillingEvent),
	limit: int(),
	page: int(),
	total: int(),
	totalPages: int()
});
object({
	plan_slug: string().min(1).max(128).regex(/^[A-Za-z0-9_-]+$/),
	team_credit_stop_id: string().min(1).max(128).regex(/^[A-Za-z0-9_-]+$/).optional()
});
object({
	entry_url: string(),
	expires_at: datetime(),
	request_id: string()
});
object({ token: string().min(1).max(128) });
/**
* The user a scoped billing session acts as.
*/
var zBillingHandoffUser = object({
	email: string(),
	id: string()
});
/**
* The workspace a scoped billing session is bound to.
*/
var zBillingHandoffWorkspace = object({
	id: string(),
	name: string(),
	type: string()
});
object({
	expires_at: datetime(),
	role: _enum(["owner", "member"]),
	session_token: string(),
	user: zBillingHandoffUser,
	workspace: zBillingHandoffWorkspace
});
object({
	billing_op_id: string(),
	status: _enum(["canceled", "cancel_requested"])
});
object({ status: _enum([
	"pending",
	"succeeded",
	"failed",
	"reconciliation_needed"
]) });
/**
* Answers "should this client show and apply a promotion right now?". Non-null means yes: show the offer, put `promotion_code` on plan links and follow `auto_apply` at checkout. Null means no promotion is running, and clients show and apply nothing. It is not a statement about the caller: it does not say this visitor or workspace qualifies, and a code restricted to first-time customers is still refused at checkout for anyone else.
*/
var zBillingPromotion = object({
	auto_apply: boolean(),
	ends_at: datetime().nullable(),
	percent_off: number().nullable(),
	promotion_code: string()
}).nullable();
object({ promotion: zBillingPromotion });
/**
* Payment lifecycle status
*/
var zBillingStatus = _enum([
	"awaiting_payment_method",
	"pending_payment",
	"paid",
	"payment_failed",
	"paused",
	"inactive"
]);
/**
* A tax identifier for a company Stripe customer. Stripe validates the
* type/value combination synchronously and verifies VAT/ABN-style IDs
* asynchronously.
*
*/
var zBillingTaxId = object({
	type: string(),
	value: string()
});
object({
	address: zBillingAddress.optional(),
	company_name: string().optional(),
	tax_id: zBillingTaxId.optional()
});
object({
	address: zBillingAddress.optional(),
	company_name: string().optional(),
	tax_id: zBillingTaxId.optional()
});
/**
* What happened to a threshold alert's email. `sent`: the email provider accepted it for at least one recipient, which is not proof it was delivered or read. `failed`: no one was sent it and at least one send failed. `skipped`: there was nothing to send, for example no recipient has an email address. Show `failed` and `skipped` as "not sent"; neither means the threshold was not crossed.
*
*/
var zBudgetAlertStatus = _enum([
	"sent",
	"failed",
	"skipped"
]);
/**
* The email outcome of one threshold alert in the current billing period. It records the email, not the crossing.
*
*/
var zBudgetAlert = object({
	percent: int(),
	sent_at: datetime().nullable(),
	status: zBudgetAlertStatus
});
var zBudgetChange = object({
	action: _enum([
		"created",
		"updated",
		"archived",
		"downgraded"
	]),
	actor_user_id: string(),
	after: record(string(), unknown()).nullable(),
	before: record(string(), unknown()).nullable(),
	changed_at: datetime()
});
/**
* A selected job that stayed where it was, and why.
*/
var zBudgetHeldJobNotResumed = object({
	budget: record(string(), unknown()).optional(),
	denied_reason: string().optional(),
	job_id: uuid(),
	reason: _enum([
		"not_found",
		"not_held",
		"budget_exceeded",
		"budget_check_unavailable",
		"spend_denied",
		"no_free_slot",
		"failed"
	])
});
object({
	cursor: string().optional(),
	job_ids: array(uuid()).max(100).optional()
});
/**
* The outcome of one resume call. Every selected job is in exactly one of the two lists.
*/
var zBudgetHeldJobsResumeResult = object({
	more_held: boolean(),
	next_cursor: string().optional(),
	not_resumed: array(zBudgetHeldJobNotResumed),
	resumed: array(uuid())
});
object({ changes: array(zBudgetChange) });
/**
* `soft` alerts at its thresholds and never refuses spend. `hard` also refuses spend once the limit is reached; Enterprise plans only.
*
*/
var zBudgetMode = _enum(["hard", "soft"]);
/**
* How long a budget applies. `current_period`: until the current billing period ends. `until`: through the period holding `ends_at`. `indefinitely`: every period, with no end.
*
*/
var zBudgetRepeat = _enum([
	"current_period",
	"until",
	"indefinitely"
]);
/**
* What a budget limits.
*/
var zBudgetScopeKind = _enum([
	"workspace",
	"member",
	"api_key",
	"deployment"
]);
/**
* A budget with its spend in the workspace's current billing period. This is the subscription cycle or, when there is no cycle, the UTC calendar month. Only a workspace whose subscription is unresolved has no budget period. Amounts come in credits and in micro-USD; a client shows credits as received and never converts.
*
*/
var zBudget = object({
	alert_percents: array(int()),
	alerts: array(zBudgetAlert),
	alerts_available: boolean(),
	created_by: string(),
	crossed_alert_percent: int().nullable(),
	ends_at: datetime().nullable(),
	id: string(),
	limit_credits: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	limit_micro_usd: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	mode: zBudgetMode,
	owner_email: string().nullable(),
	percent_used: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	repeat: zBudgetRepeat,
	resets_at: datetime().nullable(),
	scope_id: string(),
	scope_kind: zBudgetScopeKind,
	spend_updated_at: datetime().nullable(),
	spent_credits: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	spent_micro_usd: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	updated_by: string()
});
object({
	alert_percents: array(int().gte(1).lte(100)).min(1).max(5).optional(),
	ends_at: datetime().optional(),
	limit_credits: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	limit_micro_usd: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	mode: zBudgetMode,
	repeat: zBudgetRepeat.optional(),
	scope_id: string(),
	scope_kind: zBudgetScopeKind
});
object({
	auto_top_up_conflict: boolean(),
	budgets: array(zBudget),
	viewer: _enum(["owner", "member"]).optional()
});
object({
	alert_percents: array(int().gte(1).lte(100)).min(1).max(5).optional(),
	ends_at: datetime().optional(),
	limit_credits: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	limit_micro_usd: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	mode: zBudgetMode.optional(),
	repeat: zBudgetRepeat.optional()
});
object({
	auto_top_up_conflict: boolean(),
	budget: zBudget,
	held_jobs_count: int().gte(0).optional()
});
object({ revoked_count: int().gte(0) });
object({ names: record(string(), string()) });
var zCccActivityPageRef = object({
	slug: string(),
	title: string(),
	type: _enum([
		"model",
		"workflow",
		"app"
	]),
	uid: uuid()
});
var zCccActivityItem = object({
	actor_uid: string(),
	at: datetime(),
	catalog_status: _enum([
		"draft",
		"published",
		"reverted",
		"archived"
	]).optional(),
	changed_fields: array(string()).max(50).optional(),
	file_count: int().optional(),
	is_deleted: boolean().optional(),
	is_new: boolean().optional(),
	kind: _enum([
		"save",
		"publish",
		"discard",
		"revert"
	]),
	page: zCccActivityPageRef.optional(),
	page_count: int().optional(),
	pages: array(zCccActivityPageRef).max(50).optional(),
	previous_revision_uid: uuid().optional(),
	restored_from: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	restored_revision: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	reverted: boolean().optional(),
	reverted_revision: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	revision: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	revision_uid: uuid().optional()
});
object({
	has_more: boolean(),
	items: array(zCccActivityItem).max(100),
	last_publish: object({
		actor_uid: string(),
		at: datetime(),
		reverted: boolean(),
		revision: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" })
	}).nullable(),
	next_cursor: string().max(256).optional()
});
var zCccCatalogState = object({
	draft_generation: bigint().gte(BigInt(0)).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	draft_rev: bigint().gte(BigInt(1)).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	live_rev: bigint().gte(BigInt(1)).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	next_rev: bigint().gte(BigInt(1)).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	previous_live_rev: bigint().gte(BigInt(1)).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).nullable()
});
object({
	actor_uid: string().min(1),
	can_access_catalog: boolean(),
	can_apply: boolean(),
	can_edit: boolean(),
	can_manage_users: boolean(),
	can_transfer: boolean(),
	owner_uid: string().min(1),
	state: zCccCatalogState
});
var zCccCreatorLink = object({
	label: string(),
	url: url()
});
object({
	avatar_url: string(),
	bio: string().max(5e3),
	display_name: string(),
	links: array(zCccCreatorLink).max(8),
	username: string()
});
var zCccCreatorSummary = object({
	avatar_url: string(),
	display_name: string(),
	username: string(),
	workflow_count: int().gte(1)
});
object({
	items: array(zCccCreatorSummary).max(100),
	next_cursor: string().max(200).optional()
});
/**
* Flat type-versioned CCC JSON. Domain schemas (/api/v1/catalog/schemas/{type}/{version}) constrain authored fields. The readOnly properties are server metadata returned by reads; a save may send them back unchanged and they are ignored, never applied. expected_draft_rev and expected_revision_uid are the save concurrency tokens. A create needs expected_draft_rev equal to the current Draft. A write to an existing resource (save, archive, restore, media delete) is refused with 409 when expected_revision_uid is not its current head or expected_draft_rev is newer than the current Draft; an older expected_draft_rev, for example from before a publication of other resources, is accepted.
*/
var zCccjson = object({
	catalog_rev: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).readonly().optional(),
	creator_uid: string().readonly().optional(),
	digest: string().readonly().optional(),
	draft_generation: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).readonly().optional(),
	edit_sequence: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).readonly().optional(),
	first_published_at: datetime().readonly().nullish(),
	is_deleted: boolean().readonly().optional(),
	owner_uid: string().readonly().optional(),
	revision_uid: uuid().readonly().optional(),
	saved_at: datetime().readonly().optional(),
	saved_by_uid: string().readonly().optional(),
	template_first_published_at: datetime().readonly().nullish(),
	uid: uuid().readonly().optional()
});
/**
* One immutable save: the flat CCCJSON read plus the status of the catalog revision that holds it and its save time.
*/
var zCccHistoryItem = zCccjson.and(object({
	catalog_status: _enum([
		"draft",
		"published",
		"reverted",
		"archived"
	]),
	saved_at: datetime()
}));
object({
	has_more: boolean(),
	items: array(zCccHistoryItem),
	next_cursor: string().optional()
});
object({
	path: string(),
	slug: string(),
	type: _enum([
		"workflow",
		"app",
		"model"
	])
});
var zCccMediaConstraint = object({
	exempt_imported: boolean().optional(),
	exempt_live: boolean().optional(),
	max_bytes: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	max_height: int().optional(),
	max_width: int().optional(),
	mime_type: string(),
	min_bytes: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional()
});
/**
* Matching pages per type. Every filter applies except types.
*/
var zCccPageCounts = object({
	app: int().gte(0),
	model: int().gte(0),
	workflow: int().gte(0)
});
/**
* Card picture. Absent when the page has none, which is what missing=cover selects.
*/
var zCccPagePreview = object({
	kind: _enum(["image", "video"]),
	src: string()
});
/**
* Display data for the row.
*/
var zCccPagePresentation = object({ preview: zCccPagePreview.optional() });
/**
* One model, workflow or app page at its Draft head.
*/
var zCccPageRow = object({
	author_uid: string(),
	category_key: string(),
	created_by_uid: string(),
	description: string().max(1e3),
	enabled: boolean(),
	has_draft_edits: boolean(),
	has_live: boolean(),
	held_until_start: boolean(),
	is_deleted: boolean(),
	on_desktop: boolean(),
	on_hub: boolean(),
	presentation: zCccPagePresentation,
	revision_uid: uuid(),
	saved_at: datetime(),
	saved_by_uid: string(),
	slug: string().max(200),
	sort_order: number().nullable(),
	status: _enum([
		"removed",
		"not_live",
		"unpublished",
		"hidden",
		"scheduled",
		"live"
	]),
	surfaces: array(string().max(100)).max(20),
	template_name: string().max(300),
	title: string().max(300),
	type: _enum([
		"model",
		"workflow",
		"app"
	]),
	uid: uuid(),
	visibility: string().max(20),
	visible_from: string().max(100)
});
/**
* Live and Draft revisions this page was read from.
*/
var zCccPagesState = object({
	draft_generation: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	draft_rev: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	live_rev: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	next_rev: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	previous_live_rev: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).nullable()
});
object({
	as_of: datetime(),
	counts: zCccPageCounts,
	has_more: boolean(),
	items: array(zCccPageRow).max(100),
	next_cursor: string().max(2048).optional(),
	state: zCccPagesState
});
object({
	aliases: array(string()),
	display_name: string(),
	key: string(),
	logo: object({
		uid: uuid(),
		version: uuid()
	}).nullable(),
	usage: object({
		models: int().gte(0),
		templates: int().gte(0)
	}),
	version: string().regex(/^[a-f0-9]{64}$/)
});
object({ providers: array(object({
	aliases: array(string()),
	display_name: string(),
	key: string(),
	logo: object({
		public: boolean(),
		uid: uuid(),
		version: uuid()
	}).nullable(),
	version: string().regex(/^[a-f0-9]{64}$/)
})) });
/**
* Holds when field equals equals (a bool or string). if_absent decides when field is absent or null; a value of another shape holds.
*/
var zCccPublicationCondition = object({
	equals: unknown(),
	field: string(),
	if_absent: lazy(() => zCccPublicationCondition).optional()
});
/**
* One publish-time field rule. Publish enforces required levels, media constraints and resolves_to references; recommended levels are advice only.
*/
var zCccPublicationRule = object({
	fields: array(string()).min(1),
	level: _enum(["required", "recommended"]).optional(),
	media: zCccMediaConstraint.optional(),
	message: string(),
	resolves_to: string().optional(),
	surfaces: array(_enum([
		"hub",
		"cloud_templates",
		"local_templates",
		"desktop_starters",
		"nvidia_performance_tests"
	])).optional(),
	types: array(_enum([
		"model",
		"workflow",
		"app",
		"template_set"
	])).optional(),
	when: zCccPublicationCondition.optional()
});
/**
* One tag and the number of eligible model and workflow pages that carry it
*/
var zCccSiteTagUsageItem = object({
	count: int().gte(1),
	tag: string().min(1)
});
object({
	generation: int(),
	revision_id: int(),
	tags: array(zCccSiteTagUsageItem).max(5e3)
});
/**
* One app page at its Draft head, with only what a Desktop card shows.
*/
var zCccStaffApp = object({
	description: string().max(1e3),
	draft_page: string().max(2048).optional(),
	enabled: boolean(),
	hub_page: string().max(300).optional(),
	on_desktop: boolean(),
	on_hub: boolean(),
	picture: string().max(200).optional(),
	slug: string().max(200),
	status: _enum([
		"not_live",
		"unpublished",
		"hidden",
		"scheduled",
		"live"
	]),
	title: string().max(300),
	uid: uuid()
});
object({
	has_more: boolean(),
	items: array(zCccStaffApp).max(100),
	next_cursor: string().max(2048).optional()
});
var zCccStaffPermissions = object({
	account_id: string().min(1).max(128),
	avatar_url: string().max(4e3).optional(),
	can_edit: boolean(),
	can_manage_users: boolean(),
	can_publish: boolean(),
	can_transfer: boolean(),
	display_name: string().max(200).optional(),
	updated_at: datetime(),
	updated_by: string(),
	version: bigint().gte(BigInt(1)).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" })
});
var zCccStagingMediaUse = object({
	differs_from_head: boolean(),
	file_version_uid: uuid().optional(),
	is_deleted: boolean(),
	mime_type: string().optional(),
	name: string().optional(),
	origin: boolean(),
	slug: string().optional(),
	title: string(),
	type: _enum([
		"model",
		"workflow",
		"app",
		"template_set"
	]),
	uid: uuid()
});
var zCccStagingPresentation = object({
	address_owner: object({
		title: string().optional(),
		uid: uuid().optional()
	}).optional(),
	media_name: string().optional(),
	preview: object({
		kind: _enum(["image", "video"]),
		src: string()
	}).optional(),
	uses: array(zCccStagingMediaUse).optional()
});
var zCccStagingResource = object({
	author_uid: string(),
	document: object({
		change_id: string().optional(),
		enabled: boolean().optional(),
		name: string().optional(),
		provider: string().optional(),
		slug: string().optional(),
		title: string().optional(),
		visibility: string().optional(),
		visible_from: string().optional()
	}),
	is_deleted: boolean(),
	revision_uid: uuid(),
	saved_by_uid: string().optional(),
	type: _enum([
		"model",
		"workflow",
		"app",
		"media",
		"template_set"
	]),
	uid: uuid()
});
var zCccStagingRow = object({
	before: zCccStagingResource.optional(),
	content: zCccStagingResource,
	decision: _enum([
		"NEW",
		"APPROVED",
		"DEFERRED",
		"DELETED"
	]),
	presentation: zCccStagingPresentation.optional(),
	saved_at: datetime().optional(),
	status: _enum([
		"NEW",
		"APPROVED",
		"DEFERRED",
		"DELETED"
	]),
	summary: string()
});
object({
	items: array(zCccStagingRow).max(5e3).optional(),
	representation: _enum([
		"page",
		"selection",
		"detail"
	]).optional(),
	selection_digest: string().optional(),
	state: zCccCatalogState.optional(),
	unresolved_count: int().optional()
});
/**
* One available_surfaces value.
*/
var zCccSurface = object({
	description: string(),
	id: _enum([
		"hub",
		"cloud_templates",
		"local_templates",
		"desktop_starters",
		"nvidia_performance_tests"
	]),
	label: string(),
	template: boolean()
});
/**
* How many Live records a publish takes off one template surface.
*/
var zCccSurfaceRemoval = object({
	live: int().gte(0),
	removed: int().gte(0),
	surface: _enum(["cloud_templates", "local_templates"])
});
object({
	large_removals: array(zCccSurfaceRemoval).max(2).optional(),
	publish_enabled: boolean(),
	receipt_version: literal(1),
	selected_count: int().gte(1).lte(5e3),
	selected_versions_digest: string().regex(/^[0-9a-f]{64}$/),
	selection_digest: string().regex(/^[0-9a-f]{64}$/),
	state: zCccCatalogState,
	unchecked_count: int().gte(0).lte(5e3)
});
object({
	contract_version: string(),
	environment: string(),
	format: _enum(["openapi-3.0-schema"]),
	publication: object({ rules: array(zCccPublicationRule) }).optional(),
	schema: record(string(), unknown()),
	schema_version: int(),
	server_fields: array(string()).optional(),
	surfaces: array(zCccSurface).optional(),
	type: _enum([
		"model",
		"workflow",
		"app",
		"template_set",
		"media"
	])
});
var zCccWebsiteCardFacet = object({
	count: int().gte(0).optional(),
	label: string(),
	value: string()
});
var zCccWebsiteCardFacets = object({
	categories: array(zCccWebsiteCardFacet).max(100),
	models: array(zCccWebsiteCardFacet).max(100),
	use_cases: array(zCccWebsiteCardFacet).max(100)
});
var zCccWebsiteModelDirectory = object({
	generation: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	items: array(object({
		provider: string(),
		slug: string(),
		title: string(),
		uid: uuid()
	})).max(5e3),
	revision_id: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" })
});
var zCccWebsiteRootPageInfo = object({
	has_more: boolean(),
	page_size: literal(24),
	total: int().gte(0).optional()
});
var zCccWebsiteRootTab = object({
	facets: zCccWebsiteCardFacets,
	page: zCccWebsiteRootPageInfo,
	sort_orders: array(_enum([
		"popular",
		"name",
		"newest",
		"priceAsc",
		"priceDesc"
	])).max(5)
});
var zCccWebsiteRootTabs = object({
	apps: zCccWebsiteRootTab,
	models: zCccWebsiteRootTab,
	workflows: zCccWebsiteRootTab
});
object({
	items: array(object({
		slug: string(),
		title: string(),
		uid: uuid()
	})).max(5e4),
	revision_id: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" })
});
/**
* Response when a cancellation is accepted but has not committed yet. Carries no cancel_at: no cancellation time exists to report until the operation settles. The billing operation reports only status, so once it reaches `succeeded` the committed date is read from `cancel_at` on `GET /api/billing/status`.
*/
var zCancelSubscriptionAcceptedResponse = object({
	billing_op_id: string(),
	status: _enum(["pending"])
});
object({ idempotency_key: string().optional() });
/**
* Response after successfully cancelling a subscription.
*/
var zCancelSubscriptionResponse = object({
	billing_op_id: string(),
	cancel_at: datetime()
});
/**
* Display data for one governable partner provider.
*/
var zCatalogProvider = object({
	display_name: string(),
	node_categories: array(string()),
	provider_id: string()
});
var zCatalogTemplateFacetValues = array(object({
	count: int(),
	value: string()
}));
/**
* The sidebar items and the values of the three filter menus, each with a count. All, Popular and Partner Nodes carry only a key. A Basics item also carries its category's translated title and icon, and no group. A grouped category also carries its title, type, icon and group.
*/
var zCatalogTemplateFacets = object({
	categories: array(object({
		count: int(),
		group: object({
			key: string(),
			title: string()
		}).optional(),
		icon: string().optional(),
		key: string(),
		title: string().optional(),
		type: string().optional()
	})),
	models: zCatalogTemplateFacetValues,
	runs_on: zCatalogTemplateFacetValues,
	tags: zCatalogTemplateFacetValues
});
/**
* Sample input file name to its path in catalog media. A file that catalog media cannot store has no entry, and the client keeps its old path.
*/
var zCatalogTemplateFileUrls = record(string(), string());
/**
* One template, with the fields of the static file plus catalog paths and hashes. It has no author name, account id or logo position.
*/
var zCatalogTemplate = object({
	date: string().optional(),
	description: string(),
	includeOnDistributions: array(string()).optional(),
	inputSha256: record(string(), string()),
	inputUrls: zCatalogTemplateFileUrls,
	io: record(string(), unknown()).optional(),
	isApp: boolean().optional(),
	logos: array(object({ provider: union([string(), array(string())]) })).optional(),
	mediaSubtype: string(),
	mediaType: string(),
	minComfyUIVersion: string().optional(),
	models: array(string()).optional(),
	name: string(),
	openSource: boolean().optional(),
	requiresCustomNodes: array(string()).optional(),
	searchRank: number().optional(),
	size: int().optional(),
	tags: array(string()).optional(),
	thumbnailUrls: array(string()).max(2),
	thumbnailVariant: string().optional(),
	title: string(),
	tutorialUrl: string().optional(),
	usage: number().optional(),
	workflowSha256: string(),
	workflowUrl: string()
});
/**
* One category of the static file. A category title is translated one time per group, so a template without a translation cannot create a second category.
*/
var zCatalogTemplateCategory = object({
	category: string().optional(),
	icon: string().optional(),
	isEssential: boolean().optional(),
	moduleName: string(),
	templates: array(zCatalogTemplate),
	title: string(),
	type: string().optional()
});
/**
* Provider name to logo path in catalog media, for the providers that the listed templates name. On `cloud_templates` it lists only logos that staff replaced, and the client keeps `index_logo.json` for the others. On `local_templates` it lists every such logo.
*/
var zCatalogTemplateLogoUrls = record(string(), string());
/**
* One query-mode item. Every field of a full-list template, plus its category key and title.
*/
var zCatalogTemplatePageItem = zCatalogTemplate.and(object({ category: object({
	key: string(),
	title: string()
}) }));
/**
* Full-list mode (`view=full`). Every template of the surface and language, grouped by category in the order of the static `/templates/index.json`. Additive only: clients ignore fields they do not know. Its required fields (`categories`) never appear in `CatalogTemplatesPage`, which keeps the 200 `oneOf` exclusive.
*/
var zCatalogTemplatesFullList = object({
	categories: array(zCatalogTemplateCategory),
	logoUrls: zCatalogTemplateLogoUrls,
	snapshot_id: string()
});
/**
* Query mode (the default). One ranked page. Facets and `logoUrls` come on the first page only. Each facet is counted with its own filter removed. Additive only.
*/
var zCatalogTemplatesPage = object({
	facets: zCatalogTemplateFacets.optional(),
	items: array(zCatalogTemplatePageItem),
	logoUrls: zCatalogTemplateLogoUrls.optional(),
	next_cursor: string().optional(),
	scope_total: int().optional(),
	snapshot_id: string(),
	total: int()
});
object({
	auth_hash: string(),
	customer_id: string(),
	mode: _enum([
		"live",
		"test",
		"sandbox"
	]),
	offer_subscription_id: string().min(1).optional()
});
var zCloudNodeCompatibility = object({ missing_node_types: array(string()) });
/**
* A model file and the ComfyUI model folder it is read from.
*/
var zCompatibilityModel = object({
	folder: string(),
	name: string()
});
object({
	models: array(zCompatibilityModel).optional(),
	node_types: array(string())
});
var zCloudWorkflowCompatibility = object({
	missing_models: array(zCompatibilityModel).optional(),
	missing_node_types: array(string())
});
object({ cloud: zCloudWorkflowCompatibility });
var zContentCatalogRecord = object({
	data: record(string(), unknown()),
	deleted: boolean(),
	edit_version: string(),
	enabled: boolean(),
	kind: _enum([
		"MODEL",
		"WORKFLOW",
		"APP",
		"TEMPLATE_SET"
	]),
	last_modified: datetime().optional(),
	revision: bigint().gte(BigInt(1)).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	slug: string(),
	uid: string(),
	visibility: _enum(["PUBLIC", "STAFF"]),
	visible_from: datetime().optional()
});
object({
	available_kinds: array(_enum([
		"MODEL",
		"WORKFLOW",
		"APP"
	])).max(3),
	facets: zCccWebsiteCardFacets,
	generation: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	has_more: boolean(),
	items: array(zContentCatalogRecord).max(24),
	next_cursor: string().max(4096).optional(),
	page_size: int().gte(1).lte(24),
	previous_cursor: string().max(4096).optional(),
	revision_id: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	sort_orders: array(_enum([
		"popular",
		"name",
		"newest",
		"priceAsc",
		"priceDesc"
	])).max(5),
	total: int().gte(0).optional()
});
object({
	as_of: datetime(),
	items: array(zContentCatalogRecord).max(5e3),
	model_directory: zCccWebsiteModelDirectory,
	next_visibility_at: datetime().nullable(),
	revision_id: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	tabs: zCccWebsiteRootTabs
});
object({
	generation: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	items: array(zContentCatalogRecord),
	revision_id: bigint().gte(BigInt(1)).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" })
}).and(object({
	has_more: boolean(),
	next_cursor: string().optional(),
	page_size: int().gte(1).lte(100)
}));
object({
	avatar_token: string().optional(),
	description: string().optional(),
	display_name: string().optional(),
	username: string(),
	website_urls: array(string()).optional(),
	workspace_id: string()
});
object({ email: email() });
object({
	credential_type: _enum(["api_key", "gcp_service_account"]).optional().default("api_key"),
	name: string().min(1).max(255),
	provider: string().max(64).optional(),
	secret_value: string().min(1)
});
object({
	expiresIn: int().optional(),
	success: boolean()
});
object({
	checkout_url: url(),
	session_id: string().optional()
});
object({ amount_cents: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }) });
object({
	amount_cents: bigint().gte(BigInt(500)).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	checkout_attempt_id: string().optional(),
	idempotency_key: string().optional()
});
object({
	amount_cents: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	billing_op_id: string(),
	status: _enum([
		"pending",
		"completed",
		"failed"
	]),
	topup_id: string()
});
object({
	default_view: _enum(["workflow", "app"]).optional(),
	description: string().optional(),
	forked_from_workflow_id: string().optional(),
	forked_from_workflow_version_id: string().optional(),
	name: string().optional(),
	workflow_json: record(string(), unknown())
});
object({
	base_version: int(),
	workflow_json: record(string(), unknown())
});
object({
	description: string().max(5e3).optional(),
	expires_at: datetime().optional(),
	name: string()
});
object({
	created_at: datetime(),
	description: string().max(5e3),
	expires_at: datetime().optional(),
	id: uuid(),
	key: string(),
	key_prefix: string(),
	name: string()
});
object({ name: string().min(1).max(100) });
/**
* One way a provider's credential can be entered. When a provider exposes more than one option, clients present a sub-selection; the selected option's credential_type is sent on CreateSecretRequest.
*/
var zCredentialOption = object({
	credential_type: _enum(["api_key", "gcp_service_account"]),
	input_type: _enum(["text", "json_file"]),
	label: string()
});
var zCreditValidityFact = object({
	expires_at: datetime().optional(),
	rollover: _enum([
		"none",
		"allowed",
		"unknown"
	]).optional(),
	state: _enum([
		"expiring",
		"mixed",
		"unknown"
	])
});
/**
* Display-only validity of the current shared wallet, including old-contract value and custom grants. Not a new-purchase quote or a spend decision. Missing facts on an older server mean unknown. No default year is inferred.
*/
var zCreditValidity = object({
	plan: zCreditValidityFact,
	top_up: zCreditValidityFact
});
object({
	amount_cents: number().optional(),
	amount_micros: number(),
	cloud_credit_balance_cents: number().optional(),
	cloud_credit_balance_micros: number().optional(),
	cloud_credit_display_balance_cents: number().optional(),
	credit_validity: zCreditValidity.optional(),
	currency: string(),
	effective_balance_authoritative: boolean().optional(),
	effective_balance_cents: number().optional(),
	effective_balance_micros: number().optional(),
	low_balance: boolean().optional(),
	max_topup_cents: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	max_topup_credits: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	min_topup_cents: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	min_topup_credits: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	pending_charges_cents: number().optional(),
	pending_charges_micros: number().optional(),
	prepaid_balance_cents: number().optional(),
	prepaid_balance_micros: number().optional(),
	scoped_balance_cents: record(string(), number()).optional(),
	suggested_topup_amount_cents: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).nullish()
});
object({
	auth_method: string(),
	id: string(),
	name: string(),
	permissions: array(string()).optional(),
	role: _enum(["owner", "member"]).optional(),
	type: _enum(["personal", "team"])
});
object({ success: boolean() });
object({
	error: _enum([
		"offline",
		"multiple_credentials",
		"invalid_api_key_format",
		"invalid_body",
		"missing_credentials",
		"unauthorized",
		"too_large",
		"too_many_bundles",
		"builder_rejected",
		"builder_unavailable",
		"builder_busy"
	]),
	message: string().optional()
});
object({ releaseId: string() });
object({ node_types: array(string()) });
/**
* One model file added to a deployment: comfy-deploy's DeploymentModel (an entry of its GET /v1/deployments/{id}/models, and its POST 202), passed through as written; the fields are comfy-deploy's.
*/
var zDeploymentModel = object({
	failure: string().optional(),
	filename: string(),
	id: string(),
	sizeBytes: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	status: _enum([
		"adding",
		"ready",
		"failed",
		"removing"
	]),
	type: string()
});
object({
	addEnabled: boolean(),
	models: array(zDeploymentModel)
});
object({
	blobId: string(),
	sizeBytes: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" })
});
object({
	error: string(),
	message: string().optional()
});
/**
* comfy-builder's BlobUploadPart, passed through as written.
*/
var zDeploymentModelUploadPart = object({
	expiresAt: datetime(),
	offsetBytes: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	partNumber: int(),
	sizeBytes: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	uploadUrl: string()
});
object({
	blobId: string(),
	deduplicated: boolean(),
	expiresAt: datetime().optional(),
	parts: array(zDeploymentModelUploadPart).optional(),
	uploadUrl: string().optional()
});
object({
	blobId: string(),
	parts: array(zDeploymentModelUploadPart)
});
object({
	blake3: string().optional(),
	filename: string(),
	parts: boolean().optional(),
	reuse: boolean().optional(),
	sha256: string(),
	sizeBytes: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" })
});
var zDeploymentNodeCompatibility = object({
	deployment_id: string(),
	missing_node_types: array(string()),
	unknown: boolean()
});
object({
	cloud: zCloudNodeCompatibility,
	deployments: array(zDeploymentNodeCompatibility)
});
object({
	app_version: string().min(1).max(64),
	code_challenge: string().min(43).max(128),
	installation_id: string().min(8).max(128).regex(/^[A-Za-z0-9._-]+$/).optional(),
	platform: string().min(1).max(32)
});
object({
	code: string(),
	expires_in: int(),
	poll_interval: int()
});
object({
	code: string(),
	code_verifier: string().min(43).max(128)
});
object({
	custom_token: string().optional(),
	status: _enum(["pending", "complete"])
});
object({ code: string() });
object({ status: _enum(["redeemed"]) });
object({ custom_token: string() });
/**
* First rejected op in an abort-remainder batch.
*/
var zDocOpFailure = object({
	code: string(),
	index: int(),
	message: string(),
	op_id: string().max(128).optional()
});
var zDocOpsResultData = object({
	applied: array(string()).optional(),
	code: string().optional(),
	failed: zDocOpFailure.optional(),
	lww_dropped: array(string()).optional(),
	message: string().optional(),
	ok: boolean(),
	op_ids: array(string().min(1).max(128)).max(256).optional(),
	seq: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	skipped: array(string()).optional(),
	v: int().gte(1).lte(1),
	workflow_id: string().min(1).max(128)
});
/**
* Host acknowledgement for a doc_ops batch.
*/
var zDocOpsResultFrame = object({
	data: zDocOpsResultData,
	type: _enum(["doc_ops_result"])
});
var zDocResetData = object({
	actor: string().max(256).optional(),
	lineage_seq: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	seq: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	v: int().gte(1).lte(1),
	workflow_id: string().min(1).max(128)
});
/**
* Host-to-follower lineage break. The follower must resubscribe for fresh state.
*/
var zDocResetFrame = object({
	data: zDocResetData,
	type: _enum(["doc_reset"])
});
var zDocSubscribedData = object({
	code: string().optional(),
	expected_seq: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	lineage_seq: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	message: string().optional(),
	ok: boolean(),
	seq: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	v: int().gte(1).lte(1),
	workflow_id: string().min(1).max(128)
});
/**
* Server acknowledgement for a doc_subscribe request.
*/
var zDocSubscribedFrame = object({
	data: zDocSubscribedData,
	type: _enum(["doc_subscribed"])
});
var zDocUpdateData = object({
	actor: string().max(256).optional(),
	lineage_seq: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	op_ids: array(string().min(1).max(128)).max(256).optional(),
	seq: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	update_b64: string(),
	v: int().gte(1).lte(1),
	workflow_id: string().min(1).max(128)
});
/**
* Host-to-follower incremental Yjs document update.
*/
var zDocUpdateFrame = object({
	data: zDocUpdateData,
	type: _enum(["doc_update"])
});
object({
	resource: _enum(["partner-node"]).optional(),
	workspace_id: string().optional()
});
object({
	expires_at: datetime().optional(),
	url: string()
});
object({
	content: string().optional(),
	metadata: record(string(), unknown()).optional(),
	rating: int().gte(1).lte(5).optional(),
	type: _enum([
		"missing_nodes",
		"general",
		"missing_models"
	])
});
record(string(), unknown());
object({
	name: string().optional(),
	source_version: int()
});
/**
* Individual file entry within a full user data response.
*/
var zGetUserDataResponseFullFile = object({
	modified: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	path: string().optional(),
	size: int().optional()
});
array(zGetUserDataResponseFullFile);
/**
* The union of setting keys this server accepts. Published as an enum so clients cannot address a key the registry does not know.
*/
var zGlobalSettingKey = _enum(["Comfy.AgentPanel.ConsentAccepted"]);
/**
* The last-changed timestamp every stored setting carries.
*/
var zGlobalSettingUpdatedAt = object({ updated_at: datetime() });
object({
	data: string(),
	info: object({ node_pack: string() }),
	name: string(),
	source: string()
});
/**
* Metadata for a global subgraph blueprint (without full data)
*/
var zGlobalSubgraphInfo = object({
	data: string().optional(),
	info: object({ node_pack: string() }),
	name: string(),
	source: string()
});
/**
* History entry with full prompt data. The workflow graph (extra_data.extra_pnginfo) is omitted from records persisted after it stopped being stored; older records may still contain it.
*/
var zHistoryDetailEntry = object({
	meta: record(string(), unknown()).optional(),
	outputs: record(string(), unknown()).optional(),
	prompt: object({
		extra_data: record(string(), unknown()).optional(),
		outputs_to_execute: array(string()).optional(),
		priority: number().optional(),
		prompt: record(string(), unknown()).optional(),
		prompt_id: string().optional()
	}).optional(),
	status: record(string(), unknown()).optional()
});
record(string(), zHistoryDetailEntry);
/**
* History entry with prompt_id and execution data
*/
var zHistoryEntry = object({
	create_time: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	meta: record(string(), unknown()).optional(),
	outputs: record(string(), unknown()).optional(),
	prompt: object({
		extra_data: record(string(), unknown()).optional(),
		priority: number().optional(),
		prompt_id: string().optional()
	}).optional(),
	prompt_id: string(),
	status: record(string(), unknown()).optional(),
	workflow_id: string().optional()
});
object({
	clear: boolean().optional(),
	delete: array(string()).optional()
});
object({ history: array(zHistoryEntry) });
object({
	amount_cents: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	auto_top_up: zAcceptedAutoTopUpSettings.optional(),
	auto_top_up_activation: zAutoTopUpActivation.optional(),
	auto_top_up_activation_reason: zAutoTopUpActivationReason.optional(),
	payment_amount_cents: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).nullable(),
	session_id: string(),
	state: _enum([
		"open",
		"payment_processing",
		"credits_applying",
		"fulfilled",
		"expired",
		"failed"
	])
});
/**
* Durable discovery record only. Fetch the session endpoint for current payment and credit-fulfillment state; a summary proves neither. An unavailable session remains discoverable without hiding other rows.
*
*/
var zHostedTopupCheckoutSummary = object({
	amount_cents: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	created_at: datetime(),
	session_id: string()
});
object({
	checkouts: array(zHostedTopupCheckoutSummary),
	next_cursor: string().nullable()
});
object({
	content_type: string(),
	filename: string()
});
object({
	public_url: string(),
	token: string(),
	upload_url: string()
});
/**
* Metadata for a single Hub label.
*/
var zHubLabelInfo = object({
	description: string().optional(),
	display_name: string(),
	name: string(),
	type: _enum([
		"tag",
		"model",
		"custom_node"
	])
});
object({ labels: array(zHubLabelInfo) });
object({
	avatar_url: string().optional(),
	description: string().optional(),
	display_name: string().optional(),
	username: string(),
	website_urls: array(string()).optional()
});
/**
* Abbreviated Hub profile used in workflow listings.
*/
var zHubProfileSummary = object({
	avatar_url: string().optional(),
	display_name: string().optional(),
	username: string()
});
object({
	available: boolean(),
	suggestions: array(string()).optional(),
	username: string(),
	validation_error: string().optional()
});
/**
* Public workflow status. NULL in the database is represented as pending in API responses.
*/
var zHubWorkflowStatus = _enum([
	"pending",
	"approved",
	"rejected",
	"deprecated"
]);
/**
* Entry in the curated workflow template gallery shown on the home page.
*/
var zHubWorkflowTemplateEntry = object({
	contentTemplate: string().optional(),
	date: string().optional(),
	description: string().optional(),
	extendedDescription: string().optional(),
	faqItems: array(object({
		answer: string(),
		question: string()
	})).optional(),
	howToUse: array(string()).optional(),
	includeOnDistributions: array(string()).optional(),
	io: object({
		inputs: array(record(string(), unknown())).optional(),
		outputs: array(record(string(), unknown())).optional()
	}).optional(),
	isApp: boolean(),
	isEssential: boolean().optional(),
	logos: array(record(string(), unknown())).optional(),
	mediaSubtype: string().optional(),
	mediaType: string().optional(),
	metaDescription: string().optional(),
	models: array(string()).optional(),
	name: string(),
	openSource: boolean().optional(),
	profile: zHubProfileSummary.optional(),
	requiresCustomNodes: array(string()).optional(),
	searchRank: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	shareId: string().optional(),
	size: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	status: zHubWorkflowStatus,
	suggestedUseCases: array(string()).optional(),
	tags: array(string()).optional(),
	thumbnailComparisonUrl: string().optional(),
	thumbnailUrl: string().optional(),
	thumbnailVariant: string().optional(),
	title: string(),
	tutorialUrl: string().optional(),
	usage: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	vram: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional()
});
object({
	published_asset_ids: array(string()),
	share_id: string().nullish()
});
object({ assets: array(zAssetInfo) });
/**
* Result of redeeming an input-image upload grant. Identical in shape to
* the POST /api/upload/image response.
*
*/
var zInputUploadResponse = object({
	name: string(),
	subfolder: string(),
	type: string()
});
object({ content_type: string().max(64) });
/**
* Response for POST /api/jobs/{job_id}/cancel. Returned on both fresh cancels and idempotent no-ops.
*/
var zJobCancelResponse = object({ cancelled: boolean() });
/**
* The deployment a job ran on and the Release it ran, as they were when the job was sent: deployment_id and release_id stay the same after the deployment is updated to another Release or deleted. build_name and release_version are read from comfy-builder when the job is read, so a renamed Build shows its new name within a few minutes.
*/
var zJobDeployment = object({
	build_name: string().optional(),
	deployment_id: string(),
	name: string().optional(),
	release_id: string(),
	release_version: int().optional()
});
/**
* Where one executed node ran and where its output is shown, as ComfyUI
* records it in the history `meta`. Live `executed` messages carry the
* same `display_node`.
*
*/
var zJobExecutionMetaEntry = object({
	display_node: string().optional(),
	node_id: string().optional(),
	parent_node: string().nullish(),
	real_node_id: string().optional()
});
/**
* A budget as billing reported it when a job was held. Every caller who can read the job gets `scope_kind`, `resets_at` and `set_by`. The identifiers, the mode and the amounts are present only for an Owner of the job's workspace; their absence means the caller may not see them, never zero.
*/
var zJobHeldBudget = object({
	id: string().optional(),
	limit_credits: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	limit_micro_usd: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	mode: string().optional(),
	resets_at: datetime(),
	scope_id: string().optional(),
	scope_kind: string(),
	set_by: string(),
	spent_credits: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	spent_micro_usd: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional()
});
/**
* The facts the queue shows for a job held by a budget decision: why it is held, the budget that stopped it, and whether the caller may resume it. The client renders these as received and derives none of them from the caller's role.
*/
var zJobBudgetHold = object({
	budget: zJobHeldBudget.optional(),
	can_resume: boolean(),
	reason: string()
});
/**
* An asset produced by a job, enriched with the per-output node context
* (`node_id`, `output_key`, `output_index`) correlated from the job's
* execution outputs by content hash. The node-context fields are null
* when the asset cannot be matched to an output entry.
*
*/
var zJobOutputAsset$1 = object({
	created_at: datetime(),
	hash: string().regex(/^blake3:[a-f0-9]{64}$/).optional(),
	id: uuid(),
	mime_type: string().optional(),
	name: string(),
	node_id: string().nullish(),
	output_index: int().nullish(),
	output_key: string().nullish(),
	preview_url: string().optional(),
	size: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional()
});
object({
	assigned_inference: string().nullish(),
	created_at: datetime(),
	error_message: string().nullish(),
	id: uuid(),
	last_state_update: datetime().optional(),
	status: _enum([
		"submitted",
		"preprocessing",
		"queued_limited",
		"queued_waiting",
		"held_budget",
		"allocated",
		"preparing",
		"pending_execution",
		"executing",
		"executed",
		"cancel_requested",
		"cancel_pending",
		"erroring",
		"cancelling_preparing",
		"cancelled",
		"non_retryable_error",
		"error",
		"lost",
		"success",
		"waiting_to_dispatch",
		"pending",
		"in_progress",
		"completed"
	]),
	updated_at: datetime()
});
object({ job_ids: array(uuid()).min(1).max(100) });
/**
* Response for POST /api/jobs/cancel.
*/
var zJobsCancelResponse = object({ cancelled: array(string()) });
/**
* A single JSON Web Key entry within a JWKS response.
*/
var zJwkKey = object({
	alg: string(),
	crv: string(),
	kid: string(),
	kty: string(),
	use: string(),
	x: string(),
	y: string()
});
object({ keys: array(zJwkKey) });
/**
* Reference to a Hub label by ID.
*/
var zLabelRef = object({
	display_name: string(),
	name: string()
});
/**
* Full Hub workflow detail including versions, assets, and statistics.
*/
var zHubWorkflowDetail = object({
	assets: array(zAssetInfo),
	custom_nodes: array(zLabelRef).optional(),
	description: string().optional(),
	is_app: boolean(),
	metadata: record(string(), unknown()).optional(),
	models: array(zLabelRef).optional(),
	name: string(),
	profile: zHubProfileSummary,
	publish_time: datetime().nullish(),
	sample_image_urls: array(string()).optional(),
	share_id: string(),
	status: zHubWorkflowStatus,
	tags: array(zLabelRef).optional(),
	thumbnail_comparison_url: string().optional(),
	thumbnail_type: _enum([
		"image",
		"video",
		"image_comparison"
	]).optional(),
	thumbnail_url: string().optional(),
	tutorial_url: string().optional(),
	workflow_id: string(),
	workflow_json: record(string(), unknown())
});
/**
* Abbreviated Hub workflow metadata used in search and listing results.
*/
var zHubWorkflowSummary = object({
	custom_nodes: array(zLabelRef).optional(),
	description: string().optional(),
	is_app: boolean(),
	metadata: record(string(), unknown()).optional(),
	models: array(zLabelRef).optional(),
	name: string(),
	profile: zHubProfileSummary,
	publish_time: datetime().nullish(),
	sample_image_urls: array(string()).optional(),
	share_id: string(),
	status: zHubWorkflowStatus,
	tags: array(zLabelRef).optional(),
	thumbnail_comparison_url: string().optional(),
	thumbnail_type: _enum([
		"image",
		"video",
		"image_comparison"
	]).optional(),
	thumbnail_url: string().optional(),
	tutorial_url: string().optional()
});
object({
	next_cursor: string().optional(),
	workflows: array(union([zHubWorkflowSummary, zHubWorkflowDetail]))
});
object({
	events: array(zAccessEvent),
	pagination: zAccessEventsPagination
});
/**
* Paginated list of assets belonging to the authenticated user.
*/
var zListAssetsResponse = object({
	assets: array(zAsset),
	has_more: boolean(),
	next_cursor: string().optional(),
	total: int()
});
/**
* 400 for a missing `filename` or a `res` that is not a number, on the media routes served outside the generated wrapper.
*/
var zMediaQueryError = object({ error: string() });
/**
* The `data` of a model_download WebSocket event: the latest state of one model file a Cloud job on a deployment downloads before ComfyUI starts it. Sent by the deployment's worker (services/comfy-deploy/containerruntime worker.py, _ModelNews) only when the job asked for live progress, for each file the job fetches and never for a file the release ships, all before the job's execution_start. A failed file ends the job: no other source is tried and the job is not retried, so its execution_error (or execution_interrupted, when a cancel was in flight) follows. New fields may be added; a client ignores the ones it does not read.
*/
var zModelDownloadData = object({
	bytes_downloaded: int(),
	bytes_total: int().nullable(),
	count: int(),
	dir: string(),
	index: int(),
	name: string(),
	progress: number().nullable(),
	prompt_id: string(),
	status: string(),
	workflow_id: string().optional()
});
object({
	data: zModelDownloadData,
	type: _enum(["model_download"])
});
/**
* Represents a model file with metadata
*/
var zModelFile$1 = object({
	name: string(),
	pathIndex: int()
});
/**
* Represents a folder containing models
*/
var zModelFolder = object({
	folders: array(string()),
	name: string()
});
/**
* Optional client observations. Invalid values are discarded without refusing the upload.
* Unknown or absent client becomes unknown. Missing resumed stays unknown; choosing resumable mode
* does not mean recovery. Start ignores resumed. Older servers ignore this entire object.
*
*/
var zModelUploadAnalytics = object({
	client: string().optional(),
	resumed: boolean().optional()
});
/**
* Where and how the browser sends a model file's bytes (POST /api/assets/uploads).
*/
var zModelUploadStarted = object({
	chunk_size_bytes: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	expires_at: datetime(),
	headers: record(string(), string()),
	max_size_bytes: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	method: _enum(["PUT"]),
	upload_analytics_version: int().optional(),
	upload_id: uuid(),
	upload_mode: _enum(["resumable"]).optional(),
	upload_url: string()
});
object({
	client: string(),
	model_folder: string(),
	reason: _enum([
		"network",
		"http",
		"session_expired",
		"file_changed",
		"file_unreadable",
		"canceled",
		"unknown"
	]),
	resumed: boolean().optional(),
	size_bytes: bigint().gte(BigInt(1)).lte(BigInt(26843545600))
});
/**
* The next charge to the card on file, as Stripe's invoice preview reported it, after proration, discounts, tax and account credit.
*/
var zNextCharge = object({
	amount: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	currency: string(),
	date: datetime(),
	reflects_scheduled_change: boolean()
});
/**
* Metadata describing a single ComfyUI node type and its inputs/outputs.
*/
var zNodeInfo = object({
	api_node: boolean().optional(),
	category: string().optional(),
	deprecated: boolean().optional(),
	description: string().optional(),
	display_name: string().optional(),
	experimental: boolean().optional(),
	input: record(string(), unknown()).optional(),
	input_order: record(string(), array(string())).optional(),
	name: string().optional(),
	output: array(string()).optional(),
	output_is_list: array(boolean()).optional(),
	output_name: array(string()).optional(),
	output_node: boolean().optional(),
	output_tooltips: array(string()).optional(),
	python_module: string().optional()
});
object({
	authorization_endpoint: url(),
	code_challenge_methods_supported: array(string()),
	grant_types_supported: array(string()),
	issuer: url(),
	jwks_uri: url(),
	registration_endpoint: url().optional(),
	response_types_supported: array(string()),
	scopes_supported: array(string()).optional(),
	token_endpoint: url(),
	token_endpoint_auth_methods_supported: array(string())
});
object({ redirect_url: url() });
/**
* One workspace option presented in the OAuth consent challenge. Promoted to a named schema so the generated Go type is referenceable in handlers and tests rather than re-declared as an anonymous struct at every callsite.
*
*/
var zOAuthConsentChallengeWorkspace = object({
	id: string(),
	name: string(),
	role: _enum(["owner", "member"]),
	type: _enum(["personal", "team"])
});
/**
* The platform this authorization code will be delivered to, when the
* request's validated redirect_uri is one of a known platform's own OAuth
* callbacks (ChatGPT, Claude, Cursor). Derived server-side ONLY from the
* redirect_uri this request was byte-matched against at GET time —
* never from the registrant-supplied client_name — against a
* version-controlled registry of exact callbacks and anchored callback
* patterns (no host-only or prefix matching). Present only on `dynamic`
* clients; omitted for first-party clients and for any redirect that is
* not a registered platform callback. It verifies the destination
* platform, NOT that the registrant is that platform's own app (any
* connector on the platform can hold such a callback, and any local
* process can listen on Cursor's loopback callback or claim its
* `cursor://` scheme), so consumers should label it by `display_name`
* and still show the redirect host.
* `client_display_name` is unchanged and remains registrant-supplied.
*
*/
var zOAuthConsentVerifiedClient = object({
	display_name: string(),
	platform: _enum([
		"chatgpt",
		"claude",
		"cursor"
	])
});
object({
	client_display_name: string(),
	client_provenance: _enum(["first_party", "dynamic"]),
	csrf_token: string(),
	oauth_request_id: uuid(),
	redirect_uri: url(),
	resource_display_name: string(),
	scopes: array(string()),
	verified_client: zOAuthConsentVerifiedClient.optional(),
	workspaces: array(zOAuthConsentChallengeWorkspace)
});
object({
	authorization_servers: array(url()),
	bearer_methods_supported: array(string()).optional(),
	resource: url(),
	scopes_supported: array(string())
});
/**
* RFC 7591 §3.2.2 error response.
*/
var zOAuthRegisterError = object({
	error: _enum(["invalid_redirect_uri", "invalid_client_metadata"]),
	error_description: string().nullish()
});
object({
	application_type: _enum(["native", "web"]).optional(),
	client_name: string().max(100).optional(),
	client_uri: string().nullish(),
	contacts: array(string()).nullish(),
	grant_types: array(_enum(["authorization_code", "refresh_token"])).optional(),
	jwks: record(string(), unknown()).nullish(),
	jwks_uri: string().nullish(),
	logo_uri: string().nullish(),
	policy_uri: string().nullish(),
	redirect_uris: array(string()).min(1).max(5),
	resource_grants: record(string(), array(string())).nullish(),
	response_types: array(_enum(["code"])).optional(),
	scope: string().nullish(),
	software_id: string().nullish(),
	software_version: string().nullish(),
	token_endpoint_auth_method: string().optional(),
	tos_uri: string().nullish()
});
object({
	application_type: _enum(["native", "web"]),
	client_id: string(),
	client_id_issued_at: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	client_name: string().optional(),
	grant_types: array(string()),
	redirect_uris: array(string()),
	response_types: array(string()),
	token_endpoint_auth_method: _enum(["none"])
});
object({
	error: string(),
	error_description: string().optional()
});
object({
	access_token: string(),
	expires_in: int(),
	refresh_token: string(),
	scope: string(),
	token_type: _enum(["Bearer"])
});
/**
* Pagination metadata included in list responses. Supports both legacy
* offset/limit pagination and cursor-based pagination. When cursor-based
* pagination is used, `next_cursor` is the primary pagination token and
* `offset`/`total` may be zero.
*
*/
var zPaginationInfo$1 = object({
	has_more: boolean(),
	limit: int().gte(1),
	next_cursor: string().optional(),
	offset: int().gte(0),
	total: int().gte(0)
});
object({
	pagination: zPaginationInfo$1,
	threads: array(zAgentThreadSummary)
});
object({
	assets: array(zJobOutputAsset$1),
	job_id: uuid(),
	pagination: zPaginationInfo$1
});
object({
	flow_type: _enum(["", "payment_method_update"]).optional(),
	return_url: string().optional()
});
object({ url: string() });
/**
* An outstanding workspace invitation that has not yet been accepted.
*/
var zPendingInvite = object({
	email: email(),
	expires_at: datetime(),
	id: string(),
	invited_at: datetime(),
	token: string().optional()
});
object({ invites: array(zPendingInvite) });
object({ deployment_id: string() });
/**
* Action for this exact plan and billing interval. Render as received. Subscribe starts or resumes checkout, change changes the plan now, reactivate removes a scheduled cancellation, downgrade schedules a reduction at the billing boundary, and none disables the choice. This is presentation guidance, not authorization; writes recheck policy.
*/
var zPlanAction = _enum([
	"subscribe",
	"change",
	"reactivate",
	"downgrade",
	"none"
]);
/**
* Why action is none. Permission refusals precede sales management, parked and running operations, a scheduled successor, transition restrictions, and seats. Scheduled successors include effective_at in denied_reason_params. Unknown or unavailable state fails closed with billing_state_unknown. Absent for an actionable choice.
*/
var zPlanActionDeniedReason = _enum([
	"not_a_member",
	"not_workspace_owner",
	"not_original_owner",
	"sales_managed",
	"billing_operation_parked",
	"billing_operation_in_progress",
	"subscription_change_in_progress",
	"annual_to_monthly_unsupported",
	"same_plan",
	"incompatible_transition",
	"exceeds_max_seats",
	"billing_state_unknown"
]);
var zPlanActionDeniedReasonParams = object({ effective_at: datetime().optional() });
/**
* Why a plan is unavailable. Present exactly when available is false and
* absent when it is true. Only the first reason that applies is reported,
* in the order below. Render the value as received; do not recompute it.
* same_plan: (a) Why can this plan not be picked? (b) It is the plan the workspace is already on. (c) Absent means the plan is not the current one. (d) Not a refusal of a different plan; see incompatible_transition. (e) The plan slug equals the slug of the workspace's active subscription.
* incompatible_transition: (a) Why is this plan closed for the workspace's current plan? (b) The transition rules never allow it: the Free plan, which is provisioned only through free-tier eligibility, or a switch into the Founders plan. (c) Absent means no such rule applies. (d) Not a temporary state, and not billing_operation_in_progress, billing_operation_parked or annual_to_monthly_unsupported. (e) The target is the Free plan, or the transition matrix refuses the pair for a reason other than annual_to_monthly_unsupported.
* billing_operation_in_progress: (a) Why can no other plan be picked for now? (b) A subscription-changing billing operation is running for the workspace's active subscription. It settles on its own, so a client may say that plans will be available again shortly. (c) Absent means no such operation is running. (d) Not billing_operation_parked, which does not clear on its own, not a successor already scheduled for a future billing boundary, and not a seat problem. (e) The workspace has a non-scheduled active subscription and a subscription-changing billing operation is running and none is parked.
* billing_operation_parked: (a) Why can no other plan be picked until support steps in? (b) A subscription-changing billing operation is parked for reconciliation for the workspace's active subscription: it is either paid but credits not granted, or a replacement subscription that could not finish superseding the old one. It does not clear on its own, so a client must route the user to support and never imply a wait. (c) Absent means no operation is parked. (d) Not billing_operation_in_progress, which settles on its own, not a successor already scheduled for a future billing boundary, and not a seat problem. (e) The workspace has a non-scheduled active subscription and a subscription-changing billing operation is parked; reported instead of billing_operation_in_progress when both exist.
* annual_to_monthly_unsupported: (a) Why can a monthly plan not be chosen from an annual plan? (b) The annual commitment binds, so a move to a higher-tier monthly plan is not supported before the term ends. (c) Absent means the transition is not an annual to higher-tier monthly move. (d) Not a downgrade, which is allowed and scheduled, and not incompatible_transition. (e) The transition matrix refuses the pair with its annual-to-monthly tier upgrade rule.
* exceeds_max_seats: (a) Why is this plan closed to a workspace with many people? (b) The occupied seats exceed the plan's seat limit, counted as the subscribe request counts them: a team plan counts members plus unexpired pending invitations, any other plan counts members alone. (c) Absent means the occupied seats fit the plan. (d) Not a pending-invitation count for non-team plans, where an invitation does not occupy a seat. (e) For a team plan, members + pending invitations is greater than the seat limit; for any other plan, members is greater than the seat limit; a positive workspace override replaces the plan default in both cases.
* requires_team and requires_personal are part of this enum but are not reported today.
*/
var zPlanAvailabilityReason = _enum([
	"same_plan",
	"incompatible_transition",
	"billing_operation_in_progress",
	"billing_operation_parked",
	"annual_to_monthly_unsupported",
	"exceeds_max_seats",
	"requires_team",
	"requires_personal"
]);
/**
* Availability and eligibility information for a billing plan.
*/
var zPlanAvailability = object({
	available: boolean(),
	reason: zPlanAvailabilityReason.optional()
});
/**
* A project named by a plan change.
*/
var zPlanChangeProject = object({
	id: string(),
	name: string()
});
var zPlanFeatureItem = object({
	key: _enum([
		"shortRuntime",
		"longRuntime",
		"addCredits",
		"importModels",
		"sharedCreditPool",
		"membersUpTo",
		"perMemberCreditLimits",
		"memberSpendAuditing",
		"sharedWorkflowsAssets",
		"projects"
	]),
	params: object({ count: bigint().gte(BigInt(1)).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }) }).optional(),
	status: _enum(["available", "coming_soon"]),
	text: string()
});
/**
* What a plan change does to the workspace's projects, judged by the same rule that freezes them. It answers whether the downgrade confirmation must name projects that freeze, or say that nothing freezes and only new projects are blocked. The change applies when the plan change takes effect (effective_at on the preview, the end date for a cancellation). Both fields empty or false means the change does nothing to projects and needs no projects confirmation. It is not a permission: subscribe and cancel do not check it, and it does not say who may manage projects.
*/
var zPlanProjectChange = object({
	freezes_projects: array(zPlanChangeProject),
	over_project_limit: boolean()
});
/**
* Summary of seat costs based on current workspace members
*/
var zPlanSeatSummary = object({
	seat_count: int(),
	total_cost_cents: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	total_credits_cents: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" })
});
/**
* comfy-deploy's or comfy-builder's answer, passed through as written; its shape is that service's. Their refusals are `{error, message}` (Echo's own only `message`) and never carry `code`.
*/
var zPlatformPassthroughBody = record(string(), unknown());
object({
	checkout_attempt_id: string().optional(),
	plan_slug: string(),
	promotion_code: string().optional(),
	team_credit_stop_id: string().optional()
});
/**
* Identity of the workspace-bound terminal subscription, not a checkout target or permission to resubscribe. Historical identity is independent of current plan availability and pricing.
*/
var zPreviousPlan = object({
	plan_slug: string(),
	team_credit_stop_id: string().optional()
});
/**
* What `PATCH /api/projects/{id}` would let the caller change, by the same checks it makes. Render each as received. Not mutation authorization: the PATCH still checks. Both are false on the default project and on a frozen project.
*/
var zProjectCapabilities = object({
	can_change_run_on: boolean(),
	can_edit: boolean()
});
/**
* What the caller may do to one project member, from the same checks the member routes make. Render each as received; do not rebuild them from `my_role`, `permissions` or the workspace role. Read them per row: a rule may depend on the member. Neither is permission to add someone; that is `GET /api/projects/{id}/member-candidates`.
*/
var zProjectMemberCapabilities = object({
	can_change_role: boolean(),
	can_remove: boolean()
});
/**
* `permission_denied`: the caller does not manage the project's members (`project.members` write). `project_frozen`: the project is frozen and takes no role changes; it still takes removals. New values may be added.
*/
var zProjectMemberDenialReason = _enum(["permission_denied", "project_frozen"]);
/**
* Why a capability is false, keyed by the capability. The value names the rule that refused, not wording: the client owns the message. A missing key is not a grant.
*/
var zProjectMemberDenials = object({
	can_change_role: zProjectMemberDenialReason.optional(),
	can_remove: zProjectMemberDenialReason.optional()
});
/**
* What the caller may do with one kind of thing in a project. `write` includes `read`. On things that belong to one person (runs, assets, usage) the level carries a scope: `_own` covers what the caller created and `_all` covers everyone's, and `_all` includes `_own`.
*/
var zProjectPermissionLevel = _enum([
	"read",
	"write",
	"read_own",
	"read_all",
	"write_own",
	"write_all"
]);
/**
* The caller's permissions in this project, for showing and hiding actions. Render each as received; do not rebuild them from `my_role` or the workspace role. An absent key means no access. Each write is checked again by the server.
*/
var zProjectPermissions = object({
	project: zProjectPermissionLevel.optional(),
	"project.assets": zProjectPermissionLevel.optional(),
	"project.deployments": zProjectPermissionLevel.optional(),
	"project.members": zProjectPermissionLevel.optional(),
	"project.queue": zProjectPermissionLevel.optional(),
	"project.usage": zProjectPermissionLevel.optional(),
	"project.workflow": zProjectPermissionLevel.optional()
});
/**
* Why the caller may not create a project. `permission_denied`: the caller does not hold `workspace.projects` write (only owners and Workspace admins do), whatever the workspace's limit; hide "New project" rather than show a limit. A create answers 403 `permission_denied`. `limit_reached`: the caller may create projects but the workspace has as many as its plan allows; show the project limit and a way to change plans. A create answers 409 `project_limit_reached`. `frozen`: the caller may create projects but the workspace's plan no longer includes Projects, so its projects are read-only and none can be created until the plan includes Projects again. A create answers 403 `projects_not_available`. A caller without permission is answered `permission_denied` even when the workspace is also at its limit or frozen. Treat a value not listed here as "may not create".
*/
var zProjectQuotaCreateDenialReason = _enum([
	"permission_denied",
	"limit_reached",
	"frozen"
]);
/**
* Why a quota fact is false, keyed by the fact. The value names the rule that refused, not wording: the client owns the message. A missing key is not a grant.
*/
var zProjectQuotaDenials = object({ can_create: zProjectQuotaCreateDenialReason.optional() });
/**
* How many projects the workspace may have and has.
*/
var zProjectQuota = object({
	active: int(),
	can_create: boolean(),
	denied_reasons: zProjectQuotaDenials.optional(),
	max_active: int()
});
/**
* A person's role in one project. A Viewer sees the project's workflows and runs nothing. An Editor also runs, creates and edits workflows and manages the project's deployments. A Project admin also manages the project and its members.
*/
var zProjectRole = _enum([
	"viewer",
	"editor",
	"project_admin"
]);
/**
* A private, invite-only space inside a workspace, or the workspace's default project.
*/
var zProject = object({
	capabilities: zProjectCapabilities,
	create_time: datetime(),
	created_by_user_id: string().optional(),
	description: string().optional(),
	id: string(),
	is_default: boolean(),
	member_count: int().gte(0).optional(),
	my_role: zProjectRole.optional(),
	name: string(),
	permissions: zProjectPermissions,
	shared_cloud_allowed: boolean(),
	update_time: datetime(),
	workspace_id: string(),
	writable: boolean()
});
object({
	projects: array(zProject),
	projects_in_use: boolean(),
	quota: zProjectQuota
});
/**
* A person in a project, with their project role.
*/
var zProjectMember = object({
	added_by_user_id: string().optional(),
	capabilities: zProjectMemberCapabilities.optional(),
	create_time: datetime(),
	denied_reasons: zProjectMemberDenials.optional(),
	email: string(),
	name: string(),
	role: zProjectRole,
	user_id: string()
});
/**
* A workspace member to add to a project, with their project role.
*/
var zProjectMemberInput = object({
	role: zProjectRole,
	user_id: string()
});
object({
	description: string().max(500).optional(),
	members: array(zProjectMemberInput).optional(),
	name: string().min(1).max(80),
	shared_cloud_allowed: boolean().optional().default(true)
});
/**
* How someone reaches every project of the workspace through their workspace role: as an owner, or as a Workspace admin. Either acts as a Project admin in the project. Not a project role, and not a membership: they cannot be removed from the project or given a role there; that is a change to their workspace role.
*/
var zProjectWorkspaceAccess = _enum(["workspace_owner", "workspace_admin"]);
/**
* A workspace member the caller may add to the project.
*/
var zProjectMemberCandidate = object({
	email: string(),
	name: string(),
	roles: array(zProjectRole),
	user_id: string(),
	workspace_access: zProjectWorkspaceAccess.optional()
});
object({ candidates: array(zProjectMemberCandidate) });
/**
* A person who reaches the project through their workspace role.
*/
var zProjectWorkspaceAccessMember = object({
	access: zProjectWorkspaceAccess,
	email: string(),
	name: string(),
	user_id: string()
});
object({
	members: array(zProjectMember),
	workspace_access: array(zProjectWorkspaceAccessMember).optional()
});
/**
* Error response for ComfyUI prompt execution.
*/
var zPromptErrorResponse = record(string(), unknown());
object({ exec_info: object({ queue_remaining: int().optional() }).optional() });
/**
* One validation error as ComfyUI reports it, with tracebacks and every other field removed. type, message and details are each present only when ComfyUI sent them as strings.
*/
var zPromptOutputsSkippedValidationError = object({
	details: string().optional(),
	extra_info: object({
		input_name: union([
			string(),
			number(),
			boolean()
		]).optional(),
		received_type: union([
			string(),
			number(),
			boolean()
		]).optional(),
		received_value: union([
			string(),
			number(),
			boolean()
		]).optional()
	}).optional(),
	message: string().optional(),
	type: string().optional()
});
/**
* One rejected node in a prompt_outputs_skipped event.
*/
var zPromptOutputsSkippedNodeError = object({
	class_type: string(),
	dependent_outputs: array(string()),
	errors: array(union([string(), zPromptOutputsSkippedValidationError]))
});
/**
* Detailed execution error information from ComfyUI
*/
var zExecutionError$1 = object({
	catalog_id: string().optional(),
	current_inputs: record(string(), unknown()),
	current_outputs: record(string(), unknown()),
	exception_message: string(),
	exception_type: string(),
	node_errors: record(string(), zPromptOutputsSkippedNodeError).optional(),
	node_id: string(),
	node_type: string(),
	traceback: array(string())
});
object({
	budget_hold: zJobBudgetHold.optional(),
	create_time: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	deployment: zJobDeployment.optional(),
	execution_end_time: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	execution_error: zExecutionError$1.optional(),
	execution_meta: record(string(), zJobExecutionMetaEntry).optional(),
	execution_start_time: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	execution_status: record(string(), unknown()).optional(),
	executor: _enum(["cloud_inference", "platform_gateway"]).optional(),
	id: uuid(),
	outputs: record(string(), unknown()).optional(),
	outputs_count: int().optional(),
	preview_output: record(string(), unknown()).optional(),
	previewable_outputs_count: int().optional(),
	project_id: string().optional(),
	queue_position: int().gte(1).nullish(),
	queue_reason: _enum(["concurrency_limit", "capacity"]).optional(),
	status: _enum([
		"pending",
		"in_progress",
		"completed",
		"failed",
		"cancelled",
		"held_budget"
	]),
	update_time: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	user_id: string().optional(),
	workflow: record(string(), unknown()).optional(),
	workflow_id: string().optional(),
	workflow_version_id: string().optional(),
	workspace_id: string().optional()
});
/**
* Lightweight job data for list views (workflow and full outputs excluded)
*/
var zJobEntry = object({
	budget_hold: zJobBudgetHold.optional(),
	create_time: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	deployment: zJobDeployment.optional(),
	execution_end_time: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	execution_error: zExecutionError$1.optional(),
	execution_start_time: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	executor: _enum(["cloud_inference", "platform_gateway"]).optional(),
	id: uuid(),
	outputs_count: int().optional(),
	preview_output: record(string(), unknown()).optional(),
	previewable_outputs_count: int().optional(),
	project_id: string().optional(),
	status: _enum([
		"pending",
		"in_progress",
		"completed",
		"failed",
		"cancelled",
		"held_budget"
	]),
	workflow_id: string().optional()
});
object({
	jobs: array(zJobEntry),
	pagination: zPaginationInfo$1
});
/**
* The `data` of a prompt_outputs_skipped WebSocket event. Sent when ComfyUI accepts a Cloud job's prompt but rejects some nodes: ComfyUI skips the outputs that depend on them and runs the rest, and the job keeps running. The inference server sends it to the user's channel (services/inference/server/services/joborchestrator/prompt_validation.go). Every string taken from ComfyUI has its lists of allowed values or file names replaced ("is not a valid value", "[list omitted]") and is capped at 512 characters.
*/
var zPromptOutputsSkippedData = object({
	node_errors: record(string(), zPromptOutputsSkippedNodeError),
	prompt_id: string()
});
object({
	data: zPromptOutputsSkippedData,
	type: _enum(["prompt_outputs_skipped"])
});
object({
	extra_data: record(string(), unknown()).optional(),
	front: boolean().optional(),
	number: number().optional(),
	partial_execution_targets: array(string()).optional(),
	prompt: record(string(), unknown()),
	workflow_id: string().optional(),
	workflow_version_id: string().optional()
});
object({
	node_errors: record(string(), unknown()).optional(),
	number: number().optional(),
	prompt_id: uuid().optional()
});
object({ providers: array(zCatalogProvider) });
/**
* One provider's policy state.
*/
var zProviderPolicyEntry = object({
	enabled: boolean(),
	provider_id: string()
});
object({
	enforcement_enabled: boolean(),
	providers: array(zProviderPolicyEntry)
});
var zPublicModel = object({
	file_path: string().optional(),
	id: uuid(),
	name: string(),
	size: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	source_url: string().optional(),
	tags: array(string())
});
object({ models: array(zPublicModel) });
object({
	asset_ids: array(string()),
	custom_nodes: array(string()).optional(),
	description: string().optional(),
	metadata: record(string(), unknown()).optional(),
	models: array(string()).optional(),
	name: string(),
	sample_image_tokens_or_urls: array(string()).optional(),
	tags: array(string()).optional(),
	thumbnail_comparison_token_or_url: string().optional(),
	thumbnail_token_or_url: string().optional(),
	thumbnail_type: _enum([
		"image",
		"video",
		"image_comparison"
	]).optional(),
	tutorial_url: string().optional(),
	username: string(),
	workflow_filename: string()
});
object({ asset_ids: array(string()) });
object({
	assets: array(zAssetInfo),
	listed: boolean(),
	name: string(),
	publish_time: datetime().nullish(),
	share_id: string(),
	workflow_id: string(),
	workflow_json: record(string(), unknown())
});
/**
* Queue information with pending and running jobs
*/
var zQueueInfo = object({
	queue_pending: array(tuple([
		unknown(),
		unknown(),
		unknown(),
		unknown(),
		unknown()
	])).optional(),
	queue_running: array(tuple([
		unknown(),
		unknown(),
		unknown(),
		unknown(),
		unknown()
	])).optional()
});
object({
	clear: boolean().optional(),
	delete: array(string()).optional()
});
object({
	cleared: boolean().optional(),
	deleted: array(string()).optional()
});
object({ error: string() });
/**
* What a refused request charged. Present on `402` refusals only; treat a missing object as unknown. Facts cover the refused request, not earlier requests of the same turn.
*/
var zRefusalCharge = object({
	credits_charged: _enum([
		"yes",
		"no",
		"unknown"
	]),
	free_run_consumed: _enum([
		"yes",
		"no",
		"unknown"
	]),
	gpu_billed: _enum([
		"yes",
		"no",
		"unknown"
	])
});
/**
* One declared pack that failed to import on the Release's build, as comfy-builder names it.
*/
var zReleaseUnsupportedPack = object({
	cause: string(),
	folder: string(),
	registry_id: string(),
	repository: string()
});
object({
	packs: array(zReleaseUnsupportedPack),
	release_id: string().nullable()
});
/**
* The newest open renewal invoice of the workspace's Stripe subscription (active, or canceled but not yet ended). Returned only to workspace owners on the stripe billing rail while billing_status is payment_failed or paused, and not while a payment for it is processing. hosted_invoice_url is a bearer payment link.
*/
var zRenewalInvoice = object({
	amount_due: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	currency: string(),
	hosted_invoice_url: string(),
	next_payment_attempt: datetime().optional()
});
object({ idempotency_key: string().optional() });
object({
	billing_op_id: string(),
	message: string().optional(),
	status: _enum(["active", "pending"])
});
object({ session_id: uuid() });
object({
	billing_op_id: string(),
	status: _enum(["pending", "succeeded"])
});
object({
	event: _enum(["flow_opened", "offer_shown"]),
	session_id: uuid()
});
var zRetentionFlowSubscription = object({
	currency: string(),
	period_end: int().lte(9007199254740991),
	quantity: int().lte(9007199254740991),
	unit_amount: int().lte(9007199254740991)
});
/**
* Present only when the session's arm is an offer. Terms come from the server catalog.
*/
var zRetentionOffer = object({
	duration_in_months: int().lte(9007199254740991),
	id: string(),
	percent_off: int().lte(9007199254740991)
});
object({
	experiment_variant: string().optional(),
	expires_at: int().lte(9007199254740991),
	offer: zRetentionOffer.optional(),
	session_id: uuid(),
	subscription: zRetentionFlowSubscription
});
object({ idempotency_key: string().optional() });
object({
	billing_op_id: string(),
	status: _enum(["reverted", "pending"])
});
object({ revoked: int() });
object({
	organization_name: string().optional(),
	required: boolean().optional(),
	sso: boolean()
});
var zSavedPaymentMethod = object({
	bank_name: string().optional(),
	brand: string().optional(),
	created_at: datetime().optional(),
	email: string().optional(),
	exp_month: int().gte(1).lte(12).optional(),
	exp_year: int().gte(1e3).lte(9999).optional(),
	expired: boolean().optional(),
	expiring_soon: boolean().optional(),
	id: string().regex(/^pm_/),
	is_default: boolean(),
	last4: string().regex(/^[0-9]{4}$/).optional(),
	type: string()
});
/**
* A provider the user may configure a secret for, with its display label and credential-entry options.
*/
var zSecretProvider = object({
	credential_options: array(zCredentialOption).optional(),
	id: string(),
	label: string().optional()
});
object({ data: array(zSecretProvider) });
/**
* User secret metadata (the secret value itself is never returned after creation).
*/
var zSecretResponse = object({
	created_at: datetime(),
	credential_type: _enum(["api_key", "gcp_service_account"]).optional(),
	id: uuid(),
	last_used_at: datetime().optional(),
	name: string(),
	provider: string().optional(),
	updated_at: datetime()
});
object({ data: array(zSecretResponse) });
union([
	zDocSubscribedFrame,
	zDocUpdateFrame,
	zDocResetFrame,
	zDocOpsResultFrame
]);
object({ role: zProjectRole });
/**
* The exhausted budget. Workspace Owners also receive its ID, scope ID, mode, and amounts.
*/
var zSpendBudgetDetail = object({
	id: string().optional(),
	limit_credits: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	limit_micro_usd: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	mode: string().optional(),
	resets_at: datetime(),
	scope_id: string().optional(),
	scope_kind: string(),
	set_by: string(),
	spent_credits: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	spent_micro_usd: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional()
});
object({
	blocking_budgets: array(zSpendBudgetDetail).optional(),
	budget: zSpendBudgetDetail.optional(),
	charge: zRefusalCharge.optional(),
	denied_reason: string().optional(),
	error: object({
		message: string(),
		reason: _enum([
			"budget_exceeded",
			"no_funds",
			"manual_block",
			"funds_unavailable"
		]),
		type: _enum(["PAYMENT_REQUIRED", "SERVICE_UNAVAILABLE"])
	}),
	error_type: string().optional()
});
object({
	blocking_budgets: array(zSpendBudgetDetail).optional(),
	budget: zSpendBudgetDetail.optional(),
	code: string(),
	denied_reason: string().optional(),
	error_type: string().optional(),
	message: string()
});
object({
	blocking_budgets: array(zSpendBudgetDetail).optional(),
	budget: zSpendBudgetDetail.optional(),
	charge: zRefusalCharge.optional(),
	denied_reason: string().optional(),
	error: unknown().optional(),
	error_type: string().optional()
});
object({
	deployment_id: string(),
	status: string()
});
zAgentConsentSettingValue.and(zGlobalSettingUpdatedAt);
object({
	billing_cycle: _enum(["monthly", "yearly"]).optional(),
	cancel_url: string().optional(),
	checkout_attempt_id: string().optional(),
	confirm_reactivation: boolean().optional(),
	confirmation_token: string().optional(),
	idempotency_key: string().optional(),
	plan_slug: string(),
	promotion_code: string().optional(),
	proration_at: datetime().optional(),
	quote_id: string().optional(),
	quote_version: int().optional(),
	return_url: string().optional(),
	saved_payment_method_id: string().regex(/^pm_/).optional(),
	team_credit_stop_id: string().optional()
});
object({
	billing_op_id: string(),
	effective_at: datetime().optional(),
	payment_method_url: string().optional(),
	status: _enum([
		"subscribed",
		"needs_payment_method",
		"pending_payment"
	])
});
var zSubscriptionDiscount = object({
	amount_off_cents: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	code: string(),
	duration: _enum([
		"once",
		"repeating",
		"forever"
	]).optional(),
	duration_in_months: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	kind: _enum(["plan", "promotion"]),
	name: string().optional(),
	term: _enum([
		"this_payment",
		"first_month",
		"first_year",
		"months",
		"ongoing"
	]).optional()
});
/**
* One deduction from today's charge. discount is the promotion in the
* quote's discount shape (kind promotion, without amount_off_cents; the
* amount is amount_cents), present exactly for promo_code and
* subscription_discount. Its duration_in_months is set only for
* promo_code: a carried promotion's remaining term is not the coupon's.
*
*/
var zBillingOpChargeReason = object({
	amount_cents: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	discount: zSubscriptionDiscount.optional(),
	kind: _enum([
		"promo_code",
		"subscription_discount",
		"account_balance"
	])
});
/**
* Display only. Why a succeeded subscription operation charged other
* than its plan rate, read from the operation's paid Stripe invoice.
* Present only when that invoice collected more than zero and a
* promotion, the account balance or proration moved the charge off the
* plan rate; absent means no rows. Plan coupons (the annual or team
* commitment rate) are part of the rate and are never a reason. Never
* present for top-ups. Returned only to workspace billing managers,
* like amount_charged_cents.
*
*/
var zBillingOpChargeBreakdown = object({
	amount_charged_cents: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	currency: string(),
	prorated: boolean(),
	reasons: array(zBillingOpChargeReason)
});
/**
* Billing period (uppercase to match comfy-api)
*/
var zSubscriptionDuration = _enum(["MONTHLY", "ANNUAL"]);
/**
* Configured credit allowance of the current plan, not remaining balance, an invoice or proof of live provider grants. Amount includes credits and period; none is a proven configured zero. Native-empty or incoherent Enterprise configuration remains unknown, never none. Missing data and unresolved, unsupported, ended or activating plans remain unknown. Unknown or missing means unavailable; clients must not render zero. Does not change eligibility.
*/
var zPeriodCreditGrant = object({
	credits: bigint().gte(BigInt(1)).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	period: zSubscriptionDuration.optional(),
	state: _enum([
		"amount",
		"none",
		"unknown"
	])
});
/**
* Owner-only customer-action recovery for the exact pending initial
* subscription blocking plan changes. This does not enable another plan
* purchase. Fetch GET /api/billing/ops/{billing_op_id} to resolve the
* existing authorized payment action. No payment URL or secret is included.
* Omitted when no safe action is known, including unavailable reads;
* omission must not be treated as payment success or completed recovery.
*
*/
var zSubscriptionPaymentRecovery = object({
	billing_op_id: string(),
	reason: _enum(["payment_required"])
});
/**
* Server-owned subscription presentation state. A future scheduled plan change remains active, with its target in scheduled_change. Paused means a recoverable renewal collection failure; past_due requires direct subscription payment evidence, never an unattributed workspace or top-up failure. Activating means the initial subscription is awaiting payment. This is not an authorization or workflow admission decision; use capabilities.
*/
var zSubscriptionState = _enum([
	"never_subscribed",
	"active",
	"cancel_scheduled",
	"past_due",
	"paused",
	"activating",
	"ended"
]);
/**
* Subscription tier (uppercase to match comfy-api)
*/
var zSubscriptionTier = _enum([
	"FREE",
	"STANDARD",
	"CREATOR",
	"PRO",
	"FOUNDERS_EDITION",
	"TEAM",
	"ENTERPRISE"
]);
/**
* Display only. The plan the operation targets; for a scheduled change,
* the plan it switches to at period end. Present for plan changes,
* initial subscriptions and resubscribes in every status (pending,
* failed and succeeded alike), so a recovered pending operation can be
* labelled with its own plan. Absent when the target plan could not be
* resolved. Visible to any workspace member who can read the operation.
* tier and the price fields are absent when the server cannot describe
* the plan, as for the retired seat-based Team plans, whose rows carry a
* personal tier and whose price depends on the workspace's seats.
*
*/
var zBillingOpReceiptPlan = object({
	currency: string().optional(),
	duration: zSubscriptionDuration,
	monthly_price_cents: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	price_cents: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	slug: string(),
	team_credit_stop_id: string().optional(),
	tier: zSubscriptionTier.optional()
});
/**
* Billing plan details including pricing, limits, and features.
*/
var zPlan = object({
	action: zPlanAction,
	availability: zPlanAvailability,
	credits: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	credits_cents: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	denied_reason: zPlanActionDeniedReason.optional(),
	denied_reason_params: zPlanActionDeniedReasonParams.optional(),
	discount_percent: number().optional(),
	duration: zSubscriptionDuration,
	feature_items: array(zPlanFeatureItem).optional(),
	features: array(string()).optional(),
	list_price_cents: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	max_seats: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	popular: boolean().optional(),
	price_cents: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	project_change: zPlanProjectChange.optional(),
	seat_summary: zPlanSeatSummary,
	slug: string(),
	tier: zSubscriptionTier
});
/**
* Plan information for preview display
*/
var zPreviewPlanInfo = object({
	credits_cents: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	duration: zSubscriptionDuration,
	list_price_cents: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	monthly_list_price_cents: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	monthly_price_cents: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	period_end: datetime().optional(),
	period_start: datetime().optional(),
	price_cents: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	seat_summary: zPlanSeatSummary,
	slug: string(),
	tier: zSubscriptionTier
});
object({
	allowed: boolean(),
	amount_due_cents: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	balance_applied_cents: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	cancel_at: datetime().optional(),
	cost_next_period_cents: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	cost_today_cents: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	credits_next_period: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	credits_next_period_cents: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	credits_today: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	credits_today_cents: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	currency: string().optional(),
	current_plan: zPreviewPlanInfo.optional(),
	discounts: array(zSubscriptionDiscount).optional(),
	effective_at: datetime(),
	is_immediate: boolean(),
	new_plan: zPreviewPlanInfo,
	payment_method_configuration_id: string().optional(),
	project_change: zPlanProjectChange.optional(),
	promotion_code: string().optional(),
	proration_at: datetime().optional(),
	proration_remaining_cents: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	proration_unused_cents: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	quote_id: string().optional(),
	quote_version: int().optional(),
	reason: string().optional(),
	renewal_amount_cents: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	renewal_at: datetime().optional(),
	requires_reactivation_charge_confirmation: boolean().optional(),
	requires_reactivation_confirmation: boolean().optional(),
	subtotal_cents: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	transition_type: _enum([
		"new_subscription",
		"upgrade",
		"downgrade",
		"duration_change"
	])
});
object({
	devices: array(object({
		name: string(),
		type: string(),
		vram_free: number().optional(),
		vram_total: number().optional()
	})),
	system: object({
		argv: array(string()),
		cloud_version: string().optional(),
		comfyui_frontend_version: string().optional(),
		comfyui_version: string(),
		deploy_environment: string().optional(),
		embedded_python: boolean(),
		os: string(),
		python_version: string(),
		pytorch_version: string(),
		ram_free: number(),
		ram_total: number(),
		workflow_templates_version: string().optional()
	})
});
/**
* Metadata for a single tag that can be applied to assets.
*/
var zTagInfo = object({
	count: int(),
	name: string()
});
object({
	has_more: boolean(),
	tags: array(zTagInfo),
	total: int()
});
object({
	added: array(string()).optional(),
	already_present: array(string()).optional(),
	not_present: array(string()).optional(),
	removed: array(string()).optional(),
	total_tags: array(string())
});
/**
* Task data for list views
*/
var zTaskEntry = object({
	completed_at: datetime().optional(),
	create_time: datetime(),
	id: uuid(),
	started_at: datetime().optional(),
	status: _enum([
		"created",
		"running",
		"completed",
		"failed",
		"cancelled"
	]),
	task_name: string()
});
/**
* Full task details including payload and result
*/
var zTaskResponse = object({
	completed_at: datetime().optional(),
	create_time: datetime(),
	error_message: string().optional(),
	id: uuid(),
	idempotency_key: string(),
	payload: record(string(), unknown()),
	result: record(string(), unknown()).optional(),
	started_at: datetime().optional(),
	status: _enum([
		"created",
		"running",
		"completed",
		"failed",
		"cancelled"
	]),
	task_name: string(),
	update_time: datetime()
});
object({
	pagination: zPaginationInfo$1,
	tasks: array(zTaskEntry)
});
/**
* Pre/post-discount price for a team credit stop, in cents.
*/
var zTeamCreditStopPrice = object({
	action: zPlanAction,
	denied_reason: zPlanActionDeniedReason.optional(),
	denied_reason_params: zPlanActionDeniedReasonParams.optional(),
	list_price_cents: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	period_charge_cents: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	price_cents: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	project_change: zPlanProjectChange.optional()
});
/**
* A selectable preset on the team pricing slider. Echoed on subscribe via
* team_credit_stop_id; the backend owns the resolved amounts. credits is a
* RAW monthly credit count (not cents). Save% is derived by the FE as
* (list_price_cents - price_cents) / list_price_cents.
*
*/
var zTeamCreditStop = object({
	credits: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	id: string(),
	monthly: zTeamCreditStopPrice,
	yearly: zTeamCreditStopPrice
});
/**
* The team credit stop a workspace is currently subscribed to: the
* per-workspace slider choice recorded at subscribe time
* (workspace_subscriptions.team_credit_stop_id). Amounts are owned by the
* catalog, not the subscription row. Returned on GET /api/billing/status
* for per-credit Team plans (BE-1254).
*
*/
var zTeamCreditStopSummary = object({
	credits_monthly: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	id: string(),
	stop_usd: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" })
});
/**
* A plan change persisted to take effect at a future billing boundary.
*/
var zScheduledPlanChange = object({
	effective_at: datetime(),
	plan_slug: string(),
	team_credit_stop: zTeamCreditStopSummary.nullable()
});
object({
	action_url: string().optional(),
	billing_rail: _enum(["stripe"]).optional(),
	billing_status: zBillingStatus.optional(),
	cancel_at: datetime().optional(),
	current_period_start: datetime().optional(),
	ended_at: datetime().nullable(),
	ended_at_unavailable_reason: _enum(["not_recorded"]).optional(),
	has_funds: boolean(),
	is_active: boolean(),
	latest_subscription_op_id: string().optional(),
	max_seats: int(),
	next_charge: zNextCharge.nullable(),
	next_credit_refill_at: datetime().optional(),
	occupied_seats: int(),
	payment_intent_client_secret: string().optional(),
	pending_billing_op_id: string().optional(),
	pending_billing_op_type: _enum(["subscription", "topup"]).optional(),
	period_credit_grant: zPeriodCreditGrant.optional(),
	plan_slug: string().optional(),
	previous_plan: zPreviousPlan.optional(),
	renewal_date: datetime().optional(),
	renewal_invoice: zRenewalInvoice.optional(),
	scheduled_change: zScheduledPlanChange.nullable(),
	scoped_effective_has_funds: record(string(), boolean()).optional(),
	scoped_has_funds: record(string(), boolean()).optional(),
	subscription_duration: zSubscriptionDuration.optional(),
	subscription_payment_recovery: zSubscriptionPaymentRecovery.optional(),
	subscription_state: zSubscriptionState.optional(),
	subscription_status: _enum([
		"active",
		"ended",
		"canceled"
	]).optional(),
	subscription_tier: zSubscriptionTier.optional(),
	team_credit_stop: zTeamCreditStopSummary.nullable(),
	usage_period_end: datetime().optional(),
	usage_period_start: datetime().optional()
});
/**
* Credit-stop ladder for the pricing slider (BE-1254). Returned by GET /api/billing/plans for every workspace regardless of the caller's token or workspace type (the personal/team distinction was removed); omitted only when the catalog defines no stops.
*/
var zTeamCreditStops = object({
	default_stop_index: int(),
	stops: array(zTeamCreditStop)
});
object({
	cancel_project_change: zPlanProjectChange.optional(),
	current_plan_slug: string().optional(),
	plans: array(zPlan),
	subscription_payment_recovery: zSubscriptionPaymentRecovery.optional(),
	team_credit_stops: zTeamCreditStops.optional()
});
object({
	catalog_url: string(),
	comfyui_version: string(),
	lists: array(object({
		etag: string().nullable(),
		fetched_at: number(),
		last_error: string().nullable(),
		locale: string(),
		snapshot_id: string(),
		source: _enum(["catalog", "cache"]),
		templates: int()
	}))
});
/**
* One persisted tool call attached to an assistant message's content.tool_calls (services/agent/internal/persist.ToolCallSummary), so a chat reload can render the tool-call history a turn produced. Display data only — raw arguments/results are never projected here. The optional produced_asset field is a strict exception containing only the server-recorded id/hash from a successful asset-producing media call. Only terminal rows (status ok/error) are ever surfaced; a row a dead turn left in pending/running has no wire-status mapping and is dropped rather than shown as a perpetual-progress chip.
* This object is projected at read time by services/agent/internal/persist.ToolCallsForThread from agent_tool_calls; it is never stored in agent_messages.content, so there is no legacy persisted shape. Because of that projection the contract holds for every row ever served: tool_call_id is always present (it falls back to id for rows written before the column existed), status is always one of the enum values (the audit-table word "ok" is translated by ToolCallWireStatus), and duration_ms is always an integer when present. Clients (the frontend's zPersistedToolCallSummary) must not relax these fields to parse "historical" rows — a row that fails this schema is a server bug (BE-20134).
*/
var zToolCallSummary = object({
	compare_pairs: array(object({
		after: object({
			filename: string().min(1).max(512),
			node_id: string().min(1).max(512),
			subfolder: string().max(512),
			type: _enum([
				"input",
				"output",
				"temp"
			])
		}),
		align: _enum(["exact", "cover"]),
		before: object({
			filename: string().min(1).max(512),
			subfolder: string().max(512),
			type: _enum([
				"input",
				"output",
				"temp"
			])
		}),
		job_id: string().min(1).max(128),
		job_started_at: datetime(),
		kind: _enum(["upscale", "edit"]),
		v: literal(1)
	})).min(1).max(16).optional(),
	duration_ms: int().optional(),
	error_code: string().optional(),
	finished_at: datetime().optional(),
	id: string(),
	job_id: string().optional(),
	produced_asset: object({
		hash: string(),
		id: string()
	}).optional(),
	started_at: datetime().optional(),
	status: _enum(["success", "error"]),
	tool_call_id: string(),
	tool_name: string()
});
/**
* A persisted message in an agent thread.
*/
var zAgentMessage = object({
	content: object({
		attachment_refs: array(object({
			display_name: string().optional(),
			id: string().optional(),
			kind: string().optional(),
			name: string().optional()
		})).optional(),
		thinking: array(zAgentThinkingEntry).optional(),
		tool_calls: array(zToolCallSummary).optional()
	}).optional(),
	id: string(),
	pending_ask: zAgentPendingAsk.optional(),
	role: _enum([
		"user",
		"assistant",
		"tool",
		"system"
	]),
	seq: int(),
	status: _enum([
		"streaming",
		"complete",
		"error",
		"interrupted"
	]),
	thread_id: string(),
	turn_id: string(),
	workflow_id: string().optional()
});
/**
* Requested credit purchase from this operation's validated stored interactive top-up intent. Visible only to callers authorized for payment details. Not the amount charged or proof of payment. Omitted for historical, non-interactive, invalid or non-top-up operations.
*
*/
var zTopUpPurchaseAmount = object({
	amount_cents: bigint().gte(BigInt(1)).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	currency: _enum(["usd"])
});
object({
	action_url: string().optional(),
	amount_charged_cents: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	authentication_deadline: datetime().optional(),
	authentication_state: _enum([
		"requires_action",
		"processing",
		"failed_retryable",
		"succeeded",
		"reconciliation_needed"
	]).optional(),
	auto_top_up: zAcceptedAutoTopUpSettings.optional(),
	auto_top_up_activation: zAutoTopUpActivation.optional(),
	auto_top_up_activation_reason: zAutoTopUpActivationReason.optional(),
	cancelable: boolean().optional(),
	charge_breakdown: zBillingOpChargeBreakdown.optional(),
	checkout_state: _enum([
		"unfinished",
		"verify_payment",
		"processing",
		"payment_received",
		"failed",
		"none"
	]).optional(),
	completed_at: datetime().optional(),
	credits_added: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	decline_reason: _enum([
		"card_declined",
		"insufficient_funds",
		"expired_card",
		"incorrect_cvc",
		"authentication_required",
		"authentication_failed",
		"processing_error",
		"payment_not_completed",
		"generic"
	]).optional(),
	error_message: string().optional(),
	id: string(),
	payment_intent_client_secret: string().optional(),
	phase: _enum([
		"awaiting_payment_method",
		"awaiting_invoice_payment",
		"in_progress"
	]).optional(),
	plan: zBillingOpReceiptPlan.optional(),
	recovery_action: _enum([
		"retry",
		"replace_payment_method",
		"authenticate_payment",
		"contact_support"
	]).optional(),
	retryable: boolean().optional(),
	started_at: datetime(),
	status: _enum([
		"pending",
		"succeeded",
		"failed",
		"reconciliation_needed"
	]),
	topup_checkout_recovery: zTopUpPurchaseAmount.optional(),
	topup_purchase_amount: zTopUpPurchaseAmount.optional()
});
/**
* Turns auto top-up on after this purchase's payment succeeds; the server does it, so never follow with PUT /api/billing/auto-reload. Absent leaves auto top-up unchanged. Owner who may manage auto top-up only. Hosted checkout shows a $0.00 "Auto top-up" line and consent covering future top-ups.
* PUT /api/billing/auto-reload's enabled-save rules apply before anything is charged (400 INVALID_AUTO_TOP_UP); 400 AUTO_TOP_UP_NOT_ELIGIBLE when setup is unavailable or frozen except for a missing default card.
* Auto top-up charges the default card. With none, the paid card is saved off-session and becomes the default; an existing default is kept and a new card is not saved. On the interactive route a new card's confirmation token must use setup_future_usage off_session exactly when there is no default card.
* A replay with other settings is refused. The outcome is auto_top_up_activation on the checkout read (hosted) or GET /api/billing/ops/{id} (interactive).
*
*/
var zTopupAutoTopUpSettings = object({
	monthly_budget_cents: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).nullish(),
	target_credits: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	threshold_credits: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" })
});
object({
	amount_cents: bigint().gte(BigInt(500)).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	auto_top_up: zTopupAutoTopUpSettings.optional(),
	client_version: string().max(64),
	intent: _enum(["top-up", "subscription"]).optional(),
	receiver: _enum(["billing_web", "platform"]),
	surface: _enum(["local_web", "desktop"]),
	workspace_id: string().min(1)
});
/**
* Request body for creating a hosted credit top-up checkout session.
*/
var zCreateTopupCheckoutRequest = object({
	amount_cents: bigint().gte(BigInt(500)).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	auto_top_up: zTopupAutoTopUpSettings.optional(),
	idempotency_key: string().optional(),
	return_url: url()
});
object({
	amount_cents: bigint().gte(BigInt(500)).lte(BigInt(99999999)),
	auto_top_up: zTopupAutoTopUpSettings.optional()
});
object({
	amount_cents: bigint().gte(BigInt(500)).lte(BigInt(99999999)),
	auto_top_up: zTopupAutoTopUpSettings.optional(),
	checkout_attempt_id: string().optional(),
	confirmation_token: string().min(1).max(255).optional(),
	idempotency_key: string().min(1).max(255),
	make_default: boolean().optional().default(false),
	purchase_id: string().min(1).max(64).optional(),
	return_url: string().min(1).max(2048).optional(),
	save_payment_method: boolean().optional().default(false),
	saved_payment_method_id: string().min(1).max(255).optional()
});
object({
	amount_cents: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	auto_top_up: zTopupAutoTopUpSettings.optional(),
	billing_op_id: string().optional(),
	billing_op_status: string().optional(),
	expires_at: datetime(),
	purchase_id: string(),
	status: _enum([
		"open",
		"processing",
		"paid",
		"reconciliation_needed",
		"superseded",
		"expired"
	])
});
object({
	amount_cents: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	balance_after_credits: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	credits: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	expires_at: datetime(),
	payment_method_configuration_id: string().optional(),
	runs_paused_after: boolean().optional()
});
object({
	avatar_token: string().nullish(),
	description: string().optional(),
	display_name: string().optional(),
	website_urls: array(string()).optional()
});
object({ role: _enum(["owner", "member"]) });
object({
	description: string().max(500).optional(),
	name: string().min(1).max(80).optional(),
	shared_cloud_allowed: boolean().optional()
});
object({
	name: string().min(1).max(255).optional(),
	secret_value: string().min(1).optional()
});
object({
	default_view: _enum(["workflow", "app"]).optional(),
	description: string().optional(),
	name: string().optional()
});
object({ name: string().min(1).max(100).optional() });
object({
	expires_in: int(),
	upload_path: string()
});
/**
* Current remaining balance, mirroring /billing/balance. Every amount is CENTS of `currency`; the `*_micros` names are a misnomer kept for wire compatibility.
*/
var zUsageBalance = object({
	amount_cents: number().optional(),
	amount_micros: number().optional(),
	cloud_credit_balance_cents: number().optional(),
	cloud_credit_balance_micros: number().optional(),
	currency: string().optional(),
	prepaid_balance_cents: number().optional(),
	prepaid_balance_micros: number().optional()
});
var zUsageBreakdownRow = object({
	cost_micros: number(),
	group_key: string(),
	run_count: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	share: number()
});
var zUsageBucket = object({
	cost_micros: number(),
	group_key: string(),
	pending: boolean().optional(),
	period_end: datetime(),
	period_start: datetime()
});
var zUsageGroupLabel = object({
	cost_kind: _enum(["gpu", "storage"]).optional(),
	deployment_id: string().optional(),
	deployment_name: string().optional(),
	display_name: string().optional(),
	email: string().optional(),
	former_member: boolean().optional(),
	key: string(),
	key_name: string().optional(),
	key_prefix: string().optional(),
	key_revoked: boolean().optional(),
	kind: _enum([
		"api_key",
		"session",
		"deployment"
	]).optional(),
	owner_display_name: string().optional(),
	owner_email: string().optional(),
	owner_user_id: string().optional(),
	provider: string().optional(),
	provider_display_name: string().optional()
});
/**
* Present, with empty groups, buckets and breakdown, when the requested grouping is not served for this workspace. Render as unavailable, not as zero spend.
*/
var zUsageNotAvailable = object({ reason: _enum([
	"no_attribution_source",
	"filter_needs_ledger",
	"too_many_deployments",
	"deployments_unavailable"
]) });
/**
* Mixed units, deliberately. `spend_micros` here (and `cost_micros` on UsageBucket / UsageBreakdownRow) is genuinely MICROS -- 1/1,000,000 of the currency unit -- because it comes from Metronome's usage figures. The `balance` breakdown below is CENTS, and its `*_micros` names are a misnomer; use its `*_cents` fields. `balance` is omitted, never null, when it could not be read, the workspace has no billing account, or the caller may not see it (can_view_workspace_usage is false).
*/
var zUsageSummary = object({
	balance: zUsageBalance.optional(),
	spend_micros: number()
});
object({
	as_of: datetime().optional(),
	attribution_since: datetime().optional(),
	breakdown: array(zUsageBreakdownRow),
	buckets: array(zUsageBucket),
	ending_before: datetime(),
	granularity: _enum([
		"hour",
		"day",
		"month"
	]),
	group_by: _enum([
		"model",
		"endpoint",
		"product",
		"product_line",
		"person",
		"source"
	]),
	group_labels: array(zUsageGroupLabel).optional(),
	groups: array(string()),
	not_available: zUsageNotAvailable.optional(),
	served_from: _enum(["ledger", "invoice"]).optional(),
	starting_on: datetime(),
	summary: zUsageSummary
});
object({
	modified: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	path: string().optional(),
	size: int().optional()
});
object({
	id: string(),
	status: string()
});
/**
* Details of a single validation error encountered during asset operations.
*/
var zValidationError = object({
	code: string(),
	field: string(),
	message: string()
});
/**
* Result of validating a set of asset operations.
*/
var zValidationResult = object({
	errors: array(zValidationError).optional(),
	is_valid: boolean(),
	warnings: array(zValidationError).optional()
});
object({
	content_length: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	content_type: string().optional(),
	filename: string().optional(),
	name: string().optional(),
	preview_image: string().optional(),
	tags: array(string()).optional(),
	validation: zValidationResult.optional()
});
object({ url: string() });
/**
* The user a web session belongs to
*/
var zWebSessionUser = object({
	email: string(),
	email_verified: boolean(),
	id: string(),
	name: string().optional(),
	sign_in_provider: string().optional()
});
object({
	absolute_expires_at: datetime(),
	csrf_token: string(),
	expires_at: datetime(),
	has_personal_workspace: boolean(),
	user: zWebSessionUser
});
object({ workflow_api_json: record(string(), unknown()) });
/**
* Response containing assets associated with a workflow.
*/
var zWorkflowApiAssetsResponse = object({ assets: array(zAssetInfo) });
/**
* Reference to the parent workflow from which this workflow was forked.
*/
var zWorkflowForkedFrom = object({
	workflow_id: string().optional(),
	workflow_version_id: string().optional()
});
object({
	assets: array(zAssetInfo),
	listed: boolean(),
	publish_time: datetime().nullish(),
	share_id: string(),
	workflow_id: string()
});
/**
* Full workflow entity including metadata and version history.
*/
var zWorkflowResponse = object({
	created_at: datetime(),
	created_by: string(),
	default_view: _enum(["workflow", "app"]).optional(),
	description: string().optional(),
	forked_from: zWorkflowForkedFrom.optional(),
	id: string(),
	latest_version: int(),
	name: string().optional(),
	project_id: string().optional(),
	updated_at: datetime()
});
object({
	data: array(zWorkflowResponse),
	pagination: zPaginationInfo$1
});
/**
* The sidebar file a workflow was copied from, when the two agree. No content and no userdata id: open the path through the userdata API.
*/
var zWorkflowSidebarFileResponse = object({
	modified: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	path: string(),
	size: int()
});
object({
	default_view: _enum(["workflow", "app"]).optional(),
	description: string().max(2e3).optional(),
	forked_from_workflow_id: string().max(128).optional(),
	forked_from_workflow_version_id: string().max(128).optional(),
	name: string().max(255).optional()
});
object({
	created_at: datetime(),
	created_by: string(),
	dependency_asset_ids: array(string()).optional(),
	id: string(),
	version: int(),
	workflow_json: record(string(), unknown())
});
object({
	created_at: datetime(),
	created_by: string(),
	id: string(),
	latest_version: int(),
	version: int()
});
object({
	created_at: datetime(),
	id: string(),
	name: string(),
	type: _enum(["personal", "team"])
});
/**
* Metadata for a workspace-scoped API key (secret is never returned).
*/
var zWorkspaceApiKeyInfo = object({
	created_at: datetime(),
	description: string().max(5e3),
	expires_at: datetime().optional(),
	id: uuid(),
	key_prefix: string(),
	last_used_at: datetime().optional(),
	name: string(),
	revoked_at: datetime().optional(),
	user_id: string(),
	workspace_id: string()
});
object({ api_keys: array(zWorkspaceApiKeyInfo) });
/**
* Reasons creation is unavailable. Returned beside can_create_workspace false or on a creation refusal; first applicable reason wins.
*/
var zWorkspaceCreationDenials = object({ can_create_workspace: _enum(["organization_managed", "owned_workspace_limit"]).optional() });
/**
* Standard error response with a machine-readable code and human-readable message.
*/
var zErrorResponse = object({
	code: string(),
	denied_reasons: zWorkspaceCreationDenials.optional(),
	details: record(string(), unknown()).optional(),
	message: string(),
	organization_id: string().optional()
});
union([
	zErrorResponse,
	zAuthTypeNotAllowedError,
	zPlatformPassthroughBody
]);
union([zErrorResponse, zPlatformPassthroughBody]);
union([zErrorResponse, zAuthTypeNotAllowedError]);
union([zErrorResponse, zMediaQueryError]);
union([zOAuthRegisterError, zErrorResponse]);
object({
	code: _enum(["OWNED_WORKSPACE_LIMIT"]),
	denied_reasons: zWorkspaceCreationDenials,
	max_owned_workspaces: int(),
	message: string()
});
/**
* Present only for can_delete_workspace denied with plan_ending when all live subscription rows carry a known future cancel_at. This is guidance, not a promise that deletion will succeed at that time; writes recheck.
*/
var zWorkspaceDeletionDenialParams = object({ effective_at: datetime().optional() });
/**
* Optional facts for the matching denied_reasons key; absent facts are unknown and must not be inferred from other fields.
*/
var zBillingCapabilityDenialParams = object({ can_delete_workspace: zWorkspaceDeletionDenialParams.optional() });
object({
	auto_top_up_enabled: boolean(),
	auto_top_up_member_view: zAutoTopUpMemberView.optional(),
	auto_top_up_setup: zAutoTopUpSetup.optional(),
	billing_notice_audience: _enum([
		"none",
		"team",
		"personal"
	]).optional(),
	billing_web_checkout_ui: _enum(["embedded", "full_page"]),
	billing_web_topup_hosted_methods: boolean().optional().default(false),
	cancel_takes_effect_immediately: boolean().optional(),
	capabilities: zBillingCapabilities,
	denied_reason_params: zBillingCapabilityDenialParams.optional(),
	denied_reasons: zBillingCapabilityDenials.optional(),
	ending_notice_starts_at: datetime().optional(),
	expires_at: datetime(),
	has_parked_billing_operation: boolean().optional(),
	has_resumable_held_jobs: boolean().optional(),
	payment_recovery_available: boolean().optional(),
	plan_kind: _enum([
		"none",
		"self_serve",
		"sales_managed"
	]).optional(),
	primary_billing_action: _enum([
		"update_payment",
		"subscribe",
		"resubscribe",
		"add_credits",
		"none"
	]).optional(),
	recovery_route: _enum([
		"none",
		"resubscribe",
		"contact_sales"
	]).optional(),
	resolved_for: zBillingCapabilityScope,
	revision: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).lte(BigInt(9007199254740991)),
	rollout_defaults_applied: zBillingCapabilityRolloutDefaults,
	subscription_state_authoritative: boolean().optional()
});
/**
* One live deployment of the workspace, as the editor's switcher shows it.
*/
var zWorkspaceDeployment = object({
	build_id: string().optional(),
	build_name: string().optional(),
	can_start: boolean(),
	created_at: datetime(),
	deployment_id: string(),
	deployment_name: string().optional(),
	release_id: string(),
	release_version: int().optional(),
	status: _enum([
		"queued",
		"provisioning",
		"starting",
		"ready",
		"unhealthy",
		"stopping",
		"stop_failed",
		"stopped",
		"failed"
	])
});
object({
	cpu_server: _enum([
		"none",
		"creating",
		"building",
		"created"
	]),
	deployment_id: string().optional()
});
object({
	builds_visible: boolean(),
	default_deployment_id: string().optional(),
	gone_default_deployment_id: string().optional(),
	gone_picked_deployment_id: string().optional(),
	items: array(zWorkspaceDeployment),
	pick_source: _enum(["browser", "workspace_default"]).optional(),
	picked_deployment_id: string().optional()
});
/**
* Per-member action guidance for the authenticated actor; render each field as received rather than deriving it from roles.
*/
var zWorkspaceMemberCapabilities = object({
	can_change_role: boolean(),
	can_grant_workspace_admin: boolean().optional(),
	can_remove: boolean(),
	can_set_credit_limit: boolean()
});
/**
* Workspace member with profile and role information.
*/
var zMember = object({
	capabilities: zWorkspaceMemberCapabilities.optional(),
	email: string(),
	id: string(),
	is_original_owner: boolean(),
	joined_at: datetime(),
	managed_by_directory: boolean().optional(),
	name: string(),
	role: _enum(["owner", "member"]),
	workspace_admin: boolean().optional()
});
object({
	members: array(zMember),
	pagination: zPaginationInfo$1
});
/**
* Workspace-switcher display fact, not spend authorization or plan-action eligibility. Uses billing subscription-state precedence: ending, scheduled changes and activating display as active; renewal payment failures confirmed by the provider display as payment_due. Unknown or unavailable facts omit the entire summary; clients must not infer no_plan from omission.
*/
var zWorkspacePlanSummary = object({
	plan_name: string().nullable(),
	status: _enum([
		"active",
		"no_plan",
		"paused",
		"payment_due",
		"ended"
	])
});
/**
* Abbreviated workspace metadata used in list responses.
*/
var zWorkspaceSummary = object({
	id: string(),
	name: string(),
	type: _enum(["personal", "team"])
});
object({
	expires_at: datetime(),
	permissions: array(string()),
	role: _enum(["owner", "member"]),
	token: string(),
	user_id: string(),
	workspace: zWorkspaceSummary
});
/**
* Workspace entity annotated with the requesting user's role.
*/
var zWorkspaceWithRole = object({
	created_at: datetime(),
	id: string(),
	joined_at: datetime(),
	name: string(),
	plan_summary: zWorkspacePlanSummary.optional(),
	role: _enum(["owner", "member"]),
	subscription_tier: zSubscriptionTier.optional(),
	type: _enum(["personal", "team"]),
	workspace_admin: boolean().optional()
});
object({
	can_create_workspace: boolean(),
	default_workspace_id: string().optional(),
	denied_reasons: zWorkspaceCreationDenials.optional(),
	max_owned_workspaces: int(),
	workspaces: array(zWorkspaceWithRole)
});
/**
* Represents a user-owned asset (image, video, or other generated output).
*/
var zAssetWritable = object({
	blocked_by_model_policy: boolean().optional(),
	created_at: datetime(),
	display_name: string().nullish(),
	file_path: string().nullish(),
	hash: string().regex(/^blake3:[a-f0-9]{64}$/).optional(),
	id: uuid(),
	is_immutable: boolean().optional(),
	job_id: uuid().nullish(),
	last_access_time: datetime().optional(),
	loader_path: string().nullish(),
	mime_type: string().optional(),
	name: string(),
	preview_id: uuid().nullish(),
	preview_url: url().optional(),
	project_id: string().optional(),
	short_url: string().nullish(),
	size: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	tags: array(string()).optional(),
	updated_at: datetime(),
	user_metadata: record(string(), unknown()).optional()
});
zAssetWritable.and(object({ created_new: boolean() }));
/**
* One immutable save: the flat CCCJSON read plus the status of the catalog revision that holds it and its save time.
*/
var zCccHistoryItemWritable = object({
	catalog_status: _enum([
		"draft",
		"published",
		"reverted",
		"archived"
	]),
	saved_at: datetime()
});
object({
	has_more: boolean(),
	items: array(zCccHistoryItemWritable),
	next_cursor: string().optional()
});
object({
	assets: array(zAssetWritable),
	has_more: boolean(),
	next_cursor: string().optional(),
	total: int()
});
string().max(300);
string().max(64);
string().max(32).regex(/^(0|[1-9][0-9]{0,8})\.(0|[1-9][0-9]{0,8})\.(0|[1-9][0-9]{0,8})$/);
string().max(2048);
array(_enum([
	"local",
	"desktop",
	"mac",
	"windows"
])).max(4);
string().max(512);
boolean();
int().gte(1).lte(100).default(24);
_enum([
	"en",
	"zh",
	"zh-TW",
	"ru",
	"ja",
	"ko",
	"fr",
	"es",
	"ar",
	"tr",
	"pt-BR",
	"fa",
	"he",
	"it"
]).default("en");
array(string().max(32)).max(20);
array(string().max(300)).max(20);
array(string().max(200)).max(50);
string().max(200);
array(string().max(300)).max(20);
_enum([
	"default",
	"recommended",
	"popular",
	"newest",
	"alphabetical",
	"size",
	"relevance"
]);
_enum(["cloud_templates", "local_templates"]);
array(string().max(300)).max(20);
_enum(["page", "full"]).default("page");
string();
string();
string();
string();
string();
object({ resourcePath: string().regex(/^[a-zA-Z0-9._-]+$/) });
object({ path: string() });
object({ path: string() });
object({ workflow_id: string() });
object({
	token: string().optional(),
	workspace_id: string().optional()
});
object({ "X-Comfy-Project-ID": string().optional() });
object({
	thread_id: uuid().optional(),
	message_id: uuid().optional()
});
object({
	complete: boolean().optional(),
	executions: array(object({
		job_id: string().min(1),
		paid: boolean().nullable(),
		partner: boolean().nullable(),
		status: string(),
		submitted_at: datetime()
	})).optional(),
	message_id: string().optional(),
	schema_version: _enum(["agent-executions.v1"]),
	thread_id: string().optional(),
	turn_id: string().optional()
});
object({ "X-Comfy-Project-ID": string().optional() });
object({ thread_id: uuid().optional() });
object({
	message_id: string().optional(),
	step: int().gte(0),
	turn_id: string()
});
object({
	after_seconds: int().optional(),
	kind: _enum([
		"proceed",
		"wait",
		"pause",
		"fail"
	]),
	message: string().optional(),
	position: int().optional(),
	reason: string().optional()
});
record(string(), unknown());
string();
record(string(), unknown());
record(string(), unknown());
string();
record(string(), unknown());
string();
string();
string();
object({ name: string().max(64).regex(/^[A-Za-z0-9._-]*[A-Za-z0-9_-][A-Za-z0-9._-]*$/) });
_void();
object({ "X-Comfy-Project-ID": string().optional() });
object({
	limit: int().gte(1).lte(100).optional().default(20),
	after: string().optional(),
	workflow_id: string().min(1).max(128).optional()
});
object({ "X-Comfy-Project-ID": string().optional() });
object({ "X-Comfy-Project-ID": string().optional() });
object({ id: uuid() });
_void();
object({ "X-Comfy-Project-ID": string().optional() });
object({
	id: string(),
	ask_id: string()
});
object({ "X-Comfy-Project-ID": string().optional() });
object({ id: string() });
array(zAgentMessage);
object({ "X-Comfy-Project-ID": string().optional() });
object({ id: string() });
object({ "X-Comfy-Project-ID": string().optional() });
object({
	id: string(),
	message_id: string()
});
object({ "X-Comfy-Project-ID": string().optional() });
object({ id: uuid() });
object({ "X-Comfy-Project-ID": string().optional() });
object({
	include_tags: array(string()).optional(),
	exclude_tags: array(string()).optional(),
	tags_all: array(string()).optional(),
	tags_any: array(string()).optional(),
	tags_none: array(string()).optional(),
	name_contains: string().optional(),
	metadata_filter: string().optional(),
	limit: int().gte(1).lte(500).optional().default(20),
	offset: int().gte(0).optional().default(0),
	sort: _enum([
		"name",
		"created_at",
		"updated_at",
		"size",
		"last_access_time"
	]).optional().default("created_at"),
	order: _enum(["asc", "desc"]).optional().default("desc"),
	include_public: boolean().optional().default(false),
	workspace_library: boolean().optional().default(false),
	hash: string().optional(),
	after: string().optional(),
	capped_total: boolean().optional().default(true),
	include_total: boolean().optional().default(true)
});
object({
	file: string(),
	hash: string().regex(/^(blake3|sha256):[a-f0-9]{64}$/).optional(),
	id: uuid().optional(),
	mime_type: string().optional(),
	name: string().optional(),
	preview_id: uuid().optional(),
	tags: string().optional(),
	user_metadata: string().optional()
});
object({ "X-Comfy-Project-ID": string().optional() });
object({ id: uuid() });
_void();
object({ id: uuid() });
object({
	mime_type: string().optional(),
	name: string().optional(),
	preview_id: uuid().nullish(),
	user_metadata: record(string(), unknown()).optional()
});
object({ id: uuid() });
object({ id: string() });
object({
	disposition: _enum(["inline", "attachment"]).optional().default("attachment"),
	workspace_id: string().optional()
});
string();
object({ tags: array(string()).min(1) });
object({ id: uuid() });
object({ tags: array(string()).min(1).max(64) });
object({ id: uuid() });
object({
	preview_id: uuid().optional(),
	source_url: url(),
	tags: array(string()).max(64).optional(),
	user_metadata: record(string(), unknown()).optional()
});
union([zAssetCreated, zAssetDownloadResponse]);
object({
	asset_ids: array(string()).optional(),
	include_previews: boolean().optional().default(false),
	job_asset_name_filters: record(string(), array(string()).min(1)).optional(),
	job_ids: array(string()).optional(),
	naming_strategy: _enum([
		"group_by_job_id",
		"preserve",
		"asset_id",
		"group_by_job_time"
	]).optional().default("group_by_job_time")
});
object({ "X-Comfy-Project-ID": string().optional() });
object({ exportName: string().regex(/^[a-zA-Z0-9_-]+\.zip$/) });
object({
	hash: string().regex(/^blake3:[a-f0-9]{64}$/),
	mime_type: string().optional(),
	name: string().optional(),
	tags: array(string()).min(1).max(64),
	user_metadata: record(string(), unknown()).optional()
});
object({ "X-Comfy-Project-ID": string().optional() });
/**
* Success
*/
var zPostAssetsFromWorkflowResponse = zWorkflowApiAssetsResponse;
object({ hash: string().regex(/^blake3:[a-f0-9]{64}$/) });
object({
	marked: int().optional(),
	status: string().optional()
});
object({ url: url() });
object({ roots: array(string()).optional() });
object({ status: string().optional() });
object({ status: string().optional() });
record(string(), unknown());
object({
	include_tags: array(string()).optional(),
	exclude_tags: array(string()).optional(),
	tags_all: array(string()).optional(),
	tags_any: array(string()).optional(),
	tags_none: array(string()).optional(),
	name_contains: string().optional(),
	metadata_filter: string().optional(),
	limit: int().gte(1).lte(1e3).optional().default(100),
	include_public: boolean().optional().default(false)
});
object({
	filename: string(),
	resumable: boolean().optional().default(false),
	size_bytes: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	tags: array(string()),
	upload_analytics: zModelUploadAnalytics.optional()
});
object({ Origin: string().optional() });
/**
* Signed upload URL or resumable session for one staged object
*/
var zStartModelUploadResponse = zModelUploadStarted;
object({
	filename: string(),
	tags: array(string()),
	upload_analytics: zModelUploadAnalytics.optional()
});
object({ upload_id: string() });
/**
* Accepted; a task stores the file as an asset
*/
var zCompleteModelUploadResponse = zAssetDownloadResponse;
object({ upload_id: uuid() });
_void();
object({ email: string().max(320) });
_void();
object({
	threshold_credits: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	target_credits: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	monthly_budget_cents: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional()
});
object({ id: string() });
_void();
object({ id: string() });
object({ id: string() });
object({
	page: int().gte(1).optional().default(1),
	limit: int().gte(1).lte(100).optional().default(20),
	scope: _enum([
		"self",
		"workspace",
		"user"
	]).optional(),
	user_id: string().optional(),
	spend_source: string().max(200).optional(),
	filter: string().optional(),
	start_date: datetime().optional(),
	end_date: datetime().optional()
});
object({ id: string() });
object({ id: string() });
object({ id: string() });
array(zSavedPaymentMethod);
_void();
union([zCancelSubscriptionResponse, zCancelSubscriptionAcceptedResponse]);
zCreateTopupCheckoutRequest.and(object({
	expected_billing_op_id: string().min(1),
	idempotency_key: string().optional(),
	purchase_id: string().min(1)
}));
object({ cursor: string().optional() });
object({ id: string() });
object({ id: string().max(64) });
object({
	group_by: _enum([
		"model",
		"endpoint",
		"product",
		"product_line",
		"person",
		"source"
	]).optional().default("model"),
	filter_product_line: string().max(200).optional(),
	filter_model: string().max(200).optional(),
	filter_person: string().max(200).optional(),
	filter_source: string().max(200).optional(),
	project: string().max(200).optional(),
	granularity: _enum([
		"hour",
		"day",
		"month"
	]).optional().default("month"),
	starting_on: datetime().optional(),
	ending_before: datetime().optional(),
	months: int().gte(1).lte(24).optional().default(6)
});
record(string(), unknown());
object({
	name: string().max(200).nullish(),
	workflow: record(string(), unknown()).nullish()
});
object({
	bundle_id: uuid(),
	expires_at: datetime(),
	url: url(),
	workspace_id: string()
});
object({
	custom_nodes: int(),
	models: int()
});
/**
* Embedding names
*/
var zGetEmbeddingsResponse = array(string());
object({ "X-Comfy-Project-ID": string().optional() });
array(zModelFolder);
object({ "X-Comfy-Project-ID": string().optional() });
object({ folder: string() });
array(zModelFile$1);
object({
	folder: string(),
	path_index: int(),
	filename: string()
});
object({ id: string() });
object({ "X-Comfy-Project-ID": string().optional() });
/**
* URL paths (relative to web root) of available extension JS files
*/
var zGetExtensionsResponse = array(string());
/**
* Success
*/
var zGetFeaturesResponse = object({
	agent: object({ state: _enum(["ready"]) }).optional(),
	"agent-credit-usage-summary": _enum(["control", "treatment"]).optional(),
	"agent-free-use-message-placement": _enum([
		"control",
		"top-banner",
		"near-composer",
		"above-input",
		"inside-input"
	]).optional().default("control"),
	agent_gratis_local_arm: _enum(["control", "treatment"]).optional(),
	agent_proactive_greeting_assignment: zAgentProactiveGreetingAssignment.optional(),
	billing_web_url: string().optional(),
	can_run_partner_nodes: boolean().optional(),
	deploy_to_cloud: boolean().optional(),
	free_tier_balance: object({
		allowance: int(),
		remaining: int(),
		used: int()
	}).optional(),
	free_tier_offer: object({
		job_allowance: int(),
		requires_google_sign_in: boolean()
	}).optional(),
	max_upload_size: int().optional(),
	model_upload_folders: array(string()).optional(),
	new_free_tier_subscriptions: boolean().optional(),
	open_on_cloud_enabled: boolean().optional(),
	open_on_cloud_model_upload_enabled: boolean().optional(),
	open_on_cloud_use_local_agent_enabled: boolean().optional(),
	private_workflow_links_enabled: boolean().optional(),
	"prompt-editor-surface": _enum(["control", "panel"]).optional(),
	server_boot_id: string().optional(),
	sso_enabled: boolean().optional(),
	stripe_publishable_key: string().optional(),
	supports_preview_metadata: boolean().optional(),
	template_catalog: boolean().optional(),
	unified_platform_enabled: boolean().optional(),
	web_session_probe: boolean().optional()
});
object({ filename: string() });
object({
	mask: string().nullish(),
	paint: string().nullish(),
	painted: string().nullish(),
	painted_masked: string().nullish()
});
object({
	free_memory: boolean().optional(),
	unload_models: boolean().optional()
});
object({ key: zGlobalSettingKey });
_void();
object({ key: zGlobalSettingKey });
record(string(), zGlobalSubgraphInfo);
object({ id: string() });
object({ "X-Comfy-Project-ID": string().optional() });
object({ prompt_id: string() });
object({ "X-Comfy-Project-ID": string().optional() });
object({
	max_items: int().optional(),
	offset: int().optional().default(0)
});
object({ prompt_id: string() });
object({ type: _enum([
	"tag",
	"model",
	"custom_node"
]).optional() });
object({ username: string() });
object({ username: string() });
object({ username: string() });
object({
	cursor: string().optional(),
	limit: int().gte(1).lte(100).optional().default(20),
	search: string().optional(),
	tag: string().optional(),
	username: string().optional(),
	detail: boolean().optional().default(false),
	status: array(zHubWorkflowStatus).optional()
});
object({ share_id: string() });
_void();
object({ share_id: string() });
object({ status: array(zHubWorkflowStatus).optional() });
array(zHubWorkflowTemplateEntry);
record(string(), unknown());
object({ "X-Comfy-Project-ID": string().optional() });
object({ token: string() });
object({ job_id: string() });
object({ job_id: string() });
object({ job_id: uuid() });
object({ "X-Comfy-Project-ID": string().optional() });
object({
	status: string().optional(),
	workflow_id: string().optional(),
	output_type: _enum([
		"image",
		"video",
		"audio",
		"3d"
	]).optional(),
	sort_by: _enum(["create_time", "execution_time"]).optional().default("create_time"),
	sort_order: _enum(["asc", "desc"]).optional().default("desc"),
	after: string().optional(),
	offset: int().gte(0).optional().default(0),
	limit: int().gte(1).lte(1e3).optional().default(100),
	capped_total: boolean().optional().default(true)
});
object({ job_id: uuid() });
_void();
object({ job_id: uuid() });
object({ short_link: _enum(["ephemeral_tool_chain", "default"]).optional() });
object({ job_id: uuid() });
object({
	limit: int().gte(1).lte(500).optional().default(20),
	offset: int().gte(0).optional().default(0)
});
object({ job_id: uuid() });
object({ folder: string() });
record(string(), unknown());
object({ "X-Comfy-Project-ID": string().optional() });
object({ include_user_models: boolean().optional().default(false) });
record(string(), zNodeInfo);
object({ node_class: string() });
object({ id: string() });
object({ id: string() });
object({ id: string() });
object({ id: string() });
object({
	id: string(),
	userId: string()
});
_void();
object({
	id: string(),
	userId: string()
});
object({ "X-Comfy-Project-ID": string().optional() });
object({
	"X-Comfy-Project-ID": string().optional(),
	"Comfy-Loaded-Release": string().optional()
});
object({ prompt_id: string() });
object({ "X-Comfy-Project-ID": string().optional() });
object({ "X-Comfy-Project-ID": string().optional() });
object({ "X-Comfy-Project-ID": string().optional() });
object({ id: uuid() });
_void();
object({ id: uuid() });
object({ id: uuid() });
record(string(), unknown());
record(string(), unknown());
record(string(), unknown());
object({ id: string() });
object({ value: unknown().optional() });
unknown();
object({ id: string() });
object({ value: unknown().optional() });
object({
	prefix: string().optional(),
	limit: int().gte(1).lte(1e3).optional().default(100),
	offset: int().gte(0).optional().default(0),
	order: _enum(["count_desc", "name_asc"]).optional().default("count_desc"),
	include_zero: boolean().optional().default(false),
	include_public: boolean().optional().default(false)
});
object({
	task_name: string().optional(),
	idempotency_key: string().optional(),
	status: string().optional(),
	created_after: datetime().optional(),
	created_before: datetime().optional(),
	sort_order: _enum(["asc", "desc"]).optional().default("desc"),
	offset: int().gte(0).optional().default(0),
	limit: int().gte(1).lte(100).optional().default(20)
});
object({ task_id: uuid() });
_void();
object({ task_id: uuid() });
object({
	image: string(),
	overwrite: string().optional(),
	subfolder: string().optional(),
	type: string().optional()
});
object({ "X-Comfy-Project-ID": string().optional() });
/**
* Image uploaded successfully
*/
var zUploadImageResponse = object({
	name: string().optional(),
	subfolder: string().optional(),
	type: string().optional()
});
object({
	image: string(),
	original_ref: string()
});
object({ "X-Comfy-Project-ID": string().optional() });
object({
	name: string().optional(),
	subfolder: string().optional(),
	type: string().optional()
});
string();
object({ upload_id: string() });
union([zInputUploadResponse, zWorkflowResponse]);
object({
	dir: string().optional(),
	recurse: boolean().optional().default(false),
	split: boolean().optional().default(false),
	full_info: boolean().optional().default(false)
});
object({ file: string() });
_void();
object({ file: string() });
string();
string();
object({ file: string() });
object({
	overwrite: _enum(["true", "false"]).optional().default("true"),
	full_info: _enum(["true", "false"]).optional().default("false")
});
object({
	file: string(),
	dest: string()
});
object({ overwrite: _enum(["true", "false"]).optional().default("true") });
object({ file: string() });
_void();
object({ file: string() });
object({ file: string() });
object({
	migrated: boolean(),
	storage: string()
});
object({ ids: string().min(1).max(13e3) });
object({
	kind: array(_enum([
		"save",
		"publish",
		"discard",
		"revert"
	])).max(4).optional(),
	actor_uid: string().min(1).max(200).optional(),
	type: array(_enum([
		"model",
		"workflow",
		"app"
	])).max(3).optional(),
	since: datetime().optional(),
	until: datetime().optional(),
	limit: int().gte(1).lte(100).optional().default(50),
	cursor: string().max(256).optional()
});
object({ "X-Comfy-Catalog-Authority": string().optional() });
object({
	kind: _enum([
		"MODEL",
		"WORKFLOW",
		"APP"
	]),
	limit: int().gte(1).lte(24).optional().default(24),
	cursor: string().max(4096).optional(),
	locale: _enum([
		"en",
		"zh-CN",
		"ja",
		"zh-TW",
		"ko",
		"es",
		"pt-BR",
		"ru",
		"fr",
		"tr",
		"ar"
	]).optional().default("en"),
	q: string().max(300).optional(),
	sort: _enum([
		"popular",
		"name",
		"newest",
		"priceAsc",
		"priceDesc"
	]).optional().default("popular"),
	category: array(string().max(200)).max(30).optional(),
	model: array(string().max(200)).max(30).optional(),
	use: array(string().max(200)).max(30).optional(),
	modality: array(string().max(200)).max(30).optional(),
	provider: array(string().max(200)).max(30).optional(),
	capability: array(string().max(200)).max(30).optional(),
	author: string().min(1).max(30).optional()
});
object({
	limit: int().gte(1).lte(100).optional().default(24),
	cursor: string().max(200).optional()
});
object({ username: string().min(1).max(30) });
object({
	expected_draft_rev: bigint().gte(BigInt(1)).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	items: array(zCccjson).min(1).max(100)
});
object({ "Idempotency-Key": string().min(1).max(200) });
array(zCccjson);
object({
	"Idempotency-Key": string().min(1).max(200),
	Prefer: _enum(["return=minimal"]).optional()
});
object({ "Idempotency-Key": string().min(1).max(200) });
object({
	expected_draft_rev: bigint().gte(BigInt(1)).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	expected_revision_uid: uuid()
});
object({ "Idempotency-Key": string().min(1).max(200) });
object({ uid: uuid() });
object({ uid: uuid() });
object({ "Idempotency-Key": string().min(1).max(200) });
object({ uid: uuid() });
object({
	expected_draft_rev: bigint().gte(BigInt(1)).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	expected_revision_uid: uuid(),
	source_revision_uid: uuid()
});
object({ "Idempotency-Key": string().min(1).max(200) });
object({ uid: uuid() });
intersection(unknown(), object({
	change_id: string().min(1).max(128).regex(/^[A-Za-z0-9][A-Za-z0-9._-]*$/).optional(),
	expected_draft_rev: int().gte(1),
	file: string().optional(),
	name: string().min(1).max(500),
	originating_entity_uid: uuid(),
	role: string().min(1).max(500),
	upload_token: string().min(1).max(8192).optional()
}));
object({ "Idempotency-Key": string().min(1).max(200) });
object({ "Idempotency-Key": string().min(1).max(200) });
object({ uid: uuid() });
intersection(unknown(), object({
	change_id: string().min(1).max(128).regex(/^[A-Za-z0-9][A-Za-z0-9._-]*$/).optional(),
	expected_draft_rev: int().gte(1),
	expected_revision_uid: uuid(),
	file: string().optional(),
	name: string().min(1).max(500),
	upload_token: string().min(1).max(8192).optional()
}));
object({ "Idempotency-Key": string().min(1).max(200) });
object({ uid: uuid() });
object({ "Idempotency-Key": string().min(1).max(200) });
object({
	representation: _enum([
		"page",
		"selection",
		"detail",
		"publication"
	]).optional(),
	limit: int().gte(1).lte(100).optional().default(50),
	cursor: string().max(2048).optional(),
	sort: _enum(["name", "latest"]).optional().default("name"),
	change: _enum(["new", "updates"]).optional(),
	uid: uuid().optional(),
	search: string().max(300).optional(),
	author_uid: string().min(1).optional(),
	saved_by: string().min(1).optional(),
	change_id: string().min(1).max(128).regex(/^[A-Za-z0-9][A-Za-z0-9._-]*$/).optional(),
	tags: array(string().min(1).max(200)).max(30).optional(),
	types: array(_enum([
		"model",
		"workflow",
		"app",
		"media",
		"template_set"
	])).max(5).optional(),
	statuses: array(_enum([
		"NEW",
		"APPROVED",
		"DEFERRED",
		"DELETED"
	])).max(4).optional()
});
object({ "Idempotency-Key": string().min(1).max(200) });
object({ "X-Comfy-Catalog-Authority": string().optional() });
object({
	q: string().max(300).optional(),
	slug: string().optional(),
	kind: _enum([
		"MODEL",
		"WORKFLOW",
		"APP"
	]).optional(),
	type: _enum([
		"model",
		"workflow",
		"app",
		"template_set"
	]).optional(),
	surface: _enum([
		"hub",
		"cloud_templates",
		"local_templates",
		"desktop_starters",
		"nvidia_performance_tests"
	]).optional(),
	tag: string().max(200).optional(),
	use_case: string().max(200).optional(),
	sort: _enum(["sort_order", "title"]).optional().default("sort_order"),
	limit: int().gte(1).lte(100).optional().default(20),
	cursor: string().max(4096).optional(),
	workflow_slug: string().min(1).max(300).optional()
});
object({ "X-Comfy-Catalog-Authority": string().optional() });
object({ uid: string() });
object({ uid: uuid() });
object({
	limit: int().gte(1).lte(100).optional().default(20),
	cursor: string().max(256).optional()
});
object({
	source: string().max(20),
	id: string().max(500)
});
object({
	uid: uuid(),
	version: uuid()
});
string();
object({
	uid: uuid(),
	version: uuid()
});
object({ "X-Comfy-Catalog-Authority": string().optional() });
object({ locale: _enum([
	"en",
	"zh-CN",
	"ja",
	"zh-TW",
	"ko",
	"es",
	"pt-BR",
	"ru",
	"fr",
	"tr",
	"ar"
]).optional().default("en") });
object({
	types: array(_enum([
		"model",
		"workflow",
		"app"
	])).max(3).optional(),
	q: string().max(300).optional(),
	status: array(_enum([
		"not_live",
		"unpublished",
		"live",
		"scheduled",
		"hidden",
		"removed"
	])).max(6).optional(),
	saved_by: string().min(1).max(200).optional(),
	enabled: boolean().optional(),
	template: boolean().optional(),
	uid: array(uuid()).max(100).optional(),
	missing: array(_enum(["cover"])).max(1).optional(),
	state: array(_enum([
		"draft",
		"published",
		"changes"
	])).max(3).optional(),
	surface: array(_enum([
		"hub",
		"cloud_templates",
		"local_templates",
		"desktop_starters",
		"nvidia_performance_tests",
		"none"
	])).max(6).optional(),
	audience: array(_enum(["public", "team"])).max(2).optional(),
	created_by: string().min(1).max(200).optional(),
	sort: _enum(["saved_desc", "title_asc"]).optional().default("saved_desc"),
	limit: int().gte(1).lte(100).optional().default(50),
	cursor: string().max(2048).optional()
});
object({ items: array(zCccStaffPermissions) });
object({ account_id: string().min(1).max(128) });
object({ expected_version: bigint().gte(BigInt(1)).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }) });
_void();
object({
	can_edit: boolean(),
	can_manage_users: boolean(),
	can_publish: boolean(),
	can_transfer: boolean(),
	expected_version: bigint().gte(BigInt(0)).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" })
});
object({ account_id: string().min(1).max(128) });
object({ email: email().max(254) });
object({
	account_id: string().min(1).max(128),
	display_name: string().max(200).optional()
});
object({
	rev: int().gte(1),
	uid: uuid(),
	version: uuid()
});
string();
object({
	rev: int().gte(1),
	uid: uuid(),
	version: uuid()
});
object({ name: string().min(1).max(100) });
object({ "Idempotency-Key": string().min(1).max(200) });
object({ name: string().min(1).max(100) });
object({
	expected_version: string().min(1),
	media_uid: uuid(),
	media_version: uuid()
});
object({ "Idempotency-Key": string().min(1).max(200) });
object({ name: string().min(1).max(100) });
object({
	as_of: datetime(),
	next_visibility_at: datetime().nullable(),
	revision_id: bigint().gte(BigInt(1)).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	token: string().regex(/^[0-9a-f]{64}$/),
	valid_until: datetime()
});
object({
	rev: bigint().gte(BigInt(1)).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	uid: uuid()
});
object({ "X-Comfy-Catalog-Authority": string().optional() });
object({
	path: _enum([
		"/hub/models/",
		"/hub/workflows/",
		"/hub/apps/"
	]),
	locale: _enum([
		"en",
		"zh-CN",
		"ja",
		"zh-TW",
		"ko",
		"es",
		"pt-BR",
		"ru",
		"fr",
		"tr",
		"ar"
	]).optional().default("en"),
	revision_id: bigint().gte(BigInt(1)).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }).optional(),
	shape: _enum(["shelves"]).optional()
});
object({
	revision_id: bigint().min(BigInt("-9223372036854775808"), { error: "Invalid value: Expected int64 to be >= -9223372036854775808" }).max(BigInt("9223372036854775807"), { error: "Invalid value: Expected int64 to be <= 9223372036854775807" }),
	uids: array(uuid()).max(2e5)
});
object({
	type: _enum([
		"model",
		"workflow",
		"app",
		"template_set",
		"media"
	]),
	schema_version: int().gte(1)
});
object({ surface_rules: boolean().optional().default(false) });
object({ "X-Comfy-Catalog-Authority": string().optional() });
object({
	kind: _enum(["WORKFLOW", "APP"]),
	locale: _enum([
		"en",
		"zh-CN",
		"ja",
		"zh-TW",
		"ko",
		"es",
		"pt-BR",
		"ru",
		"fr",
		"tr",
		"ar"
	]).optional().default("en")
});
object({
	limit: int().gte(1).lte(100).optional().default(100),
	cursor: string().min(1).max(2048).optional()
});
object({
	uid: uuid(),
	version: uuid()
});
string();
object({
	view: _enum(["LIVE", "DRAFT"]).optional().default("DRAFT"),
	now: datetime().optional()
});
object({
	"Comfy-Usage-Source": string().max(64).optional(),
	"If-None-Match": string().max(512).optional()
});
var zListCatalogTemplatesQuery = object({
	surface: _enum(["cloud_templates", "local_templates"]),
	view: _enum(["page", "full"]).optional().default("page"),
	locale: _enum([
		"en",
		"zh",
		"zh-TW",
		"ru",
		"ja",
		"ko",
		"fr",
		"es",
		"ar",
		"tr",
		"pt-BR",
		"fa",
		"he",
		"it"
	]).optional().default("en"),
	comfyui_version: string().max(32).regex(/^(0|[1-9][0-9]{0,8})\.(0|[1-9][0-9]{0,8})\.(0|[1-9][0-9]{0,8})$/).optional(),
	distribution: array(_enum([
		"local",
		"desktop",
		"mac",
		"windows"
	])).max(4).optional(),
	q: string().max(200).optional(),
	category: string().max(300).optional(),
	model: array(string().max(300)).max(20).optional(),
	tag: array(string().max(300)).max(20).optional(),
	runs_on: array(string().max(300)).max(20).optional(),
	media_type: array(string().max(32)).max(20).optional(),
	name: array(string().max(200)).max(50).optional(),
	is_app: boolean().optional(),
	sort: _enum([
		"default",
		"recommended",
		"popular",
		"newest",
		"alphabetical",
		"size",
		"relevance"
	]).optional(),
	limit: int().gte(1).lte(100).optional().default(24),
	cursor: string().max(2048).optional()
});
union([zCatalogTemplatesFullList, zCatalogTemplatesPage]);
object({
	"Comfy-Usage-Source": string().max(64).optional(),
	"If-None-Match": string().max(512).optional()
});
object({
	surface: _enum(["cloud_templates", "local_templates"]),
	view: _enum(["page", "full"]).optional().default("page"),
	locale: _enum([
		"en",
		"zh",
		"zh-TW",
		"ru",
		"ja",
		"ko",
		"fr",
		"es",
		"ar",
		"tr",
		"pt-BR",
		"fa",
		"he",
		"it"
	]).optional().default("en"),
	comfyui_version: string().max(32).regex(/^(0|[1-9][0-9]{0,8})\.(0|[1-9][0-9]{0,8})\.(0|[1-9][0-9]{0,8})$/).optional(),
	distribution: array(_enum([
		"local",
		"desktop",
		"mac",
		"windows"
	])).max(4).optional(),
	q: string().max(200).optional(),
	category: string().max(300).optional(),
	model: array(string().max(300)).max(20).optional(),
	tag: array(string().max(300)).max(20).optional(),
	runs_on: array(string().max(300)).max(20).optional(),
	media_type: array(string().max(32)).max(20).optional(),
	name: array(string().max(200)).max(50).optional(),
	is_app: boolean().optional(),
	sort: _enum([
		"default",
		"recommended",
		"popular",
		"newest",
		"alphabetical",
		"size",
		"relevance"
	]).optional(),
	limit: int().gte(1).lte(100).optional().default(24),
	cursor: string().max(2048).optional()
});
object({
	filename: string(),
	workspace_id: string().optional()
});
object({ source: object({
	duration: number(),
	fps: number(),
	frames: int(),
	size: tuple([int(), int()])
}) });
object({
	filename: string(),
	type: string().optional(),
	subfolder: string().optional(),
	channel: string().optional(),
	res: int().gte(64).lte(1024).optional(),
	workspace_id: string().optional()
});
string();
object({
	filename: string(),
	type: string().optional(),
	subfolder: string().optional(),
	channel: string().optional(),
	res: int().gte(64).lte(1024).optional(),
	workspace_id: string().optional()
});
string();
object({
	filename: string(),
	subfolder: string().optional(),
	type: string().optional(),
	fullpath: string().optional(),
	format: string().optional(),
	frame_rate: int().optional(),
	workflow: string().optional(),
	timestamp: int().optional(),
	channel: string().optional(),
	res: int().gte(64).lte(1024).optional(),
	redirect: string().optional(),
	workspace_id: string().optional()
});
object({ folder_name: string() });
object({
	filename: string(),
	channel: string().optional(),
	res: int().gte(64).lte(1024).optional(),
	workspace_id: string().optional()
});
string();
record(string(), unknown());
object({ "X-Comfy-Project-ID": string().optional() });
object({
	limit: int().lte(100).optional().default(20),
	offset: int().optional().default(0),
	name: string().optional(),
	default_view: _enum(["workflow", "app"]).optional(),
	sort: _enum([
		"create_time",
		"update_time",
		"name"
	]).optional().default("create_time"),
	order: _enum(["asc", "desc"]).optional().default("desc")
});
object({ "X-Comfy-Project-ID": string().optional() });
object({ workflow_id: string() });
_void();
object({ workflow_id: string() });
object({ workflow_id: string() });
object({ workflow_id: string() });
object({ "X-Comfy-Project-ID": string().optional() });
object({ workflow_id: string() });
object({ workflow_id: string() });
object({ workflow_id: string() });
object({ share_id: string() });
object({
	project_id: string().optional(),
	after: string().optional(),
	limit: int().gte(1).lte(100).optional().default(50)
});
object({ include_revoked: boolean().optional().default(false) });
object({ id: uuid() });
_void();
object({ inviteId: string() });
_void();
object({ inviteId: string() });
_void();
object({
	offset: int().gte(0).optional().default(0),
	limit: int().gte(1).lte(100).optional().default(20)
});
object({ user_id: string().min(1) });
object({ userId: string() });
_void();
object({ userId: string() });
object({ userId: string() });
object({ userId: string() });
object({ id: string() });
_void();
object({ id: string() });
object({ id: string() });
object({ id: string() });
_void();
object({ id: string() });
_void();
object({ id: string() });
object({ follow: _enum(["workspace"]).optional() });
_void();
object({ "X-Comfy-Project-ID": string().optional() });
object({ id: string() });
_void();
object({ "X-Comfy-Project-ID": string().optional() });
object({ id: string() });
object({ id: string() });
object({
	started_deployment_id: array(string()).optional(),
	refused_deployment_id: array(string()).optional()
});
object({
	id: string(),
	deployment_id: string()
});
object({
	id: string(),
	deployment_id: string()
});
object({
	id: string(),
	deployment_id: string(),
	blob_id: string()
});
object({
	id: string(),
	deployment_id: string(),
	blob_id: string()
});
object({
	id: string(),
	deployment_id: string()
});
object({
	id: string(),
	deployment_id: string()
});
object({
	id: string(),
	deployment_id: string(),
	model_id: string()
});
object({
	id: string(),
	deployment_id: string()
});
object({ id: string() });
object({ path: string() });
object({ file: string() });
string();
object({
	"X-Comfy-Replay-Support-Secret": string(),
	"X-Comfy-Workspace-ID": string(),
	"X-Comfy-Replay-Requester": string(),
	"X-Comfy-Replay-Reason": string()
});
object({ id: uuid() });
record(string(), unknown());
record(string(), array(array(string())));
string();
object({
	entries: array(object({
		m: string().optional(),
		t: number().optional()
	})).optional(),
	size: object({
		cols: int().optional(),
		rows: int().optional()
	}).optional()
});
object({
	clientId: string(),
	enabled: boolean()
});
object({ path: string() });
object({
	response_type: string().optional(),
	client_id: string().optional(),
	redirect_uri: string().optional(),
	scope: string().optional(),
	state: string().optional(),
	code_challenge: string().optional(),
	code_challenge_method: string().optional(),
	resource: string().optional(),
	oauth_request_id: string().optional()
});
object({
	csrf_token: string(),
	decision: _enum(["allow", "deny"]),
	oauth_request_id: uuid(),
	workspace_id: string()
});
object({
	client_id: string(),
	client_secret: string().optional(),
	token: string(),
	token_type_hint: string().optional()
});
object({
	client_id: string(),
	client_secret: string().optional(),
	code: string().optional(),
	code_verifier: string().optional(),
	grant_type: _enum(["authorization_code", "refresh_token"]),
	redirect_uri: string().optional(),
	refresh_token: string().optional(),
	scope: string().optional()
});
object({ path: string() });
object({
	filename: string(),
	channel: string().optional(),
	res: int().gte(64).lte(1024).optional(),
	workspace_id: string().optional()
});
string();
object({
	token: string().optional(),
	workspace_id: string().optional(),
	clientId: string().optional()
});
// packages/graph-model/src/widgets.ts
var CONFIG = Symbol();
var GET_CONFIG = Symbol();
function isWidgetValue(value) {
	if (value == null) return true;
	if (typeof value === "string") return true;
	if (typeof value === "number") return true;
	if (typeof value === "boolean") return true;
	return typeof value === "object";
}
// packages/graph-model/src/linkId.ts
function toLinkId(value) {
	return value;
}
function parseLinkId(value) {
	const id = Number(value);
	return Number.isSafeInteger(id) && String(id) === value ? toLinkId(id) : void 0;
}
function digitsAtMost(max) {
	return [...max.split("").flatMap((digit, index) => {
		const lowest = index === 0 ? 1 : 0;
		const value = Number(digit);
		if (value <= lowest) return [];
		const rest = max.length - index - 1;
		return [`${max.slice(0, index)}[${lowest}-${value - 1}][0-9]{${rest}}`];
	}), max];
}
var MAX_LINK_ID = String(Number.MAX_SAFE_INTEGER);
/** The strings `parseLinkId` accepts, as an RE2-safe pattern. */
var canonicalLinkIdPattern = new RegExp(`^(?:0|-?(?:[1-9][0-9]{0,${MAX_LINK_ID.length - 2}}|${digitsAtMost(MAX_LINK_ID).join("|")}))$`);
// packages/graph-model/src/rerouteId.ts
function toRerouteId(value) {
	return value;
}
// packages/graph-model/src/workflowSchema.ts
var zRendererType = _enum([
	"LG",
	"Vue",
	"Vue-corrected"
]);
var zNodeId = union([number().int(), string()]);
var zNodeInputName = string();
var PARSE_INT_SPACES = [
	9,
	11,
	12,
	32,
	160,
	5760,
	8192,
	8193,
	8194,
	8195,
	8196,
	8197,
	8198,
	8199,
	8200,
	8201,
	8202,
	8239,
	8287,
	12288,
	65279
].map((codePoint) => String.fromCodePoint(codePoint)).join("");
var parseIntPrefixPattern = new RegExp(`^[\\n\\r${PARSE_INT_SPACES}]*[+-]?(?:0[xX][0-9a-fA-F]|0(?:[^xX]|$)|[1-9])`);
var zSlotIndex = union([number().int(), string().regex(parseIntPrefixPattern, "Invalid number").transform((val) => parseInt(val)).refine((val) => !isNaN(val), { message: "Invalid number" })]);
var zDataType = union([
	string(),
	array(string()),
	number()
]);
var zVector2 = union([object({
	0: number(),
	1: number()
}).passthrough().transform((v) => [v[0], v[1]]), tuple([number(), number()])]);
var zModelFile = object({
	name: string(),
	url: string().url(),
	hash: string().optional(),
	hash_type: string().optional(),
	directory: string()
});
/**
* A node's declared model entry. Only `name` is required - the shape a
* workflow must declare to pass validation is `zModelFile`, and a workflow
* that failed it still loads.
*/
var zDeclaredModelFile = object({
	name: string(),
	url: string().optional(),
	hash: string().optional(),
	hash_type: string().optional(),
	directory: string().optional()
});
var zGraphState = object({
	lastGroupId: number(),
	lastNodeId: number(),
	lastLinkId: number(),
	lastRerouteId: number()
}).passthrough();
var zComfyLink = tuple([
	number(),
	zNodeId,
	zSlotIndex,
	zNodeId,
	zSlotIndex,
	zDataType
]);
/** Extension to 0.4 schema (links as arrays): parent reroute ID */
var zComfyLinkExtension = object({
	id: number(),
	parentId: number()
}).passthrough();
var zLinkPresentationFields = {
	hidden: boolean().optional(),
	label: string().optional()
};
var zComfyLinkPresentation = object(zLinkPresentationFields).passthrough();
var zComfyLinkObject = object({
	id: number(),
	origin_id: zNodeId,
	origin_slot: zSlotIndex,
	target_id: zNodeId,
	target_slot: zSlotIndex,
	type: zDataType,
	parentId: number().optional(),
	...zLinkPresentationFields
}).passthrough();
var zReroute = object({
	id: number(),
	parentId: number().optional(),
	pos: zVector2,
	linkIds: array(number()).nullish(),
	floating: object({ slotType: _enum(["input", "output"]) }).optional()
}).passthrough();
var zNodeOutput = object({
	name: string(),
	type: zDataType,
	links: array(number()).nullable().optional(),
	slot_index: zSlotIndex.optional()
}).passthrough();
var zNodeInput = object({
	name: zNodeInputName,
	type: zDataType,
	link: number().nullable().optional(),
	slot_index: zSlotIndex.optional()
}).passthrough();
var zFlags = object({
	collapsed: boolean().optional(),
	pinned: boolean().optional(),
	allow_interaction: boolean().optional(),
	horizontal: boolean().optional(),
	skip_repeated_outputs: boolean().optional(),
	fullResolutionPreview: boolean().optional()
}).passthrough();
var repoLikeIdPattern = /^[a-zA-Z0-9](?:[a-zA-Z0-9._-]*[a-zA-Z0-9])?$/;
var githubUsernamePattern = /^(?!-)(?!.*--)[a-zA-Z0-9-]+(?<!-)$/;
var gitHashPattern = /^[0-9a-fA-F]{4,40}$/;
var semverPattern = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-([\da-z-]+(?:\.[\da-z-]+)*))?(?:\+([\da-z-]+(?:\.[\da-z-]+)*))?$/;
var zRepoLikeId = string().min(1).max(100).regex(repoLikeIdPattern, { message: "ID can only contain ASCII letters, digits, '_', '-', and '.'" }).refine((id) => !/^[_\-.]|[_\-.]$/.test(id), { message: "ID must not start or end with '_', '-', or '.'" });
var zCnrId = zRepoLikeId;
var zGithubRepoName = zRepoLikeId;
var zGithubUsername = string().min(1).max(39).regex(githubUsernamePattern, "Invalid GitHub username/org");
var zAuxId = string().regex(/^[^/]{1,39}\/[^/]{1,100}$/, "Invalid aux_id length").regex(/^[a-zA-Z0-9]+(?:-[a-zA-Z0-9]+)*\/[a-zA-Z0-9](?:[a-zA-Z0-9._-]*[a-zA-Z0-9])?$/, "Invalid format. Must be 'github-user/repo-name'").transform((id) => id.split("/")).refine(([username, repo]) => zGithubUsername.safeParse(username).success && zGithubRepoName.safeParse(repo).success, "Invalid aux_id: Must be valid 'github-username/github-repo-name'").transform(([username, repo]) => `${username}/${repo}`);
var zGitHash = string().superRefine((val, ctx) => {
	if (!gitHashPattern.test(val)) ctx.addIssue({
		code: ZodIssueCode.custom,
		message: `Node pack version has invalid Git commit hash: "${val}"`
	});
});
var zSemVer = string().superRefine((val, ctx) => {
	if (!semverPattern.test(val)) ctx.addIssue({
		code: ZodIssueCode.custom,
		message: `Node pack version has invalid semantic version: "${val}"`
	});
});
var versionInputPattern = new RegExp(`^v?(?:${semverPattern.source.slice(1, -1)}|${gitHashPattern.source.slice(1, -1)})$`);
var zVersion = union([string().regex(versionInputPattern, "Invalid node pack version").transform((ver) => ver.replace(/^v/, "")).pipe(union([zSemVer, zGitHash])), literal("unknown")]);
var zNodeProperty = union([
	string(),
	number(),
	boolean(),
	_null(),
	record(string(), unknown()),
	array(unknown())
]);
var zProperties = object({
	["Node name for S&R"]: string().optional(),
	cnr_id: zCnrId.optional(),
	aux_id: zAuxId.optional(),
	ver: zVersion.optional(),
	models: array(zModelFile).optional()
}).catchall(zNodeProperty.optional());
var zWidgetValue = custom(isWidgetValue);
var zWidgetValues = union([array(zWidgetValue), record(string(), zWidgetValue)]);
var MAX_CLIPBOARD_WIDGET_VALUES = 1e4;
function hasSupportedClipboardWidgetValuesLength(values) {
	if (!values || Array.isArray(values)) return true;
	return typeof values.length !== "number" || values.length <= MAX_CLIPBOARD_WIDGET_VALUES;
}
function isArrayLikeLength(value) {
	return typeof value === "number" && Number.isSafeInteger(value) && value >= 0;
}
function normalizeClipboardWidgetValues(values) {
	if (!values || Array.isArray(values)) return values;
	const length = values.length;
	if (!isArrayLikeLength(length)) return [];
	const normalized = [];
	normalized.length = length;
	for (const [key, value] of Object.entries(values)) {
		const index = Number(key);
		if (Number.isInteger(index) && index >= 0 && index < length) normalized[index] = value;
	}
	return normalized;
}
function normalizeClipboardNodeWidgets(node) {
	const values = node.widgets_values;
	if (values && !Array.isArray(values) && typeof values.length !== "number") return {
		...node,
		widgets_values: values,
		widgets_values_named: { ...values }
	};
	return {
		...node,
		widgets_values: normalizeClipboardWidgetValues(values)
	};
}
var zComfyNode = object({
	id: zNodeId,
	type: string(),
	pos: zVector2,
	size: zVector2,
	flags: zFlags,
	order: number(),
	mode: number(),
	inputs: array(zNodeInput).optional(),
	outputs: array(zNodeOutput).optional(),
	properties: zProperties,
	widgets_values: zWidgetValues.optional(),
	color: string().optional(),
	bgcolor: string().optional()
}).passthrough();
var zSubgraphIO = zNodeInput.extend({
	/** Slot ID (internal; never changes once instantiated). */
	id: guid(),
	/** The data type this slot uses. Unlike nodes, this does not support legacy numeric types. */
	type: string(),
	/** Links connected to this slot, or `undefined` if not connected. An output slot should only ever have one link. */
	linkIds: array(number()).optional()
});
var zSubgraphInstance = object({
	id: zNodeId,
	type: guid(),
	pos: zVector2,
	size: zVector2,
	flags: zFlags,
	order: number(),
	mode: number(),
	inputs: array(zSubgraphIO).optional(),
	outputs: array(zSubgraphIO).optional(),
	widgets_values: zWidgetValues.optional(),
	color: string().optional(),
	bgcolor: string().optional()
}).passthrough();
var zGroup = object({
	id: number().optional(),
	title: string(),
	bounding: tuple([
		number(),
		number(),
		number(),
		number()
	]),
	color: string().optional(),
	font_size: number().optional(),
	locked: boolean().optional()
}).passthrough();
var zDS = object({
	scale: number(),
	offset: zVector2
}).passthrough();
var zConfig = object({
	links_ontop: boolean().optional(),
	align_to_grid: boolean().optional()
}).passthrough();
var zExtra = object({
	ds: zDS.optional(),
	frontendVersion: string().optional(),
	linkExtensions: array(zComfyLinkExtension).optional(),
	linkPresentation: record(string().regex(canonicalLinkIdPattern).refine((value) => parseLinkId(value) !== void 0, { message: "Expected a canonical integer link ID" }), zComfyLinkPresentation).optional(),
	reroutes: array(zReroute).optional(),
	workflowRendererVersion: zRendererType.optional(),
	BlueprintDescription: string().optional(),
	BlueprintSearchAliases: array(string()).optional(),
	linearMode: boolean().optional(),
	linearData: object({
		inputs: array(union([tuple([
			zNodeId,
			string(),
			object({ height: number().optional() }).passthrough()
		]), tuple([zNodeId, string()])])).optional(),
		outputs: array(zNodeId).optional()
	}).optional()
}).passthrough();
var zGraphDefinitions = object({ subgraphs: lazy(() => array(zSubgraphDefinition)) });
var zBaseExportableGraph = object({
	/** Unique graph ID.  Automatically generated if not provided. */
	id: guid().optional(),
	revision: number().optional(),
	config: zConfig.optional().nullable(),
	/** Details of the appearance and location of subgraphs shown in this graph. Similar to */
	subgraphs: array(zSubgraphInstance).optional()
});
/** Schema version 0.4 */
var zComfyWorkflow = zBaseExportableGraph.extend({
	id: guid().optional(),
	revision: number().optional(),
	last_node_id: zNodeId,
	last_link_id: number(),
	nodes: array(zComfyNode),
	links: array(zComfyLink),
	floatingLinks: array(zComfyLinkObject).optional(),
	groups: array(zGroup).optional(),
	config: zConfig.optional().nullable(),
	extra: zExtra.optional().nullable(),
	version: number(),
	models: array(zModelFile).optional(),
	definitions: zGraphDefinitions.optional()
}).passthrough();
/** Schema version 1 */
var zComfyWorkflow1 = zBaseExportableGraph.extend({
	id: guid().optional(),
	revision: number().optional(),
	version: literal(1),
	config: zConfig.optional().nullable(),
	state: zGraphState,
	groups: array(zGroup).optional(),
	nodes: array(zComfyNode),
	links: array(zComfyLinkObject).optional(),
	floatingLinks: array(zComfyLinkObject).optional(),
	reroutes: array(zReroute).optional(),
	extra: zExtra.optional().nullable(),
	models: array(zModelFile).optional(),
	definitions: object({ subgraphs: lazy(() => array(zSubgraphDefinition)) }).optional()
}).passthrough();
var zExportedSubgraphIONode = object({
	id: zNodeId,
	bounding: tuple([
		number(),
		number(),
		number(),
		number()
	]),
	pinned: boolean().optional()
});
var zExposedWidget = object({
	id: string(),
	name: string()
});
/** A subgraph definition `worfklow.definitions.subgraphs` */
var zSubgraphDefinition = zComfyWorkflow1.extend({
	/** Unique graph ID.  Automatically generated if not provided. */
	id: guid(),
	revision: number(),
	name: string(),
	/** Optional description shown as tooltip when hovering over the subgraph node. */
	description: string().optional(),
	category: string().optional(),
	essentials_category: string().optional(),
	inputNode: zExportedSubgraphIONode,
	outputNode: zExportedSubgraphIONode,
	/** Ordered list of inputs to the subgraph itself. Similar to a reroute, with the input side in the graph, and the output side in the subgraph. */
	inputs: array(zSubgraphIO).optional(),
	/** Ordered list of outputs from the subgraph itself. Similar to a reroute, with the input side in the subgraph, and the output side in the graph. */
	outputs: array(zSubgraphIO).optional(),
	/** A list of node widgets displayed in the parent graph, on the subgraph object. */
	widgets: array(zExposedWidget).optional(),
	definitions: object({ subgraphs: lazy(() => zSubgraphDefinition.array()) }).optional()
}).passthrough();
var zRecord = object({}).passthrough();
/**
* The structure `LGraph.createSubgraphs` traverses without checking. A
* document-minted definition may omit every other field.
*/
var zSparseSubgraphDefinition = object({
	id: guid(),
	inputs: array(zSubgraphIO.pick({
		name: true,
		linkIds: true
	}).passthrough()).optional(),
	nodes: array(object({ inputs: array(zRecord).optional() }).passthrough()).optional(),
	links: array(zRecord).optional(),
	get definitions() {
		return object({ subgraphs: array(zSparseSubgraphDefinition).optional() }).passthrough().optional();
	}
}).passthrough();
var zClipboardNode = zComfyNode.extend({ properties: record(string(), zNodeProperty.optional()).default({}) }).refine((node) => hasSupportedClipboardWidgetValuesLength(node.widgets_values), {
	path: ["widgets_values"],
	message: "Clipboard widget values length is too large"
}).transform(normalizeClipboardNodeWidgets);
var zClipboardSubgraphInstance = zSubgraphInstance.refine((node) => hasSupportedClipboardWidgetValuesLength(node.widgets_values), {
	path: ["widgets_values"],
	message: "Clipboard widget values length is too large"
}).transform(normalizeClipboardNodeWidgets);
var zClipboardGroup = zGroup.transform((group) => ({
	...group,
	id: group.id ?? -1
}));
var zClipboardReroute = zReroute.transform((reroute) => ({
	...reroute,
	linkIds: reroute.linkIds ?? []
}));
var zClipboardSubgraphDefinition = zSubgraphDefinition.extend({
	groups: array(zClipboardGroup).optional(),
	nodes: array(zClipboardNode),
	reroutes: array(zClipboardReroute).optional(),
	subgraphs: array(zClipboardSubgraphInstance).optional(),
	definitions: object({ subgraphs: lazy(() => array(zClipboardSubgraphDefinition)) }).optional()
}).transform(({ config, extra, ...subgraph }) => {
	const normalizedExtra = extra ? {
		...extra,
		reroutes: extra.reroutes?.map((reroute) => ({
			...reroute,
			linkIds: reroute.linkIds ?? []
		})),
		linkExtensions: extra.linkExtensions?.map((link) => ({
			...link,
			id: toLinkId(link.id),
			parentId: toRerouteId(link.parentId)
		}))
	} : void 0;
	return {
		...subgraph,
		config: config ?? void 0,
		extra: normalizedExtra
	};
});
var zClipboardItems = object({
	nodes: array(zClipboardNode).optional(),
	groups: array(zClipboardGroup).optional(),
	reroutes: array(zClipboardReroute).optional(),
	links: array(zComfyLinkObject).optional(),
	subgraphs: array(zClipboardSubgraphDefinition).optional()
}).refine((items) => items.nodes !== void 0 || items.groups !== void 0 || items.reroutes !== void 0 || items.links !== void 0 || items.subgraphs !== void 0);
/**
* The minimum a node must carry for `LGraph.configure` to instantiate it:
* it calls `LiteGraph.createNode(type)` and assigns `id`.
*/
var zLegacyLoadableNode = object({
	id: zNodeId,
	type: string()
}).passthrough();
var zLegacyLoadableWorkflow = object({
	version: number(),
	nodes: array(zLegacyLoadableNode),
	links: array(unknown()).optional(),
	last_node_id: zNodeId.optional(),
	last_link_id: number().optional()
}).passthrough();
var zWorkflowVersion = object({ version: number() });
async function validateComfyWorkflow(data, onError = console.warn) {
	const versionResult = zWorkflowVersion.safeParse(data);
	let result;
	if (!versionResult.success) {
		onError(`Workflow does not contain a valid version.  Zod error:\n${fromZodError(versionResult.error)}`);
		return null;
	} else if (versionResult.data.version === 1) result = await zComfyWorkflow1.safeParseAsync(data);
	else result = await zComfyWorkflow.safeParseAsync(data);
	if (result.success) return result.data;
	onError(`Invalid workflow against zod schema:\n${fromZodError(result.error)}`);
	return null;
}
/**
* API format workflow for direct API usage.
*/
var zNodeInputValue = union([any(), tuple([zNodeId, zSlotIndex])]);
var zNodePackMetadata = zProperties.pick({
	cnr_id: true,
	aux_id: true,
	ver: true
}).strip();
var zNodeData = object({
	inputs: record(zNodeInputName, zNodeInputValue),
	class_type: string(),
	_meta: zNodePackMetadata.extend({ title: string() }).optional()
});
var zComfyApiWorkflow = record(zNodeId, zNodeData);
// packages/api-client/src/resultItemTypeSchema.ts
var resultItemType = _enum([
	"input",
	"output",
	"temp"
]);
// packages/api-client/src/executionTypes.ts
var zResultItem = object({
	filename: string().optional(),
	subfolder: string().optional(),
	type: resultItemType.optional(),
	display_name: string().optional(),
	id: string().optional(),
	preview_id: string().optional()
});
var zOutputs = object({
	audio: array(zResultItem).optional(),
	images: array(zResultItem).optional(),
	video: array(zResultItem).optional(),
	animated: array(boolean()).optional(),
	text: union([string(), array(string())]).optional()
}).passthrough();
var zRelayedValidationError = zPromptOutputsSkippedNodeError.shape.errors.element;
var zRelayedValidationErrors = array(unknown()).catch([]).transform((errors) => errors.flatMap((error) => {
	const item = zRelayedValidationError.safeParse(error);
	return item.success ? [item.data] : [];
}));
var zRelayedNodeError = object({
	class_type: zPromptOutputsSkippedNodeError.shape.class_type.catch(""),
	dependent_outputs: zPromptOutputsSkippedNodeError.shape.dependent_outputs.catch([]),
	errors: zRelayedValidationErrors
}).catch({
	class_type: "",
	dependent_outputs: [],
	errors: []
});
/** Relayed `node_errors` with every node kept and each part outside the contract emptied. */
var zRelayedNodeErrors = record(string(), zRelayedNodeError);
var zTaskOutput = record(zNodeId, zOutputs);
// packages/graph-model/src/uuid.ts
/** Special-case zero-UUID, consisting entirely of zeros. Used as a default value. */
var zeroUuid = "00000000-0000-0000-0000-000000000000";
// packages/api-client/src/abortSignal.ts
function combineAbortSignals(signals) {
	if (typeof AbortSignal.any === "function") return AbortSignal.any([...signals]);
	const controller = new AbortController();
	const aborted = signals.find((signal) => signal.aborted);
	if (aborted) {
		controller.abort(aborted.reason);
		return controller.signal;
	}
	const listeners = [];
	for (const signal of signals) {
		const abort = () => {
			for (const listener of listeners) listener.signal.removeEventListener("abort", listener.abort);
			controller.abort(signal.reason);
		};
		listeners.push({
			signal,
			abort
		});
		signal.addEventListener("abort", abort, { once: true });
	}
	return controller.signal;
}
function createTimeoutSignal(milliseconds) {
	if (typeof AbortSignal.timeout === "function") return AbortSignal.timeout(milliseconds);
	const controller = new AbortController();
	setTimeout(() => controller.abort(new DOMException("The operation timed out.", "TimeoutError")), milliseconds);
	return controller.signal;
}
/** Native `signal.throwIfAborted()` is missing on Chrome < 100 and Safari < 15.4. */
function throwIfAborted(signal) {
	if (!signal?.aborted) return;
	throw signal.reason === void 0 ? new DOMException("This operation was aborted", "AbortError") : signal.reason;
}
/** Stops waiting on an operation whose underlying API does not accept a signal. */
function awaitWithAbort(operation, signal) {
	if (!signal) return operation;
	return new Promise((resolve, reject) => {
		const onAbort = () => reject(signal.reason ?? new DOMException("Aborted", "AbortError"));
		if (signal.aborted) onAbort();
		else signal.addEventListener("abort", onAbort, { once: true });
		operation.then(resolve, reject).finally(() => signal.removeEventListener("abort", onAbort));
	});
}
var clientFeatureFlags_default = {
	supports_preview_metadata: true,
	supports_manager_v4_ui: true,
	supports_progress_text_metadata: true
};
// packages/api-client/src/apiAuthProvider.ts
var anonymousApiAuthProvider = {
	waitForInitialization: async () => {},
	getAuthHeader: async () => null,
	getAuthToken: async () => void 0,
	shouldRetryOn401: async () => false,
	fetch: (input, init) => fetch(input, init)
};
// packages/api-client/src/authCredential.ts
var HEADER_CREDENTIAL = {
	Authorization: "bearer",
	"X-API-KEY": "api-key"
};
/** The credential kind an auth header carries; `none` when it carries neither. */
function authCredentialOf(header) {
	if (header === null) return "none";
	const headerKey = Object.keys(HEADER_CREDENTIAL).find((key) => key in header);
	return headerKey === void 0 ? "none" : HEADER_CREDENTIAL[headerKey];
}
/**
* Delivers a credential kind to a diagnostics callback without letting the
* callback affect the request: telemetry must fail open.
*/
function notifyAuthCredential(callback, credential) {
	try {
		callback?.(credential);
	} catch (error) {
		console.warn("onAuthCredential callback failed:", error);
	}
}
// packages/api-client/src/mediaRoute.ts
var MEDIA_ROUTE = /^(?:\/api)?\/(?:view|viewvideo|vhs\/viewvideo|vhs\/viewaudio|assets\/[^/?#]+\/content)(?:[?#]|$)/;
function isMediaRoute(route) {
	return MEDIA_ROUTE.test(route);
}
// packages/api-client/src/sessionMediaUrl.ts
/**
* Names the workspace on a media route, which an image or video tag loads
* without headers; absent means the personal workspace.
*/
function scopeMediaRoute(route, workspaceId) {
	if (!workspaceId || !isMediaRoute(route)) return route;
	const hashStart = route.indexOf("#");
	const path = hashStart === -1 ? route : route.slice(0, hashStart);
	const fragment = hashStart === -1 ? "" : route.slice(hashStart);
	if (/[?&]workspace_id=/.test(path)) return route;
	return `${path}${path.includes("?") ? "&" : "?"}workspace_id=${encodeURIComponent(workspaceId)}${fragment}`;
}
// packages/api-client/src/reconnectBackoff.ts
var BASE_DELAY_MS = 300;
var MAX_DELAY_MS = 3e4;
var JITTER_RATIO = .25;
function reconnectDelayMs(attempt) {
	if (attempt <= 0) return BASE_DELAY_MS;
	const baseDelayMs = Math.min(BASE_DELAY_MS * 2 ** attempt, MAX_DELAY_MS);
	const jitterMs = Math.floor(Math.random() * baseDelayMs * JITTER_RATIO);
	return Math.min(baseDelayMs + jitterMs, MAX_DELAY_MS);
}
// packages/api-client/src/socketReconnectDelay.ts
var FIXED_RECONNECT_DELAY_MS = 300;
var CLOUD_RECONNECT_WINDOW_MS = 1500;
/**
* Delay before reopening a closed socket; backs off exponentially while the
* socket keeps failing to open.
*/
function socketReconnectDelayMs({ isCloud, opened, failedConnects }, random = Math.random) {
	if (!opened) return reconnectDelayMs(failedConnects);
	if (!isCloud) return FIXED_RECONNECT_DELAY_MS;
	return random() * CLOUD_RECONNECT_WINDOW_MS;
}
function webSessionRequests() {}
// packages/api-client/src/apiTimeouts.ts
/**
* Response-HEADERS timeout for one `fetchApi` attempt — not the body. A 401
* remint clears this timer and arms a fresh one for the retry, so a single
* cloud request can spend it twice (`fetchWithUnifiedRemint`).
*/
var FETCH_RESPONSE_HEADERS_TIMEOUT_MS = 6e4;
// opennodes/shims/sentry-vue/index.ts
var addBreadcrumb = (..._args) => {};
var captureMessage = (..._args) => "";
// packages/api-client/src/fetchRouteTemplate.ts
var TELEMETRY_SAFE_ROUTE_GROUPS = /* @__PURE__ */ new Set([
	"assets",
	"billing",
	"customers",
	"default_workflow",
	"embeddings",
	"experiment",
	"extensions",
	"features",
	"files",
	"folder_paths",
	"free",
	"global_subgraphs",
	"history",
	"hub",
	"internal",
	"interrupt",
	"jobs",
	"logs",
	"models",
	"node_replacements",
	"object_info",
	"prompt",
	"providers",
	"queue",
	"secrets",
	"settings",
	"system_stats",
	"upload",
	"user",
	"userdata",
	"users",
	"video_metadata",
	"view",
	"view_metadata",
	"workflow_templates",
	"workflows",
	"workspace",
	"workspaces"
]);
/** A route reduced to its allowlisted group, safe to send to telemetry. */
function getFetchRouteTemplate(route) {
	const segments = (route.split(/[?#]/)[0] ?? "").split("/").filter(Boolean);
	const [routeGroup, ...resources] = segments[0] === "api" ? segments.slice(1) : segments;
	if (!routeGroup || !TELEMETRY_SAFE_ROUTE_GROUPS.has(routeGroup)) return "/other";
	return `/${routeGroup}${resources.length ? "/:resource" : ""}`;
}
// packages/api-client/src/retryPolicy.ts
var DEFAULT_RETRY_POLICY = {
	maxAttempts: 3,
	baseDelayMs: 500,
	maxDelayMs: 1e4,
	retryNonIdempotent: false,
	retrySignInRefusal: false
};
/** Sends once: for callers that already retry on their own backoff. */
var NO_RETRY_POLICY = {
	...DEFAULT_RETRY_POLICY,
	maxAttempts: 1
};
var RETRYABLE_STATUSES = /* @__PURE__ */ new Set([
	429,
	502,
	503,
	504
]);
var IDEMPOTENT_METHODS = /* @__PURE__ */ new Set([
	"GET",
	"HEAD",
	"OPTIONS"
]);
function isRetryableStatus(status) {
	return RETRYABLE_STATUSES.has(status);
}
function isIdempotentMethod(method) {
	return IDEMPOTENT_METHODS.has(method.toUpperCase());
}
function canRetryMethod(method, policy = DEFAULT_RETRY_POLICY) {
	return policy.retryNonIdempotent || isIdempotentMethod(method);
}
/** `policy`, also sending a write once more after a sign-in check refusal. */
function withSignInRefusalRetry(policy = DEFAULT_RETRY_POLICY) {
	return {
		...policy,
		retrySignInRefusal: true
	};
}
/** Whether a sign-in check refusal is the only answer that can resend `method`. */
function canRetrySignInRefusal(method, policy = DEFAULT_RETRY_POLICY) {
	return policy.retrySignInRefusal && !canRetryMethod(method, policy);
}
/** Milliseconds a `Retry-After` header asks for (delta-seconds or HTTP-date). */
function parseRetryAfterMs(value, now = Date.now()) {
	const trimmed = value?.trim();
	if (!trimmed) return void 0;
	if (/^\d+$/.test(trimmed)) return Number(trimmed) * 1e3;
	if (!/[a-z]/i.test(trimmed)) return void 0;
	const at = Date.parse(trimmed);
	return Number.isNaN(at) ? void 0 : Math.max(0, at - now);
}
var SIGN_IN_REFUSAL_MAX_SENDS = 2;
var SIGN_IN_REFUSAL_BODY_READ_MAX_MS = 1e3;
async function readBodyWithinCap(readBody) {
	const reading = new AbortController();
	try {
		return await Promise.race([readBody(reading.signal), sleep(SIGN_IN_REFUSAL_BODY_READ_MAX_MS, reading.signal)]);
	} finally {
		reading.abort();
	}
}
var SIGN_IN_CHECK_UNAVAILABLE_MESSAGE = "authentication service unavailable";
/**
* Whether a 503 is cloud's sign-in check refusing a request before any handler ran.
* The message match is temporary: BE-24676 replaces it with a marker from ingest.
*/
async function isSignInCheckRefusal({ status, readRetryAfter, readBody }) {
	if (status !== 503) return false;
	try {
		if (parseRetryAfterMs(readRetryAfter()) === void 0) return false;
		const body = await readBodyWithinCap(readBody);
		const parsed = typeof body === "string" ? JSON.parse(body) : body;
		return typeof parsed === "object" && parsed !== null && "message" in parsed && parsed.message === SIGN_IN_CHECK_UNAVAILABLE_MESSAGE;
	} catch {
		return false;
	}
}
/** Whether to send another attempt, and after how long. */
function nextRetry({ method, status, readRetryAfter, attempt, policy = DEFAULT_RETRY_POLICY, random = Math.random, now = Date.now, signInRefusal = false }) {
	const methodRetries = canRetryMethod(method, policy);
	const refusalRetries = signInRefusal && policy.retrySignInRefusal;
	if (!isRetryableStatus(status) || !(methodRetries || refusalRetries)) return {
		retry: false,
		reason: "not_retryable"
	};
	if (attempt >= (methodRetries ? policy.maxAttempts : Math.min(policy.maxAttempts, SIGN_IN_REFUSAL_MAX_SENDS))) return {
		retry: false,
		reason: "attempts_spent"
	};
	const retryAfterMs = parseRetryAfterMs(readRetryAfter(), now());
	if (retryAfterMs !== void 0 && retryAfterMs > policy.maxDelayMs) return {
		retry: false,
		reason: "retry_after_too_long"
	};
	const ceiling = Math.min(policy.maxDelayMs, policy.baseDelayMs * 2 ** (attempt - 1));
	const jittered = ceiling / 2 + random() * ceiling / 2;
	if (retryAfterMs === void 0) return {
		retry: true,
		delayMs: jittered
	};
	const spread = random() * ceiling / 2;
	return {
		retry: true,
		delayMs: Math.min(policy.maxDelayMs, Math.max(jittered, retryAfterMs + spread))
	};
}
/** The wait before resending a refused write, or `undefined` to send nothing more. */
async function signInRefusalDelayMs({ method, policy = DEFAULT_RETRY_POLICY, random, ...answer }) {
	if (!canRetrySignInRefusal(method, policy)) return void 0;
	const decision = nextRetry({
		method,
		status: answer.status,
		readRetryAfter: answer.readRetryAfter,
		attempt: 1,
		policy,
		random,
		signInRefusal: true
	});
	if (!decision.retry) return void 0;
	return await isSignInCheckRefusal(answer) ? decision.delayMs : void 0;
}
function sleep(ms, signal) {
	return new Promise((resolve, reject) => {
		if (signal?.aborted) {
			reject(signal.reason);
			return;
		}
		const onAbort = () => {
			clearTimeout(timer);
			reject(signal?.reason);
		};
		const timer = setTimeout(() => {
			signal?.removeEventListener("abort", onAbort);
			resolve();
		}, ms);
		signal?.addEventListener("abort", onAbort, { once: true });
	});
}
// packages/api-client/src/statusRetryTelemetry.ts
var abortEnd = (_a0, ..._aRest) => "answered";
var endForStop = (_a0, ..._aRest) => "answered";
var trackStatusRetry = (_a0, ..._aRest) => void 0;
// packages/api-client/src/fetchWithRetry.ts
function requestMethod(input, init) {
	return init.method ?? (input instanceof Request ? input.method : "GET");
}
function requestSignal(input, init) {
	return init.signal ?? (input instanceof Request ? input.signal : void 0);
}
function isReplayable(input, init) {
	return !(init.body instanceof ReadableStream) && !(input instanceof Request && input.bodyUsed);
}
async function fetchWriteAfterRefusal(input, init, method, options) {
	const { policy, fetchImpl = fetch, sleep: sleep$1 = sleep, random } = options;
	const replay = input instanceof Request && input.body !== null ? input.clone() : input;
	const first = await fetchImpl(input, init);
	const delayMs = await signInRefusalDelayMs({
		method,
		status: first.status,
		readRetryAfter: () => first.headers.get("Retry-After"),
		readBody: (signal) => new Response(first.clone().body?.pipeThrough(new TransformStream(), { signal })).json(),
		policy,
		random
	});
	if (delayMs === void 0) return first;
	const signal = requestSignal(input, init);
	await first.body?.cancel().catch(() => void 0);
	const settle = (end, attempts, finalStatus = first.status) => trackStatusRetry({
		transport: "fetch",
		method,
		url: () => input instanceof Request ? input.url : String(input),
		end,
		attempts,
		finalStatus,
		retryScheduled: true
	});
	try {
		await sleep$1(delayMs, signal);
	} catch (error) {
		settle(abortEnd(signal), 1);
		throw error;
	}
	let second;
	try {
		second = await fetchImpl(replay, init);
	} catch (error) {
		settle(abortEnd(signal), 2);
		throw error;
	}
	settle("answered", 2, second.status);
	return second;
}
/**
* `fetch` that retries retryable statuses on idempotent methods, honoring
* `Retry-After`; a policy may opt in a write the sign-in check refused.
*/
async function fetchWithRetry(input, init = {}, options = {}) {
	const { policy, fetchImpl = fetch, sleep: sleep$2 = sleep, random } = options;
	const method = requestMethod(input, init);
	if (canRetrySignInRefusal(method, policy) && isReplayable(input, init)) return fetchWriteAfterRefusal(input, init, method, options);
	if (!canRetryMethod(method, policy) || !isReplayable(input, init)) return fetchImpl(input, init);
	const signal = requestSignal(input, init);
	const template = input instanceof Request && input.body !== null ? input.clone() : void 0;
	let lastRetryStatus;
	const settle = (end, attempts, status) => trackStatusRetry({
		transport: "fetch",
		method,
		url: () => input instanceof Request ? input.url : String(input),
		end,
		attempts,
		finalStatus: status ?? lastRetryStatus,
		retryScheduled: lastRetryStatus !== void 0
	});
	for (let attempt = 1;; attempt++) {
		let response;
		try {
			response = await fetchImpl(template?.clone() ?? input, init);
		} catch (error) {
			settle(abortEnd(signal), attempt);
			throw error;
		}
		const decision = nextRetry({
			method,
			status: response.status,
			readRetryAfter: () => response.headers.get("Retry-After"),
			attempt,
			policy,
			random
		});
		if (!decision.retry) {
			settle(endForStop(decision.reason), attempt, response.status);
			return response;
		}
		lastRetryStatus = response.status;
		await response.body?.cancel().catch(() => void 0);
		try {
			await sleep$2(decision.delayMs, signal);
		} catch (error) {
			settle(abortEnd(signal), attempt);
			throw error;
		}
	}
}
/** Wraps a url-based send so it retries like {@link fetchWithRetry}. */
function retryingSend(send, policy) {
	return (url, init) => fetchWithRetry(url, init, {
		policy,
		fetchImpl: (input, attemptInit) => send(String(input), attemptInit ?? {})
	});
}
// packages/api-client/src/jobs/jobTypes.ts
/**
* @fileoverview Jobs API types - Backend job API format
* @module platform/remote/comfyui/jobs/jobTypes
*
* These types represent the jobs API format returned by the backend.
* Jobs API provides a memory-optimized alternative to history API.
*/
var zJobStatus = _enum([
	"pending",
	"in_progress",
	"completed",
	"failed",
	"cancelled",
	"held_budget"
]);
var zPreviewOutput = object({
	filename: string().optional(),
	subfolder: string().optional(),
	type: resultItemType.optional(),
	nodeId: string(),
	mediaType: string(),
	content: string().optional(),
	display_name: string().optional()
}).passthrough();
/**
* Execution error from Jobs API.
* Similar to ExecutionErrorWsMessage but with optional prompt_id/timestamp/executed
* since these may not be present in stored errors or infrastructure-generated errors.
*/
var zExecutionError = object({
	prompt_id: string().optional(),
	timestamp: number().optional(),
	node_id: string(),
	node_type: string(),
	executed: array(string()).optional(),
	exception_message: string(),
	exception_type: string(),
	traceback: array(string()).nullish(),
	current_inputs: unknown().optional(),
	current_outputs: unknown().optional(),
	node_errors: zRelayedNodeErrors.optional().catch(void 0)
}).passthrough();
/**
* Raw job from API - uses passthrough to allow extra fields
*/
var zRawJobListItem = object({
	id: string(),
	status: zJobStatus,
	create_time: number(),
	execution_start_time: number().nullable().optional(),
	execution_end_time: number().nullable().optional(),
	preview_output: zPreviewOutput.nullable().optional(),
	outputs_count: zJobEntry.shape.outputs_count.nullable(),
	previewable_outputs_count: zJobEntry.shape.previewable_outputs_count.nullable(),
	execution_error: zExecutionError.nullable().optional(),
	workflow_id: string().nullable().optional(),
	priority: number().optional(),
	budget_hold: zJobBudgetHold.optional()
}).passthrough();
/**
* Job detail - returned by GET /api/jobs/{job_id} (detail endpoint)
* Includes full workflow and outputs for re-execution and downloads
*/
var zJobDetail = zRawJobListItem.extend({
	workflow: unknown().optional(),
	outputs: zTaskOutput.optional(),
	update_time: number().optional(),
	execution_status: unknown().optional(),
	execution_meta: unknown().optional()
}).passthrough();
var zPaginationInfo = object({
	offset: number(),
	limit: number(),
	total: number(),
	has_more: boolean()
});
var zJobsListResponse = object({
	jobs: array(zRawJobListItem),
	pagination: zPaginationInfo
});
/**
* A single output asset produced by a job, enriched with per-output node
* context (`node_id`, `output_key`, `output_index`) correlated from the job's
* execution outputs by content hash. Node-context fields are null when the
* asset cannot be matched to an output entry.
* Returned by GET /api/jobs/{job_id}/assets.
*/
var zJobOutputAsset = object({
	id: string(),
	name: string(),
	hash: string().nullable().optional(),
	preview_url: string().nullable().optional(),
	mime_type: string().nullable().optional(),
	size: number().nullable().optional(),
	node_id: string().nullable().optional(),
	output_key: string().nullable().optional(),
	output_index: number().nullable().optional(),
	created_at: string().nullable().optional()
}).passthrough();
/**
* Paginated list of a single job's output assets. The envelope is lenient
* where `zJobsListResponse` is strict: the cloud serialiser drops null fields
* (`exclude_none=True`) and this endpoint's pagination convention is
* unconfirmed, so a missing bookkeeping field must degrade to "no more pages"
* rather than reject the payload and silently disable enrichment.
*/
var zJobAssetsResponse = object({
	job_id: string().optional(),
	assets: array(zJobOutputAsset),
	pagination: object({
		offset: number().nullable().optional(),
		limit: number().nullable().optional(),
		total: number().nullable().optional(),
		has_more: boolean().nullable().optional()
	}).optional()
});
/** Schema for workflow container structure in job detail responses */
var zWorkflowContainer = object({
	prompt: unknown().optional(),
	extra_data: object({ extra_pnginfo: object({ workflow: unknown().optional() }).nullish() }).nullish()
});
// packages/api-client/src/jobs/fetchJobs.ts
var JobsApiError = class extends Error {};
/**
* Fetches raw jobs from /jobs endpoint
* @internal
*/
async function fetchJobsRaw(fetchApi, statuses, maxItems = 200, offset = 0, options) {
	const url = `/jobs?status=${statuses.join(",")}&limit=${maxItems}&offset=${offset}${options?.cappedTotal ? "&capped_total=true" : ""}`;
	try {
		const res = await fetchApi(url);
		if (!res.ok) throw new JobsApiError(`Failed to fetch jobs: ${res.status}`);
		const data = zJobsListResponse.parse(await res.json());
		return {
			jobs: data.jobs,
			total: data.pagination.total,
			offset: data.pagination.offset,
			limit: data.pagination.limit,
			hasMore: data.pagination.has_more
		};
	} catch (error) {
		if (options?.throwOnError) throw error;
		console.error("[Jobs API] Error fetching jobs:", error);
		return {
			jobs: [],
			total: 0,
			offset,
			limit: maxItems,
			hasMore: false
		};
	}
}
var QUEUE_PRIORITY_BASE = 1e6;
/**
* Assigns synthetic priority to jobs.
* Only assigns if job doesn't already have a server-provided priority.
*/
function assignPriority(jobs, basePriority) {
	return jobs.map((job, index) => ({
		...job,
		priority: job.priority ?? basePriority - index
	}));
}
/**
* Fetches history (terminal state jobs: completed, failed, cancelled)
* Assigns synthetic priority starting from total (lower than queue jobs).
*/
async function fetchHistory(fetchApi, maxItems = 200, offset = 0, options) {
	const { jobs } = await fetchHistoryPage(fetchApi, maxItems, offset, options);
	return jobs;
}
/**
* Fetches one page of history with server-provided pagination metadata.
*/
async function fetchHistoryPage(fetchApi, maxItems = 200, offset = 0, options) {
	const result = await fetchJobsRaw(fetchApi, [
		"completed",
		"failed",
		"cancelled"
	], maxItems, offset, options);
	return {
		jobs: assignPriority(result.jobs, result.total - result.offset),
		total: result.total,
		offset: result.offset,
		limit: result.limit,
		hasMore: result.hasMore
	};
}
/**
* Fetches queue (in_progress + pending jobs)
* Pending jobs get highest priority, then running jobs.
*/
async function fetchQueue(fetchApi, options) {
	const { jobs } = await fetchJobsRaw(fetchApi, ["in_progress", "pending"], 200, 0, options);
	const running = jobs.filter((j) => j.status === "in_progress");
	const pending = jobs.filter((j) => j.status === "pending");
	return {
		Running: assignPriority(running, QUEUE_PRIORITY_BASE + running.length),
		Pending: assignPriority(pending, QUEUE_PRIORITY_BASE + running.length + pending.length)
	};
}
/** Fetches jobs held by a hard budget cap; rejects when the read fails. */
async function fetchHeldJobs(fetchApi) {
	const { jobs } = await fetchJobsRaw(fetchApi, ["held_budget"], 200, 0, { throwOnError: true });
	return assignPriority(jobs, QUEUE_PRIORITY_BASE);
}
/**
* Fetches full job details from /jobs/{job_id}
*/
async function fetchJobDetail(fetchApi, jobId, signal) {
	try {
		const res = await fetchApi(`/jobs/${encodeURIComponent(jobId)}`, { signal });
		if (!res.ok) {
			console.warn(`Job not found for job ${jobId}`);
			return;
		}
		return zJobDetail.parse(await res.json());
	} catch (error) {
		if (signal?.aborted) return void 0;
		console.error(`Failed to fetch job detail for job ${jobId}:`, error);
		return;
	}
}
var JOB_ASSETS_PAGE_SIZE = 500;
var JOB_ASSETS_MAX_PAGES = 20;
/**
* Fetches all output assets for a job from GET /api/jobs/{job_id}/assets,
* paginating internally. Each asset carries a real asset id plus per-output
* node context (node_id, output_key, output_index) resolved server-side by
* content hash. Degrades to whatever was accumulated on any failure (e.g. the
* endpoint is unavailable on non-cloud distributions) so callers can still
* render; `complete` is false whenever pages are known to be missing, so a
* truncated list is distinguishable from a full one and callers can decline to
* cache it.
*/
async function fetchJobAssets(fetchApi, jobId) {
	const assets = [];
	let offset = 0;
	try {
		for (let page = 0; page < JOB_ASSETS_MAX_PAGES; page++) {
			const res = await fetchApi(`/jobs/${encodeURIComponent(jobId)}/assets?limit=${JOB_ASSETS_PAGE_SIZE}&offset=${offset}`);
			if (!res.ok) {
				console.warn(`[Jobs API] Failed to fetch assets for job ${jobId}: ${res.status}`);
				return {
					assets,
					complete: false
				};
			}
			const data = zJobAssetsResponse.parse(await res.json());
			assets.push(...data.assets);
			if (!(data.pagination?.has_more ?? false)) return {
				assets,
				complete: true
			};
			if (data.assets.length === 0) {
				console.warn(`[Jobs API] Job ${jobId} assets page reported has_more with an empty page; stopping pagination`);
				return {
					assets,
					complete: false
				};
			}
			offset += data.assets.length;
		}
	} catch (error) {
		console.error(`Failed to fetch assets for job ${jobId}:`, error);
		return {
			assets,
			complete: false
		};
	}
	console.warn(`[Jobs API] Job ${jobId} assets pagination hit the ${JOB_ASSETS_MAX_PAGES}-page cap; returning a truncated list`);
	return {
		assets,
		complete: false
	};
}
async function extractWorkflow(job) {
	const parsed = zWorkflowContainer.safeParse(job?.workflow);
	if (!parsed.success) return void 0;
	const rawWorkflow = parsed.data.extra_data?.extra_pnginfo?.workflow;
	if (!rawWorkflow) return void 0;
	return await validateComfyWorkflow(rawWorkflow, (error) => {
		console.warn("[extractWorkflow] Workflow validation failed:", error);
	}) ?? void 0;
}
function extractApiPrompt(job) {
	const parsed = zWorkflowContainer.safeParse(job?.workflow);
	if (!parsed.success) return void 0;
	const embeddedWorkflow = parsed.data.extra_data?.extra_pnginfo?.workflow;
	if (embeddedWorkflow !== void 0 && embeddedWorkflow !== null) return;
	return parsed.data.prompt;
}
// packages/api-client/src/resumeHeldJobs.ts
var RESUME_BATCH_LIMIT = 100;
async function postResume(fetchApi, body) {
	const res = await fetchApi("/billing/budgets/held-jobs/resume", {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(body)
	}).catch(() => void 0);
	if (!res) return {
		ok: false,
		reason: "unreachable",
		status: 0
	};
	if (!res.ok) return {
		ok: false,
		reason: "rejected",
		status: res.status
	};
	const parsed = zBudgetHeldJobsResumeResult.safeParse(await res.json().catch(() => void 0));
	return parsed.success ? {
		ok: true,
		...parsed.data
	} : {
		ok: false,
		reason: "malformed",
		status: res.status
	};
}
async function* pagesForIds(fetchApi, jobIds) {
	for (const ids of chunk(jobIds, RESUME_BATCH_LIMIT)) yield await postResume(fetchApi, { job_ids: ids });
}
async function* pagesForAllHeld(fetchApi) {
	let cursor;
	do {
		const page = await postResume(fetchApi, cursor ? { cursor } : {});
		yield page;
		cursor = page.ok && page.more_held ? page.next_cursor : void 0;
	} while (cursor);
}
async function collectPages(pages) {
	const resumedPages = [];
	const completed = () => ({
		resumed: resumedPages.flatMap((page) => page.resumed),
		not_resumed: resumedPages.flatMap((page) => page.not_resumed)
	});
	for await (const page of pages) {
		if (!page.ok) return {
			...page,
			...completed()
		};
		resumedPages.push(page);
	}
	return {
		ok: true,
		...completed()
	};
}
/**
* Resumes the given held jobs, or with no ids every held job the caller may
* resume, following `next_cursor` while `more_held`.
*/
function resumeHeldJobs(fetchApi, jobIds) {
	return collectPages(jobIds?.length ? pagesForIds(fetchApi, jobIds) : pagesForAllHeld(fetchApi));
}
// packages/api-client/src/ComfyApi.ts
var SERVER_FEATURE_FLAGS_TIMEOUT_MS = 5e3;
var POLICY_VIOLATION_CLOSE_CODE = 1008;
function isAgentStreamMessageType(type) {
	return type.startsWith("agent_");
}
/** A 401: the server ended the session. */
var UnauthorizedError = class extends Error {
	status = 401;
};
/** A 409 on a create-only user data write: the file already exists. */
var UserDataExistsError = class extends Error {
	status = 409;
};
var CLIENT_ID_STORAGE_KEY = "clientId";
var reportedClientIdStorageFailure = false;
function withClientIdStorage(access) {
	try {
		return access(window.sessionStorage);
	} catch (cause) {
		if (!reportedClientIdStorageFailure) {
			reportedClientIdStorageFailure = true;
			reportError(cause, {
				errorType: "failure_accessing_client_id_storage",
				surface: "platform",
				level: "warning"
			});
		}
		return;
	}
}
var deprecationWarned = { getAuthStore: false };
function addHeaderEntry(headers, key, value) {
	if (Array.isArray(headers)) headers.push([key, value]);
	else if (headers instanceof Headers) headers.set(key, value);
	else headers[key] = value;
}
function copyHeaders(headers) {
	if (Array.isArray(headers)) return [...headers];
	if (headers instanceof Headers) return new Headers(headers);
	return { ...headers };
}
var PromptExecutionError = class extends Error {
	response;
	status;
	/** The `Retry-After` header the refusal was served with, as received. */
	retryAfter;
	constructor(response, status, retryAfter) {
		super("Prompt execution failed");
		this.response = response;
		this.status = status;
		this.retryAfter = retryAfter;
	}
	toString() {
		let message = "";
		const error = this.response.error;
		if (typeof error === "string") message += error;
		else if (typeof error === "object" && error !== null) {
			const errorMessage = "message" in error ? error.message : void 0;
			const errorDetails = "details" in error ? error.details : void 0;
			if (typeof errorMessage === "string") {
				message += errorMessage;
				if (typeof errorDetails === "string" && errorDetails) message += ": " + errorDetails;
			}
		}
		if (!message && typeof this.response.message === "string") message += this.response.message;
		for (const [_, nodeError] of Object.entries(this.response.node_errors ?? [])) {
			message += "\n" + nodeError.class_type + ":";
			for (const errorReason of nodeError.errors) {
				message += "\n    - " + errorReason.message;
				if (errorReason.details) message += ": " + errorReason.details;
			}
		}
		return message;
	}
};
function readLaunchContext(isCloud) {
	return {
		host: location.host,
		base: isCloud ? "" : location.pathname.split("/").slice(0, -1).join("/"),
		initialClientId: withClientIdStorage((storage) => storage.getItem(CLIENT_ID_STORAGE_KEY)) ?? null
	};
}
var ComfyApi$1 = class extends EventTarget {
	static {
		__name(this, "ComfyApi");
	}
	ports;
	_registered = /* @__PURE__ */ new Set();
	/**
	* Maps an original event listener to its error-guarded wrapper, so that
	* {@link removeEventListener} can match the wrapper installed by
	* {@link addEventListener}. Keyed weakly so wrappers are GC'd with listeners.
	*/
	_listenerWrappers = /* @__PURE__ */ new WeakMap();
	launchContext;
	/**
	* The current client id from websocket status updates.
	*/
	clientId;
	/**
	* The current user id.
	*/
	user;
	socket = null;
	/**
	* Monotonic id bumped by every createSocket() attempt. Because createSocket()
	* holds `this.socket === null` across its async token fetch, two attempts can
	* overlap (an identity reset racing the close-handler's reconnect, or two
	* resets in quick succession). Each attempt captures its generation and, once
	* its awaits settle, only proceeds if it is still the latest — so the newest
	* identity always wins and superseded attempts never open a leaked socket.
	*/
	socketGeneration = 0;
	socketRetryDelayMs = 1e3;
	consecutiveFailedConnects = 0;
	lastServerCloseReason;
	revokedSocketEnded = false;
	authProvider = anonymousApiAuthProvider;
	reportedUnknownMessageTypes = /* @__PURE__ */ new Set();
	/**
	* Get feature flags supported by this frontend client.
	* Returns a copy to prevent external modification.
	*/
	getClientFeatureFlags() {
		return { ...clientFeatureFlags_default };
	}
	/**
	* Feature flags received from the backend server.
	*/
	serverFeatureFlags = ref({});
	/**
	* Whether feature-flag negotiation for the current socket has settled: the
	* server delivered a map, or delivery was abandoned (5s timeout, or the
	* socket closed first). Not monotonic: each replacement socket resets it to
	* false, so it can flip repeatedly while a connection is reconnecting. True
	* does not imply the map is non-empty, and after {@link resetSocket}
	* {@link serverFeatureFlags} still holds the previous identity's map until
	* the next `feature_flags` message replaces it.
	*/
	serverFeatureFlagsSettled = ref(false);
	/**
	* The auth token for the comfy org account if the user is logged in.
	* This is only used for {@link queuePrompt} now. It is not directly
	* passed as parameter to the function because some custom nodes are hijacking
	* {@link queuePrompt} improperly, which causes extra parameters to be lost
	* in the function call chain.
	*
	* Ref: https://cs.comfy.org/search?q=context:global+%22api.queuePrompt+%3D%22&patternType=keyword&sm=0
	*
	* TODO: Move this field to parameter of {@link queuePrompt} once all
	* custom nodes are patched.
	*/
	authToken;
	/**
	* The API key for the comfy org account if the user logged in via API key.
	*/
	apiKey;
	loadedReleaseId;
	constructor(ports) {
		super();
		this.ports = ports;
		this.user = "";
	}
	/**
	* Snapshots the page host, base path, and stored client id. Runs on first
	* use; the bootstrap calls it before routing can change the location.
	*/
	captureLaunchContext() {
		this.launchContext ??= readLaunchContext(this.ports.isCloud);
	}
	get capturedLaunchContext() {
		this.launchContext ??= readLaunchContext(this.ports.isCloud);
		return this.launchContext;
	}
	get api_host() {
		return this.capturedLaunchContext.host;
	}
	set api_host(host) {
		this.launchContext = {
			...this.capturedLaunchContext,
			host
		};
	}
	get api_base() {
		return this.capturedLaunchContext.base;
	}
	set api_base(base) {
		this.launchContext = {
			...this.capturedLaunchContext,
			base
		};
	}
	/** The client id from the initial session storage. */
	get initialClientId() {
		return this.capturedLaunchContext.initialClientId;
	}
	set initialClientId(initialClientId) {
		this.launchContext = {
			...this.capturedLaunchContext,
			initialClientId
		};
	}
	internalURL(route) {
		return this.api_base + "/internal" + route;
	}
	apiURL(route) {
		return this.unscopedApiURL(route);
	}
	/** For requests whose headers already name the workspace. */
	unscopedApiURL(route) {
		if (route.startsWith("/api")) return this.api_base + route;
		return this.api_base + "/api" + route;
	}
	fileURL(route) {
		return this.api_base + route;
	}
	/**
	* Installs the credentials source for every request and socket connection.
	* Called once by the composition root; requests made before that are
	* anonymous.
	*/
	setAuthProvider(provider) {
		this.authProvider = provider;
	}
	async webSessionScope() {
		await void 0;
	}
	async getWebSessionSend() {
		const onSession = await this.webSessionScope();
		return onSession && this.sendOn(onSession);
	}
	sendOn({ requests, scope }, retryPolicy) {
		return retryingSend((url, init) => requests.send(url, init, scope), withSignInRefusalRetry(retryPolicy));
	}
	async resolveCloudAuth() {
		await this.authProvider.waitForInitialization();
		const onSession = await this.webSessionScope();
		return onSession ? { onSession } : { authHeader: await this.authProvider.getAuthHeader() };
	}
	/** The credential headers {@link fetchApi} attaches to a request with this method; empty off-cloud or signed out. */
	async getRequestAuthHeaders({ method = "GET" } = {}) {
		if (!this.ports.isCloud) return {};
		const auth = await this.resolveCloudAuth();
		if ("onSession" in auth) {
			const { requests, scope } = auth.onSession;
			return { ...await requests.ingestHeaders(scope, method) };
		}
		return { ...auth.authHeader };
	}
	/**
	* @deprecated Use {@link getRequestAuthHeaders}. Undefined off-cloud.
	*/
	async getAuthStore() {
		if (!deprecationWarned.getAuthStore) {
			deprecationWarned.getAuthStore = true;
			console.warn("api.getAuthStore() is deprecated. Use api.getRequestAuthHeaders({ method }) instead.");
		}
		if (!this.ports.isCloud) return void 0;
		return {
			getAuthHeader: async () => {
				const headers = await this.getRequestAuthHeaders({ method: "POST" });
				return Object.keys(headers).length > 0 ? headers : null;
			},
			getAuthToken: () => this.authProvider.getAuthToken()
		};
	}
	/** Sends a same-origin request on the web session; undefined when this tab is not on it. */
	async fetchOnWebSession(url, init) {
		return (await this.getWebSessionSend())?.(url, init);
	}
	/**
	* Adds today's token header, reporting the scheme that was actually used and
	* whether a 401 may be re-minted.
	*
	* The scheme is returned rather than assumed by the caller because this helper
	* is the only place that knows whether a header was obtained: it reports
	* `authHeader !== null` through `onAuthHeader` and attaches nothing when auth
	* is unavailable. A caller that announced `cloud-auth-header` on entry to this
	* path would misreport exactly the unauthenticated case PM-1802 is about.
	*/
	async addCloudAuthHeader(headers, authHeader, onAuthHeader) {
		onAuthHeader?.(authHeader !== null);
		if (!authHeader) return {
			scheme: "none",
			credential: "none",
			unifiedRetryOn401: false
		};
		for (const [key, value] of Object.entries(authHeader)) addHeaderEntry(headers, key, value);
		return {
			scheme: "cloud-auth-header",
			credential: authCredentialOf(authHeader),
			unifiedRetryOn401: await this.authProvider.shouldRetryOn401()
		};
	}
	async fetchApi(route, options) {
		const { timeoutMs = FETCH_RESPONSE_HEADERS_TIMEOUT_MS, onAuthHeader, onAuthScheme, onAuthCredential, skipStatusRetry, ...requestOptions } = options ?? {};
		const retryPolicy = skipStatusRetry ? NO_RETRY_POLICY : void 0;
		const headers = copyHeaders(requestOptions.headers);
		const project = this.ports.isCloud ? this.ports.projectScope?.() : void 0;
		let unifiedRetryOn401 = false;
		let sendOnWebSession;
		if (this.ports.isCloud) {
			const auth = await this.resolveCloudAuth();
			if ("onSession" in auth) {
				sendOnWebSession = this.sendOn(auth.onSession, retryPolicy);
				onAuthHeader?.(true);
				onAuthScheme?.("web-session");
				notifyAuthCredential(onAuthCredential, "session-cookie");
			} else {
				const cloudAuth = await this.addCloudAuthHeader(headers, auth.authHeader, onAuthHeader);
				unifiedRetryOn401 = cloudAuth.unifiedRetryOn401;
				onAuthScheme?.(cloudAuth.scheme);
				notifyAuthCredential(onAuthCredential, cloudAuth.credential);
			}
		} else {
			onAuthHeader?.(false);
			onAuthScheme?.("none");
			notifyAuthCredential(onAuthCredential, "none");
		}
		addHeaderEntry(headers, "Comfy-User", this.user);
		if (project) addHeaderEntry(headers, "X-Comfy-Project-ID", project.projectId);
		const timeout = timeoutMs === null ? null : {
			controller: new AbortController(),
			duration: timeoutMs
		};
		const timeoutId = timeout ? setTimeout(() => {
			const method = (requestOptions.method ?? "GET").toUpperCase();
			const routeTemplate = getFetchRouteTemplate(route);
			`${method}${routeTemplate}`, timeout.duration;
			useTelemetry()?.trackFetchTimeout({
				route: routeTemplate,
				method,
				timeout_ms: timeout.duration
			});
			timeout.controller.abort(new DOMException("Fetch timeout", "TimeoutError"));
		}, timeout.duration) : void 0;
		const callerSignal = requestOptions.signal && project ? combineAbortSignals([requestOptions.signal, project.signal]) : requestOptions.signal ?? project?.signal;
		const signal = callerSignal && timeout ? combineAbortSignals([callerSignal, timeout.controller.signal]) : callerSignal ?? timeout?.controller.signal;
		let retryTimeoutId;
		const retrySignalLifecycle = timeout ? {
			clearInitialTimeout: () => {
				if (timeoutId !== void 0) clearTimeout(timeoutId);
			},
			createSignal: () => {
				const retryController = new AbortController();
				retryTimeoutId = setTimeout(() => {
					const method = (requestOptions.method ?? "GET").toUpperCase();
					const routeTemplate = getFetchRouteTemplate(route);
					`${method}${routeTemplate}`, timeout.duration;
					useTelemetry()?.trackFetchTimeout({
						route: routeTemplate,
						method,
						timeout_ms: timeout.duration
					});
					retryController.abort(new DOMException("Fetch timeout", "TimeoutError"));
				}, timeout.duration);
				return callerSignal ? combineAbortSignals([callerSignal, retryController.signal]) : retryController.signal;
			}
		} : void 0;
		const init = {
			cache: "no-cache",
			...requestOptions,
			headers,
			signal
		};
		return (sendOnWebSession ? sendOnWebSession(this.unscopedApiURL(route), init) : this.authProvider.fetch(this.apiURL(route), init, unifiedRetryOn401, retrySignalLifecycle, retryPolicy)).then((res) => {
			if (project && res.status === 404) this.ports.onProjectNotFound?.(project.projectId);
			return res;
		}).finally(() => {
			if (timeoutId !== void 0) clearTimeout(timeoutId);
			if (retryTimeoutId !== void 0) clearTimeout(retryTimeoutId);
		});
	}
	/**
	* Wraps an event listener so an exception thrown by it — most often from a
	* third-party custom node — is caught and logged instead of surfacing as an
	* unhandled error in global telemetry (which RUM captures as a high-volume,
	* non-actionable error). Native EventTarget already isolates listeners from
	* one another; this only changes where the error goes.
	*
	* The same original listener always maps to the same wrapper, so
	* {@link removeEventListener} still matches. Logged at `warn` level on
	* purpose: RUM collects `console.error` by default, which would re-introduce
	* the noise this guard removes.
	*/
	wrapListener(callback) {
		if (!callback) return callback;
		let wrapped = this._listenerWrappers.get(callback);
		if (!wrapped) {
			const logError = (event, error) => console.warn(`[ComfyApi] Uncaught error in "${event.type}" event listener:`, error);
			wrapped = function(event) {
				try {
					const result = typeof callback === "function" ? callback.call(this, event) : callback.handleEvent(event);
					if (result != null && typeof result.then === "function") Promise.resolve(result).catch((error) => logError(event, error));
				} catch (error) {
					logError(event, error);
				}
			};
			this._listenerWrappers.set(callback, wrapped);
		}
		return wrapped;
	}
	/**
	* Looks up the guarded wrapper for a listener without creating one — used on
	* the remove path so a never-registered callback does not leave a stray
	* WeakMap entry. Falls back to the original callback (a harmless no-op).
	*/
	getWrappedListener(callback) {
		if (!callback) return callback;
		return this._listenerWrappers.get(callback) ?? callback;
	}
	addEventListener(type, callback, options) {
		super.addEventListener(type, this.wrapListener(callback), options);
		this._registered.add(type);
	}
	removeEventListener(type, callback, options) {
		super.removeEventListener(type, this.getWrappedListener(callback), options);
	}
	addCustomEventListener(type, callback, options) {
		super.addEventListener(type, this.wrapListener(callback), options);
		this._registered.add(type);
	}
	removeCustomEventListener(type, callback, options) {
		super.removeEventListener(type, this.getWrappedListener(callback), options);
	}
	dispatchCustomEvent(type, detail) {
		const event = detail === void 0 ? new CustomEvent(type) : new CustomEvent(type, { detail });
		return super.dispatchEvent(event);
	}
	/** @deprecated Use {@link dispatchCustomEvent}. */
	dispatchEvent(event) {
		return super.dispatchEvent(event);
	}
	/**
	* Poll status  for colab and other things that don't support websockets.
	*/
	_pollQueue() {
		setInterval(async () => {
			try {
				const status = await (await this.fetchApi("/prompt")).json();
				this.dispatchCustomEvent("status", status);
			} catch {
				this.dispatchCustomEvent("status", null);
			}
		}, 1e3);
	}
	/** False when the web session is on and no one is signed in to open it. */
	async addSocketAuth(params, request) {
		const authToken = await this.authProvider.getAuthToken(request);
		if (authToken) params.set("token", authToken);
		return true;
	}
	/** The cloud socket's auth params; null when no one is signed in to open it. */
	async socketAuthParams() {
		const params = new URLSearchParams();
		return await this.addSocketAuth(params) ? params : null;
	}
	async createSocket(isReconnect) {
		if (this.socket) return;
		if (!isReconnect) this.socketRetryDelayMs = 1e3;
		const generation = ++this.socketGeneration;
		let opened = false;
		const existingSession = window.name;
		const params = new URLSearchParams();
		if (existingSession) params.set("clientId", existingSession);
		const forceRefresh = this.ports.isCloud && this.lastServerCloseReason === "auth_revoked";
		const authenticated = !this.ports.isCloud || await this.addSocketAuth(params, { forceRefresh });
		const sessionRequests = this.ports.isCloud && authenticated && !params.has("token") ? void 0 : void 0;
		const revokedRetry = forceRefresh && !sessionRequests;
		if (revokedRetry && !params.has("token")) {
			if (generation === this.socketGeneration) {
				const delayMs = socketReconnectDelayMs({
					isCloud: true,
					opened: false,
					failedConnects: this.consecutiveFailedConnects++
				});
				setTimeout(async () => {
					if (generation !== this.socketGeneration || this.socket) return;
					await this.createSocket(true);
				}, delayMs);
			}
			return;
		}
		if (!authenticated) return;
		const project = this.ports.isCloud ? this.ports.projectScope?.() : void 0;
		if (project) params.set("project_id", project.projectId);
		const baseUrl = `${window.location.protocol === "https:" ? "wss" : "ws"}://${this.api_host}${this.api_base}/ws`;
		const query = params.toString();
		const wsUrl = query ? `${baseUrl}?${query}` : baseUrl;
		if (generation !== this.socketGeneration) return;
		const socket = new WebSocket(wsUrl);
		this.socket = socket;
		this.serverFeatureFlagsSettled.value = false;
		socket.binaryType = "arraybuffer";
		const settleTimer = setTimeout(() => {
			if (this.socket === socket && !this.serverFeatureFlagsSettled.value) this.serverFeatureFlagsSettled.value = true;
		}, SERVER_FEATURE_FLAGS_TIMEOUT_MS);
		socket.addEventListener("open", () => {
			if (this.socket !== socket) return;
			opened = true;
			this.socketRetryDelayMs = 1e3;
			this.consecutiveFailedConnects = 0;
			this.lastServerCloseReason = void 0;
			socket.send(JSON.stringify({
				type: "feature_flags",
				data: this.getClientFeatureFlags()
			}));
			if (isReconnect || this.revokedSocketEnded) {
				this.revokedSocketEnded = false;
				this.dispatchCustomEvent("reconnected");
			}
		});
		socket.addEventListener("error", () => {
			if (this.socket !== socket) return;
			socket.close();
			if (!sessionRequests && !isReconnect && !opened) this._pollQueue();
		});
		socket.addEventListener("close", (event) => {
			if (this.socket !== socket) return;
			this.serverFeatureFlagsSettled.value = true;
			clearTimeout(settleTimer);
			const closeReason = event.code === POLICY_VIOLATION_CLOSE_CODE ? event.reason : void 0;
			if (revokedRetry && opened && closeReason === "auth_revoked") {
				this.dispatchCustomEvent("status", null);
				this.dispatchCustomEvent("reconnecting");
				this.endRevokedSocket();
				return;
			}
			this.lastServerCloseReason = revokedRetry && !opened ? "auth_revoked" : closeReason;
			const recoverSession = sessionRequests && !opened;
			const delayMs = recoverSession ? this.socketRetryDelayMs : socketReconnectDelayMs({
				isCloud: this.ports.isCloud,
				opened,
				failedConnects: this.consecutiveFailedConnects
			});
			if (!opened) this.consecutiveFailedConnects++;
			if (recoverSession) this.socketRetryDelayMs = Math.min(delayMs * 2, 6e4);
			setTimeout(async () => {
				if (this.socket !== socket) return;
				if (recoverSession) {
					await sessionRequests.refreshSession();
					if (this.socket !== socket) return;
				}
				this.socket = null;
				await this.createSocket(true);
			}, delayMs);
			if (opened) {
				this.dispatchCustomEvent("status", null);
				this.dispatchCustomEvent("reconnecting");
			}
		});
		socket.addEventListener("message", (event) => {
			if (this.socket !== socket) return;
			try {
				if (event.data instanceof ArrayBuffer) {
					const view = new DataView(event.data);
					const eventType = view.getUint32(0);
					switch (eventType) {
						case 3:
							try {
								const decoder3 = new TextDecoder();
								const rawData = event.data.slice(4);
								const rawView = new DataView(rawData);
								let offset = 0;
								let promptId;
								if (this.serverSupportsFeature("supports_progress_text_metadata")) {
									const promptIdLength = rawView.getUint32(offset);
									offset += 4;
									promptId = decoder3.decode(rawData.slice(offset, offset + promptIdLength));
									offset += promptIdLength;
								}
								const nodeIdLength = rawView.getUint32(offset);
								offset += 4;
								const nodeId = decoder3.decode(rawData.slice(offset, offset + nodeIdLength));
								offset += nodeIdLength;
								const text = decoder3.decode(rawData.slice(offset));
								this.dispatchCustomEvent("progress_text", {
									nodeId,
									text,
									...promptId !== void 0 && { prompt_id: promptId }
								});
							} catch (e) {
								console.warn("Failed to parse progress_text binary message", e);
							}
							break;
						case 1: {
							const imageType = view.getUint32(4);
							const imageData = event.data.slice(8);
							const imageBlob = new Blob([imageData], { type: imageType === 2 ? "image/png" : "image/jpeg" });
							this.dispatchCustomEvent("b_preview", imageBlob);
							break;
						}
						case 4: {
							const decoder4 = new TextDecoder();
							const metadataLength = view.getUint32(4);
							const metadataBytes = event.data.slice(8, 8 + metadataLength);
							const metadata = JSON.parse(decoder4.decode(metadataBytes));
							const imageData4 = event.data.slice(8 + metadataLength);
							const imageMime4 = metadata.image_type;
							const imageBlob4 = new Blob([imageData4], { type: imageMime4 });
							this.dispatchCustomEvent("b_preview_with_metadata", {
								blob: imageBlob4,
								nodeId: metadata.node_id,
								displayNodeId: metadata.display_node_id,
								parentNodeId: metadata.parent_node_id,
								realNodeId: metadata.real_node_id,
								jobId: metadata.prompt_id,
								workflowId: metadata.workflow_id
							});
							this.dispatchCustomEvent("b_preview", imageBlob4);
							break;
						}
						default: console.error(`Unknown binary websocket message of type ${eventType}`);
					}
				} else {
					const msg = JSON.parse(event.data);
					switch (msg.type) {
						case "status":
							if (msg.data.sid) {
								const clientId = msg.data.sid;
								this.clientId = clientId;
								window.name = clientId;
								withClientIdStorage((storage) => storage.setItem(CLIENT_ID_STORAGE_KEY, clientId));
							}
							this.dispatchCustomEvent("status", msg.data.status ?? null);
							break;
						case "executing":
							this.dispatchCustomEvent("executing", msg.data.display_node || msg.data.node);
							break;
						case "execution_start":
						case "execution_error":
						case "execution_interrupted":
						case "execution_cached":
						case "execution_success":
						case "prompt_outputs_skipped":
						case "progress":
						case "progress_state":
						case "executed":
						case "promptQueued":
						case "logs":
						case "b_preview":
						case "notification":
						case "billing_status":
							this.dispatchCustomEvent(msg.type, msg.data);
							break;
						case "graphChanged":
							this.dispatchCustomEvent("graphChanged", msg.data);
							this.dispatchCustomEvent("autoQueueGraphChanged");
							break;
						case "autoQueueGraphChanged":
							this.dispatchCustomEvent("autoQueueGraphChanged");
							break;
						case "feature_flags":
							this.serverFeatureFlags.value = msg.data;
							this.serverFeatureFlagsSettled.value = true;
							this.dispatchCustomEvent("feature_flags", msg.data);
							break;
						case "agent_status":
							this.serverFeatureFlags.value = {
								...this.serverFeatureFlags.value,
								agent: msg.data
							};
							this.dispatchCustomEvent("agent_status", msg.data);
							break;
						default: if (this._registered.has(msg.type)) super.dispatchEvent(new CustomEvent(msg.type, { detail: msg.data }));
						else if (!isAgentStreamMessageType(msg.type) && !this.reportedUnknownMessageTypes.has(msg.type)) {
							this.reportedUnknownMessageTypes.add(msg.type);
							console.error(`Unknown message type ${msg.type}`);
						}
					}
				}
			} catch (error) {
				console.warn("Unhandled message:", event.data, error);
			}
		});
	}
	/**
	* Initialises sockets and realtime updates
	*/
	async init() {
		await this.createSocket();
	}
	/**
	* Tears down the active realtime socket and reconnects, re-authenticating
	* with the currently active account's token. Invoked on a direct identity
	* change so a tab cannot keep receiving the previous account's realtime
	* events over a handshake that was authenticated as that account.
	*/
	async resetSocket() {
		this.clientId = void 0;
		window.name = "";
		withClientIdStorage((storage) => storage.removeItem(CLIENT_ID_STORAGE_KEY));
		const { agent: _previousAgent, ...features } = this.serverFeatureFlags.value;
		this.serverFeatureFlags.value = features;
		await this.replaceSocket();
	}
	/**
	* Re-handshakes the socket for the same account, keeping its client id, so
	* a new web session workspace takes effect. Does nothing before init().
	*/
	async reconnectSocket() {
		if (this.socketGeneration === 0) return;
		await this.replaceSocket();
	}
	endRevokedSocket() {
		this.socket = null;
		this.lastServerCloseReason = void 0;
		this.revokedSocketEnded = true;
		this.dispatchCustomEvent("revokedSocketEnded");
	}
	async replaceSocket() {
		const previous = this.socket;
		this.serverFeatureFlagsSettled.value = false;
		this.consecutiveFailedConnects = 0;
		this.lastServerCloseReason = void 0;
		this.socket = null;
		if (previous && previous.readyState !== WebSocket.CLOSED) try {
			previous.close();
		} catch {}
		await this.createSocket();
	}
	/**
	* Gets a list of extension urls
	*/
	async getExtensions() {
		const resp = await this.fetchApi("/extensions", { cache: "no-store" });
		return zGetExtensionsResponse.parse(await resp.json());
	}
	/**
	* Gets the available workflow templates from custom nodes.
	* @returns A map of custom_node names and associated template workflow names.
	*/
	async getWorkflowTemplates() {
		return await (await this.fetchApi("/workflow_templates")).json();
	}
	/** Reads the core template index as data: `ok: false` when neither the localized nor the English file loads as JSON. */
	async fetchCoreWorkflowTemplates(locale) {
		const localized = !!locale && locale !== "en";
		const fileName = localized ? `index.${locale}.json` : "index.json";
		const read = await this.readTemplateIndex(fileName);
		if (read.ok || !localized) return read;
		console.warn(`Localized templates for '${locale}' not found, falling back to English`);
		return this.fetchCoreWorkflowTemplates();
	}
	async readTemplateIndex(fileName) {
		try {
			const res = await axios.get(this.fileURL(`/templates/${fileName}`));
			const contentType = String(res.headers["content-type"] ?? "");
			if (!contentType.includes("application/json")) return {
				ok: false,
				error: /* @__PURE__ */ new Error(`${fileName} is not JSON: ${contentType}`)
			};
			return {
				ok: true,
				templates: res.data
			};
		} catch (error) {
			return {
				ok: false,
				error
			};
		}
	}
	/**
	* Gets the index of core workflow templates.
	* @param locale Optional locale code (e.g., 'en', 'fr', 'zh') to load localized templates
	*/
	async getCoreWorkflowTemplates(locale) {
		const result = await this.fetchCoreWorkflowTemplates(locale);
		if (result.ok) return result.templates;
		console.error("Error loading core workflow templates:", result.error);
		return [];
	}
	/**
	* Gets a list of embedding names
	* @throws When the request fails or the response does not match the schema
	*/
	async getEmbeddings() {
		const resp = await this.fetchApi("/embeddings", { cache: "no-store" });
		if (!resp.ok) throw new Error(`Failed to fetch /embeddings: ${resp.status}`);
		return zGetEmbeddingsResponse.parse(await resp.json());
	}
	/**
	* Loads node object definitions for the graph
	* @returns The node definitions
	*/
	nodeDefsPrefetch;
	/** Start fetching `/object_info` so the next `getNodeDefs()` can reuse it. */
	prefetchNodeDefs() {
		this.nodeDefsPrefetch ??= this.fetchApi("/object_info", { cache: "no-store" });
		this.nodeDefsPrefetch.catch(() => void 0);
	}
	/** The `/object_info` response, the prefetched one when there is one, whatever its HTTP status. */
	async fetchNodeDefs() {
		const prefetched = this.nodeDefsPrefetch;
		this.nodeDefsPrefetch = void 0;
		const fetchFresh = () => this.fetchApi("/object_info", { cache: "no-store" });
		return await (prefetched?.catch(fetchFresh) ?? fetchFresh());
	}
	async getNodeDefs() {
		return await (await this.fetchNodeDefs()).json();
	}
	/**
	* Queues a prompt to be executed
	* @param {number} number The index at which to queue the prompt, passing -1 will insert the prompt at the front of the queue
	* @param {object} data The prompt data to queue
	* @param {QueuePromptOptions} options Optional execution options
	* @throws {PromptExecutionError} If the prompt fails to execute
	*/
	async queuePrompt(number, data, options) {
		const { output: prompt, workflow } = data;
		const body = {
			client_id: this.clientId ?? "",
			...options?.promptId && { prompt_id: options.promptId },
			prompt,
			...options?.partialExecutionTargets && { partial_execution_targets: options.partialExecutionTargets },
			...workflow.id && workflow.id !== "00000000-0000-0000-0000-000000000000" && { workflow_metadata: { workflow_id: workflow.id } },
			extra_data: {
				auth_token_comfy_org: this.authToken,
				api_key_comfy_org: this.apiKey,
				comfy_usage_source: "comfyui-frontend",
				extra_pnginfo: { workflow },
				...options?.previewMethod && options.previewMethod !== "default" && { preview_method: options.previewMethod }
			}
		};
		if (number === -1) body.front = true;
		else if (number != 0) body.number = number;
		const res = await this.fetchApi("/prompt", {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				...this.loadedReleaseId && { "Comfy-Loaded-Release": this.loadedReleaseId }
			},
			body: JSON.stringify(body)
		});
		if (res.status !== 200) {
			const text = await res.text();
			let errorResponse;
			try {
				errorResponse = JSON.parse(text);
			} catch {
				errorResponse = { error: {
					type: "server_error",
					message: `${res.status} ${res.statusText}`,
					details: text
				} };
			}
			throw new PromptExecutionError(errorResponse, res.status, res.headers.get("Retry-After") ?? void 0);
		}
		return await res.json();
	}
	/**
	* Gets the list of assets and models referenced by a prompt that would
	* need user consent before sharing.
	*/
	async getShareableAssets(prompt, options) {
		const body = { workflow_api_json: prompt };
		if (options?.owned !== void 0) body.owned = options.owned;
		const res = await this.fetchApi("/assets/from-workflow", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(body)
		});
		if (res.status !== 200) throw new Error(`Failed to fetch shareable assets: ${res.status}`);
		const data = await res.json();
		return zPostAssetsFromWorkflowResponse.parse(data);
	}
	/**
	* Gets a list of model folder keys (eg ['checkpoints', 'loras', ...])
	* @returns The list of model folder keys
	*/
	async getModelFolders() {
		const res = await this.fetchApi(`/experiment/models`);
		if (res.status === 404) return [];
		const folderBlacklist = ["configs", "custom_nodes"];
		return (await res.json()).filter((folder) => !folderBlacklist.includes(folder.name));
	}
	/**
	* Gets a list of models in the specified folder
	* @param {string} folder The folder to list models from, such as 'checkpoints'
	* @returns The list of model filenames within the specified folder
	*/
	async getModels(folder) {
		const res = await this.fetchApi(`/experiment/models/${folder}`);
		if (res.status === 404) return [];
		return await res.json();
	}
	/**
	* Gets the metadata for a model
	* @param {string} folder The folder containing the model
	* @param {string} model The model to get metadata for
	* @returns The metadata for the model
	*/
	async viewMetadata(folder, model) {
		const res = await this.fetchApi(`/view_metadata/${folder}?filename=${encodeURIComponent(model)}`);
		const rawResponse = await res.text();
		if (!rawResponse) return null;
		try {
			return JSON.parse(rawResponse);
		} catch (error) {
			console.error("Error viewing metadata", res.status, res.statusText, rawResponse, error);
			return null;
		}
	}
	/**
	* Loads a list of items (queue or history)
	* @param {string} type The type of items to load, queue or history
	* @returns The items of the specified type grouped by their status
	*/
	async getItems(type) {
		if (type === "queue") return this.getQueue();
		return this.getHistory();
	}
	/**
	* Gets the current state of the queue
	* @returns The currently running and queued items
	*/
	async getQueue(options) {
		try {
			return await fetchQueue(this.fetchApi.bind(this), {
				...options,
				cappedTotal: this.ports.isCloud
			});
		} catch (error) {
			if (options?.throwOnError) throw error;
			console.error("Failed to fetch queue:", error);
			return {
				Running: [],
				Pending: []
			};
		}
	}
	/** Gets the jobs a hard budget cap holds; rejects when the read fails. */
	async getHeldJobs() {
		return fetchHeldJobs(this.fetchApi.bind(this));
	}
	/**
	* Gets the prompt execution history
	* @returns Prompt history including node outputs
	*/
	async getHistory(max_items = 200, options) {
		try {
			return await fetchHistory(this.fetchApi.bind(this), max_items, options?.offset, {
				...options,
				cappedTotal: this.ports.isCloud
			});
		} catch (error) {
			if (options?.throwOnError) throw error;
			console.error(error);
			return [];
		}
	}
	/**
	* Gets detailed job info including outputs and workflow
	* @param jobId The job ID
	* @returns Full job details or undefined if not found
	*/
	async getJobDetail(jobId, signal) {
		return fetchJobDetail(this.fetchApi.bind(this), jobId, signal);
	}
	/**
	* Gets a job's output assets, each resolved to a real asset entity with
	* per-output node context. Returns an empty list when the endpoint is
	* unavailable (e.g. non-cloud distributions).
	* @param jobId The job ID
	* @returns The job's output assets and whether the list is exhaustive
	*/
	async getJobAssets(jobId) {
		return fetchJobAssets(this.fetchApi.bind(this), jobId);
	}
	/**
	* Gets system & device stats
	* @returns System stats such as python version, OS, per device info
	*/
	async getSystemStats() {
		return await (await this.fetchApi("/system_stats")).json();
	}
	async _postItem(type, body) {
		try {
			return (await this.fetchApi("/" + type, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: body ? JSON.stringify(body) : void 0
			})).ok;
		} catch (error) {
			console.error(error);
			return false;
		}
	}
	async deleteItem(type, id) {
		return this._postItem(type, { delete: [id] });
	}
	/**
	* Clears the specified list
	* @param {string} type The type of list to clear, queue or history
	*/
	async clearItems(type) {
		return this._postItem(type, { clear: true });
	}
	/**
	* Interrupts the execution of the running job. If runningJobId is provided,
	* it is included in the payload as a helpful hint to the backend.
	* @param {string | null} [runningJobId] Optional Running Job ID to interrupt
	*/
	async interrupt(runningJobId) {
		await this._postItem("interrupt", runningJobId ? { prompt_id: runningJobId } : void 0);
	}
	/**
	* Cancels a single job by id via `POST /api/jobs/{job_id}/cancel` (idempotent:
	* already-terminal jobs are a no-op). Requires runtime parity — not every
	* runtime exposes this endpoint yet; do not merge callers before parity lands.
	*
	* @param {string} jobId The id of the job to cancel
	* @returns The validated response, or `undefined` when the body is not one
	*/
	async cancelJob(jobId) {
		const res = await this.fetchApi(`/jobs/${encodeURIComponent(jobId)}/cancel`, { method: "POST" });
		if (!res.ok) {
			const body = await res.text().catch(() => "");
			throw new Error(`Failed to cancel job ${jobId}: ${res.status}${body ? ` — ${body}` : ""}`);
		}
		const parsed = zJobCancelResponse.safeParse(await res.json().catch(() => void 0));
		return parsed.success ? parsed.data : void 0;
	}
	/**
	* Cancels multiple jobs in a single request via `POST /api/jobs/cancel` with
	* body `{ job_ids: [...] }`. Already-terminal jobs are no-ops. Same runtime
	* parity requirement as {@link cancelJob}.
	*
	* @param {string[]} jobIds The ids of the jobs to cancel
	* @returns The validated response, or `undefined` when the body is not one
	*/
	async cancelJobs(jobIds) {
		if (!jobIds.length) return { cancelled: [] };
		const res = await this.fetchApi("/jobs/cancel", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ job_ids: jobIds })
		});
		if (!res.ok) {
			const body = await res.text().catch(() => "");
			throw new Error(`Failed to cancel jobs: ${res.status}${body ? ` — ${body}` : ""}`);
		}
		const parsed = zJobsCancelResponse.safeParse(await res.json().catch(() => void 0));
		return parsed.success ? parsed.data : void 0;
	}
	/**
	* Resumes budget-held jobs via `POST /api/billing/budgets/held-jobs/resume`.
	* With no ids the server picks every held job the caller may resume.
	*/
	async resumeHeldJobs(jobIds) {
		return resumeHeldJobs(this.fetchApi.bind(this), jobIds);
	}
	/**
	* Gets user configuration data and where data should be stored
	*/
	async getUserConfig() {
		return (await this.fetchApi("/users")).json();
	}
	/**
	* Creates a new user
	* @param { string } username
	* @returns The fetch response
	*/
	createUser(username) {
		return this.fetchApi("/users", {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ username })
		});
	}
	/**
	* Gets all setting values for the current user
	* @returns { Promise<string, unknown> } A dictionary of id -> value
	*/
	async getSettings(options) {
		const resp = await this.fetchApi("/settings", options);
		if (resp.status == 401) throw new UnauthorizedError(`Failed to load settings: 401 ${resp.statusText || "Unauthorized"}`);
		return await resp.json();
	}
	/**
	* Gets a setting for the current user
	* @param { string } id The id of the setting to fetch
	* @returns { Promise<unknown> } The setting value
	*/
	async getSetting(id) {
		return (await this.fetchApi(`/settings/${encodeURIComponent(id)}`)).json();
	}
	/**
	* Stores a dictionary of settings for the current user
	*/
	async storeSettings(settings) {
		return this.fetchApi(`/settings`, {
			method: "POST",
			body: JSON.stringify(settings)
		});
	}
	/**
	* Stores a setting for the current user
	*/
	async storeSetting(id, value, options) {
		return this.fetchApi(`/settings/${encodeURIComponent(id)}`, {
			method: "POST",
			body: JSON.stringify(value),
			...options
		});
	}
	/**
	* Gets a user data file for the current user
	*/
	async getUserData(file, options) {
		return this.fetchApi(`/userdata/${encodeURIComponent(file)}`, options);
	}
	/**
	* Stores a user data file for the current user
	* @param { string } file The name of the userdata file to save
	* @param { unknown } data The data to save to the file
	* @param { RequestInit & { stringify?: boolean, throwOnError?: boolean } } [options]
	* @returns { Promise<Response> }
	*/
	async storeUserData(file, data, options = {
		overwrite: true,
		stringify: true,
		throwOnError: true,
		full_info: false
	}) {
		const overwrite = options.overwrite ?? true;
		const fullInfo = options.full_info ?? false;
		const route = `/userdata/${encodeURIComponent(file)}?overwrite=${overwrite}&full_info=${fullInfo}`;
		const resp = await this.fetchApi(route, {
			method: "POST",
			body: options.stringify ? JSON.stringify(data) : data,
			...options
		});
		if (resp.status !== 200) {
			const message = `Error storing user data file '${file}': ${resp.status} ${resp.statusText}`;
			const exists = resp.status === 409 && !overwrite;
			if (!exists || options.reportConflict !== false) reportError(/* @__PURE__ */ new Error(`Error storing user data file: ${resp.status} ${resp.statusText}`), {
				errorType: "userdata_store_failure",
				surface: "platform",
				tags: {
					status: resp.status,
					overwrite,
					full_info: fullInfo
				},
				context: {
					file,
					route: `/userdata/{file}?overwrite=${overwrite}&full_info=${fullInfo}`
				}
			});
			if (options.throwOnError !== false) {
				if (exists) throw new UserDataExistsError(message);
				throw new Error(message);
			}
		}
		return resp;
	}
	/**
	* Deletes a user data file for the current user
	* @param { string } file The name of the userdata file to delete
	*/
	async deleteUserData(file) {
		return await this.fetchApi(`/userdata/${encodeURIComponent(file)}`, { method: "DELETE" });
	}
	/**
	* Move a user data file for the current user
	* @param { string } source The userdata file to move
	* @param { string } dest The destination for the file
	*/
	async moveUserData(source, dest, options = { overwrite: false }) {
		return await this.fetchApi(`/userdata/${encodeURIComponent(source)}/move/${encodeURIComponent(dest)}?overwrite=${options.overwrite}`, { method: "POST" });
	}
	async listUserDataFullInfo(dir) {
		const trimmedDir = trimEnd(dir, "/");
		const resp = await this.fetchApi(`/userdata?dir=${encodeURIComponent(trimmedDir)}&recurse=true&split=false&full_info=true`);
		if (resp.status === 404) return [];
		if (resp.status !== 200) {
			const message = `Error getting user data list '${trimmedDir}': ${resp.status} ${resp.statusText}`;
			throw resp.status === 401 ? new UnauthorizedError(message) : new Error(message);
		}
		return resp.json();
	}
	async getGlobalSubgraphData(id) {
		const resp = await this.fetchApi("/global_subgraphs/" + id);
		if (resp.status !== 200) throw new Error(`Failed to fetch global subgraph '${id}': ${resp.status} ${resp.statusText}`);
		const subgraph = await resp.json();
		if (typeof subgraph !== "object" || subgraph === null || !("data" in subgraph) || typeof subgraph.data !== "string" || !subgraph.data) throw new Error(`Global subgraph '${id}' returned empty data`);
		return subgraph.data;
	}
	async getGlobalSubgraphs() {
		const resp = await this.fetchApi("/global_subgraphs");
		if (resp.status !== 200) return {};
		const subgraphs = await resp.json();
		for (const [k, v] of Object.entries(subgraphs)) if (!v.data) v.data = this.getGlobalSubgraphData(k);
		return subgraphs;
	}
	async getLogs() {
		const url = this.ports.isCloud ? this.apiURL("/logs") : this.internalURL("/logs");
		const { data } = await axios.get(url);
		if (typeof data === "string") return data;
		return data === void 0 ? "" : JSON.stringify(data, null, 2);
	}
	async getRawLogs() {
		const url = this.ports.isCloud ? this.apiURL("/logs/raw") : this.internalURL("/logs/raw");
		return (await axios.get(url)).data;
	}
	async subscribeLogs(enabled) {
		const url = this.ports.isCloud ? this.apiURL("/logs/subscribe") : this.internalURL("/logs/subscribe");
		return await axios.patch(url, {
			enabled,
			clientId: this.clientId
		});
	}
	async getFolderPaths({ signal } = {}) {
		const response = await axios.get(this.internalURL("/folder_paths"), {
			signal,
			timeout: FETCH_RESPONSE_HEADERS_TIMEOUT_MS
		}).catch((error) => {
			if (signal?.aborted) throw error;
			return null;
		});
		if (!response) return {};
		return response.data;
	}
	async freeMemory(options) {
		try {
			let mode = "";
			if (options.freeExecutionCache) mode = "{\"unload_models\": true, \"free_memory\": true}";
			else mode = "{\"unload_models\": true}";
			const res = await this.fetchApi(`/free`, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: mode
			});
			this.ports.onFreeMemory(res.status === 200 ? {
				ok: true,
				freedExecutionCache: options.freeExecutionCache
			} : {
				ok: false,
				reason: "rejected"
			});
		} catch {
			this.ports.onFreeMemory({
				ok: false,
				reason: "unreachable"
			});
		}
	}
	/**
	* Gets the custom nodes i18n data from the server.
	*
	* @returns The custom nodes i18n data
	*/
	async getCustomNodesI18n() {
		return (await axios.get(this.apiURL("/i18n"))).data;
	}
	/**
	* Checks if the server supports a specific feature.
	* @param featureName The name of the feature to check (supports dot notation for nested values)
	* @returns true if the feature is supported, false otherwise
	*/
	serverSupportsFeature(featureName) {
		const override = this.ports.featureFlagOverride(featureName);
		if (override !== void 0) return override === true;
		return get(this.serverFeatureFlags.value, featureName) === true;
	}
	/**
	* Gets a server feature flag value.
	* @param featureName The name of the feature to get (supports dot notation for nested values)
	* @param defaultValue The default value if the feature is not found
	* @returns The feature value or default
	*/
	getServerFeature(featureName, defaultValue) {
		const override = this.ports.featureFlagOverride(featureName);
		if (override !== void 0) return override;
		return get(this.serverFeatureFlags.value, featureName, defaultValue);
	}
	/**
	* Gets all server feature flags.
	* @returns Copy of all server feature flags
	*/
	getServerFeatures() {
		return { ...this.serverFeatureFlags.value };
	}
};
// src/platform/remote/ingest/selectedProject.ts
var selected = shallowRef();
var selection = new AbortController();
var notFoundListeners = /* @__PURE__ */ new Set();
function currentProjectId() {
	return selected.value;
}
function currentProjectScope() {
	const projectId = selected.value;
	return projectId ? {
		projectId,
		signal: selection.signal
	} : void 0;
}
function notifyProjectNotFound(projectId) {
	if (projectId !== selected.value) return;
	for (const listener of notFoundListeners) listener(projectId);
}
// src/base/storage/safeStorage.ts
function isQuotaExceeded(error) {
	return error instanceof DOMException && (error.name === "QuotaExceededError" || error.name === "NS_ERROR_DOM_QUOTA_REACHED" || error.code === 22 || error.code === 1014);
}
function readNative(kind) {
	try {
		return globalThis[kind];
	} catch {
		return;
	}
}
function isReadable(storage) {
	try {
		storage.getItem("__comfy_storage_probe__");
		return true;
	} catch {
		return false;
	}
}
function createMemoryStorage() {
	const data = /* @__PURE__ */ new Map();
	return {
		get length() {
			return data.size;
		},
		clear: () => data.clear(),
		getItem: (key) => data.get(key) ?? null,
		key: (index) => [...data.keys()][index] ?? null,
		removeItem: (key) => {
			data.delete(key);
		},
		setItem: (key, value) => {
			data.set(key, value);
		}
	};
}
var SafeStorage = class {
	chain;
	resolved;
	memory;
	constructor(chain) {
		this.chain = chain;
	}
	resolve() {
		const selected = this.resolved;
		if (selected !== void 0 && selected !== "memory") {
			const storage = readNative(selected);
			if (storage) return {
				backend: selected,
				storage
			};
		}
		if (selected !== "memory") {
			const start = selected === void 0 ? 0 : this.chain.indexOf(selected) + 1;
			for (const backend of this.chain.slice(start)) {
				const storage = readNative(backend);
				if (storage && isReadable(storage)) {
					this.resolved = backend;
					return {
						backend,
						storage
					};
				}
			}
			this.resolved = "memory";
		}
		return {
			backend: "memory",
			storage: this.memory ??= createMemoryStorage()
		};
	}
	reset() {
		this.resolved = void 0;
		this.memory = void 0;
	}
	get backend() {
		return this.resolve().backend;
	}
	get isPersistent() {
		return this.backend !== "memory";
	}
	getItem(key) {
		const outcome = this.read(key);
		return outcome.ok ? outcome.value : null;
	}
	read(key) {
		try {
			return {
				ok: true,
				value: this.resolve().storage.getItem(key)
			};
		} catch (error) {
			return {
				ok: false,
				error
			};
		}
	}
	setItem(key, value) {
		return this.write(key, value).result;
	}
	write(key, value) {
		try {
			this.resolve().storage.setItem(key, value);
			return { result: "ok" };
		} catch (error) {
			return {
				result: isQuotaExceeded(error) ? "quota-exceeded" : "failed",
				error
			};
		}
	}
	removeItem(key) {
		this.remove(key);
	}
	remove(key) {
		try {
			this.resolve().storage.removeItem(key);
			return { ok: true };
		} catch (error) {
			return {
				ok: false,
				error
			};
		}
	}
	keys() {
		try {
			const storage = this.resolve().storage;
			const keys = [];
			for (let i = 0; i < storage.length; i++) {
				const key = storage.key(i);
				if (key !== null) keys.push(key);
			}
			return keys;
		} catch {
			return [];
		}
	}
	asStorage() {
		return this.resolve().storage;
	}
	isStorageArea(area) {
		if (!area) return false;
		try {
			return area === this.resolve().storage;
		} catch {
			return false;
		}
	}
};
var safeLocalStorage = new SafeStorage(["localStorage", "sessionStorage"]);
var safeSessionStorage = new SafeStorage(["sessionStorage"]);
// src/utils/devFeatureFlagOverride.ts
/**
* Gets a dev-time feature flag override from localStorage.
* Stripped from production builds via import.meta.env.DEV tree-shaking.
*
* Returns undefined (not null) as the "no override" sentinel because
* null is a valid JSON value — JSON.parse('null') returns null.
* Using undefined avoids ambiguity between "no override set" and
* "override explicitly set to null".
*
* Usage in browser console:
*   localStorage.setItem('ff:example_enabled', 'true')
*   localStorage.removeItem('ff:example_enabled')
*/
function getDevOverride(flagKey) {}
// src/platform/auth/firebaseIdentity.ts
var firebaseIdentity = {
	onUserChanged: (_a0, ..._aRest) => (..._aRest) => void 0,
	onTokenChanged: (_a0, ..._aRest) => (..._aRest) => void 0,
	initialize: (..._aRest) => void 0,
	currentUser: (..._aRest) => null,
	signInWithGoogle: async (_a0, ..._aRest) => void 0,
	signInWithGitHub: async (_a0, ..._aRest) => void 0,
	signInWithEmail: async (_a0, _a1, ..._aRest) => void 0,
	createUserWithEmail: async (_a0, _a1, ..._aRest) => void 0,
	sendPasswordReset: async (_a0, ..._aRest) => void 0,
	updatePassword: async (_a0, ..._aRest) => void 0,
	signOut: async (..._aRest) => void 0
};
/**
* Gets a session override for any feature flag, requested via `?ff=name` to
* turn it on or `?ff=name:value` for a specific value, repeatable to override
* several flags at once. A nameless `?ff=` clears the session.
*
* The request is captured into `sessionStorage` on the first read, so it
* survives reloads and in-app navigation but dies when the tab closes. Capture
* happens before authentication resolves; the employee check is re-evaluated
* on every read instead, against the SDK's current user. That read carries no
* reactive dependency of its own, so a flag flips on the next read after the
* user is known, not the moment it is.
*
* Returns undefined (not null) as the "no override" sentinel, matching
* `getDevOverride`.
*/
function getSessionOverride(flagKey) {}
// src/scripts/api.ts
function featureFlagOverride(featureName) {}
function notifyFreeMemory(result) {
	const toast = useToast();
	if (result.ok) {
		toast.success(t(result.freedExecutionCache ? "toastMessages.modelsAndCacheCleared" : "toastMessages.modelsUnloaded"), { duration: 3e3 });
		return;
	}
	toast.error(t(result.reason === "rejected" ? "toastMessages.unloadModelsFailed" : "toastMessages.unloadModelsError"));
}
var ComfyApi = ComfyApi$1;
var api = new ComfyApi({
	get isCloud() {
		return false;
	},
	featureFlagOverride,
	onFreeMemory: notifyFreeMemory,
	projectScope: currentProjectScope,
	onProjectNotFound: notifyProjectNotFound
});
window.comfyAPI = window.comfyAPI || {};
window.comfyAPI.api = window.comfyAPI.api || {};
window.comfyAPI.api.ComfyApi = ComfyApi;
window.comfyAPI.api.api = api;
export { zQueueInfo as $, zDeclaredModelFile as A, zAsset as B, zeroUuid as C, validateComfyWorkflow as D, resultItemType as E, parseLinkId as F, zErrorResponse as G, zCatalogTemplatesFullList as H, toLinkId as I, zJobExecutionMetaEntry as J, zGetFeaturesResponse as K, CONFIG as L, zModelFile as M, zNodePackMetadata as N, zClipboardItems as O, toRerouteId as P, zPromptErrorResponse as Q, GET_CONFIG as R, throwIfAborted as S, zResultItem as T, zCatalogTemplatesPage as U, zAssetUpdated as V, zCompleteModelUploadResponse as W, zListCatalogTemplatesQuery as X, zListAssetsResponse as Y, zModelDownloadData as Z, scopeMediaRoute as _, safeLocalStorage as a, chunk as at, combineAbortSignals as b, PromptExecutionError as c, extractApiPrompt as d, zStartModelUploadResponse as et, extractWorkflow as f, webSessionRequests as g, captureMessage as h, getDevOverride as i, trimEnd as it, zLegacyLoadableWorkflow as j, zComfyApiWorkflow as k, UnauthorizedError as l, addBreadcrumb as m, getSessionOverride as n, zUploadImageResponse as nt, safeSessionStorage as o, zJobDetail as p, zJobDeployment as q, firebaseIdentity as r, zWorkflowSidebarFileResponse as rt, currentProjectId as s, api as t, zTaskResponse as tt, UserDataExistsError as u, isMediaRoute as v, zRelayedNodeErrors as w, createTimeoutSignal as x, awaitWithAbort as y, isWidgetValue as z };
