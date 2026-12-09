import type { SandboxCapabilities } from "@memorall/agent-harness-sandbox";

export const WEB_LINUX_CAPABILITIES: SandboxCapabilities = {
	supported: [
		"runtime.code",
		"runtime.file",
		"runtime.repl",
		"runtime.command",
		"process.background",
		"process.stdin",
		"workspace.mount",
		"workspace.flush",
		"preview.request",
		"preview.start",
		"preview.render",
		"packages.install",
		"packages.manifest",
		"network.fetch",
		"snapshot.capture",
		"snapshot.restore",
	],
	packageManagers: ["npm"],
	limits: {
		maxConcurrentSessions: 1,
		maxOutputChars: 100_000,
		maxLogEntries: 500,
	},
	extensions: {
		runtime: "unkernel",
		browserNative: true,
		ptyResize: false,
		notes: [
			"Commands execute in Alpine Linux with native Node.js, npm, Python 3 (py), Git, curl, FFmpeg, ImageMagick, and the sqlite3 CLI.",
			"Database servers installed from the computer's App Store run on loopback: `sh /mnt/memorall/postgres.sh start` starts PostgreSQL on 127.0.0.1:5432 (user and database postgres, no password), `sh /mnt/memorall/mariadb.sh start` starts MariaDB, which is MySQL-compatible, on 127.0.0.1:3306 (user root, no password).",
			"Workspace files are mounted at /workspace and synced with Memorall. Linux system directories and temporary files are guest-local.",
			"Package networking can reach the public npm registry. Use sandbox_preview to launch a server, request its guest HTTP port, or get its isolated browser URL.",
		],
	},
};
