//#region src/core/drawingml-svg.js
var e = /* @__PURE__ */ new Set([
	"svg",
	"g",
	"path",
	"foreignObject",
	"image"
]), t = /* @__PURE__ */ new Set([
	"div",
	"span",
	"br"
]), n = /* @__PURE__ */ new Set([
	"viewBox",
	"preserveAspectRatio",
	"x",
	"y",
	"width",
	"height",
	"transform",
	"d",
	"fill",
	"stroke",
	"stroke-width",
	"overflow"
]), r = new Set("width height box-sizing display flex flex-direction justify-content overflow overflow-x overflow-y padding white-space overflow-wrap writing-mode font-family font-size letter-spacing color font-weight font-style text-decoration text-transform font-variant margin text-indent text-align line-height direction".split(" "));
for (let e of [
	"top",
	"right",
	"bottom",
	"left"
]) for (let t of ["padding", "margin"]) r.add(`${t}-${e}`);
for (let e of [
	"grow",
	"shrink",
	"basis"
]) r.add(`flex-${e}`);
function i(i) {
	if (typeof i != "string" || i.length > 33554432 || !/^data:image\/svg\+xml;base64,[a-z\d+/=]+$/i.test(i)) return null;
	try {
		let a = new TextDecoder().decode(Uint8Array.from(atob(i.split(",")[1]), (e) => e.charCodeAt(0)));
		if (!a.includes("foreignObject") || /<!DOCTYPE|<!ENTITY/i.test(a)) return null;
		let o = new DOMParser().parseFromString(a, "image/svg+xml");
		if (o.querySelector("parsererror") || o.documentElement.localName !== "svg") return null;
		let s = 0, c = (i, a = !1, o = 0) => {
			if (++s > 2e4 || o > 64) throw 0;
			if (i.nodeType === 3) return document.createTextNode(i.data);
			let l = a ? "http://www.w3.org/1999/xhtml" : "http://www.w3.org/2000/svg";
			if (i.nodeType !== 1 || i.namespaceURI !== l || !(a ? t : e).has(i.localName)) throw 0;
			let u = document.createElementNS(l, i.localName);
			for (let e of i.attributes) {
				if (e.namespaceURI === "http://www.w3.org/2000/xmlns/") continue;
				let { name: t, value: o } = e;
				if (t === "style" && a) {
					let e = document.createElement("span").style;
					e.cssText = o;
					for (let t of Array.from(e)) {
						let n = e.getPropertyValue(t);
						if (!r.has(t) && !/^(?:font-variant|text-decoration|white-space|text-wrap)-[a-z-]+$/.test(t) || /url\s*\(|var\s*\(|expression\s*\(/i.test(n)) throw 0;
						u.style.setProperty(t, n);
					}
				} else if (!a && n.has(t)) {
					if (["fill", "stroke"].includes(t) && !/^(?:none|transparent|#[a-f\d]{3,8})$/i.test(o) || t === "overflow" && ![
						"visible",
						"hidden",
						"clip"
					].includes(o)) throw 0;
					u.setAttribute(t, o);
				} else if (!a && i.localName === "image" && t === "href" && /^data:image\/(?:png|jpeg|gif|webp|svg\+xml);base64,[a-z\d+/=]+$/i.test(o)) u.setAttribute(t, o);
				else throw 0;
			}
			if (i.localName === "svg" && o) for (let e of ["width", "height"]) i.hasAttribute(e) && (u.style[e] = `${i.getAttribute(e)}px`);
			for (let e of i.childNodes) u.append(c(e, a || i.localName === "foreignObject", o + 1));
			return u;
		}, l = c(o.documentElement);
		return l.style.overflow = "visible", l.style.userSelect = "none", l;
	} catch {
		return null;
	}
}
//#endregion
//#region src/core/drawingml-raster.js
var a = "http://www.w3.org/2000/svg", o = (e) => {
	let t = new TextEncoder().encode(e), n = "";
	for (let e = 0; e < t.length; e += 8192) n += String.fromCharCode(...t.subarray(e, e + 8192));
	return `data:image/svg+xml;base64,${btoa(n)}`;
}, s = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Map([
	["carlito", ["/fonts/carlito/OFL.txt"]],
	["caladea", ["/fonts/caladea/README.txt", "/fonts/caladea/LICENSE.txt"]],
	["open sans", ["/fonts/opensans/README.txt", "/fonts/opensans/LICENSE.txt"]]
]);
async function l(e, t = !1) {
	if (!s.has(e)) {
		let n = (async () => {
			let n = await fetch(e, { cache: "force-cache" });
			if (!n.ok) throw Error("Cannot load drawing font");
			let r = new Uint8Array(await n.arrayBuffer());
			if (r.length > (t ? 65536 : 4194304)) throw Error("Drawing font resource exceeds size limit");
			if (t) return new TextDecoder().decode(r);
			let i = "";
			for (let e = 0; e < r.length; e += 8192) i += String.fromCharCode(...r.subarray(e, e + 8192));
			return `data:font/ttf;base64,${btoa(i)}`;
		})();
		s.set(e, n), n.catch(() => s.delete(e)), s.size > 32 && s.delete(s.keys().next().value);
	}
	return s.get(e);
}
async function u(e) {
	let t = [...e.querySelectorAll("span")].map((e) => getComputedStyle(e)), n = [], r = /* @__PURE__ */ new Set();
	for (let e of document.styleSheets) {
		let i;
		try {
			i = e.cssRules;
		} catch {
			continue;
		}
		for (let a of i) {
			if (a.type !== 5) continue;
			let i = a.style, o = i.getPropertyValue("font-family").replace(/^['"]|['"]$/g, ""), s = i.getPropertyValue("font-weight") || "400", u = i.getPropertyValue("font-style") || "normal", [d, f = d] = s.split(/\s+/).map(Number);
			if (!t.some((e) => e.fontFamily.toLowerCase().includes(o.toLowerCase()) && e.fontStyle === u && +e.fontWeight >= d && +e.fontWeight <= f)) continue;
			let p = i.getPropertyValue("src").match(/url\(['"]?([^)'"\s]+)['"]?\)/)?.[1];
			if (!p) continue;
			let m = new URL(p, e.href || document.baseURI);
			if (m.origin !== window.location.origin) continue;
			let h = c.get(o.toLowerCase());
			if (!h) throw Error(`No embedding notice registered for font ${o}`);
			h.forEach((e) => r.add(new URL(e, document.baseURI).href));
			let g = await l(m.href);
			n.push(`@font-face{font-family:${i.getPropertyValue("font-family")};font-style:${u};font-weight:${s};src:url("${g}")}`);
		}
	}
	if (n.length) {
		let t = document.createElementNS(a, "style");
		t.textContent = n.join("\n"), e.prepend(t);
		let i = document.createElementNS(a, "metadata");
		i.textContent = (await Promise.all([...r].map((e) => l(e, !0)))).join("\n\n"), e.prepend(i);
	}
}
async function d(e, t) {
	if (!t.drawingShape || t.srcRect || t.fillRect || !(t.w > 0 && t.h > 0)) return null;
	let n = i(e);
	if (!n || !document.body) return null;
	let r = n.getAttribute("viewBox")?.trim().split(/[\s,]+/).map(Number);
	if (r?.length !== 4 || !r.every(Number.isFinite) || !(r[2] > 0 && r[3] > 0)) return null;
	let a = document.createElement("div");
	a.setAttribute("aria-hidden", "true"), Object.assign(a.style, {
		position: "fixed",
		left: "0",
		top: "0",
		visibility: "hidden",
		pointerEvents: "none",
		contain: "layout style"
	}), Object.assign(n.style, {
		width: `${t.w}px`,
		height: `${t.h}px`
	}), n.setAttribute("width", t.w), n.setAttribute("height", t.h), a.append(n), document.body.append(a);
	try {
		n.getBoundingClientRect(), await document.fonts?.ready;
		let e = n.getBoundingClientRect();
		if (!(e.width > 0 && e.height > 0)) return null;
		let i = e.left, a = e.top, s = e.right, c = e.bottom;
		for (let e of n.querySelectorAll("foreignObject")) {
			let t = e.firstElementChild, n = t.getBoundingClientRect(), r = t.style.overflowX === "clip", o = t.style.overflowY === "clip", l = e.getScreenCTM(), u = l && Math.abs(l.b) < 1e-8 && Math.abs(l.c) < 1e-8;
			for (let e of t.querySelectorAll("span")) {
				let t = e.getBoundingClientRect(), l = r && (u || o) ? Math.max(t.left, n.left) : t.left, d = o && (u || r) ? Math.max(t.top, n.top) : t.top, f = r && (u || o) ? Math.min(t.right, n.right) : t.right, p = o && (u || r) ? Math.min(t.bottom, n.bottom) : t.bottom;
				f > l && p > d && (i = Math.min(i, l), a = Math.min(a, d), s = Math.max(s, f), c = Math.max(c, p));
			}
			for (let e of t.querySelectorAll("div")) e.style.boxSizing = getComputedStyle(e).boxSizing;
		}
		let l = Math.max(e.left - i, s - e.right), d = Math.max(e.top - a, c - e.bottom), f = l * r[2] / e.width, p = d * r[3] / e.height, m = t.w * (1 + 2 * l / e.width), h = t.h * (1 + 2 * d / e.height);
		return [
			m,
			h,
			f,
			p
		].every(Number.isFinite) ? (n.setAttribute("viewBox", `${r[0] - f} ${r[1] - p} ${r[2] + 2 * f} ${r[3] + 2 * p}`), n.setAttribute("width", m), n.setAttribute("height", h), n.style.width = `${m}px`, n.style.height = `${h}px`, await u(n), {
			src: o(new XMLSerializer().serializeToString(n)),
			w: m,
			h
		}) : null;
	} finally {
		a.remove();
	}
}
//#endregion
export { d as drawingRasterSource };
