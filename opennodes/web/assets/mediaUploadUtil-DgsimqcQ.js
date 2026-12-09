import "./rolldown-runtime-CaJFP20m.js";
import { G as sumBy } from "./dialogService-BB1XGQtq.js";
import { A as zComboInputOptions, D as zBaseInputOptions, I as zStringInputOptions, N as zFloatInputOptions, O as zBooleanInputOptions, P as zIntInputOptions, k as zColorStop } from "./inputSpecInterpreter-EPIf0qmS.js";
import { C as string, E as unknown, S as record, T as union, a as _enum, b as number, c as any, l as array, u as boolean, v as literal, w as tuple, x as object } from "./vendor-zod-DJznGzG2.js";
// node_modules/.pnpm/es-toolkit@1.49.0/node_modules/es-toolkit/dist/array/uniqWith.mjs
/**
* Returns a new array containing only the unique elements from the original array,
* based on the values returned by the comparator function.
*
* @template T - The type of elements in the array.
* @param arr - The array to process.
* @param areItemsEqual - The function used to compare the array elements.
* @returns A new array containing only the unique elements from the original array, based on the values returned by the comparator function.
*
* @example
* ```ts
* uniqWith([1.2, 1.5, 2.1, 3.2, 5.7, 5.3, 7.19], (a, b) => Math.abs(a - b) < 1);
* // [1.2, 3.2, 5.7, 7.19]
* ```
*/
function uniqWith(arr, areItemsEqual) {
	const result = [];
	for (let i = 0; i < arr.length; i++) {
		const item = arr[i];
		if (result.every((v) => !areItemsEqual(v, item))) result.push(item);
	}
	return result;
}
// src/core/graph/widgets/comboValueOrder.ts
var FILENAME = /\.[a-z][a-z0-9]{0,15}$/i;
/**
* Case-insensitively sorts a server-sorted file list, keeping entries that are
* not filenames before or after it, such as `None` or `pixel_space`, in place.
* Other lists keep their order.
*/
function sortFilenamesCaseInsensitive(values, name = String) {
	const isFile = values.map((value) => FILENAME.test(name(value)));
	const start = isFile.indexOf(true);
	const end = isFile.lastIndexOf(true) + 1;
	const files = values.slice(start, end).map(name);
	return start >= 0 && isFile.slice(start, end).every(Boolean) && files.every((entry, index) => index === 0 || files[index - 1] <= entry) ? [
		...values.slice(0, start),
		...values.slice(start, end).sort((a, b) => compareLowercase(name(a), name(b))),
		...values.slice(end)
	] : [...values];
}
function compareLowercase(a, b) {
	const left = a.toLocaleLowerCase();
	const right = b.toLocaleLowerCase();
	return left < right ? -1 : left > right ? 1 : 0;
}
// packages/object-info-parser/src/schemas/nodeDefSchemaV2.ts
var zIntInputSpec = zIntInputOptions.extend({
	type: literal("INT"),
	name: string(),
	isOptional: boolean().optional()
});
var zFloatInputSpec = zFloatInputOptions.extend({
	type: literal("FLOAT"),
	name: string(),
	isOptional: boolean().optional()
});
var zBooleanInputSpec = zBooleanInputOptions.extend({
	type: literal("BOOLEAN"),
	name: string(),
	isOptional: boolean().optional()
});
var zStringInputSpec = zStringInputOptions.extend({
	type: literal("STRING"),
	name: string(),
	isOptional: boolean().optional()
});
var zComboInputSpec = zComboInputOptions.extend({
	type: literal("COMBO"),
	name: string(),
	isOptional: boolean().optional()
});
var zColorInputSpec = zBaseInputOptions.extend({
	type: literal("COLOR"),
	name: string(),
	isOptional: boolean().optional(),
	default: string().optional(),
	options: object({ default: string().optional() }).optional()
});
var zImageInputSpec = zBaseInputOptions.extend({
	type: literal("IMAGE"),
	name: string(),
	isOptional: boolean().optional(),
	options: record(string(), unknown()).optional()
});
var zImageCompareInputSpec = zBaseInputOptions.extend({
	type: literal("IMAGECOMPARE"),
	name: string(),
	isOptional: boolean().optional(),
	options: record(string(), unknown()).optional()
});
var zBoundingBoxInputSpec = zBaseInputOptions.extend({
	type: literal("BOUNDING_BOX"),
	name: string(),
	isOptional: boolean().optional(),
	component: _enum(["ImageCrop"]).optional(),
	default: object({
		x: number(),
		y: number(),
		width: number(),
		height: number()
	}).optional()
});
var zMarkdownInputSpec = zBaseInputOptions.extend({
	type: literal("MARKDOWN"),
	name: string(),
	isOptional: boolean().optional(),
	default: string().optional()
});
var zChartInputSpec = zBaseInputOptions.extend({
	type: literal("CHART"),
	name: string(),
	isOptional: boolean().optional(),
	chartType: _enum(["bar", "line"]).optional(),
	data: record(string(), unknown()).optional(),
	options: object({
		type: _enum(["bar", "line"]).optional(),
		data: record(string(), unknown()).optional()
	}).optional()
});
var zGalleriaInputSpec = zBaseInputOptions.extend({
	type: literal("GALLERIA"),
	name: string(),
	isOptional: boolean().optional(),
	images: array(string()).optional(),
	options: object({ images: array(string()).optional() }).optional()
});
var zColorsInputSpec = zBaseInputOptions.extend({
	type: literal("COLORS"),
	name: string(),
	isOptional: boolean().optional(),
	default: array(string()).optional()
});
var zBoundingBoxesInputSpec = zBaseInputOptions.extend({
	type: literal("BOUNDING_BOXES"),
	name: string(),
	isOptional: boolean().optional(),
	default: array(object({
		x: number(),
		y: number(),
		width: number(),
		height: number(),
		metadata: object({
			type: _enum(["obj", "text"]),
			text: string(),
			desc: string(),
			palette: array(string())
		})
	})).optional(),
	max_boxes: number().int().positive().optional()
});
var zTextareaInputSpec = zBaseInputOptions.extend({
	type: literal("TEXTAREA"),
	name: string(),
	isOptional: boolean().optional(),
	rows: number().optional(),
	cols: number().optional(),
	default: string().optional(),
	options: object({
		rows: number().optional(),
		cols: number().optional(),
		default: string().optional()
	}).optional()
});
var zCurvePoint = tuple([number(), number()]);
var zCurveData = object({
	points: array(zCurvePoint),
	interpolation: _enum(["monotone_cubic", "linear"])
});
var zCurveInputSpec = zBaseInputOptions.extend({
	type: literal("CURVE"),
	name: string(),
	isOptional: boolean().optional(),
	default: zCurveData.optional()
});
var zRangeValue = object({
	min: number(),
	max: number(),
	midpoint: number().optional()
});
var zRangeInputSpec = zBaseInputOptions.extend({
	type: literal("RANGE"),
	name: string(),
	isOptional: boolean().optional(),
	default: zRangeValue.optional(),
	display: _enum([
		"plain",
		"gradient",
		"histogram"
	]).optional(),
	gradient_stops: array(zColorStop).optional(),
	show_midpoint: boolean().optional(),
	midpoint_scale: _enum(["linear", "gamma"]).optional(),
	value_min: number().optional(),
	value_max: number().optional()
});
var zVideoEditValue = object({
	trim: object({
		start_time: number(),
		duration: number()
	}).optional(),
	crop: object({
		x: number(),
		y: number(),
		width: number(),
		height: number()
	}).optional()
});
var zVideoEditInputSpec = zBaseInputOptions.extend({
	type: literal("VIDEO_EDIT"),
	name: string(),
	isOptional: boolean().optional(),
	features: array(_enum(["trim", "crop"])).optional(),
	default: zVideoEditValue.optional()
});
var zVideoConcatInputSpec = zBaseInputOptions.extend({
	type: literal("VIDEO_CONCAT"),
	name: string(),
	isOptional: boolean().optional(),
	source: string(),
	default: object({ order: array(string()).optional() }).optional()
});
var zResolutionPreviewInputSpec = zBaseInputOptions.extend({
	type: literal("RESOLUTION_PREVIEW"),
	name: string(),
	isOptional: boolean().optional(),
	ratio_widget: string().optional(),
	megapixels_widget: string().optional(),
	multiple_widget: string().optional()
});
var zCustomInputSpec = zBaseInputOptions.extend({
	type: string(),
	name: string(),
	isOptional: boolean().optional()
});
var zInputSpec = union([
	zIntInputSpec,
	zFloatInputSpec,
	zBooleanInputSpec,
	zStringInputSpec,
	zComboInputSpec,
	zColorInputSpec,
	zImageInputSpec,
	zImageCompareInputSpec,
	zBoundingBoxInputSpec,
	zMarkdownInputSpec,
	zChartInputSpec,
	zGalleriaInputSpec,
	zColorsInputSpec,
	zBoundingBoxesInputSpec,
	zTextareaInputSpec,
	zCurveInputSpec,
	zRangeInputSpec,
	zVideoEditInputSpec,
	zVideoConcatInputSpec,
	zResolutionPreviewInputSpec,
	zCustomInputSpec
]);
var zOutputSpec = object({
	index: number(),
	name: string(),
	type: string(),
	is_list: boolean(),
	options: array(any()).optional(),
	tooltip: string().optional()
});
object({
	inputs: record(string(), zInputSpec),
	outputs: array(zOutputSpec),
	hidden: record(string(), unknown()).optional(),
	name: string(),
	display_name: string(),
	description: string(),
	help: string().optional(),
	category: string(),
	output_node: boolean(),
	python_module: string(),
	deprecated: boolean().optional(),
	experimental: boolean().optional(),
	dev_only: boolean().optional(),
	api_node: boolean().optional()
});
var isIntInputSpec = (inputSpec) => {
	return inputSpec.type === "INT";
};
var isFloatInputSpec = (inputSpec) => {
	return inputSpec.type === "FLOAT";
};
var isBooleanInputSpec = (inputSpec) => {
	return inputSpec.type === "BOOLEAN";
};
var isStringInputSpec = (inputSpec) => {
	return inputSpec.type === "STRING";
};
var isComboInputSpec = (inputSpec) => {
	return inputSpec.type === "COMBO";
};
var isChartInputSpec = (inputSpec) => {
	return inputSpec.type === "CHART";
};
var isColorInputSpec = (inputSpec) => {
	return inputSpec.type === "COLOR";
};
var isTextareaInputSpec = (inputSpec) => {
	return inputSpec.type === "TEXTAREA";
};
var isGalleriaInputSpec = (inputSpec) => {
	return inputSpec.type === "GALLERIA";
};
var isVideoConcatInputSpec = (inputSpec) => {
	return inputSpec.type === "VIDEO_CONCAT";
};
var isResolutionPreviewInputSpec = (inputSpec) => {
	return inputSpec.type === "RESOLUTION_PREVIEW";
};
// src/utils/uploadTimeout.ts
var UPLOAD_BASE_TIMEOUT_MS = 12e4;
var UPLOAD_FLOOR_BYTES_PER_SECOND = 262144;
/** Response timeout for each request of a batch of files uploaded concurrently over one link. */
function uploadTimeoutMs(files) {
	const batchBytes = sumBy(files, (file) => file.size);
	return UPLOAD_BASE_TIMEOUT_MS + Math.ceil(batchBytes / UPLOAD_FLOOR_BYTES_PER_SECOND * 1e3);
}
// src/utils/mediaUploadUtil.ts
/** Accepted MIME types for the image upload file picker. */
var ACCEPTED_IMAGE_TYPES = "image/png,image/jpeg,image/webp";
/** Accepted MIME types for the video upload file picker. */
var ACCEPTED_VIDEO_TYPES = "video/webm,video/mp4";
function hasFilenameExtension(file) {
	return /^\.*[^.].*\.[^.\s/\\]+$/.test(file.name);
}
function isUploadableVideo(file) {
	return file.type.startsWith("video/") && hasFilenameExtension(file);
}
function isExtensionlessVideo(file) {
	return file.type.startsWith("video/") && !hasFilenameExtension(file);
}
/** Extensionless file on a video-only route, where the browser may report no MIME type. */
function isUntypedOrVideoWithoutExtension(file) {
	return (file.type === "" || file.type.startsWith("video/")) && !hasFilenameExtension(file);
}
export { isVideoConcatInputSpec as _, isUploadableVideo as a, isChartInputSpec as c, isFloatInputSpec as d, isGalleriaInputSpec as f, isTextareaInputSpec as g, isStringInputSpec as h, isUntypedOrVideoWithoutExtension as i, isColorInputSpec as l, isResolutionPreviewInputSpec as m, ACCEPTED_VIDEO_TYPES as n, uploadTimeoutMs as o, isIntInputSpec as p, isExtensionlessVideo as r, isBooleanInputSpec as s, ACCEPTED_IMAGE_TYPES as t, isComboInputSpec as u, sortFilenamesCaseInsensitive as v, uniqWith as y };
