import { describe, expect, it } from "vitest";
import { rewritePreviewHtml } from "../../../public/sandbox-linux/preview-document.js";

const scope = "https://app.test/studio/sandbox-linux/";
const directory = `${scope}11111111-2222-3333-4444-555555555555/3000/`;
const rewrite = (html: string, path = "/") =>
	rewritePreviewHtml(html, { port: 3000, path, directory, scope }) as string;

describe("rewritePreviewHtml", () => {
	it("runs the preview client first in the head", () => {
		const html = rewrite(
			'<!doctype html><html><head><meta charset="utf-8"><script>fetch("/api/time")</script></head><body></body></html>',
		);
		const client =
			/<head><script data-memorall-preview src="([^"]+)"><\/script>/.exec(html);
		expect(client).not.toBeNull();
		const url = new URL((client?.[1] ?? "").replaceAll("&amp;", "&"));
		expect(url.href.startsWith(`${scope}preview-client.js?`)).toBe(true);
		expect(Object.fromEntries(url.searchParams)).toEqual({
			port: "3000",
			directory,
			path: "/",
			cookies: "[]",
		});
		expect(html).toContain('<script>fetch("/api/time")</script>');
		expect(html).not.toContain("es-module-shims.js");
	});

	it("gives the preview client the cookies the page's script may read", () => {
		const cookies = [
			{ name: "theme", value: "dark", path: "/", httpOnly: false },
		];
		const html = rewritePreviewHtml("<head></head>", {
			port: 3000,
			path: "/",
			directory,
			scope,
			cookies,
		}) as string;
		const src = /src="([^"]+)"/.exec(html)?.[1].replaceAll("&amp;", "&") ?? "";
		expect(JSON.parse(new URL(src).searchParams.get("cookies") ?? "")).toEqual(
			cookies,
		);
	});

	it("injects without a head, after <html> or the doctype", () => {
		expect(rewrite("<html><body>x</body></html>")).toMatch(
			/^<html><script data-memorall-preview src="[^"]+"><\/script><body>/,
		);
		expect(rewrite("<!DOCTYPE html><p>x</p>")).toMatch(
			/^<!DOCTYPE html><script data-memorall-preview /,
		);
		expect(rewrite("<p>x</p>")).toMatch(/^<script data-memorall-preview /);
	});

	it("keeps links and forms on the same server inside the preview directory", () => {
		const html = rewrite(
			[
				'<a href="/about?x=1#team">',
				'<a href="docs/intro">',
				'<a href="http://localhost:3000/login">',
				'<a href="http://localhost:8080/other">',
				'<a href="https://example.com/">',
				'<form action="/submit" method="post">',
			].join(""),
		);
		expect(html).toContain(`<a href="${directory}about?x=1#team">`);
		expect(html).toContain('<a href="docs/intro">');
		expect(html).toContain(`<a href="${directory}login">`);
		expect(html).toContain('<a href="http://localhost:8080/other">');
		expect(html).toContain('<a href="https://example.com/">');
		expect(html).toContain(`<form action="${directory}submit" method="post">`);
	});

	it("hands the server's assets to the preview client", () => {
		const html = rewrite(
			[
				'<link rel="stylesheet" href="/style.css">',
				'<link rel="icon" href="favicon.ico">',
				'<link rel="preconnect" href="https://fonts.example">',
				'<img alt="logo" src="img/logo.png" srcset="/a.png 1x, https://cdn.example/b.png 2x">',
				'<img src="https://cdn.example/c.png">',
				'<img src="data:image/png;base64,AA==">',
				'<video poster="/poster.jpg"><source src="clip.mp4"></video>',
			].join(""),
			"/pages/home.html",
		);
		expect(html).toContain(
			'<link rel="stylesheet" data-memorall-href="http://127.0.0.1:3000/style.css">',
		);
		expect(html).toContain(
			'<link rel="icon" data-memorall-href="http://127.0.0.1:3000/pages/favicon.ico">',
		);
		expect(html).toContain(
			'<link rel="preconnect" href="https://fonts.example">',
		);
		expect(html).toContain(
			'<img alt="logo" data-memorall-src="http://127.0.0.1:3000/pages/img/logo.png" data-memorall-srcset="http://127.0.0.1:3000/a.png 1x, https://cdn.example/b.png 2x">',
		);
		expect(html).toContain('<img src="https://cdn.example/c.png">');
		expect(html).toContain('<img src="data:image/png;base64,AA==">');
		expect(html).toContain(
			'<video data-memorall-poster="http://127.0.0.1:3000/poster.jpg"><source data-memorall-src="http://127.0.0.1:3000/pages/clip.mp4"></video>',
		);
	});

	it("runs ES modules and import maps through es-module-shims", () => {
		const html = rewrite(
			[
				"<head>",
				'<script type="importmap">{"imports":{"react":"/vendor/react.js"}}</script>',
				'<link rel="modulepreload" href="/assets/chunk.js">',
				'<script type="module" crossorigin src="/assets/index.js"></script>',
				'<script type="module">import "./main.js"; const s = "<img src=/x.png>";</script>',
				"</head>",
			].join(""),
		);
		expect(html).toMatch(
			/<head><script data-memorall-preview src="[^"]+preview-client\.js[^"]*"><\/script><script data-memorall-preview src="https:\/\/app\.test\/studio\/sandbox-linux\/es-module-shims\.js"><\/script>/,
		);
		expect(html).toContain(
			'<script type="importmap-shim">{"imports":{"react":"/vendor/react.js"}}</script>',
		);
		expect(html).toContain(
			'<link rel="memorall-modulepreload" href="/assets/chunk.js">',
		);
		expect(html).toContain(
			'<script type="module-shim" crossorigin src="http://127.0.0.1:3000/assets/index.js"></script>',
		);
		// Script text is left alone, markup-like strings included.
		expect(html).toContain(
			'<script type="module-shim">import "./main.js"; const s = "<img src=/x.png>";</script>',
		);
	});

	it("leaves comments alone", () => {
		expect(rewrite('<!-- <img src="/x.png"> -->')).toContain(
			'<!-- <img src="/x.png"> -->',
		);
	});
});
