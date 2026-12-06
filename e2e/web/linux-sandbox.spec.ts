import { readdirSync } from "node:fs";
import { expect, type Page, test } from "@playwright/test";
import type { memonClient } from "../../src/services/memon/memon-client";
import type { SandboxContainerServiceMain } from "../../src/services/sandbox-container/sandbox-container-service-main";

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
		"Docker",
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
