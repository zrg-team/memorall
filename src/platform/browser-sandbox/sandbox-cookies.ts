/** A cookie of the guest's servers, as the preview keeps it. */
export interface PreviewCookie {
	name: string;
	value: string;
	path: string;
	/** Milliseconds since the epoch; undefined for a session cookie. */
	expires?: number;
	httpOnly: boolean;
}

/** The directory of a request path, the default cookie path (RFC 6265 5.1.4). */
function defaultPath(requestPath: string): string {
	const path = requestPath.split(/[?#]/)[0] || "/";
	if (!path.startsWith("/")) return "/";
	const last = path.lastIndexOf("/");
	return last <= 0 ? "/" : path.slice(0, last);
}

/** Whether a cookie with `cookiePath` goes with a request to `requestPath`. */
export function cookiePathMatches(
	requestPath: string,
	cookiePath: string,
): boolean {
	const path = requestPath.split(/[?#]/)[0] || "/";
	if (path === cookiePath) return true;
	return (
		path.startsWith(cookiePath) &&
		(cookiePath.endsWith("/") || path[cookiePath.length] === "/")
	);
}

/**
 * A Set-Cookie header, or a `document.cookie = ...` assignment, as a
 * cookie; undefined when it names none.
 */
export function parseCookie(
	text: string,
	requestPath: string,
	now: number,
): PreviewCookie | undefined {
	const [pair, ...attributes] = text.split(";");
	const equals = pair.indexOf("=");
	if (equals < 0) return undefined;
	const name = pair.slice(0, equals).trim();
	if (!name) return undefined;
	const cookie: PreviewCookie = {
		name,
		value: pair.slice(equals + 1).trim(),
		path: defaultPath(requestPath),
		httpOnly: false,
	};
	let maxAge: number | undefined;
	for (const attribute of attributes) {
		const separator = attribute.indexOf("=");
		const key = (separator < 0 ? attribute : attribute.slice(0, separator))
			.trim()
			.toLowerCase();
		const value = separator < 0 ? "" : attribute.slice(separator + 1).trim();
		if (key === "path" && value.startsWith("/")) cookie.path = value;
		else if (key === "httponly") cookie.httpOnly = true;
		else if (key === "max-age" && /^-?\d+$/.test(value)) maxAge = Number(value);
		else if (key === "expires" && maxAge === undefined) {
			const date = Date.parse(value);
			if (!Number.isNaN(date)) cookie.expires = date;
		}
	}
	// Max-Age wins over Expires.
	if (maxAge !== undefined) cookie.expires = now + maxAge * 1000;
	return cookie;
}

/**
 * The cookies of the guest's servers. They are one host to the page, so
 * every port shares them, as a browser shares localhost's cookies.
 */
export class PreviewCookieJar {
	private readonly cookies = new Map<string, PreviewCookie>();

	constructor(private readonly now: () => number = Date.now) {}

	/** Stores what a response's Set-Cookie header says. */
	setFromResponse(header: string, requestPath: string): void {
		const cookie = parseCookie(header, requestPath, this.now());
		if (cookie) this.store(cookie);
	}

	/** Stores a `document.cookie = text` from a page at `documentPath`. */
	setFromScript(text: string, documentPath: string): void {
		const cookie = parseCookie(text, documentPath, this.now());
		if (!cookie) return;
		// A page's script cannot set or replace an HttpOnly cookie.
		if (cookie.httpOnly || this.cookies.get(this.key(cookie))?.httpOnly) return;
		this.store(cookie);
	}

	/** The Cookie header for a request to `path`, or "" for none. */
	header(path: string): string {
		return this.live()
			.filter((cookie) => cookiePathMatches(path, cookie.path))
			.sort((a, b) => b.path.length - a.path.length)
			.map((cookie) => `${cookie.name}=${cookie.value}`)
			.join("; ");
	}

	/** The cookies a page's script may read: all but the HttpOnly ones. */
	visible(): PreviewCookie[] {
		return this.live().filter((cookie) => !cookie.httpOnly);
	}

	private key(cookie: PreviewCookie): string {
		return `${cookie.name}\n${cookie.path}`;
	}

	private store(cookie: PreviewCookie): void {
		if (cookie.expires !== undefined && cookie.expires <= this.now())
			this.cookies.delete(this.key(cookie));
		else this.cookies.set(this.key(cookie), cookie);
	}

	private live(): PreviewCookie[] {
		const now = this.now();
		return [...this.cookies.values()].filter(
			(cookie) => cookie.expires === undefined || cookie.expires > now,
		);
	}
}
