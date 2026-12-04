import "./rolldown-runtime-CaJFP20m.js";
import { j as computed } from "./vendor-vue-core-BWdFOYbH.js";
import "./envUtil-CrsvLcD0.js";
import { t as i18n } from "./i18n-B_N7DcLr.js";
// src/platform/links/productLink.ts
var productLink = (...args) => args[0];
// src/composables/useExternalLink.ts
/** Builds docs.comfy.org URLs with locale, platform and the product's UTM parameters. */
function useExternalLink() {
	const locale = computed(() => i18n.global.locale.value);
	const isChinese = computed(() => {
		return locale.value === "zh" || locale.value === "zh-TW";
	});
	const platform = computed(() => {
		return null;
	});
	const buildDocsUrl = (path, options) => {
		const { campaign, includeLocale = false, platform: includePlatform = false } = options;
		let docsPath = includeLocale && isChinese.value ? "/zh" : "";
		docsPath += path.startsWith("/") ? path : `/${path}`;
		if (includePlatform && platform.value) {
			docsPath = docsPath.endsWith("/") ? docsPath : `${docsPath}/`;
			docsPath += platform.value;
		}
		return productLink(`https://docs.comfy.org${docsPath}`, campaign);
	};
	return {
		buildDocsUrl,
		staticUrls: {
			discord: "https://discord.gg/y7FRDaNNun",
			github: "https://github.com/WASasquatch/OpenNodesUI",
			githubIssues: "https://github.com/WASasquatch/OpenNodesUI/issues",
			githubFrontend: "https://github.com/WASasquatch/OpenNodesUI",
			githubElectron: "https://github.com/Comfy-Org/electron",
			forum: "https://github.com/WASasquatch/OpenNodesUI/discussions",
			status: "https://status.comfy.org/"
		},
		docsPaths: { partnerNodesPricing: "/tutorials/partner-nodes/pricing" }
	};
}
export { productLink as n, useExternalLink as t };
