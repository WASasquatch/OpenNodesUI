import "./rolldown-runtime-CaJFP20m.js";
import { t as useToast } from "./toastStore-PdiVr2WE.js";
import { d as t } from "./i18n-C4o6F9ho.js";
import { t as api } from "./api-BEg5IDQV.js";
// src/services/uploadTempFile.ts
async function uploadTempFile(file, subfolder) {
	const body = new FormData();
	body.append("image", file);
	body.append("subfolder", subfolder);
	body.append("type", "temp");
	const resp = await api.fetchApi("/upload/image", {
		method: "POST",
		body
	});
	if (resp.status !== 200) {
		const reason = `${resp.status} - ${resp.statusText}`;
		useToast().warning(t("g.uploadFailed", { reason }));
		return {
			ok: false,
			reason
		};
	}
	return {
		file: await resp.json(),
		ok: true
	};
}
export { uploadTempFile as t };
