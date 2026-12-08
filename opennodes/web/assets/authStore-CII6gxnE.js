import "./rolldown-runtime-CaJFP20m.js";
import { Mt as ref, l as defineStore } from "./vendor-vue-core-BWdFOYbH.js";
// src/platform/auth/stores/authStore.ts
var useAuthStore = defineStore("auth", () => ({
	currentUser: ref(null),
	loading: ref(false),
	isInitialized: ref(false),
	tokenRefreshTrigger: ref(0),
	isAuthenticated: ref(false),
	sessionUser: ref(void 0),
	hasPersonalWorkspace: ref(false),
	sessionOnlyUser: ref(void 0),
	signedInWithSso: ref(false),
	userEmail: ref(void 0),
	userId: ref(void 0),
	createCustomer: async (_a0, _a1, ..._aRest) => ({
		createdAt: void 0,
		email: void 0,
		has_fund: void 0,
		id: "",
		is_admin: void 0,
		metronome_id: void 0,
		name: void 0,
		stripe_id: void 0,
		subscription_tier: void 0,
		updatedAt: void 0
	}),
	getAuthHeader: async (..._aRest) => null,
	getIdToken: async (..._aRest) => void 0,
	login: async (_a0, _a1, ..._aRest) => void 0,
	register: async (_a0, _a1, _a2, ..._aRest) => void 0,
	logout: async (..._aRest) => void 0,
	getFreshIdToken: async (..._aRest) => void 0,
	loginWithGoogle: async (_a0, ..._aRest) => void 0,
	loginWithGithub: async (_a0, ..._aRest) => void 0,
	sendPasswordReset: async (_a0, ..._aRest) => void 0,
	updatePassword: async (_a0, ..._aRest) => void 0,
	getAuthHeaderOrThrow: async (..._aRest) => ({ "X-API-KEY": "" }),
	getFirebaseAuthHeader: async (..._aRest) => null,
	getFirebaseAuthHeaderOrThrow: async (..._aRest) => ({ "X-API-KEY": "" }),
	getUserAuthHeader: async (..._aRest) => null,
	currentUserIdentity: (..._aRest) => null,
	getWorkspaceAuthContext: async (_a0, ..._aRest) => ({
		headers: null,
		workspaceId: void 0
	}),
	getWorkspaceAuthHeader: async (..._aRest) => null,
	getWorkspaceAuthHeaderOrThrow: async (..._aRest) => ({ "X-API-KEY": "" }),
	getAuthToken: async (_a0, ..._aRest) => void 0,
	getWorkspaceAuthToken: async (..._aRest) => void 0,
	getWorkspaceAuthTokenOrThrow: async (..._aRest) => "",
	notifyTokenRefreshed: (..._aRest) => void 0
}));
export { useAuthStore as t };
