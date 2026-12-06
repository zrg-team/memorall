"use strict";

const { createRequire } = require("node:module");
const { dirname } = require("node:path");
const { createInterface } = require("node:readline");
const { inspect, format } = require("node:util");
const { pathToFileURL } = require("node:url");
const { compileFunction, createContext, runInContext } = require("node:vm");

const send = process.stdout.write.bind(process.stdout);
const nodeConsole = globalThis.console;
const repl = createContext({
	Buffer,
	TextDecoder,
	TextEncoder,
	URL,
	fetch,
	process,
	setTimeout,
	clearTimeout,
	setInterval,
	clearInterval,
});

async function execute({ operation, code, filename, maxLogEntries = 100 }) {
	const started = Date.now();
	const logs = [];
	let truncatedLogs = 0;
	let logLength = 0;
	const capture =
		(level) =>
		(...args) => {
			if (logs.length >= maxLogEntries || logLength >= 256000) {
				truncatedLogs++;
				return;
			}
			const message = format(...args).slice(0, 8000);
			logLength += message.length;
			logs.push({ level, message, timestamp: Date.now() });
		};
	const console = Object.fromEntries(
		["log", "info", "warn", "error", "debug"].map((level) => [
			level,
			capture(level),
		]),
	);
	globalThis.console = { ...nodeConsole, ...console };
	try {
		let value;
		if (operation === "file") {
			const exported = await import(pathToFileURL(filename).href);
			value = exported.default ?? exported;
		} else if (operation === "repl") {
			repl.console = console;
			repl.require ??= createRequire(filename);
			value = await runInContext(code, repl, { filename });
		} else {
			const module = { exports: {} };
			const fn = compileFunction(
				code,
				["exports", "require", "module", "__filename", "__dirname"],
				{ filename },
			);
			await fn(
				module.exports,
				createRequire(filename),
				module,
				filename,
				dirname(filename),
			);
			value = module.exports;
		}
		return {
			status: "ok",
			result: inspect(value, {
				depth: 4,
				maxArrayLength: 100,
				maxStringLength: 20000,
			}).slice(0, 100000),
			durationMs: Date.now() - started,
			logs,
			truncatedLogs,
		};
	} catch (error) {
		return {
			status: "error",
			error: String(error?.message ?? error).slice(0, 12000),
			stack: error?.stack?.slice(0, 24000),
			durationMs: Date.now() - started,
			logs,
			truncatedLogs,
		};
	} finally {
		globalThis.console = nodeConsole;
	}
}

async function main() {
	// The host starts a process ahead of its request and waits for this line.
	send("\0memorall-node-ready\n");
	for await (const line of createInterface({ input: process.stdin })) {
		const request = JSON.parse(line);
		const result = await execute(request);
		await new Promise((resolve, reject) =>
			send(`\n${request.id} ${JSON.stringify(result)}\n`, (error) =>
				error ? reject(error) : resolve(),
			),
		);
		if (process.argv[2] !== "repl") process.exit(0);
	}
}

void main().catch((error) => {
	nodeConsole.error(error);
	process.exitCode = 1;
});
