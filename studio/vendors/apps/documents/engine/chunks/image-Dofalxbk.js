//#region src/lib/hwp/image.js
var e = {
	png: "image/png",
	jpg: "image/jpeg",
	gif: "image/gif",
	bmp: "image/bmp",
	webp: "image/webp",
	tif: "image/tiff",
	emf: "image/x-emf",
	wmf: "image/x-wmf"
}, t = (e) => ({
	jpeg: "jpg",
	jpe: "jpg",
	tiff: "tif",
	dib: "bmp"
})[e] || e, n = (e, t) => e > 0 && t > 0 && e <= 1e6 && t <= 1e6 ? {
	width: e,
	height: t
} : null;
function r(e) {
	if (e.length < 12) return 0;
	let t = new DataView(e.buffer, e.byteOffset, e.byteLength), n = t.getUint32(0, !0);
	return ![
		12,
		40,
		52,
		56,
		108,
		124
	].includes(n) || e.length < n ? 0 : t.getUint16(n === 12 ? 8 : 12, !0) === 1 && [
		1,
		4,
		8,
		16,
		24,
		32
	].includes(t.getUint16(n === 12 ? 10 : 14, !0)) ? n : 0;
}
function i(e) {
	let t = e.length, n = new DataView(e.buffer, e.byteOffset, t);
	return t >= 8 && n.getUint32(0) === 2303741511 && n.getUint32(4) === 218765834 ? "png" : t >= 3 && e[0] === 255 && e[1] === 216 && e[2] === 255 ? "jpg" : t >= 6 && /GIF8[79]a/.test(String.fromCharCode(...e.subarray(0, 6))) ? "gif" : t >= 26 && e[0] === 66 && e[1] === 77 ? "bmp" : r(e) ? "dib" : t >= 12 && n.getUint32(0) === 1380533830 && n.getUint32(8) === 1464156752 ? "webp" : t >= 8 && [1229531648, 1296891946].includes(n.getUint32(0)) ? "tif" : t >= 88 && n.getUint32(0, !0) === 1 && n.getUint32(40, !0) === 1179469088 ? "emf" : t >= 40 && n.getUint32(0, !0) === 2596720087 || t >= 18 && [1, 2].includes(n.getUint16(0, !0)) && n.getUint16(2, !0) === 9 && [256, 768].includes(n.getUint16(4, !0)) ? "wmf" : null;
}
function a(n, a = "", s = "") {
	let c = i(n);
	if (c === "dib") {
		let e = new DataView(n.buffer, n.byteOffset, n.byteLength), t = r(n), i = e.getUint16(t === 12 ? 10 : 14, !0), a = t === 12 ? 0 : e.getUint32(16, !0), o = i <= 8 ? (t === 12 ? 0 : e.getUint32(32, !0)) || 2 ** i : 0, s = 14 + t + o * (t === 12 ? 3 : 4) + (t === 40 && [3, 6].includes(a) ? a === 6 ? 16 : 12 : 0), l = new Uint8Array(n.length + 14), u = new DataView(l.buffer);
		l.set([66, 77]), u.setUint32(2, l.length, !0), u.setUint32(10, s, !0), l.set(n, 14), n = l, c = "bmp";
	}
	return a = c || t(Object.keys(e).find((t) => e[t] === s.toLowerCase()) || a.toLowerCase()), {
		bytes: n,
		ext: a,
		dimensions: o(n)
	};
}
function o(e) {
	let t = new DataView(e.buffer, e.byteOffset, e.byteLength), r = e.length;
	if (r >= 24 && t.getUint32(0) === 2303741511 && t.getUint32(4) === 218765834 && t.getUint32(12) === 1229472850) return n(t.getUint32(16), t.getUint32(20));
	if (r >= 10 && e[0] === 71 && e[1] === 73 && e[2] === 70) return n(t.getUint16(6, !0), t.getUint16(8, !0));
	if (r >= 26 && e[0] === 66 && e[1] === 77) return t.getUint32(14, !0) === 12 ? n(t.getUint16(18, !0), t.getUint16(20, !0)) : n(t.getInt32(18, !0), Math.abs(t.getInt32(22, !0)));
	let a = i(e);
	if (a === "webp") {
		let i = Math.min(r, t.getUint32(4, !0) + 8), a = (t) => e[t] | e[t + 1] << 8 | e[t + 2] << 16;
		for (let r = 12; r + 8 <= i;) {
			let o = t.getUint32(r), s = t.getUint32(r + 4, !0), c = r + 8;
			if (c + s > i) return null;
			if (o === 1448097880 && s >= 10) return n(1 + a(c + 4), 1 + a(c + 7));
			if (o === 1448097868 && s >= 5 && e[c] === 47) {
				let e = t.getUint32(c + 1, !0);
				return n(1 + (e & 16383), 1 + (e >>> 14 & 16383));
			}
			if (o === 1448097824 && s >= 10 && e[c + 3] === 157 && e[c + 4] === 1 && e[c + 5] === 42) return n(t.getUint16(c + 6, !0) & 16383, t.getUint16(c + 8, !0) & 16383);
			r = c + s + (s & 1);
		}
	}
	if (a === "tif") {
		let i = e[0] === 73, a = t.getUint32(4, i);
		if (a < 8 || a + 2 > r) return null;
		let o = t.getUint16(a, i);
		if (a + 2 + o * 12 + 4 > r) return null;
		let s, c;
		for (let e = 0; e < o; e++) {
			let n = a + 2 + e * 12, r = t.getUint16(n, i), o = t.getUint16(n + 2, i);
			if ((r === 256 || r === 257) && t.getUint32(n + 4, i) === 1 && [3, 4].includes(o)) {
				let e = o === 3 ? t.getUint16(n + 8, i) : t.getUint32(n + 8, i);
				r === 256 ? s = e : c = e;
			}
		}
		return n(s, c);
	}
	if (a === "emf") return n(t.getInt32(16, !0) - t.getInt32(8, !0), t.getInt32(20, !0) - t.getInt32(12, !0));
	if (a === "wmf" && t.getUint32(0, !0) === 2596720087) {
		let e = t.getUint16(14, !0);
		return e ? n((t.getInt16(10, !0) - t.getInt16(6, !0)) * 96 / e, (t.getInt16(12, !0) - t.getInt16(8, !0)) * 96 / e) : null;
	}
	if (r >= 4 && e[0] === 255 && e[1] === 216) {
		let i = 2;
		for (; i + 3 < r;) {
			if (e[i++] !== 255) return null;
			for (; i < r && e[i] === 255;) i++;
			let a = e[i++];
			if (a === 217 || a === 218) break;
			if (a === 1 || a >= 208 && a <= 215) continue;
			if (i + 2 > r) break;
			let o = t.getUint16(i);
			if (o < 2 || i + o > r) break;
			if ([
				192,
				193,
				194,
				195,
				197,
				198,
				199,
				201,
				202,
				203,
				205,
				206,
				207
			].includes(a) && o >= 7) return n(t.getUint16(i + 5), t.getUint16(i + 3));
			i += o;
		}
	}
	return null;
}
function s(e, t, n) {
	if (!e || Object.values(e).every((e) => e === -1) || Object.values(e).every((e) => e === 0)) return null;
	let { left: r = 0, top: i = 0, right: a = t?.width, bottom: o = t?.height } = e;
	if (!t || ![
		r,
		i,
		a,
		o
	].every(Number.isFinite) || a <= r || o <= i) return n.add("A picture crop could not be resolved; the complete image is retained."), null;
	let { width: s, height: c } = t;
	if (!(s > 0 && c > 0)) return null;
	let l = (e) => Math.round(Math.max(-21474, Math.min(21474, e)) * 1e5);
	return {
		l: l(r / s),
		t: l(i / c),
		r: l(1 - a / s),
		b: l(1 - o / c)
	};
}
function c(e) {
	let t = e.image?.dimensions, n = e.width, r = e.height;
	return n > 0 || (n = r > 0 && t ? r * t.width / t.height : t?.width * 75 || 14400), r > 0 || (r = t ? n * t.height / t.width : 14400), {
		width: n,
		height: r
	};
}
//#endregion
export { a, i, s as n, o, c as r, e as t };
