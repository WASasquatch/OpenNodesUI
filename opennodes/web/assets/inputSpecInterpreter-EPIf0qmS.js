import "./rolldown-runtime-CaJFP20m.js";
import { n as reportError } from "./reportError-CbbPP0ts.js";
import { C as string, E as unknown, S as record, T as union, a as _enum, b as number, c as any, l as array, u as boolean, v as literal, w as tuple, x as object } from "./vendor-zod-DJznGzG2.js";
// node_modules/.pnpm/es-toolkit@1.49.0/node_modules/es-toolkit/dist/array/uniq.mjs
/**
* Creates a duplicate-free version of an array.
*
* This function takes an array and returns a new array containing only the unique values
* from the original array, preserving the order of first occurrence.
*
* @template T - The type of elements in the array.
* @param arr - The array to process.
* @returns A new array with only unique values from the original array.
*
* @example
* const array = [1, 2, 2, 3, 4, 4, 5];
* const result = uniq(array);
* // result will be [1, 2, 3, 4, 5]
*/
function uniq(arr) {
	return [...new Set(arr)];
}
// packages/object-info-parser/src/schemas/nodeDefSchema.ts
var CONTROL_OPTIONS = [
	"fixed",
	"increment",
	"decrement",
	"randomize"
];
var RESULT_ITEM_TYPE = _enum([
	"input",
	"output",
	"temp"
]);
var zComboOption = union([string(), number()]);
var zRemoteWidgetConfig = object({
	route: string().url().or(string().startsWith("/")),
	refresh: number().gte(128).safe().or(number().lte(0).safe()).optional(),
	response_key: string().optional(),
	query_params: record(string(), string()).optional(),
	refresh_button: boolean().optional(),
	control_after_refresh: _enum(["first", "last"]).optional(),
	timeout: number().gte(0).optional(),
	max_retries: number().gte(0).optional()
});
var zMultiSelectOption = object({
	placeholder: string().optional(),
	chip: boolean().optional()
});
var zBaseInputOptions = object({
	default: any().optional(),
	defaultInput: boolean().optional(),
	display_name: string().optional(),
	forceInput: boolean().optional(),
	tooltip: string().optional(),
	socketless: boolean().optional(),
	hidden: boolean().optional(),
	advanced: boolean().optional(),
	widgetType: string().optional(),
	/** Backend-only properties. */
	rawLink: boolean().optional(),
	lazy: boolean().optional()
}).passthrough();
var zNumericInputOptions = zBaseInputOptions.extend({
	min: number().optional(),
	max: number().optional(),
	step: number().optional(),
	/** Note: Many node authors are using INT/FLOAT to pass list of INT/FLOAT. */
	default: union([number(), array(number())]).optional(),
	display: _enum([
		"slider",
		"number",
		"knob",
		"gradientslider"
	]).optional()
});
var zIntInputOptions = zNumericInputOptions.extend({
	display: _enum([
		"slider",
		"number",
		"knob",
		"gradientslider",
		"color"
	]).optional(),
	/**
	* If true, a linked widget will be added to the node to select the mode
	* of `control_after_generate`.
	*/
	control_after_generate: union([boolean(), _enum(CONTROL_OPTIONS)]).optional()
});
var zColorStop = object({
	offset: number(),
	color: tuple([
		number(),
		number(),
		number()
	])
});
var zFloatInputOptions = zNumericInputOptions.extend({
	round: union([number(), literal(false)]).optional(),
	gradient_stops: array(zColorStop).optional()
});
var zBooleanInputOptions = zBaseInputOptions.extend({
	label_on: string().optional(),
	label_off: string().optional(),
	default: boolean().optional()
});
var zStringInputOptions = zBaseInputOptions.extend({
	default: string().optional(),
	multiline: boolean().optional(),
	dynamicPrompts: boolean().optional(),
	defaultVal: string().optional(),
	placeholder: string().optional()
});
var zComboInputOptions = zBaseInputOptions.extend({
	control_after_generate: union([boolean(), _enum(CONTROL_OPTIONS)]).optional(),
	image_upload: boolean().optional(),
	image_folder: RESULT_ITEM_TYPE.optional(),
	allow_batch: boolean().optional(),
	video_upload: boolean().optional(),
	audio_upload: boolean().optional(),
	mesh_upload: boolean().optional(),
	upload_subfolder: string().optional(),
	animated_image_upload: boolean().optional(),
	options: array(zComboOption).optional(),
	remote: zRemoteWidgetConfig.optional(),
	/** Whether the widget is a multi-select widget. */
	multi_select: zMultiSelectOption.optional()
});
/** The backend serialises `("IMAGE",)` as `["IMAGE"]`, so options may be absent. */
function zInputSpecTuple(type, options) {
	return union([tuple([type]), tuple([type, options.optional()])]);
}
var zIntInputSpec = zInputSpecTuple(literal("INT"), zIntInputOptions);
var zFloatInputSpec = zInputSpecTuple(literal("FLOAT"), zFloatInputOptions);
var zBooleanInputSpec = zInputSpecTuple(literal("BOOLEAN"), zBooleanInputOptions);
var zStringInputSpec = zInputSpecTuple(literal("STRING"), zStringInputOptions);
/**
* Legacy combo syntax.
* @deprecated Use `zComboInputSpecV2` instead.
*/
var zComboInputSpec = zInputSpecTuple(array(zComboOption), zComboInputOptions);
var zComboInputSpecV2 = zInputSpecTuple(literal("COMBO"), zComboInputOptions);
function isComboInputSpecV1(inputSpec) {
	return Array.isArray(inputSpec[0]);
}
function isIntInputSpec(inputSpec) {
	return inputSpec[0] === "INT";
}
function isFloatInputSpec(inputSpec) {
	return inputSpec[0] === "FLOAT";
}
function isComboInputSpecV2(inputSpec) {
	return inputSpec[0] === "COMBO";
}
function isComboInputSpec(inputSpec) {
	return isComboInputSpecV1(inputSpec) || isComboInputSpecV2(inputSpec);
}
function isMediaUploadComboInput(inputSpec) {
	const [inputName, inputOptions] = inputSpec;
	if (!inputOptions) return false;
	return (inputOptions["image_upload"] === true || inputOptions["video_upload"] === true || inputOptions["animated_image_upload"] === true) && (isComboInputSpecV1(inputSpec) || inputName === "COMBO");
}
/**
* Get the type of an input spec.
*
* @param inputSpec - The input spec to get the type of.
* @returns The type of the input spec.
*/
function getInputSpecType(inputSpec) {
	return isComboInputSpec(inputSpec) ? "COMBO" : inputSpec[0];
}
/**
* Get the combo options from a combo input spec.
*
* @param inputSpec - The input spec to get the combo options from.
* @returns The combo options.
*/
function getComboSpecComboOptions(inputSpec) {
	return (isComboInputSpecV2(inputSpec) ? inputSpec[1]?.options : inputSpec[0]) ?? [];
}
var excludedLiterals = /* @__PURE__ */ new Set([
	"INT",
	"FLOAT",
	"BOOLEAN",
	"STRING",
	"COMBO",
	"COMFY_DYNAMICGROUP_V3"
]);
var zCustomInputSpec = zInputSpecTuple(string().refine((value) => !excludedLiterals.has(value)), zBaseInputOptions);
var zWidgetInputSpec = union([
	zIntInputSpec,
	zFloatInputSpec,
	zBooleanInputSpec,
	zStringInputSpec,
	zComboInputSpec,
	zComboInputSpecV2
]);
var zDynamicGroupFields = record(string().min(1).refine((name) => !name.includes("."), "DynamicGroup field names must not contain dots"), union([zWidgetInputSpec, zCustomInputSpec]).refine((spec) => typeof spec[0] !== "string" || !isDynamicControlType(spec[0]), "DynamicGroup fields must not contain dynamic inputs").refine((spec) => !spec[1]?.forceInput, "DynamicGroup fields must not force input sockets"));
var zDynamicGroupInputSpec = tuple([literal("COMFY_DYNAMICGROUP_V3"), zBaseInputOptions.extend({
	template: object({
		required: zDynamicGroupFields.optional(),
		optional: zDynamicGroupFields.optional()
	}).refine((template) => Object.keys({
		...template.required,
		...template.optional
	}).length > 0, "DynamicGroup template must contain a field").refine((template) => !Object.keys(template.required ?? {}).some((name) => Object.hasOwn(template.optional ?? {}, name)), "DynamicGroup field names must be unique"),
	min: number().int().nonnegative().default(0),
	max: number().int().positive().max(20).default(20),
	group_name: string().optional()
}).refine(({ min, max }) => min <= max, {
	message: "DynamicGroup min must not exceed max",
	path: ["min"]
})]);
var zInputSpec = union([
	zWidgetInputSpec,
	zDynamicGroupInputSpec,
	zCustomInputSpec
]);
var zComfyInputsSpec = object({
	required: record(string(), zInputSpec).optional(),
	optional: record(string(), zInputSpec).optional(),
	hidden: record(string(), any()).optional()
});
var zComfyNodeDataType = string();
var zComfyComboOutput = array(zComboOption);
var zComfyOutputTypesSpec = array(union([zComfyNodeDataType, zComfyComboOutput]));
/**
* Widget dependency with type information.
* Provides strong type enforcement for JSONata evaluation context.
*/
var zWidgetDependency = object({
	name: string(),
	type: string()
});
/**
* Schema for price badge depends_on field.
* Specifies which widgets and inputs the pricing expression depends on.
* Widgets must be specified as objects with name and type.
*/
var zPriceBadgeDepends = object({
	widgets: array(zWidgetDependency).optional().default([]),
	inputs: array(string()).optional().default([]),
	/**
	* Autogrow input group names to track.
	* For each group, the count of connected inputs will be available in the
	* JSONata context as `g.<groupName>`.
	* Example: `input_groups: ["reference_videos"]` makes `g.reference_videos`
	* available with the count of connected inputs like `reference_videos.character1`, etc.
	*/
	input_groups: array(string()).optional().default([])
});
/**
* Schema for price badge definition.
* Used to calculate and display pricing information for API nodes.
* The `expr` field contains a JSONata expression that returns a PricingResult.
*/
var zPriceBadge = object({
	engine: literal("jsonata").optional().default("jsonata"),
	depends_on: zPriceBadgeDepends.optional().default({
		widgets: [],
		inputs: [],
		input_groups: []
	}),
	expr: string()
});
object({
	input: zComfyInputsSpec.optional(),
	output: zComfyOutputTypesSpec.optional(),
	output_is_list: array(boolean()).optional(),
	output_name: array(string()).optional(),
	output_tooltips: array(string()).optional(),
	output_matchtypes: array(string().optional()).optional(),
	name: string(),
	display_name: string(),
	description: string(),
	help: string().optional(),
	category: string(),
	main_category: string().optional(),
	output_node: boolean(),
	python_module: string(),
	deprecated: boolean().optional(),
	experimental: boolean().optional(),
	dev_only: boolean().optional(),
	/**
	* Whether the node is an API node. Running API nodes requires login to
	* Comfy Org account.
	* https://docs.comfy.org/tutorials/api-nodes/overview
	*/
	api_node: boolean().optional(),
	/**
	* Specifies the order of inputs for each input category.
	* Used to ensure consistent widget ordering regardless of JSON serialization.
	* Keys are 'required', 'optional', etc., values are arrays of input names.
	*/
	input_order: record(string(), array(string())).optional(),
	/**
	* Alternative names for search. Useful for synonyms, abbreviations,
	* or old names after renaming a node.
	*/
	search_aliases: array(string()).optional(),
	/**
	* Price badge definition for API nodes.
	* Contains a JSONata expression to calculate pricing based on widget values
	* and input connectivity.
	*/
	price_badge: zPriceBadge.optional(),
	/** Category for the Essentials tab. If set, the node appears in Essentials. */
	essentials_category: string().optional(),
	/** Whether the blueprint is a global/installed blueprint (not user-created). */
	isGlobal: boolean().optional(),
	/**
	* An optional ordered list of widget names to be used when migrating a
	* workflow that lacks widgets_values_named. Only useful if the order of
	* widgets is changed after the introduction of widgets_values_named.
	*/
	fallbackWidgetsValuesNames: array(string()).optional()
});
var zAutogrowOptions = object({
	...zBaseInputOptions.shape,
	template: object({
		input: zComfyInputsSpec,
		names: array(string()).optional(),
		max: number().optional(),
		min: number().optional(),
		prefix: string().optional()
	})
});
var zDynamicComboOption = object({
	inputs: zComfyInputsSpec,
	key: string()
});
var zDynamicComboBody = zBaseInputOptions.extend({ options: array(zDynamicComboOption) });
var zDynamicComboInputSpec = tuple([literal("COMFY_DYNAMICCOMBO_V3"), zDynamicComboBody]);
/**
* V2 object form of a DynamicCombo spec.
*
* `options` is deliberately left unvalidated here so that a single malformed
* option does not discard its well-formed siblings. Consumers that need the
* option bodies should validate each element with {@link zDynamicComboOption}.
*/
var zDynamicComboSpecV2 = zBaseInputOptions.extend({
	type: literal("COMFY_DYNAMICCOMBO_V3"),
	options: array(unknown())
});
var zMatchTypeOptions = object({
	...zBaseInputOptions.shape,
	type: literal("COMFY_MATCHTYPE_V3"),
	template: object({
		allowed_types: string(),
		template_id: string()
	})
});
/**
* Input types whose spec is a container or constraint rather than a concrete
* slot type. Every surface that resolves, renders or rewrites node inputs has
* to special-case these, so they are enumerated once here; keying a registry
* on {@link DynamicControlType} makes a missing entry a type error rather than
* a silent gap.
*/
var DYNAMIC_CONTROL_TYPES = [
	"COMFY_DYNAMICGROUP_V3",
	"COMFY_AUTOGROW_V3",
	"COMFY_DYNAMICCOMBO_V3",
	"COMFY_MATCHTYPE_V3"
];
function isDynamicControlType(type) {
	return DYNAMIC_CONTROL_TYPES.includes(type);
}
// src/utils/treeUtil.ts
function buildTree(items, key) {
	const root = {
		key: "root",
		label: "root",
		children: []
	};
	const map = { root };
	for (const item of items) {
		const keys = key(item);
		let parent = root;
		for (let i = 0; i < keys.length; i++) {
			const k = keys[i];
			if (k === "" && i === keys.length - 1) break;
			const id = parent.key + "/" + k;
			if (!Object.hasOwn(map, id)) {
				const node = {
					key: id,
					label: k,
					leaf: false,
					children: []
				};
				map[id] = node;
				parent.children?.push(node);
			}
			parent = map[id];
		}
		parent.leaf = keys[keys.length - 1] !== "";
		parent.data = item;
	}
	return root;
}
/**
* If a tree root has exactly one non-leaf child folder, promote that
* folder's children up to the root level, removing the redundant layer.
*/
function unwrapTreeRoot(tree) {
	if (tree.children?.length === 1 && !tree.children[0].leaf && (tree.children[0].children?.length ?? 0) > 0) return {
		...tree,
		children: tree.children[0].children
	};
	return tree;
}
function flattenTree(tree) {
	const result = [];
	const stack = [tree];
	while (stack.length) {
		const node = stack.pop();
		if (node.leaf && node.data) result.push(node.data);
		stack.push(...node.children ?? []);
	}
	return result;
}
/**
* Sort the children of the node recursively.
* @param node - The node to sort.
* @param options - The options for sorting.
* @param options.groupLeaf - Whether to group leaf nodes together.
* @returns The sorted node.
*/
function sortedTree(node, { groupLeaf = false } = {}) {
	const newNode = { ...node };
	if (node.children) {
		if (groupLeaf) {
			const folders = node.children.filter((child) => !child.leaf);
			const files = node.children.filter((child) => child.leaf);
			const sortedFolders = folders.sort((a, b) => a.label.localeCompare(b.label));
			const sortedFiles = files.sort((a, b) => a.label.localeCompare(b.label));
			newNode.children = [...sortedFolders.map((folder) => sortedTree(folder, { groupLeaf: true })), ...sortedFiles];
		} else newNode.children = [...node.children].sort((a, b) => a.label.localeCompare(b.label)).map((child) => sortedTree(child, { groupLeaf: false }));
	}
	return newNode;
}
var findNodeByKey = (root, key) => {
	if (root.key === key) return root;
	if (!root.children) return null;
	for (const child of root.children) {
		const result = findNodeByKey(child, key);
		if (result) return result;
	}
	return null;
};
/**
* Deep clone a tree node and its children.
* @param node - The node to clone.
* @returns A deep clone of the node.
*/
function cloneTree(node) {
	const clone = { ...node };
	if (node.children && node.children.length > 0) clone.children = node.children.map((child) => cloneTree(child));
	return clone;
}
/**
* Merge a subtree into the tree.
* @param root - The root of the tree.
* @param subtree - The subtree to merge.
* @returns A new tree with the subtree merged.
*/
var combineTrees = (root, subtree) => {
	const newRoot = cloneTree(root);
	const parent = findNodeByKey(newRoot, subtree.key.slice(0, subtree.key.lastIndexOf("/")));
	if (parent) {
		parent.children ??= [];
		parent.children.push(cloneTree(subtree));
	}
	return newRoot;
};
// packages/object-info-parser/src/migration.ts
/**
* Transforms a V1 node definition to V2 format
* @param nodeDefV1 The V1 node definition to transform
* @returns The transformed V2 node definition
*/
function transformNodeDefV1ToV2(nodeDefV1) {
	const inputs = {};
	if (nodeDefV1.input?.required) Object.entries(nodeDefV1.input.required).forEach(([name, inputSpecV1]) => {
		inputs[name] = transformInputSpecV1ToV2(inputSpecV1, {
			name,
			isOptional: false
		});
	});
	if (nodeDefV1.input?.optional) Object.entries(nodeDefV1.input.optional).forEach(([name, inputSpecV1]) => {
		inputs[name] = transformInputSpecV1ToV2(inputSpecV1, {
			name,
			isOptional: true
		});
	});
	const outputs = [];
	if (nodeDefV1.output) {
		if (Array.isArray(nodeDefV1.output)) nodeDefV1.output.forEach((outputType, index) => {
			const outputSpec = {
				index,
				name: nodeDefV1.output_name?.[index] || `output_${index}`,
				type: Array.isArray(outputType) ? "COMBO" : outputType,
				is_list: nodeDefV1.output_is_list?.[index] || false,
				tooltip: nodeDefV1.output_tooltips?.[index]
			};
			if (Array.isArray(outputType)) outputSpec.options = outputType;
			outputs.push(outputSpec);
		});
		else console.warn("nodeDefV1.output is not an array:", nodeDefV1.output);
	}
	return {
		inputs,
		outputs,
		hidden: nodeDefV1.input?.hidden,
		name: nodeDefV1.name,
		display_name: nodeDefV1.display_name,
		description: nodeDefV1.description,
		category: nodeDefV1.category,
		output_node: nodeDefV1.output_node,
		python_module: nodeDefV1.python_module,
		deprecated: nodeDefV1.deprecated,
		experimental: nodeDefV1.experimental
	};
}
/**
* Transforms a V1 input specification to V2 format
* @param inputSpecV1 The V1 input specification to transform
* @param name The name of the input
* @param isOptional Whether the input is optional
* @returns The transformed V2 input specification
*/
function transformInputSpecV1ToV2(inputSpecV1, kwargs) {
	const { name, isOptional = false } = kwargs;
	const options = inputSpecV1[1] || {};
	const baseProps = {
		name,
		isOptional,
		...options
	};
	if (isComboInputSpec(inputSpecV1)) return {
		type: "COMBO",
		...baseProps,
		options: isComboInputSpecV1(inputSpecV1) ? inputSpecV1[0] : getComboSpecComboOptions(inputSpecV1)
	};
	else if (inputSpecV1[0] === "CHART") {
		const { type, ...chartOptions } = options;
		const chartType = type === "bar" || type === "line" ? type : options.chartType === "bar" || options.chartType === "line" ? options.chartType : void 0;
		return {
			type: "CHART",
			name,
			isOptional,
			...chartOptions,
			chartType
		};
	} else if (inputSpecV1[0] === "COMFY_DYNAMICCOMBO_V3" && inputSpecV1[1] === void 0) return {
		type: "COMFY_DYNAMICCOMBO_V3",
		...baseProps,
		options: []
	};
	else if (typeof inputSpecV1[0] === "string") return {
		type: inputSpecV1[0],
		...baseProps
	};
	return {
		type: "UNKNOWN",
		...baseProps
	};
}
function transformInputSpecV2ToV1(inputSpecV2) {
	return [inputSpecV2.type, inputSpecV2];
}
// packages/object-info-parser/src/inputSpecInterpreter.ts
var none = () => [];
function splitSlotTypes(type) {
	if (typeof type !== "string") return [];
	return type.split(",").map((part) => part.trim()).filter(Boolean);
}
function createInputSpecInterpreter(warnSpecDrift, { skipValidation = () => false } = {}) {
	function parseSpec(schema, spec, option) {
		const value = option ? option.option : spec;
		if (skipValidation()) return [value];
		const parsed = schema.safeParse(value);
		if (parsed.success) return [parsed.data];
		warnSpecDrift(spec, parsed.error, option?.index);
		return [];
	}
	const parsedOptionCache = /* @__PURE__ */ new WeakMap();
	function parseDynamicComboOptions(spec) {
		return parseSpec(zDynamicComboSpecV2, spec).flatMap(({ options }) => options.flatMap((option, index) => {
			if (skipValidation()) return [option];
			const cached = typeof option === "object" && option !== null ? parsedOptionCache.get(option) : void 0;
			const parsedOption = cached ?? zDynamicComboOption.safeParse(option);
			if (!cached && typeof option === "object" && option !== null) parsedOptionCache.set(option, parsedOption);
			if (!parsedOption.success) {
				warnSpecDrift(spec, parsedOption.error, index);
				return [];
			}
			return [parsedOption.data];
		}));
	}
	const dynamicControls = {
		COMFY_DYNAMICGROUP_V3: {
			nestedInputs: (spec) => parseSpec(zDynamicGroupInputSpec.def.items[1], spec).map(({ template }) => template),
			ownTypes: none
		},
		COMFY_AUTOGROW_V3: {
			nestedInputs: (spec) => parseSpec(zAutogrowOptions, spec).map(({ template }) => template.input),
			ownTypes: none
		},
		COMFY_DYNAMICCOMBO_V3: {
			nestedInputs: (spec) => parseDynamicComboOptions(spec).map(({ inputs }) => inputs),
			ownTypes: none
		},
		COMFY_MATCHTYPE_V3: {
			nestedInputs: none,
			ownTypes: (spec) => parseSpec(zMatchTypeOptions, spec).flatMap(({ template }) => splitSlotTypes(template.allowed_types))
		}
	};
	function dynamicControlFor(spec) {
		return isDynamicControlType(spec.type) ? dynamicControls[spec.type] : void 0;
	}
	function* walkNestedInputSpecs(spec) {
		const control = dynamicControlFor(spec);
		if (!control) return;
		for (const inputs of control.nestedInputs(spec)) for (const child of toInputSpecsV2(inputs)) {
			yield child;
			yield* walkNestedInputSpecs(child);
		}
	}
	function* toInputSpecsV2(inputs) {
		const groups = [{
			specs: inputs.required,
			isOptional: false
		}, {
			specs: inputs.optional,
			isOptional: true
		}];
		for (const { specs, isOptional } of groups) for (const [name, specV1] of Object.entries(specs ?? {})) yield transformInputSpecV1ToV2(specV1, {
			name,
			isOptional
		});
	}
	function inputSpecTree(spec) {
		return [spec, ...walkNestedInputSpecs(spec)];
	}
	function ownSlotTypes(spec) {
		const control = dynamicControlFor(spec);
		return control ? control.ownTypes(spec) : splitSlotTypes(spec.type);
	}
	function dynamicComboOptionKeys(spec) {
		if (spec.type !== "COMFY_DYNAMICCOMBO_V3") return [];
		return parseDynamicComboOptions(spec).map(({ key }) => key);
	}
	function dynamicComboOptionTypes(spec) {
		if (spec.type !== "COMFY_DYNAMICCOMBO_V3") return [];
		return parseDynamicComboOptions(spec).map(({ key, inputs }) => ({
			key,
			types: [...toInputSpecsV2(inputs)].flatMap(inputSpecTree).flatMap(ownSlotTypes)
		}));
	}
	function matchTypeTemplate(spec) {
		if (spec.type !== "COMFY_MATCHTYPE_V3") return void 0;
		return parseSpec(zMatchTypeOptions, spec).map(({ template }) => ({
			templateId: template.template_id,
			allowedTypes: splitSlotTypes(template.allowed_types)
		})).at(0);
	}
	/** Top-level and nested input specs, deduped by name with the first occurrence kept. */
	function flattenInputSpecs(inputs) {
		const seenNames = /* @__PURE__ */ new Set();
		return Object.values(inputs).flatMap(inputSpecTree).filter(({ name }) => {
			if (seenNames.has(name)) return false;
			seenNames.add(name);
			return true;
		});
	}
	/** Every slot type an input could expose across all DynamicCombo options; for search only. */
	function collectSearchableInputTypes(input) {
		return inputSpecTree(input).flatMap(ownSlotTypes);
	}
	/** Every slot type an output could produce, resolving MatchType outputs to their template's allowed types. */
	function collectSearchableOutputTypes(outputs, inputs, outputMatchTypes) {
		if (!outputs.some((output) => output.type === "COMFY_MATCHTYPE_V3")) return outputs.flatMap((output) => splitSlotTypes(output.type));
		const allowedTypesByTemplate = /* @__PURE__ */ new Map();
		for (const spec of Object.values(inputs).flatMap(inputSpecTree)) {
			const template = matchTypeTemplate(spec);
			if (!template) continue;
			const seen = allowedTypesByTemplate.get(template.templateId) ?? [];
			allowedTypesByTemplate.set(template.templateId, [.../* @__PURE__ */ new Set([...seen, ...template.allowedTypes])]);
		}
		return outputs.flatMap((output) => {
			if (output.type !== "COMFY_MATCHTYPE_V3") return splitSlotTypes(output.type);
			const templateId = outputMatchTypes?.[output.index];
			return templateId ? allowedTypesByTemplate.get(templateId) ?? [] : [];
		});
	}
	return {
		splitSlotTypes,
		inputSpecTree,
		ownSlotTypes,
		dynamicComboOptionKeys,
		dynamicComboOptionTypes,
		matchTypeTemplate,
		flattenInputSpecs,
		collectSearchableInputTypes,
		collectSearchableOutputTypes
	};
}
// src/core/graph/nodeDef/inputSpecInterpreter.ts
var MAX_SPEC_DRIFT_REPORTS = 10;
var reportedSpecDrift = /* @__PURE__ */ new Set();
var warnSpecDrift = (spec, error, optionIndex) => {
	const location = JSON.stringify([
		spec.name,
		spec.type,
		optionIndex
	]);
	if (reportedSpecDrift.has(location) || reportedSpecDrift.size >= MAX_SPEC_DRIFT_REPORTS) return;
	reportedSpecDrift.add(location);
	reportError(/* @__PURE__ */ new Error("Unable to parse dynamic node input specification"), {
		surface: "graph",
		errorType: "error_parsing_node_input_spec",
		tags: {
			failure_kind: "degraded",
			feature_area: "node_definition",
			operation: "parse_input_spec",
			outcome: "recovered"
		},
		context: {
			controlType: spec.type,
			optionIndex,
			issueCount: error.issues.length
		},
		level: "warning"
	});
};
var validatedInputSpecInterpreter = createInputSpecInterpreter(warnSpecDrift);
var inputSpecInterpreter = createInputSpecInterpreter(warnSpecDrift, { skipValidation: () => false });
var { inputSpecTree, ownSlotTypes, dynamicComboOptionKeys, dynamicComboOptionTypes, flattenInputSpecs, collectSearchableOutputTypes } = validatedInputSpecInterpreter;
export { zComboInputOptions as A, isFloatInputSpec as C, zBaseInputOptions as D, zAutogrowOptions as E, zMatchTypeOptions as F, zStringInputOptions as I, uniq as L, zDynamicGroupInputSpec as M, zFloatInputOptions as N, zBooleanInputOptions as O, zIntInputOptions as P, isComboInputSpecV2 as S, isMediaUploadComboInput as T, unwrapTreeRoot as _, inputSpecInterpreter as a, isComboInputSpec as b, validatedInputSpecInterpreter as c, transformNodeDefV1ToV2 as d, buildTree as f, sortedTree as g, flattenTree as h, flattenInputSpecs as i, zDynamicComboInputSpec as j, zColorStop as k, transformInputSpecV1ToV2 as l, findNodeByKey as m, dynamicComboOptionKeys as n, inputSpecTree as o, combineTrees as p, dynamicComboOptionTypes as r, ownSlotTypes as s, collectSearchableOutputTypes as t, transformInputSpecV2ToV1 as u, getComboSpecComboOptions as v, isIntInputSpec as w, isComboInputSpecV1 as x, getInputSpecType as y };
