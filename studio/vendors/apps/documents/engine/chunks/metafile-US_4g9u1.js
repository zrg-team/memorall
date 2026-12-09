import { r as e } from "./rolldown-runtime-B0aSnxlc.js";
import { o as t } from "./binary-ChDZKy8-.js";
//#region src/lib/hwp/metafile.js
function n(e, n) {
	let r = new DataView(e.buffer, e.byteOffset, e.byteLength), i = e.length;
	t(i <= 8388608, "The metafile picture exceeds the 8 MB rendering limit.");
	let a, o, s = 0, c = 0, l = (e) => {
		c += e, t(c <= 25e4, "The metafile picture contains too many geometry points.");
	};
	if (n === "emf") t(i >= 88 && r.getUint32(0, !0) === 1 && r.getUint32(40, !0) === 1179469088), o = r.getUint32(48, !0), a = 0, t(o >= 88 && o <= i);
	else {
		t(i >= 18);
		let e = r.getUint32(0, !0) === 2596720087 ? 22 : 0;
		t(i >= e + 18 && [1, 2].includes(r.getUint16(e, !0)) && r.getUint16(e + 2, !0) === 9), a = e + 18, o = e + r.getUint32(e + 6, !0) * 2, t(o >= a && o <= i);
	}
	for (; a < o;) {
		t(++s <= 1e4 && a + (n === "emf" ? 8 : 6) <= o, "The metafile picture has too many or truncated records.");
		let i = n === "emf" ? r.getUint32(a + 4, !0) : r.getUint32(a, !0) * 2;
		if (t(i >= (n === "emf" ? 8 : 6) && i % (n === "emf" ? 4 : 2) == 0 && a + i <= o, "The metafile picture contains an invalid record length."), n === "emf") {
			let e = r.getUint32(a, !0);
			if ([
				2,
				3,
				4,
				5,
				6,
				85,
				86,
				87,
				88,
				89
			].includes(e)) {
				t(i >= 28);
				let n = r.getUint32(a + 24, !0);
				t(n <= 1e5 && 28 + n * (e >= 85 ? 4 : 8) <= i, "The metafile picture has invalid point data."), l(n);
			}
			if ([
				7,
				8,
				90,
				91
			].includes(e)) {
				t(i >= 32);
				let n = r.getUint32(a + 24, !0), o = r.getUint32(a + 28, !0);
				t(n <= 1e4 && o <= 1e5 && 32 + n * 4 + o * (e >= 90 ? 4 : 8) <= i);
				let s = 0;
				for (let e = 0; e < n; e++) s += r.getUint32(a + 32 + e * 4, !0);
				t(s === o), l(o);
			}
		} else {
			let e = r.getUint16(a + 4, !0);
			if (e === 804 || e === 805) {
				t(i >= 8);
				let e = r.getUint16(a + 6, !0);
				t(8 + e * 4 <= i, "The metafile picture has invalid point data."), l(e);
			}
			if (e === 1336) {
				t(i >= 8);
				let e = r.getUint16(a + 6, !0);
				t(8 + e * 2 <= i);
				let n = 0;
				for (let t = 0; t < e; t++) n += r.getUint16(a + 8 + t * 2, !0);
				t(8 + e * 2 + n * 4 <= i, "The metafile picture has invalid polygon data."), l(n);
			}
		}
		let c = n === "emf" ? r.getUint32(a, !0) === 14 : r.getUint16(a + 4, !0) === 0;
		if (a += i, c) {
			t(a === o || n === "wmf" && o - a <= 3 && e.subarray(a, o).every((e) => e === 0));
			return;
		}
	}
	t(!1, "The metafile picture is missing its end record.");
}
function r(e) {
	let t = new DataView(e.buffer, e.byteOffset, e.byteLength), n = [], r = 0;
	for (let i = 0; i < e.length;) {
		let a = t.getUint32(i, !0), o = t.getUint32(i + 4, !0), s = e.subarray(i, i + o);
		if (a === 85) {
			let n = t.getUint32(i + 24, !0);
			s = new Uint8Array(28 + n * 8), s.set(e.subarray(i, i + 28));
			let r = new DataView(s.buffer);
			r.setUint32(0, 2, !0), r.setUint32(4, s.length, !0);
			for (let e = 0; e < n * 2; e++) r.setInt32(28 + e * 4, t.getInt16(i + 28 + e * 2, !0), !0);
		}
		if (n.push(s), r += s.length, i += o, a === 14) break;
	}
	let i = new Uint8Array(r), a = 0;
	for (let e of n) i.set(e, a), a += e.length;
	return new DataView(i.buffer).setUint32(48, r, !0), i;
}
async function i(i, a, o) {
	n(i.bytes, i.ext);
	let s = i.ext === "emf" ? await import("./EMFJS.bundle-g8vi4ez-.js").then((t) => /* @__PURE__ */ e(t.default, 1)) : await import("./WMFJS.bundle-SedmOTLO.js").then((t) => /* @__PURE__ */ e(t.default, 1)), c = s.default || s;
	c.loggingEnabled(!1);
	let l = i.ext === "emf" ? r(i.bytes) : i.bytes, u = l.buffer.slice(l.byteOffset, l.byteOffset + l.byteLength), d = new c.Renderer(u).render({
		width: `${a}px`,
		height: `${o}px`,
		xExt: a,
		yExt: o,
		wExt: i.dimensions?.width || a,
		hExt: i.dimensions?.height || o,
		mapMode: 8
	});
	t(d.querySelectorAll("*").length <= 1e5, "The metafile picture is too complex to render."), t([...d.querySelectorAll("path,rect,polygon,polyline,text,image,circle,ellipse,line")].some((e) => !e.closest("defs")), "The metafile contains no supported visible drawing commands.");
	for (let e of [d, ...d.querySelectorAll("*")]) {
		t(![
			"script",
			"foreignObject",
			"style"
		].includes(e.localName));
		for (let n of e.attributes) t(!/^on/i.test(n.name)), n.localName === "href" && t(/^#|^data:image\/(?:png|jpeg|bmp);base64,/i.test(n.value)), /url\(/i.test(n.value) && t(/^url\(#[\w.-]+\)$/.test(n.value));
	}
	let f = new XMLSerializer().serializeToString(d);
	return t(f.length <= 16777216, "The rendered metafile picture is too large."), new Blob([f], { type: "image/svg+xml" });
}
//#endregion
export { i as metafileSvg };
