import type { ByteDuplex, GuestConnect } from "unkernel/web";

const HEAD_END = new Uint8Array([13, 10, 13, 10]);
/** Longest request or response head read (status line and headers). */
const MAX_HEAD_BYTES = 256 * 1024;

function indexOf(bytes: Uint8Array, pattern: Uint8Array, from = 0): number {
	outer: for (
		let index = from;
		index <= bytes.length - pattern.length;
		index++
	) {
		for (let offset = 0; offset < pattern.length; offset++)
			if (bytes[index + offset] !== pattern[offset]) continue outer;
		return index;
	}
	return -1;
}

function concat(a: Uint8Array, b: Uint8Array): Uint8Array {
	const bytes = new Uint8Array(a.length + b.length);
	bytes.set(a);
	bytes.set(b, a.length);
	return bytes;
}

/**
 * Adds `Cookie: <cookie>` to the first HTTP request head written, then
 * passes every byte through. A browser's Request drops a Cookie header,
 * so it is written on the wire instead.
 */
export function withRequestCookie(
	cookie: string,
): TransformStream<Uint8Array, Uint8Array> {
	let head: Uint8Array | null = new Uint8Array(0);
	const line = new TextEncoder().encode(`Cookie: ${cookie}\r\n`);
	return new TransformStream({
		transform(chunk, controller) {
			if (!head) return controller.enqueue(chunk);
			head = concat(head, chunk);
			const end = indexOf(head, HEAD_END);
			if (end < 0) {
				if (head.length > MAX_HEAD_BYTES) {
					controller.enqueue(head);
					head = null;
				}
				return;
			}
			// Before the blank line that ends the head.
			controller.enqueue(head.subarray(0, end + 2));
			controller.enqueue(line);
			controller.enqueue(head.subarray(end + 2));
			head = null;
		},
		flush(controller) {
			if (head?.length) controller.enqueue(head);
		},
	});
}

/**
 * Passes a response through, telling `onSetCookie` the Set-Cookie values
 * of its final head (after any 1xx interim ones). A browser's Response
 * drops them.
 */
export function readSetCookies(
	onSetCookie: (values: string[]) => void,
): TransformStream<Uint8Array, Uint8Array> {
	let buffer: Uint8Array | null = new Uint8Array(0);
	let start = 0;
	const decoder = new TextDecoder("latin1");
	return new TransformStream({
		transform(chunk, controller) {
			controller.enqueue(chunk);
			if (!buffer) return;
			buffer = concat(buffer, chunk);
			for (;;) {
				const end = indexOf(buffer, HEAD_END, start);
				if (end < 0) {
					if (buffer.length > MAX_HEAD_BYTES) buffer = null;
					return;
				}
				const lines = decoder.decode(buffer.subarray(start, end)).split("\r\n");
				const status = Number(lines[0]?.split(" ")[1]);
				if (status >= 100 && status < 200) {
					start = end + HEAD_END.length;
					continue;
				}
				const values = lines
					.slice(1)
					.filter((line) => /^set-cookie\s*:/i.test(line))
					.map((line) => line.slice(line.indexOf(":") + 1).trim());
				buffer = null;
				if (values.length) onSetCookie(values);
				return;
			}
		},
	});
}

/** A GuestConnect whose request carries `cookie` and whose Set-Cookie values reach `onSetCookie`. */
export function cookieConnect(
	connect: GuestConnect,
	cookie: string,
	onSetCookie: (values: string[]) => void,
): GuestConnect {
	return async (port, options): Promise<ByteDuplex> => {
		const socket = await connect(port, options);
		const request = cookie ? withRequestCookie(cookie) : null;
		if (request)
			void request.readable.pipeTo(socket.writable).catch(() => undefined);
		return {
			readable: socket.readable.pipeThrough(readSetCookies(onSetCookie)),
			writable: request ? request.writable : socket.writable,
		};
	};
}
