import "./rolldown-runtime-CaJFP20m.js";
import { t as useFeatureFlags } from "./useFeatureFlags-xRLZla2y.js";
import { I as cappedTotalParams, M as assetService, m as getAssetContentId, t as useAssetsStore } from "./assetsStore-CWPB0yGE.js";
import { t as api } from "./api-3l3dXxIm.js";
// src/platform/assets/utils/assetPreviewUtil.ts
/**
* Whether the backend can serve asset preview/thumbnail data.
*/
function isAssetPreviewSupported() {
	return useFeatureFlags().flags.assetsEnabled;
}
async function fetchOwnAssets(params) {
	const query = new URLSearchParams({
		...params,
		include_public: "false",
		...cappedTotalParams()
	});
	const res = await api.fetchApi(`/assets?${query}`);
	if (!res.ok) return [];
	return (await res.json()).assets ?? [];
}
function resolvePreviewUrl(asset) {
	if (asset.preview_url) return api.apiURL(asset.preview_url);
	const contentId = asset.preview_id ?? getAssetContentId(asset);
	return api.apiURL(`/assets/${contentId}/content`);
}
/**
* Find an output asset record by content hash, falling back to name.
* On cloud, output filenames are content-hashed; use hash to match.
* On local, filenames are not hashed; use name_contains to match.
*/
async function findOutputAsset(name) {
	const hashMatch = (await fetchOwnAssets({ hash: name })).find((a) => a.hash === name);
	if (hashMatch) return hashMatch;
	return (await fetchOwnAssets({ name_contains: name })).find((a) => a.name === name);
}
async function findServerPreviewUrl(name) {
	try {
		const asset = await findOutputAsset(name);
		if (!asset?.preview_id) return null;
		return resolvePreviewUrl(asset);
	} catch {
		return null;
	}
}
async function persistThumbnail(name, blob) {
	try {
		const asset = await findOutputAsset(name);
		if (!asset || asset.preview_id) return;
		const previewFilename = `${asset.name}_preview.png`;
		const uploaded = await assetService.uploadAssetFromBase64({
			data: await blobToDataUrl(blob),
			name: previewFilename,
			tags: ["output"],
			user_metadata: { filename: previewFilename }
		});
		await assetService.updateAsset(asset.id, { preview_id: uploaded.id });
		await useAssetsStore().outputAssets.invalidate();
	} catch {}
}
function blobToDataUrl(blob) {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onload = () => resolve(reader.result);
		reader.onerror = reject;
		reader.readAsDataURL(blob);
	});
}
export { resolvePreviewUrl as i, isAssetPreviewSupported as n, persistThumbnail as r, findServerPreviewUrl as t };
