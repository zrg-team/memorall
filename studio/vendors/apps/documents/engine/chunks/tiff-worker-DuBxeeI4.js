import { n as e, o as t } from "./binary-ChDZKy8-.js";
import { o as n } from "./image-Dofalxbk.js";
function r(e, n) {
	t(Number.isInteger(e) && Number.isInteger(n) && e > 0 && n > 0 && e <= 32768 && n <= 32768 && e * n <= 16777216, "A picture exceeds the 16 megapixel decoding limit.");
}
function i(i) {
	let a = n(i);
	t(a, "The TIFF picture has an invalid image directory."), r(a.width, a.height);
	let o = new DataView(i.buffer, i.byteOffset, i.byteLength), s = i[0] === 73, c = o.getUint32(4, s), l = o.getUint16(c, s), u = {}, d = /* @__PURE__ */ new Set([
		256,
		257,
		258,
		259,
		262,
		266,
		273,
		274,
		277,
		278,
		279,
		284,
		292,
		293,
		317,
		320,
		322,
		323,
		324,
		325,
		338,
		339,
		347,
		513,
		514,
		529,
		530,
		531,
		532
	]), f = 0;
	for (let e = 0; e < l; e++) {
		let n = c + 2 + 12 * e, r = o.getUint16(n, s);
		if (!d.has(r)) continue;
		t(!u[`t${r}`], "The TIFF picture contains duplicate image tags.");
		let a = o.getUint16(n + 2, s), l = o.getUint32(n + 4, s), p = {
			1: 1,
			3: 2,
			4: 4,
			5: 8,
			7: 1
		}[a];
		f += l, t(p && f <= 262144, "The TIFF picture has excessive or invalid image tags.");
		let m = l * p > 4 ? o.getUint32(n + 8, s) : n + 8;
		t(m + l * p <= i.length, "The TIFF picture contains a truncated image tag."), u[`t${r}`] = Array.from({ length: l }, (e, t) => {
			let n = m + t * p;
			return p === 1 ? i[n] : p === 2 ? o.getUint16(n, s) : p === 4 ? o.getUint32(n, s) : o.getUint32(n, s) / (o.getUint32(n + 4, s) || 1);
		});
	}
	let p = (e, t) => u[`t${e}`]?.[0] ?? t, m = u.t258 || [1], h = p(277, 1), g = p(259, 1), _ = p(262, 1);
	t([
		1,
		3,
		4,
		5,
		6,
		7,
		8,
		32773
	].includes(g), "This TIFF compression is not supported."), t([
		0,
		1,
		2,
		3,
		5,
		6
	].includes(_) && h >= 1 && h <= 4 && m.length <= 4 && m.every((e) => [
		1,
		2,
		4,
		8,
		16
	].includes(e)) && p(284, 1) === 1 && p(339, 1) === 1, "This TIFF color layout is not supported.");
	let v = u.t273 || u.t324, y = u.t279 || u.t325;
	t(v?.length && y?.length === v.length && v.length <= 65536, "The TIFF picture has invalid strip or tile data.");
	let b = 0;
	for (let e = 0; e < v.length; e++) t(y[e] > 0 && v[e] + y[e] <= i.length), b += y[e];
	if (t(b <= e.expanded, "The TIFF picture reuses too much compressed data."), u.t322 || u.t323) r(p(322, 0), p(323, 0)), t(Math.ceil(a.width / p(322)) * Math.ceil(a.height / p(323)) === v.length, "The TIFF picture has an invalid tile grid.");
	else {
		let e = p(278, a.height);
		t(e > 0 && Math.ceil(a.height / e) === v.length, "The TIFF picture has an invalid strip count.");
	}
	return {
		ifd: u,
		multiplePages: o.getUint32(c + 2 + l * 12, s) !== 0
	};
}
//#endregion
//#region src/lib/hwp/tiff-worker.js
var a = 15e3;
function o(e) {
	return i(e), new Promise((t, n) => {
		let r = new Worker(new URL(
			/* @vite-ignore */
			"" + new URL("../assets/image-worker-DaNq85pg.js", import.meta.url).href,
			"" + import.meta.url
		), { type: "module" }), i = (e, i) => {
			clearTimeout(o), r.terminate(), e ? n(e) : t(i);
		}, o = setTimeout(() => i(/* @__PURE__ */ Error("TIFF picture decoding timed out.")), a);
		r.onmessage = ({ data: e }) => i(e.error ? Error(e.error) : null, e), r.onerror = () => i(/* @__PURE__ */ Error("The TIFF picture could not be decoded."));
		let s = new Uint8Array(e);
		r.postMessage(s, [s.buffer]);
	});
}
//#endregion
export { r as n, i as r, o as t };
