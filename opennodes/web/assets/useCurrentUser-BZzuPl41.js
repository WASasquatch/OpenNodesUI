import "./rolldown-runtime-CaJFP20m.js";
import { j as computed } from "./vendor-vue-core-BWdFOYbH.js";
// src/platform/auth/composables/useCurrentUser.ts
var useCurrentUser = (..._aRest) => ({
	loading: false,
	isAuthInitialized: computed(() => false),
	isLoggedIn: computed(() => false),
	isApiKeyLogin: computed(() => false),
	isEmailProvider: computed(() => false),
	needsFirebaseSignIn: computed(() => false),
	userDisplayName: computed(() => void 0),
	userEmail: computed(() => void 0),
	userPhotoUrl: computed(() => void 0),
	providerName: computed(() => void 0),
	providerIcon: computed(() => "icon-[lucide--key]"),
	resolvedUserInfo: computed(() => null),
	handleSignOut: async (..._aRest) => void 0,
	handleSignIn: async (..._aRest) => void 0,
	onUserResolved: (_a0, ..._aRest) => (..._aRest) => void 0,
	onTokenRefreshed: (_a0, ..._aRest) => (..._aRest) => void 0,
	onUserLogout: (_a0, ..._aRest) => (..._aRest) => void 0
});
export { useCurrentUser as t };
