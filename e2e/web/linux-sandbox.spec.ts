import { mkdtempSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test as base, chromium, expect, type Page } from "@playwright/test";
import type { memonClient } from "../../src/services/memon/memon-client";
import type { SandboxContainerServiceMain } from "../../src/services/sandbox-container/sandbox-container-service-main";

/**
 * Each test runs in a profile on disk, as people use the app. A default test
 * context keeps its storage in memory, with a quota set by the machine's
 * memory: on CI the larger Linux apps (Go) overran it, and the guest's disk,
 * which lives in that storage, turned read-only.
 */
const test = base.extend({
	// Playwright traces it as it does its own contexts (trace: retain-on-failure).
	context: async ({ baseURL, headless }, use) => {
		const profile = mkdtempSync(join(tmpdir(), "memorall-linux-e2e-"));
		const context = await chromium.launchPersistentContext(profile, {
			baseURL,
			headless,
		});
		try {
			await use(context);
		} finally {
			await context.close();
			// The browser lets go of some files a moment after it closes (on
			// Windows); a profile left behind in the temp folder fails nothing.
			try {
				rmSync(profile, {
					recursive: true,
					force: true,
					maxRetries: 10,
					retryDelay: 300,
				});
			} catch {}
		}
	},
	page: async ({ context }, use) => {
		await use(context.pages()[0] ?? (await context.newPage()));
	},
});

function asset(prefix: string) {
	const file = readdirSync("publish/web/studio/assets").find(
		(name) => name.startsWith(prefix) && name.endsWith(".js"),
	);
	if (!file) throw new Error(`Missing production module: ${prefix}`);
	return file;
}

async function startMemonDesktop(page: Page) {
	await page.addInitScript(() => {
		if (window === window.top)
			localStorage.setItem("memorall-copilot-completed", "true");
	});
	await page.goto("./#/runtime");
	const machine = {
		key: `memon-linux-${crypto.randomUUID()}`,
		clientFile: asset("memon-client-"),
	};
	await page.evaluate(async ({ key, clientFile }) => {
		const exports = await import(`./assets/${clientFile}`);
		const memon = (Object.values(exports) as Array<typeof memonClient>).find(
			(value) => typeof value?.request === "function",
		)!;
		await memon.request("machine.start", { key });
	}, machine);
	await page.getByRole("tab", { name: "Computer" }).click();
	return machine;
}

test("installs separate Linux apps on the MemonOS desktop and dock", async ({
	page,
}) => {
	test.setTimeout(480_000);
	await startMemonDesktop(page);
	const dock = page.getByTestId("memon-taskbar");
	const dockApp = (name: string) =>
		dock.getByRole("button", { name: new RegExp(`^${name}(?: · w\\d+)?$`) });
	const appWindow = (name: string) =>
		page.getByRole("group", { name, exact: true });
	await dockApp("App Store").click();
	const store = appWindow("App Store");
	const card = (name: string) =>
		store.getByRole("article", { name, exact: true });
	await expect(card("Steam")).toHaveCount(0);
	await expect(store.getByRole("link")).toHaveCount(0);
	const install = async (name: string, app: string) => {
		await card(name)
			.getByRole("button", { name: "Install", exact: true })
			.click();
		const open = card(name).getByRole("button", { name: "Open" });
		await expect(open.or(store.getByRole("alert"))).toBeVisible({
			timeout: 240_000,
		});
		await expect(store.getByRole("alert")).toHaveCount(0);
		await expect(dockApp(name)).toBeVisible();
		await expect(page.getByTestId(`memon-desktop-app-${app}`)).toBeAttached();
	};
	for (const name of [
		"Dillo",
		"Firefox",
		"Chromium",
		"Ladybird",
		"Claude Code",
	])
		await expect(card(name)).toHaveCount(0);
	for (const [name, app, prompt, command, result] of [
		["Node.js", "node", /Welcome to Node\.js/, "6 * 7", /42/],
		["Python", "python", /Python 3\./, "print(6 * 7)", /42/],
	] as const) {
		await install(name, app);
		await dockApp(name).click();
		const terminalWindow = appWindow(name);
		const appTerminal = terminalWindow.getByTestId(
			`memon-linux-terminal-${app}`,
		);
		const rows = appTerminal.locator(".xterm-rows");
		await expect(rows).toContainText(prompt);
		await appTerminal.locator("textarea").focus();
		await page.keyboard.type(command);
		await page.keyboard.press("Enter");
		await expect(rows).toContainText(result);
		await terminalWindow.getByRole("button", { name: "Close" }).click();
		if (!(await store.isVisible())) await dockApp("App Store").click();
	}
	await install("htop", "htop");
	await dockApp("htop").click();
	await expect(
		appWindow("htop")
			.getByTestId("memon-linux-terminal-htop")
			.locator(".xterm-rows"),
	).toContainText(/Tasks:/);
});

test("launches additional terminal apps through the MemonOS Store", async ({
	page,
}) => {
	test.setTimeout(650_000);
	await startMemonDesktop(page);
	const dock = page.getByTestId("memon-taskbar");
	await dock.getByRole("button", { name: "App Store", exact: true }).click();
	const store = page.getByRole("group", { name: "App Store", exact: true });
	await expect(
		store
			.getByRole("article", { name: "Terminal", exact: true })
			.getByRole("button", { name: "Open" }),
	).toBeAttached();
	for (const [title, id, ready, command, result] of [
		["SQLite", "sqlite", /SQLite version/, "SELECT 6 * 7;", /42/],
		["Git", "git", /git version/],
		["Midnight Commander", "mc", /Left.*File.*Command.*Options.*Right/],
		["Neovim", "nvim", /NVIM/],
		["tmux", "tmux", /memonos/],
		["Valkey", "valkey", /127\.0\.0\.1:6379>/, "PING", /PONG/],
		[
			"Go",
			"go",
			/go version.*linux\/arm64/,
			String.raw`printf 'package main\nfunc main(){println(6*7)}\n' > /tmp/memon-go-smoke.go && go tool compile -o /tmp/memon-go-smoke.o /tmp/memon-go-smoke.go && test -s /tmp/memon-go-smoke.o && printf 'Go %s\n' object-built`,
			/Go object-built/,
		],
	] as const) {
		const card = store.getByRole("article", { name: title, exact: true });
		await card.getByRole("button", { name: "Install", exact: true }).click();
		await expect(
			card
				.getByRole("button", { name: "Open", exact: true })
				.or(store.getByRole("alert")),
		).toBeVisible({ timeout: id === "go" ? 250_000 : 150_000 });
		await expect(store.getByRole("alert")).toHaveCount(0);
		await expect(page.getByTestId(`memon-desktop-app-${id}`)).toBeAttached();
		await dock.getByRole("button", { name: title, exact: true }).click();
		const window = page.getByRole("group", { name: title, exact: true });
		const terminal = window.getByTestId(`memon-linux-terminal-${id}`);
		const rows = terminal.locator(".xterm-rows");
		await expect(rows).toContainText(ready);
		if (command && result) {
			await terminal.locator("textarea").focus();
			await page.keyboard.type(command);
			await page.keyboard.press("Enter");
			await expect(rows).toContainText(result, { timeout: 120_000 });
		}
		await window.getByRole("button", { name: "Close" }).click();
		if (!(await store.isVisible()))
			await dock.getByRole("button", { name: /^App Store/ }).click();
	}
});

test("installs programming languages from the MemonOS Store", async ({
	page,
}) => {
	test.setTimeout(600_000);
	await startMemonDesktop(page);
	const dock = page.getByTestId("memon-taskbar");
	await dock.getByRole("button", { name: "App Store", exact: true }).click();
	const store = page.getByRole("group", { name: "App Store", exact: true });
	await expect(
		store.getByRole("heading", { name: "Programming languages" }),
	).toBeVisible();
	await expect(
		store.getByRole("article", { name: "Steam", exact: true }),
	).toHaveCount(0);
	await expect(store.getByRole("link")).toHaveCount(0);
	const search = store.getByRole("searchbox", { name: "Search apps" });
	await search.fill("programming languages");
	await expect(
		store.getByRole("article", { name: "Rust", exact: true }),
	).toBeVisible();
	await expect(
		store.getByRole("article", { name: "Chromium", exact: true }),
	).toHaveCount(0);
	await search.clear();

	for (const [title, id, ready, command] of [
		[
			"Bun",
			"bun",
			/1\.4\.5/,
			String.raw`printf 'const value: number = 6 * 7; console.log(value);\n' > /tmp/memon-language-bun.ts && bun /tmp/memon-language-bun.ts`,
		],
		["PHP", "php", /Interactive (shell|mode)/i, "echo 6 * 7;"],
		["Ruby", "ruby", /ruby \d+\./, "ruby -e 'puts 6 * 7'"],
		[
			"Go",
			"go",
			/go version go\d+\./,
			String.raw`printf 'package main\nfunc main() { println(6 * 7) }\n' > /tmp/memon-language.go && go run /tmp/memon-language.go`,
		],
		[
			"Rust",
			"rust",
			/rustc \d+\./,
			String.raw`printf 'fn main() { println!("{}", 6 * 7); }\n' > /tmp/memon-language.rs && rustc /tmp/memon-language.rs -o /tmp/memon-language-rust && /tmp/memon-language-rust`,
		],
		["Lua", "lua", /Lua 5\.4/, "print(6 * 7)"],
		[
			"TypeScript",
			"typescript",
			/Version 5\./,
			String.raw`printf 'export const value: number = 6 * 7;\n' > /tmp/memon-language.ts && tsc --module commonjs --lib es2022 --skipLibCheck /tmp/memon-language.ts && node -p "require('/tmp/memon-language.js').value"`,
		],
	] as const) {
		const card = store.getByRole("article", { name: title, exact: true });
		await card.getByRole("button", { name: "Install", exact: true }).click();
		const open = card.getByRole("button", { name: "Open", exact: true });
		await expect(open.or(store.getByRole("alert"))).toBeVisible({
			timeout: 120_000,
		});
		await expect(store.getByRole("alert")).toHaveCount(0);
		await expect(page.getByTestId(`memon-desktop-app-${id}`)).toBeAttached();
		await expect(
			dock.getByRole("button", { name: title, exact: true }),
		).toBeVisible();
		await open.click();
		const window = page.getByRole("group", { name: title, exact: true });
		const terminal = window.getByTestId(`memon-linux-terminal-${id}`);
		const rows = terminal.locator(".xterm-rows");
		await expect(rows).toContainText(ready);
		await terminal.locator("textarea").focus();
		await page.keyboard.type(command);
		await page.keyboard.press("Enter");
		await expect(rows).toContainText("42", { timeout: 240_000 });
		await window.getByRole("button", { name: "Close" }).click();
		if (!(await store.isVisible()))
			await dock.getByRole("button", { name: /^App Store/ }).click();
	}
});

test("runs Linux apps the agent can read and use from the App Store", async ({
	page,
}) => {
	test.setTimeout(480_000);
	const { key, clientFile } = await startMemonDesktop(page);
	type Snapshot = {
		windows: Array<{ id: string; app: string }>;
		linuxTerminals?: Record<string, { status: string; lines: string[] }>;
	};
	const request = (operation: string, payload: Record<string, unknown>) =>
		page.evaluate(
			async ({ clientFile, operation, payload }) => {
				const exports = await import(`./assets/${clientFile}`);
				const memon = (
					Object.values(exports) as Array<typeof memonClient>
				).find((value) => typeof value?.request === "function");
				return (await memon?.request(
					operation as never,
					payload as never,
				)) as unknown;
			},
			{ clientFile, operation, payload },
		) as Promise<Snapshot | null>;
	const screenOf = async (app: string) =>
		(await request("snapshot.get", { key }))?.linuxTerminals?.[app]?.lines.join(
			"\n",
		) ?? "";

	// The agent's path: the App Store's own controls, by the kit's actions.
	await request("window.open", { key, app: "appStore" });
	await request("app.action", { key, app: "appStore", id: "install:node" });
	await request("app.action", { key, app: "appStore", id: "open:node" });
	// The computer runs the app and keeps its screen for the agent.
	await expect
		.poll(() => screenOf("node"), { timeout: 120_000 })
		.toMatch(/Welcome to Node\.js/);

	// The window shows the same process; what is typed there reaches the
	// agent's screen too.
	const terminal = page
		.getByRole("group", { name: "Node.js", exact: true })
		.getByTestId("memon-linux-terminal-node");
	await expect(terminal.locator(".xterm-rows")).toContainText(
		/Welcome to Node\.js/,
	);
	await terminal.locator("textarea").focus();
	await page.keyboard.type("6 * 7");
	await page.keyboard.press("Enter");
	await expect(terminal.locator(".xterm-rows")).toContainText(/42/);
	await expect.poll(() => screenOf("node")).toMatch(/^42\s*$/m);

	const window = (await request("snapshot.get", { key }))?.windows.find(
		(candidate) => candidate.app === "node",
	);
	if (!window) throw new Error("Node.js has no window");
	await request("window.close", { key, windowId: window.id });
	await expect
		.poll(async () => (await request("snapshot.get", { key }))?.linuxTerminals)
		.toEqual({});
});

test("serves a guest page's own requests in the MemonOS browser", async ({
	page,
}) => {
	test.setTimeout(480_000);
	const port = 8075;
	const svg =
		'<svg xmlns="http://www.w3.org/2000/svg" width="8" height="8"><rect width="8" height="8"/></svg>';
	// The page records what reached its server; the test reads it in the frame.
	const index = `<!doctype html><html><head>
<link rel="stylesheet" href="/style.css">
<script src="/classic.js"></script>
<script>
  window.results = {};
  const report = (key, value) => (window.results[key] = value);
  const json = (key, promise, check) => promise.then((r) => r.json()).then((d) => report(key, check(d)), (e) => report(key, String(e)));
  json("fetchRoot", fetch("/api/time"), (d) => d.ok === true);
  json("fetchPost", fetch("api/echo", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ a: 1 }) }), (d) => d.a === 1);
  json("redirect", fetch("/redirect"), (d) => d.ok === true);
  const xhr = new XMLHttpRequest();
  xhr.open("GET", "http://localhost:${port}/api/time");
  xhr.responseType = "json";
  xhr.onload = () => report("xhr", xhr.status === 200 && xhr.response.ok === true);
  xhr.onerror = () => report("xhr", "error");
  xhr.send();
  try { localStorage.length; report("isolated", false); } catch { report("isolated", true); }
  // A router reads the server's own path.
  report("initialPath", location.pathname);
  history.pushState({}, "", "/settings?tab=2");
  report("routedPath", location.pathname + location.search);
  history.replaceState({}, "", "/");
  // Cookies: the server's HttpOnly one is sent but not readable.
  fetch("/api/login", { method: "POST" })
    .then(() => {
      report("cookieVisible", document.cookie);
      document.cookie = "pref=compact; path=/";
      return new Promise((resolve) => setTimeout(resolve, 300));
    })
    .then(() => fetch("/api/me"))
    .then((r) => r.json())
    .then((d) => report("cookieSent", d.cookie), (e) => report("cookieSent", String(e)));
</script>
<script type="module" src="/app.js"></script>
</head><body>
<img id="logo" src="/logo.svg"><div id="bg" class="bg"></div>
<script>report("classic", window.classicLoaded === true);</script>
</body></html>`;
	const app = `import { value } from "./dep.js";
window.results.module = value === 42;
fetch(new URL("./data.json", import.meta.url)).then((r) => r.json()).then((d) => (window.results.importMetaUrl = d.v === 7));
const img = document.createElement("img");
img.onload = () => (window.results.dynamicImg = img.naturalWidth === 8);
img.onerror = () => (window.results.dynamicImg = false);
img.src = "/logo.svg";
document.body.append(img);`;
	const files = {
		"/": ["text/html", index],
		"/page2": [
			"text/html",
			'<!doctype html><script>window.page = "two";</script>',
		],
		"/login": [
			"text/html",
			'<!doctype html><script>window.page = "login";</script>',
		],
		"/style.css": [
			"text/css",
			'@import "/extra.css";\nbody { color: rgb(1, 2, 3); }\n.bg { background-image: url("/bg.svg"); }',
		],
		"/extra.css": ["text/css", "#logo { border: 3px solid rgb(4, 5, 6); }"],
		"/classic.js": ["text/javascript", "window.classicLoaded = true;"],
		"/app.js": ["text/javascript", app],
		"/dep.js": ["text/javascript", "export const value = 42;"],
		"/data.json": ["application/json", '{"v":7}'],
		"/logo.svg": ["image/svg+xml", svg],
		"/bg.svg": ["image/svg+xml", svg],
	};
	const server = [
		"const http = require('node:http');",
		`const files = ${JSON.stringify(files)};`,
		"http.createServer((req, res) => {",
		"  const { pathname } = new URL(req.url, 'http://localhost');",
		"  if (pathname === '/api/time') { res.setHeader('content-type', 'application/json'); return res.end(JSON.stringify({ ok: true })); }",
		"  if (pathname === '/api/echo') { let body = ''; req.on('data', (c) => (body += c)); req.on('end', () => { res.setHeader('content-type', 'application/json'); res.end(body); }); return; }",
		"  if (pathname === '/redirect') { res.writeHead(302, { location: '/api/time' }); return res.end(); }",
		"  if (pathname === '/api/login') { res.setHeader('set-cookie', ['session=s1; Path=/; HttpOnly', 'theme=dark; Path=/']); res.setHeader('content-type', 'application/json'); return res.end('{}'); }",
		"  if (pathname === '/api/me') { res.setHeader('content-type', 'application/json'); return res.end(JSON.stringify({ cookie: req.headers.cookie || '' })); }",
		"  const file = files[pathname];",
		"  if (!file) { res.statusCode = 404; return res.end(); }",
		"  res.setHeader('content-type', file[0]);",
		"  res.end(file[1]);",
		"}).listen(Number(process.env.PORT), '127.0.0.1');",
	].join("\n");

	const { key } = await startMemonDesktop(page);
	await page.evaluate(
		async ({ containerFile, clientFile, key, port, server }) => {
			const module = await import(`./assets/${containerFile}`);
			const sandbox = (
				Object.values(module) as Array<typeof SandboxContainerServiceMain>
			)
				.find(
					(value) =>
						typeof value?.getInstance === "function" &&
						typeof value?.prototype?.listenCommand === "function",
				)
				?.getInstance();
			const exports = await import(`./assets/${clientFile}`);
			const memon = (Object.values(exports) as Array<typeof memonClient>).find(
				(value) => typeof value?.request === "function",
			);
			if (!sandbox || !memon)
				throw new Error("Missing the production sandbox or MemonOS client");
			const cwd = `/agents/${key}`;
			await sandbox.mkdir({ path: cwd });
			await sandbox.writeFile({ path: `${cwd}/server.cjs`, content: server });
			await sandbox.startServer({
				kind: "express",
				port,
				rootDir: cwd,
				entryPath: `${cwd}/server.cjs`,
			});
			await memon.request("browser.navigate", {
				key,
				url: `http://localhost:${port}/`,
				embedded: true,
			});
		},
		{
			containerFile: asset("sandbox-container-service-main-"),
			clientFile: asset("memon-client-"),
			key,
			port,
			server,
		},
	);

	// The Browser window's frame (the agent's own, hidden one is aria-hidden).
	const guestFrame = async () =>
		(
			await page
				.locator('iframe[src*="/sandbox-linux/"]:not([aria-hidden="true"])')
				.first()
				.elementHandle({ timeout: 1_000 })
				.catch(() => null)
		)?.contentFrame() ?? null;
	const results = async () =>
		(await (
			await guestFrame()
		)
			?.evaluate(() => {
				const logo = document.getElementById("logo") as HTMLImageElement | null;
				const bg = document.getElementById("bg");
				return {
					...(window as unknown as { results?: object }).results,
					img: Boolean(logo?.complete && logo.naturalWidth === 8),
					css: getComputedStyle(document.body).color === "rgb(1, 2, 3)",
					cssImport: logo
						? getComputedStyle(logo).borderTopColor === "rgb(4, 5, 6)"
						: false,
					cssUrl: bg
						? getComputedStyle(bg).backgroundImage.startsWith('url("blob:')
						: false,
				};
			})
			.catch(() => null)) ?? null;
	await expect.poll(results, { timeout: 60_000 }).toEqual({
		fetchRoot: true,
		fetchPost: true,
		redirect: true,
		xhr: true,
		isolated: true,
		classic: true,
		module: true,
		importMetaUrl: true,
		dynamicImg: true,
		img: true,
		css: true,
		cssImport: true,
		cssUrl: true,
		initialPath: "/",
		routedPath: "/settings?tab=2",
		// The page's copy in the agent's hidden frame may have set pref already:
		// tabs share cookies. The HttpOnly session never shows.
		cookieVisible: expect.stringMatching(
			/^(?!.*\bsession=)(?=.*\btheme=dark\b)/,
		),
		cookieSent: expect.stringMatching(
			/^(?=.*\bsession=s1\b)(?=.*\btheme=dark\b)(?=.*\bpref=compact\b)/,
		),
	});

	// Navigations stay on the server, in the preview: a link the page's
	// script makes, a location.href that leaves the preview, and a reload.
	const frame = await guestFrame();
	if (!frame) throw new Error("The guest page's frame is gone");
	const landed = (expected: Record<string, unknown>) =>
		expect
			.poll(
				() =>
					frame
						.evaluate(() => ({
							page: (window as unknown as { page?: string }).page,
							marked: "marked" in window,
							path: location.pathname + location.search,
						}))
						.catch(() => null),
				{ timeout: 30_000 },
			)
			.toEqual(expected);
	await frame.evaluate(() => {
		const link = document.createElement("a");
		link.href = "/page2?from=script";
		document.body.append(link);
		link.click();
	});
	await landed({ page: "two", marked: false, path: "/page2?from=script" });
	await frame.evaluate(() => {
		location.href = "/login?next=1";
	});
	await landed({ page: "login", marked: false, path: "/login?next=1" });
	await frame.evaluate(() => {
		(window as unknown as { marked: boolean }).marked = true;
		location.reload();
	});
	await landed({ page: "login", marked: false, path: "/login?next=1" });
});

test("lets the agent read, use and picture a guest page", async ({ page }) => {
	test.setTimeout(480_000);
	const port = 8076;
	const html = `<!doctype html><html><head><style>body { background: rgb(15, 23, 42); color: white; }</style></head><body>
<h1>Guest notes</h1>
<form id="f"><input id="t" placeholder="Type a note"><button>Add</button></form>
<ul id="list"></ul>
<script>
const load = () => fetch("/api/notes").then((r) => r.json()).then((notes) => {
  document.getElementById("list").innerHTML = notes.map((n) => "<li>" + n + "</li>").join("");
});
document.getElementById("f").onsubmit = (event) => {
  event.preventDefault();
  fetch("/api/notes", { method: "POST", body: document.getElementById("t").value }).then(load);
};
load();
</script></body></html>`;
	const server = [
		"const http = require('node:http');",
		"const notes = ['first note'];",
		`const html = ${JSON.stringify(html)};`,
		"http.createServer((req, res) => {",
		"  if (req.url === '/api/notes' && req.method === 'POST') { let body = ''; req.on('data', (c) => (body += c)); req.on('end', () => { notes.push(body); res.end('{}'); }); return; }",
		"  if (req.url === '/api/notes') { res.setHeader('content-type', 'application/json'); return res.end(JSON.stringify(notes)); }",
		"  res.setHeader('content-type', 'text/html'); res.end(html);",
		"}).listen(Number(process.env.PORT), '127.0.0.1');",
	].join("\n");
	const { key } = await startMemonDesktop(page);
	const memon = (type: string, payload: Record<string, unknown>) =>
		page.evaluate(
			async ({ clientFile, type, payload }) => {
				const exports = await import(`./assets/${clientFile}`);
				const client = (
					Object.values(exports) as Array<typeof memonClient>
				).find((value) => typeof value?.request === "function");
				return (
					client as unknown as {
						request(type: string, payload: unknown): Promise<unknown>;
					}
				).request(type, payload);
			},
			{ clientFile: asset("memon-client-"), type, payload },
		);
	await page.evaluate(
		async ({ containerFile, key, port, server }) => {
			const module = await import(`./assets/${containerFile}`);
			const sandbox = (
				Object.values(module) as Array<typeof SandboxContainerServiceMain>
			)
				.find(
					(value) =>
						typeof value?.getInstance === "function" &&
						typeof value?.prototype?.listenCommand === "function",
				)
				?.getInstance();
			if (!sandbox) throw new Error("Missing the production sandbox");
			const cwd = `/agents/${key}`;
			await sandbox.mkdir({ path: cwd });
			await sandbox.writeFile({ path: `${cwd}/server.cjs`, content: server });
			await sandbox.startServer({
				kind: "express",
				port,
				rootDir: cwd,
				entryPath: `${cwd}/server.cjs`,
			});
		},
		{
			containerFile: asset("sandbox-container-service-main-"),
			key,
			port,
			server,
		},
	);
	await memon("browser.navigate", {
		key,
		url: `http://localhost:${port}/`,
		newTab: true,
		embedded: true,
	});

	type Block = {
		kind: string;
		ref?: string;
		text?: string;
		label?: string;
		items?: string[];
	};
	const agentTab = async () => {
		const snapshot = (await memon("snapshot.get", { key })) as {
			browser?: {
				tabs?: Array<{
					kind?: string;
					url: string;
					error?: string;
					outline?: { blocks: Block[] } | null;
				}>;
			};
		};
		return snapshot.browser?.tabs?.find((tab) => tab.kind === "embedded");
	};
	// The agent reads the page the window shows: one frame, no hidden copy.
	await expect
		.poll(async () => (await agentTab())?.outline?.blocks?.[0]?.text, {
			timeout: 60_000,
		})
		.toBe("Guest notes");
	await expect(page.locator('iframe[aria-hidden="true"]')).toHaveCount(0);
	await expect(page.getByTestId("memon-embedded-loading")).toHaveCount(0);
	const tab = await agentTab();
	expect(tab?.url).toBe(`http://localhost:${port}/`);
	expect(tab?.error).toBeUndefined();

	// It types a note and adds it; the server keeps it.
	const blocks = tab?.outline?.blocks ?? [];
	const input = blocks.find((block) => block.kind === "input");
	const add = blocks.find(
		(block) => block.kind === "button" && /Add/.test(block.text ?? ""),
	);
	expect(input?.ref && add?.ref).toBeTruthy();
	await memon("browser.act", {
		key,
		ref: input?.ref,
		action: "input",
		value: "from the agent",
	});
	await memon("browser.act", { key, ref: add?.ref, action: "click" });
	await expect
		.poll(
			async () =>
				(await agentTab())?.outline?.blocks
					.filter((block) => block.kind === "list")
					.flatMap((block) => block.items ?? []),
			{ timeout: 30_000 },
		)
		.toEqual(["first note", "from the agent"]);

	// And sees it: a picture of the page, drawn in the page.
	const picture = await page.evaluate(async () => {
		const frame = document.querySelector<HTMLIFrameElement>(
			'iframe[src*="/sandbox-linux/"]:not([aria-hidden="true"])',
		);
		const id = crypto.randomUUID();
		return new Promise<{ width?: number; error?: string; dataUrl?: string }>(
			(resolve) => {
				addEventListener("message", (event) => {
					if (event.source === frame?.contentWindow && event.data?.id === id)
						resolve(event.data.error ? event.data : event.data.result);
				});
				frame?.contentWindow?.postMessage(
					{
						type: "memorall-preview-request",
						id,
						operation: "capture",
						payload: {},
					},
					"*",
				);
				setTimeout(() => resolve({ error: "no answer" }), 30_000);
			},
		);
	});
	expect(picture.error).toBeUndefined();
	expect(picture.width).toBeGreaterThan(100);
	expect(picture.dataUrl).toMatch(/^data:image\//);
});

test("runs Docker containers in the Linux guest", async ({ page }) => {
	test.setTimeout(600_000);
	const { key } = await startMemonDesktop(page);
	const call = (
		target: "memon" | "sandbox",
		method: string,
		payload: unknown,
	) =>
		page.evaluate(
			async ({ clientFile, containerFile, target, method, payload }) => {
				if (target === "memon") {
					const exports = await import(`./assets/${clientFile}`);
					const client = Object.values(exports).find(
						(value) =>
							typeof (value as { request?: unknown })?.request === "function",
					) as { request(type: string, payload: unknown): Promise<unknown> };
					return client.request(method, payload);
				}
				const module = await import(`./assets/${containerFile}`);
				const sandbox = (
					Object.values(module) as Array<typeof SandboxContainerServiceMain>
				)
					.find(
						(value) =>
							typeof value?.getInstance === "function" &&
							typeof value?.prototype?.listenCommand === "function",
					)
					?.getInstance() as unknown as Record<
					string,
					(request: unknown) => Promise<unknown>
				>;
				return sandbox[method](payload);
			},
			{
				clientFile: asset("memon-client-"),
				containerFile: asset("sandbox-container-service-main-"),
				target,
				method,
				payload,
			},
		);
	type Snapshot = {
		installedLinuxApps?: string[];
		linuxTerminals?: Record<string, { commandId?: string }>;
	};
	const snapshot = () =>
		call("memon", "snapshot.get", { key }) as Promise<Snapshot>;
	await call("memon", "apps.install", { key, app: "docker" });
	await expect
		.poll(async () => (await snapshot()).installedLinuxApps ?? [], {
			timeout: 300_000,
		})
		.toContain("docker");
	await call("memon", "window.open", { key, app: "docker" });
	await expect
		.poll(async () => (await snapshot()).linuxTerminals?.docker?.commandId, {
			timeout: 60_000,
		})
		.toBeTruthy();
	const commandId = (await snapshot()).linuxTerminals?.docker?.commandId;
	let offset = 0;
	let output = "";
	const read = async () => {
		const result = (await call("sandbox", "listenCommand", {
			commandId,
			offset,
			waitTimeoutMs: 1000,
			interactive: true,
		})) as { stdout?: string; stderr?: string; nextOffset?: number };
		offset = result.nextOffset ?? offset;
		// The screen's text: no carriage returns, no colours (Compose colours
		// each service's prefix).
		output += `${result.stdout ?? ""}${result.stderr ?? ""}`
			.replaceAll("\r", "")
			// biome-ignore lint/suspicious/noControlCharactersInRegex: ANSI escapes
			.replace(/\x1b\[[0-9;?]*[A-Za-z]/g, "");
		return output;
	};
	// The daemon starts as the window opens, and says which images it serves.
	await expect.poll(read, { timeout: 120_000 }).toMatch(/Docker \d+\./);
	await expect
		.poll(read, { timeout: 30_000 })
		.toMatch(/Images it can pull: .*alpine:latest/);
	const run = async (input: string, done: RegExp, timeout = 240_000) => {
		output = "";
		await call("sandbox", "sendCommandInput", {
			commandId,
			input,
			appendNewline: true,
		});
		await expect.poll(read, { timeout }).toMatch(done);
		expect(output).not.toMatch(/OCI runtime|Error response from daemon/);
	};
	// An image made here (no download): busybox, and a script that answers
	// each connection over HTTP (Alpine's busybox has nc, not httpd).
	await call("sandbox", "writeFile", {
		path: "/projects/docker-e2e/serve",
		content: [
			"# serve TEXT PORT: answers every request with TEXT.",
			"while true; do",
			'\tprintf \'HTTP/1.0 200 OK\\r\\nContent-Length: %s\\r\\n\\r\\n%s\' "${#1}" "$1" | /bin/busybox nc -l -p "$2"',
			"done",
			"",
		].join("\n"),
	});
	await call("sandbox", "writeFile", {
		path: "/projects/docker-e2e/compose.yaml",
		content: [
			"services:",
			"  web:",
			"    image: local/mini",
			"    pull_policy: never",
			'    command: ["/bin/busybox", "sh", "/bin/serve", "from-web", "80"]',
			"  client:",
			"    image: local/mini",
			"    pull_policy: never",
			"    depends_on: [web]",
			'    command: ["/bin/busybox", "sh", "-c", "/bin/busybox sleep 2; /bin/busybox wget -qO- -T 10 http://web/"]',
			"",
		].join("\n"),
	});
	// It runs on Docker's bridge, whose NAT reaches the registry route.
	await run(
		[
			"mkdir -p /tmp/img/bin /tmp/img/lib /tmp/img/tmp",
			"cp /bin/busybox /workspace/projects/docker-e2e/serve /tmp/img/bin/",
			"cp /lib/ld-musl-*.so.1 /tmp/img/lib/",
			"tar -C /tmp/img -c . | docker import - local/mini >/dev/null",
			"docker run --rm local/mini /bin/busybox sh -c 'echo in-container-$((6 * 7)); /bin/busybox wget -qO- http://registry.memorall/v2/'",
		].join(" && "),
		/in-container-42\n\{\}/,
	);
	// A published port is the computer's: docker ps shows it, the computer
	// reaches it, and the Browser lists it among the computer's servers.
	await run(
		"docker run -d --name memon-web -p 8098:8080 local/mini /bin/busybox sh /bin/serve published-page 8080 >/dev/null && sleep 2 && docker ps --format '{{.Names}} {{.Ports}}' && wget -qO- -T 10 http://127.0.0.1:8098/",
		/memon-web 0\.0\.0\.0:8098->8080\/tcp[\s\S]*published-page/,
	);
	await expect
		.poll(
			async () =>
				(await call("sandbox", "listeningPorts", undefined)) as number[],
			{ timeout: 30_000 },
		)
		.toContain(8098);
	// Docker Compose: two services that find each other by name.
	await run(
		[
			"cd /workspace/projects/docker-e2e",
			"docker compose version",
			"docker compose up --abort-on-container-exit --exit-code-from client 2>&1",
			"docker compose down >/dev/null 2>&1; cd /",
		].join(" && "),
		/Docker Compose version[\s\S]*client-1 +\| from-web/,
	);
});

test("uses real Linux for the existing sandbox and MemonOS terminal", async ({
	page,
	context,
}) => {
	test.setTimeout(240_000);
	await page.addInitScript(() => {
		if (window === window.top)
			localStorage.setItem("memorall-copilot-completed", "true");
	});
	await page.goto("./#/runtime");
	await expect(page.getByRole("heading", { name: "Runtime" })).toBeVisible({
		timeout: 90_000,
	});

	const result = await page.evaluate(
		async ({ containerFile, clientFile }) => {
			const module = await import(`./assets/${containerFile}`);
			const sandbox = (
				Object.values(module) as Array<typeof SandboxContainerServiceMain>
			)
				.find(
					(value) =>
						typeof value?.getInstance === "function" &&
						typeof value?.prototype?.listenCommand === "function",
				)
				?.getInstance();
			const exports = await import(`./assets/${clientFile}`);
			const memon = (Object.values(exports) as Array<typeof memonClient>).find(
				(value) => typeof value?.request === "function",
			);
			if (!sandbox || !memon)
				throw new Error("Missing the production sandbox or MemonOS client");

			const key = `linux-smoke-${crypto.randomUUID()}`;
			const cwd = `/agents/${key}`;
			const file = `${cwd}/index.html`;
			await sandbox.mkdir({ path: cwd });
			const execution = await sandbox.executeCode({
				code: "console.warn('native-node'); module.exports = process.platform + ':' + (6 * 7)",
			});
			const nodePath = `${cwd}/native.cjs`;
			await sandbox.writeFile({
				path: nodePath,
				content:
					"require('node:fs').writeFileSync(__dirname + '/from-node.txt', 'written by native Node'); module.exports = 11",
			});
			const fileExecution = await sandbox.runFile({ path: nodePath });
			const nodeWrite = await sandbox.readFile({
				path: `${cwd}/from-node.txt`,
			});
			const { replId } = await sandbox.createRepl();
			await sandbox.replEval({ replId, code: "globalThis.counter = 40" });
			const repl = await sandbox.replEval({
				replId,
				code: "globalThis.counter += 2",
			});

			const packagePath = `${cwd}/native-package`;
			await sandbox.mkdir({ path: packagePath });
			await sandbox.writeFile({
				path: `${packagePath}/package.json`,
				content:
					'{"name":"memon-native-fixture","version":"1.0.0","main":"index.js"}',
			});
			await sandbox.writeFile({
				path: `${packagePath}/index.js`,
				content: "module.exports = (value) => value === 42;",
			});
			const installation = await sandbox.installPackage({
				packageSpec: `/workspace${packagePath}`,
				save: true,
			});
			const packageExecution = await sandbox.executeCode({
				code: "module.exports = require('memon-native-fixture')(42)",
			});

			let tools = await sandbox.executeCommand({
				command:
					"set -e; py -c 'print(6*7)'; magick -size 2x2 xc:red input.png; ffmpeg -v error -y -i input.png output.ppm; magick identify output.ppm",
				cwd,
			});
			let toolsOutput = tools.stdout;
			while (!tools.completed) {
				tools = await sandbox.listenCommand({
					commandId: tools.commandId,
					offset: tools.nextOffset,
				});
				toolsOutput += tools.stdout;
			}
			await sandbox.writeFile({ path: file, content: "before Linux" });
			let result = await sandbox.executeCommand({
				command:
					"grep -q 'before Linux' index.html && printf 'hello from Linux' > index.html",
				cwd,
			});
			while (!result.completed)
				result = await sandbox.listenCommand({
					commandId: result.commandId,
					offset: result.nextOffset,
				});
			if (result.exitCode !== 0) throw new Error(JSON.stringify(result));

			let interactive = await sandbox.executeCommand({
				command:
					"stty -echo; IFS= read -r line; printf 'input:%s\\n' \"$line\"",
				cwd,
				waitTimeoutMs: 0,
			});
			await sandbox.sendCommandInput({
				commandId: interactive.commandId,
				input: "from Memorall",
			});
			let interactiveOutput = interactive.stdout;
			while (!interactive.completed) {
				interactive = await sandbox.listenCommand({
					commandId: interactive.commandId,
					offset: interactive.nextOffset,
				});
				interactiveOutput += interactive.stdout;
			}

			const command = await sandbox.executeCommand({
				command:
					"{ printf 'HTTP/1.1 200 OK\\r\\nContent-Length: 16\\r\\nConnection: close\\r\\n\\r\\n'; cat index.html; } | busybox nc -l -p 8073",
				cwd,
				waitTimeoutMs: 0,
			});
			const preview = await (async () => {
				try {
					for (let attempt = 0; ; attempt++) {
						try {
							return await sandbox.requestServer({ port: 8073 });
						} catch (error) {
							const state = await sandbox.listenCommand({
								commandId: command.commandId,
								waitTimeoutMs: 0,
							});
							if (state.completed || attempt === 9)
								throw new Error(`${error} · ${state.stdout} ${state.stderr}`);
							await new Promise((resolve) => setTimeout(resolve, 100));
						}
					}
				} finally {
					await sandbox.stopCommand({ commandId: command.commandId });
				}
			})();
			const snapshot = await sandbox.getSnapshot();
			await sandbox.writeFile({ path: file, content: "mutated" });
			await sandbox.restoreSnapshot(snapshot);
			const restored = await sandbox.readFile({ path: file });
			await sandbox.resetRuntime();
			const saved = await sandbox.readFile({ path: file });
			const serverPath = `${cwd}/server.cjs`;
			await sandbox.writeFile({
				path: serverPath,
				content: [
					"const http = require('node:http');",
					"http.createServer((req,res)=>{",
					"if (req.url === '/preview.js') { res.setHeader('content-type','application/javascript'); res.end(\"document.querySelector('main').textContent = 'Native preview script ran'\"); }",
					"else { res.setHeader('content-type','text/html'); res.end('<!doctype html><main>Native preview</main><script src=\"/preview.js\"></script>'); }",
					"}).listen(Number(process.env.PORT), '127.0.0.1');",
				].join("\n"),
			});
			const server = await sandbox.startServer({
				kind: "express",
				port: 8074,
				rootDir: cwd,
				entryPath: serverPath,
			});
			const rendered = await sandbox.requestServer({
				port: 8074,
				useIframe: true,
			});

			await memon.request("machine.start", { key });
			try {
				let snapshot = await memon.request("terminal.exec", {
					key,
					command: "uname -sm",
				});
				const deadline = Date.now() + 10_000;
				while (snapshot?.terminal.runningCommand && Date.now() < deadline) {
					await new Promise((resolve) => setTimeout(resolve, 100));
					snapshot = await memon.request("snapshot.get", { key });
				}
				if (!snapshot)
					throw new Error("The MemonOS machine stopped during the test");
				return {
					saved,
					restored,
					preview,
					interactiveOutput,
					execution,
					fileExecution,
					nodeWrite,
					repl,
					installation,
					packageExecution,
					toolsOutput,
					server,
					rendered,
					terminal: snapshot.terminal,
				};
			} finally {
				await memon.request("machine.stop", { key });
			}
		},
		{
			containerFile: asset("sandbox-container-service-main-"),
			clientFile: asset("memon-client-"),
		},
	);

	expect(result.saved.content).toBe("hello from Linux");
	expect(result.restored.content).toBe("hello from Linux");
	expect(result.execution).toMatchObject({
		status: "ok",
		result: expect.stringContaining("linux:42"),
	});
	expect(result.execution.logs).toEqual(
		expect.arrayContaining([
			expect.objectContaining({ level: "warn", message: "native-node" }),
		]),
	);
	expect(result.fileExecution).toMatchObject({ status: "ok", result: "11" });
	expect(result.nodeWrite.content).toBe("written by native Node");
	expect(result.repl).toMatchObject({ status: "ok", result: "42" });
	expect(result.installation).toMatchObject({
		success: true,
		installed: { "memon-native-fixture": "1.0.0" },
	});
	expect(result.packageExecution).toMatchObject({
		status: "ok",
		result: "true",
	});
	expect(result.toolsOutput).toMatch(/42\r?\n/);
	expect(result.toolsOutput).toMatch(/output\.ppm PPM 2x2/);
	expect(result.rendered.body).toContain("Native preview script ran");
	expect(result.interactiveOutput).toContain("input:from Memorall");
	expect(result.preview).toMatchObject({
		status: 200,
		body: "hello from Linux",
	});
	expect(result.terminal.lastExitCode).toBe(0);
	expect(result.terminal.lines).toEqual(
		expect.arrayContaining([
			expect.objectContaining({
				text: expect.stringMatching(/^Linux aarch64\r?$/),
			}),
		]),
	);
	const browserPreview = await context.newPage();
	try {
		await browserPreview.goto(result.server.renderUrl);
		await expect(browserPreview.locator("main")).toHaveText(
			"Native preview script ran",
			{ timeout: 10_000 },
		);
		expect(
			await browserPreview.evaluate(() => {
				try {
					return typeof localStorage.getItem === "function";
				} catch {
					return false;
				}
			}),
		).toBe(false);
	} finally {
		await browserPreview.close();
	}
	await expect(
		page.locator('iframe[src*="sandbox-container-runtime"]'),
	).toHaveCount(0);
});
