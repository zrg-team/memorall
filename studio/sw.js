/**
 * Memorall Studio service worker.
 *
 * `BUILD_ID` and `PRECACHE` are rewritten by the Web build (see
 * apps/web/vite.config.ts) with the hashed entry assets of the bundle that is
 * being deployed. Because the build id changes whenever the bundle does, the
 * browser sees a byte-different worker on every deploy and runs the standard
 * install/waiting handshake, which is what drives the "update ready" prompt in
 * the right panel.
 *
 * Everything lives in one build-scoped cache. A new deploy therefore starts
 * from an empty cache and re-fetches what it needs, which costs a little
 * bandwidth on the first load after a release but means a stale asset can never
 * be paired with a newer shell.
 */

const BUILD_ID = "4db9b234d3a7d081";
const PRECACHE = [
	"index.html",
	"manifest.webmanifest",
	"icons/favicon.ico",
	"icons/favicon-16x16.png",
	"icons/favicon-32x32.png",
	"icons/apple-touch-icon.png",
	"icons/android-chrome-192x192.png",
	"icons/android-chrome-512x512.png",
	"assets/AppIcon-C_NLonuD.js",
	"assets/AppSkeletons-C_1Gip81.js",
	"assets/ArtifactActionsMenu-DUSvcdhW.js",
	"assets/AssistantToolTimelinePart-DaCJImNN.js",
	"assets/Combination-B4EcOS93.js",
	"assets/D3KnowledgeGraph-D9REIqGr.js",
	"assets/DocumentSaveFolderDialog-CuUTvaXm.js",
	"assets/HubMediaModelList-BvNnNKrx.js",
	"assets/LazyPresentationViewer-D0Vbxnjm.js",
	"assets/MermaidRenderer-CK6cVjax.js",
	"assets/PasskeyPromptDialog-DnulLyss.js",
	"assets/ThemeContext-C7NsOP6S.js",
	"assets/ThinkingSections-HxnTQAe5.js",
	"assets/ThreeDotsLoader-D9MyroNQ.js",
	"assets/UrlArtifact-Dn6x_44q.js",
	"assets/__vite-browser-external-DpH90L5b.js",
	"assets/abort-DWJlnXKc.js",
	"assets/activity-QxIAifxb.js",
	"assets/activity-tracking-service-Ah-PW5kz.js",
	"assets/agent-home-DW5-oZip.js",
	"assets/agent-sandbox-startup-CGeaC89K.js",
	"assets/alert-B_JFaJ91.js",
	"assets/array-BifhSqXX.js",
	"assets/arrow-down-dGurnZzC.js",
	"assets/arrow-left-DwsZL7rA.js",
	"assets/arrow-right-BG_ssuwf.js",
	"assets/arrow-up-B5MVXDnY.js",
	"assets/artifact-protocol-CltWrFsz.js",
	"assets/assistant-disclosure-ME-amCc5.js",
	"assets/background-job-BJJIEmbC.js",
	"assets/badge-Cel6oW4X.js",
	"assets/band-DZ4Jagyz.js",
	"assets/book-open-DsK5UukE.js",
	"assets/book-open-text-YNUfVdeu.js",
	"assets/braces-CVOMCBjg.js",
	"assets/brain-DsJb2ni5.js",
	"assets/broadcast-channel-hq7mY83K.js",
	"assets/browser-DYWSvxQf.js",
	"assets/browser-pOaQx_5S.js",
	"assets/bug-BxZyuxQP.js",
	"assets/bundle-mjs-DxdGK6Xj.js",
	"assets/button-BCQw0cti.js",
	"assets/card-Ce0t3xJL.js",
	"assets/ccount-ogJWuPZ3.js",
	"assets/character-entities-legacy-Wut6vMuj.js",
	"assets/chat-service-BvTiFJNh.js",
	"assets/check-CW-MTPj0.js",
	"assets/chevron-right-B62NHsVt.js",
	"assets/chunk-62JRHF6Z-DqWEmBEk.js",
	"assets/circle-alert-A9XfxqYm.js",
	"assets/circle-check-DWlrWY8Z.js",
	"assets/circle-check-big-Dg4g3zLx.js",
	"assets/circle-x-CKt8h6ag.js",
	"assets/clock-BdAib7Hq.js",
	"assets/clsx-DB0hHKMi.js",
	"assets/coins-DFtYc-2b.js",
	"assets/collapsible-D0xS9TRA.js",
	"assets/command-line-DhpcUTdS.js",
	"assets/conditions-DPdOIK0C.js",
	"assets/constants-DUJ0_hfn.js",
	"assets/constants-iwznen5Y.js",
	"assets/conversation-Cr_AybJj.js",
	"assets/copy-Bj2bww0r.js",
	"assets/cpu-DGZfW2NM.js",
	"assets/createLucideIcon-DMZCQHJW.js",
	"assets/cron-expression-CvKWkgOX.js",
	"assets/cron-jobs-CNyYLnth.js",
	"assets/database-CfoAvqET.js",
	"assets/dayjs.min-QUnUIOl1.js",
	"assets/default-skills-B3YSDcIb.js",
	"assets/defaultLocale-BFoDCU3G.js",
	"assets/defineProperty-CHyAdSol.js",
	"assets/desktop-sandbox-controller-Bo7mkgI2.js",
	"assets/dialog-BLJaj3tb.js",
	"assets/dist--PARdgFp.js",
	"assets/dist-BMJtDMc9.js",
	"assets/dist-BkJiiKMP.js",
	"assets/dist-Ct__iq_7.js",
	"assets/dist-DFuPr7zp.js",
	"assets/dist-DSwkdJem.js",
	"assets/dist-D_iBgVYV.js",
	"assets/dist-KqI47FY9.js",
	"assets/dist-qOxG2dQF.js",
	"assets/dist-sYMFfNgh.js",
	"assets/document-filesystem-Dh4PAkuX.js",
	"assets/dom-mN4BiS2D.js",
	"assets/download-BcChea_-.js",
	"assets/download-resource-C2DaxZHZ.js",
	"assets/drag-C45_prv3.js",
	"assets/dropdown-menu-Bufx0Dq6.js",
	"assets/ellipsis-MXA3dxgI.js",
	"assets/embedding-size-config-BkAQfsyw.js",
	"assets/embeddinggemma2-model-BWqmxFvH.js",
	"assets/error-message-CLMYVTtQ.js",
	"assets/excel-extraction-It1TehnY.js",
	"assets/extends-C0i0KCCT.js",
	"assets/external-link-Bphsk6hl.js",
	"assets/eye-9UCA9_q2.js",
	"assets/file-kinds-DsjuKW1J.js",
	"assets/file-text-C5C8G7GJ.js",
	"assets/file-uM7spelq.js",
	"assets/flow-service-adapters-B8DXpDjt.js",
	"assets/folder-CZ24YTcj.js",
	"assets/folder-open-Is4lSYEU.js",
	"assets/folder-zip-D71rM969.js",
	"assets/fonts-CLWQJtzy.js",
	"assets/fs-ClKzQ3gH.js",
	"assets/globe-ikhf3lH9.js",
	"assets/graduation-cap-CNkC2Egw.js",
	"assets/hard-drive-ChMxSN3p.js",
	"assets/hash-D-6JNy7Y.js",
	"assets/http-CjEF0ANK.js",
	"assets/i18next-CiWWkIi9.js",
	"assets/image-off-DBJ5yjxb.js",
	"assets/image-ttjf3aCq.js",
	"assets/index-C-hxAA8I.css",
	"assets/index-D8rDDrpP.js",
	"assets/info-iRNzpaxE.js",
	"assets/init-ZlXS9mIS.js",
	"assets/input-Dux4GAQ8.js",
	"assets/installed-commands-Dot9MFfN.js",
	"assets/jsx-runtime-CKeovgl0.js",
	"assets/katex-DTNskVyI.css",
	"assets/katex.min-BJUPAtz2.js",
	"assets/label-Ynt5lyZw.js",
	"assets/lib-BQ8CMr6a.js",
	"assets/lib-CzA7UP0u.js",
	"assets/libesm-CPS7ha9j.js",
	"assets/line-CJgFmzQz.js",
	"assets/linear-BKfOpIzi.js",
	"assets/link-2-UZfq4_wN.js",
	"assets/list-checks-CtVMj3z1.js",
	"assets/llm-runner-OP2JN0FB.js",
	"assets/llm-service-core-Bu-9-xPp.js",
	"assets/llm-service-main-dCmUam7o.js",
	"assets/llm-service-proxy-CHRp5ZvF.js",
	"assets/loader-circle-0XOAVn3S.js",
	"assets/local-runtime-host-BFMY7rXL.js",
	"assets/logger-BQWsFTkk.js",
	"assets/manyBody-Ct3ZiP5m.js",
	"assets/markdown-assets-BgEbSd_V.js",
	"assets/marked.esm-BsHNOe7-.js",
	"assets/master-key-FVOuydVd.js",
	"assets/maximize-2-BHmPhsPF.js",
	"assets/mcp-connections-DmkGtBft.js",
	"assets/media-encoding-9HWLgU6v.js",
	"assets/media-model-registry-AElOh9D7.js",
	"assets/media-model-store-Dl36E3sA.js",
	"assets/media-payload-DsPwvrFj.js",
	"assets/media-persistence-BruI0k__.js",
	"assets/memon-client-D7xC9RjO.js",
	"assets/memon-events-SDsP31zh.js",
	"assets/message-BjzPwJRg.js",
	"assets/message-parts-nW1oH9oi.js",
	"assets/message-square-DT8yryBZ.js",
	"assets/mic-DdLxvZx7.js",
	"assets/model-category-V4dUlBws.js",
	"assets/model-pricing-BqAjY359.js",
	"assets/model-usage-ledger-DWEfAYNW.js",
	"assets/music-mfff0rKQ.js",
	"assets/network-Bw0upedK.js",
	"assets/noop-hsY0y0AT.js",
	"assets/one-light-2BJrdsm1.js",
	"assets/operation-types-5WA35DyX.js",
	"assets/operation-types-CBoEni9-.js",
	"assets/ordinal-CPleeUAT.js",
	"assets/page-capture-zXn-rCHg.js",
	"assets/panel-left-close-BEh-3npM.js",
	"assets/path-fybaL0A-.js",
	"assets/pause-Cq4gN8jP.js",
	"assets/pdf-extraction-D8w6C_Cn.js",
	"assets/pdf-utils-Cp-In5XH.js",
	"assets/pencil-CGP8x8tm.js",
	"assets/play-DEP7_sNT.js",
	"assets/plug-BSGFcex8.js",
	"assets/popover-DAZo9vqp.js",
	"assets/preload-helper-DFT2dvf2.js",
	"assets/progress-UW0m4j3w.js",
	"assets/provider-registry-BOHX2Hpq.js",
	"assets/python-packages-B-6iQcnK.js",
	"assets/react-Dlsnd8OS.js",
	"assets/react-dom-CtKPZwSP.js",
	"assets/react-markdown-DjrpADtw.js",
	"assets/reasoning-effort-settings-CoKuBF8x.js",
	"assets/reasoning-lIAGScoW.js",
	"assets/replace-equal-deep-J4_yKqc2.js",
	"assets/rolldown-runtime-C0FnF6B9.js",
	"assets/rotate-ccw-FH5M-rG9.js",
	"assets/rotate-cw-CPttR-Ou.js",
	"assets/safe-buffer-CAwf_LhK.js",
	"assets/sandbox-container-service-main-BO4z4n1Z.js",
	"assets/sandbox-container-service-proxy-TXJEsm7x.js",
	"assets/sandbox-paths-3AL-6zZi.js",
	"assets/sanitize-json-DCWetyhm.js",
	"assets/save-BhPneH_G.js",
	"assets/save-download-GEJBKCea.js",
	"assets/scan-text-C1hVYCZI.js",
	"assets/schema-B3iI3isu.js",
	"assets/scope-BC99giCZ.js",
	"assets/scroll-area-DchBOUQu.js",
	"assets/search-DLg36TUl.js",
	"assets/secure-session-zEuaWVZw.js",
	"assets/select-DaexPU25.js",
	"assets/selectable-model-CamiH5dJ.js",
	"assets/send-DrEWd7ll.js",
	"assets/services-DnrbkjR6.js",
	"assets/settings-2-CIn2PmkD.js",
	"assets/shared-storage-BW-qukMy.js",
	"assets/shared-storage-service-BBj12FA6.js",
	"assets/shell-layout-DCOFIGjc.js",
	"assets/shield-CMtZXyK1.js",
	"assets/shield-check-BzRYhfMQ.js",
	"assets/skill-events-CjzDqQBW.js",
	"assets/skill-filesystem-BVlrOjTy.js",
	"assets/sliders-horizontal-Cx3Z331x.js",
	"assets/sparkles-DeGlq326.js",
	"assets/sql-DykojFMm.js",
	"assets/square-B4ozNfHR.js",
	"assets/src-C5480XBw.js",
	"assets/src-a0C9AaNE.js",
	"assets/string-f6JzSHaO.js",
	"assets/studio-modes-BBppn_72.js",
	"assets/sw-response-utils-BOezRMTS.js",
	"assets/switch-B3_1MGIX.js",
	"assets/system-detection--WTUo7zr.js",
	"assets/tabs-BgIvGrx_.js",
	"assets/target-Bz5eWvhF.js",
	"assets/terminal-vu2YJNki.js",
	"assets/text-search-efzOw_Pd.js",
	"assets/textarea-I5uv3hWO.js",
	"assets/thread-history-search-vector-B_NWWCjC.js",
	"assets/time-DIc8nseA.js",
	"assets/token-usage-BZX9GupN.js",
	"assets/tool-call-accumulator-CijZW_Oi.js",
	"assets/tooltip-CzPTWbtU.js",
	"assets/topic-service-DY0PnC5o.js",
	"assets/trash-2-Cmhy9D-K.js",
	"assets/triangle-alert-CWnhAm5r.js",
	"assets/typeof-B5XbjTb1.js",
	"assets/types-T_AJG_V1.js",
	"assets/unsupportedIterableToArray-7m2_meZB.js",
	"assets/use-current-model-BcgAn1jc.js",
	"assets/use-magic-model-download-BSHaQVWI.js",
	"assets/use-media-url-BW8lS_OD.js",
	"assets/use-selectable-models-BHX4l5s5.js",
	"assets/use-site-access-0YeqIvJB.js",
	"assets/use-throttled-value-DPnMHe4R.js",
	"assets/useTranslation-CA2hLKhX.js",
	"assets/utils-BUJUdpqn.js",
	"assets/uuid-BDeNUQc8.js",
	"assets/value-C__Wy4Z2.js",
	"assets/walk-Dclq0pZY.js",
	"assets/wand-sparkles-C9Ti64SY.js",
	"assets/web-3fIzIXpP.js",
	"assets/web-browser-service-main-B_D9_NVX.js",
	"assets/web-browser-service-proxy-qEH5f6Mg.js",
	"assets/web-namespaces-BxZ_GhEx.js",
	"assets/web-tool-registry-1__TclBf.js",
	"assets/webgpu-Cdl5hPsi.js",
	"assets/with-selector-Bj35kC2E.js",
	"assets/workspace-mode-Dt8kGy5w.js",
	"assets/wrench-DTVB9QhE.js",
	"assets/x-B6u8tIyA.js",
	"assets/xlsx-Byp2K9tS.js",
	"assets/xterm-Bd31Oksp.js",
	"assets/zap-BaHGONi8.js",
	"runner/configs/transformer-model-configs.json",
	"runner/index.html",
	"runner/main.js",
	"runner/modes/embedding-runner.js",
	"runner/modes/embeddinggemma2.js",
	"runner/modes/media-runner.js",
	"runner/modes/media/asr.js",
	"runner/modes/media/audio-decode.js",
	"runner/modes/media/cache.js",
	"runner/modes/media/cancellation.js",
	"runner/modes/media/decision-model.js",
	"runner/modes/media/device.js",
	"runner/modes/media/engine-port.js",
	"runner/modes/media/engine.js",
	"runner/modes/media/image-encode.js",
	"runner/modes/media/image-tools.js",
	"runner/modes/media/loaders.js",
	"runner/modes/media/ocr.js",
	"runner/modes/media/progress.js",
	"runner/modes/media/text-chunking.js",
	"runner/modes/media/text-tools.js",
	"runner/modes/media/transcript.js",
	"runner/modes/media/transferables.js",
	"runner/modes/media/transformers-env.js",
	"runner/modes/media/tts.js",
	"runner/modes/media/worker.js",
	"runner/modes/transformer-runner.js",
	"runner/modes/transformmers/cache.js",
	"runner/modes/transformmers/capabilities.js",
	"runner/modes/transformmers/catalog.js",
	"runner/modes/transformmers/chat-completions.js",
	"runner/modes/transformmers/constants.js",
	"runner/modes/transformmers/context-window.js",
	"runner/modes/transformmers/context.js",
	"runner/modes/transformmers/dtype.js",
	"runner/modes/transformmers/generation-utils.js",
	"runner/modes/transformmers/input-builder.js",
	"runner/modes/transformmers/model-loader.js",
	"runner/modes/transformmers/progress.js",
	"runner/modes/transformmers/responses.js",
	"runner/modes/transformmers/text-utils.js",
	"runner/modes/transformmers/transformers-env.js",
	"runner/modes/webllm-runner.js",
	"runner/modes/wllama-runner.js",
	"runner/modes/wllama/speech.js",
	"runner/utils/common.js",
	"runner/utils/context-planner.js",
	"runner/utils/gguf-metadata.js",
	"runner/utils/gpu-lock.js",
	"runner/utils/model-lifecycle.js",
	"runner/utils/openai-content.js"
];

const CACHE_PREFIX = "memorall-studio-";
const CACHE_NAME = `${CACHE_PREFIX}${BUILD_ID}`;
const ROOT = new URL("./", self.location.href);
const SHELL_URL = new URL("index.html", ROOT).href;

// The sandbox registers its own worker at ./sandbox/ that synthesises virtual
// server responses, so the shell must never answer for those paths.
const BYPASS_PREFIXES = ["sandbox/"];

/**
 * Pages serves everything with `max-age=600`, and the runner, sandbox and
 * vendor paths below this scope are not content-hashed. A plain fetch can
 * therefore be answered from the HTTP cache with the previous deploy's bytes,
 * and because assets are served cache-first that copy would then be pinned for
 * the whole life of this build — a fixed file staying broken long after it was
 * fixed. Always populate the cache straight from the network.
 */
function fromNetwork(input) {
	try {
		return new Request(input, { cache: "reload" });
	} catch {
		// A navigation request cannot be reconstructed; fall back to its URL.
		return new Request(
			typeof input === "string" ? input : input.url,
			{ cache: "reload" },
		);
	}
}

/**
 * Fetches without letting the HTTP cache answer, but falls back to a normal
 * fetch when that fails. `cache: "reload"` refuses to be satisfied from the
 * HTTP cache at all, which offline turns into a hard failure for anything this
 * worker has not cached yet — a normal fetch can still be answered from it.
 */
async function fetchFresh(request) {
	try {
		return await fetch(fromNetwork(request));
	} catch {
		return await fetch(request);
	}
}

self.addEventListener("install", (event) => {
	event.waitUntil(
		(async () => {
			const cache = await caches.open(CACHE_NAME);
			await Promise.all(
				PRECACHE.map(async (path) => {
					const url = new URL(path, ROOT).href;
					const response = await fetch(fromNetwork(url));
					if (response.status !== 200) {
						throw new Error(`Precache failed: ${path} (${response.status})`);
					}
					await cache.put(url, response);
				}),
			);
		})(),
	);
});

self.addEventListener("activate", (event) => {
	event.waitUntil(
		(async () => {
			const keys = await caches.keys();
			await Promise.all(
				keys
					.filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
					.map((key) => caches.delete(key)),
			);
			await self.clients.claim();
		})(),
	);
});

self.addEventListener("message", (event) => {
	const type = event.data && event.data.type;
	if (type === "MEMORALL_SKIP_WAITING") {
		self.skipWaiting();
		return;
	}
	if (type === "MEMORALL_WARM_CACHE") {
		event.waitUntil(warmCache(event.data.urls));
		return;
	}
	if (type === "MEMORALL_BUILD_ID") {
		event.source?.postMessage({ type: "MEMORALL_BUILD_ID", buildId: BUILD_ID });
	}
});

/**
 * On the very first visit this worker only starts controlling the page part way
 * through boot, so the chunks imported before that never pass through `fetch`
 * and would be missing the first time the app is opened offline. The page
 * reports what it has loaded and they are pulled in here.
 */
async function warmCache(urls) {
	if (!Array.isArray(urls)) return;
	const cache = await caches.open(CACHE_NAME);
	await Promise.all(
		urls.map(async (candidate) => {
			try {
				const url = new URL(candidate, ROOT);
				if (url.origin !== self.location.origin) return;
				if (!url.pathname.startsWith(ROOT.pathname)) return;
				const relativePath = url.pathname.slice(ROOT.pathname.length);
				if (BYPASS_PREFIXES.some((prefix) => relativePath.startsWith(prefix))) {
					return;
				}
				if (await cache.match(url.href)) return;
				const response = await fetch(fromNetwork(url.href));
				if (response.status === 200 && response.type === "basic") {
					await cache.put(url.href, response);
				}
			} catch {
				// A warm-up miss just means that asset is fetched on demand later.
			}
		}),
	);
}

self.addEventListener("fetch", (event) => {
	const request = event.request;
	if (request.method !== "GET") return;
	// Range requests answer with 206, which must never enter the cache.
	if (request.headers.has("range")) return;

	const url = new URL(request.url);
	if (url.origin !== self.location.origin) return;
	if (!url.pathname.startsWith(ROOT.pathname)) return;

	const relativePath = url.pathname.slice(ROOT.pathname.length);
	if (BYPASS_PREFIXES.some((prefix) => relativePath.startsWith(prefix))) return;

	// Only the app document may fall back to the shell. The runner and viewer
	// iframes below this scope are navigations too, and answering those with the
	// shell would boot a second copy of the app inside them.
	const isShellDocument = relativePath === "" || relativePath === "index.html";

	event.respondWith(
		request.mode === "navigate"
			? serveDocument(request, isShellDocument)
			: serveAsset(request, relativePath),
	);
});

/**
 * Documents are served network-first so a reload after a deploy always picks up
 * the new HTML, and fall back to the cached copy when the network is gone. The
 * app itself routes on the hash, so one cached shell covers every route.
 */
async function serveDocument(request, isShellDocument) {
	const cache = await caches.open(CACHE_NAME);
	try {
		const response = await fetchFresh(request.url);
		if (response.ok) void cache.put(request, response.clone());
		return response;
	} catch {
		const cached =
			(await cache.match(request)) ??
			(isShellDocument ? await cache.match(SHELL_URL) : undefined);
		return cached ?? Response.error();
	}
}

/**
 * Everything under assets/ is emitted by the bundler with a content hash in its
 * name, so a cached copy can never be the wrong one and is served as-is.
 *
 * The runner, sandbox and vendor trees keep the same filenames across deploys,
 * and the build id is derived from the bundle — so a fix to one of those files
 * alone does not produce a new worker. Cache-first would pin such a file for as
 * long as this build lives, leaving an already-fixed script broken. Serve the
 * cached copy for speed, then refresh it in the background: staleness is bounded
 * to a single load, offline still works, and no request waits on the network.
 *
 * The Linux sandbox disk and packages are pinned by the lock files compiled
 * into this build, so they cannot change while it lives. Refreshing them would
 * download each one again, up to hundreds of MB, every time the guest boots.
 */
const IMMUTABLE_PREFIXES = ["assets/", "linux-sandbox/"];

async function serveAsset(request, relativePath) {
	const cache = await caches.open(CACHE_NAME);
	const cached = await cache.match(request);
	if (cached) {
		if (!IMMUTABLE_PREFIXES.some((prefix) => relativePath.startsWith(prefix))) {
			void refresh(cache, request);
		}
		return cached;
	}
	try {
		const response = await fetchFresh(request);
		if (response.status === 200 && response.type === "basic") {
			void cache.put(request, response.clone());
		}
		return response;
	} catch {
		// Offline, or the page aborted the request while it was in flight. A
		// network error response leaves that indistinguishable from a fetch this
		// worker never intercepted; rethrowing would log a worker failure instead.
		return Response.error();
	}
}

async function refresh(cache, request) {
	try {
		const response = await fetch(fromNetwork(request));
		if (response.status === 200 && response.type === "basic") {
			await cache.put(request, response);
		}
	} catch {
		// Offline: the copy already in the cache stands.
	}
}
