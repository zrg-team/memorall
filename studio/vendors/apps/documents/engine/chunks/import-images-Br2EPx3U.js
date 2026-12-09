import { i as e, o as t, t as n } from "./image-Dofalxbk.js";
import "./importers-ZrxpIkQv.js";
//#region src/lib/images.js
var r = 96;
function i(e) {
	let t = String(e || "");
	return {
		alt: t ? t.replace(/[<>]/g, "").trim() || "Picture" : "",
		title: t
	};
}
function a(e) {
	let t = e?.pageSetup?.width ?? 8.5, n = e?.margins?.left ?? 1, i = e?.margins?.right ?? 1;
	return Math.max(48, Math.round((t - n - i) * r));
}
function o(e, t, n) {
	return !(e > 0) || !(t > 0) || !(n > 0) ? null : {
		width: Math.round(n),
		height: Math.max(1, Math.round(t * n / e)),
		unit: "px"
	};
}
function s(e) {
	let t = e.indexOf(",");
	if (t < 0 || !/;base64$/i.test(e.slice(0, t))) return null;
	try {
		return Uint8Array.from(atob(e.slice(t + 1, t + 1 + 128)), (e) => e.charCodeAt(0));
	} catch {
		return null;
	}
}
var c = 1572864, l = .92;
function u(e, t, n) {
	let r = Math.max(1, Math.floor(1e6 / t));
	for (let i = 0; i < n; i += r) {
		let a = e.getImageData(0, i, t, Math.min(r, n - i)).data;
		for (let e = 3; e < a.length; e += 4) if (a[e] !== 255) return !1;
	}
	return !0;
}
async function d(t) {
	if (typeof t != "string" || !t.startsWith("data:")) return t;
	let n = s(t), r = n && e(n);
	if (r === "png" || r === "jpg") return t.replace(/^data:[^;,]*/, `data:image/${r === "jpg" ? "jpeg" : "png"}`);
	if (!r) return t;
	if (typeof document > "u" || typeof Image > "u" || typeof CanvasRenderingContext2D > "u") return null;
	let i = await new Promise((e) => {
		let n = new Image();
		n.onload = () => e(n), n.onerror = () => e(null), n.src = t;
	});
	if (!i?.naturalWidth || !i.naturalHeight || i.naturalWidth * i.naturalHeight > 4e7) return null;
	let a = document.createElement("canvas");
	a.width = i.naturalWidth, a.height = i.naturalHeight;
	let o = a.getContext?.("2d");
	if (!o) return null;
	try {
		o.drawImage(i, 0, 0);
		let e = a.toDataURL("image/png");
		if (e.length < c || !u(o, a.width, a.height)) return e;
		let t = a.toDataURL("image/jpeg", l);
		return t.startsWith("data:image/jpeg") && t.length < e.length ? t : e;
	} catch {
		return null;
	}
}
var f = 15728640, p = () => /* @__PURE__ */ Error("Images must be under 15 MB");
function m(e, { maxBytes: t = Infinity } = {}) {
	let n = /^data:([^;,]+)?(;base64)?,([\s\S]*)$/i.exec(String(e || ""));
	if (!n) return null;
	let r = n[1] || "application/octet-stream", i;
	if (n[2]) {
		let e = n[3].replace(/\s/g, ""), r = e.endsWith("==") ? 2 : +!!e.endsWith("=");
		if (Math.floor(e.length * 3 / 4) - r > t) throw p();
		let a;
		try {
			a = atob(e);
		} catch {
			throw Error("The answer was not a picture");
		}
		i = new Uint8Array(a.length);
		for (let e = 0; e < a.length; e++) i[e] = a.charCodeAt(e);
	} else {
		let e = n[3];
		if (e.length > t * 3) throw p();
		i = new Uint8Array(Math.min(e.length * 3, t));
		let r = new TextEncoder(), a = 0, o = 0;
		for (; a < e.length;) {
			let t = e.slice(a + 1, a + 3);
			if (e[a] === "%" && /^[\da-f]{2}$/i.test(t)) {
				if (o === i.length) throw p();
				i[o++] = Number.parseInt(t, 16), a += 3;
			} else {
				let t = e.indexOf("%", a + 1), n = e.slice(a, t < 0 ? e.length : t), { read: s, written: c } = r.encodeInto(n, i.subarray(o));
				if (s !== n.length) throw p();
				a += s, o += c;
			}
		}
		i = i.subarray(0, o);
	}
	if (i.length > t) throw p();
	return {
		type: r,
		bytes: i
	};
}
//#endregion
//#region src/lib/import-images.js
var h = (e) => /^(?:\d+(?:\.\d*)?|\.\d+)(?:px)?$/i.test(e || "") && Number.parseFloat(e) > 0 ? Number.parseFloat(e) : null;
function g(e) {
	let t = "";
	for (let n = 0; n < e.length; n += 8192) t += String.fromCharCode(...e.subarray(n, n + 8192));
	return btoa(t);
}
function _(e) {
	let t;
	do
		t = `SDIMPORTIMAGE${crypto.randomUUID().replaceAll("-", "")}X`;
	while (e.includes(t));
	return {
		prefix: t,
		images: [],
		sources: /* @__PURE__ */ new Map()
	};
}
function v(r, a = null, { inlineMarkers: o = !1, imagesOnly: s = !1 } = {}) {
	if (typeof DOMParser > "u") return null;
	let c = new DOMParser().parseFromString(r, "text/html");
	if (s && [...c.body.childNodes].some((e) => e.nodeType === 1 ? e.localName !== "img" : e.nodeType === 3 && e.textContent.trim())) return null;
	if (s) for (let e of [...c.body.childNodes]) e.nodeType === 8 && e.remove();
	a ??= _(c.body.textContent);
	let { images: l, sources: u, prefix: d } = a, p = l.length;
	for (let r of c.querySelectorAll("img")) {
		let a = r.getAttribute("src") || "";
		if (!/^data:image\//i.test(a)) continue;
		if (!u.has(a)) {
			let r = null;
			try {
				let i = a.indexOf(","), o = a.slice(0, i), s = i < 0 ? null : m(`${o.split(";")[0]}${/;base64$/i.test(o) ? ";base64" : ""}${a.slice(i)}`, { maxBytes: f }), c = s && e(s.bytes), l = s && t(s.bytes);
				[
					"png",
					"jpg",
					"gif",
					"webp",
					"bmp"
				].includes(c) && l && l.width * l.height <= 4e7 && (r = {
					src: `data:${n[c]};base64,${g(s.bytes)}`,
					...l
				});
			} catch {}
			u.set(a, r);
		}
		let s = u.get(a);
		if (!s) continue;
		let p = h(r.style.width) || h(r.getAttribute("width")), _ = h(r.style.height) || h(r.getAttribute("height")), v = !!(p || _);
		p ||= _ ? _ * s.width / s.height : s.width, _ ||= p * s.height / s.width, (p > 1e6 || _ > 1e6) && (p = s.width, _ = s.height);
		let y = `${d}${l.length}Z`;
		l.push({
			marker: y,
			src: s.src,
			...i(r.getAttribute("alt") || r.getAttribute("title") || ""),
			...v ? { size: {
				width: p,
				height: _,
				unit: "px"
			} } : {}
		});
		let b = o ? c.createElement("span") : c.createTextNode(y);
		o && (b.textContent = y), r.replaceWith(b);
	}
	return l.length > p ? {
		value: c.body.innerHTML,
		...a
	} : null;
}
var y = (e) => {
	if (e == null || e.success === !1) throw Error(e?.failure?.message || "Could not import an embedded picture");
};
async function b(e) {
	let t = 0;
	for (let n of e.images) {
		if (n.dropped) {
			t += 1;
			continue;
		}
		let e = await d(n.src);
		e ? n.src = e : (n.dropped = !0, t += 1);
	}
	return t;
}
async function x(e, t) {
	let n = [], r = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set(), s = RegExp(`${t.prefix}(\\d+)Z`, "g"), c = 0;
	for (;;) {
		let a = await e.find({
			select: {
				type: "text",
				pattern: t.prefix,
				caseSensitive: !0
			},
			limit: 1e3,
			offset: c
		}), o = a.items || [];
		for (let e of o) {
			if (r.has(e.address?.nodeId)) continue;
			r.add(e.address?.nodeId);
			let a = (e.node?.paragraph || e.node?.heading)?.inlines;
			if (!a || a.some((e) => e.kind !== "run")) throw Error("Could not locate an embedded picture");
			let o = a.map((e) => e.run?.text || "").join("");
			for (let r of o.matchAll(s)) {
				let a = t.images[Number(r[1])];
				if (!a || a.marker !== r[0] || i.has(a.marker)) throw Error("Could not locate an embedded picture");
				i.add(a.marker), n.push({
					image: a,
					address: e.address,
					offset: r.index
				});
			}
		}
		if (c += o.length, !o.length || c >= a.total) break;
	}
	if (i.size !== t.images.length) throw Error("Could not locate an embedded picture");
	let l = null;
	try {
		l = e.sections?.list ? a((await e.sections.list())?.items?.[0]) : null;
	} catch {
		l = null;
	}
	for (let { image: t, address: r, offset: i } of n.reverse()) {
		let { marker: n, dropped: a, size: s, ...c } = t, u = s ? {
			...c,
			size: l && s.width > l ? o(s.width, s.height, l) : s
		} : c, d = (e, t) => ({
			kind: "selection",
			start: {
				kind: "text",
				blockId: r.nodeId,
				offset: e
			},
			end: {
				kind: "text",
				blockId: r.nodeId,
				offset: t
			}
		});
		if (a) {
			y(await e.delete({ target: d(i, i + n.length) }));
			continue;
		}
		y(await e.create.image({
			...u,
			at: {
				kind: "inParagraph",
				target: r,
				offset: i + 1
			}
		})), y(await e.delete({ target: d(i + 1, i + n.length) })), y(await e.delete({ target: d(i, i + 1) }));
	}
}
//#endregion
export { b as embedImportedImages, _ as imageImportState, v as prepareHtmlImages, x as restoreImportedImages };
