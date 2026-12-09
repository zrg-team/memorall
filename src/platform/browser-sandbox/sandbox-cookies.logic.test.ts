import { describe, expect, it } from "vitest";
import {
	cookiePathMatches,
	PreviewCookieJar,
	parseCookie,
} from "./sandbox-cookies";

describe("parseCookie", () => {
	it("reads a Set-Cookie header with its attributes", () => {
		expect(
			parseCookie(
				"session=abc123; Path=/app; HttpOnly; Secure; SameSite=Lax; Max-Age=60",
				"/login",
				1_000,
			),
		).toEqual({
			name: "session",
			value: "abc123",
			path: "/app",
			expires: 61_000,
			httpOnly: true,
		});
	});

	it("defaults the path to the request's directory", () => {
		expect(parseCookie("a=1", "/account/settings?tab=2", 0)?.path).toBe(
			"/account",
		);
		expect(parseCookie("a=1", "/login", 0)?.path).toBe("/");
	});

	it("prefers Max-Age to Expires, and ignores a cookie without a name", () => {
		expect(
			parseCookie(
				"a=1; Expires=Wed, 21 Oct 2099 07:28:00 GMT; Max-Age=10",
				"/",
				0,
			)?.expires,
		).toBe(10_000);
		expect(
			parseCookie("a=1; Expires=Wed, 21 Oct 2099 07:28:00 GMT", "/", 0)
				?.expires,
		).toBe(Date.parse("Wed, 21 Oct 2099 07:28:00 GMT"));
		expect(parseCookie("novalue", "/", 0)).toBeUndefined();
		expect(parseCookie("=1", "/", 0)).toBeUndefined();
	});
});

describe("cookiePathMatches", () => {
	it("matches the path and the paths under it", () => {
		expect(cookiePathMatches("/app", "/app")).toBe(true);
		expect(cookiePathMatches("/app/settings?x=1", "/app")).toBe(true);
		expect(cookiePathMatches("/apple", "/app")).toBe(false);
		expect(cookiePathMatches("/app/x", "/app/")).toBe(true);
		expect(cookiePathMatches("/", "/app")).toBe(false);
	});
});

describe("PreviewCookieJar", () => {
	it("sends the cookies a request's path matches, longest path first", () => {
		const jar = new PreviewCookieJar(() => 0);
		jar.setFromResponse("theme=dark; Path=/", "/");
		jar.setFromResponse("cart=3; Path=/shop", "/shop/items");
		jar.setFromResponse("session=s1; Path=/; HttpOnly", "/login");
		expect(jar.header("/shop/items")).toBe("cart=3; theme=dark; session=s1");
		expect(jar.header("/about")).toBe("theme=dark; session=s1");
	});

	it("replaces a cookie by name and path, and deletes an expired one", () => {
		let now = 0;
		const jar = new PreviewCookieJar(() => now);
		jar.setFromResponse("a=1; Path=/", "/");
		jar.setFromResponse("a=2; Path=/", "/");
		expect(jar.header("/")).toBe("a=2");
		jar.setFromResponse("a=; Path=/; Max-Age=0", "/");
		expect(jar.header("/")).toBe("");
		jar.setFromResponse("b=1; Path=/; Max-Age=5", "/");
		now = 5_000;
		expect(jar.header("/")).toBe("");
	});

	it("keeps HttpOnly cookies from page scripts", () => {
		const jar = new PreviewCookieJar(() => 0);
		jar.setFromResponse("session=s1; Path=/; HttpOnly", "/login");
		jar.setFromScript("session=forged; path=/", "/");
		jar.setFromScript("pref=compact; path=/", "/");
		expect(jar.header("/")).toBe("session=s1; pref=compact");
		expect(jar.visible().map(({ name }) => name)).toEqual(["pref"]);
	});
});
