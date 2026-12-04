import "./rolldown-runtime-CaJFP20m.js";
import { Mt as ref, l as defineStore } from "./vendor-vue-core-BWdFOYbH.js";
// src/platform/updates/common/releaseStore.ts
var useReleaseStore = defineStore("release", () => ({
	error: ref(null),
	isLoading: ref(false),
	releases: ref([]),
	recentRelease: ref(null),
	recentReleases: ref([]),
	shouldShowToast: ref(false),
	shouldShowRedDot: ref(false),
	shouldShowPopup: ref(false),
	shouldShowUpdateButton: ref(false),
	initialize: async (..._aRest) => void 0,
	reportSurfaceShown: (_a0, _a1, ..._aRest) => void 0,
	handleSkipRelease: async (_a0, ..._aRest) => void 0,
	handleShowChangelog: async (_a0, _a1, ..._aRest) => void 0,
	handleWhatsNewSeen: async (_a0, ..._aRest) => void 0,
	handleUpdateClicked: (_a0, ..._aRest) => void 0,
	fetchReleases: async (..._aRest) => void 0
}));
export { useReleaseStore as t };
