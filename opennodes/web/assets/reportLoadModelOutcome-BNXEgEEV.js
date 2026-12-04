import "./rolldown-runtime-CaJFP20m.js";
import { t as useToast } from "./toastStore-DE_Q0bQx.js";
import { d as t } from "./i18n-Bj42D5re.js";
// src/extensions/core/load3d/reportLoadModelOutcome.ts
/**
* Warns the user about a failed model load. `silentOnNotFound` hides the
* warning for a missing file that a preview surface may legitimately lack.
*/
function reportLoadModelOutcome(outcome, { silentOnNotFound = false } = {}) {
	if (outcome === "unknown-type") {
		useToast().warning(t("toastMessages.couldNotDetermineFileType"));
		return;
	}
	if (outcome === "failed" || outcome === "not-found" && !silentOnNotFound) useToast().warning(t("toastMessages.errorLoadingModel"));
}
window.comfyAPI = window.comfyAPI || {};
window.comfyAPI.reportLoadModelOutcome = window.comfyAPI.reportLoadModelOutcome || {};
window.comfyAPI.reportLoadModelOutcome.reportLoadModelOutcome = reportLoadModelOutcome;
export { reportLoadModelOutcome as t };
