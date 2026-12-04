import "./rolldown-runtime-CaJFP20m.js";
import { Mn as computedAsync } from "./vendor-reka-ui-Bc6pe1Ln.js";
import { Mt as ref, zt as toValue } from "./vendor-vue-core-BWdFOYbH.js";
// src/composables/useTextFileContent.ts
function useTextFileContent(source) {
	const isLoading = ref(false);
	const hasError = ref(false);
	return {
		textContent: computedAsync(async () => {
			hasError.value = false;
			const { content, url } = toValue(source) ?? {};
			if (content !== void 0) return content;
			if (!url) return "";
			const response = await fetch(url);
			if (!response.ok) {
				hasError.value = true;
				return "";
			}
			return await response.text();
		}, "", {
			evaluating: isLoading,
			onError: () => {
				hasError.value = true;
			}
		}),
		isLoading,
		hasError
	};
}
export { useTextFileContent as t };
