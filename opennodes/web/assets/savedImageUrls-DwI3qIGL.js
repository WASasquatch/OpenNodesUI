import "./rolldown-runtime-CaJFP20m.js";
import { t as api, w as zResultItem } from "./api-DE-C0836.js";
import { n as useApp } from "./appInstance-CKOGj5wY.js";
import { l as array } from "./vendor-zod-DJznGzG2.js";
// src/renderer/extensions/vueNodes/widgets/utils/savedImageUrls.ts
var NO_IMAGES = [];
var zSavedImages = array(zResultItem);
function savedImageUrls(saved) {
	const parsed = zSavedImages.safeParse(saved);
	if (!parsed.success) return NO_IMAGES;
	const rand = useApp().getRandParam();
	const previewParam = useApp().getPreviewFormatParam();
	return parsed.data.map((item) => {
		const params = new URLSearchParams(item);
		return api.apiURL(`/view?${params}${previewParam}${rand}`);
	});
}
export { savedImageUrls as t };
