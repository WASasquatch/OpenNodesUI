import "./rolldown-runtime-CaJFP20m.js";
// src/utils/modalUtil.ts
function isElementHidden(style) {
	return style.display === "none" || style.display === "contents" || style.visibility === "hidden" || style.visibility === "collapse" || style.contentVisibility === "hidden";
}
function ancestorHidesDescendants(style) {
	return style.display === "none" || style.contentVisibility === "hidden";
}
function closedDetailsHidesElement(ancestor, element) {
	if (!(ancestor instanceof HTMLDetailsElement) || ancestor.open) return false;
	return Array.from(ancestor.children).find((child) => child instanceof HTMLElement && child.tagName === "SUMMARY")?.contains(element) !== true;
}
function isRendered(element) {
	if (element.closest("[hidden], [aria-hidden=\"true\"]") !== null) return false;
	if (typeof element.checkVisibility !== "function") {
		if (isElementHidden(getComputedStyle(element))) return false;
		for (let current = element.parentElement; current; current = current.parentElement) {
			if (closedDetailsHidesElement(current, element)) return false;
			if (ancestorHidesDescendants(getComputedStyle(current))) return false;
		}
		return true;
	}
	return element.checkVisibility({ visibilityProperty: true });
}
function isOther(except) {
	return (dialog) => !except?.contains(dialog);
}
function hasOpenRekaDialog(except) {
	return Array.from(document.querySelectorAll("[role=\"dialog\"][data-state=\"open\"]")).filter(isOther(except)).some((dialog) => dialog.closest("[data-reka-popper-content-wrapper]") === null && isRendered(dialog));
}
function hasOpenNativeDialog() {
	return Array.from(document.querySelectorAll("dialog[open]")).some(isRendered);
}
function hasVisibleAriaModal(except) {
	return Array.from(document.querySelectorAll("[role=\"dialog\"][aria-modal=\"true\"]")).filter(isOther(except)).some(isRendered);
}
function hasVisibleLegacyModal() {
	return Array.from(document.querySelectorAll(".comfy-modal")).some(isRendered);
}
/** Whether any modal is open. `except` leaves out one dialog, such as the one that is closing. */
function isModalOpen(managedDialogCount, except) {
	return managedDialogCount > 0 || hasVisibleAriaModal(except) || hasOpenRekaDialog(except) || hasOpenNativeDialog() || hasVisibleLegacyModal();
}
export { isModalOpen as t };
