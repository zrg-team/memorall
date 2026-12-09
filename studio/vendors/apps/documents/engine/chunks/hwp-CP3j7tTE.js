import { a as e, c as t, f as n, h as r, i, l as a, m as o, n as s, o as c, r as l, s as u, t as d, u as f } from "./binary-ChDZKy8-.js";
import { a as p, i as m, n as h, r as g, t as _ } from "./image-Dofalxbk.js";
import { n as v, t as y } from "./tiff-worker-DuBxeeI4.js";
//#region src/lib/hwp/formatting.js
var b = [
	"decimal",
	"decimalEnclosedCircle",
	"upperRoman",
	"lowerRoman",
	"upperLetter",
	"lowerLetter",
	"circledUpperLetter",
	"circledLowerLetter",
	"ganada",
	"circledGanada",
	"chosung",
	"circledChosung",
	"koreanCounting",
	"ideographTraditional",
	"circledIdeograph",
	"heavenlyStems",
	"heavenlyStemsHanja"
], x = {
	DIGIT: "decimal",
	CIRCLED_DIGIT: "decimalEnclosedCircle",
	ROMAN_CAPITAL: "upperRoman",
	ROMAN_SMALL: "lowerRoman",
	LATIN_CAPITAL: "upperLetter",
	LATIN_SMALL: "lowerLetter",
	CIRCLED_LATIN_CAPITAL: "circledUpperLetter",
	CIRCLED_LATIN_SMALL: "circledLowerLetter",
	HANGUL_SYLLABLE: "ganada",
	CIRCLED_HANGUL_SYLLABLE: "circledGanada",
	HANGUL_JAMO: "chosung",
	CIRCLED_HANGUL_JAMO: "circledChosung",
	HANGUL_PHONETIC: "koreanCounting",
	IDEOGRAPH: "ideographTraditional",
	CIRCLED_IDEOGRAPH: "circledIdeograph",
	DECAGON_CIRCLE: "heavenlyStems",
	DECAGON_CIRCLE_HANJA: "heavenlyStemsHanja"
}, S = {
	SOLID: "single",
	DASH: "dash",
	DOT: "dotted",
	DASH_DOT: "dotDash",
	DASH_DOT_DOT: "dotDotDash",
	LONG_DASH: "dashLong",
	CIRCLE: "dotted",
	DOUBLE_SLIM: "double",
	SLIM_THICK: "double",
	THICK_SLIM: "double",
	SLIM_THICK_SLIM: "double",
	WAVE: "wave",
	DOUBLE_WAVE: "wavyDouble",
	THICK_3D: "thick",
	THICK_3D_REV: "thick",
	SOLID_3D: "single",
	SOLID_3D_REV: "single"
}, C = [
	"single",
	"dash",
	"dotted",
	"dotDash",
	"dotDotDash",
	"dashLong",
	"dotted",
	"double",
	"double",
	"double",
	"double",
	"wave",
	"wavyDouble",
	"thick",
	"thick",
	"single",
	"single"
], ee = {
	NONE: "nil",
	SOLID: "single",
	DASH: "dashed",
	DOT: "dotted",
	DASH_DOT: "dotDash",
	DASH_DOT_DOT: "dotDotDash",
	LONG_DASH: "dashed",
	CIRCLE: "dotted",
	DOUBLE_SLIM: "double",
	SLIM_THICK: "thinThickSmallGap",
	THICK_SLIM: "thickThinSmallGap",
	SLIM_THICK_SLIM: "thinThickThinSmallGap",
	WAVE: "wave",
	DOUBLE_WAVE: "doubleWave",
	THICK_3D: "threeDEmboss",
	THICK_3D_REV: "threeDEngrave",
	SOLID_3D: "inset",
	SOLID_3D_REV: "outset"
}, w = [
	"NONE",
	"SOLID",
	"DASH",
	"DOT",
	"DASH_DOT",
	"DASH_DOT_DOT",
	"LONG_DASH",
	"CIRCLE",
	"DOUBLE_SLIM",
	"SLIM_THICK",
	"THICK_SLIM",
	"SLIM_THICK_SLIM",
	"WAVE",
	"DOUBLE_WAVE",
	"THICK_3D",
	"THICK_3D_REV",
	"SOLID_3D",
	"SOLID_3D_REV"
].map((e) => ee[e]), te = (e) => e / 2, ne = {
	"000000": "black",
	"0000FF": "blue",
	"00FFFF": "cyan",
	"00FF00": "green",
	FF00FF: "magenta",
	FF0000: "red",
	FFFF00: "yellow",
	FFFFFF: "white",
	"000080": "darkBlue",
	"008080": "darkCyan",
	"008000": "darkGreen",
	800080: "darkMagenta",
	8e5: "darkRed",
	808e3: "darkYellow",
	808080: "darkGray",
	C0C0C0: "lightGray"
}, re = (e) => {
	let t = String(e || "NONE").toUpperCase();
	return t === "NONE" ? null : t === "RING_ABOVE" ? "circle" : t === "DOT_BELOW" ? "underDot" : "dot";
}, ie = (e) => e === 0 ? null : e === 2 ? "circle" : "dot";
function ae(e) {
	let t = /Direction:wstring:(\d+):/.exec(String(e || ""));
	if (!t) return "";
	let n = Math.min(1e3, Number(t[1]));
	return [...String(e).slice(t.index + t[0].length)].slice(0, n).join("").trim();
}
function oe(e, t = 0) {
	return t > 64 || (e || []).some((e) => e.kind !== "p" || (e.runs || []).some((e) => e.kind === "text" ? e.text.trim() : [
		"image",
		"shape",
		"group",
		"table",
		"equation",
		"note",
		"ruby",
		"field"
	].includes(e.kind) || e.kind === "blocks" && oe(e.blocks, t + 1)));
}
function se(e) {
	for (let t = 0; t < e.length; t++) {
		let n = e[t], r = e[t + 1];
		n.kind === "fieldStart" && n.placeholder && r?.kind === "fieldEnd" && (n.id === void 0 || r.id === n.id) && e.splice(t + 1, 0, {
			kind: "text",
			text: n.placeholder,
			char: n.char,
			props: { color: "808080" }
		});
	}
	return e;
}
var ce = (e) => ({
	NONE: "none",
	SOLID: "underscore",
	DASH: "hyphen",
	LONG_DASH: "hyphen",
	DOUBLE_SLIM: "underscore"
})[e] || "dot";
function le(e) {
	let t = String(e || "").split(";")[0].replace(/\\:/g, ":").trim();
	return /^(https?:|mailto:)/i.test(t) && !/[\x00-\x20]/.test(t) ? { href: t } : t && !/^[a-z][\w+.-]*:/i.test(t) && !/[\/\\]/.test(t) ? { anchor: t.replace(/^[#?]/, "") } : {};
}
var ue = [
	"NONE",
	"TOP_LEFT",
	"TOP_CENTER",
	"TOP_RIGHT",
	"BOTTOM_LEFT",
	"BOTTOM_CENTER",
	"BOTTOM_RIGHT",
	"OUTSIDE_TOP",
	"OUTSIDE_BOTTOM",
	"INSIDE_TOP",
	"INSIDE_BOTTOM"
], T = (e) => ({
	VERTICAL: "tbRl",
	VERTICALALL: "tbRlV",
	VERTICAL_ALL: "tbRlV"
})[e], E = {
	"": "⇦",
	"": "⇨",
	"": "⇧",
	"": "⇩",
	"": "●",
	"": "■",
	"": "☐",
	"": "•",
	"": "○",
	"": "▪",
	"": "✓",
	"": "☑"
};
function de(e) {
	return String(e).replace(/[\uf000-\uf0ff]/g, (e) => E[e] ? E[e] : e);
}
//#endregion
//#region src/lib/hwp/picture-effects.js
var D = /* @__PURE__ */ "alpha.alphaMod.alphaOff.red.redMod.redOff.green.greenMod.greenOff.blue.blueMod.blueOff.hue.hueMod.hueOff.sat.satMod.satOff.lum.lumMod.lumOff.shade.tint.gray.comp.gamma.invGamma.inv".split("."), O = [
	"TOP_LEFT",
	"TOP",
	"TOP_RIGHT",
	"LEFT",
	"CENTER",
	"RIGHT",
	"BOTTOM_LEFT",
	"BOTTOM",
	"BOTTOM_RIGHT"
];
function fe(e, t) {
	let n = { effects: {} };
	if (e.remaining < 4 || (e.skip(4), e.remaining < 4)) return n;
	let r = e.u32(), i = () => {
		let t = e.view.getFloat32(e.take(4), !0);
		return c(Number.isFinite(t)), t;
	};
	function a() {
		let n = e.i32(), r;
		n === 0 ? r = e.u32().toString(16).padStart(6, "0").slice(-6) : [
			1,
			2,
			3,
			4
		].includes(n) ? (e.skip(4), t.add("A picture effect color uses an unsupported color space.")) : n === 5 || n === 6 ? (e.skip(12), t.add("A picture effect color uses an unsupported color space.")) : c(!1);
		let a = e.u32();
		c(a <= 64);
		let o = [];
		for (let t = 0; t < a; t++) {
			let t = D[e.i32()], n = i();
			t && o.push({
				name: t,
				value: n
			});
		}
		return {
			value: r || "000000",
			transforms: o
		};
	}
	try {
		if (c(!(r & -16)), r & 1) {
			let t = {
				style: e.i32() === 1 ? "INSIDE" : "OUTSIDE",
				transparency: i(),
				radius: i(),
				direction: i(),
				distance: i(),
				align: O[e.i32()] || "CENTER",
				skewX: i(),
				skewY: i(),
				scaleX: i(),
				scaleY: i(),
				rotate: !!e.i32()
			};
			t.color = a(), n.effects.shadow = t;
		}
		if (r & 2) {
			let e = {
				transparency: i(),
				radius: i()
			};
			e.color = a(), n.effects.glow = e;
		}
		if (r & 4 && (n.effects.softEdge = { radius: i() }), r & 8) {
			let t = {
				align: O[e.i32()] || "BOTTOM_LEFT",
				radius: i(),
				direction: i(),
				distance: i(),
				skewX: i(),
				skewY: i(),
				scaleX: i(),
				scaleY: i(),
				rotate: !!e.i32(),
				startAlpha: i(),
				startPos: i(),
				endAlpha: i(),
				endPos: i(),
				fadeDirection: i()
			};
			n.effects.reflection = t;
		}
		e.remaining >= 8 && (n.dimensions = {
			width: e.u32(),
			height: e.u32()
		}, e.remaining && (n.transparency = e.u8() / 255));
	} catch {
		t.add("Some optional picture properties could not be decoded.");
	}
	return r && t.add("Advanced picture effects (shadow, glow, soft edges and reflection) may differ in the editor."), n;
}
//#endregion
//#region src/lib/hwp/metadata.js
var pe = /* @__PURE__ */ new Set(["e0859ff2f94f6810ab9108002b27b3d9", "60b6a29f6110d411b4c6006097c09d8c"]), me = {
	2: "title",
	3: "subject",
	4: "creator",
	5: "keywords",
	6: "description",
	8: "lastModifiedBy",
	12: "created",
	13: "modified"
}, k = {
	1200: "utf-16le",
	1201: "utf-16be",
	65001: "utf-8",
	1252: "windows-1252",
	949: "euc-kr",
	932: "shift_jis",
	936: "gbk",
	950: "big5"
};
function he(e) {
	let t = new l(e), n = {};
	c(t.u16() === 65534 && t.u16() <= 1), t.skip(20);
	let r = t.u32();
	c(r > 0 && r <= 2);
	let i = Array.from({ length: r }, () => ({
		guid: Array.from(e.subarray(t.take(16), t.pos), (e) => e.toString(16).padStart(2, "0")).join(""),
		offset: t.u32()
	}));
	for (let { guid: t, offset: a } of i) {
		if (!pe.has(t)) continue;
		c(a >= 28 + r * 20 && a + 8 <= e.length);
		let i = new l(e.subarray(a)), o = i.u32(), s = i.u32();
		c(s <= 4096 && o >= 8 + s * 8 && a + o <= e.length);
		let u = /* @__PURE__ */ new Map();
		for (let e = 0; e < s; e++) {
			let e = i.u32(), t = i.u32();
			c(!u.has(e) && t >= 8 + s * 8 && t + 4 <= o), u.set(e, t);
		}
		let d = [...new Set(u.values())].sort((e, t) => e - t), f = new Map(d.map((e, t) => [e, d[t + 1] ?? o])), p = (t) => u.has(t) ? new l(e.subarray(a + u.get(t), a + f.get(u.get(t)))) : null, m = p(1), h = "windows-1252";
		m && (c(m.u32() === 2), h = k[m.u16()]);
		for (let [e, t] of Object.entries(me)) {
			let r = p(Number(e));
			if (!r) continue;
			let i = r.u32();
			if (i === 31 || i === 30) {
				let e = r.u32();
				c(e <= 65536);
				let a = e * (i === 31 ? 2 : 1), o = i === 31 ? "utf-16le" : h;
				c(o);
				let s = new TextDecoder(o, { fatal: !0 }).decode(r.bytes.subarray(r.take(a), r.pos)).replace(/\0+$/, "");
				s && (n[t] = s);
			} else if (i === 64 && (t === "created" || t === "modified")) {
				let e = r.u32(), i = BigInt(r.u32()) << 32n | BigInt(e), a = Number(i / 10000n - 11644473600000n);
				i && a >= -621355968e5 && a <= 0xe677d21fdbff && (n[t] = new Date(a).toISOString());
			}
		}
	}
	return n;
}
//#endregion
//#region src/lib/hwp/drawing.js
var ge = [
	1,
	0,
	0,
	0,
	1,
	0
], _e = (e, t) => [
	e[0] * t[0] + e[1] * t[3],
	e[0] * t[1] + e[1] * t[4],
	e[0] * t[2] + e[1] * t[5] + e[2],
	e[3] * t[0] + e[4] * t[3],
	e[3] * t[1] + e[4] * t[4],
	e[3] * t[2] + e[4] * t[5] + e[5]
];
function ve(e) {
	let t = ge;
	for (let n of e) c(n.length === 6 && n.every(Number.isFinite), "A Hanword drawing has an invalid transform."), t = _e(t, n);
	return c(t.every(Number.isFinite), "A Hanword drawing has an invalid transform."), t;
}
function ye(e, t) {
	return c((1 + t * 2) * 48 <= e.remaining), ve(Array.from({ length: 1 + t * 2 }, () => Array.from({ length: 6 }, () => e.view.getFloat64(e.take(8), !0))));
}
function be(e, t, n, r) {
	let [i, a, o, s, l, u] = e, d = Math.hypot(i, s), f = Math.hypot(a, l);
	c(d >= 0 && f >= 0 && (d > 0 || f > 0) && t >= 0 && n >= 0 && (t > 0 || n > 0), "A Hanword drawing has an invalid size."), Math.abs(i * a + s * l) > d * f * 1e-6 && r.add("Skewed drawing transforms are approximated.");
	let p = t * d, m = n * f, h = i * t / 2 + a * n / 2 + o - p / 2, g = s * t / 2 + l * n / 2 + u - m / 2;
	return c([
		h,
		g,
		p,
		m
	].every(Number.isFinite) && (p > 0 || m > 0), "A Hanword drawing has an invalid size."), {
		x: h,
		y: g,
		width: p,
		height: m,
		rotation: (d > 0 ? Math.atan2(s, i) : Math.atan2(-a, l)) * 180 / Math.PI,
		flipH: !1,
		flipV: i * l - s * a < 0
	};
}
function xe(e, t, n, r) {
	let i = {
		x: n.x - t.x,
		y: n.y - t.y
	}, a = {
		x: r.x - t.x,
		y: r.y - t.y
	};
	c([
		t,
		n,
		r
	].every((e) => Number.isFinite(e.x) && Number.isFinite(e.y)) && (i.x || i.y) && (a.x || a.y), "A Hanword arc has an invalid geometry.");
	let o = .5522847498, s = [];
	return e === "PIE" ? s.push({
		kind: "move",
		x: t.x,
		y: t.y
	}, {
		kind: "line",
		x: n.x,
		y: n.y
	}) : s.push({
		kind: "move",
		x: n.x,
		y: n.y
	}), s.push({
		kind: "cubic",
		x1: n.x + o * a.x,
		y1: n.y + o * a.y,
		x2: r.x + o * i.x,
		y2: r.y + o * i.y,
		x: r.x,
		y: r.y
	}), (e === "PIE" || e === "CHORD") && s.push({ kind: "close" }), s;
}
function Se(e, t = []) {
	c(e.length >= 2 && e.length <= 1e4 && e.every((e) => Number.isFinite(e.x) && Number.isFinite(e.y)), "A Hanword curve has an invalid geometry.");
	let n = e.length > 2 && e[0].x === e.at(-1).x && e[0].y === e.at(-1).y, r = n ? e.length - 1 : e.length, i = (t) => n ? e[(t % r + r) % r] : e[Math.max(0, Math.min(e.length - 1, t))], a = [{
		kind: "move",
		x: e[0].x,
		y: e[0].y
	}];
	for (let n = 0; n + 1 < e.length; n++) {
		let r = i(n - 1), o = e[n], s = e[n + 1], c = i(n + 2);
		if (t[n] === "LINE") {
			a.push({
				kind: "line",
				x: s.x,
				y: s.y
			});
			continue;
		}
		a.push({
			kind: "cubic",
			x1: o.x + (s.x - r.x) / 6,
			y1: o.y + (s.y - r.y) / 6,
			x2: s.x - (c.x - o.x) / 6,
			y2: s.y - (c.y - o.y) / 6,
			x: s.x,
			y: s.y
		});
	}
	return n && a.push({ kind: "close" }), {
		path: a,
		closed: n
	};
}
var Ce = (e) => String(e || "").split(/␍␊|[␍␊]|\r\n|[\r\n]/).slice(0, 100);
function we(e, t, n, r, i = 120) {
	let a = Math.max(50, i || 120) / 100, o = [...e].reduce((e, t) => e + (/\s/.test(t) ? .3 : /[ᄀ-ᇿ　-鿿가-퟿豈-﫿＀-￯]/.test(t) ? 1 : .55), 0), s = r / Math.max(1, t) / a, c = o > 0 ? n / o : s;
	return Math.max(400, Math.min(4e5, Math.round(Math.min(s, c))));
}
var A = [
	"SMALL_SMALL",
	"SMALL_MEDIUM",
	"SMALL_LARGE",
	"MEDIUM_SMALL",
	"MEDIUM_MEDIUM",
	"MEDIUM_LARGE",
	"LARGE_SMALL",
	"LARGE_MEDIUM",
	"LARGE_LARGE"
];
function Te(e, t, n) {
	let r = [
		"NORMAL",
		"ARROW",
		"CONCAVE_ARROW",
		"EMPTY_DIAMOND",
		"EMPTY_CIRCLE",
		"EMPTY_BOX",
		"DIAMOND",
		"CIRCLE",
		"BOX"
	];
	return {
		color: e,
		width: t,
		style: [
			"NONE",
			"SOLID",
			"DASH",
			"DOT",
			"DASH_DOT",
			"DASH_DOT_DOT",
			"LONG_DASH"
		][n & 63] || "SOLID",
		cap: n >>> 6 & 15 ? "FLAT" : "ROUND",
		head: r[n >>> 10 & 63],
		tail: r[n >>> 16 & 63],
		headSize: A[n >>> 22 & 15],
		tailSize: A[n >>> 26 & 15],
		headFill: !!(n & 1073741824),
		tailFill: !!(n & 2147483648)
	};
}
function Ee(e) {
	let t = e.remaining, n = e.u16();
	return t >= 4 + n * 8 && (t - 4 - n * 8) % 4 == 0 && c(e.u16() === 0, "A Hanword polygon has too many points."), c(n > 0 && n * 8 <= e.remaining, "A Hanword polygon has incomplete coordinates."), Array.from({ length: n }, () => ({
		x: e.i32(),
		y: e.i32()
	}));
}
//#endregion
//#region src/lib/hwp/bitmap.js
var j = Uint32Array.from({ length: 256 }, (e, t) => {
	for (let e = 0; e < 8; e++) t = t >>> 1 ^ (t & 1 ? 3988292384 : 0);
	return t >>> 0;
});
function De(e) {
	let t = new DataView(e.buffer, e.byteOffset, e.byteLength), n = e.length;
	c(n >= 26 && e[0] === 66 && e[1] === 77, "The BMP header is damaged.");
	let r = t.getUint32(10, !0), i = t.getUint32(14, !0), a = i === 12;
	c([
		12,
		40,
		52,
		56,
		108,
		124
	].includes(i) && 14 + i <= n && r >= 14 + i && r <= n, "The BMP header is not supported.");
	let o = a ? t.getUint16(18, !0) : t.getInt32(18, !0), s = a ? t.getUint16(20, !0) : t.getInt32(22, !0), l = Math.abs(s);
	v(o, l);
	let u = t.getUint16(a ? 22 : 26, !0), d = t.getUint16(a ? 24 : 28, !0), f = a ? 0 : t.getUint32(30, !0);
	c(u === 1 && [
		1,
		4,
		8,
		16,
		24,
		32
	].includes(d) && [
		0,
		1,
		2,
		3,
		6
	].includes(f), "The BMP pixel layout is not supported."), c(f !== 1 || d === 8), c(f !== 2 || d === 4), c(![3, 6].includes(f) || [16, 32].includes(d));
	let p = new Uint8Array(o * l * 4), m = d === 16 ? [
		31744,
		992,
		31,
		0
	] : [
		16711680,
		65280,
		255,
		0
	], h = 14 + i;
	if ([3, 6].includes(f)) {
		let e = f === 6 || i >= 56 ? 4 : 3;
		c(54 + e * 4 <= r);
		for (let n = 0; n < e; n++) m[n] = t.getUint32(54 + n * 4, !0);
		i === 40 && (h += e * 4), c(m.slice(0, 3).every(Boolean) && !(m[0] & m[1]) && !(m[0] & m[2]) && !(m[1] & m[2]));
	}
	let g = [], _ = d <= 8 ? (a ? 0 : t.getUint32(46, !0)) || 2 ** d : 0, y = a ? 3 : 4;
	c(_ <= 256 && h + _ * y <= r);
	for (let t = 0; t < _; t++) {
		let n = h + t * y;
		g.push([
			e[n + 2],
			e[n + 1],
			e[n],
			255
		]);
	}
	function b(e, t, n) {
		c(e >= 0 && e < o && t >= 0 && t < l && g[n], "The BMP pixel data is damaged."), p.set(g[n], ((l - 1 - t) * o + e) * 4);
	}
	if (f === 1 || f === 2) {
		c(s > 0);
		for (let e = 0; e < o * l; e++) p.set(g[0], e * 4);
		let t = r, i = 0, a = 0, u = !1;
		for (; t + 2 <= n;) {
			let r = e[t++], s = e[t++];
			if (r) for (let e = 0; e < r; e++) b(i++, a, d === 8 ? s : e & 1 ? s & 15 : s >>> 4);
			else if (s === 0) i = 0, a++, c(a <= l);
			else if (s === 1) {
				u = !0;
				break;
			} else if (s === 2) c(t + 2 <= n), i += e[t++], a += e[t++], c(i <= o && a < l);
			else {
				let r = d === 8 ? s : Math.ceil(s / 2);
				c(t + r + (r & 1) <= n);
				for (let n = 0; n < s; n++) b(i++, a, d === 8 ? e[t + n] : n & 1 ? e[t + (n >>> 1)] & 15 : e[t + (n >>> 1)] >>> 4);
				t += r + (r & 1);
			}
		}
		c(u, "The RLE bitmap is truncated.");
	} else {
		let i = Math.ceil(o * d / 32) * 4;
		c(r + i * l <= n, "The BMP pixel data is truncated.");
		let a = (e, t) => {
			if (!t) return 255;
			let n = 0;
			for (; !(t >>> n & 1);) n++;
			let r = t >>> n;
			return Math.round(((e & t) >>> n) * 255 / r);
		};
		for (let n = 0; n < l; n++) for (let u = 0; u < o; u++) {
			let f = r + (s < 0 ? n : l - 1 - n) * i, h = (n * o + u) * 4, _;
			if (d <= 8) _ = g[d === 8 ? e[f + u] : d === 4 ? e[f + (u >>> 1)] >>> (u & 1 ? 0 : 4) & 15 : e[f + (u >>> 3)] >>> 7 - (u & 7) & 1], c(_);
			else if (d === 24) {
				let t = f + u * 3;
				_ = [
					e[t + 2],
					e[t + 1],
					e[t],
					255
				];
			} else {
				let e = d === 16 ? t.getUint16(f + u * 2, !0) : t.getUint32(f + u * 4, !0);
				_ = m.map((t) => a(e, t));
			}
			p.set(_, h);
		}
	}
	return {
		pixels: p,
		width: o,
		height: l
	};
}
function M({ pixels: e, width: t, height: i }) {
	v(t, i), c(e.length === t * i * 4);
	let o = (e) => {
		let t = /* @__PURE__ */ new Uint8Array(4);
		return new DataView(t.buffer).setUint32(0, e), t;
	};
	function s(e, t) {
		let r = a([n(e), t]), i = 4294967295;
		for (let e of r) i = i >>> 8 ^ j[(i ^ e) & 255];
		return a([
			o(t.length),
			r,
			o((i ^ 4294967295) >>> 0)
		]);
	}
	let l = t * 4, u = new Uint8Array((l + 1) * i);
	for (let t = 0; t < i; t++) u.set(e.subarray(t * l, (t + 1) * l), t * (l + 1) + 1);
	return a([
		new Uint8Array([
			137,
			80,
			78,
			71,
			13,
			10,
			26,
			10
		]),
		s("IHDR", a([
			o(t),
			o(i),
			new Uint8Array([
				8,
				6,
				0,
				0,
				0
			])
		])),
		s("IDAT", r(u)),
		s("IEND", /* @__PURE__ */ new Uint8Array())
	]);
}
//#endregion
//#region src/lib/hwp/fill.js
var N = (e) => [
	e & 255,
	e >>> 8 & 255,
	e >>> 16 & 255
].map((e) => e.toString(16).padStart(2, "0")).join("");
function Oe(e) {
	let t = e.u8(), n = e.u32(), r = e.u32(), i = e.u32(), a = e.u32(), o = e.u32();
	c(o > 0 && o <= 1024, "The Hanword gradient has an invalid color count.");
	let s = o > 2 ? Array.from({ length: o }, () => e.u32()) : [], l = Array.from({ length: o }, () => N(e.u32()));
	return {
		type: [
			"LINEAR",
			"RADIAL",
			"CONICAL",
			"SQUARE"
		][t - 1] || "UNKNOWN",
		angle: n,
		centerX: r,
		centerY: i,
		blur: a,
		colors: l,
		positions: s
	};
}
function ke(e, t, n) {
	c(t > 0 && n > 0 && Number.isFinite(t + n));
	let r = Math.min(2 / 75, 2048 / Math.max(t, n)), i = Math.max(1, Math.round(t * r)), a = Math.max(1, Math.round(n * r));
	c(e.colors.length > 1 && e.colors.length <= 1024);
	let o = e.colors.map((e) => [
		0,
		2,
		4
	].map((t) => parseInt(e.slice(t, t + 2), 16))), s = (e) => Math.max(0, Math.min(1, e)), l = e.positions?.length === o.length ? e.positions.map((e) => s(e / 100)) : o.map((e, t) => t / (o.length - 1));
	c(l.every((e, t) => Number.isFinite(e) && (!t || e >= l[t - 1])), "The Hanword gradient stops are invalid.");
	let u = s((e.centerX ?? 50) / 100) * t, d = s((e.centerY ?? 50) / 100) * n, f = Math.max(u, t - u), p = Math.max(d, n - d), m = Math.hypot(f, p), h = (e.angle || 0) * Math.PI / 180, g = Math.cos(h), _ = Math.sin(h), v = [
		0,
		g * t,
		_ * n,
		g * t + _ * n
	], y = Math.min(...v), b = Math.max(...v), x = Math.max(2, Math.min(255, Math.round(e.blur || 255))), S = [], C = 0;
	for (let e = 0; e < x; e++) {
		let t = e / (x - 1);
		for (; C < l.length - 2 && t > l[C + 1];) C++;
		let n = s((t - l[C]) / (l[C + 1] - l[C] || 1));
		S.push(o[C].map((e, t) => Math.round(e * (1 - n) + o[C + 1][t] * n)));
	}
	let ee = new Uint8Array(i * a * 4);
	for (let r = 0; r < a; r++) for (let o = 0; o < i; o++) {
		let c = i === 1 ? t / 2 : o * t / (i - 1), l = a === 1 ? n / 2 : r * n / (a - 1), h = e.type === "RADIAL" ? Math.hypot(c - u, l - d) / m : e.type === "SQUARE" ? Math.max(Math.abs(c - u) / f, Math.abs(l - d) / p) : (c * g + l * _ - y) / (b - y), v = s((e.center ?? 50) / 100);
		h = s(h), h = h < v ? h / (v || 1) / 2 : .5 + (h - v) / (1 - v || 1) / 2;
		let C = S[Math.round(h * (x - 1))], w = (r * i + o) * 4;
		ee.set(C, w), ee[w + 3] = 255;
	}
	return {
		pixels: ee,
		width: i,
		height: a
	};
}
function Ae(e, t, n) {
	return p(M(ke(e, t, n)), "png");
}
//#endregion
//#region src/lib/hwp/ole.js
var je = {
	2: null,
	3: "wmf",
	8: "dib",
	14: "emf"
}, Me = (e, t) => {
	let n = e.names.find((e) => e.endsWith(t));
	return n ? e.read(n) : null;
};
function Ne(e) {
	if (!e || e.length < 8) return null;
	let t;
	for (let n of [0, 4]) try {
		t = u(e.subarray(n));
		break;
	} catch {
		t = null;
	}
	if (!t) return m(e) ? e : null;
	let n = [], r = Me(t, "Ole10Native");
	if (r && r.length > 4) {
		let e = new l(r).u32();
		e > 0 && e <= r.length - 4 && n.push(r.subarray(4, 4 + e));
	}
	for (let e of t.names.filter((e) => /OlePres\d{3}$/.test(e)).sort()) try {
		let r = P(t.read(e));
		r && n.push(r);
	} catch {}
	let i = Me(t, "CONTENTS");
	return i && n.push(i), n.find((e) => m(e)) || null;
}
function P(e) {
	let t = new l(e), n = t.u32(), r;
	n === 4294967295 || n === 4294967294 ? r = t.u32() : (c(n <= t.remaining), t.skip(n), r = null);
	let i = t.u32();
	i > 4 && (c(i - 4 <= t.remaining), t.skip(i - 4)), t.skip(16), t.skip(8);
	let a = t.u32();
	c(a <= t.remaining);
	let o = e.subarray(t.pos, t.pos + a);
	return je[r] ? (r === 3 && !m(o) && o.length > 8 && m(o.subarray(8)) && (o = o.subarray(8)), m(o) ? o : null) : null;
}
//#endregion
//#region src/lib/hwp/numbering.js
var F = /* @__PURE__ */ new Set([
	"decimal",
	"upperRoman",
	"lowerRoman",
	"upperLetter",
	"lowerLetter",
	"bullet"
]), Pe = (e) => ({
	circledUpperLetter: "upperLetter",
	circledLowerLetter: "lowerLetter",
	circledGanada: "ganada",
	circledChosung: "chosung",
	circledIdeograph: "ideographEnclosedCircle",
	heavenlyStems: "ganada",
	heavenlyStemsHanja: "ideographTraditional"
})[e] || e, Fe = (e, t) => {
	let n = (t - 1) % e.length, r = Math.floor((t - 1) / e.length) + 1;
	return r > 20 ? String(t) : e[n].repeat(r);
}, I = (e, t) => Array.from({ length: t }, (t, n) => String.fromCodePoint(e + n)), L = [
	"가나다라마바사아자차카타파하",
	"거너더러머버서어저처커터퍼허",
	"고노도로모보소오조초코토포호",
	"구누두루무부수우주추쿠투푸후",
	"그느드르므브스으즈츠크트프흐",
	"기니디리미비시이지치키티피히"
].join(""), Ie = "ㄱㄴㄷㄹㅁㅂㅅㅇㅈㅊㅋㅌㅍㅎ", Le = "갑을병정무기경신임계", Re = "甲乙丙丁戊己庚辛壬癸", ze = [
	...I(9312, 20),
	...I(12881, 15),
	...I(12977, 15)
];
function Be(e, t, n) {
	if (n < 1 || n > 99) return String(n);
	let r = Math.floor(n / 10), i = n % 10;
	return (r ? (r > 1 ? e[r - 1] : "") + t : "") + (i ? e[i - 1] : "");
}
var Ve = (e) => {
	if (e < 1 || e > 3999) return String(e);
	let t = [
		[1e3, "M"],
		[900, "CM"],
		[500, "D"],
		[400, "CD"],
		[100, "C"],
		[90, "XC"],
		[50, "L"],
		[40, "XL"],
		[10, "X"],
		[9, "IX"],
		[5, "V"],
		[4, "IV"],
		[1, "I"]
	], n = "";
	for (let [r, i] of t) for (; e >= r;) n += i, e -= r;
	return n;
}, He = (e) => Fe([..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"], e);
function Ue(e, t) {
	switch (t = Math.max(1, Math.round(Number(t) || 1)), e) {
		case "decimalEnclosedCircle": return ze[t - 1] || `(${t})`;
		case "upperRoman": return Ve(t);
		case "lowerRoman": return Ve(t).toLowerCase();
		case "upperLetter": return He(t);
		case "lowerLetter": return He(t).toLowerCase();
		case "circledUpperLetter": return t <= 26 ? String.fromCodePoint(9397 + t) : He(t);
		case "circledLowerLetter": return t <= 26 ? String.fromCodePoint(9423 + t) : He(t).toLowerCase();
		case "ganada": return Fe([...L], t);
		case "circledGanada": return t <= 14 ? String.fromCodePoint(12909 + t) : Fe([...L], t);
		case "chosung": return Fe([...Ie], t);
		case "circledChosung": return t <= 14 ? String.fromCodePoint(12895 + t) : Fe([...Ie], t);
		case "koreanCounting": return Be([..."일이삼사오육칠팔구"], "십", t);
		case "ideographTraditional": return Be([..."一二三四五六七八九"], "十", t);
		case "circledIdeograph": return t <= 10 ? String.fromCodePoint(12927 + t) : Be([..."一二三四五六七八九"], "十", t);
		case "heavenlyStems": return Fe([...Le], t);
		case "heavenlyStemsHanja": return Fe([...Re], t);
		default: return String(t);
	}
}
function We(e, t, n) {
	let r = (e[t] || {}).text || `^${t + 1}.`, i = (t) => Ue(e[t]?.format || "decimal", n[t] ?? e[t]?.start ?? 1);
	return r.replace(/\^[nN]/g, (e) => Array.from({ length: t + 1 }, (e, t) => i(t)).join(".") + (e === "^N" ? "." : "")).replace(/\^([1-9])/g, (e, t) => i(Number(t) - 1));
}
function Ge(e, t, n) {
	let r = (e) => Math.max(1, Number(t[e]?.start) || 1);
	for (let t = 0; t < n; t++) e[t] ??= r(t);
	return e[n] = e[n] === void 0 ? r(n) : e[n] + 1, e.length = n + 1, e;
}
//#endregion
//#region src/lib/hwp/layout.js
function Ke(e, t, n = 0) {
	c(n <= s.depth);
	for (let r of e || []) {
		if (r.kind === "pageHiding") for (let e of [
			"hideFirstHeader",
			"hideFirstFooter",
			"hideFirstPageNum"
		]) t[e] ||= r[e];
		if (r.kind !== "note" && r.kind !== "comment") {
			r.runs &&= (Ke(r.runs, t, n + 1), r.runs.filter((e) => e.kind !== "pageHiding")), r.blocks && Ke(r.blocks, t, n + 1), r.children && Ke(r.children, t, n + 1);
			for (let e of r.cells || []) Ke(e.blocks, t, n + 1);
			r.caption && Ke(r.caption, t, n + 1);
		}
	}
}
function qe(e) {
	let t = [];
	for (let n of e.sections) {
		let r = /* @__PURE__ */ new Map(), i = 0, a, o = !1;
		n.blocks.forEach((t, s) => {
			let c = t.sourceLinePositions || [], l = c.length && a !== void 0 && c[0] < a, u = t.pageBreak || e.paras[t.para]?.pageBreak, d = n.page, f = d ? d.height - d.top - d.bottom : 0;
			s && !u && l && (n.columns || 1) === 1 && f > 0 && a < f * .8 && (t.pageBreak = !0, e.warnings.add("Page breaks follow the pages recorded in the Hanword file where a page ended early.")), s && (u || l && (n.columns || 1) === 1) ? (i = s, o = !1) : l && (n.columns || 1) > 1 && (o = !0), c.some((e, t) => t && e < c[t - 1]) && (o = !0), c.length && (a = c.at(-1)), n.lineNumbers && c.length && (t.linePositions = c.slice()), delete t.sourceLinePositions;
			let p = {};
			if (Ke([t], p), Object.values(p).some(Boolean)) {
				o && e.warnings.add("Page hiding in a paragraph spanning pages or columns uses its starting page."), r.has(i) || r.set(i, {});
				for (let [e, t] of Object.entries(p)) r.get(i)[e] ||= t;
			}
		});
		let s = n, l = 0;
		for (let [i, a] of r) {
			if (i) {
				t.push({
					...s,
					blocks: n.blocks.slice(l, i)
				}), s = {
					...n,
					headers: [],
					footers: [],
					pageStart: 0,
					hideFirstHeader: !1,
					hideFirstFooter: !1,
					hideFirstPageNum: !1,
					breakType: "nextPage"
				};
				let r = n.blocks[i];
				r.pageBreak = !1, e.paras[r.para]?.pageBreak && (r.props = {
					...e.paras[r.para],
					...r.props,
					pageBreak: !1
				}), l = i;
			}
			for (let [e, t] of Object.entries(a)) s[e] ||= t;
		}
		t.push({
			...s,
			blocks: n.blocks.slice(l)
		}), c(t.length <= 1e3, "This Hanword document has too many page layout sections.");
	}
	e.sections = t;
}
//#endregion
//#region src/lib/hwp/hwp5.js
var R = {
	properties: 16,
	ids: 17,
	bin: 18,
	font: 19,
	border: 20,
	char: 21,
	tabs: 22,
	numbering: 23,
	bullet: 24,
	para: 25,
	style: 26,
	p: 66,
	text: 67,
	runs: 68,
	ctrl: 71,
	list: 72,
	page: 73,
	table: 77,
	picture: 85,
	equation: 88
}, Je = (e) => e === 4294967295 ? null : [
	e & 255,
	e >>> 8 & 255,
	e >>> 16 & 255
].map((e) => e.toString(16).padStart(2, "0")).join(""), z = (e, t = 0) => String.fromCharCode(...e.subarray(t, t + 4).slice().reverse()), Ye = (e, t) => e.flatMap((e) => [...e.tag === t ? [e] : [], ...Ye(e.children, t)]), Xe = (e, t) => e.flatMap((e) => e.tag === t ? [e] : e.tag === R.p ? [] : Xe(e.children, t)), Ze = w, Qe = [
	.1,
	.12,
	.15,
	.2,
	.25,
	.3,
	.4,
	.5,
	.6,
	.7,
	1,
	1.5,
	2,
	3,
	4,
	5
], $e = (e) => ({
	style: Ze[e.u8()] || "single",
	size: Math.max(2, Math.round((Qe[e.u8()] || .1) * 72 / 25.4 * 8)),
	color: Je(e.u32())
});
function et(e) {
	let t = {};
	if (e.remaining < 4) return t;
	let n = e.u32();
	if (n & 1) {
		t.fill = Je(e.u32());
		let n = Je(e.u32());
		e.i32() >= 0 && t.fill && (t.hatch = { color: n || "000000" });
	}
	if (n & 4 && (t.gradient = Oe(e), t.fill ||= t.gradient.colors[0]), n & 2 && (t.pictureFill = {
		mode: e.u8(),
		brightness: e.i8(),
		contrast: e.i8(),
		effect: [
			"REAL_PIC",
			"GRAY_SCALE",
			"BLACK_WHITE"
		][e.u8()] || "REAL_PIC",
		id: e.u16()
	}), n & 6 && e.remaining >= 4) {
		let n = e.u32();
		n >= 1 && n <= e.remaining ? (t.gradient ? t.gradient.center = e.u8() : e.skip(1), e.skip(n - 1)) : c(n === 0 || !t.gradient || t.pictureFill, "The Hanword fill information is damaged.");
	}
	return t;
}
var tt = (e) => ({
	left: e.u16(),
	right: e.u16(),
	top: e.u16(),
	bottom: e.u16()
}), nt = (e) => e && e.data.length >= 12 ? [
	"LEFT",
	"RIGHT",
	"TOP",
	"BOTTOM"
][new DataView(e.data.buffer, e.data.byteOffset).getUint32(8, !0) & 3] : "BOTTOM";
function rt(n) {
	let r = u(n), a = e(), o = /* @__PURE__ */ new Set(), _ = (e) => de(e), v = 0, y = () => c(++v <= s.records, "This Hanword file contains too many document records."), x = r.read("FileHeader");
	c(x.length >= 256 && new TextDecoder().decode(x.subarray(0, 17)) === "HWP Document File", "This file does not contain a valid Hanword HWP header.");
	let S = new l(x);
	S.pos = 32;
	let ee = S.u32(), w = S.u32();
	if (c(ee >>> 24 == 5, "This HWP version is not supported. Save it as HWP 5 or HWPX in Hanword first."), w & 1302) throw new d("This Hanword file is password-protected, distribution-only, or DRM-protected. Save an unprotected copy in Hanword before importing.");
	w & 640 && o.add("Digital signature information is not preserved in the editable DOCX copy.");
	let ne = !!(w & 1), re = (e, n = ne) => {
		let i = r.read(e);
		return n ? t(i, a) : (a(i.length), i);
	}, ce = f(re("DocInfo"), y), T = (e) => Ye(ce, e).map((e) => new l(e.data)), E = T(R.ids)[0], D = [];
	if (E) {
		E.skip(4);
		for (let e = 0; e < 7; e++) D.push(E.u32());
	}
	let O = /* @__PURE__ */ new Map(), pe = T(R.font).map((e) => {
		let t = e.u8(), n = e.string(), r = [];
		return t & 128 && (e.skip(1), r.push(e.string())), t & 64 && e.skip(10), t & 32 && r.push(e.string()), r.length && O.set(n, [.../* @__PURE__ */ new Set([...O.get(n) || [], ...r.filter(Boolean)])].slice(0, 16)), n;
	}), me = [], k = 0;
	for (let e = 0; e < 7; e++) me.push(pe.slice(k, k + (D[e] || 0))), k += D[e] || 0;
	let ge = [null, ...T(R.border).map((e) => {
		let t = e.u16(), n = {};
		for (let t of [
			"left",
			"right",
			"top",
			"bottom"
		]) n[t] = $e(e);
		let r = $e(e);
		r.style !== "nil" && (t >>> 2 & 7 && (n.tr2bl = r), t >>> 5 & 7 && (n.tl2br = r));
		let { fill: i, gradient: a, pictureFill: o } = et(e);
		return i && (n.fill = i), a && (n.gradient = a), o && (n.pictureFill = o.id), n;
	})], _e = T(R.char).map((e) => {
		let t = Array.from({ length: 7 }, () => e.u16()), n = e.u8();
		e.skip(6);
		let r = e.i8();
		e.skip(6);
		let i = e.u8();
		e.skip(6);
		let a = e.i8();
		e.skip(6);
		let o = e.i32(), s = e.u32();
		e.skip(2);
		let c = Je(e.u32()), l = Je(e.u32()), u = Je(e.u32());
		e.remaining >= 4 && e.skip(4);
		let d = e.remaining >= 2 ? ge[e.u16()] : void 0;
		return {
			font: me[1]?.[t[1]] || me[0]?.[t[0]],
			eastAsia: me[0]?.[t[0]],
			size: o,
			scale: n,
			spacing: o * r / 100,
			emphasis: ie(s >>> 21 & 15),
			border: d,
			bold: !!(s & 2),
			italic: !!(s & 1),
			underline: (s >>> 2 & 3) == 1 ? C[s >>> 4 & 15] || "single" : !1,
			underlineColor: l,
			strike: !!(s >>> 18 & 7),
			doubleStrike: !!(s >>> 18 & 7) && (s >>> 26 & 15) == 7,
			outline: !!(s >>> 8 & 7),
			shadow: !!(s >>> 11 & 3),
			emboss: !!(s & 8192),
			imprint: !!(s & 16384),
			relativeSize: i,
			position: o * a / 100,
			kerning: !!(s & 1073741824),
			vert: s & 32768 ? "superscript" : s & 65536 ? "subscript" : null,
			color: c,
			shade: u
		};
	}), ve = T(R.tabs).map((e) => {
		e.skip(4);
		let t = e.u32();
		return c(t <= 1e3), Array.from({ length: t }, () => {
			let t = te(e.u32()), n = [
				"left",
				"right",
				"center",
				"decimal"
			][e.u8()] || "left", r = e.u8();
			return e.skip(2), {
				pos: t,
				align: n,
				leader: r === 0 ? "none" : r === 1 || r === 8 ? "underscore" : r === 2 || r === 6 ? "hyphen" : "dot"
			};
		});
	}), A = T(R.para).map((e) => {
		let t = e.u32(), n = {
			align: [
				"both",
				"left",
				"right",
				"center",
				"distribute",
				"distribute"
			][t >>> 2 & 7] || "left",
			left: e.i32() / 2,
			right: e.i32() / 2,
			indent: e.i32() / 2,
			before: e.i32() / 2,
			after: e.i32() / 2,
			line: e.i32(),
			lineType: t & 3,
			keepNext: !!(t & 1 << 17),
			keepLines: !!(t & 1 << 18),
			widow: !!(t & 65536),
			pageBreak: !!(t & 1 << 19),
			heading: t >>> 23 & 3,
			level: t >>> 25 & 7
		};
		n.tabs = ve[e.u16()], n.numbering = e.u16(), n.border = ge[e.u16()];
		let r = () => e.u16() << 16 >> 16;
		if (n.borderOffset = {
			left: r(),
			right: r(),
			top: r(),
			bottom: r()
		}, n.snapToGrid = !!(t & 256), e.remaining >= 4) {
			let t = e.u32();
			n.autoSpaceLatin = !!(t & 16), n.autoSpaceNumber = !!(t & 32);
		}
		return e.remaining >= 8 && (n.lineType = e.u32() & 31, n.line = e.u32()), n;
	}), j = T(R.style).map((e) => {
		let t = e.string();
		e.string();
		let n = e.u8();
		return e.skip(3), {
			name: t,
			type: n & 1 ? "character" : "paragraph",
			para: e.u16(),
			char: e.u16()
		};
	}), De = {};
	T(R.numbering).forEach((e, t) => {
		let n = Array.from({ length: 7 }, (t, n) => {
			let r = e.u32();
			return e.skip(4), {
				level: n,
				char: e.u32(),
				format: b[r >>> 5 & 255] || "decimal",
				text: e.string(),
				align: [
					"left",
					"center",
					"right"
				][r & 3] || "left"
			};
		}), r = e.u16();
		for (let e of n) e.start = Math.max(1, r);
		if (e.remaining >= 28) for (let t of n) t.start = Math.max(1, e.u32());
		De[`n${t + 1}`] = n;
	}), T(R.bullet).forEach((e, t) => {
		e.skip(8);
		let n = e.u32(), r = _(String.fromCharCode(e.u16()));
		De[`b${t + 1}`] = Array.from({ length: 7 }, (e, t) => ({
			level: t,
			char: n,
			text: r,
			format: "bullet",
			start: 1
		}));
	});
	let M = [null, ...T(R.bin).map((e) => {
		let t = e.u16(), n = t & 15;
		return n === 0 ? null : {
			id: e.u16(),
			ext: n === 1 ? e.string().toLowerCase() : "ole",
			compressed: t >>> 4 & 3 ? (t >>> 4 & 3) == 1 : ne
		};
	})], N = /* @__PURE__ */ new Map();
	function Oe(e, t) {
		try {
			return re(e, t);
		} catch (t) {
			if (!(t instanceof d)) throw t;
			let n = r.read(e);
			return a(n.length), m(n) ? n : null;
		}
	}
	let ke = null;
	function Ae(e) {
		if (!ke) {
			ke = /* @__PURE__ */ new Map();
			for (let t of r.names) {
				let n = t.toLowerCase().slice(0, e.length);
				ke.has(n) || ke.set(n, t);
			}
		}
		return ke.get(e) || null;
	}
	function je(e, t) {
		let n = M[e];
		if (!n) return o.add("An external or missing picture could not be imported."), {
			...t,
			kind: "text",
			text: "[Missing picture]"
		};
		if (!N.has(n.id)) {
			let e = Ae(`bindata/bin${n.id.toString(16).padStart(4, "0")}.`);
			if (!e) return o.add("An embedded picture is missing."), {
				...t,
				kind: "text",
				text: "[Missing picture]"
			};
			let r = Oe(e, n.compressed);
			if (!r) return o.add("An embedded picture could not be read."), {
				...t,
				kind: "text",
				text: "[Missing picture]"
			};
			N.set(n.id, p(r, n.ext));
		}
		let r = {
			kind: "image",
			image: N.get(n.id),
			...t
		};
		return Object.assign(r, g(r));
	}
	function Me(e, t) {
		let n = M[e], r = n && `bindata/bin${n.id.toString(16).padStart(4, "0")}.`, i = r && Ae(r);
		if (i) {
			let e = `ole:${n.id}`;
			if (!N.has(e)) {
				let t = Oe(i, n.compressed), r = t && Ne(t);
				r ? N.set(e, p(r)) : t || o.add("An embedded object could not be read.");
			}
			if (N.has(e)) {
				o.add("Embedded objects are imported as the pictures they display.");
				let n = {
					kind: "image",
					image: N.get(e),
					...t,
					alt: "Embedded object",
					adjustments: {},
					effects: {}
				};
				return Object.assign(n, g(n));
			}
		}
		return o.add("An embedded object or chart has no picture that can be shown; a placeholder names it."), {
			kind: "text",
			text: "[Embedded object]",
			width: t.width,
			height: t.height
		};
	}
	function P(e, t, n) {
		let r = je(e.id, {
			width: t,
			height: n
		});
		return r.kind === "image" ? (e.mode !== void 0 && e.mode !== 5 && o.add("Tiled and centered picture fills are stretched over their shape."), Object.assign(r, {
			alt: "Picture fill",
			effects: {},
			adjustments: {
				brightness: e.brightness || 0,
				contrast: e.contrast || 0,
				effect: e.effect || "REAL_PIC"
			}
		})) : null;
	}
	let F = {
		sections: [],
		chars: _e,
		paras: A,
		styles: j,
		warnings: o,
		images: N,
		listDefinitions: De,
		fontFallbacks: O
	};
	for (let e of ["SummaryInformation", "HwpSummaryInformation"]) if (r.names.includes(e)) try {
		F.metadata = {
			...F.metadata,
			...he(r.read(e))
		};
	} catch {
		o.add("Some document summary properties could not be decoded.");
	}
	let Pe = 0, Fe = 0, I = 0, L = [], Ie = /* @__PURE__ */ new Map(), Le = {
		"%%*e": "ins",
		"%%*d": "del"
	};
	function Re(e, t) {
		let n = new l(e.data);
		n.skip(8);
		let r = n.u16(), i = n.u8(), a = n.u8(), o = {
			kind: "p",
			para: r,
			style: i,
			pageBreak: !!(a & 4),
			columnBreak: !!(a & 8),
			runs: []
		};
		if (!t.nested) {
			o.sourceLinePositions = [];
			for (let t of e.children.filter((e) => e.tag === 69)) {
				let e = new l(t.data);
				for (; e.remaining >= 36;) e.skip(4), o.sourceLinePositions.push(e.i32()), e.skip(28);
			}
		}
		let s = e.children.filter((e) => e.tag === R.runs).flatMap((e) => {
			let t = new l(e.data), n = [];
			for (; t.remaining;) n.push({
				pos: t.u32(),
				char: t.u32()
			});
			return n;
		});
		c(s.every((e, t) => !t || e.pos >= s[t - 1].pos)), o.char = s[0]?.char ?? j[i]?.char ?? 0;
		let u = e.children.filter((e) => e.tag === R.ctrl), d = /* @__PURE__ */ new Set(), f = 0, p = 0, m = /* @__PURE__ */ new Set();
		if (A[r]?.align === "center" && !u.length) for (let t of e.children.filter((e) => e.tag === 69)) {
			let e = new l(t.data);
			for (; e.remaining >= 36;) {
				let t = e.u32();
				e.skip(32), t > 0 && m.add(t);
			}
		}
		let h = L;
		L = e.children.filter((e) => e.tag === 93).map((e) => Be(e.children, t).flatMap((e) => e.blocks));
		let g = /* @__PURE__ */ new Map();
		for (let e of u) {
			let t = z(e.data);
			g.has(t) || g.set(t, {
				nodes: [],
				next: 0
			}), g.get(t).nodes.push(e);
		}
		let v = [];
		for (let t of e.children.filter((e) => e.tag === 70)) {
			let e = new l(t.data);
			for (; e.remaining >= 12;) {
				let t = e.u32(), n = e.u32(), r = e.u32();
				r >>> 24 == 2 && n > t && v.push({
					start: t,
					end: n,
					color: Je(r & 16777215) || "FFFF00"
				});
			}
		}
		v.sort((e, t) => e.start - t.start);
		let y = 0, b = (e) => {
			for (; y < v.length && v[y].end <= e;) y++;
			let t = v[y];
			return t && t.start <= e ? t.color : void 0;
		};
		function x(e, t) {
			e = _(e);
			let n = s[p]?.char ?? j[i]?.char ?? 0, r = o.runs.at(-1), a = r?.kind === "text" ? r.text.charCodeAt(r.text.length - 1) : 0, c = e.charCodeAt(0), l = a >= 55296 && a <= 56319 && c >= 56320 && c <= 57343;
			r?.kind === "text" && (r.char === n && r.highlight === t || l) ? r.text += e : o.runs.push(t ? {
				kind: "text",
				text: e,
				char: n,
				highlight: t
			} : {
				kind: "text",
				text: e,
				char: n
			});
		}
		for (let n of e.children.filter((e) => e.tag === R.text)) {
			let e = new l(n.data);
			for (; e.remaining;) {
				for (; p + 1 < s.length && s[p + 1].pos <= f;) p++;
				let r = e.u16();
				if (f++, r >= 32) {
					m.has(f - 1) && o.runs.length && !o.runs.at(-1).text?.endsWith("\n") && x("\n"), x(String.fromCharCode(r), v.length ? b(f - 1) : void 0);
					continue;
				}
				if (r > 0 && r < 24 && r !== 10 && r !== 13) {
					let a = e.pos;
					if (e.skip(14), f += 7, r === 9) {
						x("	");
						continue;
					}
					if (r === 4) {
						let e = z(n.data, a), t = Ie.get(e);
						if (Le[e]) {
							t?.length && o.runs.push({
								kind: "revisionEnd",
								id: t.pop()
							});
							continue;
						}
						o.runs.push({ kind: "fieldEnd" });
						continue;
					}
					let c = g.get(z(n.data, a)), l = c && c.nodes[c.next++];
					l && (d.add(l), o.runs.push(...Ve(l, t, s[p]?.char ?? j[i]?.char ?? 0)));
				} else r === 10 ? x("\n") : r === 24 ? x("­") : r === 30 ? x("\xA0") : r === 31 && x(" ");
			}
		}
		for (let e of u) d.has(e) || o.runs.push(...Ve(e, t));
		if (se(o.runs), A[r]?.lineType === 0 && o.runs.every((e) => [
			"text",
			"fieldStart",
			"fieldEnd",
			"bookmark",
			"field",
			"ruby",
			"pageHiding"
		].includes(e.kind))) {
			let t = [];
			for (let n of e.children.filter((e) => e.tag === 69)) {
				let e = new l(n.data);
				for (; e.remaining >= 36;) {
					e.skip(8);
					let n = e.i32();
					e.skip(8);
					let r = e.i32();
					e.skip(12), n > 0 && n + r > 0 && t.push(n + r);
				}
			}
			t.length && (o.lineHeight = t.reduce((e, t) => Math.max(e, t), 0));
		}
		return L = h, o;
	}
	function ze(e, t) {
		let n = {
			...t,
			headers: [],
			footers: [],
			nested: !0
		};
		return e.filter((e) => e.tag === R.p).map((e) => Re(e, n));
	}
	function Be(e, t) {
		let n = [];
		for (let r = 0; r < e.length; r++) if (e[r].tag === R.list) {
			let i = e[r], a = [...i.children];
			for (; e[r + 1]?.tag === R.p;) a.push(e[++r]);
			n.push({
				node: i,
				blocks: ze(a, t)
			});
		}
		return n;
	}
	function Ve(e, t, n) {
		let r = z(e.data), a = new l(e.data);
		if (a.skip(4), r.startsWith("%")) {
			a.skip(5);
			let n = a.string();
			if (r === "%hlk") {
				let e = le(n);
				if (e.href || e.anchor) return [{
					kind: "fieldStart",
					...e
				}];
			}
			if (Le[r]) {
				let e = `rev${++I}`;
				return Ie.has(r) || Ie.set(r, []), Ie.get(r).push(e), o.add("Tracked insertions and deletions are imported without their author and date."), [{
					kind: "revisionStart",
					id: e,
					revision: {
						type: Le[r],
						author: "",
						date: ""
					}
				}];
			}
			if (r.startsWith("%%*") || r === "%%mr" || r === "%spl" || r === "%sig") return o.add("Review marks other than insertions and deletions are imported as plain text."), [{ kind: "fieldStart" }];
			if (r === "%%me") {
				let n = L.shift() || Be(e.children, t).flatMap((e) => e.blocks);
				return oe(n) ? (o.add("Memos are imported as comments without their author and date."), [{
					kind: "fieldStart",
					comment: {
						author: "",
						date: "",
						blocks: n
					}
				}]) : (o.add("A memo without readable content was left out."), [{ kind: "fieldStart" }]);
			}
			return r === "%clk" ? [{
				kind: "fieldStart",
				placeholder: ae(n)
			}] : r === "%fmu" ? (o.add("Table formulas are imported as their last calculated values."), [{ kind: "fieldStart" }]) : [
				"%dte",
				"%ddt",
				"%pat",
				"%usr",
				"%smr",
				"%mmg",
				"%xrf",
				"%toc",
				"%bmk"
			].includes(r) ? (o.add("Date, path, cross-reference and similar fields are imported as their displayed text."), [{ kind: "fieldStart" }]) : (o.add("Some fields or internal hyperlinks were converted to plain text."), [{ kind: "fieldStart" }]);
		}
		if (r === "secd") {
			if (a.remaining >= 20) {
				let e = a.u32();
				a.skip(6), t.defaultTab = te(a.u32()), a.skip(2), t.pageStart = a.u16(), t.hideFirstHeader = !!(e & 1), t.hideFirstFooter = !!(e & 2), t.hideFirstPageNum = !!(e & 32), t.direction = e >>> 16 & 7 ? "tbRl" : void 0;
			}
			let n = Ye(e.children, R.page)[0];
			if (n) {
				let e = new l(n.data), [r, i, a, o, s, c, u, d, f, p] = Array.from({ length: 10 }, () => e.u32());
				t.page = {
					width: p & 1 ? i : r,
					height: p & 1 ? r : i,
					left: a,
					right: o,
					top: s + u,
					bottom: c + d,
					header: s,
					footer: c,
					gutter: f
				};
			}
			for (let n of Ye(e.children, 75)) {
				if (n.data.length < 14) continue;
				let e = new l(n.data), r = e.u32(), i = {
					left: e.u16(),
					right: e.u16(),
					top: e.u16(),
					bottom: e.u16()
				}, a = ge[e.u16()];
				if (a && [
					"left",
					"right",
					"top",
					"bottom"
				].some((e) => a[e]?.style !== "nil")) {
					t.pageBorder = {
						border: a,
						offset: i,
						fromText: !(r & 1)
					};
					break;
				}
			}
			for (let [n, r] of Ye(e.children, 74).entries()) {
				if (n > 1) break;
				let e = new l(r.data), i = e.u32();
				e.skip(6), t[n ? "endNote" : "footNote"] = {
					format: b[i & 255] || "decimal",
					start: e.u16(),
					restart: [
						"continuous",
						"eachSect",
						"eachPage"
					][i >>> 10 & 3] || "continuous"
				};
			}
			return [];
		}
		if (r === "cold") {
			let e = a.u16();
			if (t.columns = Math.max(1, e >>> 2 & 255), t.nested && t.columns > 1 && o.add("Columns inside tables or text boxes are simplified."), a.remaining >= 2 && (t.columnGap = a.u16()), t.columnSizes = [], !(e & 4096) && a.remaining >= (2 * t.columns - 1) * 2 + 8) {
				t.columnSizes.push({
					width: a.u16(),
					gap: 0
				});
				for (let e = 1; e < t.columns; e++) t.columnSizes[e - 1].gap = a.u16(), t.columnSizes.push({
					width: a.u16(),
					gap: 0
				});
			}
			return a.remaining >= 8 && (a.skip(2), t.columnSeparator = a.u8() !== 0), t.columns > 1 && e & 3 && o.add("Balanced or parallel columns may paginate differently."), [];
		}
		if (r === "nwno") {
			let e = a.u32() & 15, n = a.u16();
			return e === 0 ? t.pageStart = n : o.add("Some counter restarts are not preserved."), [];
		}
		if (r === "pgnp") {
			let e = a.u32();
			a.skip(2);
			let n = a.u16(), r = a.u16();
			return t.pageNumber = {
				position: ue[e >>> 8 & 15],
				format: b[e & 255] || "decimal",
				prefix: n ? String.fromCharCode(n) : "",
				suffix: r ? String.fromCharCode(r) : ""
			}, [];
		}
		if (r === "pgct") return t.breakType = {
			1: "evenPage",
			2: "oddPage"
		}[a.u32() & 3], [];
		if (r === "pghd") {
			let e = a.u16();
			return [{
				kind: "pageHiding",
				hideFirstHeader: !!(e & 1),
				hideFirstFooter: !!(e & 2),
				hideFirstPageNum: !!(e & 32)
			}];
		}
		if (r === "bokm") {
			let t = e.children.find((e) => e.tag === 87);
			if (t) {
				let e = new l(t.data);
				e.skip(2);
				let n = e.u16();
				for (let t = 0; t < n && e.remaining >= 4; t++) {
					e.skip(2);
					let t = e.u16();
					if (t === 16384 && e.remaining >= 2 && (t = e.u16()), t === 1) return [{
						kind: "bookmark",
						name: e.string().replace(/\0+$/, "")
					}];
					if (t <= 9) e.skip(4);
					else break;
				}
			}
			return o.add("A bookmark name could not be decoded."), [];
		}
		if (r === "idxm") return [];
		if (r === "tcps") {
			let e = a.u16();
			c(e <= 64);
			let t = Array.from({ length: e }, () => String.fromCharCode(a.u16())).join("");
			return o.add("Overlapping characters are imported as text."), [{
				kind: "text",
				text: _(t),
				char: n
			}];
		}
		if (r === "tdut") return [{
			kind: "ruby",
			text: a.string(),
			ruby: a.string(),
			below: a.remaining >= 4 && a.u32() === 1
		}];
		if (r === "head" || r === "foot") {
			let n = a.remaining >= 4 ? a.u32() & 3 : 0;
			return t[r === "head" ? "headers" : "footers"].push({
				type: n === 1 ? "even" : n === 2 ? "odd" : "default",
				blocks: Be(e.children, t).flatMap((e) => e.blocks)
			}), [];
		}
		if (r === "fn  " || r === "en  ") return [{
			kind: "note",
			end: r === "en  ",
			blocks: Be(e.children, t).flatMap((e) => e.blocks)
		}];
		if (r === "tcmt") {
			let n = Be(e.children, t).flatMap((e) => e.blocks);
			if (!oe(n)) return [];
			o.add("Hidden comments are imported as comments.");
			let r = `hidden${++Fe}`;
			return [{
				kind: "fieldStart",
				id: r,
				comment: {
					author: "",
					date: "",
					blocks: n
				}
			}, {
				kind: "fieldEnd",
				id: r
			}];
		}
		if (r === "tbl ") {
			let n = e.children.find((e) => e.tag === R.table);
			c(n, "The Hanword document contains an incomplete table.");
			let r = new l(n.data), a = r.u32(), u = r.u16(), d = r.u16();
			c(u > 0 && d > 0), c(u * d <= s.cells, i), Pe += u * d, c(Pe <= s.documentCells, i);
			let f = r.u16(), p = tt(r);
			r.skip(2 * u);
			let m = ge[r.u16()], h = {
				kind: "table",
				rows: u,
				cols: d,
				padding: p,
				border: m,
				cellSpacing: f,
				cantSplit: !(a & 3),
				repeatHeader: !!(a & 4),
				cells: []
			}, g = (e, t) => {
				h.caption = t, h.captionSide = nt(e), /^(LEFT|RIGHT)$/.test(h.captionSide) && o.add("Captions beside an object are placed above or below it.");
			};
			for (let { node: r, blocks: i } of Be(e.children, t)) {
				if (e.children.indexOf(r) < e.children.indexOf(n)) {
					g(r, i);
					continue;
				}
				let t = new l(r.data);
				t.skip(r.data.length === 30 || r.data.length === 32 ? 2 : 4);
				let a = [
					"top",
					"center",
					"bottom"
				][t.u32() >>> 5 & 3] || "top";
				if (t.remaining < 24) {
					g(r, i);
					continue;
				}
				let o = {
					col: t.u16(),
					row: t.u16(),
					colSpan: t.u16(),
					rowSpan: t.u16(),
					width: t.u32(),
					height: t.u32(),
					padding: tt(t),
					align: a,
					blocks: i
				};
				o.border = t.remaining >= 2 ? ge[t.u16()] : m, o.border?.pictureFill && (o.pictureFill = P({ id: o.border.pictureFill }, o.width, o.height) || void 0), h.cells.push(o);
			}
			return [h];
		}
		if (r === "gso " || r === "$pic" || r === "eqed") {
			let n = {
				width: 14400,
				height: 14400
			};
			if (a.remaining >= 20) {
				let e = a.u32(), t = a.i32(), r = a.i32();
				if (n = {
					width: a.u32(),
					height: a.u32()
				}, !(e & 1)) {
					let i = e >>> 21 & 7;
					n.layout = {
						h: [
							"page",
							"margin",
							"column",
							"column"
						][e >>> 8 & 3],
						v: [
							"page",
							"margin",
							"paragraph"
						][e >>> 3 & 3] || "paragraph",
						x: r,
						y: t,
						hAlign: [
							"left",
							"center",
							"right",
							"inside",
							"outside"
						][e >>> 10 & 7] || "left",
						vAlign: [
							"top",
							"center",
							"bottom",
							"inside",
							"outside"
						][e >>> 5 & 7] || "top",
						wrap: i < 3 ? "square" : i === 3 ? "topAndBottom" : "none",
						behind: i === 4
					}, n.layout.wrapText = [
						"bothSides",
						"left",
						"right",
						"largest"
					][e >>> 24 & 3], n.layout.overlap = !!(e & 16384) && !(e & 8192), (i === 1 || i === 2) && o.add("Contour wrapping is approximated with rectangular wrapping.");
				}
				if (a.remaining >= 12) {
					let e = a.i32(), t = tt(a);
					n.layout && Object.assign(n.layout, {
						margins: t,
						zOrder: e
					});
				}
				a.remaining >= 10 && (a.skip(8), n.alt = a.string());
			}
			let r = [], i = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map(), f = e.children.some((e) => e.tag === 76 && z(e.data) === "$con");
			function p(e) {
				for (let t of e) if (t.tag !== R.p) {
					if (s.set(t, s.size), t.tag === 76 && t.data.length >= 48) {
						let e = new l(t.data), a = z(t.data);
						e.skip(z(t.data, 4) === a ? 8 : 4), e.skip(12);
						let s = e.u32(), c = e.u32(), u = e.u32(), p = e.u32(), m = e.u32(), h = e.u16() << 16 >> 16;
						e.skip(8);
						let g = ye(e, e.u16()), _ = {
							...n,
							width: u || s || n.width,
							height: p || c || n.height,
							rotation: h,
							flipH: !!(m & 1),
							flipV: !!(m & 2)
						};
						if (f && a !== "$con") {
							try {
								Object.assign(_, be(g, s, c, o));
							} catch (e) {
								if (!(e instanceof d)) throw e;
								o.add("A drawing with an invalid geometry was left out.");
								continue;
							}
							delete _.layout;
						}
						r.push({
							node: t,
							reader: e,
							properties: _,
							initialWidth: s,
							initialHeight: c
						});
						for (let e of t.children) e.tag === R.picture && i.set(e, _);
					}
					p(t.children);
				}
			}
			p(e.children);
			let m = Xe(e.children, R.picture).map((e) => {
				let t = new l(e.data), r = Je(t.u32()), a = t.i32(), s = t.u32();
				t.skip(32);
				let c = {
					left: t.i32(),
					top: t.i32(),
					right: t.i32(),
					bottom: t.i32()
				};
				t.skip(8);
				let d = {
					brightness: t.i8(),
					contrast: t.i8(),
					effect: [
						"REAL_PIC",
						"GRAY_SCALE",
						"BLACK_WHITE"
					][t.u8()] || "REAL_PIC"
				}, f = je(t.u16(), i.get(e) || n);
				f.line = {
					color: r,
					width: a,
					style: [
						"NONE",
						"SOLID",
						"DASH",
						"DOT",
						"DASH_DOT",
						"DASH_DOT_DOT",
						"LONG_DASH"
					][s & 63] || "SOLID",
					transparency: t.remaining ? t.u8() / 255 : 0
				}, f.adjustments = d;
				let p = fe(t, o), m = p.dimensions;
				f.effects = p.effects, p.transparency !== void 0 && (d.transparency = p.transparency);
				let g = f.image?.dimensions;
				return m?.width > 0 && m?.height > 0 || (m = g && {
					width: g.width * 75,
					height: g.height * 75
				}), f.crop = h(c, m, o), u.set(f, e), f;
			}), g = /* @__PURE__ */ new Set();
			for (let { node: e, reader: n, properties: i, initialWidth: a, initialHeight: s } of r) {
				let r = e.children.find((e) => [
					78,
					79,
					80,
					81,
					82,
					83,
					84,
					90
				].includes(e.tag)), f = e.children.find((e) => e.tag === 98);
				if (f && !e.children.some((e) => e.tag === R.picture)) {
					let e;
					try {
						let t = new l(f.data);
						t.u32() === 0 ? t.skip(2) : t.string(), e = je(t.u16(), {
							width: i.width,
							height: i.height
						}), e.alt = "Video", e.kind === "image" && (Object.assign(e, i, { alt: "Video" }), o.add("Videos are imported as their poster pictures."));
					} catch {
						e = null;
					}
					e?.kind !== "image" && (e = {
						kind: "text",
						text: "[Video]",
						...i
					}, o.add("A video has no poster picture; a placeholder names it.")), m.push(e), u.set(e, f);
					continue;
				}
				if (!r) continue;
				let p = new l(r.data);
				if (r.tag === 84) {
					let e;
					try {
						p.skip(12), e = Me(p.u16(), {
							width: i.width,
							height: i.height
						}), Object.assign(e, i);
					} catch {
						e = {
							kind: "text",
							text: "[Embedded object]",
							...i
						}, o.add("An embedded object or chart has no picture that can be shown; a placeholder names it.");
					}
					m.push(e), u.set(e, r);
					continue;
				}
				let h = n.remaining >= 17 ? (() => {
					let e = Je(n.u32()), t = n.i32(), r = n.u32();
					return n.skip(1), {
						line: Te(e, t, r),
						...et(n)
					};
				})() : { line: {
					style: "NONE",
					width: 0
				} };
				if (r.tag === 90) {
					let e = Ce(p.string()), t = {};
					p.skip(32);
					try {
						t.name = p.string(), t.style = p.string(), p.string(), p.skip(4), t.lineSpacing = p.u32(), p.skip(4), t.align = [
							"left",
							"center",
							"right",
							"both",
							"distribute"
						][p.u32()];
					} catch {}
					let n = Math.max(50, t.lineSpacing || 120), a = {
						font: t.name,
						eastAsia: t.name,
						bold: /진하게|bold/i.test(t.style || ""),
						italic: /기울임|italic/i.test(t.style || ""),
						color: h.fill || "000000",
						relativeSize: 100,
						scale: 100,
						spacing: 0,
						position: 0
					};
					o.add("Text art is imported as text in a box; its curved outline is not reproduced.");
					let s = {
						kind: "shape",
						shape: "rect",
						...i,
						fill: null,
						line: {
							style: "NONE",
							width: 0
						},
						textAlign: "center",
						padding: {
							left: 0,
							right: 0,
							top: 0,
							bottom: 0
						},
						blocks: e.map((r) => {
							let o = we(r, e.length, i.width, i.height, n);
							return {
								kind: "p",
								props: {
									align: t.align || "center",
									line: Math.round(o * n / 100),
									lineType: 1
								},
								runs: [{
									kind: "text",
									text: _(r),
									props: {
										...a,
										size: o
									}
								}]
							};
						})
					};
					m.push(s), u.set(s, r);
					continue;
				}
				let v = {
					kind: "shape",
					shape: {
						78: "line",
						79: "rect",
						80: "ellipse",
						81: "custom",
						82: "polygon",
						83: "custom"
					}[r.tag],
					...i,
					line: h.line,
					blocks: [],
					fill: h.fill,
					coordWidth: a,
					coordHeight: s
				};
				if (h.gradient && (v.gradient = h.gradient), h.hatch && (v.hatch = h.hatch), h.pictureFill && (v.pictureFill = P(h.pictureFill, i.width, i.height) || void 0), r.tag === 79) {
					let e = p.u8();
					e && (v.shape = "roundRect", v.roundness = e);
				}
				if (r.tag === 78) {
					let e = p.i32(), t = p.i32(), n = p.i32(), r = p.i32();
					v.flipH = n < e !== v.flipH, v.flipV = r < t !== v.flipV;
				}
				r.tag === 80 && p.remaining >= 4 && p.u32() & 2 && o.add("Elliptical arcs are drawn as whole ellipses."), r.tag === 82 && (v.points = Ee(p));
				try {
					if (r.tag === 81) {
						let e = p.remaining % 4 == 1 ? p.u8() : p.remaining >= 28 ? p.u32() : 0, t = () => ({
							x: p.i32(),
							y: p.i32()
						}), n = t(), r = t(), i = t();
						v.path = xe([
							"NORMAL",
							"PIE",
							"CHORD"
						][e] || "NORMAL", n, r, i), e !== 1 && e !== 2 && (v.fill = null, delete v.gradient, delete v.pictureFill);
					}
					if (r.tag === 83) {
						let e = p.remaining, t = (t, n) => n > 1 && [0, 4].some((r) => t + n * 8 + (n - 1) + r === e), n = p.u16();
						t(2, n) || (p.pos = 0, n = p.u32(), c(t(4, n), "A Hanword curve has an invalid geometry."));
						let { path: r, closed: i } = Se(Array.from({ length: n }, () => ({
							x: p.i32(),
							y: p.i32()
						})), Array.from({ length: n - 1 }, () => p.u8() === 0 ? "LINE" : "CURVE"));
						v.path = r, i || (v.fill = null, delete v.gradient, delete v.pictureFill), o.add("Curves are smoothed through their points; Hanword’s exact curvature can differ.");
					}
				} catch (e) {
					if (!(e instanceof d)) throw e;
					o.add("A drawing with an invalid geometry was left out.");
					continue;
				}
				let y = Xe(e.children, R.p);
				for (let e of y) g.add(e);
				let b = e.children.find((e) => e.tag === R.list);
				if (b?.data.length >= 20) {
					let e = new l(b.data);
					e.skip(4), v.textAlign = [
						"top",
						"center",
						"bottom"
					][e.u32() >>> 5 & 3] || "top", v.padding = tt(e);
				}
				v.blocks = ze(y, t), m.push(v), u.set(v, r);
			}
			m.sort((e, t) => s.get(u.get(e)) - s.get(u.get(t)));
			let v = Xe(e.children, R.equation)[0];
			if (v) {
				let e = new l(v.data);
				e.skip(4);
				let t = e.string(), n = e.remaining >= 4 ? e.u32() : 1e3, r = e.remaining >= 4 ? Je(e.u32()) : null;
				m.push({
					kind: "equation",
					text: t,
					size: n,
					color: r
				});
			}
			let y = e.children.find((e) => e.tag === R.list), b = new Set(y ? e.children.filter((e) => e.tag === R.p) : []), x = Xe(e.children, R.p).filter((e) => !g.has(e)), S = ze(x.filter((e) => b.has(e)), t), C = ze(x.filter((e) => !b.has(e)), t);
			if (f && m.length && m.every((e) => ["shape", "image"].includes(e.kind) || e.kind === "text" && u.has(e))) {
				let e = m.splice(0);
				m.push({
					kind: "group",
					...n,
					children: e
				});
			}
			if (C.length && (m.push({
				kind: "blocks",
				blocks: C
			}), o.add("Text boxes are placed in the document flow.")), S.length) {
				let e = nt(y);
				/^(LEFT|RIGHT)$/.test(e) && o.add("Captions beside an object are placed above or below it."), e === "TOP" || e === "LEFT" ? m.unshift({
					kind: "blocks",
					blocks: S
				}) : m.push({
					kind: "blocks",
					blocks: S
				});
			}
			return m.length || (m.push({
				kind: "text",
				text: "[Unsupported drawing object]"
			}), o.add("Some drawing, chart, or embedded objects could not be converted.")), m;
		}
		if (r === "atno") {
			let e = a.u32(), t = e & 15, n = a.u16();
			if (t === 0 || t === 6) return [{
				kind: "field",
				instruction: t === 0 ? "PAGE" : "NUMPAGES",
				text: String(n)
			}];
			if (t === 1 || t === 2) return [];
			a.skip(2);
			let r = a.u16(), i = a.u16(), s = (r ? String.fromCharCode(r) : "") + Ue(b[e >>> 4 & 255] || "decimal", n) + (i ? String.fromCharCode(i) : ""), c = {
				3: "Figure",
				4: "Table",
				5: "Equation"
			}[t];
			return c ? [{
				kind: "field",
				instruction: `SEQ ${c} \\* ARABIC`,
				text: _(s)
			}] : (o.add("Some counters are imported as text."), [{
				kind: "text",
				text: _(s)
			}]);
		}
		return o.add("Some fields, bookmarks, or layout controls are not preserved."), [];
	}
	let He = r.names.filter((e) => /^BodyText\/Section\d+$/.test(e)).sort((e, t) => Number(e.match(/\d+$/)[0]) - Number(t.match(/\d+$/)[0]));
	c(He.length > 0 && He.length <= 1e3, "This Hanword document has no readable body sections.");
	let We = T(R.properties)[0];
	We && c(We.u16() === He.length, "The Hanword document has missing body sections.");
	for (let e of He) {
		let t = {
			blocks: [],
			headers: [],
			footers: [],
			counters: {}
		};
		F.sections.push(t);
		for (let n of f(re(e), y).filter((e) => e.tag === R.p)) t.blocks.length && n.children.some((e) => e.tag === R.ctrl && z(e.data) === "cold") && (t = {
			...t,
			blocks: [],
			headers: [],
			footers: [],
			pageStart: 0,
			hideFirstHeader: !1,
			hideFirstFooter: !1,
			hideFirstPageNum: !1,
			breakType: "continuous"
		}, F.sections.push(t), c(F.sections.length <= 1e3)), t.blocks.push(Re(n, t));
		c(t.blocks.length > 0);
	}
	return w & 8 && o.add("Document scripts are not imported."), qe(F), F;
}
//#endregion
//#region src/lib/hwp/hwpx.js
var B = (e, t) => [...e?.children || []].filter((e) => !t || e.localName === t), V = (e, t) => [...e?.getElementsByTagNameNS("*", t) || []], H = (e, t) => V(e, t)[0], U = (e, t, n = "") => e?.getAttribute(t) ?? n, W = (e, t, n = 0) => {
	let r = U(e, t);
	if (r === "") return n;
	let i = Number(r);
	return c(Number.isFinite(i) && Math.abs(i) <= 4294967295), i;
}, G = (e, t) => {
	let n = W(e, t);
	return n > 2147483647 ? n - 4294967296 : n;
}, K = (e, t) => /^(1|true)$/i.test(U(e, t)), q = (e) => /^#[a-f\d]{6,8}$/i.test(e) ? e.slice(-6) : null, it = (e) => Object.fromEntries([
	"left",
	"right",
	"top",
	"bottom"
].map((t) => [t, W(e, t)])), at = (e, t, n, r) => n[String(U(e, t, "")).toUpperCase()] || r, ot = {
	LEFT: "left",
	RIGHT: "right",
	CENTER: "center",
	DECIMAL: "decimal"
}, st = {
	LEFT: "left",
	CENTER: "center",
	RIGHT: "right",
	JUSTIFY: "both",
	DISTRIBUTE: "distribute"
}, ct = {
	TOP: "top",
	CENTER: "center",
	BOTTOM: "bottom"
}, lt = (e, t) => {
	let n = [];
	for (let r of e) {
		let e = W(r, "id");
		c(Number.isInteger(e) && e >= 0 && e <= 65535 && !n[e]), n[e] = t(r);
	}
	return n;
};
function ut(e, t) {
	let n = 0, r = 0, i = 0;
	for (; (n = e.indexOf("<", n)) !== -1;) {
		let a = e.startsWith("<!--", n) ? "-->" : e.startsWith("<![CDATA[", n) ? "]]>" : e.startsWith("<?", n) ? "?>" : null;
		if (a) {
			let t = e.indexOf(a, n + (a === "-->" ? 4 : a === "]]>" ? 9 : 2));
			c(t !== -1, "The HWPX XML is damaged."), n = t + a.length;
		} else {
			c(!/^<!(DOCTYPE|ENTITY)/i.test(e.slice(n, n + 9)), "HWPX documents with XML entity declarations are not supported."), c(e[n + 1] !== "!", "The HWPX XML is damaged.");
			let a = e[n + 1] === "/";
			a || (t(), c(r <= s.depth, "The HWPX XML is nested too deeply."));
			let o = n + 1, l = null;
			for (; o < e.length; o++) {
				let t = e[o];
				if (l) t === l && (l = null);
				else if (t === "\"" || t === "'") l = t;
				else if (t === ">") break;
				else t === "=" && c(++i <= s.attributes, "The HWPX XML has too many attributes.");
			}
			c(o < e.length, "The HWPX XML is damaged."), a ? (c(r > 0, "The HWPX XML is damaged."), r--) : e[o - 1] !== "/" && r++, n = o + 1;
		}
	}
	c(r === 0, "The HWPX XML is damaged.");
}
var dt = Array.from({ length: 256 }, (e, t) => {
	let n = t;
	for (let e = 0; e < 8; e++) n = n & 1 ? 3988292384 ^ n >>> 1 : n >>> 1;
	return n >>> 0;
});
function ft(e) {
	let t = 4294967295;
	for (let n of e) t = dt[(t ^ n) & 255] ^ t >>> 8;
	return (t ^ 4294967295) >>> 0;
}
function pt(n) {
	let r = new l(n), i = -1;
	for (let e = n.length - 22; e >= Math.max(0, n.length - 65557); e--) if (r.view.getUint32(e, !0) === 101010256 && e + 22 + r.view.getUint16(e + 20, !0) === n.length) {
		i = e;
		break;
	}
	c(i >= 0, "This HWPX archive is damaged or incomplete."), r.pos = i + 4, c(r.u16() === 0 && r.u16() === 0);
	let a = r.u16(), o = r.u16();
	c(o === a && o > 0 && o <= 4096);
	let u = r.u32(), f = r.u32();
	c(f + u === i), r.pos = f;
	let p = /* @__PURE__ */ new Map(), m = e(), h = 0;
	for (let e = 0; e < o; e++) {
		c(r.u32() === 33639248), r.skip(4);
		let e = r.u16(), t = r.u16();
		if (r.skip(4), e & 1) throw new d("This HWPX file is encrypted. Save an unprotected copy in Hanword before importing.");
		let i = r.u32(), a = r.u32(), o = r.u32(), l = r.u16(), u = r.u16(), m = r.u16();
		c(r.u16() === 0), r.skip(6);
		let g = r.u32(), _ = new TextDecoder().decode(n.subarray(r.take(l), r.pos));
		r.skip(u + m), c(!p.has(_) && !_.startsWith("/") && !_.includes("\\") && !_.split("/").includes("..")), c(g + 30 <= f && a <= n.length && o <= s.expanded), h += o, c(h <= s.expanded, "This HWPX file expands beyond the 96 MB import limit."), p.set(_, {
			flags: e,
			method: t,
			crc: i,
			packed: a,
			unpacked: o,
			offset: g
		});
	}
	c(r.pos === i);
	let g = /* @__PURE__ */ new Map();
	return {
		names: [...p.keys()],
		has: (e) => p.has(e),
		read(e) {
			if (g.has(e)) return g.get(e);
			let i = p.get(e);
			c(i, `The HWPX document is missing ${e}.`), r.pos = i.offset, c(r.u32() === 67324752), r.skip(2), c(r.u16() === i.flags && r.u16() === i.method), r.skip(16);
			let a = r.u16(), o = r.u16(), s = new TextDecoder().decode(n.subarray(r.take(a), r.pos));
			r.skip(o), c(s === e && r.pos + i.packed <= f);
			let l = n.subarray(r.take(i.packed), r.pos), u;
			return i.method === 0 ? (m(l.length), u = l) : (c(i.method === 8, "The HWPX archive uses unsupported compression."), u = t(l, m)), c(u.length === i.unpacked && ft(u) === i.crc, "The HWPX archive contains damaged data."), g.set(e, u), u;
		}
	};
}
function mt(e) {
	let t = pt(e), n = /* @__PURE__ */ new Set();
	c(t.has("mimetype") && new TextDecoder().decode(t.read("mimetype")).trim() === "application/hwp+zip", "This file is not a Hanword HWPX document.");
	let r = 0;
	function a(e) {
		let n = t.read(e), i = n[0] === 255 && n[1] === 254 || n[0] === 60 && n[1] === 0 ? "utf-16le" : n[0] === 254 && n[1] === 255 || n[0] === 0 && n[1] === 60 ? "utf-16be" : "utf-8", a;
		try {
			a = new TextDecoder(i, { fatal: !0 }).decode(n);
		} catch {
			c(!1, `The HWPX part ${e} is not in a readable encoding.`);
		}
		ut(a, () => c(++r <= s.records, "This HWPX file contains too many XML elements."));
		let o = new DOMParser().parseFromString(a, "application/xml");
		c(!o.getElementsByTagName("parsererror").length && o.documentElement, `The HWPX XML in ${e} is damaged.`);
		for (let e of V(o, "switch")) {
			let t = B(e, "case"), n = t.find((e) => [...e.attributes].some((e) => e.localName === "required-namespace" && /\/2016\/HwpUnitChar$/i.test(e.value))) || B(e, "default")[0] || t[0];
			n ? e.replaceWith(...n.childNodes) : e.remove();
		}
		return o.documentElement;
	}
	if (t.has("META-INF/manifest.xml")) {
		let e = a("META-INF/manifest.xml");
		c(!V(e, "encryption-data").length, "This HWPX file is encrypted. Save an unprotected copy in Hanword before importing.");
	}
	let o = "Contents/content.hpf", l = a(o), u = /* @__PURE__ */ new Map();
	function f(e) {
		if (/^[a-z][\w+.-]*:/i.test(e) || e.startsWith("//")) return null;
		try {
			e = decodeURIComponent(e);
		} catch {
			c(!1, "The HWPX package contains an invalid resource URI.");
		}
		let n = e.replace(/^\//, "");
		if (t.has(n)) return n;
		let r = o.split("/").slice(0, -1);
		for (let e of n.split("/")) if (e === "..") {
			if (!r.length) return null;
			r.pop();
		} else e && e !== "." && r.push(e);
		return r.join("/");
	}
	for (let e of V(l, "item")) {
		let t = U(e, "id");
		c(t && !u.has(t)), u.set(t, {
			path: f(U(e, "href")),
			type: U(e, "media-type")
		});
	}
	let m = u.get("header")?.path || [...u.values()].find((e) => e.type === "application/xml" && /(?:^|\/)header\.xml$/.test(e.path))?.path || "Contents/header.xml", _ = a(m), v = new Map(V(_, "fontface").map((e) => [U(e, "lang"), lt(B(e, "font"), (e) => U(e, "face"))])), y = /* @__PURE__ */ new Map();
	for (let e of V(_, "font")) {
		let t = U(e, "face"), n = U(H(e, "substFont"), "face");
		n && y.set(t, [.../* @__PURE__ */ new Set([...y.get(t) || [], n])].slice(0, 16));
	}
	let b = lt(V(_, "borderFill"), (e) => {
		let t = {}, n = (e) => {
			let t = parseFloat(U(e, "width"));
			return Number.isFinite(t) && t > 0 ? Math.min(t, 12 * 25.4 / 72) : .1;
		}, r = (e) => ({
			style: ee[U(e, "type")] || "single",
			size: Math.max(2, Math.round(n(e) * 72 / 25.4 * 8)),
			color: q(U(e, "color"))
		});
		for (let n of [
			"left",
			"right",
			"top",
			"bottom"
		]) {
			let i = H(e, n + "Border");
			i && (t[n] = r(i));
		}
		let i = H(e, "diagonal");
		i && U(i, "type", "NONE") !== "NONE" && (U(H(e, "slash"), "type", "NONE") !== "NONE" && (t.tr2bl = r(i)), U(H(e, "backSlash"), "type", "NONE") !== "NONE" && (t.tl2br = r(i))), t.fill = q(U(H(e, "winBrush"), "faceColor"));
		let a = H(e, "gradation");
		return a && (t.gradient = {
			type: U(a, "type", "LINEAR"),
			angle: W(a, "angle"),
			centerX: W(a, "centerX", 50),
			centerY: W(a, "centerY", 50),
			blur: W(a, "step", 100),
			center: W(a, "stepCenter", 50),
			colors: B(a, "color").map((e) => q(U(e, "value")) || "000000"),
			positions: []
		}, t.fill ||= t.gradient.colors[0]), H(e, "imgBrush") && (t.pictureFill = U(H(H(e, "imgBrush"), "img"), "binaryItemIDRef") || !0), t;
	}), C = lt(V(_, "charPr"), (e) => {
		let t = H(e, "fontRef"), n = W(e, "height", 1e3), r = H(e, "underline"), i = H(e, "strikeout");
		return {
			font: v.get("LATIN")?.[W(t, "latin")],
			eastAsia: v.get("HANGUL")?.[W(t, "hangul")],
			size: n,
			bold: !!H(e, "bold"),
			italic: !!H(e, "italic"),
			underline: U(r, "type") === "BOTTOM" ? S[U(r, "shape")] || "single" : !1,
			underlineColor: q(U(r, "color")),
			strike: !!i && U(i, "shape") !== "NONE" || U(r, "type") === "CENTER",
			doubleStrike: U(i, "shape") === "DOUBLE_SLIM",
			vert: H(e, "supscript") ? "superscript" : H(e, "subscript") ? "subscript" : null,
			outline: !!H(e, "outline") && U(H(e, "outline"), "type") !== "NONE",
			shadow: !!H(e, "shadow") && U(H(e, "shadow"), "type") !== "NONE",
			emboss: !!H(e, "emboss"),
			imprint: !!H(e, "engrave"),
			color: q(U(e, "textColor")),
			shade: q(U(e, "shadeColor")),
			scale: W(H(e, "ratio"), "hangul", 100),
			spacing: W(H(e, "spacing"), "hangul") * n / 100,
			position: W(H(e, "offset"), "hangul") * n / 100,
			relativeSize: W(H(e, "relSz"), "hangul", 100),
			kerning: K(e, "useKerning"),
			emphasis: re(U(e, "symMark", "NONE")),
			border: b[W(e, "borderFillIDRef")]
		};
	}), w = lt(V(_, "tabPr"), (e) => V(e, "tabItem").map((e) => ({
		pos: U(e, "unit") === "HWPUNIT" ? W(e, "pos") : te(W(e, "pos")),
		align: at(e, "type", ot, "left"),
		leader: ce(U(e, "leader", "NONE"))
	}))), ne = lt(V(_, "paraPr"), (e) => {
		let t = H(e, "margin"), n = H(e, "lineSpacing"), r = H(e, "breakSetting"), i = H(e, "heading");
		return {
			align: {
				JUSTIFY: "both",
				LEFT: "left",
				RIGHT: "right",
				CENTER: "center",
				DISTRIBUTE: "distribute",
				DISTRIBUTE_SPACE: "distribute"
			}[U(H(e, "align"), "horizontal")],
			left: W(H(t, "left"), "value"),
			right: W(H(t, "right"), "value"),
			indent: W(H(t, "intent"), "value"),
			before: W(H(t, "prev"), "value"),
			after: W(H(t, "next"), "value"),
			line: W(n, "value"),
			lineType: {
				PERCENT: 0,
				FIXED: 1,
				BETWEEN_LINES: 2,
				AT_LEAST: 3
			}[U(n, "type")] || 0,
			keepNext: K(r, "keepWithNext"),
			keepLines: K(r, "keepLines"),
			widow: K(r, "widowOrphan"),
			pageBreak: K(r, "pageBreakBefore"),
			border: b[W(H(e, "border"), "borderFillIDRef")],
			borderOffset: Object.fromEntries([
				"left",
				"right",
				"top",
				"bottom"
			].map((t) => [t, W(H(e, "border"), "offset" + t[0].toUpperCase() + t.slice(1))])),
			autoSpaceLatin: K(H(e, "autoSpacing"), "eAsianEng"),
			autoSpaceNumber: K(H(e, "autoSpacing"), "eAsianNum"),
			snapToGrid: U(e, "snapToGrid") === "" ? void 0 : K(e, "snapToGrid"),
			suppressLineNumbers: K(e, "suppressLineNumbers"),
			tabs: w[W(e, "tabPrIDRef")],
			heading: {
				OUTLINE: 1,
				NUMBER: 2,
				BULLET: 3
			}[U(i, "type")] || 0,
			numbering: W(i, "idRef"),
			level: Math.max(0, W(i, "level") || 0)
		};
	}), ie = lt(V(_, "style"), (e) => ({
		name: U(e, "name"),
		type: U(e, "type") === "CHAR" ? "character" : "paragraph",
		para: W(e, "paraPrIDRef"),
		char: W(e, "charPrIDRef")
	})), ue = {}, E = x;
	for (let e of V(_, "numbering")) ue[`n${W(e, "id")}`] = B(e, "paraHead").slice(0, 9).map((t, n) => ({
		level: n,
		start: Math.max(1, W(t, "start", W(e, "start", 1))),
		format: E[U(t, "numFormat")] || "decimal",
		text: t.textContent,
		align: at(t, "align", st, "left"),
		char: W(t, "charPrIDRef")
	}));
	for (let e of V(_, "bullet")) ue[`b${W(e, "id")}`] = Array.from({ length: 7 }, (t, n) => ({
		level: n,
		start: 1,
		format: "bullet",
		text: de(U(e, "char", "•"))
	}));
	let D = /* @__PURE__ */ new Map(), O = {
		sections: [],
		chars: C,
		paras: ne,
		styles: ie,
		warnings: n,
		images: D,
		listDefinitions: ue,
		fontFallbacks: y
	}, fe = 0, pe = 0, me = [];
	function k(e) {
		let r = u.get(e);
		if (!r?.path || !t.has(r.path)) return null;
		if (!D.has(r.path)) try {
			D.set(r.path, p(t.read(r.path), r.path.split(".").pop(), r.type));
		} catch (e) {
			if (!(e instanceof d)) throw e;
			n.add("An embedded picture could not be read."), D.set(r.path, null);
		}
		return D.get(r.path);
	}
	function he(e, t, r) {
		let i = H(e, "img"), a = k(U(i, "binaryItemIDRef"));
		return a ? (/^(TOTAL|)$/.test(U(e, "mode", "TOTAL")) || n.add("Tiled and centered picture fills are stretched over their shape."), {
			kind: "image",
			image: a,
			width: t,
			height: r,
			alt: "Picture fill",
			effects: {},
			adjustments: {
				brightness: W(i, "bright"),
				contrast: W(i, "contrast"),
				effect: U(i, "effect", "REAL_PIC"),
				transparency: W(i, "alpha")
			}
		}) : (n.add("A picture fill refers to a missing picture; its base color is used."), null);
	}
	function ge(e, t) {
		let n = H(t, "winBrush"), r = H(t, "gradation"), i = H(t, "imgBrush");
		e.fill = q(U(n, "faceColor")), U(n, "hatchStyle", "NONE") !== "NONE" && e.fill && (e.hatch = { color: q(U(n, "hatchColor")) || "000000" }), r && (e.gradient = {
			type: U(r, "type", "LINEAR"),
			angle: W(r, "angle"),
			centerX: W(r, "centerX", 50),
			centerY: W(r, "centerY", 50),
			blur: W(r, "step", 255),
			center: W(r, "stepCenter", 50),
			colors: B(r, "color").map((e) => q(U(e, "value"))).filter(Boolean),
			positions: []
		}, e.fill ||= e.gradient.colors[0]), i && (e.pictureFill = he(i, e.width, e.height));
	}
	let _e = /* @__PURE__ */ new Map();
	function ye(e) {
		let r = u.get(e);
		if (!r?.path || !t.has(r.path)) return null;
		if (!_e.has(r.path)) try {
			let e = Ne(t.read(r.path));
			_e.set(r.path, e ? p(e) : null);
		} catch (e) {
			if (!(e instanceof d)) throw e;
			n.add("An embedded object could not be read."), _e.set(r.path, null);
		}
		return _e.get(r.path);
	}
	let A = new Map(V(_, "trackChangeAuthor").map((e) => [U(e, "id"), U(e, "name")])), Te = new Map(V(_, "trackChange").map((e) => [U(e, "id"), {
		author: A.get(U(e, "authorID")) || "",
		date: U(e, "date")
	}])), Ee = H(l, "metadata");
	O.metadata = Object.fromEntries([
		"title",
		"subject",
		"creator",
		"description",
		"language"
	].map((e) => [e, H(Ee, e)?.textContent || ""]));
	for (let e of V(Ee, "meta")) {
		let t = {
			title: "title",
			subject: "subject",
			creator: "creator",
			description: "description",
			keyword: "keywords",
			keywords: "keywords",
			lastsaveby: "lastModifiedBy"
		}[U(e, "name").toLowerCase()];
		t && (O.metadata[t] = e.textContent || (U(e, "content") === "text" ? "" : U(e, "content")));
	}
	function j(e, t) {
		let n = {
			...t,
			headers: [],
			footers: [],
			nested: !0
		};
		return B(e, "p").map((e) => N(e, n));
	}
	function De(e, t) {
		let r = B(e, "caption")[0];
		if (!r) return {
			before: [],
			after: [],
			side: null
		};
		let i = U(r, "side", "BOTTOM").toUpperCase(), a = {
			kind: "blocks",
			blocks: j(H(r, "subList"), t)
		};
		return (i === "LEFT" || i === "RIGHT") && n.add("Captions beside an object are placed above or below it."), i === "TOP" || i === "LEFT" ? {
			before: [a],
			after: [],
			side: i
		} : {
			before: [],
			after: [a],
			side: i
		};
	}
	function M(e, t, r = {}, i = !1) {
		let a = B(e, "sz")[0], o = B(e, "curSz")[0], s = B(e, "orgSz")[0], c = (n, r) => {
			let i = e.localName === "line", c = i ? W(a, n, W(o, n, W(s, n, r))) : W(a, n) || W(o, n) || W(s, n) || r;
			i && !c && W(s, n) > 0 && !a && (c = W(s, n));
			let l = U(a, n + "RelTo", "ABSOLUTE"), u = t.page;
			if (l !== "ABSOLUTE" && u) {
				let e = n === "width" ? u.width - u.left - u.right : u.height - u.top - u.bottom;
				c = c / 1e4 * (l === "PAPER" ? u[n] : l === "COLUMN" && n === "width" ? e / (t.columns || 1) : e);
			}
			return c > 0 || i && c === 0 ? c : void 0;
		}, l = B(e, "pos")[0], u = B(e, "outMargin")[0], d;
		if (l && !K(l, "treatAsChar")) {
			let t = {
				PAPER: "page",
				PAGE: "margin",
				COLUMN: "column",
				PARA: "column"
			}, r = {
				PAPER: "page",
				PAGE: "margin",
				PARA: "paragraph"
			}, i = U(e, "textWrap");
			d = {
				h: t[U(l, "horzRelTo")] || "column",
				v: r[U(l, "vertRelTo")] || "paragraph",
				x: G(l, "horzOffset"),
				y: G(l, "vertOffset"),
				hAlign: U(l, "horzAlign", "LEFT").toLowerCase(),
				vAlign: U(l, "vertAlign", "TOP").toLowerCase(),
				wrap: i === "SQUARE" || i === "TIGHT" || i === "THROUGH" ? "square" : i === "TOP_AND_BOTTOM" ? "topAndBottom" : "none",
				wrapText: {
					LEFT_ONLY: "left",
					RIGHT_ONLY: "right",
					LARGEST_ONLY: "largest"
				}[U(e, "textFlow")] || "bothSides",
				behind: i === "BEHIND_TEXT",
				margins: it(u),
				overlap: U(l, "allowOverlap", "1") !== "0",
				inCell: U(l, "flowWithText", "1") !== "0",
				zOrder: W(e, "zOrder")
			}, (i === "TIGHT" || i === "THROUGH") && n.add("Contour wrapping is approximated with rectangular wrapping.");
		}
		let f = {
			width: c("width", r.width ?? 14400),
			height: c("height", r.height ?? 14400),
			layout: d,
			alt: B(e, "shapeComment")[0]?.textContent || "",
			rotation: W(B(e, "rotationInfo")[0], "angle"),
			flipH: K(B(e, "flip")[0], "horizontal"),
			flipV: K(B(e, "flip")[0], "vertical"),
			...le(U(e, "href"))
		};
		if (i) {
			let t = B(B(e, "renderingInfo")[0]).filter((e) => [
				"transMatrix",
				"scaMatrix",
				"rotMatrix"
			].includes(e.localName));
			if (t.length) {
				let e = ve(t.map((e) => Array.from({ length: 6 }, (t, n) => W(e, `e${n + 1}`, +(n === 0 || n === 4)))));
				Object.assign(f, be(e, W(s, "width", f.width), W(s, "height", f.height), n));
			} else {
				let t = B(e, "offset")[0];
				Object.assign(f, {
					x: G(t, "x"),
					y: G(t, "y")
				});
			}
			delete f.layout;
		}
		return f;
	}
	function N(e, t) {
		let n = {
			kind: "p",
			para: W(e, "paraPrIDRef"),
			style: W(e, "styleIDRef"),
			pageBreak: K(e, "pageBreak"),
			columnBreak: K(e, "columnBreak"),
			runs: []
		}, r = B(B(e, "linesegarray")[0], "lineseg");
		t.nested || (n.sourceLinePositions = r.map((e) => W(e, "vertpos")));
		for (let r of B(e, "run")) for (let e of B(r)) n.runs.push(...Ae(e, W(r, "charPrIDRef"), t));
		if (ne[n.para]?.lineType === 0 && r.length && n.runs.every((e) => [
			"text",
			"fieldStart",
			"fieldEnd",
			"bookmark",
			"field",
			"ruby",
			"pageHiding",
			"highlight"
		].includes(e.kind))) {
			let e = r.map((e) => W(e, "vertsize") + W(e, "spacing")).filter((e) => e > 0 && e <= 1e6);
			e.length && (n.lineHeight = e.reduce((e, t) => Math.max(e, t), 0));
		}
		let i = null;
		return n.runs = n.runs.filter((e) => e.kind === "highlight" ? (i = e.color, !1) : (i && Oe(e, i), !0)), se(n.runs), n;
	}
	function Oe(e, t, n = 0) {
		c(n <= s.depth), e.kind === "text" && (e.highlight = t);
		for (let r of e.cells || []) for (let e of r.blocks) for (let r of e.runs || []) Oe(r, t, n + 1);
	}
	function ke(e) {
		let t = {};
		for (let r of B(e)) {
			let e = r.localName;
			if (![
				"shadow",
				"glow",
				"softEdge",
				"reflection"
			].includes(e)) continue;
			let i = B(r, "skew")[0], a = B(r, "scale")[0], o = B(r, "alpha")[0], s = B(r, "pos")[0], c = {
				style: U(r, "style"),
				radius: W(r, "radius"),
				transparency: W(r, "alpha"),
				direction: W(r, "direction"),
				distance: W(r, "distance"),
				align: U(r, "alignStyle", "CENTER"),
				rotate: K(r, "rotationStyle"),
				skewX: W(i, "x"),
				skewY: W(i, "y"),
				scaleX: W(a, "x", 1),
				scaleY: W(a, "y", 1),
				startAlpha: W(o, "start"),
				endAlpha: W(o, "end", 1),
				startPos: W(s, "start"),
				endPos: W(s, "end", 1),
				fadeDirection: W(r, "fadeDirection", 90)
			}, l = B(r, "effectsColor")[0], u = B(l, "rgb")[0];
			u ? c.color = {
				value: [
					"r",
					"g",
					"b"
				].map((e) => Math.max(0, Math.min(255, Math.round(W(u, e)))).toString(16).padStart(2, "0")).join(""),
				transforms: B(l, "effect").map((e) => ({
					name: U(e, "type").toLowerCase().replace(/_([a-z])/g, (e, t) => t.toUpperCase()),
					value: W(e, "value")
				}))
			} : l && n.add("A picture effect color uses an unsupported color space."), t[e] = c;
		}
		return t;
	}
	function Ae(e, r, a, o = !1) {
		let l = (e) => [{
			kind: "text",
			text: de(String(e).replace(/\r\n?/g, "\n")),
			char: r
		}];
		switch (e.localName) {
			case "t": return [...e.childNodes].flatMap((e) => e.nodeType === 3 || e.nodeType === 4 ? l(e.textContent) : e.nodeType === 1 ? Ae(e, r, a) : []);
			case "lineBreak": return l("\n");
			case "tab": return l("	");
			case "nbSpace": return l("\xA0");
			case "fwSpace": return l(" ");
			case "hyphen": return l("­");
			case "secPr": {
				let t = H(e, "pagePr"), n = H(t, "margin");
				if (t) {
					let e = W(t, "width"), r = W(t, "height");
					U(t, "landscape") === "NARROWLY" && ([e, r] = [r, e]), a.page = {
						width: e,
						height: r,
						...it(n),
						top: W(n, "top") + W(n, "header"),
						bottom: W(n, "bottom") + W(n, "footer"),
						header: W(n, "top"),
						footer: W(n, "bottom"),
						gutter: W(n, "gutter")
					};
				}
				let r = H(e, "startNum"), i = H(e, "visibility");
				a.pageStart = W(r, "page"), a.breakType = {
					EVEN: "evenPage",
					ODD: "oddPage"
				}[U(r, "pageStartsOn")], a.hideFirstHeader = K(i, "hideFirstHeader"), a.hideFirstFooter = K(i, "hideFirstFooter"), a.hideFirstPageNum = K(i, "hideFirstPageNum"), a.direction = T(U(e, "textDirection")), a.defaultTab = U(e, "tabStopUnit") === "HWPUNIT" && U(e, "tabStopVal") !== "" ? W(e, "tabStopVal") : te(W(e, "tabStop"));
				for (let t of ["footNote", "endNote"]) {
					let n = H(e, t + "Pr");
					if (!n) continue;
					let r = H(n, "numbering");
					a[t] = {
						format: E[U(H(n, "autoNumFormat"), "type")] || "decimal",
						start: W(r, "newNum", 1),
						restart: {
							CONTINUOUS: "continuous",
							ON_SECTION: "eachSect",
							ON_PAGE: "eachPage"
						}[U(r, "type")] || "continuous"
					};
				}
				let o = H(e, "lineNumberShape"), s = W(o, "restartType");
				s && U(i, "showLineNumber", "1") !== "0" && (a.lineNumbers = {
					restart: [
						"continuous",
						"continuous",
						"newPage",
						"newSection"
					][s] || "continuous",
					countBy: Math.max(1, W(o, "countBy", 1)),
					distance: W(o, "distance"),
					start: Math.max(1, W(o, "startNumber", 1))
				});
				let c = V(e, "pageBorderFill"), l = c.find((e) => U(e, "type", "BOTH") === "BOTH") || c[0];
				l && b[W(l, "borderFillIDRef")] && (a.pageBorder = {
					border: b[W(l, "borderFillIDRef")],
					offset: it(H(l, "offset")),
					fromText: U(l, "textBorder", "PAPER") !== "PAPER"
				});
				for (let t of B(e, "masterPage")) me.push({
					section: a,
					id: U(t, "idRef")
				});
				return [];
			}
			case "ctrl": return B(e).flatMap((e) => Ae(e, r, a));
			case "fieldBegin": {
				let t = V(e, "stringParam").find((e) => U(e, "name") === "Command")?.textContent || "", i = U(e, "id"), o = U(e, "type");
				if (o === "HYPERLINK") {
					let e = le(t);
					if (e.href || e.anchor) return [{
						kind: "fieldStart",
						id: i,
						...e
					}];
				}
				if (o === "BOOKMARK") return [{
					kind: "fieldStart",
					id: i,
					bookmark: U(e, "name") || t
				}];
				if (o === "CLICK_HERE") return [{
					kind: "fieldStart",
					id: i,
					char: r,
					placeholder: (V(e, "stringParam").find((e) => U(e, "name") === "Direction")?.textContent || ae(t)).trim()
				}];
				if (o === "FORMULA") return n.add("Table formulas are imported as their last calculated values."), [{
					kind: "fieldStart",
					id: i
				}];
				if ([
					"DATE",
					"DOCDATE",
					"PATH",
					"USER_INFO",
					"SUMMARY",
					"MAILMERGE",
					"CROSSREF",
					"TABLEOFCONTENTS",
					"PRIVATE_INFO_SECURITY"
				].includes(o)) return n.add("Date, path, cross-reference and similar fields are imported as their displayed text."), [{
					kind: "fieldStart",
					id: i
				}];
				if (o === "MEMO") {
					let t = H(e, "subList");
					if (t) {
						let n = new Map(V(e, "stringParam").map((e) => [U(e, "name"), e.textContent]));
						return [{
							kind: "fieldStart",
							id: i,
							comment: {
								author: n.get("Author") || "",
								date: n.get("CreateDateTime") || n.get("Date") || "",
								blocks: j(t, a)
							}
						}];
					}
				}
				return n.add("Some fields or internal hyperlinks were converted to plain text."), [{
					kind: "fieldStart",
					id: i
				}];
			}
			case "fieldEnd": return [{
				kind: "fieldEnd",
				id: U(e, "beginIDRef")
			}];
			case "bookmark": return [{
				kind: "bookmark",
				name: U(e, "name")
			}];
			case "insertBegin":
			case "deleteBegin": return [{
				kind: "revisionStart",
				id: U(e, "Id"),
				revision: {
					type: e.localName === "insertBegin" ? "ins" : "del",
					...Te.get(U(e, "TcId"))
				}
			}];
			case "insertEnd":
			case "deleteEnd": return [{
				kind: "revisionEnd",
				id: U(e, "Id")
			}];
			case "colPr": return a.columns = W(e, "colCount", 1), a.columnGap = W(e, "sameGap", 3600), a.nested && a.columns > 1 && n.add("Columns inside tables or text boxes are simplified."), a.columnSizes = B(e, "colSz").map((e) => ({
				width: W(e, "width"),
				gap: W(e, "gap")
			})), a.columnSeparator = !!H(e, "colLine") && U(H(e, "colLine"), "type") !== "NONE", a.columns > 1 && U(e, "type", "NEWSPAPER") !== "NEWSPAPER" && n.add("Balanced or parallel columns may paginate differently."), [];
			case "pageNum": return a.pageNumber = {
				position: U(e, "pos"),
				format: E[U(e, "formatType")] || "decimal",
				prefix: U(e, "sideChar"),
				suffix: U(e, "sideChar"),
				char: r
			}, [];
			case "newNum": return U(e, "numType") === "PAGE" ? a.pageStart = W(e, "num", 1) : n.add("Some counter restarts are not preserved."), [];
			case "pageNumCtrl": return a.breakType = {
				EVEN: "evenPage",
				ODD: "oddPage"
			}[U(e, "pageStartsOn")], [];
			case "pageHiding": return [{
				kind: "pageHiding",
				hideFirstHeader: K(e, "hideHeader"),
				hideFirstFooter: K(e, "hideFooter"),
				hideFirstPageNum: K(e, "hidePageNum")
			}];
			case "header":
			case "footer": {
				let t = U(e, "applyPageType");
				return a[e.localName === "header" ? "headers" : "footers"].push({
					type: t === "EVEN" ? "even" : t === "ODD" ? "odd" : "default",
					blocks: j(H(e, "subList"), a)
				}), [];
			}
			case "footNote":
			case "endNote": return [{
				kind: "note",
				end: e.localName === "endNote",
				blocks: j(H(e, "subList"), a)
			}];
			case "tbl": {
				let t = W(e, "rowCnt"), r = W(e, "colCnt");
				c(Number.isInteger(t) && Number.isInteger(r) && t > 0 && r > 0), c(t * r <= s.cells, i), fe += t * r, c(fe <= s.documentCells, i);
				let o = B(e, "pos")[0], l = {
					kind: "table",
					rows: t,
					cols: r,
					border: b[W(e, "borderFillIDRef")],
					padding: it(B(e, "inMargin")[0]),
					repeatHeader: K(e, "repeatHeader"),
					cellSpacing: W(e, "cellSpacing"),
					cantSplit: U(e, "pageBreak") === "NONE",
					align: at(o, "horzAlign", st, "left"),
					cells: []
				};
				for (let t of B(e, "tr")) for (let e of B(t, "tc")) {
					let t = B(e, "cellAddr")[0], n = B(e, "cellSpan")[0], r = B(e, "cellSz")[0], i = B(e, "subList")[0], o = b[W(e, "borderFillIDRef")], s = {
						col: W(t, "colAddr"),
						row: W(t, "rowAddr"),
						colSpan: W(n, "colSpan", 1),
						rowSpan: W(n, "rowSpan", 1),
						width: W(r, "width"),
						height: W(r, "height"),
						header: K(e, "header"),
						padding: K(e, "hasMargin") ? it(B(e, "cellMargin")[0]) : void 0,
						align: at(i, "vertAlign", ct, "top"),
						direction: T(U(i, "textDirection")),
						border: o,
						blocks: j(i, a)
					};
					if (typeof o?.pictureFill == "string") {
						let e = k(o.pictureFill);
						e && (s.pictureFill = {
							kind: "image",
							image: e,
							width: s.width,
							height: s.height,
							alt: "Cell background",
							effects: {},
							adjustments: {}
						});
					}
					l.cells.push(s);
				}
				let u = B(e, "caption")[0];
				return u && (l.caption = j(H(u, "subList"), a), l.captionSide = U(u, "side", "BOTTOM").toUpperCase(), /^(LEFT|RIGHT)$/.test(l.captionSide) && n.add("Captions beside an object are placed above or below it.")), [l];
			}
			case "pic": {
				let r = B(e, "img")[0], i = U(r, "binaryItemIDRef"), s = u.get(i), c = De(e, a), d = s?.path && t.has(s.path) ? k(i) : null;
				if (!d) {
					(!s?.path || !t.has(s.path)) && n.add("An external or missing picture could not be imported.");
					let r = l(`[Missing picture${B(e, "shapeComment")[0]?.textContent ? ": " + B(e, "shapeComment")[0].textContent : ""}]`);
					return o && Object.assign(r[0], M(e, a, {}, !0)), [
						...c.before,
						...r,
						...c.after
					];
				}
				let f = B(e, "imgDim")[0], p = B(e, "imgClip")[0], m = {
					width: W(f, "dimwidth") || (d.dimensions?.width || 0) * 75,
					height: W(f, "dimheight") || (d.dimensions?.height || 0) * 75
				}, _ = h(p && {
					left: G(p, "left"),
					top: G(p, "top"),
					right: U(p, "right") === "" ? m.width : G(p, "right"),
					bottom: U(p, "bottom") === "" ? m.height : G(p, "bottom")
				}, m, n), v = B(e, "lineShape")[0], y = {
					kind: "image",
					image: d,
					...M(e, a, {
						width: 0,
						height: 0
					}, o),
					crop: _,
					adjustments: {
						brightness: W(r, "bright"),
						contrast: W(r, "contrast"),
						effect: U(r, "effect", "REAL_PIC"),
						transparency: W(r, "alpha")
					},
					line: v ? {
						color: q(U(v, "color")),
						width: W(v, "width"),
						style: U(v, "style", "SOLID"),
						transparency: W(v, "alpha")
					} : null,
					effects: ke(B(e, "effects")[0])
				};
				return Object.assign(y, g(y)), B(B(e, "effects")[0]).length && n.add("Advanced picture effects (shadow, glow, soft edges and reflection) may differ in the editor."), [
					...c.before,
					y,
					...c.after
				];
			}
			case "rect":
			case "ellipse":
			case "line":
			case "polygon":
			case "arc":
			case "curve":
			case "connectLine": try {
				let t = M(e, a, {}, o), r = B(e, "lineShape")[0], i = B(e, "fillBrush")[0], s = B(e, "drawText")[0], l = {
					kind: "shape",
					shape: e.localName === "rect" && W(e, "ratio") ? "roundRect" : e.localName,
					...t,
					line: {
						color: q(U(r, "color")) || "000000",
						width: W(r, "width", 33),
						style: U(r, "style", "SOLID"),
						cap: U(r, "endCap", "FLAT"),
						head: U(r, "headStyle"),
						tail: U(r, "tailStyle"),
						headSize: U(r, "headSz"),
						tailSize: U(r, "tailSz"),
						headFill: U(r, "headfill") === "" || K(r, "headfill"),
						tailFill: U(r, "tailfill") === "" || K(r, "tailfill")
					},
					blocks: s ? j(H(s, "subList"), a) : [],
					padding: it(H(s, "textMargin")),
					textAlign: U(H(s, "subList"), "vertAlign", "TOP").toLowerCase()
				};
				ge(l, i), l.shape === "roundRect" && (l.roundness = W(e, "ratio"));
				let u = B(e, "shadow")[0];
				u && U(u, "type", "NONE") !== "NONE" && (l.shadow = {
					color: q(U(u, "color")) || "808080",
					x: G(u, "offsetX"),
					y: G(u, "offsetY"),
					transparency: W(u, "alpha") / 100
				});
				let d = B(e, "orgSz")[0];
				l.coordWidth = W(d, "width") || t.width, l.coordHeight = W(d, "height") || t.height;
				let f = (t) => {
					let n = H(e, t);
					return {
						x: G(n, "x"),
						y: G(n, "y")
					};
				};
				if (e.localName === "polygon" && (l.points = B(e, "pt").map((e) => ({
					x: W(e, "x"),
					y: W(e, "y")
				}))), e.localName === "arc") {
					let t = U(e, "type", "NORMAL").toUpperCase();
					l.shape = "custom", l.path = xe(t, f("center"), f("ax1"), f("ax2")), t !== "PIE" && t !== "CHORD" && (l.fill = null, delete l.gradient, delete l.pictureFill);
				}
				if (e.localName === "curve") {
					let t = B(e, "seg");
					c(t.length > 0, "A Hanword curve has no segments.");
					let { path: r, closed: i } = Se([{
						x: G(t[0], "x1"),
						y: G(t[0], "y1")
					}, ...t.map((e) => ({
						x: G(e, "x2"),
						y: G(e, "y2")
					}))], t.map((e) => U(e, "type", "CURVE").toUpperCase()));
					l.shape = "custom", l.path = r, i || (l.fill = null, delete l.gradient, delete l.pictureFill), n.add("Curves are smoothed through their points; Hanword’s exact curvature can differ.");
				}
				if (e.localName === "connectLine" && (l.shape = "custom", l.path = [{
					kind: "move",
					...f("startPt")
				}, {
					kind: "line",
					...f("endPt")
				}], l.fill = null, /^STRAIGHT/i.test(U(e, "type", "STRAIGHT_NOARROW")) || n.add("Bent and curved connectors are drawn as straight lines.")), e.localName === "line") {
					let t = H(e, "startPt"), n = H(e, "endPt");
					l.flipV = W(n, "y") < W(t, "y") !== l.flipV, l.flipH = W(n, "x") < W(t, "x") !== l.flipH;
				}
				let p = De(e, a);
				return [
					...p.before,
					l,
					...p.after
				];
			} catch (e) {
				if (!(e instanceof d)) throw e;
				return n.add("A drawing with an invalid geometry was left out."), [];
			}
			case "equation": return [{
				kind: "equation",
				text: H(e, "script")?.textContent || "",
				size: W(e, "baseUnit", 1e3),
				color: q(U(e, "textColor")),
				char: r
			}];
			case "dutmal": return [{
				kind: "ruby",
				text: H(e, "mainText")?.textContent || "",
				ruby: H(e, "subText")?.textContent || "",
				below: U(e, "posType") === "BOTTOM",
				char: r
			}];
			case "compose": return n.add("Overlapping characters are imported as text."), l(U(e, "composeText") || U(e, "char"));
			case "titleMark": return [];
			case "markpenBegin": return [{
				kind: "highlight",
				color: q(U(e, "color")) || "FFFF00"
			}];
			case "markpenEnd": return [{
				kind: "highlight",
				color: null
			}];
			case "hiddenComment": {
				let t = j(H(e, "subList"), a);
				if (!oe(t)) return [];
				n.add("Hidden comments are imported as comments.");
				let r = `hidden${++pe}`;
				return [{
					kind: "fieldStart",
					id: r,
					comment: {
						author: "",
						date: "",
						blocks: t
					}
				}, {
					kind: "fieldEnd",
					id: r
				}];
			}
			case "checkBtn":
			case "radioBtn":
			case "button":
			case "btn":
			case "edit":
			case "comboBox":
			case "listBox": return n.add("Form controls are imported as their visible text and selection state."), l((e.localName === "checkBtn" ? U(e, "value") === "CHECKED" ? "☑ " : "☐ " : e.localName === "radioBtn" ? U(e, "value") === "CHECKED" ? "◉ " : "○ " : "") + (H(e, "text")?.textContent || U(e, "caption") || U(e, "text") || U(e, "name")));
			case "textart": {
				let t = M(e, a, {}, o), i = H(e, "textartPr"), s = B(e, "fillBrush")[0], c = Ce(U(e, "text")), l = U(i, "fontStyle", ""), u = U(i, "fontName") || void 0, d = W(i, "lineSpacing", 120), f = {
					font: u,
					eastAsia: u,
					bold: /진하게|bold/i.test(l),
					italic: /기울임|italic/i.test(l),
					color: q(U(H(s, "winBrush"), "faceColor")) || "000000",
					relativeSize: 100,
					scale: 100,
					spacing: 0,
					position: 0
				}, p = at(i, "align", st, "center");
				return n.add("Text art is imported as text in a box; its curved outline is not reproduced."), [{
					kind: "shape",
					shape: "rect",
					...t,
					fill: null,
					line: {
						style: "NONE",
						width: 0
					},
					textAlign: "center",
					padding: {
						left: 0,
						right: 0,
						top: 0,
						bottom: 0
					},
					blocks: c.map((e) => {
						let n = we(e, c.length, t.width, t.height, d);
						return {
							kind: "p",
							props: {
								align: p,
								line: Math.round(n * Math.max(50, d) / 100),
								lineType: 1
							},
							runs: [{
								kind: "text",
								text: de(e),
								char: r,
								props: {
									...f,
									size: n
								}
							}]
						};
					})
				}];
			}
			case "ole":
			case "chart": {
				let t = M(e, a, {}, o), r = B(e, "shapeComment")[0]?.textContent?.trim() || "", i = e.localName === "ole" ? ye(U(e, "binaryItemIDRef")) : null;
				if (i) {
					n.add("Embedded objects are imported as the pictures they display.");
					let e = {
						kind: "image",
						image: i,
						...t,
						alt: r,
						adjustments: {},
						effects: {}
					};
					return [Object.assign(e, g(e))];
				}
				n.add("An embedded object or chart has no picture that can be shown; a placeholder names it.");
				let s = l(`[${e.localName === "chart" ? "Chart" : "Embedded object"}${r ? ": " + r.split("\n")[0] : ""}]`);
				return o && Object.assign(s[0], t), s;
			}
			case "video": {
				let t = M(e, a, {}, o), r = B(e, "shapeComment")[0]?.textContent?.trim() || "", i = k(U(e, "imageIDRef"));
				if (i) {
					n.add("Videos are imported as their poster pictures.");
					let e = {
						kind: "image",
						image: i,
						...t,
						alt: `Video${r ? ": " + r : ""}`,
						adjustments: {},
						effects: {}
					};
					return [Object.assign(e, g(e))];
				}
				n.add("A video has no poster picture; a placeholder names it.");
				let s = l(`[Video${r ? ": " + r : ""}]`);
				return o && Object.assign(s[0], t), s;
			}
			case "container": {
				let t = [], i = [];
				function o(e) {
					for (let s of B(e)) {
						if (s.localName === "container") {
							o(s);
							continue;
						}
						if ([
							"pic",
							"tbl",
							"equation",
							"rect",
							"ellipse",
							"line",
							"polygon",
							"curve",
							"arc",
							"connectLine",
							"ole",
							"chart",
							"video",
							"textart"
						].includes(s.localName)) for (let e of Ae(s, r, a, !0)) ["image", "shape"].includes(e.kind) || e.kind === "text" && e.width !== void 0 ? t.push(e) : (i.push(e), n.add("Some unsupported group content follows its drawing in the document flow."));
					}
				}
				o(e);
				let s = De(e, a);
				return [
					...s.before,
					...t.length ? [{
						kind: "group",
						...M(e, a),
						children: t
					}] : [],
					...i,
					...s.after
				];
			}
			case "autoNum": {
				let t = U(e, "numType");
				if (t === "PAGE" || t === "TOTAL_PAGE") return [{
					kind: "field",
					instruction: t === "PAGE" ? "PAGE" : "NUMPAGES",
					text: U(e, "num", "1")
				}];
				if (t === "FOOTNOTE" || t === "ENDNOTE") return [];
				let i = H(e, "autoNumFormat"), a = {
					PICTURE: "Figure",
					TABLE: "Table",
					EQUATION: "Equation"
				}[t], o = U(i, "prefixChar") + Ue(E[U(i, "type")] || "decimal", W(e, "num", 1)) + U(i, "suffixChar");
				return a ? [{
					kind: "field",
					instruction: `SEQ ${a} \\* ARABIC`,
					text: de(o),
					char: r
				}] : (n.add("Some counters are imported as text."), l(o));
			}
			default: {
				let t = V(e, "subList").filter((t) => {
					for (let n = t.parentElement; n && n !== e; n = n.parentElement) if (n.localName === "subList") return !1;
					return !0;
				});
				return t.length ? (n.add("Text boxes are placed in the document flow."), [{
					kind: "blocks",
					blocks: t.flatMap((e) => j(e, a))
				}]) : (n.add("Some fields, drawings, or layout controls are not preserved."), [
					"ole",
					"chart",
					"video",
					"rect",
					"ellipse",
					"line",
					"polygon",
					"curve",
					"arc",
					"textart"
				].includes(e.localName) ? l(`[Unsupported ${e.localName} object]`) : []);
			}
		}
	}
	function je(e) {
		if (!e || !t.has(e)) return !1;
		let n;
		try {
			let r = t.read(e);
			if (r.length > 65536) return !0;
			let i = r[0] === 255 && r[1] === 254 || r.length > 1 && r[1] === 0 && r[0] !== 0;
			n = new TextDecoder(i ? "utf-16le" : "utf-8").decode(r);
		} catch {
			return !0;
		}
		return Me(n).replace(/\bvar\s+\w+\s*=\s*\w+(?:\.\w+)*\s*;?/g, "").replace(/\bfunction\s+\w+\s*\([^)\n]{0,256}\)\s*\{\s{0,256}\}/g, "").trim().length > 0;
	}
	function Me(e) {
		let t = "", n = 0;
		for (; n < e.length;) {
			let r = e.indexOf("/", n);
			if (r < 0) return t + e.slice(n);
			let i = e[r + 1];
			if (i === "*") {
				t += e.slice(n, r);
				let i = e.indexOf("*/", r + 2);
				if (i < 0) return t;
				n = i + 2;
			} else if (i === "/") {
				t += e.slice(n, r);
				let i = e.indexOf("\n", r);
				if (i < 0) return t;
				n = i;
			} else t += e.slice(n, r + 1), n = r + 1;
		}
		return t;
	}
	let P = V(l, "itemref").flatMap((e) => {
		let t = u.get(U(e, "idref"));
		return c(t?.path, "The HWPX reading order references a missing part."), t.path === m ? [] : /javascript/i.test(t.type) || /^Scripts\//i.test(t.path || "") ? (je(t.path) && n.add("Document scripts are not imported."), []) : U(e, "idref") === "bibliography" && /^Custom\//.test(t.path || "") ? (n.add("Bibliography database records are not imported; visible citations remain in the document."), []) : [t.path];
	});
	c(P.length > 0 && P.length <= 1e3 && new Set(P).size === P.length, "This HWPX file has no valid section reading order.");
	for (let e of P) {
		let t = a(e);
		c(["sec", "section"].includes(t.localName), "The HWPX reading order contains an invalid section.");
		let n = {
			blocks: [],
			headers: [],
			footers: [],
			counters: {}
		};
		O.sections.push(n);
		for (let e of B(t, "p")) {
			let t = B(e, "run").flatMap((e) => B(e).flatMap((e) => e.localName === "ctrl" ? B(e) : [e]));
			n.blocks.length && t.some((e) => e.localName === "colPr") && (n = {
				...n,
				blocks: [],
				headers: [],
				footers: [],
				pageStart: 0,
				hideFirstHeader: !1,
				hideFirstFooter: !1,
				hideFirstPageNum: !1,
				breakType: "continuous"
			}, O.sections.push(n), c(O.sections.length <= 1e3)), n.blocks.push(N(e, n));
		}
		c(n.blocks.length > 0);
	}
	c(W(_, "secCnt", P.length) === P.length, "The HWPX document has missing body sections.");
	let F = /* @__PURE__ */ new Map();
	for (let { section: e, id: r } of me.slice(0, 1e3)) {
		let i = u.get(r);
		if (!i?.path || !t.has(i.path)) {
			n.add("A master page could not be found; its background is not preserved.");
			continue;
		}
		if (!F.has(i.path)) {
			let t = a(i.path), r = U(t, "type", "BOTH").toUpperCase(), o = {
				...e,
				headers: [],
				footers: [],
				nested: !0
			}, s = B(H(t, "subList"), "p").map((e) => N(e, o)), c = [], l = {
				inline: !1,
				text: !1
			};
			for (let e of s) for (let t of e.runs) [
				"image",
				"shape",
				"group"
			].includes(t.kind) && t.layout ? c.push({
				...t,
				layout: {
					...t.layout,
					v: t.layout.v === "paragraph" ? "margin" : t.layout.v
				}
			}) : [
				"image",
				"shape",
				"group",
				"table"
			].includes(t.kind) ? l.inline = !0 : t.kind === "text" && t.text.trim() && (l.text = !0);
			(l.inline || l.text) && n.add("Master-page text and inline objects are not preserved; only its anchored pictures and shapes are."), F.set(i.path, {
				type: r,
				anchored: c
			});
		}
		let { type: o, anchored: s } = F.get(i.path);
		if (!s.length) continue;
		if (![
			"BOTH",
			"EVEN",
			"ODD"
		].includes(o)) {
			n.add("A master page applying to one page only is not preserved.");
			continue;
		}
		let c = {
			kind: "p",
			props: {
				line: 1,
				lineType: 1
			},
			runs: s.map((e) => ({ ...e }))
		}, l = o === "EVEN" ? "even" : o === "ODD" ? "odd" : "default", d = e.headers.find((e) => e.type === l);
		d ? d.blocks.unshift(c) : e.headers.push({
			type: l,
			blocks: [c]
		}), l === "default" && e.headers.some((e) => e.type === "even") && e.headers.find((e) => e.type === "even").blocks.unshift({
			...c,
			runs: s.map((e) => ({ ...e }))
		}), n.add("Master-page backgrounds are placed in the page header as anchored drawings.");
	}
	return qe(O), O;
}
//#endregion
//#region src/lib/hwp/xml.js
var J = (e) => String(e ?? "").replace(/[^\u0009\u000A\u000D\u0020-\uD7FF\uE000-\uFFFD\u{10000}-\u{10FFFF}]/gu, "�").replace(/[&<>"']/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&apos;"
})[e]), ht = (e) => Object.assign(Object.create(null), e), gt = ht({
	alpha: "α",
	beta: "β",
	gamma: "γ",
	delta: "δ",
	epsilon: "ε",
	varepsilon: "ϵ",
	zeta: "ζ",
	eta: "η",
	theta: "θ",
	vartheta: "ϑ",
	iota: "ι",
	kappa: "κ",
	lambda: "λ",
	mu: "μ",
	nu: "ν",
	xi: "ξ",
	omicron: "ο",
	pi: "π",
	varpi: "ϖ",
	rho: "ρ",
	sigma: "σ",
	varsigma: "ς",
	tau: "τ",
	upsilon: "υ",
	phi: "φ",
	varphi: "ϕ",
	chi: "χ",
	psi: "ψ",
	omega: "ω",
	times: "×",
	div: "÷",
	cdot: "⋅",
	ast: "∗",
	star: "⋆",
	circ: "∘",
	bullet: "∙",
	pm: "±",
	mp: "∓",
	plusminus: "±",
	minusplus: "∓",
	infinity: "∞",
	inf: "∞",
	partial: "∂",
	nabla: "∇",
	del: "∇",
	degree: "°",
	prime: "′",
	neq: "≠",
	ne: "≠",
	leq: "≤",
	le: "≤",
	geq: "≥",
	ge: "≥",
	ll: "≪",
	gg: "≫",
	equiv: "≡",
	approx: "≈",
	sim: "∼",
	simeq: "≃",
	cong: "≅",
	propto: "∝",
	doteq: "≐",
	in: "∈",
	notin: "∉",
	ni: "∋",
	owns: "∋",
	subset: "⊂",
	supset: "⊃",
	subseteq: "⊆",
	supseteq: "⊇",
	cup: "∪",
	cap: "∩",
	uplus: "⊎",
	sqcup: "⊔",
	sqcap: "⊓",
	emptyset: "∅",
	forall: "∀",
	exists: "∃",
	"!": "!",
	land: "∧",
	lor: "∨",
	wedge: "∧",
	vee: "∨",
	neg: "¬",
	lnot: "¬",
	oplus: "⊕",
	ominus: "⊖",
	otimes: "⊗",
	oslash: "⊘",
	odot: "⊙",
	rightarrow: "→",
	leftarrow: "←",
	leftrightarrow: "↔",
	uparrow: "↑",
	downarrow: "↓",
	updownarrow: "↕",
	to: "→",
	rarrow: "→",
	larrow: "←",
	lrarrow: "↔",
	mapsto: "↦",
	therefore: "∴",
	because: "∵",
	cdots: "⋯",
	ldots: "…",
	vdots: "⋮",
	ddots: "⋱",
	dots: "…",
	angle: "∠",
	measuredangle: "∡",
	triangle: "△",
	square: "□",
	diamond: "◇",
	perp: "⊥",
	parallel: "∥",
	vert: "|",
	rtangle: "⊥",
	vdash: "⊢",
	hleft: "⊣",
	aleph: "ℵ",
	hbar: "ℏ",
	im: "ℑ",
	re: "ℜ",
	ell: "ℓ",
	wp: "℘",
	ohm: "Ω",
	angstrom: "Å",
	liter: "ℓ"
}), _t = ht({
	Gamma: "Γ",
	Delta: "Δ",
	Theta: "Θ",
	Lambda: "Λ",
	Xi: "Ξ",
	Pi: "Π",
	Sigma: "Σ",
	Upsilon: "Υ",
	Phi: "Φ",
	Psi: "Ψ",
	Omega: "Ω",
	Rightarrow: "⇒",
	Leftarrow: "⇐",
	Leftrightarrow: "⇔",
	Uparrow: "⇑",
	Downarrow: "⇓",
	Updownarrow: "⇕"
});
Object.assign(_t, {
	Alpha: "Α",
	Beta: "Β",
	Epsilon: "Ε",
	Zeta: "Ζ",
	Eta: "Η",
	Iota: "Ι",
	Kappa: "Κ",
	Mu: "Μ",
	Nu: "Ν",
	Omicron: "Ο",
	Rho: "Ρ",
	Tau: "Τ",
	Chi: "Χ",
	LARROW: "⇐",
	RARROW: "⇒",
	LRARROW: "⇔",
	UPARROW: "⇑",
	DOWNARROW: "⇓",
	UDARROW: "⇕",
	VERT: "‖"
}), Object.assign(gt, {
	"+-": "±",
	"-+": "∓",
	"!=": "≠",
	"<=": "≤",
	">=": "≥",
	"==": "≡",
	"<<": "≪",
	">>": "≫",
	"<<<": "⋘",
	">>>": "⋙",
	"->": "→",
	"<-": "←",
	"<->": "↔",
	"=>": "⇒",
	"<=>": "⇔",
	divide: "÷",
	bigcirc: "○",
	identical: "≡",
	exist: "∃",
	image: "ℑ",
	reimage: "ℜ",
	imag: "ℑ",
	asymp: "≍",
	iso: "≃",
	xor: "⊻",
	dagger: "†",
	ddagger: "‡",
	imath: "ı",
	jmath: "ȷ",
	udarrow: "↕",
	nwarrow: "↖",
	searrow: "↘",
	nearrow: "↗",
	swarrow: "↙",
	hookleft: "↩",
	hookright: "↪",
	sqsubset: "⊏",
	sqsupset: "⊐",
	sqsubseteq: "⊑",
	sqsupseteq: "⊒",
	lll: "⋘",
	prec: "≺",
	succ: "≻",
	top: "⊤",
	bot: "⊥",
	models: "⊨",
	msangle: "∡",
	sangle: "∢",
	centigrade: "℃",
	fahrenheit: "℉"
});
var vt = ht({
	sum: "∑",
	prod: "∏",
	coproduct: "∐",
	coprod: "∐",
	int: "∫",
	oint: "∮",
	dint: "∬",
	tint: "∭",
	odint: "∯",
	otint: "∰",
	bigcup: "⋃",
	bigcap: "⋂",
	bigsqcup: "⨆",
	bigvee: "⋁",
	bigwedge: "⋀"
}), yt = ht({
	acute: "́",
	grave: "̀",
	dot: "̇",
	ddot: "̈",
	hat: "̂",
	check: "̌",
	tilde: "̃",
	vec: "⃗",
	dyad: "⃡",
	arch: "͡"
}), bt = new Set("sin cos tan cot sec csc cosec sinh cosh tanh coth arcsin arccos arctan asin acos atan log ln lg exp det gcd lcm max min mod arg deg".split(" ")), xt = new Set("ladder sladder longdiv bigg scale color underbrace overbrace atopwith lcol rcol col lsub lsup rel buildrel".split(" ")), St = new Set("sqrt root of left right matrix pmatrix bmatrix dmatrix cases pile lpile rpile eqalign lim liminf limsup bar overline under underline box binom over atop choose rm it bold".split(" ").concat(Object.keys(vt), Object.keys(yt), [...xt])), Y = (e, t) => `<m:${e}>${t}</m:${e}>`, X = (e, t) => `<m:${e} m:val="${J(t)}"/>`, Ct = (e, t, n) => Y("d", Y("dPr", X("begChr", t) + X("endChr", n)) + Y("e", e));
function wt(e, { size: t, color: n } = {}) {
	if (typeof e != "string" || !e.trim() || e.length > 65536) return null;
	let r = [...e.matchAll(/"(?:[^"\\]|\\.)*"|[A-Za-z]+|\d+(?:\.\d+)?|<->|<=>|<<<|>>>|\+-|-\+|!=|<=|>=|==|<<|>>|->|<-|=>|[^\s]/gu)], i = r.map((e) => e[0]);
	if (i.length > 16384) return null;
	let a = 0, o = 0, s = () => i[a]?.toLowerCase(), c = () => {
		throw Error("Unsupported Hanword equation");
	}, l = (e) => {
		let t = i[a++];
		return (!t || e && t.toLowerCase() !== e) && c(), t;
	};
	function u(e, r = "i", i = !1) {
		let a = (n ? `<w:color w:val="${J(n)}"/>` : "") + (t ? `<w:sz w:val="${Math.max(1, Math.min(3276, Math.round(t / 50)))}"/>` : "");
		return Y("r", Y("rPr", i ? "<m:nor/>" : X("sty", r)) + (a ? `<w:rPr>${a}</w:rPr>` : "") + `<m:t xml:space="preserve">${J(e)}</m:t>`);
	}
	let d = (e, t) => u(_t[e] || gt[e.toLowerCase()] || e, bt.has(e.toLowerCase()) ? "p" : t, bt.has(e.toLowerCase()));
	function f(e) {
		let t = {};
		for (; s() === "_" || s() === "^";) {
			let n = l() === "_" ? "sub" : "sup";
			t[n] && c(), t[n] = g(e);
		}
		return t;
	}
	function p(e, t) {
		let { sub: n, sup: r } = f(t);
		return !n && !r ? e : Y(n && r ? "sSubSup" : n ? "sSub" : "sSup", Y("e", e) + (n ? Y("sub", n) : "") + (r ? Y("sup", r) : ""));
	}
	function m(e) {
		l("{");
		let t = _(/* @__PURE__ */ new Set(["}"]), e);
		return l("}"), t;
	}
	function h(e, t) {
		l("{");
		let n = [];
		for (;;) {
			let e = [];
			do
				e.length && l("&"), e.push(_(/* @__PURE__ */ new Set([
					"&",
					"#",
					"}"
				]), t));
			while (s() === "&");
			if (n.push(e), s() !== "#") break;
			l("#");
		}
		l("}");
		let r = Math.max(...n.map((e) => e.length));
		(r > 100 || n.length * r > 4096) && c();
		let i = Y("m", Y("mPr", Y("mcs", Y("mc", Y("mcPr", X("count", r) + X("mcJc", "center"))))) + n.map((e) => Y("mr", Array.from({ length: r }, (t, n) => Y("e", e[n] || "")).join(""))).join(""));
		return e === "pmatrix" && (i = Ct(i, "(", ")")), e === "bmatrix" && (i = Ct(i, "[", "]")), e === "dmatrix" && (i = Ct(i, "|", "|")), e === "cases" && (i = Ct(i, "{", "")), i;
	}
	function g(e) {
		++o > 64 && c();
		let t, n = s();
		if (n === "{") t = m(e);
		else {
			let o = l();
			if (([
				"}",
				"^",
				"_",
				"#",
				"&",
				"right",
				"over",
				"atop",
				"choose",
				"of"
			].includes(n) || xt.has(n)) && c(), n === "sqrt" || n === "root") {
				let r = "";
				n === "root" && (r = g(e), l("of")), t = Y("rad", Y("radPr", X("degHide", +!r)) + Y("deg", r) + Y("e", g(e)));
			} else if (n === "left") {
				let n = ht({
					lbrace: "{",
					rbrace: "}",
					langle: "⟨",
					rangle: "⟩",
					lceil: "⌈",
					rceil: "⌉",
					lfloor: "⌊",
					rfloor: "⌋",
					vert: "|",
					".": ""
				}), r = l(), i = _(/* @__PURE__ */ new Set(["right"]), e);
				l("right");
				let a = l();
				t = Ct(i, n[r.toLowerCase()] ?? r, n[a.toLowerCase()] ?? a);
			} else if ([
				"matrix",
				"pmatrix",
				"bmatrix",
				"dmatrix",
				"cases"
			].includes(n)) t = h(n, e);
			else if ([
				"pile",
				"lpile",
				"rpile",
				"eqalign"
			].includes(n)) {
				l("{");
				let r = [];
				do
					r.length && l("#"), r.push(_(/* @__PURE__ */ new Set(["#", "}"]), e, !0));
				while (s() === "#");
				l("}"), t = Y("eqArr", Y("eqArrPr", X("baseJc", n === "lpile" ? "left" : n === "rpile" ? "right" : "center")) + r.map((e) => Y("e", e)).join(""));
			} else if (vt[n]) {
				let { sub: r, sup: o } = f(e), c = a < i.length && ![
					"}",
					"#",
					"&",
					"right"
				].includes(s()) ? p(g(e), e) : "";
				t = Y("nary", Y("naryPr", X("chr", vt[n]) + X("limLoc", n.includes("int") ? "subSup" : "undOvr") + X("subHide", +!r) + X("supHide", +!o)) + Y("sub", r || "") + Y("sup", o || "") + Y("e", c));
			} else if (n === "lim" || n === "liminf" || n === "limsup") {
				let { sub: e, sup: n } = f("p");
				t = u(o, "p", !0), e && (t = Y("limLow", Y("e", t) + Y("lim", e))), n && (t = Y("limUpp", Y("e", t) + Y("lim", n)));
			} else if (yt[n]) t = Y("acc", Y("accPr", X("chr", yt[n])) + Y("e", g(e)));
			else if (n === "bar" || n === "overline" || n === "under" || n === "underline") t = Y("bar", Y("barPr", X("pos", n.startsWith("under") ? "bot" : "top")) + Y("e", g(e)));
			else if (n === "box") t = Y("borderBox", Y("e", g(e)));
			else if (n === "binom") t = Ct(Y("f", Y("fPr", X("type", "noBar")) + Y("num", g(e)) + Y("den", g(e))), "(", ")");
			else if (o.startsWith("\"")) t = u(o.slice(1, -1).replace(/\\(["\\])/g, "$1"), e, !0);
			else if (n === "~" || n === "`") t = u(n === "~" ? " " : " ", e, !0);
			else if (n === "\\") {
				let n = l();
				/[{}|_#&%^\\]/.test(n) || c(), t = u(n, e);
			} else for (o === "\"" && c(), t = d(o, e); a < i.length && r[a].index === r[a - 1].index + i[a - 1].length && !/^[{}_^#&~`"\\]$/.test(i[a]) && !St.has(s());) t += d(l(), e);
		}
		return o--, t;
	}
	function _(e, t = "i", n = !1) {
		let r = [], o = t;
		for (; a < i.length && !e.has(s());) {
			let e = s();
			if ([
				"rm",
				"it",
				"bold"
			].includes(e)) {
				l(), o = e === "rm" ? "p" : e === "bold" ? o === "p" ? "b" : "bi" : "i";
				continue;
			}
			if (e === "&" && n) {
				l(), r.push(Y("r", "<m:rPr><m:aln/></m:rPr><m:t/>"));
				continue;
			}
			if (e === "over" || e === "atop" || e === "choose") {
				l(), r.length || c();
				let t = r.pop(), n = p(g(o), o), i = Y("f", (e === "over" ? "" : Y("fPr", X("type", "noBar"))) + Y("num", t) + Y("den", n));
				e === "choose" && (i = Ct(i, "(", ")")), r.push(i);
				continue;
			}
			r.push(p(g(o), o));
		}
		return r.join("");
	}
	try {
		let e = [];
		do
			e.length && l("#"), e.push(_(/* @__PURE__ */ new Set(["#"])));
		while (s() === "#");
		return a === i.length ? Y("oMath", e.length === 1 ? e[0] : Y("eqArr", e.map((e) => Y("e", e)).join(""))) : null;
	} catch {
		return null;
	}
}
//#endregion
//#region src/lib/hwp/docx.js
var Tt = "<w:p><w:pPr><w:spacing w:before=\"0\" w:after=\"0\" w:line=\"1\" w:lineRule=\"exact\"/><w:rPr><w:sz w:val=\"2\"/></w:rPr></w:pPr></w:p>", Et = (e) => e.endsWith("</w:p>") ? e : e + "<w:p/>", Dt = "http://schemas.openxmlformats.org/wordprocessingml/2006/main", Ot = "http://schemas.openxmlformats.org/officeDocument/2006/relationships", kt = "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>", At = `xmlns:w="${Dt}" xmlns:r="${Ot}" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing" xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture" xmlns:m="http://schemas.openxmlformats.org/officeDocument/2006/math" xmlns:wps="http://schemas.microsoft.com/office/word/2010/wordprocessingShape" xmlns:wpg="http://schemas.microsoft.com/office/word/2010/wordprocessingGroup"`, jt = (e) => c(e <= s.output, "The converted Hanword document exceeds the 256 MB output limit."), Mt = class {
	constructor() {
		this.chunks = [], this.length = 0;
	}
	append(e) {
		this.length += e.length, jt(this.length), this.chunks.push(e);
	}
	finish() {
		return this.chunks.join("");
	}
};
function Z(e, t = (e) => e) {
	let n = new Mt(), r = 0;
	for (let i of e) n.append(t(i, r++));
	return n.finish();
}
var Q = (e, t) => `<w:${e} w:val="${J(t)}"/>`, $ = (e) => Math.round((Number(e) || 0) / 5), Nt = 31680, Pt = (e, t = 0) => Math.max(t, Math.min(Nt, e)), Ft = (e) => e === void 0 ? "" : ` w:space="${Math.max(0, Math.min(31, Math.round((Number(e) || 0) / 100)))}"`, It = (e) => !!e && [
	"top",
	"left",
	"bottom",
	"right"
].some((t) => e[t] && e[t].style !== "nil"), Lt = (e) => Number.isFinite(e) && e > 0 ? Math.max(2, Math.min(96, Math.round(e))) : 4, Rt = (e, t, n, r = !0) => {
	if (!e) return "";
	let i = [
		"top",
		"left",
		"bottom",
		"right",
		...t === "tcBorders" ? ["tl2br", "tr2bl"] : []
	].filter((t) => e[t] && (r || e[t].style !== "nil"));
	return i.length ? `<w:${t}>${i.map((t) => `<w:${t} w:val="${J(e[t].style || "nil")}" w:sz="${Lt(e[t].size)}"${Ft(n?.[t])} w:color="${J(e[t].color || "auto")}"/>`).join("")}</w:${t}>` : "";
}, zt = (e) => e?.fill ? `<w:shd w:val="clear" w:fill="${J(e.fill)}"/>` : "", Bt = (e, t) => e ? `<w:${t}>${[
	"top",
	"left",
	"bottom",
	"right"
].map((t) => `<w:${t} w:w="${Math.max(0, $(e[t]))}" w:type="dxa"/>`).join("")}</w:${t}>` : "";
function Vt(e = {}, { withLang: t = !1 } = {}) {
	let n = "";
	(e.font || e.eastAsia) && (n += `<w:rFonts w:ascii="${J(e.font || e.eastAsia)}" w:hAnsi="${J(e.font || e.eastAsia)}" w:eastAsia="${J(e.eastAsia || e.font)}"/>`), n += Q("b", +!!e.bold) + Q("i", +!!e.italic) + Q("strike", e.strike && !e.doubleStrike ? 1 : 0) + Q("dstrike", +!!e.doubleStrike);
	for (let t of [
		"outline",
		"shadow",
		"emboss",
		"imprint"
	]) n += Q(t, +!!e[t]);
	if (n += Q("color", e.color || "auto"), n += Q("spacing", Math.max(-31680, Math.min(31680, $(e.spacing)))), n += Q("w", Math.max(1, Math.min(600, Math.round(e.scale || 100)))), n += Q("kern", e.kerning ? 2 : 0), n += Q("position", Math.max(-3168, Math.min(3168, Math.round(-((e.position || 0) / 50))))), e.size) {
		let t = Math.max(1, Math.min(3276, Math.round(e.size * (e.relativeSize || 100) / 5e3)));
		n += Q("sz", t) + Q("szCs", t);
	}
	let r = e.highlight && ne[String(e.highlight).toUpperCase()];
	r && (n += Q("highlight", r)), n += `<w:u w:val="${J(typeof e.underline == "string" ? e.underline : e.underline ? "single" : "none")}"${e.underlineColor ? ` w:color="${J(e.underlineColor)}"` : ""}/>`;
	let i = e.border && [
		"left",
		"top",
		"right",
		"bottom"
	].map((t) => e.border[t]).find((e) => e && e.style !== "nil");
	i && (n += `<w:bdr w:val="${J(i.style)}" w:sz="${Lt(i.size)}" w:space="0" w:color="${J(i.color || "auto")}"/>`);
	let a = e.highlight && !r ? e.highlight : e.shade || e.border?.fill;
	return n += `<w:shd w:val="${a ? "clear" : "nil"}" w:fill="${J(a || "auto")}"/>`, n += Q("vertAlign", e.vert || "baseline"), e.emphasis && (n += Q("em", e.emphasis)), `<w:rPr>${n}${t ? "<w:lang w:val=\"en-US\" w:eastAsia=\"ko-KR\"/>" : ""}</w:rPr>`;
}
function Ht(e = {}, t, n) {
	let r = "";
	for (let t of [
		"keepNext",
		"keepLines",
		"pageBreak"
	]) r += Q(t === "pageBreak" ? "pageBreakBefore" : t, +!!e[t]);
	if (e.widow !== void 0 && (r += Q("widowControl", +!!e.widow)), r += `<w:numPr>${e.numId ? Q("ilvl", Math.min(8, Math.max(0, e.level || 0))) : ""}${Q("numId", e.numId || 0)}</w:numPr>`, e.suppressLineNumbers && (r += "<w:suppressLineNumbers/>"), r += Rt(e.border, "pBdr", e.borderOffset, It(n?.border)) + zt(e.border), e.tabs?.length) {
		let n = t.get(e.tabs);
		if (n === void 0) {
			let r = e.tabs.filter((e) => Math.abs($(e.pos)) <= 31680);
			n = r.length ? `<w:tabs>${Z(r, (e) => `<w:tab w:val="${J(e.align)}" w:pos="${$(e.pos)}" w:leader="${J(e.leader || "none")}"/>`)}</w:tabs>` : "", t.set(e.tabs, n);
		}
		r += n;
	}
	e.autoSpaceLatin !== void 0 && (r += Q("autoSpaceDE", +!!e.autoSpaceLatin) + Q("autoSpaceDN", +!!e.autoSpaceNumber)), e.snapToGrid !== void 0 && (r += Q("snapToGrid", +!!e.snapToGrid));
	let i = "";
	return e.line && (i = ` w:line="${Math.min(31680, Math.max(1, e.lineType === 0 ? Math.round(e.line * 2.4) : $(e.line)))}" w:lineRule="${e.lineType === 0 ? "auto" : e.lineType === 1 ? "exact" : "atLeast"}"`), r += `<w:spacing w:before="${Pt($(e.before))}" w:after="${Pt($(e.after))}"${i}/>`, r += `<w:ind w:left="${Pt($((e.left || 0) + Math.max(0, -(e.indent || 0))), -31680)}" w:right="${Pt($(e.right), -31680)}"${e.indent < 0 ? ` w:hanging="${Pt(-$(e.indent))}"` : ` w:firstLine="${Pt($(e.indent))}"`}/>`, e.align && (r += Q("jc", e.align)), r += Q("outlineLvl", e.heading === 1 ? Math.min(8, Math.max(0, e.level || 0)) : 9), r;
}
function Ut(e) {
	let t = {}, r = [], i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map(), l = 0, u = 0, d = /* @__PURE__ */ new WeakMap(), f = (e, t) => Ht(e, d, t), m = 0;
	function h(e, r) {
		jt(m + r.length);
		let i = typeof r == "string" ? n(r) : r;
		m += i.length, jt(m), t[e] = i;
	}
	let v = /* @__PURE__ */ new Map(), y = /* @__PURE__ */ new Map(), b = 0, x = (e) => e.border?.gradient && [
		"LINEAR",
		"RADIAL",
		"SQUARE"
	].includes(e.border.gradient.type) && e.border.gradient.colors.length > 1 && !e.border.pictureFill && e.width > 0 && e.height > 0 && e.rowSpan === 1 && e.blocks.every((e) => e.kind === "p" && e.runs.every((e) => e.kind === "text" && !e.text.trim()));
	function S(t, n = !1) {
		t?.gradient && !n && e.warnings.add("Gradient fills behind text or in complex tables retain their base color."), t?.pictureFill && !n && e.warnings.add("Picture fills behind text in paragraph and table backgrounds retain their base color.");
	}
	function C(e, t, n) {
		let r = JSON.stringify([
			e,
			t,
			n
		]);
		if (!y.has(r)) {
			let i = Math.min(2 / 75, 2048 / Math.max(t, n));
			b += Math.max(1, Math.round(t * i)) * Math.max(1, Math.round(n * i)), c(b <= 16e6, "The Hanword decorative fills exceed the image conversion limit."), y.set(r, Ae(e, t, n));
		}
		return y.get(r);
	}
	let ee = (e) => ({
		kind: "image",
		image: C(e.border.gradient, e.width, e.height),
		width: e.width,
		height: e.height,
		alt: "Gradient fill"
	}), w = (e) => e.pictureFill?.kind === "image" && e.width > 0 && e.height > 0 && e.rowSpan === 1 && e.blocks.every((e) => e.kind === "p" && e.runs.every((e) => e.kind === "text" && !e.text.trim()));
	e.paras.some((e) => e?.tabs?.some((e) => Math.abs($(e.pos)) > 31680)) && e.warnings.add("Tab stops beyond the 22-inch DOCX positioning limit are omitted.");
	for (let t of e.paras) if (t?.heading) {
		let n = `${t.heading === 3 ? "b" : "n"}${t.numbering || 1}`;
		v.has(n) || v.set(n, {
			id: v.size + 1,
			levels: e.listDefinitions?.[n] || Array.from({ length: 7 }, (e, n) => ({
				level: n,
				start: 1,
				format: t.heading === 3 ? "bullet" : "decimal",
				text: t.heading === 3 ? "•" : `^${n + 1}.`
			}))
		}), e.listDefinitions?.[n] || e.warnings.add("Some list numbering definitions were missing; default markers were used."), t.numId = v.get(n).id;
	}
	let te = new Map([...v.values()].map((e) => [e.id, e.levels])), ne = /* @__PURE__ */ new Map();
	function re(t, n) {
		let r = te.get(t.numId);
		if (!r) return null;
		let i = Ge(ne.get(t.numId) || [], r, n);
		ne.set(t.numId, i);
		let a = r[n]?.format || "decimal", o = r.slice(0, n).some((e) => !F.has(e?.format || "decimal"));
		return F.has(a) && !o ? null : (e.warnings.add("Korean, circled and ideographic list numbers are written as text so the editor can show them."), {
			text: We(r, n, i),
			char: r[n]?.char
		});
	}
	let ie = null, ae = 5e3, oe = 0;
	function se(t, n) {
		let r = t.linePositions;
		if (!ie || !r?.length || n.suppressLineNumbers) return [];
		let i = ie, a = [], o = 2400, s = Math.max(400, Math.min(4e3, t.lineHeight || 1400));
		return r.forEach((t, n) => {
			if (i.restart === "newPage" && i.previousY !== void 0 && t < i.previousY && (i.n = i.start - 1), i.previousY = t, i.n += 1, !(n && t < r[0]) && !(i.n % i.countBy)) {
				if (oe >= ae) {
					e.warnings.add(`Line numbers beyond the first ${ae.toLocaleString("en-US")} numbered lines were left out.`);
					return;
				}
				oe += 1, a.push({
					kind: "shape",
					shape: "rect",
					width: o,
					height: s,
					fill: null,
					line: {
						style: "NONE",
						width: 0
					},
					textAlign: "center",
					padding: {
						left: 0,
						right: 0,
						top: 0,
						bottom: 0
					},
					blocks: [{
						kind: "p",
						props: {
							align: "right",
							line: s,
							lineType: 1
						},
						runs: [{
							kind: "text",
							text: String(i.n),
							props: {
								size: 800,
								color: "595959",
								relativeSize: 100,
								bold: !1,
								italic: !1
							}
						}]
					}],
					layout: {
						h: "margin",
						v: "paragraph",
						x: -(i.distance || 1417) - o,
						y: t - r[0],
						hAlign: "left",
						vAlign: "top",
						wrap: "none",
						overlap: !0,
						zOrder: 0
					}
				});
			}
		}), a.length && e.warnings.add("Line numbers are drawn beside their lines at the positions Hanword recorded."), a;
	}
	let ce = {
		footnotes: [],
		endnotes: []
	}, le = [], ue = 0, T = 0, E = /* @__PURE__ */ new Map(), de = /* @__PURE__ */ new Set(), D = /* @__PURE__ */ new Set(), O = /* @__PURE__ */ new Map(), fe = (e, t, n = e) => {
		if (!t.has(e)) return e;
		let r = O.get(n) || 1;
		for (; t.has(`${e}_${r}`);) r++;
		return O.set(n, r + 1), `${e}_${r}`;
	};
	function pe(e) {
		if (!e) return null;
		if (!E.has(e)) {
			let t = String(e).normalize("NFC").replace(/[^\p{L}\p{N}_]/gu, "_");
			/^\p{L}/u.test(t) || (t = `Hwp_${t}`);
			let n = fe(t.slice(0, 32), de);
			de.add(n), E.set(e, n);
		}
		return E.get(e);
	}
	function me(e) {
		let t = pe(e);
		if (!t) return null;
		let n = D.has(t) ? fe(t.slice(0, 30), D, `emitted:${t.slice(0, 30)}`) : t;
		return D.add(n), n;
	}
	function k(t, n = 0) {
		c(n <= s.depth);
		for (let r of t || []) {
			if (r.kind === "p" && S((r.props || e.paras[r.para])?.border), r.kind === "table" && S(r.border), r.kind === "bookmark" && pe(r.name), r.bookmark && pe(r.bookmark), r.runs && k(r.runs, n + 1), r.blocks && k(r.blocks, n + 1), r.children && k(r.children, n + 1), r.cells) for (let e of r.cells) S(e.border, x(e) || w(e)), k(e.blocks, n + 1);
			r.caption && k(r.caption, n + 1), r.comment && k(r.comment.blocks, n + 1);
		}
	}
	for (let t of e.sections) {
		k(t.blocks);
		for (let e of [...t.headers || [], ...t.footers || []]) k(e.blocks);
	}
	let he = () => ({
		fields: [],
		revisions: []
	}), ge = (e) => e?.bookmarkId === void 0 ? e?.commentId === void 0 ? "" : `<w:commentRangeEnd w:id="${e.commentId}"/><w:r><w:commentReference w:id="${e.commentId}"/></w:r>` : `<w:bookmarkEnd w:id="${e.bookmarkId}"/>`;
	function _e(t) {
		let n = Z([...t.fields].reverse(), ge);
		return (t.fields.length || t.revisions.length) && e.warnings.add("An unterminated field or revision range was closed at the end of its text content."), t.fields.length = 0, t.revisions.length = 0, n;
	}
	let ve = (e) => (i.has(e) || i.set(e, /* @__PURE__ */ new Map()), i.get(e));
	function ye(e, t, n, r = !1) {
		let i = ve(e), a = JSON.stringify([
			t,
			n,
			r
		]), o = i.get(a);
		if (o) return o.id;
		let s = `rId${i.size + 1}`;
		return i.set(a, {
			id: s,
			type: t,
			target: n,
			external: r
		}), s;
	}
	function be(e, t, n, i) {
		h(`word/${e}.xml`, `${kt}<w:${i} ${At}>${n}</w:${i}>`), r.push(`<Override PartName="/word/${e}.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.${t}+xml"/>`);
	}
	let xe = /* @__PURE__ */ new Map();
	function Se(e) {
		if (!e?.bytes) return null;
		xe.has(e) || xe.set(e, p(e.bytes, e.ext).ext);
		let t = xe.get(e);
		return _[t] ? t : null;
	}
	function Ce(e, t) {
		let n = Se(e);
		if (!n) return null;
		if (!a.has(e)) {
			let t = `media/image${a.size + 1}.${n}`;
			a.set(e, t), h(`word/${t}`, e.bytes), r.push(`<Override PartName="/word/${t}" ContentType="${_[n]}"/>`);
		}
		return ye(t, "image", a.get(e));
	}
	function we(t, n, r = !1) {
		let i = t.image, a = Ce(i, n);
		if (!a) return e.warnings.add("A picture could not be decoded; a labeled placeholder is retained."), `<w:r><w:t>${J(`[Unsupported picture${t.alt ? ": " + t.alt : ""}]`)}</w:t></w:r>`;
		let o = ++l;
		t = {
			...t,
			...g(t)
		};
		let s = Ee(t.width), c = Ee(t.height), u = t.crop ? `<a:srcRect ${[
			"l",
			"t",
			"r",
			"b"
		].map((e) => `${e}="${Math.round(t.crop[e] || 0)}"`).join(" ")}/>` : "", d = `${t.rotation ? ` rot="${A(t.rotation)}"` : ""}${t.flipH ? " flipH=\"1\"" : ""}${t.flipV ? " flipV=\"1\"" : ""}`, f = t.adjustments || {}, p = (e, t) => Math.max(-t, Math.min(t, Number(e) || 0)), m = f.effect === "GRAY_SCALE" ? "<a:grayscl/>" : f.effect === "BLACK_WHITE" ? "<a:biLevel thresh=\"50000\"/>" : "";
		(f.brightness || f.contrast) && (m += `<a:lum bright="${Math.round(p(f.brightness, 100) * 1e3)}" contrast="${Math.round(p(f.contrast, 100) * 1e3)}"/>`), f.transparency && (m += `<a:alphaModFix amt="${Math.round((1 - Math.max(0, p(f.transparency, 1))) * 1e5)}"/>`);
		let h = `<pic:pic><pic:nvPicPr><pic:cNvPr id="${o}" name="Picture ${o}" descr="${J(t.alt || "")}"/><pic:cNvPicPr><a:picLocks noChangeAspect="1"/></pic:cNvPicPr></pic:nvPicPr><pic:blipFill><a:blip r:embed="${a}">${m}</a:blip>${u}<a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm${d}><a:off x="${r ? j(t.x) : 0}" y="${r ? j(t.y) : 0}"/><a:ext cx="${s}" cy="${c}"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom>${t.line ? M(t.line) : ""}${De(t.effects)}</pic:spPr></pic:pic>`;
		return r ? h : N(t, o, `<a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture">${h}</a:graphicData>`);
	}
	let A = (e) => Math.round((e % 360 + 360) % 360 * 6e4), Te = (e, t) => {
		let n = Number(e);
		return Math.round((Number.isFinite(n) ? n : t) * 127);
	}, Ee = (e) => Math.max(127, Math.min(2147483647, Te(e, 14400))), j = (e) => Math.max(-2147483647, Math.min(2147483647, Te(e, 0)));
	function De(e = {}) {
		let t = (e) => Math.round(Math.max(0, Math.min(1, e || 0)) * 1e5), n = (e) => Math.max(0, Math.min(2147483647, Math.round((e || 0) * 127)));
		function r(e) {
			let n = e.color?.transforms || [], r = /* @__PURE__ */ new Set(/* @__PURE__ */ "alpha.alphaMod.alphaOff.red.redMod.redOff.green.greenMod.greenOff.blue.blueMod.blueOff.hue.hueMod.hueOff.sat.satMod.satOff.lum.lumMod.lumOff.shade.tint.gray.comp.gamma.invGamma.inv".split("."));
			return `<a:srgbClr val="${J(e.color?.value || "000000")}"><a:alpha val="${t(1 - (e.transparency || 0))}"/>${n.filter((e) => r.has(e.name)).map((e) => [
				"gray",
				"comp",
				"gamma",
				"invGamma",
				"inv"
			].includes(e.name) ? `<a:${e.name}/>` : `<a:${e.name} val="${e.name === "hue" ? A(e.value) : Math.round(Math.max(e.name.endsWith("Off") ? -1 : 0, Math.min(e.name.endsWith("Mod") ? 100 : 1, e.value)) * 1e5)}"/>`).join("")}</a:srgbClr>`;
		}
		function i(e) {
			let t = {
				TOP_LEFT: "tl",
				TOP: "t",
				TOP_RIGHT: "tr",
				LEFT: "l",
				CENTER: "ctr",
				RIGHT: "r",
				BOTTOM_LEFT: "bl",
				BOTTOM: "b",
				BOTTOM_RIGHT: "br"
			}[e.align] || "ctr", n = (e) => Math.round(Math.max(-21474, Math.min(21474, e ?? 1)) * 1e5), r = (e) => Math.round(Math.max(-89.999, Math.min(89.999, e || 0)) * 6e4);
			return ` sx="${n(e.scaleX)}" sy="${n(e.scaleY)}" kx="${r(e.skewX)}" ky="${r(e.skewY)}" algn="${t}" rotWithShape="${+!!e.rotate}"`;
		}
		let a = "";
		if (e.glow && (a += `<a:glow rad="${n(e.glow.radius)}">${r(e.glow)}</a:glow>`), e.shadow) {
			let t = e.shadow, o = t.style === "INSIDE" ? "innerShdw" : "outerShdw";
			a += `<a:${o} blurRad="${n(t.radius)}" dist="${n(t.distance)}" dir="${A(t.direction || 0)}"${o === "outerShdw" ? i(t) : ""}>${r(t)}</a:${o}>`;
		}
		if (e.reflection) {
			let r = e.reflection;
			a += `<a:reflection blurRad="${n(r.radius)}" stA="${t(1 - r.startAlpha)}" stPos="${t(r.startPos)}" endA="${t(1 - r.endAlpha)}" endPos="${t(r.endPos)}" dist="${n(r.distance)}" dir="${A(r.direction || 0)}" fadeDir="${A(r.fadeDirection ?? 90)}"${i(r)}/>`;
		}
		return e.softEdge && (a += `<a:softEdge rad="${n(e.softEdge.radius)}"/>`), a ? `<a:effectLst>${a}</a:effectLst>` : "";
	}
	function M(e) {
		let t = {
			DOT: "dot",
			DASH: "dash",
			DASH_DOT: "dashDot",
			DASH_DOT_DOT: "lgDashDotDot",
			LONG_DASH: "lgDash"
		}[e.style], n = Math.round((1 - Math.max(0, Math.min(1, e.transparency || 0))) * 1e5);
		return `<a:ln w="${Math.max(0, Math.min(20116800, Math.round((e.width || 0) * 127)))}">${e.style === "NONE" || !e.width ? "<a:noFill/>" : `<a:solidFill><a:srgbClr val="${J(e.color || "000000")}">${n < 1e5 ? `<a:alpha val="${n}"/>` : ""}</a:srgbClr></a:solidFill>`}${t ? `<a:prstDash val="${t}"/>` : ""}</a:ln>`;
	}
	function N(t, n, r) {
		let i = Ee(t.width), a = Ee(t.height), o = t.layout, s = o ? "anchor" : "inline", c = [
			"top",
			"bottom",
			"left",
			"right"
		].map((e) => `dist${e[0].toUpperCase()}="${Math.max(0, Math.min(4294967295, Math.round((o?.margins?.[e] || 0) * 127)))}"`).join(" "), l = (t, n, r = 0, i) => {
			let a = Math.round(r * 127), o = Math.max(-2147483648, Math.min(2147483647, a));
			return a !== o && e.warnings.add("A drawing position exceeds the supported DOCX range and was limited."), `<wp:position${t} relativeFrom="${J(n)}">${[
				"center",
				"right",
				"bottom",
				"inside",
				"outside"
			].includes(i) && !r ? `<wp:align>${i}</wp:align>` : `<wp:posOffset>${o}</wp:posOffset>`}</wp:position${t}>`;
		}, u = o ? "<wp:simplePos x=\"0\" y=\"0\"/>" + l("H", o.h, o.x, o.hAlign) + l("V", o.v, o.y, o.vAlign) : "", d = o ? o.wrap === "square" ? `<wp:wrapSquare wrapText="${J(o.wrapText || "bothSides")}"/>` : o.wrap === "topAndBottom" ? "<wp:wrapTopAndBottom/>" : "<wp:wrapNone/>" : "";
		return `<w:r><w:drawing><wp:${s} ${c}${o ? ` simplePos="0" relativeHeight="${Math.max(0, Math.min(4294967295, Math.round(o.zOrder ?? n)))}" behindDoc="${+!!o.behind}" locked="0" layoutInCell="${o.inCell === !1 ? 0 : 1}" allowOverlap="${o.overlap === !1 ? 0 : 1}"` : ""}>${u}<wp:extent cx="${i}" cy="${a}"/>${d}<wp:docPr id="${n}" name="Object ${n}" descr="${J(t.alt || "")}"/><wp:cNvGraphicFramePr><a:graphicFrameLocks noChangeAspect="1"/></wp:cNvGraphicFramePr><a:graphic>${r}</a:graphic></wp:${s}></w:drawing></w:r>`;
	}
	function Oe(t, n, r = !1) {
		let i = ++l, a = Ee(t.width), o = Ee(t.height), s = `<a:prstGeom prst="${J(t.shape || "rect")}"><a:avLst>${t.shape === "roundRect" && t.roundness > 0 ? `<a:gd name="adj" fmla="val ${Math.round(Math.max(0, Math.min(100, t.roundness)) * 500)}"/>` : ""}</a:avLst></a:prstGeom>`, u = (e) => Math.max(-27273042316900, Math.min(27273042316900, Math.round(Number.isFinite(e) ? e : 0))), d = (e, t) => Math.max(1, Math.round(Number.isFinite(e) && e > 0 ? e : Number.isFinite(t) && t > 0 ? t : 14400)), f = (e, n) => `<a:custGeom><a:avLst/><a:gdLst/><a:ahLst/><a:cxnLst/><a:rect l="0" t="0" r="r" b="b"/><a:pathLst><a:path w="${d(t.coordWidth, t.width)}" h="${d(t.coordHeight, t.height)}"${n ? "" : " fill=\"none\""}>${e}</a:path></a:pathLst></a:custGeom>`, p = (e, t) => `<a:pt x="${u(e)}" y="${u(t)}"/>`, m = !0;
		if (t.shape === "polygon") {
			if (!t.points?.length) return e.warnings.add("A drawing has no readable geometry."), r ? Oe({
				...t,
				shape: "rect",
				line: { style: "NONE" },
				blocks: [{
					kind: "p",
					runs: [{
						kind: "text",
						text: "[Empty polygon]"
					}]
				}]
			}, n, !0) : "<w:r><w:t>[Empty polygon]</w:t></w:r>";
			s = f(Z(t.points, (e, t) => `<a:${t ? "lnTo" : "moveTo"}>${p(e.x, e.y)}</a:${t ? "lnTo" : "moveTo"}>`) + "<a:close/>", !0);
		}
		t.shape === "custom" && (c(Array.isArray(t.path) && t.path.length > 0 && t.path.length <= 2e4, "A Hanword drawing has no readable geometry."), m = t.path.some((e) => e.kind === "close"), s = f(Z(t.path, (e) => e.kind === "move" ? `<a:moveTo>${p(e.x, e.y)}</a:moveTo>` : e.kind === "line" ? `<a:lnTo>${p(e.x, e.y)}</a:lnTo>` : e.kind === "cubic" ? `<a:cubicBezTo>${p(e.x1, e.y1)}${p(e.x2, e.y2)}${p(e.x, e.y)}</a:cubicBezTo>` : "<a:close/>"), m));
		let h = t.fillAlpha === void 0 ? "" : `<a:alpha val="${Math.round(Math.max(0, Math.min(1, t.fillAlpha)) * 1e5)}"/>`, g = t.fill && m ? `<a:solidFill><a:srgbClr val="${J(t.fill)}">${h}</a:srgbClr></a:solidFill>` : "<a:noFill/>";
		if (t.hatch && t.fill && m && (g = `<a:solidFill><a:srgbClr val="${J(((e, t) => [
			0,
			2,
			4
		].map((n) => Math.round(parseInt(e.slice(n, n + 2), 16) * .75 + parseInt(t.slice(n, n + 2), 16) * .25).toString(16).padStart(2, "0")).join(""))(t.fill, t.hatch.color || "000000"))}"/></a:solidFill>`, e.warnings.add("Hatched fills are approximated with a blended solid color.")), t.gradient?.colors.length > 1 && m) {
			if (!t.gradient.type || t.gradient.type === "LINEAR") g = `<a:gradFill><a:gsLst>${t.gradient.colors.map((e, t, n) => `<a:gs pos="${Math.round(t * 1e5 / (n.length - 1))}"><a:srgbClr val="${J(e)}"/></a:gs>`).join("")}</a:gsLst><a:lin ang="${Math.round((t.gradient.angle % 360 + 360) % 360 * 6e4)}" scaled="1"/></a:gradFill>`;
			else {
				let e = t.width > 0 && t.height > 0 && Ce(C(t.gradient, t.width, t.height), n);
				e && (g = `<a:blipFill><a:blip r:embed="${e}"/><a:stretch><a:fillRect/></a:stretch></a:blipFill>`);
			}
		}
		if (t.pictureFill?.kind === "image" && m) {
			let r = Ce(t.pictureFill.image, n);
			r ? g = `<a:blipFill><a:blip r:embed="${r}"/><a:stretch><a:fillRect/></a:stretch></a:blipFill>` : e.warnings.add("A picture fill could not be decoded; the shape keeps its base color.");
		}
		let _ = t.line || {}, v = {
			DOT: "dot",
			DASH: "dash",
			DASH_DOT: "dashDot",
			DASH_DOT_DOT: "lgDashDotDot",
			LONG_DASH: "lgDash"
		}[_.style], y = (t) => {
			let n = _[t], r = {
				ARROW: "triangle",
				EMPTY_ARROW: "triangle",
				CONCAVE_ARROW: "stealth",
				EMPTY_CONCAVE_ARROW: "stealth",
				DIAMOND: "diamond",
				EMPTY_DIAMOND: "diamond",
				CIRCLE: "oval",
				EMPTY_CIRCLE: "oval",
				SPEAR: "arrow",
				OPEN_ARROW: "arrow",
				BOX: "diamond",
				EMPTY_BOX: "diamond"
			}[n];
			if (!r) return "";
			(n === "BOX" || n === "EMPTY_BOX") && e.warnings.add("Square line ends are approximated with diamond ends."), _[t + "Fill"] === !1 && ["triangle", "stealth"].includes(r) ? r = "arrow" : _[t + "Fill"] === !1 && n.startsWith("EMPTY_") && e.warnings.add("Hollow closed line ends are approximated with filled ends.");
			let i = String(_[t + "Size"] || "").split("_"), a = (e) => ({
				SMALL: "sm",
				MEDIUM: "med",
				LARGE: "lg"
			})[e] || "med";
			return `<a:${t}End type="${r}" w="${a(i[0])}" len="${a(i[1])}"/>`;
		}, b = `<a:ln w="${Math.max(0, Math.min(20116800, Math.round((_.width || 0) * 127)))}" cap="${_.cap === "ROUND" ? "rnd" : "flat"}">${_.style === "NONE" ? "<a:noFill/>" : `<a:solidFill><a:srgbClr val="${J(_.color || "000000")}"/></a:solidFill>`}${v ? `<a:prstDash val="${v}"/>` : ""}${y("head")}${y("tail")}</a:ln>`, x = `<a:xfrm rot="${A(t.rotation || 0)}" flipH="${+!!t.flipH}" flipV="${+!!t.flipV}"><a:off x="${r ? j(t.x) : 0}" y="${r ? j(t.y) : 0}"/><a:ext cx="${a}" cy="${o}"/></a:xfrm>`;
		L += 1;
		let S;
		try {
			S = t.blocks?.length ? `<wps:txbx><w:txbxContent>${Et(I(t.blocks, n))}</w:txbxContent></wps:txbx>` : "";
		} finally {
			--L;
		}
		let ee = [
			"left",
			"top",
			"right",
			"bottom"
		].map((e) => `${e[0]}Ins="${Math.max(0, Math.min(2147483647, Math.round((t.padding?.[e] || 0) * 127)))}"`).join(" "), w = `<wps:wsp><wps:cNvSpPr${S ? " txBox=\"1\"" : ""}/><wps:spPr>${x}${s}${g}${b}</wps:spPr>${S}<wps:bodyPr ${ee} anchor="${{
			top: "t",
			center: "ctr",
			bottom: "b"
		}[t.textAlign] || "t"}"/></wps:wsp>`;
		return r ? w : N(t, i, `<a:graphicData uri="http://schemas.microsoft.com/office/word/2010/wordprocessingShape">${w}</a:graphicData>`);
	}
	function ke(e) {
		let t = e.shadow || e.effects?.shadow && e.effects.shadow.style !== "INSIDE" && e.effects.shadow;
		if (!t) return null;
		let n = t.x === void 0 ? Math.max(0, Number(t.distance) || 0) : null, r = n === null ? t.x || 0 : n * Math.cos((t.direction || 0) * Math.PI / 180), i = n === null ? t.y || 0 : n * Math.sin((t.direction || 0) * Math.PI / 180);
		if (![r, i].every(Number.isFinite) || !r && !i) return null;
		let a = t.color?.value || t.color || "808080";
		return {
			dx: r,
			dy: i,
			copy: {
				kind: "shape",
				shape: e.kind === "image" ? "rect" : e.shape,
				path: e.path,
				points: e.points,
				coordWidth: e.coordWidth,
				coordHeight: e.coordHeight,
				roundness: e.roundness,
				rotation: e.rotation,
				flipH: e.flipH,
				flipV: e.flipV,
				width: e.width,
				height: e.height,
				fill: typeof a == "string" ? a : "808080",
				fillAlpha: 1 - Math.max(0, Math.min(1, t.transparency || 0)),
				line: {
					style: "NONE",
					width: 0
				},
				blocks: []
			}
		};
	}
	function je(t, n) {
		let r = ke(t);
		if (!r) return null;
		let { copy: i, dx: a, dy: o } = r, s = {
			...t,
			shadow: void 0,
			effects: t.effects ? {
				...t.effects,
				shadow: void 0
			} : t.effects,
			layout: void 0,
			x: Math.max(0, -a),
			y: Math.max(0, -o)
		}, c = {
			...i,
			x: Math.max(0, a),
			y: Math.max(0, o)
		};
		return e.warnings.add("Drop shadows are drawn as a shadow-colored copy behind the object, grouped with it."), P({
			kind: "group",
			width: t.width + Math.abs(a),
			height: t.height + Math.abs(o),
			layout: t.layout,
			alt: t.alt,
			children: [c, s]
		}, n);
	}
	function Me(t, n = {
		x: 0,
		y: 0
	}) {
		if (t.kind !== "shape" || !t.blocks?.length) return null;
		let r = (e) => Number.isFinite(e) && e > 0 ? e : 14400, i = (e) => Math.max(0, Number(t.padding?.[e]) || 0), a = (e, t) => Number.isFinite(e) && e >= 0 && (e > 0 || t > 0) ? e : 14400, o = r(t.width), s = r(t.height), c = [], l = (e) => e.kind === "shape" || e.kind === "group" || e.kind === "image" && !!Se(e.image), u = (e) => {
			let t = e.kind === "image" ? {
				...e,
				...g(e)
			} : {
				...e,
				width: a(e.width, e.height),
				height: a(e.height, e.width)
			}, r = t.layout || {}, c = Number(r.x) || 0, l = Number(r.y) || 0, u = i("left") + c, d = i("top") + l;
			return t.layout && !c && r.hAlign === "center" && (u = (o - t.width) / 2), t.layout && !c && r.hAlign === "right" && (u = o - i("right") - t.width), t.layout && !l && r.vAlign === "center" && (d = (s - t.height) / 2), t.layout && !l && r.vAlign === "bottom" && (d = s - i("bottom") - t.height), {
				...t,
				layout: void 0,
				x: n.x + u,
				y: n.y + d
			};
		}, d = (e) => ({
			...e,
			cells: e.cells.map((e) => ({
				...e,
				blocks: f(e.blocks)
			}))
		}), f = (e) => (e || []).map((e) => e.kind === "table" ? d(e) : e.kind === "p" ? {
			...e,
			runs: e.runs.flatMap((e) => l(e) ? (c.push(u(e)), []) : e.kind === "blocks" ? [{
				...e,
				blocks: f(e.blocks)
			}] : e.kind === "table" ? [d(e)] : [e])
		} : e), p = f(t.blocks);
		return c.length ? (e.warnings.add("Drawings inside a text box are grouped beside the box, at their place in it."), {
			box: {
				...t,
				blocks: p,
				width: o,
				height: s,
				layout: void 0,
				x: n.x,
				y: n.y
			},
			lifted: c
		}) : null;
	}
	function Ne(e, t) {
		let n = Me(e);
		if (!n) return null;
		let r = [n.box, ...n.lifted], i = r.reduce((e, t) => Math.min(e, t.x), 0), a = r.reduce((e, t) => Math.min(e, t.y), 0);
		for (let e of r) e.x -= i, e.y -= a;
		return P({
			kind: "group",
			width: r.reduce((e, t) => Math.max(e, t.x + t.width), 0),
			height: r.reduce((e, t) => Math.max(e, t.y + t.height), 0),
			layout: e.layout && (i || a) ? {
				...e.layout,
				x: (Number(e.layout.x) || 0) + i,
				y: (Number(e.layout.y) || 0) + a
			} : e.layout,
			alt: e.alt,
			children: r
		}, t);
	}
	function P(t, n) {
		let r = ++l, i = Ee(t.width), a = Ee(t.height), o = (e) => {
			if (e.kind === "group") return (e.children || []).flatMap((t) => o({
				...t,
				x: (Number(t.x) || 0) + (Number(e.x) || 0),
				y: (Number(t.y) || 0) + (Number(e.y) || 0)
			}));
			let t = e.kind === "shape" ? Me(e, {
				x: Number(e.x) || 0,
				y: Number(e.y) || 0
			}) : null;
			return t ? [t.box, ...t.lifted.flatMap(o)] : [e];
		};
		return N(t, r, `<a:graphicData uri="http://schemas.microsoft.com/office/word/2010/wordprocessingGroup"><wpg:wgp><wpg:cNvGrpSpPr/><wpg:grpSpPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="${i}" cy="${a}"/><a:chOff x="0" y="0"/><a:chExt cx="${i}" cy="${a}"/></a:xfrm></wpg:grpSpPr>${Z(t.children.flatMap(o).flatMap((t) => {
			let n = ke(t);
			return n ? (e.warnings.add("Drop shadows are drawn as a shadow-colored copy behind the object, grouped with it."), [{
				...n.copy,
				x: (t.x || 0) + n.dx,
				y: (t.y || 0) + n.dy
			}, {
				...t,
				shadow: void 0,
				effects: t.effects ? {
					...t.effects,
					shadow: void 0
				} : t.effects
			}]) : [t];
		}), (e) => e.kind === "image" ? we(e, n, !0) : Oe(e.kind === "text" ? {
			...e,
			kind: "shape",
			shape: "rect",
			line: { style: "NONE" },
			blocks: [{
				kind: "p",
				runs: [{
					kind: "text",
					text: e.text
				}]
			}]
		} : e, n, !0))}</wpg:wgp></a:graphicData>`);
	}
	function Fe(t, n, r) {
		let { fields: i, revisions: a } = r, o = () => a.some((e) => e.revision.type === "del") ? "delText" : "t", l = (e, t) => `<w:r>${e}<w:${o()} xml:space="preserve">${J(t)}</w:${o()}></w:r>`;
		function u(t, r) {
			for (let e of a) {
				let n = e.revision, r = /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d+)?(?:Z|[+-]\d\d:\d\d)$/.test(n.date || "") ? ` w:date="${J(n.date)}"` : "";
				t = `<w:${n.type} w:id="${T++}" w:author="${J(n.author || "")}"${r}>${t}</w:${n.type}>`;
			}
			let o = r.href || r.anchor ? r : i.findLast((e) => e.href || e.anchor);
			if (o?.href && /^(https?:|mailto:)/i.test(o.href)) t = `<w:hyperlink r:id="${ye(n, "hyperlink", o.href, !0)}">${t}</w:hyperlink>`;
			else if (o?.anchor) {
				let n = E.get(o.anchor);
				n ? t = `<w:hyperlink w:anchor="${J(n)}" w:history="1">${t}</w:hyperlink>` : e.warnings.add("Some internal hyperlinks refer to missing bookmarks and remain plain text.");
			}
			return t;
		}
		return Z(t, (t) => {
			if (t.kind === "fieldStart") {
				c(i.length < s.depth, "This Hanword document has too many overlapping fields.");
				let e = { ...t };
				return i.push(e), t.bookmark ? (e.bookmarkId = ue++, `<w:bookmarkStart w:id="${e.bookmarkId}" w:name="${J(me(t.bookmark))}"/>`) : t.comment ? (e.commentId = le.length, le.push({
					...t.comment,
					id: e.commentId
				}), ye("document", "comments", "comments.xml"), `<w:commentRangeStart w:id="${e.commentId}"/>`) : "";
			}
			if (t.kind === "fieldEnd") {
				let e = t.id ? i.findLastIndex((e) => e.id === t.id) : i.length - 1;
				return e < 0 ? "" : ge(i.splice(e, 1)[0]);
			}
			if (t.kind === "bookmark") {
				let e = me(t.name);
				if (!e) return "";
				let n = ue++;
				return `<w:bookmarkStart w:id="${n}" w:name="${J(e)}"/><w:bookmarkEnd w:id="${n}"/>`;
			}
			if (t.kind === "revisionStart") return c(a.length < s.depth, "This Hanword document has too many overlapping revisions."), a.push(t), "";
			if (t.kind === "revisionEnd") {
				let e = a.findLastIndex((e) => e.id === t.id);
				return e >= 0 && a.splice(e, 1), "";
			}
			if (t.kind === "image") return u(je(t, n) || we(t, n), t);
			if (t.kind === "shape") return u(Ne(t, n) || je(t, n) || Oe(t, n), t);
			if (t.kind === "group") return u(P(t, n), t);
			if (t.kind === "equation") {
				let n = wt(t.text, t);
				return n ? u(n, t) : (e.warnings.add("Some equations use unsupported syntax; their complete Hanword source is retained as text."), u(l(Vt(e.chars[t.char]), t.text || "[Equation]"), t));
			}
			if (t.kind === "ruby") {
				e.warnings.add("Ruby annotations are shown as small raised text after their base text.");
				let n = e.chars[t.char] || {}, r = Math.max(200, Math.round((n.size || 1e3) * (n.relativeSize || 100) / 100 / 2)), i = t.ruby ? l(Vt({
					...n,
					size: r,
					relativeSize: 100,
					vert: t.below ? "subscript" : "superscript"
				}), t.ruby) : "";
				return u(`${l(Vt(n), t.text)}${i}`, t);
			}
			if (t.kind === "noteLabel") return `<w:r><w:rPr>${Q("vertAlign", "superscript")}</w:rPr><w:${t.end ? "endnote" : "footnote"}Ref/></w:r>`;
			if (t.kind === "field") return u(`<w:fldSimple w:instr="${J(t.instruction)}">${l(Vt(e.chars[t.char]), t.text || "1")}</w:fldSimple>`, t);
			if (t.kind === "note") {
				let e = t.end ? "endnotes" : "footnotes", n = ce[e].length + 1;
				return ce[e].push({
					id: n,
					blocks: t.blocks
				}), ye("document", e, `${e}.xml`), u(`<w:r><w:${t.end ? "endnote" : "footnote"}Reference w:id="${n}"/></w:r>`, t);
			}
			if (t.kind !== "text") return "";
			let r = o(), d = Z(String(t.text || "").split(/([\t\n])/), (e) => e === "	" ? "<w:tab/>" : e === "\n" ? "<w:br/>" : `<w:${r} xml:space="preserve">${J(e)}</w:${r}>`);
			return u(`<w:r>${Vt({
				...e.chars[t.char] || {},
				...t.props,
				...t.highlight ? { highlight: t.highlight } : {}
			})}${d}</w:r>`, t);
		});
	}
	function I(t, n, r = 0, i = null) {
		c(r <= s.depth);
		let a = !i;
		i ||= he();
		let o = !1, l = Z(t, (t) => {
			if (t.kind === "table") {
				let e = (o ? Tt : "") + Le(t, n, r + 1);
				return o = !0, e;
			}
			if (t.kind !== "p") return "";
			let a = e.paras[t.para] || {}, s = {
				...t.props ? {
					numId: a.numId,
					...t.props
				} : a,
				...t.lineHeight > 0 ? {
					line: t.lineHeight,
					lineType: 1
				} : {}
			}, c = e.styles[t.style]?.type === "character" ? null : e.styles[t.style], l = c ? Q("pStyle", `HwpStyle${t.style}`) : "", u = c ? e.paras[c.para] : void 0, d = new Mt(), p = [], m = !0;
			n === "document" && r === 0 && p.push(...se(t, s));
			let h = s.numId ? re(s, Math.min(8, Math.max(0, s.level || 0))) : null;
			h && (s = {
				...s,
				numId: 0
			}, p.push({
				kind: "text",
				text: h.text + " ",
				char: e.chars[h.char] ? h.char : t.char
			}));
			let g = (r = !1) => {
				if (!p.length && !r) return;
				let a = !p.some((e) => [
					"text",
					"image",
					"shape",
					"group",
					"equation",
					"field",
					"note",
					"ruby"
				].includes(e.kind));
				d.append(`<w:p><w:pPr>${l}${f(m ? {
					...s,
					pageBreak: t.pageBreak || s.pageBreak
				} : {
					...s,
					numId: 0,
					heading: 0,
					pageBreak: !1
				}, u)}${a && t.char !== void 0 ? Vt(e.chars[t.char]) : ""}</w:pPr>${m && t.columnBreak ? "<w:r><w:br w:type=\"column\"/></w:r>" : ""}${Fe(p, n, i)}</w:p>`), m = !1, p = [], o = !1;
			};
			for (let e of t.runs) e.kind === "table" || e.kind === "blocks" ? (m && !p.length && (t.pageBreak || t.columnBreak) ? (d.append(`<w:p><w:pPr>${t.pageBreak ? "<w:pageBreakBefore/>" : ""}<w:spacing w:before="0" w:after="0" w:line="1" w:lineRule="exact"/><w:rPr><w:sz w:val="2"/></w:rPr></w:pPr>${t.columnBreak ? "<w:r><w:br w:type=\"column\"/></w:r>" : ""}</w:p>`), m = !1, o = !1) : (g(), e.kind === "table" && o && d.append(Tt)), d.append(e.kind === "table" ? Le(e, n, r + 1) : I(e.blocks, n, r + 1, i)), o = e.kind === "table") : p.push(e);
			return g(!d.length), d.finish();
		}), u = a ? _e(i) : "";
		return u ? l.endsWith("</w:p>") ? l.slice(0, -6) + u + "</w:p>" : l + `<w:p>${u}</w:p>` : l;
	}
	let L = 0;
	function Ie(t, n) {
		let r = t.border || n.border, i = [["tl2br", !1], ["tr2bl", !0]].filter(([e]) => r?.[e] && r[e].style !== "nil");
		if (!i.length || !(t.width > 0 && t.height > 0)) return t.blocks;
		if (L) return e.warnings.add("Diagonal cell borders inside a text box are not drawn."), t.blocks;
		let a = t.padding || n.padding || {}, o = i.map(([e, n]) => ({
			kind: "shape",
			shape: "line",
			width: t.width,
			height: t.height,
			fill: null,
			flipV: n,
			line: Ve(r[e]),
			blocks: [],
			layout: {
				h: "column",
				v: "paragraph",
				x: -(Number(a.left) || 0),
				y: -(Number(a.top) || 0),
				hAlign: "left",
				vAlign: "top",
				wrap: "none",
				overlap: !0,
				inCell: !0,
				zOrder: 0
			}
		}));
		e.warnings.add("Diagonal cell borders are drawn as lines anchored in the cell.");
		let [s, ...c] = t.blocks;
		return s?.kind === "p" ? [{
			...s,
			runs: [...o, ...s.runs]
		}, ...c] : [{
			kind: "p",
			props: {
				line: 1,
				lineType: 1
			},
			runs: o
		}, ...t.blocks];
	}
	function Le(t, n, r) {
		let { rows: i, cols: a } = t;
		c(i > 0 && a > 0 && i * a <= s.cells);
		let o = Array.from({ length: i }, () => Array(a).fill(null)), l = Array(a).fill(0), u = Array.from({ length: i }, () => []);
		for (let e of t.cells) {
			c(Number.isInteger(e.col) && Number.isInteger(e.row) && Number.isInteger(e.colSpan) && Number.isInteger(e.rowSpan) && e.col >= 0 && e.row >= 0 && e.colSpan > 0 && e.rowSpan > 0 && e.col + e.colSpan <= a && e.row + e.rowSpan <= i, "The Hanword document has invalid table cell addresses."), u[e.row].push(e);
			for (let t = e.row; t < e.row + e.rowSpan; t++) for (let n = e.col; n < e.col + e.colSpan; n++) c(!o[t][n], "The Hanword document has overlapping table cells."), o[t][n] = e;
			e.colSpan === 1 && (l[e.col] = Math.max(l[e.col], e.width || 0));
		}
		for (let e of t.cells) {
			let t = Array.from({ length: e.colSpan }, (t, n) => e.col + n).filter((e) => !l[e]), n = l.slice(e.col, e.col + e.colSpan).reduce((e, t) => e + t, 0);
			for (let r of t) l[r] = Math.max(1, ((e.width || 7200 * e.colSpan) - n) / t.length);
		}
		let d = l.reduce((e, t) => e + (t || 7200), 0), p = new Mt(), m = t.caption && (t.captionSide === "TOP" || t.captionSide === "LEFT");
		m && p.append(I(t.caption, n, r)), p.append(`<w:tbl><w:tblPr><w:tblW w:w="${Pt($(d), 1)}" w:type="dxa"/>${[
			"left",
			"center",
			"right"
		].includes(t.align) ? Q("jc", t.align) : ""}${t.cellSpacing ? `<w:tblCellSpacing w:w="${Math.max(0, $(t.cellSpacing))}" w:type="dxa"/>` : ""}${Rt(t.border, "tblBorders")}${zt(t.border)}<w:tblLayout w:type="fixed"/>${Bt(t.padding, "tblCellMar")}</w:tblPr><w:tblGrid>${l.map((e) => `<w:gridCol w:w="${Pt(Math.max(1, $(e || 7200)), 1)}"/>`).join("")}</w:tblGrid>`);
		let h = +!!t.repeatHeader;
		for (; h && h < i && u[h].length && u[h].every((e) => e.header);) h++;
		t.cells.some((e) => e.row < h && e.row + e.rowSpan > h) && (h = 0);
		for (let s = 0; s < i; s++) {
			let i = u[s], c = Math.max(0, ...i.filter((e) => e.rowSpan === 1).map((e) => e.height || 0)), d = o[s].some((e) => e?.rowSpan > 1) && o[s].every((e) => !e || e.blocks.every((e) => e.kind === "p" && e.runs.every((e) => [
				"image",
				"shape",
				"group"
			].includes(e.kind) || e.kind === "text" && !e.text.trim())));
			p.append(`<w:tr><w:trPr>${t.cantSplit ? "<w:cantSplit/>" : ""}${c ? `<w:trHeight w:val="${Pt($(c), 1)}" w:hRule="${d ? "exact" : "atLeast"}"/>` : ""}${s < h ? "<w:tblHeader/>" : ""}</w:trPr>`);
			for (let i = 0; i < a;) {
				let a = o[s][i];
				if (!a) {
					p.append("<w:tc><w:p/></w:tc>"), i++;
					continue;
				}
				let c = s !== a.row, u = !L && x(a), d = !L && !u && w(a);
				L && (x(a) || w(a)) && e.warnings.add("A decorative cell fill inside a text box keeps its base color.");
				let m = u || d ? {
					left: 0,
					top: 0,
					right: 0,
					bottom: 0
				} : a.padding;
				p.append(`<w:tc><w:tcPr><w:tcW w:w="${Pt($(a.width || l.slice(a.col, a.col + a.colSpan).reduce((e, t) => e + t, 0)), 1)}" w:type="dxa"/>${a.colSpan > 1 ? Q("gridSpan", a.colSpan) : ""}${a.rowSpan > 1 ? Q("vMerge", c ? "continue" : "restart") : ""}${Rt(a.border || t.border, "tcBorders")}${zt(a.border)}${Bt(m, "tcMar")}${a.direction ? Q("textDirection", a.direction) : ""}${Q("vAlign", a.align || "top")}</w:tcPr>`);
				let h = c ? "" : u || d ? `<w:p><w:pPr>${f({
					line: a.height,
					lineType: 1
				})}${Vt({ size: 100 })}</w:pPr>${we(u ? ee(a) : {
					...a.pictureFill,
					width: a.width,
					height: a.height
				}, n)}</w:p>` : I(Ie(a, t), n, r);
				p.append(h + (!h || !h.endsWith("</w:p>") ? "<w:p/>" : "") + "</w:tc>"), i += a.colSpan;
			}
			p.append("</w:tr>");
		}
		return p.append("</w:tbl>"), t.caption && !m && p.append(I(t.caption, n, r)), p.finish();
	}
	let Re = e.sections.some((e) => [...e.headers || [], ...e.footers || []].some((e) => e.type === "even" || e.type === "odd") || /^(OUTSIDE|INSIDE)_/.test(e.pageNumber?.position || "")), ze = {
		header: /* @__PURE__ */ new Map(),
		footer: /* @__PURE__ */ new Map()
	}, Be = null, Ve = (e) => ({
		color: e.color || "000000",
		width: Math.max(12.5, (e.size || 4) * 12.5) * (e.style === "double" || /^thick|^thin/.test(e.style || "") ? 2.5 : e.style === "thick" ? 2 : 1),
		style: {
			dashed: "DASH",
			dotted: "DOT",
			dotDash: "DASH_DOT",
			dotDotDash: "DASH_DOT_DOT"
		}[e.style] || "SOLID",
		cap: "FLAT"
	});
	function He(t) {
		let n = t.pageBorder?.border, r = t.page || {
			width: 59528,
			height: 84189,
			left: 8504,
			right: 8504,
			top: 7200,
			bottom: 7200
		}, i = n && [
			"top",
			"left",
			"bottom",
			"right"
		].map((e) => n[e]).find((e) => e && e.style !== "nil");
		if (!i) return null;
		let a = t.pageBorder.offset || {}, o = (e) => Math.max(0, Number(a[e]) || 0), s = t.pageBorder.fromText ? {
			x: r.left - o("left"),
			y: r.top - o("top"),
			width: r.width - r.left - r.right + o("left") + o("right"),
			height: r.height - r.top - r.bottom + o("top") + o("bottom")
		} : {
			x: o("left"),
			y: o("top"),
			width: r.width - o("left") - o("right"),
			height: r.height - o("top") - o("bottom")
		};
		return s.width > 0 && s.height > 0 ? (e.warnings.add("Page borders are drawn as a rectangle anchored in the page header."), {
			kind: "p",
			props: {
				line: 1,
				lineType: 1
			},
			runs: [{
				kind: "shape",
				shape: "rect",
				width: s.width,
				height: s.height,
				fill: null,
				line: Ve(i),
				blocks: [],
				layout: {
					h: "page",
					v: "page",
					x: s.x,
					y: s.y,
					hAlign: "left",
					vAlign: "top",
					wrap: "none",
					behind: !0,
					overlap: !0,
					zOrder: 0
				}
			}]
		}) : null;
	}
	function Ue(t) {
		let n = "";
		t.pageNumber && (Be = t.pageNumber);
		let r = Be, a = /TOP/.test(r?.position || "") ? "header" : "footer", o = !!(t.hideFirstHeader || t.hideFirstFooter || t.hideFirstPageNum);
		function s(e) {
			let n = r.position;
			return {
				kind: "p",
				props: { align: n.includes("CENTER") ? "center" : n.includes("LEFT") ? "left" : n.includes("RIGHT") || n.startsWith("OUTSIDE") === (e !== "even") ? "right" : "left" },
				runs: [
					{
						kind: "text",
						text: r.prefix || "",
						char: r.char
					},
					{
						kind: "field",
						instruction: "PAGE",
						text: String(t.pageStart || 1),
						char: r.char
					},
					{
						kind: "text",
						text: r.suffix || "",
						char: r.char
					}
				]
			};
		}
		for (let [e, c] of [["header", t.headers], ["footer", t.footers]]) {
			let l = ze[e];
			for (let e of c || []) {
				let t = e.type === "odd" ? "default" : e.type || "default";
				l.set(t, e.blocks), Re && t === "default" && e.type !== "odd" && l.set("even", e.blocks);
			}
			let d = r && r.position && r.position !== "NONE" && e === a, f = e === "header" ? He(t) : null, p = /* @__PURE__ */ new Map();
			for (let e of Re ? ["default", "even"] : ["default"]) {
				let t = [...l.get(e) || []];
				d && t.push(s(e)), f && t.unshift(f), (t.length || l.has(e)) && p.set(e, t);
			}
			if (o) {
				let n = t.pageStart && t.pageStart % 2 == 0 ? "even" : "default", r = t[e === "header" ? "hideFirstHeader" : "hideFirstFooter"], i = r ? [] : [...l.get("first") || l.get(n) || l.get("default") || []];
				!r && d && !t.hideFirstPageNum && i.push(s(n)), f && i.unshift(f), p.set("first", i);
			}
			let m = /* @__PURE__ */ new Map();
			for (let [t, r] of p) {
				let a = `${e}${++u}`, o = I(r, a) || "<w:p/>", s = !i.get(a)?.size && m.get(o);
				s || (be(a, e, o, e === "header" ? "hdr" : "ftr"), s = ye("document", e, `${a}.xml`), i.get(a)?.size || m.set(o, s)), n += `<w:${e}Reference w:type="${t}" r:id="${s}"/>`;
			}
		}
		for (let e of ["footNote", "endNote"]) if (t[e]) {
			let r = t[e], i = e.toLowerCase();
			n += `<w:${i}Pr>${Q("numFmt", Pe(r.format || "decimal"))}${Q("numStart", Math.max(1, r.start || 1))}${Q("numRestart", r.restart || "continuous")}</w:${i}Pr>`;
		}
		let l = t.page || {
			width: 59528,
			height: 84189,
			left: 8504,
			right: 8504,
			top: 7200,
			bottom: 7200,
			header: 3600,
			footer: 3600,
			gutter: 0
		};
		c(l.width > 0 && l.height > 0 && l.width <= 1e6 && l.height <= 1e6), ($(l.width) < 1 || $(l.height) < 1) && (e.warnings.add("A page size too small for DOCX was replaced by Letter."), l = {
			...l,
			width: 61200,
			height: 79200
		});
		let d = Math.max($(l.width), $(l.height)) / Nt;
		d > 1 && (e.warnings.add("A page larger than the 22-inch DOCX page-size limit was scaled down to fit it."), l = Object.fromEntries(Object.entries(l).map(([e, t]) => [e, typeof t == "number" ? t / d : t]))), n += `<w:type w:val="${t.breakType || "nextPage"}"/><w:pgSz w:w="${Math.max(1, $(l.width))}" w:h="${Math.max(1, $(l.height))}"${l.width > l.height ? " w:orient=\"landscape\"" : ""}/><w:pgMar ${[
			"top",
			"right",
			"bottom",
			"left",
			"header",
			"footer",
			"gutter"
		].map((e) => `w:${e}="${Pt($(l[e]))}"`).join(" ")}/>`, t.pageBorder?.border && (n += `<w:pgBorders w:offsetFrom="${t.pageBorder.fromText ? "text" : "page"}">${[
			"top",
			"left",
			"bottom",
			"right"
		].map((e) => {
			let n = t.pageBorder.border[e];
			return n && n.style !== "nil" ? `<w:${e} w:val="${J(n.style)}" w:sz="${Lt(n.size)}"${Ft(t.pageBorder.offset?.[e] ?? 0)} w:color="${J(n.color || "auto")}"/>` : "";
		}).join("")}</w:pgBorders>`), (t.pageStart || r?.format) && (n += `<w:pgNumType${t.pageStart ? ` w:start="${Math.max(1, Math.round(t.pageStart))}"` : ""}${r?.format ? ` w:fmt="${J(Pe(r.format))}"` : ""}/>`);
		let f = t.columns || 1, p = t.columnSizes || [];
		c(Number.isInteger(f) && f > 0 && f <= 45, "This Hanword column layout exceeds the DOCX limit of 45 columns.");
		let m = p.length === f && p.every((e) => e.width > 0 && e.gap >= 0);
		return n += `<w:cols w:num="${f}" w:space="${Math.max(0, $(t.columnGap ?? 3600))}"${m ? " w:equalWidth=\"0\"" : ""}${t.columnSeparator ? " w:sep=\"1\"" : ""}>${m ? p.map((e) => `<w:col w:w="${$(e.width)}" w:space="${$(e.gap)}"/>`).join("") : ""}</w:cols>`, o && (n += "<w:titlePg/>"), t.direction && (n += Q("textDirection", t.direction)), `<w:sectPr>${n}</w:sectPr>`;
	}
	function Ke(e, t) {
		let n = `<w:p><w:pPr>${t}</w:pPr></w:p>`;
		if (!e.endsWith("</w:p>")) return e + n;
		let r = 0, i = e.length;
		for (;;) {
			let t = e.lastIndexOf("<w:p>", i - 1), a = e.lastIndexOf("</w:p>", i - 1);
			if (t < 0) return e + n;
			if (a > t) {
				r += 1, i = a;
				continue;
			}
			if (--r, i = t, r === 0) break;
		}
		let a = i + 5;
		if (e.startsWith("<w:pPr>", a)) {
			let n = e.indexOf("</w:pPr>", a);
			return e.slice(0, n) + t + e.slice(n);
		}
		return e.slice(0, a) + `<w:pPr>${t}</w:pPr>` + e.slice(a);
	}
	let qe = new Mt(), R = he();
	for (let [t, n] of e.sections.entries()) {
		if (n.lineNumbers) {
			let e = ie;
			ie = {
				...n.lineNumbers,
				countBy: Math.max(1, n.lineNumbers.countBy || 1),
				start: Math.max(1, n.lineNumbers.start || 1),
				previousY: void 0
			}, ie.n = e && n.lineNumbers.restart === "continuous" ? e.n : ie.start - 1;
		} else ie = null;
		let r = I(n.blocks, "document", 0, R), i = Ue(n);
		if (t === e.sections.length - 1) {
			qe.append(r);
			let e = _e(R);
			e && qe.append(`<w:p>${e}</w:p>`), qe.append(i);
		} else qe.append(Ke(r, i));
	}
	if (be("document", "document.main", `<w:body>${qe.finish()}</w:body>`, "document"), be("styles", "styles", `<w:docDefaults><w:rPrDefault>${Vt(e.chars[0], { withLang: !0 })}</w:rPrDefault><w:pPrDefault><w:pPr><w:spacing w:after="0"/></w:pPr></w:pPrDefault></w:docDefaults><w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/></w:style>` + Z(e.styles, (t, n) => t ? `<w:style w:type="${t.type || "paragraph"}" w:styleId="HwpStyle${n}"><w:name w:val="${J(t.name?.replaceAll(",", " "))}"/>${t.type === "character" ? "" : Q("basedOn", "Normal")}${t.type === "character" ? "" : `<w:pPr>${f(e.paras[t.para])}</w:pPr>`}${Vt(e.chars[t.char], { withLang: !0 })}</w:style>` : ""), "styles"), ye("document", "styles", "styles.xml"), v.size) {
		let t = new Mt(), n = (e) => {
			let t = [...e];
			for (; t.length && t.length < 9;) t.push({
				...t.at(-1),
				level: t.length
			});
			return t;
		};
		for (let { id: r, levels: i } of v.values()) t.append(`<w:abstractNum w:abstractNumId="${r}">${Q("multiLevelType", "multilevel")}${Z(n(i), (t) => {
			let n = (t.text || `^${t.level + 1}.`).replace(/\^([1-9])/g, "%$1").replace(/\^[nN]/g, (e) => Array.from({ length: t.level + 1 }, (e, t) => `%${t + 1}`).join(".") + (e === "^N" ? "." : ""));
			return `<w:lvl w:ilvl="${t.level}">${Q("start", t.start || 1)}${Q("numFmt", Pe(t.format))}${Q("lvlText", n)}${Q("lvlJc", t.align || "left")}${e.chars[t.char] ? Vt(e.chars[t.char]) : ""}</w:lvl>`;
		})}</w:abstractNum>`);
		for (let { id: e } of v.values()) t.append(`<w:num w:numId="${e}">${Q("abstractNumId", e)}</w:num>`);
		be("numbering", "numbering", t.finish(), "numbering"), ye("document", "numbering", "numbering.xml");
	}
	be("settings", "settings", (e.sections[0]?.defaultTab ? Q("defaultTabStop", Math.max(1, Math.min(31680, $(e.sections[0].defaultTab)))) : "") + (Re ? "<w:evenAndOddHeaders/>" : "") + "<w:compat/>", "settings"), ye("document", "settings", "settings.xml");
	let Je = Z(le, (e) => {
		let t = /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ$/.test(e.date || "") ? ` w:date="${J(e.date)}"` : "";
		return `<w:comment w:id="${e.id}" w:author="${J(e.author || "")}"${t}>${Et(I(e.blocks, "comments"))}</w:comment>`;
	}), z = {
		footnotes: [],
		endnotes: []
	};
	for (let e = !0; e;) {
		e = !1;
		for (let t of ["footnotes", "endnotes"]) {
			let n = t.slice(0, -1);
			for (; z[t].length < ce[t].length;) {
				let r = ce[t][z[t].length], i = [...r.blocks], a = {
					kind: "noteLabel",
					end: t === "endnotes"
				};
				i[0]?.kind === "p" ? i[0] = {
					...i[0],
					runs: [a, ...i[0].runs]
				} : i.unshift({
					kind: "p",
					runs: [a]
				}), z[t].push(`<w:${n} w:id="${r.id}">${Et(I(i, t))}</w:${n}>`), e = !0;
			}
		}
	}
	for (let e of ["footnotes", "endnotes"]) if (z[e].length) {
		let t = e.slice(0, -1), n = new Mt();
		n.append(`<w:${t} w:type="separator" w:id="-1"><w:p><w:r><w:separator/></w:r></w:p></w:${t}><w:${t} w:type="continuationSeparator" w:id="0"><w:p><w:r><w:continuationSeparator/></w:r></w:p></w:${t}>`);
		for (let t of z[e]) n.append(t);
		be(e, e, n.finish(), e);
	}
	le.length && be("comments", "comments", Je, "comments");
	let Ye = "";
	e.metadata && Object.values(e.metadata).some(Boolean) && (h("docProps/core.xml", `${kt}<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:dcterms="http://purl.org/dc/terms/" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">${Object.entries(e.metadata).map(([e, t]) => {
		if ((e === "created" || e === "modified") && /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d+)?Z$/.test(t)) return `<dcterms:${e} xsi:type="dcterms:W3CDTF">${J(t)}</dcterms:${e}>`;
		let n = {
			title: "dc:title",
			subject: "dc:subject",
			creator: "dc:creator",
			description: "dc:description",
			language: "dc:language",
			keywords: "cp:keywords",
			lastModifiedBy: "cp:lastModifiedBy"
		}[e];
		return n && t ? `<${n}>${J(t)}</${n}>` : "";
	}).join("")}</cp:coreProperties>`), r.push("<Override PartName=\"/docProps/core.xml\" ContentType=\"application/vnd.openxmlformats-package.core-properties+xml\"/>"), Ye = "<Relationship Id=\"rId2\" Type=\"http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties\" Target=\"docProps/core.xml\"/>");
	let Xe = (e) => e.replace(/[<>"{}|\\^`\s]/g, (e) => encodeURIComponent(e));
	for (let [e, t] of i) h(`word/_rels/${e}.xml.rels`, `${kt}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${Z(t.values(), (e) => `<Relationship Id="${e.id}" Type="${Ot}/${e.type}" Target="${J(e.external ? Xe(e.target) : e.target)}"${e.external ? " TargetMode=\"External\"" : ""}/>`)}</Relationships>`);
	return h("_rels/.rels", `${kt}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="${Ot}/officeDocument" Target="word/document.xml"/>${Ye}</Relationships>`), h("[Content_Types].xml", `${kt}<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>${Z(r)}</Types>`), o(Object.fromEntries(Object.entries(t).map(([e, t]) => [e, e.startsWith("word/media/") ? [t, { level: 0 }] : t])), { level: 6 });
}
//#endregion
//#region src/lib/hwp/prepare-images.js
var Wt = 15e3;
function Gt(e) {
	let t = [];
	function n(e, r = 0) {
		c(r <= s.depth);
		for (let i of e || []) {
			if (i.kind === "image" && t.push(i), i.pictureFill?.kind === "image" && t.push(i.pictureFill), i.runs && n(i.runs, r + 1), i.blocks && n(i.blocks, r + 1), i.children && n(i.children, r + 1), i.cells) for (let e of i.cells) e.pictureFill?.kind === "image" && t.push(e.pictureFill), n(e.blocks, r + 1);
			i.caption && n(i.caption, r + 1), i.comment && n(i.comment.blocks, r + 1);
		}
	}
	for (let t of e.sections) {
		n(t.blocks);
		for (let e of [...t.headers || [], ...t.footers || []]) n(e.blocks);
	}
	return t;
}
function Kt(e, t) {
	v(e, t);
	let n = document.createElement("canvas");
	return n.width = e, n.height = t, c(n.getContext("2d"), "Image conversion is unavailable in this browser."), n;
}
async function qt(e) {
	let t = URL.createObjectURL(e), n = new Image();
	try {
		return await new Promise((e, r) => {
			let i = setTimeout(() => {
				n.src = "", r(/* @__PURE__ */ Error("Picture decoding timed out."));
			}, Wt);
			n.onload = () => {
				clearTimeout(i), e();
			}, n.onerror = () => {
				clearTimeout(i), r(/* @__PURE__ */ Error("The picture data could not be decoded."));
			}, n.src = t;
		}), v(n.naturalWidth, n.naturalHeight), n;
	} finally {
		URL.revokeObjectURL(t);
	}
}
function Jt(e, t) {
	let n = (e, t, n) => Math.max(t, Math.min(n, e || 0)), r = n(t.brightness, -100, 100) * 2.55, i = n(t.contrast, -100, 100) / 100, a = i >= 1 ? 1e4 : (1 + i) / (1 - i), o = 1 - n(t.transparency, 0, 1);
	for (let i = 0; i < e.length; i += 4) {
		let s = e[i], c = e[i + 1], l = e[i + 2];
		(t.effect === "GRAY_SCALE" || t.effect === "BLACK_WHITE") && (s = c = l = .299 * s + .587 * c + .114 * l, t.effect === "BLACK_WHITE" && (s = c = l = s >= 128 ? 255 : 0)), e[i] = n(Math.round((s - 127.5) * a + 127.5 + r), 0, 255), e[i + 1] = n(Math.round((c - 127.5) * a + 127.5 + r), 0, 255), e[i + 2] = n(Math.round((l - 127.5) * a + 127.5 + r), 0, 255), e[i + 3] = Math.round(e[i + 3] * o);
	}
}
async function Yt(e, t, n) {
	let r;
	if (e.ext === "tif") {
		let t = await y(e.bytes), { width: i, height: a, pixels: o, orientation: s } = t, c = Kt(i, a);
		c.getContext("2d").putImageData(new ImageData(new Uint8ClampedArray(o.buffer), i, a), 0, 0), r = Kt(s >= 5 && s <= 8 ? a : i, s >= 5 && s <= 8 ? i : a);
		let l = r.getContext("2d"), u = {
			2: [
				-1,
				0,
				0,
				1,
				i,
				0
			],
			3: [
				-1,
				0,
				0,
				-1,
				i,
				a
			],
			4: [
				1,
				0,
				0,
				-1,
				0,
				a
			],
			5: [
				0,
				1,
				1,
				0,
				0,
				0
			],
			6: [
				0,
				1,
				-1,
				0,
				a,
				0
			],
			7: [
				0,
				-1,
				-1,
				0,
				a,
				i
			],
			8: [
				0,
				-1,
				1,
				0,
				0,
				i
			]
		};
		u[s] && l.setTransform(...u[s]), l.drawImage(c, 0, 0), c.width = c.height = 0, t.multiplePages && n.add("Only the first page of a multipage TIFF picture is displayed.");
	} else {
		let i, a, o;
		if (e.ext === "emf" || e.ext === "wmf") {
			let r = g(t), s = Math.min(2 / 75, 4096 / Math.max(r.width, r.height));
			a = Math.max(1, Math.round(r.width * s)), o = Math.max(1, Math.round(r.height * s)), v(a, o);
			let { metafileSvg: c } = await import("./metafile-US_4g9u1.js");
			i = await c(e, a, o), n.add("WMF/EMF pictures are rendered as PNG for editing; advanced metafile drawing commands may differ.");
		} else e.dimensions && v(e.dimensions.width, e.dimensions.height), i = new Blob([e.bytes], { type: _[e.ext] });
		let s = await qt(i);
		r = Kt(a || s.naturalWidth, o || s.naturalHeight), r.getContext("2d").drawImage(s, 0, 0, r.width, r.height), (e.ext === "webp" || e.ext === "gif") && n.add("Converted animated pictures retain their first frame.");
	}
	return r;
}
var Xt = 37.5;
function Zt(e) {
	return e.kind === "shape" ? !e.pictureFill && !e.shadow && !(e.blocks || []).some((e) => e.kind !== "p" || (e.runs || []).some((e) => e.kind !== "text" || e.text.trim())) : e.kind === "group" && e.children.every((e) => e.kind === "shape" && Zt(e));
}
function Qt(e, t, n, r = 0, i = 0) {
	let a = t.width * n, o = t.height * n, s = (t.x || 0) * n + r, c = (t.y || 0) * n + i;
	if (!(a >= 0 && o >= 0) || !a && !o) return;
	e.save(), e.translate(s + a / 2, c + o / 2), t.rotation && e.rotate(t.rotation * Math.PI / 180), e.scale(t.flipH ? -1 : 1, t.flipV ? -1 : 1), e.translate(-a / 2, -o / 2);
	let l = new Path2D(), u = t.coordWidth > 0 ? a / t.coordWidth : 1, d = t.coordHeight > 0 ? o / t.coordHeight : 1, f = !0;
	switch (t.shape) {
		case "ellipse":
			l.ellipse(a / 2, o / 2, a / 2, o / 2, 0, 0, Math.PI * 2);
			break;
		case "roundRect": {
			let e = Math.min(a, o) / 2 * Math.max(0, Math.min(100, t.roundness ?? 33)) / 100;
			l.roundRect(0, 0, a, o, e);
			break;
		}
		case "line":
			l.moveTo(0, 0), l.lineTo(a, o), f = !1;
			break;
		case "polygon":
			(t.points || []).forEach((e, t) => l[t ? "lineTo" : "moveTo"](e.x * u, e.y * d)), l.closePath();
			break;
		case "custom":
			f = (t.path || []).some((e) => e.kind === "close");
			for (let e of t.path || []) e.kind === "move" ? l.moveTo(e.x * u, e.y * d) : e.kind === "line" ? l.lineTo(e.x * u, e.y * d) : e.kind === "cubic" ? l.bezierCurveTo(e.x1 * u, e.y1 * d, e.x2 * u, e.y2 * d, e.x * u, e.y * d) : l.closePath();
			break;
		default: l.rect(0, 0, a, o);
	}
	let p = (e, t = 1) => `rgba(${parseInt(e.slice(0, 2), 16)},${parseInt(e.slice(2, 4), 16)},${parseInt(e.slice(4, 6), 16)},${t})`;
	if (f && (t.fill || t.gradient?.colors?.length > 1)) {
		if (t.gradient?.colors?.length > 1) {
			let n = (t.gradient.angle || 0) % 360 * Math.PI / 180, r = e.createLinearGradient(a / 2 - Math.cos(n) * a / 2, o / 2 - Math.sin(n) * o / 2, a / 2 + Math.cos(n) * a / 2, o / 2 + Math.sin(n) * o / 2);
			t.gradient.colors.forEach((e, t, n) => r.addColorStop(t / (n.length - 1), p(e))), e.fillStyle = r;
		} else e.fillStyle = p(t.fill, t.fillAlpha ?? 1);
		e.fill(l);
	}
	let m = t.line || {};
	if (m.style !== "NONE" && (m.width ?? 33) >= 0) {
		e.lineWidth = Math.max(1, (m.width || 33) * n), e.strokeStyle = p(m.color || "000000"), e.lineCap = m.cap === "ROUND" ? "round" : "butt";
		let t = e.lineWidth;
		e.setLineDash({
			DASH: [3 * t, t],
			DOT: [t, t],
			DASH_DOT: [
				3 * t,
				t,
				t,
				t
			],
			DASH_DOT_DOT: [
				3 * t,
				t,
				t,
				t,
				t,
				t
			],
			LONG_DASH: [6 * t, t]
		}[m.style] || []), e.stroke(l);
	}
	e.restore();
}
function $t(e) {
	let t = Math.min(1 / Xt, 2048 / Math.max(e.width, e.height, 1)), n = Math.max(1, Math.round(e.width * t)), r = Math.max(1, Math.round(e.height * t)), i = Kt(n, r), a = i.getContext("2d");
	if (e.kind === "group") for (let n of e.children) Qt(a, n, t);
	else Qt(a, e, t);
	let o = a.getImageData(0, 0, n, r).data;
	return i.width = i.height = 0, p(M({
		pixels: o,
		width: n,
		height: r
	}), "png");
}
function en(e, t = $t) {
	let n = !1;
	function r(e, i = 0) {
		c(i <= s.depth);
		for (let a of e || []) {
			if (a.kind === "p" && a.runs) {
				a.runs.some((e) => e.kind === "text" && e.text.trim()) && a.runs.forEach((e, r) => {
					if (["shape", "group"].includes(e.kind) && !e.layout && e.width > 0 && e.height > 0 && Zt(e)) try {
						a.runs[r] = {
							kind: "image",
							image: t(e),
							width: e.width,
							height: e.height,
							alt: e.alt || "Drawing",
							effects: {},
							adjustments: {}
						}, n = !0;
					} catch {}
				});
				for (let e of a.runs) {
					if (e.blocks && r(e.blocks, i + 1), e.cells) for (let t of e.cells) r(t.blocks, i + 1);
					e.caption && r(e.caption, i + 1);
				}
			}
			if (a.kind === "table") for (let e of a.cells) r(e.blocks, i + 1);
		}
	}
	for (let t of e.sections) {
		r(t.blocks);
		for (let e of [...t.headers || [], ...t.footers || []]) r(e.blocks);
	}
	return n && e.warnings.add("Drawings treated as characters inside text are converted to pictures so they keep their place in the line."), n;
}
var tn = 12e4, nn = (e) => {
	let t = {
		tif: "TIFF",
		jpg: "JPEG"
	}[String(e || "").toLowerCase()] || String(e || "").toUpperCase();
	return `${/^[AEIOU]/.test(t) ? "An" : "A"} ${t}`;
}, rn = (e) => e instanceof d ? `: ${e.message}` : ".";
async function an(e, { now: t = () => performance.now(), budgetMs: n = tn } = {}) {
	typeof document < "u" && typeof Path2D < "u" && en(e);
	let r = Gt(e), i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map(), o = 0, l = 0, u = t() + n;
	for (let e of r) {
		let t = g(e), n = a.get(e.image);
		(!n || Math.max(t.width, t.height) > Math.max(n.width, n.height)) && a.set(e.image, t);
	}
	for (let n of r) {
		let r = n.image, f = p(r.bytes, r.ext), h = n.adjustments || {};
		if (!m(f.bytes)) {
			e.warnings.add(`${nn(f.ext)} picture has unrecognized or damaged image data.`), d(n);
			continue;
		}
		let g = h.brightness || h.contrast || h.transparency || ["GRAY_SCALE", "BLACK_WHITE"].includes(h.effect);
		if (!(g || [
			"bmp",
			"webp",
			"tif",
			"wmf",
			"emf"
		].includes(f.ext))) {
			try {
				f.dimensions && v(Math.ceil(f.dimensions.width), Math.ceil(f.dimensions.height));
			} catch (t) {
				e.warnings.add(`${nn(f.ext)} picture could not be imported${rn(t)}`), d(n);
				continue;
			}
			Object.assign(r, f);
			continue;
		}
		i.has(r) || i.set(r, /* @__PURE__ */ new Map());
		let _ = i.get(r), y = JSON.stringify([
			h.brightness || 0,
			h.contrast || 0,
			h.transparency || 0,
			h.effect || "REAL_PIC"
		]);
		if (_.has(y)) {
			let e = _.get(y);
			e ? (n.image = e, delete n.adjustments) : d(n);
			continue;
		}
		if (t() > u) {
			e.warnings.add("Converting the pictures took too long; the remaining ones were left out."), _.set(y, null), d(n);
			continue;
		}
		let b;
		try {
			f.dimensions && !["emf", "wmf"].includes(f.ext) && (v(Math.ceil(f.dimensions.width), Math.ceil(f.dimensions.height)), c(l + f.dimensions.width * f.dimensions.height <= 67108864, "The document exceeds the 64 megapixel picture conversion budget."));
			let t;
			f.ext === "bmp" ? t = De(f.bytes) : (b = await Yt(f, {
				...n,
				...a.get(r)
			}, e.warnings), t = {
				pixels: b.getContext("2d").getImageData(0, 0, b.width, b.height).data,
				width: b.width,
				height: b.height
			}), l += t.width * t.height, c(l <= 67108864, "The document exceeds the 64 megapixel picture conversion budget."), g && (Jt(t.pixels, h), e.warnings.add("Picture color adjustments and transparency are applied to the imported pixels; their appearance can differ slightly from Hanword."));
			let i = M(t);
			o += i.length, c(o <= s.expanded, "Converted pictures exceed the 96 MB output limit.");
			let u = p(i, "png");
			_.set(y, u), n.image = u, delete n.adjustments;
		} catch (t) {
			e.warnings.add(`${nn(f.ext)} picture could not be converted${rn(t)}`), _.set(y, null), d(n);
		} finally {
			b && (b.width = b.height = 0);
		}
	}
	function d(e) {
		e.kind = "text", e.text = `[Picture unavailable${e.alt ? ": " + e.alt : ""}]`, delete e.image;
	}
}
//#endregion
//#region src/lib/hwp/prepare-fonts.js
var on = [
	"Malgun Gothic",
	"Apple SD Gothic Neo",
	"Noto Sans CJK KR",
	"Noto Sans KR",
	"Arial",
	"Liberation Sans",
	"DejaVu Sans"
], sn = [
	"Batang",
	"AppleMyungjo",
	"Noto Serif CJK KR",
	"Noto Serif KR",
	"Times New Roman",
	"Liberation Serif"
], cn = [
	"Consolas",
	"Menlo",
	"Liberation Mono",
	"Courier New"
], ln = (e) => /바탕|명조|궁서|batang|myeongjo|gungsuh|serif|times/i.test(e) ? sn : /mono|courier|consolas/i.test(e) ? cn : on, un = [
	["맑은 고딕", "Malgun Gothic"],
	["바탕", "Batang"],
	["바탕체", "BatangChe"],
	["돋움", "Dotum"],
	["돋움체", "DotumChe"],
	["굴림", "Gulim"],
	["굴림체", "GulimChe"],
	["궁서", "Gungsuh"],
	["궁서체", "GungsuhChe"],
	["함초롬바탕", "HCR Batang"],
	["함초롬돋움", "HCR Dotum"]
], dn = (e) => un.find((t) => t.some((t) => t.toLowerCase() === e.toLowerCase())) || [];
async function fn(e) {
	if (typeof FontFace > "u") return;
	let t = /* @__PURE__ */ new Map(), n = (e) => (t.has(e) || t.set(e, Promise.resolve().then(() => new FontFace("Documents font probe", `local(${JSON.stringify(e)})`).load()).then(() => !0, () => !1)), t.get(e)), r = [...new Set(e.chars.flatMap((e) => [e?.font, e?.eastAsia]).filter(Boolean))], i = /* @__PURE__ */ new Map();
	await Promise.all(r.slice(0, 256).map(async (t) => {
		if (await n(t)) return;
		let r = e.fontFallbacks?.get(t) || [], a = [
			...dn(t),
			...r.flatMap((e) => [e, ...dn(e)]),
			...ln(t).flatMap((e) => [e, ...dn(e)])
		];
		for (let e of new Set(a)) if (await n(e)) {
			i.set(t, e);
			break;
		}
	}));
	for (let t of e.chars) for (let e of ["font", "eastAsia"]) i.has(t?.[e]) && (t[e] = i.get(t[e]));
	if (i.size) {
		let t = [...i].map(([e, t]) => `${e} → ${t}`);
		e.warnings.add(`Unavailable fonts were replaced with installed fonts in the editable copy: ${t.slice(0, 8).join("; ")}${t.length > 8 ? `; and ${t.length - 8} more` : ""}.`);
	}
}
//#endregion
//#region src/lib/hwp/index.js
var pn = "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
async function mn(e) {
	c(e?.size <= s.file, "Hanword imports are limited to 32 MB per file.");
	let t;
	try {
		t = new Uint8Array(await (e.arrayBuffer ? e.arrayBuffer() : new Promise((t, n) => {
			let r = new FileReader();
			r.onload = () => t(r.result), r.onerror = () => n(r.error), r.readAsArrayBuffer(e);
		})));
	} catch {
		throw new d("This Hanword file could not be read. Try opening it again.");
	}
	c(t.length <= s.file, "Hanword imports are limited to 32 MB per file.");
	try {
		let e, n;
		if (t[0] === 208 && t[1] === 207) n = "HWP", e = rt(t);
		else if (t[0] === 80 && t[1] === 75) n = "HWPX", e = mt(t);
		else if (new TextDecoder().decode(t.subarray(0, 17)) === "HWP Document File") throw new d("HWP 3 (Hanword 97) is not supported. Save this file as HWP 5 or HWPX in Hanword first.");
		else throw new d("This file is not a valid Hanword HWP or HWPX document.");
		return await an(e), await fn(e), {
			blob: new Blob([Ut(e)], { type: pn }),
			format: n,
			warnings: [...e.warnings]
		};
	} catch (e) {
		throw e instanceof d ? e : new d("This Hanword file could not be converted. It may be damaged or use unsupported document features.");
	}
}
//#endregion
export { mn as convertHanword };
