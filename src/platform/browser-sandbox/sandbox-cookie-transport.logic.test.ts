import { describe, expect, it } from "vitest";
import { readSetCookies, withRequestCookie } from "./sandbox-cookie-transport";

const encoder = new TextEncoder();

async function run(
	transform: TransformStream<Uint8Array, Uint8Array>,
	chunks: string[],
): Promise<string> {
	const output = new Response(transform.readable).text();
	const writer = transform.writable.getWriter();
	for (const chunk of chunks) await writer.write(encoder.encode(chunk));
	await writer.close();
	return output;
}

describe("withRequestCookie", () => {
	it("adds the Cookie line at the end of the request head", async () => {
		expect(
			await run(withRequestCookie("session=s1; theme=dark"), [
				"POST /api HTTP/1.1\r\nHost: localhost\r\nContent-Length: 2\r\n\r\nhi",
			]),
		).toBe(
			"POST /api HTTP/1.1\r\nHost: localhost\r\nContent-Length: 2\r\nCookie: session=s1; theme=dark\r\n\r\nhi",
		);
	});

	it("finds a head split across writes, and leaves the body alone", async () => {
		expect(
			await run(withRequestCookie("a=1"), [
				"GET / HTTP/1.1\r\nHo",
				"st: x\r\n\r",
				"\nbody with \r\n\r\n inside",
			]),
		).toBe(
			"GET / HTTP/1.1\r\nHost: x\r\nCookie: a=1\r\n\r\nbody with \r\n\r\n inside",
		);
	});
});

describe("readSetCookies", () => {
	it("reports the final head's Set-Cookie values and passes the bytes", async () => {
		const seen: string[][] = [];
		const response =
			"HTTP/1.1 100 Continue\r\n\r\n" +
			"HTTP/1.1 200 OK\r\nSet-Cookie: session=s1; HttpOnly\r\ncontent-type: text/plain\r\nset-cookie: theme=dark\r\n\r\nSet-Cookie: not=a-header";
		const output = await run(
			readSetCookies((values) => seen.push(values)),
			[response.slice(0, 40), response.slice(40)],
		);
		expect(output).toBe(response);
		expect(seen).toEqual([["session=s1; HttpOnly", "theme=dark"]]);
	});

	it("says nothing for a response without cookies", async () => {
		const seen: string[][] = [];
		await run(
			readSetCookies((values) => seen.push(values)),
			["HTTP/1.1 204 No Content\r\n\r\n"],
		);
		expect(seen).toEqual([]);
	});
});
