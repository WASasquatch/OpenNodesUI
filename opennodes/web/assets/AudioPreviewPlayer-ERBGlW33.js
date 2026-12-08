import "./rolldown-runtime-CaJFP20m.js";
import { B as createVNode, C as withModifiers, F as createElementBlock, Gt as normalizeStyle, H as defineComponent, Kt as toDisplayString, M as createBaseVNode, Mt as ref, N as createBlock, P as createCommentVNode, Vt as unref, Y as mergeModels, _t as watch, at as openBlock, gt as useTemplateRef, j as computed, mt as useModel, rt as onUnmounted, xt as withCtx } from "./vendor-vue-core-BWdFOYbH.js";
import { n as useI18n } from "./vendor-i18n-Ax9tlxLp.js";
import { n as reportError } from "./reportError-CbbPP0ts.js";
import { n as createToastId, t as useToast } from "./toastStore-PdiVr2WE.js";
import { n as downloadFile } from "./downloadUtil-D4N5f0Ac.js";
import { t as Button_default } from "./Button-BebKufe_.js";
import { c as MenuItemContent_default, t as Menu_default } from "./Menu-CWT12fhN.js";
import { t as Slider_default } from "./Slider-mZr4Gkeb.js";
import { d as formatTime } from "./formatUtil-BqHWqhxb.js";
import { t as reloadFailedMedia } from "./mediaReloadUtil-BS3KWZ_v.js";
// src/renderer/extensions/vueNodes/widgets/components/audio/AudioPreviewPlayer.vue?vue&type=script&setup=true&lang.ts
var _hoisted_1 = ["src"];
var _hoisted_2 = {
	key: 0,
	class: "icon-[lucide--play]"
};
var _hoisted_3 = {
	key: 1,
	class: "icon-[lucide--pause]"
};
var _hoisted_4 = { class: "shrink-0 text-sm font-normal text-nowrap text-foreground" };
var _hoisted_5 = ["value", "aria-label"];
var _hoisted_6 = {
	key: 0,
	class: "icon-[lucide--volume-2]"
};
var _hoisted_7 = {
	key: 1,
	class: "icon-[lucide--volume-1]"
};
var _hoisted_8 = {
	key: 2,
	class: "icon-[lucide--volume-x]"
};
var _hoisted_9 = {
	key: 0,
	class: "w-48"
};
var _hoisted_10 = { class: "mb-2 block text-xs text-foreground" };
// src/renderer/extensions/vueNodes/widgets/components/audio/AudioPreviewPlayer.vue
var AudioPreviewPlayer_default = /* @__PURE__ */ defineComponent({
	__name: "AudioPreviewPlayer",
	props: /*@__PURE__*/ mergeModels({
		hideWhenEmpty: {
			type: Boolean,
			default: true
		},
		showOptionsButton: { type: Boolean }
	}, {
		"modelValue": {},
		"modelModifiers": {}
	}),
	emits: ["update:modelValue"],
	setup(__props) {
		const { t } = useI18n();
		const toast = useToast();
		const audioRef = useTemplateRef("audioRef");
		const isPlaying = ref(false);
		const isMuted = ref(false);
		const volume = ref(1);
		const currentTime = ref(0);
		const duration = ref(0);
		const playbackRate = ref(1);
		const progressPercentage = computed(() => {
			if (!duration.value || duration.value === 0) return 0;
			return currentTime.value / duration.value * 100;
		});
		const modelValue = useModel(__props, "modelValue");
		const showVolumeTwo = computed(() => !isMuted.value && volume.value > .5);
		const showVolumeOne = computed(() => !isMuted.value && volume.value > 0);
		let playAttempt = 0;
		const playbackErrorToastId = createToastId();
		onUnmounted(() => {
			playAttempt++;
			toast.dismiss(playbackErrorToastId);
		});
		const togglePlayPause = async () => {
			const audio = audioRef.value;
			if (!audio || !audio.src) return;
			const attempt = ++playAttempt;
			if (isPlaying.value) {
				audio.pause();
				isPlaying.value = false;
				toast.dismiss(playbackErrorToastId);
				return;
			}
			isPlaying.value = true;
			try {
				if (audio.error) reloadFailedMedia(audio);
				await audio.play();
				if (attempt === playAttempt) toast.dismiss(playbackErrorToastId);
			} catch (error) {
				if (attempt !== playAttempt) return;
				isPlaying.value = false;
				if (error instanceof DOMException && error.name === "AbortError") {
					toast.dismiss(playbackErrorToastId);
					return;
				}
				showPlaybackError(error);
			}
		};
		function showPlaybackError(error) {
			reportError(error, {
				errorType: "error_playing_audio",
				surface: "graph",
				level: "warning"
			});
			toast.error(t("g.error"), {
				id: playbackErrorToastId,
				description: t("g.audioPlaybackFailed")
			});
		}
		const handleDownload = () => {
			if (!modelValue.value) return;
			try {
				downloadFile(modelValue.value, void 0, "node_preview");
			} catch {
				toast.error(t("g.error"), { description: t("g.failedToDownloadFile") });
			}
		};
		const toggleMute = () => {
			if (audioRef.value) {
				isMuted.value = !isMuted.value;
				audioRef.value.muted = isMuted.value;
			}
		};
		const handleSeek = (event) => {
			const target = event.target;
			const value = parseFloat(target.value);
			if (audioRef.value && duration.value > 0) {
				const newTime = value / 100 * duration.value;
				audioRef.value.currentTime = newTime;
				currentTime.value = newTime;
			}
		};
		const handleLoadedMetadata = () => {
			if (audioRef.value) duration.value = audioRef.value.duration;
		};
		const handleTimeUpdate = () => {
			if (audioRef.value) currentTime.value = audioRef.value.currentTime;
		};
		const handlePlay = () => {
			if (!audioRef.value || audioRef.value.paused) return;
			isPlaying.value = true;
			toast.dismiss(playbackErrorToastId);
		};
		const handlePause = () => {
			if (audioRef.value?.paused) isPlaying.value = false;
		};
		const toPlaybackError = (error) => /* @__PURE__ */ new Error(`Audio playback failed (MediaError ${error?.code ?? "unknown"}): ${error?.message || "no message"}`);
		const handleError = () => {
			if (!isPlaying.value) return;
			playAttempt++;
			isPlaying.value = false;
			showPlaybackError(toPlaybackError(audioRef.value?.error));
		};
		const handleEnded = () => {
			isPlaying.value = false;
			currentTime.value = 0;
		};
		const setPlaybackSpeed = (speed) => {
			playbackRate.value = speed;
			if (audioRef.value) audioRef.value.playbackRate = speed;
		};
		const handleVolumeChange = (value) => {
			const numValue = value?.[0] ?? 0;
			volume.value = numValue / 10;
			if (audioRef.value) {
				audioRef.value.volume = volume.value;
				if (volume.value > 0 && isMuted.value) {
					isMuted.value = false;
					audioRef.value.muted = false;
				}
			}
		};
		const menuItems = computed(() => [{
			label: t("g.playbackSpeed"),
			radioGroup: {
				value: () => String(playbackRate.value),
				options: [
					{
						value: "0.5",
						label: t("g.halfSpeed"),
						command: () => setPlaybackSpeed(.5)
					},
					{
						value: "1",
						label: t("g.1x"),
						command: () => setPlaybackSpeed(1)
					},
					{
						value: "2",
						label: t("g.2x"),
						command: () => setPlaybackSpeed(2)
					}
				]
			}
		}, {
			label: t("g.volume"),
			key: "volume"
		}]);
		watch(modelValue, () => {
			playAttempt++;
			isPlaying.value = false;
			toast.dismiss(playbackErrorToastId);
			audioRef.value?.pause();
			currentTime.value = 0;
			duration.value = 0;
		});
		return (_ctx, _cache) => {
			return !__props.hideWhenEmpty || modelValue.value ? (openBlock(), createElementBlock("div", {
				key: 0,
				class: "relative flex h-16 w-full items-center gap-2 rounded-lg bg-input px-4 py-0",
				onPointerdown: _cache[0] || (_cache[0] = withModifiers(() => {}, ["stop"]))
			}, [
				createBaseVNode("audio", {
					ref_key: "audioRef",
					ref: audioRef,
					src: modelValue.value,
					"data-testid": "audio-preview",
					onLoadedmetadata: handleLoadedMetadata,
					onTimeupdate: handleTimeUpdate,
					onEnded: handleEnded,
					onPlay: handlePlay,
					onPause: handlePause,
					onError: handleError
				}, null, 40, _hoisted_1),
				createVNode(unref(Button_default), {
					variant: "muted-textonly",
					size: "unset",
					"aria-label": _ctx.$t("g.playPause"),
					"aria-pressed": isPlaying.value,
					class: "size-6 shrink-0 rounded-sm",
					onClick: togglePlayPause
				}, {
					default: withCtx(() => [!isPlaying.value ? (openBlock(), createElementBlock("i", _hoisted_2)) : (openBlock(), createElementBlock("i", _hoisted_3))]),
					_: 1
				}, 8, ["aria-label", "aria-pressed"]),
				createBaseVNode("div", _hoisted_4, toDisplayString(unref(formatTime)(currentTime.value)) + " / " + toDisplayString(unref(formatTime)(duration.value)), 1),
				createBaseVNode("div", {
					class: "relative mx-2 h-0.5 flex-1 rounded-full bg-border before:absolute before:top-0 before:left-0 before:h-full before:w-(--audio-progress) before:rounded-full before:bg-muted-foreground before:transition-all",
					style: normalizeStyle({ "--audio-progress": `${progressPercentage.value}%` })
				}, [createBaseVNode("input", {
					type: "range",
					value: progressPercentage.value,
					min: "0",
					max: "100",
					step: "0.1",
					"aria-label": _ctx.$t("g.audioProgress"),
					class: "absolute inset-0 w-full cursor-pointer opacity-0",
					onInput: handleSeek
				}, null, 40, _hoisted_5)], 4),
				createVNode(unref(Button_default), {
					variant: "muted-textonly",
					size: "unset",
					"aria-label": _ctx.$t("g.volume"),
					class: "size-6 shrink-0 rounded-sm",
					onClick: toggleMute
				}, {
					default: withCtx(() => [showVolumeTwo.value ? (openBlock(), createElementBlock("i", _hoisted_6)) : showVolumeOne.value ? (openBlock(), createElementBlock("i", _hoisted_7)) : (openBlock(), createElementBlock("i", _hoisted_8))]),
					_: 1
				}, 8, ["aria-label"]),
				modelValue.value ? (openBlock(), createBlock(unref(Button_default), {
					key: 0,
					size: "icon-sm",
					variant: "muted-textonly",
					"aria-label": _ctx.$t("g.downloadAudio"),
					title: _ctx.$t("g.downloadAudio"),
					class: "size-6 shrink-0",
					onClick: handleDownload
				}, {
					default: withCtx(() => [..._cache[1] || (_cache[1] = [createBaseVNode("i", { class: "icon-[lucide--download]" }, null, -1)])]),
					_: 1
				}, 8, ["aria-label", "title"])) : createCommentVNode("", true),
				__props.showOptionsButton ? (openBlock(), createBlock(unref(Menu_default), {
					key: 1,
					items: menuItems.value
				}, {
					trigger: withCtx(() => [createVNode(unref(Button_default), {
						variant: "muted-textonly",
						size: "unset",
						"aria-label": _ctx.$t("g.moreOptions"),
						class: "size-6 shrink-0 rounded-sm"
					}, {
						default: withCtx(() => [..._cache[2] || (_cache[2] = [createBaseVNode("i", { class: "icon-[lucide--more-vertical]" }, null, -1)])]),
						_: 1
					}, 8, ["aria-label"])]),
					item: withCtx(({ item, hasSubmenu }) => [item.key === "volume" ? (openBlock(), createElementBlock("div", _hoisted_9, [createBaseVNode("label", _hoisted_10, toDisplayString(item.label), 1), createVNode(unref(Slider_default), {
						"model-value": [volume.value * 10],
						min: 0,
						max: 10,
						step: 1,
						"onUpdate:modelValue": handleVolumeChange
					}, null, 8, ["model-value"])])) : (openBlock(), createBlock(unref(MenuItemContent_default), {
						key: 1,
						item,
						"has-submenu": hasSubmenu
					}, null, 8, ["item", "has-submenu"]))]),
					_: 1
				}, 8, ["items"])) : createCommentVNode("", true)
			], 32)) : createCommentVNode("", true);
		};
	}
});
export { AudioPreviewPlayer_default as t };
