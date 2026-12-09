import "./rolldown-runtime-CaJFP20m.js";
import { t as useToast } from "./toastStore-PdiVr2WE.js";
import { d as t } from "./i18n-C4o6F9ho.js";
// src/base/common/clipboard.ts
async function writeClipboardText(text) {
	try {
		await navigator.clipboard.writeText(text);
		return true;
	} catch {
		try {
			const textarea = document.createElement("textarea");
			textarea.setAttribute("readonly", "");
			textarea.value = text;
			textarea.style.position = "fixed";
			textarea.style.left = "-9999px";
			textarea.style.top = "-9999px";
			document.body.appendChild(textarea);
			try {
				textarea.select();
				return document.execCommand("copy");
			} finally {
				textarea.remove();
			}
		} catch {
			return false;
		}
	}
}
// src/composables/useCopyToClipboard.ts
function useCopyToClipboard() {
	const toast = useToast();
	async function copyToClipboard(text, { toastOnSuccess = true, toastOnError = true } = {}) {
		const success = await writeClipboardText(text);
		if (success && toastOnSuccess) toast.success(t("g.success"), {
			description: t("clipboard.successMessage"),
			duration: 3e3
		});
		else if (!success && toastOnError) toast.error(t("g.error"), { description: t("clipboard.errorMessage") });
		return success;
	}
	return { copyToClipboard };
}
export { useCopyToClipboard as t };
