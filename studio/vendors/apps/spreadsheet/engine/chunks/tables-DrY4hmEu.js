import { A as e, E as t, P as n, S as r, x as i } from "./refs-C5vhAR3V.js";
import { B as a, G as o, H as s, K as c, L as l, U as u, V as d, W as f, d as p, f as m, i as h, u as g, x as _, z as v } from "./format-7BXKyAOf.js";
//#region \0rolldown/runtime.js
var y = Object.defineProperty, b = (e, t) => () => (t || (e((t = { exports: {} }).exports, t), e = null), t.exports), x = (e, t) => {
	let n = {};
	for (var r in e) y(n, r, {
		get: e[r],
		enumerable: !0
	});
	return t || y(n, Symbol.toStringTag, { value: "Module" }), n;
};
//#endregion
//#region src/core/fill-color.js
function S(e) {
	return e === "transparent" ? e : e === "windowtext" ? null : f(e);
}
function C(e) {
	return e && typeof e == "object" ? d(S(e)) : typeof e == "string" ? e : null;
}
function w(e, t) {
	let n = S(e);
	return n === "transparent" ? null : s(n, t);
}
var T = o, E = (e) => typeof e == "string" && e.length <= 32767 && !/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/.test(e) ? e : null, D = (e) => (typeof e == "number" || typeof e == "string" && /^-?\d+$/.test(e)) && Number.isInteger(Number(e)) && Number(e) >= -128 && Number(e) <= 127;
function O(t) {
	if (!t || typeof t != "object") return null;
	let n = { name: E(t.name) ?? "" };
	for (let r of ["major", "minor"]) {
		let i = t[r];
		if (!i || typeof i != "object") return null;
		let a = {};
		for (let e of [
			"latin",
			"ea",
			"cs"
		]) {
			let t = i[e];
			if (!t || E(t.typeface) == null) return null;
			let n = { typeface: t.typeface };
			/^[\da-f]{20}$/i.test(t.panose || "") && (n.panose = t.panose);
			for (let e of ["pitchFamily", "charset"]) t[e] != null && D(t[e]) && (n[e] = Number(t[e]));
			a[e] = n;
		}
		a.fonts = (Array.isArray(i.fonts) ? i.fonts : []).slice(0, e).filter((e) => e && /^[A-Za-z]{4}$/.test(e.script) && E(e.typeface) != null).map((e) => ({
			script: e.script,
			typeface: e.typeface
		})), n[r] = a;
	}
	return n;
}
var ee = (e) => e.replace(/&(#x[\da-f]+|#\d+|amp|lt|gt|quot|apos);/gi, (e, t) => {
	if (t[0] !== "#") return {
		amp: "&",
		lt: "<",
		gt: ">",
		quot: "\"",
		apos: "'"
	}[t.toLowerCase()];
	let n = /^#x/i.test(t) ? parseInt(t.slice(2), 16) : Number(t.slice(1));
	return n > 0 && n <= 1114111 ? String.fromCodePoint(n) : e;
}), k = (e) => Object.fromEntries([...(e || "").matchAll(/([\w:.-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g)].map((e) => [e[1], ee(e[2] ?? e[3])])), A = "(?:\"[^\"]*\"|'[^']*'|[^'\">])*", te = (e, t) => e?.match(RegExp(`<(?:[\\w.-]+:)?${t}\\b${A}>`))?.[0], ne = (e, t) => e?.match(RegExp(`<(?:[\\w.-]+:)?${t}\\b${A}?(?:/>|>[\\s\\S]*?</(?:[\\w.-]+:)?${t}>)`))?.[0];
function j(e) {
	if (typeof e != "string") return null;
	let t = ne(e.replace(/<!--[\s\S]*?-->|<\?[\s\S]*?\?>/g, ""), "fontScheme");
	if (!t) return null;
	let n = { name: k(te(t, "fontScheme")).name };
	for (let e of ["major", "minor"]) {
		let r = ne(t, `${e}Font`);
		if (!r) return null;
		n[e] = Object.fromEntries([
			"latin",
			"ea",
			"cs"
		].map((e) => [e, k(te(r, e))])), n[e].fonts = [...r.matchAll(RegExp(`<(?:[\\w.-]+:)?font\\b${A}>`, "g"))].map((e) => k(e[0]));
	}
	return O(n);
}
var M = (e) => String(e).replace(/[&<>"\r\n\t]/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"\r": "&#13;",
	"\n": "&#10;",
	"	": "&#9;"
})[e]), N = (e, t, n) => `<a:${e}${Object.entries(t).map(([e, t]) => ` ${e}="${M(t)}"`).join("")}${n == null ? "/>" : `>${n}</a:${e}>`}`;
function re(e) {
	let t = O(e);
	return t ? N("fontScheme", { name: t.name }, ["major", "minor"].map((e) => {
		let n = t[e];
		return N(`${e}Font`, {}, [
			"latin",
			"ea",
			"cs"
		].map((e) => N(e, n[e])).join("") + n.fonts.map((e) => N("font", e)).join(""));
	}).join("")) : "";
}
var P = [
	["Jpan", "ＭＳ Ｐゴシック"],
	["Hang", "맑은 고딕"],
	["Hans", "宋体"],
	["Hant", "新細明體"],
	[
		"Arab",
		"Times New Roman",
		"Arial"
	],
	[
		"Hebr",
		"Times New Roman",
		"Arial"
	],
	["Thai", "Tahoma"],
	["Ethi", "Nyala"],
	["Beng", "Vrinda"],
	["Gujr", "Shruti"],
	[
		"Khmr",
		"MoolBoran",
		"DaunPenh"
	],
	["Knda", "Tunga"],
	["Guru", "Raavi"],
	["Cans", "Euphemia"],
	["Cher", "Plantagenet Cherokee"],
	["Yiii", "Microsoft Yi Baiti"],
	["Tibt", "Microsoft Himalaya"],
	["Thaa", "MV Boli"],
	["Deva", "Mangal"],
	["Telu", "Gautami"],
	["Taml", "Latha"],
	["Syrc", "Estrangelo Edessa"],
	["Orya", "Kalinga"],
	["Mlym", "Kartika"],
	["Laoo", "DokChampa"],
	["Sinh", "Iskoola Pota"],
	["Mong", "Mongolian Baiti"],
	[
		"Viet",
		"Times New Roman",
		"Arial"
	],
	["Uigh", "Microsoft Uighur"],
	["Geor", "Sylfaen"]
];
function F(e) {
	return O(e) || {
		name: "Office",
		...Object.fromEntries(["major", "minor"].map((e, t) => [e, {
			latin: { typeface: t ? "Calibri" : "Cambria" },
			ea: { typeface: "" },
			cs: { typeface: "" },
			fonts: P.map(([e, n, r]) => ({
				script: e,
				typeface: t && r || n
			}))
		}]))
	};
}
function I(e, t, n) {
	let r = ["major", "minor"].includes(t) && n?.[t]?.latin?.typeface;
	return typeof r == "string" && r.trim() ? r : e;
}
var L = F();
function R(e, t, n) {
	return t === "none" ? "none" : ["major", "minor"].includes(t) && I(null, t, n ?? L)?.toLowerCase() === e?.toLowerCase() ? t : null;
}
//#endregion
//#region src/core/normal-font.js
function z(e) {
	if (!e || typeof e != "object") return null;
	let t = p(typeof e.name == "string" ? `font:${e.name}` : null);
	if (!t || !Number.isFinite(e.sz) || e.sz <= 0 || e.sz > 409) return null;
	let n = {
		name: t,
		sz: e.sz
	};
	["major", "minor"].includes(e.scheme) && (n.scheme = e.scheme);
	for (let t of [
		"bold",
		"italic",
		"strike",
		"outline",
		"shadow",
		"condense",
		"extend"
	]) e[t] === !0 && (n[t] = !0);
	[
		"single",
		"double",
		"singleAccounting",
		"doubleAccounting"
	].includes(e.underline) && (n.underline = e.underline), ["superscript", "subscript"].includes(e.vertAlign) && (n.vertAlign = e.vertAlign), Number.isInteger(e.family) && e.family >= 0 && e.family <= 5 && (n.family = e.family), Number.isInteger(e.charset) && e.charset >= 0 && e.charset <= 255 && (n.charset = e.charset);
	let r = f(e.color);
	return r && (n.color = r), n;
}
function ie(e) {
	if (!e) return null;
	let t = {
		font: g(e.name, { literal: !0 }),
		size: e.sz * 4 / 3
	};
	for (let n of [
		"bold",
		"italic",
		"strike",
		"color",
		"scheme"
	]) e[n] != null && (t[n] = e[n]);
	return e.underline && (t.underline = !0), t;
}
function B(e) {
	let t = z(e?.font);
	if (!t) return null;
	let n = {}, r = (e) => Number.isFinite(e) && e >= 0 && e <= 255;
	for (let [t, i] of Object.entries(e.cols || {})) !/^\d+$/.test(t) || Number(t) > 16383 || !r(i?.width) || !Number.isFinite(i.pixels) || i.pixels <= 0 || (n[t] = {
		width: i.width,
		pixels: i.pixels
	});
	let i = e.default, a = {
		font: t,
		cols: n
	};
	return i && Number.isFinite(i.pixels) && i.pixels > 0 && (a.default = { pixels: i.pixels }, r(i.width) && (a.default.width = i.width), Number.isInteger(i.base) && i.base >= 0 && i.base <= 255 && (a.default.base = i.base)), a;
}
function ae(e, t) {
	e.nativeWidths && (e.nativeWidths.cols = Object.fromEntries(Object.entries(e.nativeWidths.cols).flatMap(([e, n]) => {
		let r = t(Number(e));
		return Number.isInteger(r) && r >= 0 && r <= 16383 ? [[r, n]] : [];
	})));
}
var V = (e, t, n, r) => ({ shadow: {
	blur: e,
	dist: t,
	dir: n,
	alpha: r
} }), oe = (e, t) => ({ glow: {
	rad: e,
	alpha: t
} }), se = (e, t) => ({ bevel: {
	w: e,
	h: t
} }), ce = Object.freeze([
	{
		name: "Office",
		styles: [
			[V(3.15, 1.57, 90, .38)],
			[V(3.15, 1.81, 90, .35)],
			[V(3.15, 1.81, 90, .35), se(5, 2)]
		]
	},
	{
		name: "Flat",
		styles: [
			[],
			[],
			[]
		]
	},
	{
		name: "Soft Shadow",
		styles: [
			[V(3, 1, 90, .25)],
			[V(5, 2, 90, .3)],
			[V(8, 3, 90, .4)]
		]
	},
	{
		name: "Lifted",
		styles: [
			[V(1, 2, 45, .3)],
			[V(1.5, 3.5, 45, .35)],
			[V(2, 5, 45, .4)]
		]
	},
	{
		name: "Halo",
		styles: [
			[oe(3, .4)],
			[oe(5, .4)],
			[oe(8, .5)]
		]
	},
	{
		name: "Chiselled",
		styles: [
			[se(2, 1)],
			[se(3, 2), V(2, 1, 90, .25)],
			[se(5, 2), V(4, 2, 90, .35)]
		]
	}
]);
Object.freeze([
	"Subtle Effect",
	"Moderate Effect",
	"Intense Effect"
]);
var le = (e) => ce.find((t) => t.name === e) || null, ue = (e) => Number.isInteger(e) && e >= 1 && e <= 3 ? e : 0, H = 12700, de = (e) => Math.round(e * H), fe = (e) => Math.round(e * 1e5);
function U(e) {
	let t = e.find((e) => e.glow)?.glow, n = e.find((e) => e.shadow)?.shadow, r = e.find((e) => e.bevel)?.bevel, i = [t && `<a:glow rad="${de(t.rad)}"><a:schemeClr val="phClr"><a:alpha val="${fe(t.alpha)}"/></a:schemeClr></a:glow>`, n && `<a:outerShdw blurRad="${de(n.blur)}" dist="${de(n.dist)}" dir="${Math.round(n.dir * 6e4)}" algn="ctr" rotWithShape="0"><a:srgbClr val="000000"><a:alpha val="${fe(n.alpha)}"/></a:srgbClr></a:outerShdw>`].filter(Boolean).join(""), a = r ? `<a:scene3d><a:camera prst="orthographicFront"><a:rot lat="0" lon="0" rev="0"/></a:camera><a:lightRig rig="threePt" dir="t"><a:rot lat="0" lon="0" rev="1200000"/></a:lightRig></a:scene3d><a:sp3d><a:bevelT w="${de(r.w)}" h="${de(r.h)}"/></a:sp3d>` : "";
	return `<a:effectStyle>${i ? `<a:effectLst>${i}</a:effectLst>` : "<a:effectLst/>"}${a}</a:effectStyle>`;
}
var pe = (e) => `<a:effectStyleLst>${e.styles.map(U).join("")}</a:effectStyleLst>`;
function me(e, t) {
	let n = le(t);
	return !n || t === "Office" || typeof e != "string" ? e : e.replace(/<a:effectStyleLst\b[^>]*>[\s\S]*?<\/a:effectStyleLst>/, pe(n)).replace(/(<a:fmtScheme\b[^>]*?\bname\s*=\s*)(?:"[^"]*"|'[^']*')/, `$1"${t}"`);
}
function he(e) {
	if (typeof e != "string") return null;
	let t = e.match(/<(?:[\w.-]+:)?fmtScheme\b[^>]*>/)?.[0], n = t && /\bname\s*=\s*(?:"([^"]*)"|'([^']*)')/.exec(t), r = n ? n[1] ?? n[2] : null;
	return le(r) ? r : null;
}
var ge = (e) => ue(e) ? `<xdr:style><a:lnRef idx="0"><a:schemeClr val="accent1"/></a:lnRef><a:fillRef idx="0"><a:schemeClr val="accent1"/></a:fillRef><a:effectRef idx="${ue(e)}"><a:schemeClr val="accent1"/></a:effectRef><a:fontRef idx="minor"><a:schemeClr val="tx1"/></a:fontRef></xdr:style>` : "", W = (e) => Object.freeze(e.split(" ").map((e) => `#${e.toLowerCase()}`));
Object.freeze([
	{
		name: "Office",
		colors: l.theme
	},
	{
		name: "Harbor",
		colors: W("FFFFFF 000000 E9EEF2 1D3445 2B6CB0 E07A2E 3F9C6D C8A23A 7A5AA6 2F9FB4 1F6FD1 7A4FA0")
	},
	{
		name: "Meadow",
		colors: W("FFFFFF 000000 EEF3E6 2E4A23 6BA539 2F8F7A C4B43A A3612E 5C7FB8 8A6BB0 3C7F2E 6E5A8F")
	},
	{
		name: "Ember",
		colors: W("FFFFFF 000000 F6EEE6 4A2618 D2552B E39A2C 9C3D54 5E7C3A 3F6E8F 8C6D46 C2481E 7D4E6A")
	},
	{
		name: "Lagoon",
		colors: W("FFFFFF 000000 E6F2F3 123E4A 1497A6 2C6FB7 5BB37F F2A541 E2675D 7B68B5 0F7F9E 6B5AA0")
	},
	{
		name: "Orchard",
		colors: W("FFFFFF 000000 F4EEF2 3D2440 A23B72 D9673C 5D9E48 E2B33B 4C7CB3 7A5195 9B2F6A 5E4A85")
	},
	{
		name: "Slate",
		colors: W("FFFFFF 000000 ECEDEF 2F3640 5B6B7F 8C9BAA 3E7CB1 C0763F 6F9F6A A8647A 2E6DA4 6E5F82")
	},
	{
		name: "Canyon",
		colors: W("FFFFFF 000000 F3ECE4 4B3426 B5562F CF8F3A 8E7B4A 5E8C80 9A5A6E 6C6A8F A04A26 6F5A78")
	},
	{
		name: "Aurora",
		colors: W("FFFFFF 000000 ECF0F7 23234A 3A5BD9 22A699 8F4FCF E0518F F0B23A 46A3E0 3550C8 8545B8")
	},
	{
		name: "Blossom",
		colors: W("FFFFFF 000000 FBEFF2 4E2A3A E26D8F F2A365 9C7AC4 6CB2A6 D9C25A 7C93C9 C9507A 8D6AB0")
	},
	{
		name: "Citrus",
		colors: W("FFFFFF 000000 F5F6E8 3A3F1E E8B21F 9CC23A F07A2F 3FA88A D9453E 5C80C7 3D8F2E 8A6A2E")
	},
	{
		name: "Monochrome",
		colors: W("FFFFFF 000000 EFEFEF 3A3A3A 5E5E5E 7A7A7A 949494 ADADAD 474747 2B2B2B 3A3A3A 7A7A7A")
	}
]), Object.freeze([
	{
		name: "Office",
		major: "Cambria",
		minor: "Calibri"
	},
	{
		name: "Ledger",
		major: "Georgia",
		minor: "Verdana"
	},
	{
		name: "Plain",
		major: "Arial",
		minor: "Arial"
	},
	{
		name: "Humanist",
		major: "Corbel",
		minor: "Corbel"
	},
	{
		name: "Gazette",
		major: "Rockwell",
		minor: "Calibri"
	},
	{
		name: "Studio",
		major: "Century Gothic",
		minor: "Century Gothic"
	},
	{
		name: "Constant",
		major: "Constantia",
		minor: "Corbel"
	},
	{
		name: "Signal",
		major: "Tahoma",
		minor: "Tahoma"
	},
	{
		name: "Folio",
		major: "Garamond",
		minor: "Garamond"
	},
	{
		name: "Bulletin",
		major: "Trebuchet MS",
		minor: "Trebuchet MS"
	},
	{
		name: "Airy",
		major: "Lato Light",
		minor: "Lato"
	},
	{
		name: "Broadsheet",
		major: "Times New Roman",
		minor: "Arial"
	},
	{
		name: "Typewriter",
		major: "Courier New",
		minor: "Courier New"
	}
]), Object.freeze([
	{
		name: "Office",
		colors: "Office",
		fonts: "Office"
	},
	{
		name: "Harbor",
		colors: "Harbor",
		fonts: "Ledger"
	},
	{
		name: "Meadow",
		colors: "Meadow",
		fonts: "Humanist"
	},
	{
		name: "Ember",
		colors: "Ember",
		fonts: "Gazette"
	},
	{
		name: "Lagoon",
		colors: "Lagoon",
		fonts: "Studio"
	},
	{
		name: "Orchard",
		colors: "Orchard",
		fonts: "Constant"
	},
	{
		name: "Slate",
		colors: "Slate",
		fonts: "Signal"
	},
	{
		name: "Canyon",
		colors: "Canyon",
		fonts: "Folio"
	},
	{
		name: "Aurora",
		colors: "Aurora",
		fonts: "Bulletin"
	},
	{
		name: "Blossom",
		colors: "Blossom",
		fonts: "Airy"
	},
	{
		name: "Citrus",
		colors: "Citrus",
		fonts: "Broadsheet"
	},
	{
		name: "Monochrome",
		colors: "Monochrome",
		fonts: "Plain"
	}
]);
var _e = /^[^\u0000-\u001f<>"]{1,64}$/, ve = (e) => typeof e == "string" && _e.test(e.trim()) ? e.trim() : null;
function G(e) {
	if (!e || typeof e != "object") return null;
	let t = {};
	for (let n of ["name", "colors"]) {
		let r = ve(e[n]);
		r && (t[n] = r);
	}
	return le(e.effects) && e.effects !== "Office" && (t.effects = e.effects), e.ownNormal === !0 && (t.ownNormal = !0), Object.keys(t).length ? t : null;
}
function ye(e, t, n) {
	let r = G(t), i = {
		...r || {},
		...G(e) || {}
	};
	return r?.ownNormal && n?.scheme === "minor" || delete i.ownNormal, !i.ownNormal && ["name", "colors"].every((e) => i[e] == null || i[e] === "Office") ? i.effects ? G({ effects: i.effects }) : null : G(i);
}
function be(e) {
	if (typeof e != "string") return null;
	let t = (t) => {
		let n = e.match(RegExp(`<(?:[\\w.-]+:)?${t}\\b[^>]*>`))?.[0], r = n && /\bname\s*=\s*(?:"([^"]*)"|'([^']*)')/.exec(n);
		return r ? (r[1] ?? r[2]).replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, "\"").replace(/&apos;/g, "'") : null;
	};
	return G({
		name: t("theme")?.replace(/ Theme$/, ""),
		colors: t("clrScheme"),
		effects: he(e)
	});
}
var xe = (e) => String(e).replace(/[&<>"]/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;"
})[e]);
function Se(e, t) {
	let n = G(t);
	if (!n || typeof e != "string") return e;
	let r = (e, t, n) => n == null ? e : e.replace(RegExp(`(<(?:[\\w.-]+:)?${t}\\b[^>]*?\\bname\\s*=\\s*)(?:"[^"]*"|'[^']*')`), `$1"${xe(n)}"`), i = r(r(e, "theme", n.name ? n.name === "Office" ? "Office Theme" : n.name : null), "clrScheme", n.colors);
	return n.effects ? me(i, n.effects) : i;
}
function Ce(e) {
	let t = G(e?.themeInfo) || {}, n = F(e?.fontTheme);
	return {
		name: t.name || "Office",
		colorsName: t.colors || (u(e?.colorPalette)?.theme ? null : "Office"),
		fontsName: n.name || "Office",
		effectsName: t.effects || "Office",
		colors: a(e?.colorPalette).theme,
		major: n.major.latin.typeface,
		minor: n.minor.latin.typeface
	};
}
function we(e) {
	let t = G(e?.themeInfo);
	return t?.colors && t.colors !== "Office" ? a(e.colorPalette).theme : null;
}
var Te = {
	blue: 4,
	red: 5,
	green: 6,
	purple: 7,
	orange: 9,
	gray: 3
};
function Ee(e, t, n) {
	let r = we(n);
	if (!r || !t || e === "none") return t;
	let i = e === "light" ? 2 : Te[e];
	if (i == null) return t;
	let a = r[i], o = (e) => `#${c(a.slice(1), e)}`;
	if (e === "light") return {
		...t,
		header: a,
		headerText: r[1],
		band: o(.5),
		total: a
	};
	let s = [
		1,
		3,
		5
	].map((e) => parseInt(a.slice(e, e + 2), 16)), l = (.299 * s[0] + .587 * s[1] + .114 * s[2]) / 255 > .62;
	return {
		...t,
		header: a,
		headerText: l ? r[1] : r[0],
		band: o(.8),
		total: o(.6)
	};
}
//#endregion
//#region node_modules/@xmldom/xmldom/lib/conventions.js
var De = /* @__PURE__ */ b(((e) => {
	function t(e, t, n) {
		if (n === void 0 && (n = Array.prototype), e && typeof n.find == "function") return n.find.call(e, t);
		for (var i = 0; i < e.length; i++) if (r(e, i)) {
			var a = e[i];
			if (t.call(void 0, a, i, e)) return a;
		}
	}
	function n(e, t) {
		return t === void 0 && (t = Object), t && typeof t.getOwnPropertyDescriptors == "function" && (e = t.create(null, t.getOwnPropertyDescriptors(e))), t && typeof t.freeze == "function" ? t.freeze(e) : e;
	}
	function r(e, t) {
		return Object.prototype.hasOwnProperty.call(e, t);
	}
	function i(e, t) {
		if (typeof e != "object" || !e) throw TypeError("target is not an object");
		for (var n in t) r(t, n) && (e[n] = t[n]);
		return e;
	}
	var a = n({
		allowfullscreen: !0,
		async: !0,
		autofocus: !0,
		autoplay: !0,
		checked: !0,
		controls: !0,
		default: !0,
		defer: !0,
		disabled: !0,
		formnovalidate: !0,
		hidden: !0,
		ismap: !0,
		itemscope: !0,
		loop: !0,
		multiple: !0,
		muted: !0,
		nomodule: !0,
		novalidate: !0,
		open: !0,
		playsinline: !0,
		readonly: !0,
		required: !0,
		reversed: !0,
		selected: !0
	});
	function o(e) {
		return r(a, e.toLowerCase());
	}
	var s = n({
		area: !0,
		base: !0,
		br: !0,
		col: !0,
		embed: !0,
		hr: !0,
		img: !0,
		input: !0,
		link: !0,
		meta: !0,
		param: !0,
		source: !0,
		track: !0,
		wbr: !0
	});
	function c(e) {
		return r(s, e.toLowerCase());
	}
	var l = n({
		script: !1,
		style: !1,
		textarea: !0,
		title: !0
	});
	function u(e) {
		var t = e.toLowerCase();
		return r(l, t) && !l[t];
	}
	function d(e) {
		var t = e.toLowerCase();
		return r(l, t) && l[t];
	}
	function f(e) {
		return e === m.HTML;
	}
	function p(e) {
		return f(e) || e === m.XML_XHTML_APPLICATION;
	}
	var m = n({
		HTML: "text/html",
		XML_APPLICATION: "application/xml",
		XML_TEXT: "text/xml",
		XML_XHTML_APPLICATION: "application/xhtml+xml",
		XML_SVG_IMAGE: "image/svg+xml"
	}), h = Object.keys(m).map(function(e) {
		return m[e];
	});
	function g(e) {
		return h.indexOf(e) > -1;
	}
	var _ = n({
		HTML: "http://www.w3.org/1999/xhtml",
		SVG: "http://www.w3.org/2000/svg",
		XML: "http://www.w3.org/XML/1998/namespace",
		XMLNS: "http://www.w3.org/2000/xmlns/"
	});
	e.assign = i, e.find = t, e.freeze = n, e.HTML_BOOLEAN_ATTRIBUTES = a, e.HTML_RAW_TEXT_ELEMENTS = l, e.HTML_VOID_ELEMENTS = s, e.hasDefaultHTMLNamespace = p, e.hasOwn = r, e.isHTMLBooleanAttribute = o, e.isHTMLRawTextElement = u, e.isHTMLEscapableRawTextElement = d, e.isHTMLMimeType = f, e.isHTMLVoidElement = c, e.isValidMimeType = g, e.MIME_TYPE = m, e.NAMESPACE = _;
})), Oe = /* @__PURE__ */ b(((e) => {
	var t = De();
	function n(e, t) {
		e.prototype = Object.create(Error.prototype, {
			constructor: { value: e },
			name: {
				value: e.name,
				enumerable: !0,
				writable: t
			}
		});
	}
	var r = t.freeze({
		Error: "Error",
		IndexSizeError: "IndexSizeError",
		DomstringSizeError: "DomstringSizeError",
		HierarchyRequestError: "HierarchyRequestError",
		WrongDocumentError: "WrongDocumentError",
		InvalidCharacterError: "InvalidCharacterError",
		NoDataAllowedError: "NoDataAllowedError",
		NoModificationAllowedError: "NoModificationAllowedError",
		NotFoundError: "NotFoundError",
		NotSupportedError: "NotSupportedError",
		InUseAttributeError: "InUseAttributeError",
		InvalidStateError: "InvalidStateError",
		SyntaxError: "SyntaxError",
		InvalidModificationError: "InvalidModificationError",
		NamespaceError: "NamespaceError",
		InvalidAccessError: "InvalidAccessError",
		ValidationError: "ValidationError",
		TypeMismatchError: "TypeMismatchError",
		SecurityError: "SecurityError",
		NetworkError: "NetworkError",
		AbortError: "AbortError",
		URLMismatchError: "URLMismatchError",
		QuotaExceededError: "QuotaExceededError",
		TimeoutError: "TimeoutError",
		InvalidNodeTypeError: "InvalidNodeTypeError",
		DataCloneError: "DataCloneError",
		EncodingError: "EncodingError",
		NotReadableError: "NotReadableError",
		UnknownError: "UnknownError",
		ConstraintError: "ConstraintError",
		DataError: "DataError",
		TransactionInactiveError: "TransactionInactiveError",
		ReadOnlyError: "ReadOnlyError",
		VersionError: "VersionError",
		OperationError: "OperationError",
		NotAllowedError: "NotAllowedError",
		OptOutError: "OptOutError"
	}), i = Object.keys(r);
	function a(e) {
		return typeof e == "number" && e >= 1 && e <= 25;
	}
	function o(e) {
		return typeof e == "string" && e.substring(e.length - r.Error.length) === r.Error;
	}
	function s(e, t) {
		a(e) ? (this.name = i[e], this.message = t || "") : (this.message = e, this.name = o(t) ? t : r.Error), Error.captureStackTrace && Error.captureStackTrace(this, s);
	}
	n(s, !0), Object.defineProperties(s.prototype, { code: {
		enumerable: !0,
		get: function() {
			var e = i.indexOf(this.name);
			return a(e) ? e : 0;
		}
	} });
	for (var c = {
		INDEX_SIZE_ERR: 1,
		DOMSTRING_SIZE_ERR: 2,
		HIERARCHY_REQUEST_ERR: 3,
		WRONG_DOCUMENT_ERR: 4,
		INVALID_CHARACTER_ERR: 5,
		NO_DATA_ALLOWED_ERR: 6,
		NO_MODIFICATION_ALLOWED_ERR: 7,
		NOT_FOUND_ERR: 8,
		NOT_SUPPORTED_ERR: 9,
		INUSE_ATTRIBUTE_ERR: 10,
		INVALID_STATE_ERR: 11,
		SYNTAX_ERR: 12,
		INVALID_MODIFICATION_ERR: 13,
		NAMESPACE_ERR: 14,
		INVALID_ACCESS_ERR: 15,
		VALIDATION_ERR: 16,
		TYPE_MISMATCH_ERR: 17,
		SECURITY_ERR: 18,
		NETWORK_ERR: 19,
		ABORT_ERR: 20,
		URL_MISMATCH_ERR: 21,
		QUOTA_EXCEEDED_ERR: 22,
		TIMEOUT_ERR: 23,
		INVALID_NODE_TYPE_ERR: 24,
		DATA_CLONE_ERR: 25
	}, l = Object.entries(c), u = 0; u < l.length; u++) {
		var d = l[u][0];
		s[d] = l[u][1];
	}
	function f(e, t, n) {
		this.message = e, this.locator = t, this.cause = n, Error.captureStackTrace && Error.captureStackTrace(this, f);
	}
	n(f), e.DOMException = s, e.DOMExceptionName = r, e.ExceptionCode = c, e.ParseError = f;
})), ke = /* @__PURE__ */ b(((e) => {
	function t(e) {
		try {
			typeof e != "function" && (e = RegExp);
			var t = new e("𝌆", "u").exec("𝌆");
			return !!t && t[0].length === 2;
		} catch {}
		return !1;
	}
	var n = t();
	function r(e) {
		if (e.source[0] !== "[") throw Error(e + " can not be used with chars");
		return e.source.slice(1, e.source.lastIndexOf("]"));
	}
	function i(e, t) {
		if (e.source[0] !== "[") throw Error("/" + e.source + "/ can not be used with chars_without");
		if (!t || typeof t != "string") throw Error(JSON.stringify(t) + " is not a valid search");
		if (e.source.indexOf(t) === -1) throw Error("\"" + t + "\" is not is /" + e.source + "/");
		if (t === "-" && e.source.indexOf(t) !== 1) throw Error("\"" + t + "\" is not at the first postion of /" + e.source + "/");
		return new RegExp(e.source.replace(t, ""), n ? "u" : "");
	}
	function a(e) {
		var t = this;
		return new RegExp(Array.prototype.slice.call(arguments).map(function(e) {
			var n = typeof e == "string";
			if (n && t === void 0 && e === "|") throw Error("use regg instead of reg to wrap expressions with `|`!");
			return n ? e : e.source;
		}).join(""), n ? "u" : "");
	}
	function o(e) {
		if (arguments.length === 0) throw Error("no parameters provided");
		return a.apply(o, ["(?:"].concat(Array.prototype.slice.call(arguments), [")"]));
	}
	var s = "�", c = /[-\x09\x0A\x0D\x20-\x2C\x2E-\uD7FF\uE000-\uFFFD]/;
	n && (c = a("[", r(c), "\\u{10000}-\\u{10FFFF}", "]"));
	var l = RegExp("[^" + r(c) + "]", n ? "u" : ""), u = /[\x20\x09\x0D\x0A]/, d = r(u), f = a(u, "+"), p = a(u, "*"), m = /[:_a-zA-Z\xC0-\xD6\xD8-\xF6\xF8-\u02FF\u0370-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD]/;
	n && (m = a("[", r(m), "\\u{10000}-\\u{10FFFF}", "]"));
	var h = a("[", r(m), r(/[-.0-9\xB7]/), r(/[\u0300-\u036F\u203F-\u2040]/), "]"), g = a(m, h, "*"), _ = a("^", g, "$"), v = a(h, "+"), y = o(a("&", g, ";"), "|", o(/&#[0-9]+;|&#x[0-9a-fA-F]+;/)), b = a("%", g, ";"), x = o(a("\"", o(/[^%&"]/, "|", b, "|", y), "*", "\""), "|", a("'", o(/[^%&']/, "|", b, "|", y), "*", "'")), S = o("\"", o(/[^<&"]/, "|", y), "*", "\"", "|", "'", o(/[^<&']/, "|", y), "*", "'"), C = a(i(m, ":"), i(h, ":"), "*"), w = a("^", C, "$"), T = a(C, o(":", C), "?"), E = a("^", T, "$"), D = a("(", T, ")"), O = o(/"[^"]*"|'[^']*'/), ee = a(/^<\?/, "(", g, ")", o(f, "(?!", u, ")(", c, "*?)"), "?", /\?>/), k = /[\x20\x0D\x0Aa-zA-Z0-9-'()+,./:=?;!*#@$_%]/, A = o("\"", k, "*\"", "|", "'", i(k, "'"), "*'"), te = "<!--", ne = "-->", j = a(te, o(i(c, "-"), "|", a("-", i(c, "-"))), "*", ne), M = "#PCDATA", N = o("EMPTY", "|", "ANY", "|", o(a(/\(/, p, M, o(p, /\|/, p, T), "*", p, /\)\*/), "|", a(/\(/, p, M, p, /\)/)), "|", a(/\([^>]+\)/, /[?*+]?/)), re = a("<!ELEMENT", f, o(T, "|", b), f, o(N, "|", b), p, ">"), P = a("<!ATTLIST", f, g, o(f, g, f, o(/CDATA|ID|IDREF|IDREFS|ENTITY|ENTITIES|NMTOKEN|NMTOKENS/, "|", o(a("NOTATION", f, /\(/, p, g, o(p, /\|/, p, g), "*", p, /\)/), "|", a(/\(/, p, v, o(p, /\|/, p, v), "*", p, /\)/))), f, o(/#REQUIRED|#IMPLIED/, "|", o(o("#FIXED", f), "?", S))), "*", p, ">"), F = "about:legacy-compat", I = o("\"" + F + "\"", "|", "'" + F + "'"), L = "SYSTEM", R = "PUBLIC", z = o(o(L, f, O), "|", o(R, f, A, f, O)), ie = a("^", o(o(L, f, "(?<SystemLiteralOnly>", O, ")"), "|", o(R, f, "(?<PubidLiteral>", A, ")", f, "(?<SystemLiteral>", O, ")"))), B = a("^", A, "$"), ae = a("^", O, "$"), V = o(x, "|", o(z, o(f, "NDATA", f, g), "?")), oe = "<!ENTITY", se = o(a(oe, f, g, f, V, p, ">"), "|", a(oe, f, "%", f, g, f, o(x, "|", z), p, ">")), ce = a("<!NOTATION", f, g, f, o(z, "|", a(R, f, A)), p, ">"), le = a(p, "=", p), ue = /1[.]\d+/, H = a(f, "version", le, o("'", ue, "'", "|", "\"", ue, "\"")), de = /[A-Za-z][-A-Za-z0-9._]*/, fe = a(/^<\?xml/, H, o(f, "encoding", le, o("\"", de, "\"", "|", "'", de, "'")), "?", o(f, "standalone", le, o("'", o("yes", "|", "no"), "'", "|", "\"", o("yes", "|", "no"), "\"")), "?", p, /\?>/), U = "<!DOCTYPE", pe = "<![CDATA[", me = "]]>", he = a(/<!\[CDATA\[/, a(c, "*?", /\]\]>/));
	e.chars = r, e.chars_without = i, e.detectUnicodeSupport = t, e.reg = a, e.regg = o, e.ABOUT_LEGACY_COMPAT = F, e.ABOUT_LEGACY_COMPAT_SystemLiteral = I, e.AttlistDecl = P, e.CDATA_START = pe, e.CDATA_END = me, e.CDSect = he, e.Char = c, e.Comment = j, e.COMMENT_START = te, e.COMMENT_END = ne, e.DOCTYPE_DECL_START = U, e.elementdecl = re, e.EntityDecl = se, e.EntityValue = x, e.ExternalID = z, e.ExternalID_match = ie, e.Name = g, e.Name_exact = _, e.NCName_exact = w, e.NotationDecl = ce, e.Reference = y, e.PEReference = b, e.PI = ee, e.PUBLIC = R, e.PubidLiteral = A, e.PubidLiteral_match = B, e.QName = T, e.QName_exact = E, e.QName_group = D, e.S = f, e.SChar_s = d, e.S_OPT = p, e.SYSTEM = L, e.SystemLiteral = O, e.SystemLiteral_match = ae, e.InvalidChar = l, e.UNICODE_REPLACEMENT_CHARACTER = s, e.UNICODE_SUPPORT = n, e.XMLDecl = fe;
})), Ae = /* @__PURE__ */ b(((e) => {
	var t = De(), n = t.find, r = t.hasDefaultHTMLNamespace, i = t.hasOwn, a = t.isHTMLMimeType, o = t.isHTMLRawTextElement, s = t.isHTMLVoidElement, c = t.MIME_TYPE, l = t.NAMESPACE, u = Symbol(), d = Oe(), f = d.DOMException, p = d.DOMExceptionName, m = ke();
	function h(e) {
		if (e !== u) throw TypeError("Illegal constructor");
	}
	function g(e) {
		return e !== "";
	}
	function _(e) {
		return e ? e.split(/[\t\n\f\r ]+/).filter(g) : [];
	}
	function v(e, t) {
		return i(e, t) || (e[t] = !0), e;
	}
	function y(e) {
		if (!e) return [];
		var t = _(e);
		return Object.keys(t.reduce(v, {}));
	}
	function b(e) {
		return function(t) {
			return e && e.indexOf(t) !== -1;
		};
	}
	function x(e) {
		if (!m.QName_exact.test(e)) throw new f(f.INVALID_CHARACTER_ERR, "invalid character in qualified name \"" + e + "\"");
	}
	function S(e, n) {
		x(n), e ||= null;
		var r = null, i = n;
		if (n.indexOf(":") >= 0) {
			var a = n.split(":");
			r = a[0], i = a[1];
		}
		if (r !== null && e === null) throw new f(f.NAMESPACE_ERR, "prefix is non-null and namespace is null");
		if (r === "xml" && e !== t.NAMESPACE.XML) throw new f(f.NAMESPACE_ERR, "prefix is \"xml\" and namespace is not the XML namespace");
		if ((r === "xmlns" || n === "xmlns") && e !== t.NAMESPACE.XMLNS) throw new f(f.NAMESPACE_ERR, "either qualifiedName or prefix is \"xmlns\" and namespace is not the XMLNS namespace");
		if (e === t.NAMESPACE.XMLNS && r !== "xmlns" && n !== "xmlns") throw new f(f.NAMESPACE_ERR, "namespace is the XMLNS namespace and neither qualifiedName nor prefix is \"xmlns\"");
		return [
			e,
			r,
			i
		];
	}
	function C(e, t) {
		for (var n in e) i(e, n) && (t[n] = e[n]);
	}
	function w(e, t) {
		var n = e.prototype;
		if (!(n instanceof t)) {
			function r() {}
			r.prototype = t.prototype, r = new r(), C(n, r), e.prototype = n = r;
		}
		n.constructor != e && (typeof e != "function" && console.error("unknown Class:" + e), n.constructor = e);
	}
	var T = {}, E = T.ELEMENT_NODE = 1, D = T.ATTRIBUTE_NODE = 2, O = T.TEXT_NODE = 3, ee = T.CDATA_SECTION_NODE = 4, k = T.ENTITY_REFERENCE_NODE = 5, A = T.ENTITY_NODE = 6, te = T.PROCESSING_INSTRUCTION_NODE = 7, ne = T.COMMENT_NODE = 8, j = T.DOCUMENT_NODE = 9, M = T.DOCUMENT_TYPE_NODE = 10, N = T.DOCUMENT_FRAGMENT_NODE = 11, re = T.NOTATION_NODE = 12, P = t.freeze({
		DOCUMENT_POSITION_DISCONNECTED: 1,
		DOCUMENT_POSITION_PRECEDING: 2,
		DOCUMENT_POSITION_FOLLOWING: 4,
		DOCUMENT_POSITION_CONTAINS: 8,
		DOCUMENT_POSITION_CONTAINED_BY: 16,
		DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC: 32
	});
	function F(e, t) {
		if (t.length < e.length) return F(t, e);
		var n = null;
		for (var r in e) {
			if (e[r] !== t[r]) return n;
			n = e[r];
		}
		return n;
	}
	function I(e) {
		return e.guid ||= Math.random(), e.guid;
	}
	function L() {}
	L.prototype = {
		length: 0,
		item: function(e) {
			return e >= 0 && e < this.length ? this[e] : null;
		},
		toString: function(e) {
			for (var t = typeof e == "function" ? {
				requireWellFormed: !1,
				splitCDATASections: !0,
				nodeFilter: e
			} : e ? {
				requireWellFormed: !!e.requireWellFormed,
				splitCDATASections: e.splitCDATASections !== !1,
				nodeFilter: e.nodeFilter || null
			} : {
				requireWellFormed: !1,
				splitCDATASections: !0,
				nodeFilter: null
			}, n = [], r = 0; r < this.length; r++) Ge(this[r], n, null, t);
			return n.join("");
		},
		filter: function(e) {
			return Array.prototype.filter.call(this, e);
		},
		indexOf: function(e) {
			return Array.prototype.indexOf.call(this, e);
		}
	}, L.prototype[Symbol.iterator] = function() {
		var e = this, t = 0;
		return {
			next: function() {
				return t < e.length ? {
					value: e[t++],
					done: !1
				} : { done: !0 };
			},
			return: function() {
				return { done: !0 };
			}
		};
	};
	function R(e, t) {
		this._node = e, this._refresh = t, z(this);
	}
	function z(e) {
		var t = e._node._inc || e._node.ownerDocument._inc;
		if (e._inc !== t) {
			var n = e._refresh(e._node);
			if (Je(e, "length", n.length), !e.$$length || n.length < e.$$length) for (var r = n.length; r in e; r++) i(e, r) && delete e[r];
			C(n, e), e._inc = t;
		}
	}
	R.prototype.item = function(e) {
		return z(this), this[e] || null;
	}, w(R, L);
	function ie() {
		this._nsIndex = Object.create(null), this._noNsIndex = Object.create(null);
	}
	function B(e, t) {
		for (var n = 0; n < e.length;) {
			if (e[n] === t) return n;
			n++;
		}
	}
	function ae(e, t, n) {
		if (!t) return e._noNsIndex;
		var r = e._nsIndex[t];
		return !r && n && (r = e._nsIndex[t] = Object.create(null)), r;
	}
	function V(e, t, n) {
		var r = ae(e, t, !1);
		return r && r[n] || null;
	}
	function oe(e, t) {
		ae(e, t.namespaceURI, !0)[t.localName] = t;
	}
	function se(e, t) {
		var n = ae(e, t.namespaceURI, !1);
		n && delete n[t.localName];
	}
	function ce(e, t, n, r) {
		if (r ? t[B(t, r)] = n : (t[t.length] = n, t.length++), oe(t, n), e) {
			n.ownerElement = e;
			var i = e.ownerDocument;
			i && (r && he(i, e, r), me(i, e, n));
		}
	}
	function le(e, t, n) {
		var r = B(t, n);
		if (r >= 0) {
			for (var i = t.length - 1; r <= i;) t[r] = t[++r];
			if (t.length = i, se(t, n), e) {
				var a = e.ownerDocument;
				a && he(a, e, n), n.ownerElement = null;
			}
		}
	}
	ie.prototype = {
		length: 0,
		item: L.prototype.item,
		getNamedItem: function(e) {
			this._ownerElement && this._ownerElement._isInHTMLDocumentAndNamespace() && (e = e.toLowerCase());
			for (var t = 0; t < this.length;) {
				var n = this[t];
				if (n.nodeName === e) return n;
				t++;
			}
			return null;
		},
		setNamedItem: function(e) {
			var t = e.ownerElement;
			if (t && t !== this._ownerElement) throw new f(f.INUSE_ATTRIBUTE_ERR);
			var n = V(this, e.namespaceURI, e.localName);
			return n === e ? e : (ce(this._ownerElement, this, e, n), n);
		},
		setNamedItemNS: function(e) {
			return this.setNamedItem(e);
		},
		removeNamedItem: function(e) {
			var t = this.getNamedItem(e);
			if (!t) throw new f(f.NOT_FOUND_ERR, e);
			return le(this._ownerElement, this, t), t;
		},
		removeNamedItemNS: function(e, t) {
			var n = this.getNamedItemNS(e, t);
			if (!n) throw new f(f.NOT_FOUND_ERR, e ? e + " : " + t : t);
			return le(this._ownerElement, this, n), n;
		},
		getNamedItemNS: function(e, t) {
			e ||= null;
			for (var n = 0; n < this.length;) {
				var r = this[n];
				if (r.localName === t && r.namespaceURI === e) return r;
				n++;
			}
			return null;
		}
	}, ie.prototype[Symbol.iterator] = function() {
		var e = this, t = 0;
		return {
			next: function() {
				return t < e.length ? {
					value: e[t++],
					done: !1
				} : { done: !0 };
			},
			return: function() {
				return { done: !0 };
			}
		};
	};
	function ue() {}
	ue.prototype = {
		hasFeature: function(e, t) {
			return !0;
		},
		createDocument: function(e, t, n) {
			var r = c.XML_APPLICATION;
			e === l.HTML ? r = c.XML_XHTML_APPLICATION : e === l.SVG && (r = c.XML_SVG_IMAGE);
			var i = new pe(u, { contentType: r });
			if (i.implementation = this, i.childNodes = new L(), i.doctype = n || null, n && i.appendChild(n), t) {
				var a = i.createElementNS(e, t);
				i.appendChild(a);
			}
			return i;
		},
		createDocumentType: function(e, t, n, r) {
			x(e);
			var i = new Ie(u);
			return i.name = e, i.nodeName = e, i.publicId = t || "", i.systemId = n || "", i.internalSubset = r || "", i.childNodes = new L(), i;
		},
		createHTMLDocument: function(e) {
			var t = new pe(u, { contentType: c.HTML });
			if (t.implementation = this, t.childNodes = new L(), e !== !1) {
				t.doctype = this.createDocumentType("html"), t.doctype.ownerDocument = t, t.appendChild(t.doctype);
				var n = t.createElement("html");
				t.appendChild(n);
				var r = t.createElement("head");
				if (n.appendChild(r), typeof e == "string") {
					var i = t.createElement("title");
					i.appendChild(t.createTextNode(e)), r.appendChild(i);
				}
				n.appendChild(t.createElement("body"));
			}
			return t;
		}
	};
	function H(e) {
		h(e);
	}
	H.prototype = {
		firstChild: null,
		lastChild: null,
		previousSibling: null,
		nextSibling: null,
		parentNode: null,
		get parentElement() {
			return this.parentNode && this.parentNode.nodeType === this.ELEMENT_NODE ? this.parentNode : null;
		},
		childNodes: null,
		ownerDocument: null,
		nodeValue: null,
		namespaceURI: null,
		prefix: null,
		localName: null,
		baseURI: "about:blank",
		get isConnected() {
			var e = this.getRootNode();
			return e && e.nodeType === e.DOCUMENT_NODE;
		},
		contains: function(e) {
			if (!e) return !1;
			var t = e;
			do {
				if (this === t) return !0;
				t = t.parentNode;
			} while (t);
			return !1;
		},
		getRootNode: function(e) {
			var t = this;
			do {
				if (!t.parentNode) return t;
				t = t.parentNode;
			} while (t);
		},
		isEqualNode: function(e) {
			if (!e) return !1;
			for (var t = [{
				node: this,
				other: e
			}]; t.length > 0;) {
				var n = t.pop(), r = n.node, i = n.other;
				if (r.nodeType !== i.nodeType) return !1;
				switch (r.nodeType) {
					case r.DOCUMENT_TYPE_NODE:
						if (r.name !== i.name || r.publicId !== i.publicId || r.systemId !== i.systemId) return !1;
						break;
					case r.ELEMENT_NODE:
						if (r.namespaceURI !== i.namespaceURI || r.prefix !== i.prefix || r.localName !== i.localName || r.attributes.length !== i.attributes.length) return !1;
						for (var a = 0; a < r.attributes.length; a++) {
							var o = r.attributes.item(a), s = i.getAttributeNodeNS(o.namespaceURI, o.localName);
							if (!s) return !1;
							t.push({
								node: o,
								other: s
							});
						}
						break;
					case r.ATTRIBUTE_NODE:
						if (r.namespaceURI !== i.namespaceURI || r.localName !== i.localName || r.value !== i.value) return !1;
						break;
					case r.PROCESSING_INSTRUCTION_NODE:
						if (r.target !== i.target || r.data !== i.data) return !1;
						break;
					case r.TEXT_NODE:
					case r.CDATA_SECTION_NODE:
					case r.COMMENT_NODE: if (r.data !== i.data) return !1;
				}
				if (r.childNodes.length !== i.childNodes.length) return !1;
				for (var a = r.childNodes.length - 1; a >= 0; a--) t.push({
					node: r.childNodes[a],
					other: i.childNodes[a]
				});
			}
			return !0;
		},
		isSameNode: function(e) {
			return this === e;
		},
		insertBefore: function(e, t) {
			return Ee(this, e, t);
		},
		replaceChild: function(e, t) {
			Ee(this, e, t, Te), t && this.removeChild(t);
		},
		removeChild: function(e) {
			return W(this, e);
		},
		appendChild: function(e) {
			return this.insertBefore(e, null);
		},
		hasChildNodes: function() {
			return this.firstChild != null;
		},
		cloneNode: function(e) {
			return qe(this.ownerDocument || this, this, e);
		},
		normalize: function() {
			U(this, null, { enter: function(e) {
				for (var t = e.firstChild; t;) {
					var n = t.nextSibling;
					if (n !== null && n.nodeType === O && t.nodeType === O) {
						for (var r = [], i = n; i !== null && i.nodeType === O;) r.push(i.data), i = i.nextSibling;
						for (var a = t.nextSibling; a !== i;) {
							var o = a.nextSibling;
							a.parentNode = null, a.previousSibling = null, a.nextSibling = null, a = o;
						}
						t.nextSibling = i, i === null ? e.lastChild = t : i.previousSibling = t, t.appendData(r.join("")), ge(e.ownerDocument, e), t = i;
					} else t = n;
				}
				return !0;
			} });
		},
		isSupported: function(e, t) {
			return this.ownerDocument.implementation.hasFeature(e, t);
		},
		lookupPrefix: function(e) {
			for (var t = this; t;) {
				var n = t._nsMap;
				if (n) {
					for (var r in n) if (i(n, r) && n[r] === e) return r;
				}
				t = t.nodeType == D ? t.ownerDocument : t.parentNode;
			}
			return null;
		},
		lookupNamespaceURI: function(e) {
			for (var t = this; t;) {
				var n = t._nsMap;
				if (n && i(n, e)) return n[e];
				t = t.nodeType == D ? t.ownerDocument : t.parentNode;
			}
			return null;
		},
		isDefaultNamespace: function(e) {
			return this.lookupPrefix(e) == null;
		},
		compareDocumentPosition: function(e) {
			if (this === e) return 0;
			var t = e, n = this, r = null, i = null;
			if (t instanceof je && (r = t, t = r.ownerElement), n instanceof je && (i = n, n = i.ownerElement, r && t && n === t)) for (var a = 0, o; o = n.attributes[a]; a++) {
				if (o === r) return P.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC + P.DOCUMENT_POSITION_PRECEDING;
				if (o === i) return P.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC + P.DOCUMENT_POSITION_FOLLOWING;
			}
			if (!t || !n || n.ownerDocument !== t.ownerDocument) return P.DOCUMENT_POSITION_DISCONNECTED + P.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC + (I(n.ownerDocument) > I(t.ownerDocument) ? P.DOCUMENT_POSITION_FOLLOWING : P.DOCUMENT_POSITION_PRECEDING);
			if (i && t === n) return P.DOCUMENT_POSITION_CONTAINS + P.DOCUMENT_POSITION_PRECEDING;
			if (r && t === n) return P.DOCUMENT_POSITION_CONTAINED_BY + P.DOCUMENT_POSITION_FOLLOWING;
			for (var s = [], c = t.parentNode; c;) {
				if (!i && c === n) return P.DOCUMENT_POSITION_CONTAINED_BY + P.DOCUMENT_POSITION_FOLLOWING;
				s.push(c), c = c.parentNode;
			}
			s.reverse();
			for (var l = [], u = n.parentNode; u;) {
				if (!r && u === t) return P.DOCUMENT_POSITION_CONTAINS + P.DOCUMENT_POSITION_PRECEDING;
				l.push(u), u = u.parentNode;
			}
			l.reverse();
			var d = F(s, l);
			for (var f in d.childNodes) {
				var p = d.childNodes[f];
				if (p === n) return P.DOCUMENT_POSITION_FOLLOWING;
				if (p === t) return P.DOCUMENT_POSITION_PRECEDING;
				if (l.indexOf(p) >= 0) return P.DOCUMENT_POSITION_FOLLOWING;
				if (s.indexOf(p) >= 0) return P.DOCUMENT_POSITION_PRECEDING;
			}
			return 0;
		}
	};
	function de(e) {
		return e == "<" && "&lt;" || e == ">" && "&gt;" || e == "&" && "&amp;" || e == "\"" && "&quot;" || "&#" + e.charCodeAt() + ";";
	}
	C(T, H), C(T, H.prototype), C(P, H), C(P, H.prototype);
	function fe(e, t) {
		U(e, null, { enter: function(e) {
			return !t(e) || U.STOP;
		} });
	}
	function U(e, t, n) {
		for (var r = [{
			node: e,
			context: t,
			phase: U.ENTER
		}]; r.length > 0;) {
			var i = r.pop();
			if (i.phase === U.ENTER) {
				var a = n.enter(i.node, i.context);
				if (a === U.STOP) return U.STOP;
				if (r.push({
					node: i.node,
					context: a,
					phase: U.EXIT
				}), a == null) continue;
				for (var o = i.node.lastChild; o;) r.push({
					node: o,
					context: a,
					phase: U.ENTER
				}), o = o.previousSibling;
			} else n.exit && n.exit(i.node, i.context);
		}
	}
	U.STOP = Symbol("walkDOM.STOP"), U.ENTER = 0, U.EXIT = 1;
	function pe(e, t) {
		h(e);
		var n = t || {};
		this.ownerDocument = this, this.contentType = n.contentType || c.XML_APPLICATION, this.type = a(this.contentType) ? "html" : "xml";
	}
	function me(e, t, n) {
		e && e._inc++, n.namespaceURI === l.XMLNS && (t._nsMap[n.prefix ? n.localName : ""] = n.value);
	}
	function he(e, t, n, r) {
		e && e._inc++, n.namespaceURI === l.XMLNS && delete t._nsMap[n.prefix ? n.localName : ""];
	}
	function ge(e, t, n) {
		if (e && e._inc) {
			e._inc++;
			var r = t.childNodes;
			if (n && !n.nextSibling) r[r.length++] = n;
			else {
				for (var i = t.firstChild, a = 0; i;) r[a++] = i, i = i.nextSibling;
				r.length = a, delete r[r.length];
			}
		}
	}
	function W(e, t) {
		if (e !== t.parentNode) throw new f(f.NOT_FOUND_ERR, "child's parent is not parent");
		var n = t.previousSibling, r = t.nextSibling;
		return n ? n.nextSibling = r : e.firstChild = r, r ? r.previousSibling = n : e.lastChild = n, ge(e.ownerDocument, e), t.parentNode = null, t.previousSibling = null, t.nextSibling = null, t;
	}
	function _e(e) {
		return e && (e.nodeType === H.DOCUMENT_NODE || e.nodeType === H.DOCUMENT_FRAGMENT_NODE || e.nodeType === H.ELEMENT_NODE);
	}
	function ve(e) {
		return e && (e.nodeType === H.CDATA_SECTION_NODE || e.nodeType === H.COMMENT_NODE || e.nodeType === H.DOCUMENT_FRAGMENT_NODE || e.nodeType === H.DOCUMENT_TYPE_NODE || e.nodeType === H.ELEMENT_NODE || e.nodeType === H.PROCESSING_INSTRUCTION_NODE || e.nodeType === H.TEXT_NODE);
	}
	function G(e) {
		return e && e.nodeType === H.DOCUMENT_TYPE_NODE;
	}
	function ye(e) {
		return e && e.nodeType === H.ELEMENT_NODE;
	}
	function be(e) {
		return e && e.nodeType === H.TEXT_NODE;
	}
	function xe(e, t) {
		var r = e.childNodes || [];
		if (n(r, ye) || G(t)) return !1;
		var i = n(r, G);
		return !(t && i && r.indexOf(i) > r.indexOf(t));
	}
	function Se(e, t) {
		var r = e.childNodes || [];
		function i(e) {
			return ye(e) && e !== t;
		}
		if (n(r, i)) return !1;
		var a = n(r, G);
		return !(t && a && r.indexOf(a) > r.indexOf(t));
	}
	function Ce(e, t, n) {
		if (!_e(e)) throw new f(f.HIERARCHY_REQUEST_ERR, "Unexpected parent node type " + e.nodeType);
		if (n && n.parentNode !== e) throw new f(f.NOT_FOUND_ERR, "child not in parent");
		if (!ve(t) || G(t) && e.nodeType !== H.DOCUMENT_NODE) throw new f(f.HIERARCHY_REQUEST_ERR, "Unexpected node type " + t.nodeType + " for parent node type " + e.nodeType);
	}
	function we(e, t, r) {
		var i = e.childNodes || [], a = t.childNodes || [];
		if (t.nodeType === H.DOCUMENT_FRAGMENT_NODE) {
			var o = a.filter(ye);
			if (o.length > 1 || n(a, be)) throw new f(f.HIERARCHY_REQUEST_ERR, "More than one element or text in fragment");
			if (o.length === 1 && !xe(e, r)) throw new f(f.HIERARCHY_REQUEST_ERR, "Element in fragment can not be inserted before doctype");
		}
		if (ye(t) && !xe(e, r)) throw new f(f.HIERARCHY_REQUEST_ERR, "Only one element can be added and only after doctype");
		if (G(t)) {
			if (n(i, G)) throw new f(f.HIERARCHY_REQUEST_ERR, "Only one doctype is allowed");
			var s = n(i, ye);
			if (r && i.indexOf(s) < i.indexOf(r)) throw new f(f.HIERARCHY_REQUEST_ERR, "Doctype can only be inserted before an element");
			if (!r && s) throw new f(f.HIERARCHY_REQUEST_ERR, "Doctype can not be appended since element is present");
		}
	}
	function Te(e, t, r) {
		var i = e.childNodes || [], a = t.childNodes || [];
		if (t.nodeType === H.DOCUMENT_FRAGMENT_NODE) {
			var o = a.filter(ye);
			if (o.length > 1 || n(a, be)) throw new f(f.HIERARCHY_REQUEST_ERR, "More than one element or text in fragment");
			if (o.length === 1 && !Se(e, r)) throw new f(f.HIERARCHY_REQUEST_ERR, "Element in fragment can not be inserted before doctype");
		}
		if (ye(t) && !Se(e, r)) throw new f(f.HIERARCHY_REQUEST_ERR, "Only one element can be added and only after doctype");
		if (G(t)) {
			function e(e) {
				return G(e) && e !== r;
			}
			if (n(i, e)) throw new f(f.HIERARCHY_REQUEST_ERR, "Only one doctype is allowed");
			var s = n(i, ye);
			if (r && i.indexOf(s) < i.indexOf(r)) throw new f(f.HIERARCHY_REQUEST_ERR, "Doctype can only be inserted before an element");
		}
	}
	function Ee(e, t, n, r) {
		Ce(e, t, n), e.nodeType === H.DOCUMENT_NODE && (r || we)(e, t, n);
		var i = t.parentNode;
		if (i && i.removeChild(t), t.nodeType === N) {
			var a = t.firstChild;
			if (a == null) return t;
			var o = t.lastChild;
		} else a = o = t;
		var s = n ? n.previousSibling : e.lastChild;
		a.previousSibling = s, o.nextSibling = n, s ? s.nextSibling = a : e.firstChild = a, n == null ? e.lastChild = o : n.previousSibling = o;
		do
			a.parentNode = e;
		while (a !== o && (a = a.nextSibling));
		return ge(e.ownerDocument || e, e, t), t.nodeType == N && (t.firstChild = t.lastChild = null), t;
	}
	pe.prototype = {
		implementation: null,
		nodeName: "#document",
		nodeType: j,
		doctype: null,
		documentElement: null,
		_inc: 1,
		insertBefore: function(e, t) {
			if (e.nodeType === N) {
				for (var n = e.firstChild; n;) {
					var r = n.nextSibling;
					this.insertBefore(n, t), n = r;
				}
				return e;
			}
			return Ee(this, e, t), e.ownerDocument = this, this.documentElement === null && e.nodeType === E && (this.documentElement = e), e;
		},
		removeChild: function(e) {
			var t = W(this, e);
			return t === this.documentElement && (this.documentElement = null), t;
		},
		replaceChild: function(e, t) {
			Ee(this, e, t, Te), e.ownerDocument = this, t && this.removeChild(t), ye(e) && (this.documentElement = e);
		},
		importNode: function(e, t) {
			return Ke(this, e, t);
		},
		getElementById: function(e) {
			var t = null;
			return fe(this.documentElement, function(n) {
				if (n.nodeType == E && n.getAttribute("id") == e) return t = n, !0;
			}), t;
		},
		createElement: function(e) {
			var t = new Ae(u);
			t.ownerDocument = this, this.type === "html" && (e = e.toLowerCase()), r(this.contentType) && (t.namespaceURI = l.HTML), t.nodeName = e, t.tagName = e, t.localName = e, t.childNodes = new L();
			var n = t.attributes = new ie();
			return n._ownerElement = t, t;
		},
		createDocumentFragment: function() {
			var e = new ze(u);
			return e.ownerDocument = this, e.childNodes = new L(), e;
		},
		createTextNode: function(e) {
			var t = new Ne(u);
			return t.ownerDocument = this, t.childNodes = new L(), t.appendData(e), t;
		},
		createComment: function(e) {
			var t = new Pe(u);
			return t.ownerDocument = this, t.childNodes = new L(), t.appendData(e), t;
		},
		createCDATASection: function(e) {
			if (e.indexOf("]]>") !== -1) throw new f(f.INVALID_CHARACTER_ERR, "data contains \"]]>\"");
			var t = new Fe(u);
			return t.ownerDocument = this, t.childNodes = new L(), t.appendData(e), t;
		},
		createProcessingInstruction: function(e, t) {
			var n = new Be(u);
			return n.ownerDocument = this, n.childNodes = new L(), n.nodeName = n.target = e, n.nodeValue = n.data = t, n;
		},
		createAttribute: function(e) {
			if (!m.QName_exact.test(e)) throw new f(f.INVALID_CHARACTER_ERR, "invalid character in name \"" + e + "\"");
			return this.type === "html" && (e = e.toLowerCase()), this._createAttribute(e);
		},
		_createAttribute: function(e) {
			var t = new je(u);
			return t.ownerDocument = this, t.childNodes = new L(), t.name = e, t.nodeName = e, t.localName = e, t.specified = !0, t;
		},
		createEntityReference: function(e) {
			if (!m.Name_exact.test(e)) throw new f(f.INVALID_CHARACTER_ERR, "not a valid xml name \"" + e + "\"");
			if (this.type === "html") throw new f("document is an html document", p.NotSupportedError);
			var t = new Re(u);
			return t.ownerDocument = this, t.childNodes = new L(), t.nodeName = e, t;
		},
		createElementNS: function(e, t) {
			var n = S(e, t), r = new Ae(u), i = r.attributes = new ie();
			return r.childNodes = new L(), r.ownerDocument = this, r.nodeName = t, r.tagName = t, r.namespaceURI = n[0], r.prefix = n[1], r.localName = n[2], i._ownerElement = r, r;
		},
		createAttributeNS: function(e, t) {
			var n = S(e, t), r = new je(u);
			return r.ownerDocument = this, r.childNodes = new L(), r.nodeName = t, r.name = t, r.specified = !0, r.namespaceURI = n[0], r.prefix = n[1], r.localName = n[2], r;
		}
	}, w(pe, H);
	function Ae(e) {
		h(e), this._nsMap = Object.create(null);
	}
	Ae.prototype = {
		nodeType: E,
		attributes: null,
		getQualifiedName: function() {
			return this.prefix ? this.prefix + ":" + this.localName : this.localName;
		},
		_isInHTMLDocumentAndNamespace: function() {
			return this.ownerDocument.type === "html" && this.namespaceURI === l.HTML;
		},
		hasAttributes: function() {
			return !!(this.attributes && this.attributes.length);
		},
		hasAttribute: function(e) {
			return !!this.getAttributeNode(e);
		},
		getAttribute: function(e) {
			var t = this.getAttributeNode(e);
			return t ? t.value : null;
		},
		getAttributeNode: function(e) {
			return this._isInHTMLDocumentAndNamespace() && (e = e.toLowerCase()), this.attributes.getNamedItem(e);
		},
		setAttribute: function(e, t) {
			this._isInHTMLDocumentAndNamespace() && (e = e.toLowerCase());
			var n = this.getAttributeNode(e);
			n ? n.value = n.nodeValue = "" + t : (n = this.ownerDocument._createAttribute(e), n.value = n.nodeValue = "" + t, this.setAttributeNode(n));
		},
		removeAttribute: function(e) {
			var t = this.getAttributeNode(e);
			t && this.removeAttributeNode(t);
		},
		setAttributeNode: function(e) {
			return this.attributes.setNamedItem(e);
		},
		setAttributeNodeNS: function(e) {
			return this.attributes.setNamedItemNS(e);
		},
		removeAttributeNode: function(e) {
			return this.attributes.removeNamedItem(e.nodeName);
		},
		removeAttributeNS: function(e, t) {
			var n = this.getAttributeNodeNS(e, t);
			n && this.removeAttributeNode(n);
		},
		hasAttributeNS: function(e, t) {
			return this.getAttributeNodeNS(e, t) != null;
		},
		getAttributeNS: function(e, t) {
			var n = this.getAttributeNodeNS(e, t);
			return n ? n.value : null;
		},
		setAttributeNS: function(e, t, n) {
			var r = S(e, t)[2], i = this.getAttributeNodeNS(e, r);
			i ? i.value = i.nodeValue = "" + n : (i = this.ownerDocument.createAttributeNS(e, t), i.value = i.nodeValue = "" + n, this.setAttributeNode(i));
		},
		getAttributeNodeNS: function(e, t) {
			return this.attributes.getNamedItemNS(e, t);
		},
		getElementsByClassName: function(e) {
			var t = y(e);
			return new R(this, function(n) {
				var r = [];
				return t.length > 0 && fe(n, function(i) {
					if (i !== n && i.nodeType === E) {
						var a = i.getAttribute("class");
						if (a) {
							var o = e === a;
							if (!o) {
								var s = y(a);
								o = t.every(b(s));
							}
							o && r.push(i);
						}
					}
				}), r;
			});
		},
		getElementsByTagName: function(e) {
			var t = (this.nodeType === j ? this : this.ownerDocument).type === "html", n = e.toLowerCase();
			return new R(this, function(r) {
				var i = [];
				return fe(r, function(a) {
					a !== r && a.nodeType === E && (e === "*" || a.getQualifiedName() === (t && a.namespaceURI === l.HTML ? n : e)) && i.push(a);
				}), i;
			});
		},
		getElementsByTagNameNS: function(e, t) {
			return new R(this, function(n) {
				var r = [];
				return fe(n, function(i) {
					i !== n && i.nodeType === E && (e === "*" || i.namespaceURI === e) && (t === "*" || i.localName == t) && r.push(i);
				}), r;
			});
		}
	}, pe.prototype.getElementsByClassName = Ae.prototype.getElementsByClassName, pe.prototype.getElementsByTagName = Ae.prototype.getElementsByTagName, pe.prototype.getElementsByTagNameNS = Ae.prototype.getElementsByTagNameNS, w(Ae, H);
	function je(e) {
		h(e), this.namespaceURI = null, this.prefix = null, this.ownerElement = null;
	}
	je.prototype.nodeType = D, w(je, H);
	function Me(e) {
		h(e);
	}
	Me.prototype = {
		data: "",
		substringData: function(e, t) {
			return this.data.substring(e, e + t);
		},
		appendData: function(e) {
			e = this.data + e, this.nodeValue = this.data = e, this.length = e.length;
		},
		insertData: function(e, t) {
			this.replaceData(e, 0, t);
		},
		deleteData: function(e, t) {
			this.replaceData(e, t, "");
		},
		replaceData: function(e, t, n) {
			var r = this.data.substring(0, e), i = this.data.substring(e + t);
			n = r + n + i, this.nodeValue = this.data = n, this.length = n.length;
		}
	}, w(Me, H);
	function Ne(e) {
		h(e);
	}
	Ne.prototype = {
		nodeName: "#text",
		nodeType: O,
		splitText: function(e) {
			var t = this.data, n = t.substring(e);
			t = t.substring(0, e), this.data = this.nodeValue = t, this.length = t.length;
			var r = this.ownerDocument.createTextNode(n);
			return this.parentNode && this.parentNode.insertBefore(r, this.nextSibling), r;
		}
	}, w(Ne, Me);
	function Pe(e) {
		h(e);
	}
	Pe.prototype = {
		nodeName: "#comment",
		nodeType: ne
	}, w(Pe, Me);
	function Fe(e) {
		h(e);
	}
	Fe.prototype = {
		nodeName: "#cdata-section",
		nodeType: ee
	}, w(Fe, Ne);
	function Ie(e) {
		h(e);
	}
	Ie.prototype.nodeType = M, w(Ie, H);
	function K(e) {
		h(e);
	}
	K.prototype.nodeType = re, w(K, H);
	function Le(e) {
		h(e);
	}
	Le.prototype.nodeType = A, w(Le, H);
	function Re(e) {
		h(e);
	}
	Re.prototype.nodeType = k, w(Re, H);
	function ze(e) {
		h(e);
	}
	ze.prototype.nodeName = "#document-fragment", ze.prototype.nodeType = N, w(ze, H);
	function Be(e) {
		h(e);
	}
	Be.prototype.nodeType = te, w(Be, Me);
	function Ve() {}
	Ve.prototype.serializeToString = function(e, t) {
		return He.call(e, t);
	}, H.prototype.toString = He;
	function He(e) {
		var t = typeof e == "function" ? {
			requireWellFormed: !1,
			splitCDATASections: !0,
			nodeFilter: e
		} : e == null ? {
			requireWellFormed: !1,
			splitCDATASections: !0,
			nodeFilter: null
		} : {
			requireWellFormed: !!e.requireWellFormed,
			splitCDATASections: e.splitCDATASections !== !1,
			nodeFilter: e.nodeFilter || null
		}, n = [], r = this.nodeType === j && this.documentElement || this, i = r.prefix, a = r.namespaceURI;
		if (a && i == null) {
			var i = r.lookupPrefix(a);
			if (i == null) var o = [{
				namespace: a,
				prefix: null
			}];
		}
		return Ge(this, n, o, t), n.join("");
	}
	function Ue(e, t, n) {
		var r = e.prefix || "", i = e.namespaceURI;
		if (!i || r === "xml" && i === l.XML || i === l.XMLNS) return !1;
		for (var a = n.length; a--;) {
			var o = n[a];
			if (o.prefix === r) return o.namespace !== i;
		}
		return !0;
	}
	function We(e, t, n, r) {
		if (r && !m.QName_exact.test(t)) throw new f("The attribute name \"" + t + "\" is not a valid XML QName", p.InvalidStateError);
		e.push(" ", t, "=\"", n.replace(/[<>&"\t\n\r]/g, de), "\"");
	}
	function Ge(e, t, n, r) {
		n ||= [];
		var i = r.nodeFilter, a = r.requireWellFormed, c = r.splitCDATASections, u = (e.nodeType === j ? e : e.ownerDocument).type === "html";
		U(e, { ns: n }, {
			enter: function(e, n) {
				var d = n.ns;
				if (i) {
					if (e = i(e), e) {
						if (typeof e == "string") return t.push(e), null;
					} else return null;
				}
				switch (e.nodeType) {
					case E:
						var h = e.attributes, g = h.length, _ = e.tagName, v = _;
						if (!u && !e.prefix && e.namespaceURI) {
							for (var y, b = 0; b < h.length; b++) if (h.item(b).name === "xmlns") {
								y = h.item(b).value;
								break;
							}
							if (!y) for (var x = d.length - 1; x >= 0; x--) {
								var S = d[x];
								if (S.prefix === "" && S.namespace === e.namespaceURI) {
									y = S.namespace;
									break;
								}
							}
							if (y !== e.namespaceURI) for (var x = d.length - 1; x >= 0; x--) {
								var S = d[x];
								if (S.namespace === e.namespaceURI) {
									S.prefix && (v = S.prefix + ":" + _);
									break;
								}
							}
						}
						if (a && !m.QName_exact.test(v)) throw new f("The element name \"" + v + "\" is not a valid XML QName", p.InvalidStateError);
						t.push("<", v);
						for (var C = d.slice(), w = 0; w < g; w++) {
							var T = h.item(w);
							T.prefix == "xmlns" ? C.push({
								prefix: T.localName,
								namespace: T.value
							}) : T.nodeName == "xmlns" && C.push({
								prefix: "",
								namespace: T.value
							});
						}
						for (var w = 0; w < g; w++) {
							var T = h.item(w);
							if (Ue(T, u, C)) {
								var A = T.prefix || "", re = T.namespaceURI;
								We(t, A ? "xmlns:" + A : "xmlns", re, a), C.push({
									prefix: A,
									namespace: re
								});
							}
							var P = i ? i(T) : T;
							P && (typeof P == "string" ? t.push(P) : We(t, P.name, P.value, a));
						}
						if (_ === v && Ue(e, u, C)) {
							var F = e.prefix || "", re = e.namespaceURI;
							We(t, F ? "xmlns:" + F : "xmlns", re, a), C.push({
								prefix: F,
								namespace: re
							});
						}
						var I = !e.firstChild;
						if (I && (u || e.namespaceURI === l.HTML) && (I = s(_)), I) return t.push("/>"), null;
						if (t.push(">"), u && o(_)) {
							for (var L = e.firstChild; L;) L.data ? t.push(L.data) : Ge(L, t, C.slice(), r), L = L.nextSibling;
							return t.push("</", v, ">"), null;
						}
						return {
							ns: C,
							tag: v
						};
					case j:
					case N:
						if (a && e.nodeType === j && e.documentElement == null) throw new f("The Document has no documentElement", p.InvalidStateError);
						return { ns: d };
					case D: return We(t, e.name, e.value, a), null;
					case O:
						if (a && m.InvalidChar.test(e.data)) throw new f("The Text node data contains characters outside the XML Char production", p.InvalidStateError);
						return t.push(e.data.replace(/[<&>]/g, de)), null;
					case ee:
						if (a && e.data.indexOf("]]>") !== -1) throw new f("The CDATASection data contains \"]]>\"", p.InvalidStateError);
						return c ? t.push(m.CDATA_START, e.data.replace(/]]>/g, "]]]]><![CDATA[>"), m.CDATA_END) : t.push(m.CDATA_START, e.data, m.CDATA_END), null;
					case ne:
						if (a) {
							if (m.InvalidChar.test(e.data)) throw new f("The comment node data contains characters outside the XML Char production", p.InvalidStateError);
							if (e.data.indexOf("--") !== -1 || e.data[e.data.length - 1] === "-") throw new f("The comment node data contains \"--\" or ends with \"-\"", p.InvalidStateError);
						}
						return t.push(m.COMMENT_START, e.data, m.COMMENT_END), null;
					case M:
						var R = e.publicId, z = e.systemId;
						if (a) {
							if (!m.Name_exact.test(e.name)) throw new f("The doctype name \"" + e.name + "\" is not a valid XML Name", p.InvalidStateError);
							if (R && !m.PubidLiteral_match.test(R)) throw new f("DocumentType publicId is not a valid PubidLiteral", p.InvalidStateError);
							if (z && z !== "." && !m.SystemLiteral_match.test(z)) throw new f("DocumentType systemId is not a valid SystemLiteral", p.InvalidStateError);
							if (e.internalSubset && e.internalSubset.indexOf("]>") !== -1) throw new f("DocumentType internalSubset contains \"]>\"", p.InvalidStateError);
						}
						return t.push(m.DOCTYPE_DECL_START, " ", e.name), R ? (t.push(" ", m.PUBLIC, " ", R), z && z !== "." && t.push(" ", z)) : z && z !== "." && t.push(" ", m.SYSTEM, " ", z), e.internalSubset && t.push(" [", e.internalSubset, "]"), t.push(">"), null;
					case te:
						if (a) {
							if (!m.NCName_exact.test(e.target) || e.target.toLowerCase() === "xml") throw new f("The processing instruction target \"" + e.target + "\" is not a valid XML NCName or is reserved", p.InvalidStateError);
							if (m.InvalidChar.test(e.data)) throw new f("The ProcessingInstruction data contains characters outside the XML Char production", p.InvalidStateError);
							if (e.data.indexOf("?>") !== -1) throw new f("The ProcessingInstruction data contains \"?>\"", p.InvalidStateError);
						}
						return t.push("<?", e.target, " ", e.data, "?>"), null;
					case k:
						if (a && !m.Name_exact.test(e.nodeName)) throw new f("The entity reference name \"" + e.nodeName + "\" is not a valid XML Name", p.InvalidStateError);
						return t.push("&", e.nodeName, ";"), null;
					default: return t.push("??", e.nodeName), null;
				}
			},
			exit: function(e, n) {
				n && n.tag && t.push("</", n.tag, ">");
			}
		});
	}
	function Ke(e, t, n) {
		var r;
		return U(t, null, { enter: function(t, i) {
			var a = t.cloneNode(!1);
			return a.ownerDocument = e, a.parentNode = null, i === null ? r = a : i.appendChild(a), t.nodeType === D || n ? a : null;
		} }), r;
	}
	function qe(e, t, n) {
		var r;
		return U(t, null, { enter: function(t, a) {
			var o = new t.constructor(u);
			for (var s in t) if (i(t, s)) {
				var c = t[s];
				typeof c != "object" && c != o[s] && (o[s] = c);
			}
			t.childNodes && (o.childNodes = new L()), o.ownerDocument = e;
			var l = n;
			switch (o.nodeType) {
				case E:
					var d = t.attributes, f = o.attributes = new ie(), p = d.length;
					f._ownerElement = o;
					for (var m = 0; m < p; m++) o.setAttributeNode(qe(e, d.item(m), !0));
					break;
				case D: l = !0;
			}
			return a === null ? r = o : a.appendChild(o), l ? o : null;
		} }), r;
	}
	function Je(e, t, n) {
		e[t] = n;
	}
	function Ye(e) {
		for (var t = [], n = e.firstChild; n;) n.nodeType === E && t.push(n), n = n.nextSibling;
		return t;
	}
	try {
		Object.defineProperty && (Object.defineProperty(R.prototype, "length", { get: function() {
			return z(this), this.$$length;
		} }), Object.defineProperty(H.prototype, "textContent", {
			get: function() {
				if (this.nodeType === E || this.nodeType === N) {
					var e = [];
					return U(this, null, { enter: function(t) {
						if (t.nodeType === E || t.nodeType === N) return !0;
						if (t.nodeType === te || t.nodeType === ne) return null;
						e.push(t.nodeValue);
					} }), e.join("");
				}
				return this.nodeValue;
			},
			set: function(e) {
				switch (this.nodeType) {
					case E:
					case N:
						for (; this.firstChild;) this.removeChild(this.firstChild);
						(e || String(e)) && this.appendChild(this.ownerDocument.createTextNode(e));
						break;
					default: this.data = e, this.value = e, this.nodeValue = e;
				}
			}
		}), Object.defineProperty(Me.prototype, "data", {
			get: function() {
				return this._data == null ? "" : this._data;
			},
			set: function(e) {
				this._data = e, this.length = typeof e == "string" ? e.length : 0;
			}
		}), Object.defineProperty(Me.prototype, "nodeValue", {
			get: function() {
				return this.data;
			},
			set: function(e) {
				this.data = e;
			},
			enumerable: !0,
			configurable: !0
		}), Object.defineProperty(Ae.prototype, "children", { get: function() {
			return new R(this, Ye);
		} }), Object.defineProperty(pe.prototype, "children", { get: function() {
			return new R(this, Ye);
		} }), Object.defineProperty(ze.prototype, "children", { get: function() {
			return new R(this, Ye);
		} }), Je = function(e, t, n) {
			e["$$" + t] = n;
		});
	} catch {}
	e._updateLiveList = z, e.Attr = je, e.CDATASection = Fe, e.CharacterData = Me, e.Comment = Pe, e.Document = pe, e.DocumentFragment = ze, e.DocumentType = Ie, e.DOMImplementation = ue, e.Element = Ae, e.Entity = Le, e.EntityReference = Re, e.LiveNodeList = R, e.NamedNodeMap = ie, e.Node = H, e.NodeList = L, e.Notation = K, e.Text = Ne, e.ProcessingInstruction = Be, e.walkDOM = U, e.XMLSerializer = Ve;
})), je = /* @__PURE__ */ b(((e) => {
	var t = De().freeze;
	e.XML_ENTITIES = t({
		amp: "&",
		apos: "'",
		gt: ">",
		lt: "<",
		quot: "\""
	}), e.HTML_ENTITIES = t({
		Aacute: "Á",
		aacute: "á",
		Abreve: "Ă",
		abreve: "ă",
		ac: "∾",
		acd: "∿",
		acE: "∾̳",
		Acirc: "Â",
		acirc: "â",
		acute: "´",
		Acy: "А",
		acy: "а",
		AElig: "Æ",
		aelig: "æ",
		af: "⁡",
		Afr: "𝔄",
		afr: "𝔞",
		Agrave: "À",
		agrave: "à",
		alefsym: "ℵ",
		aleph: "ℵ",
		Alpha: "Α",
		alpha: "α",
		Amacr: "Ā",
		amacr: "ā",
		amalg: "⨿",
		AMP: "&",
		amp: "&",
		And: "⩓",
		and: "∧",
		andand: "⩕",
		andd: "⩜",
		andslope: "⩘",
		andv: "⩚",
		ang: "∠",
		ange: "⦤",
		angle: "∠",
		angmsd: "∡",
		angmsdaa: "⦨",
		angmsdab: "⦩",
		angmsdac: "⦪",
		angmsdad: "⦫",
		angmsdae: "⦬",
		angmsdaf: "⦭",
		angmsdag: "⦮",
		angmsdah: "⦯",
		angrt: "∟",
		angrtvb: "⊾",
		angrtvbd: "⦝",
		angsph: "∢",
		angst: "Å",
		angzarr: "⍼",
		Aogon: "Ą",
		aogon: "ą",
		Aopf: "𝔸",
		aopf: "𝕒",
		ap: "≈",
		apacir: "⩯",
		apE: "⩰",
		ape: "≊",
		apid: "≋",
		apos: "'",
		ApplyFunction: "⁡",
		approx: "≈",
		approxeq: "≊",
		Aring: "Å",
		aring: "å",
		Ascr: "𝒜",
		ascr: "𝒶",
		Assign: "≔",
		ast: "*",
		asymp: "≈",
		asympeq: "≍",
		Atilde: "Ã",
		atilde: "ã",
		Auml: "Ä",
		auml: "ä",
		awconint: "∳",
		awint: "⨑",
		backcong: "≌",
		backepsilon: "϶",
		backprime: "‵",
		backsim: "∽",
		backsimeq: "⋍",
		Backslash: "∖",
		Barv: "⫧",
		barvee: "⊽",
		Barwed: "⌆",
		barwed: "⌅",
		barwedge: "⌅",
		bbrk: "⎵",
		bbrktbrk: "⎶",
		bcong: "≌",
		Bcy: "Б",
		bcy: "б",
		bdquo: "„",
		becaus: "∵",
		Because: "∵",
		because: "∵",
		bemptyv: "⦰",
		bepsi: "϶",
		bernou: "ℬ",
		Bernoullis: "ℬ",
		Beta: "Β",
		beta: "β",
		beth: "ℶ",
		between: "≬",
		Bfr: "𝔅",
		bfr: "𝔟",
		bigcap: "⋂",
		bigcirc: "◯",
		bigcup: "⋃",
		bigodot: "⨀",
		bigoplus: "⨁",
		bigotimes: "⨂",
		bigsqcup: "⨆",
		bigstar: "★",
		bigtriangledown: "▽",
		bigtriangleup: "△",
		biguplus: "⨄",
		bigvee: "⋁",
		bigwedge: "⋀",
		bkarow: "⤍",
		blacklozenge: "⧫",
		blacksquare: "▪",
		blacktriangle: "▴",
		blacktriangledown: "▾",
		blacktriangleleft: "◂",
		blacktriangleright: "▸",
		blank: "␣",
		blk12: "▒",
		blk14: "░",
		blk34: "▓",
		block: "█",
		bne: "=⃥",
		bnequiv: "≡⃥",
		bNot: "⫭",
		bnot: "⌐",
		Bopf: "𝔹",
		bopf: "𝕓",
		bot: "⊥",
		bottom: "⊥",
		bowtie: "⋈",
		boxbox: "⧉",
		boxDL: "╗",
		boxDl: "╖",
		boxdL: "╕",
		boxdl: "┐",
		boxDR: "╔",
		boxDr: "╓",
		boxdR: "╒",
		boxdr: "┌",
		boxH: "═",
		boxh: "─",
		boxHD: "╦",
		boxHd: "╤",
		boxhD: "╥",
		boxhd: "┬",
		boxHU: "╩",
		boxHu: "╧",
		boxhU: "╨",
		boxhu: "┴",
		boxminus: "⊟",
		boxplus: "⊞",
		boxtimes: "⊠",
		boxUL: "╝",
		boxUl: "╜",
		boxuL: "╛",
		boxul: "┘",
		boxUR: "╚",
		boxUr: "╙",
		boxuR: "╘",
		boxur: "└",
		boxV: "║",
		boxv: "│",
		boxVH: "╬",
		boxVh: "╫",
		boxvH: "╪",
		boxvh: "┼",
		boxVL: "╣",
		boxVl: "╢",
		boxvL: "╡",
		boxvl: "┤",
		boxVR: "╠",
		boxVr: "╟",
		boxvR: "╞",
		boxvr: "├",
		bprime: "‵",
		Breve: "˘",
		breve: "˘",
		brvbar: "¦",
		Bscr: "ℬ",
		bscr: "𝒷",
		bsemi: "⁏",
		bsim: "∽",
		bsime: "⋍",
		bsol: "\\",
		bsolb: "⧅",
		bsolhsub: "⟈",
		bull: "•",
		bullet: "•",
		bump: "≎",
		bumpE: "⪮",
		bumpe: "≏",
		Bumpeq: "≎",
		bumpeq: "≏",
		Cacute: "Ć",
		cacute: "ć",
		Cap: "⋒",
		cap: "∩",
		capand: "⩄",
		capbrcup: "⩉",
		capcap: "⩋",
		capcup: "⩇",
		capdot: "⩀",
		CapitalDifferentialD: "ⅅ",
		caps: "∩︀",
		caret: "⁁",
		caron: "ˇ",
		Cayleys: "ℭ",
		ccaps: "⩍",
		Ccaron: "Č",
		ccaron: "č",
		Ccedil: "Ç",
		ccedil: "ç",
		Ccirc: "Ĉ",
		ccirc: "ĉ",
		Cconint: "∰",
		ccups: "⩌",
		ccupssm: "⩐",
		Cdot: "Ċ",
		cdot: "ċ",
		cedil: "¸",
		Cedilla: "¸",
		cemptyv: "⦲",
		cent: "¢",
		CenterDot: "·",
		centerdot: "·",
		Cfr: "ℭ",
		cfr: "𝔠",
		CHcy: "Ч",
		chcy: "ч",
		check: "✓",
		checkmark: "✓",
		Chi: "Χ",
		chi: "χ",
		cir: "○",
		circ: "ˆ",
		circeq: "≗",
		circlearrowleft: "↺",
		circlearrowright: "↻",
		circledast: "⊛",
		circledcirc: "⊚",
		circleddash: "⊝",
		CircleDot: "⊙",
		circledR: "®",
		circledS: "Ⓢ",
		CircleMinus: "⊖",
		CirclePlus: "⊕",
		CircleTimes: "⊗",
		cirE: "⧃",
		cire: "≗",
		cirfnint: "⨐",
		cirmid: "⫯",
		cirscir: "⧂",
		ClockwiseContourIntegral: "∲",
		CloseCurlyDoubleQuote: "”",
		CloseCurlyQuote: "’",
		clubs: "♣",
		clubsuit: "♣",
		Colon: "∷",
		colon: ":",
		Colone: "⩴",
		colone: "≔",
		coloneq: "≔",
		comma: ",",
		commat: "@",
		comp: "∁",
		compfn: "∘",
		complement: "∁",
		complexes: "ℂ",
		cong: "≅",
		congdot: "⩭",
		Congruent: "≡",
		Conint: "∯",
		conint: "∮",
		ContourIntegral: "∮",
		Copf: "ℂ",
		copf: "𝕔",
		coprod: "∐",
		Coproduct: "∐",
		COPY: "©",
		copy: "©",
		copysr: "℗",
		CounterClockwiseContourIntegral: "∳",
		crarr: "↵",
		Cross: "⨯",
		cross: "✗",
		Cscr: "𝒞",
		cscr: "𝒸",
		csub: "⫏",
		csube: "⫑",
		csup: "⫐",
		csupe: "⫒",
		ctdot: "⋯",
		cudarrl: "⤸",
		cudarrr: "⤵",
		cuepr: "⋞",
		cuesc: "⋟",
		cularr: "↶",
		cularrp: "⤽",
		Cup: "⋓",
		cup: "∪",
		cupbrcap: "⩈",
		CupCap: "≍",
		cupcap: "⩆",
		cupcup: "⩊",
		cupdot: "⊍",
		cupor: "⩅",
		cups: "∪︀",
		curarr: "↷",
		curarrm: "⤼",
		curlyeqprec: "⋞",
		curlyeqsucc: "⋟",
		curlyvee: "⋎",
		curlywedge: "⋏",
		curren: "¤",
		curvearrowleft: "↶",
		curvearrowright: "↷",
		cuvee: "⋎",
		cuwed: "⋏",
		cwconint: "∲",
		cwint: "∱",
		cylcty: "⌭",
		Dagger: "‡",
		dagger: "†",
		daleth: "ℸ",
		Darr: "↡",
		dArr: "⇓",
		darr: "↓",
		dash: "‐",
		Dashv: "⫤",
		dashv: "⊣",
		dbkarow: "⤏",
		dblac: "˝",
		Dcaron: "Ď",
		dcaron: "ď",
		Dcy: "Д",
		dcy: "д",
		DD: "ⅅ",
		dd: "ⅆ",
		ddagger: "‡",
		ddarr: "⇊",
		DDotrahd: "⤑",
		ddotseq: "⩷",
		deg: "°",
		Del: "∇",
		Delta: "Δ",
		delta: "δ",
		demptyv: "⦱",
		dfisht: "⥿",
		Dfr: "𝔇",
		dfr: "𝔡",
		dHar: "⥥",
		dharl: "⇃",
		dharr: "⇂",
		DiacriticalAcute: "´",
		DiacriticalDot: "˙",
		DiacriticalDoubleAcute: "˝",
		DiacriticalGrave: "`",
		DiacriticalTilde: "˜",
		diam: "⋄",
		Diamond: "⋄",
		diamond: "⋄",
		diamondsuit: "♦",
		diams: "♦",
		die: "¨",
		DifferentialD: "ⅆ",
		digamma: "ϝ",
		disin: "⋲",
		div: "÷",
		divide: "÷",
		divideontimes: "⋇",
		divonx: "⋇",
		DJcy: "Ђ",
		djcy: "ђ",
		dlcorn: "⌞",
		dlcrop: "⌍",
		dollar: "$",
		Dopf: "𝔻",
		dopf: "𝕕",
		Dot: "¨",
		dot: "˙",
		DotDot: "⃜",
		doteq: "≐",
		doteqdot: "≑",
		DotEqual: "≐",
		dotminus: "∸",
		dotplus: "∔",
		dotsquare: "⊡",
		doublebarwedge: "⌆",
		DoubleContourIntegral: "∯",
		DoubleDot: "¨",
		DoubleDownArrow: "⇓",
		DoubleLeftArrow: "⇐",
		DoubleLeftRightArrow: "⇔",
		DoubleLeftTee: "⫤",
		DoubleLongLeftArrow: "⟸",
		DoubleLongLeftRightArrow: "⟺",
		DoubleLongRightArrow: "⟹",
		DoubleRightArrow: "⇒",
		DoubleRightTee: "⊨",
		DoubleUpArrow: "⇑",
		DoubleUpDownArrow: "⇕",
		DoubleVerticalBar: "∥",
		DownArrow: "↓",
		Downarrow: "⇓",
		downarrow: "↓",
		DownArrowBar: "⤓",
		DownArrowUpArrow: "⇵",
		DownBreve: "̑",
		downdownarrows: "⇊",
		downharpoonleft: "⇃",
		downharpoonright: "⇂",
		DownLeftRightVector: "⥐",
		DownLeftTeeVector: "⥞",
		DownLeftVector: "↽",
		DownLeftVectorBar: "⥖",
		DownRightTeeVector: "⥟",
		DownRightVector: "⇁",
		DownRightVectorBar: "⥗",
		DownTee: "⊤",
		DownTeeArrow: "↧",
		drbkarow: "⤐",
		drcorn: "⌟",
		drcrop: "⌌",
		Dscr: "𝒟",
		dscr: "𝒹",
		DScy: "Ѕ",
		dscy: "ѕ",
		dsol: "⧶",
		Dstrok: "Đ",
		dstrok: "đ",
		dtdot: "⋱",
		dtri: "▿",
		dtrif: "▾",
		duarr: "⇵",
		duhar: "⥯",
		dwangle: "⦦",
		DZcy: "Џ",
		dzcy: "џ",
		dzigrarr: "⟿",
		Eacute: "É",
		eacute: "é",
		easter: "⩮",
		Ecaron: "Ě",
		ecaron: "ě",
		ecir: "≖",
		Ecirc: "Ê",
		ecirc: "ê",
		ecolon: "≕",
		Ecy: "Э",
		ecy: "э",
		eDDot: "⩷",
		Edot: "Ė",
		eDot: "≑",
		edot: "ė",
		ee: "ⅇ",
		efDot: "≒",
		Efr: "𝔈",
		efr: "𝔢",
		eg: "⪚",
		Egrave: "È",
		egrave: "è",
		egs: "⪖",
		egsdot: "⪘",
		el: "⪙",
		Element: "∈",
		elinters: "⏧",
		ell: "ℓ",
		els: "⪕",
		elsdot: "⪗",
		Emacr: "Ē",
		emacr: "ē",
		empty: "∅",
		emptyset: "∅",
		EmptySmallSquare: "◻",
		emptyv: "∅",
		EmptyVerySmallSquare: "▫",
		emsp: " ",
		emsp13: " ",
		emsp14: " ",
		ENG: "Ŋ",
		eng: "ŋ",
		ensp: " ",
		Eogon: "Ę",
		eogon: "ę",
		Eopf: "𝔼",
		eopf: "𝕖",
		epar: "⋕",
		eparsl: "⧣",
		eplus: "⩱",
		epsi: "ε",
		Epsilon: "Ε",
		epsilon: "ε",
		epsiv: "ϵ",
		eqcirc: "≖",
		eqcolon: "≕",
		eqsim: "≂",
		eqslantgtr: "⪖",
		eqslantless: "⪕",
		Equal: "⩵",
		equals: "=",
		EqualTilde: "≂",
		equest: "≟",
		Equilibrium: "⇌",
		equiv: "≡",
		equivDD: "⩸",
		eqvparsl: "⧥",
		erarr: "⥱",
		erDot: "≓",
		Escr: "ℰ",
		escr: "ℯ",
		esdot: "≐",
		Esim: "⩳",
		esim: "≂",
		Eta: "Η",
		eta: "η",
		ETH: "Ð",
		eth: "ð",
		Euml: "Ë",
		euml: "ë",
		euro: "€",
		excl: "!",
		exist: "∃",
		Exists: "∃",
		expectation: "ℰ",
		ExponentialE: "ⅇ",
		exponentiale: "ⅇ",
		fallingdotseq: "≒",
		Fcy: "Ф",
		fcy: "ф",
		female: "♀",
		ffilig: "ﬃ",
		fflig: "ﬀ",
		ffllig: "ﬄ",
		Ffr: "𝔉",
		ffr: "𝔣",
		filig: "ﬁ",
		FilledSmallSquare: "◼",
		FilledVerySmallSquare: "▪",
		fjlig: "fj",
		flat: "♭",
		fllig: "ﬂ",
		fltns: "▱",
		fnof: "ƒ",
		Fopf: "𝔽",
		fopf: "𝕗",
		ForAll: "∀",
		forall: "∀",
		fork: "⋔",
		forkv: "⫙",
		Fouriertrf: "ℱ",
		fpartint: "⨍",
		frac12: "½",
		frac13: "⅓",
		frac14: "¼",
		frac15: "⅕",
		frac16: "⅙",
		frac18: "⅛",
		frac23: "⅔",
		frac25: "⅖",
		frac34: "¾",
		frac35: "⅗",
		frac38: "⅜",
		frac45: "⅘",
		frac56: "⅚",
		frac58: "⅝",
		frac78: "⅞",
		frasl: "⁄",
		frown: "⌢",
		Fscr: "ℱ",
		fscr: "𝒻",
		gacute: "ǵ",
		Gamma: "Γ",
		gamma: "γ",
		Gammad: "Ϝ",
		gammad: "ϝ",
		gap: "⪆",
		Gbreve: "Ğ",
		gbreve: "ğ",
		Gcedil: "Ģ",
		Gcirc: "Ĝ",
		gcirc: "ĝ",
		Gcy: "Г",
		gcy: "г",
		Gdot: "Ġ",
		gdot: "ġ",
		gE: "≧",
		ge: "≥",
		gEl: "⪌",
		gel: "⋛",
		geq: "≥",
		geqq: "≧",
		geqslant: "⩾",
		ges: "⩾",
		gescc: "⪩",
		gesdot: "⪀",
		gesdoto: "⪂",
		gesdotol: "⪄",
		gesl: "⋛︀",
		gesles: "⪔",
		Gfr: "𝔊",
		gfr: "𝔤",
		Gg: "⋙",
		gg: "≫",
		ggg: "⋙",
		gimel: "ℷ",
		GJcy: "Ѓ",
		gjcy: "ѓ",
		gl: "≷",
		gla: "⪥",
		glE: "⪒",
		glj: "⪤",
		gnap: "⪊",
		gnapprox: "⪊",
		gnE: "≩",
		gne: "⪈",
		gneq: "⪈",
		gneqq: "≩",
		gnsim: "⋧",
		Gopf: "𝔾",
		gopf: "𝕘",
		grave: "`",
		GreaterEqual: "≥",
		GreaterEqualLess: "⋛",
		GreaterFullEqual: "≧",
		GreaterGreater: "⪢",
		GreaterLess: "≷",
		GreaterSlantEqual: "⩾",
		GreaterTilde: "≳",
		Gscr: "𝒢",
		gscr: "ℊ",
		gsim: "≳",
		gsime: "⪎",
		gsiml: "⪐",
		Gt: "≫",
		GT: ">",
		gt: ">",
		gtcc: "⪧",
		gtcir: "⩺",
		gtdot: "⋗",
		gtlPar: "⦕",
		gtquest: "⩼",
		gtrapprox: "⪆",
		gtrarr: "⥸",
		gtrdot: "⋗",
		gtreqless: "⋛",
		gtreqqless: "⪌",
		gtrless: "≷",
		gtrsim: "≳",
		gvertneqq: "≩︀",
		gvnE: "≩︀",
		Hacek: "ˇ",
		hairsp: " ",
		half: "½",
		hamilt: "ℋ",
		HARDcy: "Ъ",
		hardcy: "ъ",
		hArr: "⇔",
		harr: "↔",
		harrcir: "⥈",
		harrw: "↭",
		Hat: "^",
		hbar: "ℏ",
		Hcirc: "Ĥ",
		hcirc: "ĥ",
		hearts: "♥",
		heartsuit: "♥",
		hellip: "…",
		hercon: "⊹",
		Hfr: "ℌ",
		hfr: "𝔥",
		HilbertSpace: "ℋ",
		hksearow: "⤥",
		hkswarow: "⤦",
		hoarr: "⇿",
		homtht: "∻",
		hookleftarrow: "↩",
		hookrightarrow: "↪",
		Hopf: "ℍ",
		hopf: "𝕙",
		horbar: "―",
		HorizontalLine: "─",
		Hscr: "ℋ",
		hscr: "𝒽",
		hslash: "ℏ",
		Hstrok: "Ħ",
		hstrok: "ħ",
		HumpDownHump: "≎",
		HumpEqual: "≏",
		hybull: "⁃",
		hyphen: "‐",
		Iacute: "Í",
		iacute: "í",
		ic: "⁣",
		Icirc: "Î",
		icirc: "î",
		Icy: "И",
		icy: "и",
		Idot: "İ",
		IEcy: "Е",
		iecy: "е",
		iexcl: "¡",
		iff: "⇔",
		Ifr: "ℑ",
		ifr: "𝔦",
		Igrave: "Ì",
		igrave: "ì",
		ii: "ⅈ",
		iiiint: "⨌",
		iiint: "∭",
		iinfin: "⧜",
		iiota: "℩",
		IJlig: "Ĳ",
		ijlig: "ĳ",
		Im: "ℑ",
		Imacr: "Ī",
		imacr: "ī",
		image: "ℑ",
		ImaginaryI: "ⅈ",
		imagline: "ℐ",
		imagpart: "ℑ",
		imath: "ı",
		imof: "⊷",
		imped: "Ƶ",
		Implies: "⇒",
		in: "∈",
		incare: "℅",
		infin: "∞",
		infintie: "⧝",
		inodot: "ı",
		Int: "∬",
		int: "∫",
		intcal: "⊺",
		integers: "ℤ",
		Integral: "∫",
		intercal: "⊺",
		Intersection: "⋂",
		intlarhk: "⨗",
		intprod: "⨼",
		InvisibleComma: "⁣",
		InvisibleTimes: "⁢",
		IOcy: "Ё",
		iocy: "ё",
		Iogon: "Į",
		iogon: "į",
		Iopf: "𝕀",
		iopf: "𝕚",
		Iota: "Ι",
		iota: "ι",
		iprod: "⨼",
		iquest: "¿",
		Iscr: "ℐ",
		iscr: "𝒾",
		isin: "∈",
		isindot: "⋵",
		isinE: "⋹",
		isins: "⋴",
		isinsv: "⋳",
		isinv: "∈",
		it: "⁢",
		Itilde: "Ĩ",
		itilde: "ĩ",
		Iukcy: "І",
		iukcy: "і",
		Iuml: "Ï",
		iuml: "ï",
		Jcirc: "Ĵ",
		jcirc: "ĵ",
		Jcy: "Й",
		jcy: "й",
		Jfr: "𝔍",
		jfr: "𝔧",
		jmath: "ȷ",
		Jopf: "𝕁",
		jopf: "𝕛",
		Jscr: "𝒥",
		jscr: "𝒿",
		Jsercy: "Ј",
		jsercy: "ј",
		Jukcy: "Є",
		jukcy: "є",
		Kappa: "Κ",
		kappa: "κ",
		kappav: "ϰ",
		Kcedil: "Ķ",
		kcedil: "ķ",
		Kcy: "К",
		kcy: "к",
		Kfr: "𝔎",
		kfr: "𝔨",
		kgreen: "ĸ",
		KHcy: "Х",
		khcy: "х",
		KJcy: "Ќ",
		kjcy: "ќ",
		Kopf: "𝕂",
		kopf: "𝕜",
		Kscr: "𝒦",
		kscr: "𝓀",
		lAarr: "⇚",
		Lacute: "Ĺ",
		lacute: "ĺ",
		laemptyv: "⦴",
		lagran: "ℒ",
		Lambda: "Λ",
		lambda: "λ",
		Lang: "⟪",
		lang: "⟨",
		langd: "⦑",
		langle: "⟨",
		lap: "⪅",
		Laplacetrf: "ℒ",
		laquo: "«",
		Larr: "↞",
		lArr: "⇐",
		larr: "←",
		larrb: "⇤",
		larrbfs: "⤟",
		larrfs: "⤝",
		larrhk: "↩",
		larrlp: "↫",
		larrpl: "⤹",
		larrsim: "⥳",
		larrtl: "↢",
		lat: "⪫",
		lAtail: "⤛",
		latail: "⤙",
		late: "⪭",
		lates: "⪭︀",
		lBarr: "⤎",
		lbarr: "⤌",
		lbbrk: "❲",
		lbrace: "{",
		lbrack: "[",
		lbrke: "⦋",
		lbrksld: "⦏",
		lbrkslu: "⦍",
		Lcaron: "Ľ",
		lcaron: "ľ",
		Lcedil: "Ļ",
		lcedil: "ļ",
		lceil: "⌈",
		lcub: "{",
		Lcy: "Л",
		lcy: "л",
		ldca: "⤶",
		ldquo: "“",
		ldquor: "„",
		ldrdhar: "⥧",
		ldrushar: "⥋",
		ldsh: "↲",
		lE: "≦",
		le: "≤",
		LeftAngleBracket: "⟨",
		LeftArrow: "←",
		Leftarrow: "⇐",
		leftarrow: "←",
		LeftArrowBar: "⇤",
		LeftArrowRightArrow: "⇆",
		leftarrowtail: "↢",
		LeftCeiling: "⌈",
		LeftDoubleBracket: "⟦",
		LeftDownTeeVector: "⥡",
		LeftDownVector: "⇃",
		LeftDownVectorBar: "⥙",
		LeftFloor: "⌊",
		leftharpoondown: "↽",
		leftharpoonup: "↼",
		leftleftarrows: "⇇",
		LeftRightArrow: "↔",
		Leftrightarrow: "⇔",
		leftrightarrow: "↔",
		leftrightarrows: "⇆",
		leftrightharpoons: "⇋",
		leftrightsquigarrow: "↭",
		LeftRightVector: "⥎",
		LeftTee: "⊣",
		LeftTeeArrow: "↤",
		LeftTeeVector: "⥚",
		leftthreetimes: "⋋",
		LeftTriangle: "⊲",
		LeftTriangleBar: "⧏",
		LeftTriangleEqual: "⊴",
		LeftUpDownVector: "⥑",
		LeftUpTeeVector: "⥠",
		LeftUpVector: "↿",
		LeftUpVectorBar: "⥘",
		LeftVector: "↼",
		LeftVectorBar: "⥒",
		lEg: "⪋",
		leg: "⋚",
		leq: "≤",
		leqq: "≦",
		leqslant: "⩽",
		les: "⩽",
		lescc: "⪨",
		lesdot: "⩿",
		lesdoto: "⪁",
		lesdotor: "⪃",
		lesg: "⋚︀",
		lesges: "⪓",
		lessapprox: "⪅",
		lessdot: "⋖",
		lesseqgtr: "⋚",
		lesseqqgtr: "⪋",
		LessEqualGreater: "⋚",
		LessFullEqual: "≦",
		LessGreater: "≶",
		lessgtr: "≶",
		LessLess: "⪡",
		lesssim: "≲",
		LessSlantEqual: "⩽",
		LessTilde: "≲",
		lfisht: "⥼",
		lfloor: "⌊",
		Lfr: "𝔏",
		lfr: "𝔩",
		lg: "≶",
		lgE: "⪑",
		lHar: "⥢",
		lhard: "↽",
		lharu: "↼",
		lharul: "⥪",
		lhblk: "▄",
		LJcy: "Љ",
		ljcy: "љ",
		Ll: "⋘",
		ll: "≪",
		llarr: "⇇",
		llcorner: "⌞",
		Lleftarrow: "⇚",
		llhard: "⥫",
		lltri: "◺",
		Lmidot: "Ŀ",
		lmidot: "ŀ",
		lmoust: "⎰",
		lmoustache: "⎰",
		lnap: "⪉",
		lnapprox: "⪉",
		lnE: "≨",
		lne: "⪇",
		lneq: "⪇",
		lneqq: "≨",
		lnsim: "⋦",
		loang: "⟬",
		loarr: "⇽",
		lobrk: "⟦",
		LongLeftArrow: "⟵",
		Longleftarrow: "⟸",
		longleftarrow: "⟵",
		LongLeftRightArrow: "⟷",
		Longleftrightarrow: "⟺",
		longleftrightarrow: "⟷",
		longmapsto: "⟼",
		LongRightArrow: "⟶",
		Longrightarrow: "⟹",
		longrightarrow: "⟶",
		looparrowleft: "↫",
		looparrowright: "↬",
		lopar: "⦅",
		Lopf: "𝕃",
		lopf: "𝕝",
		loplus: "⨭",
		lotimes: "⨴",
		lowast: "∗",
		lowbar: "_",
		LowerLeftArrow: "↙",
		LowerRightArrow: "↘",
		loz: "◊",
		lozenge: "◊",
		lozf: "⧫",
		lpar: "(",
		lparlt: "⦓",
		lrarr: "⇆",
		lrcorner: "⌟",
		lrhar: "⇋",
		lrhard: "⥭",
		lrm: "‎",
		lrtri: "⊿",
		lsaquo: "‹",
		Lscr: "ℒ",
		lscr: "𝓁",
		Lsh: "↰",
		lsh: "↰",
		lsim: "≲",
		lsime: "⪍",
		lsimg: "⪏",
		lsqb: "[",
		lsquo: "‘",
		lsquor: "‚",
		Lstrok: "Ł",
		lstrok: "ł",
		Lt: "≪",
		LT: "<",
		lt: "<",
		ltcc: "⪦",
		ltcir: "⩹",
		ltdot: "⋖",
		lthree: "⋋",
		ltimes: "⋉",
		ltlarr: "⥶",
		ltquest: "⩻",
		ltri: "◃",
		ltrie: "⊴",
		ltrif: "◂",
		ltrPar: "⦖",
		lurdshar: "⥊",
		luruhar: "⥦",
		lvertneqq: "≨︀",
		lvnE: "≨︀",
		macr: "¯",
		male: "♂",
		malt: "✠",
		maltese: "✠",
		Map: "⤅",
		map: "↦",
		mapsto: "↦",
		mapstodown: "↧",
		mapstoleft: "↤",
		mapstoup: "↥",
		marker: "▮",
		mcomma: "⨩",
		Mcy: "М",
		mcy: "м",
		mdash: "—",
		mDDot: "∺",
		measuredangle: "∡",
		MediumSpace: " ",
		Mellintrf: "ℳ",
		Mfr: "𝔐",
		mfr: "𝔪",
		mho: "℧",
		micro: "µ",
		mid: "∣",
		midast: "*",
		midcir: "⫰",
		middot: "·",
		minus: "−",
		minusb: "⊟",
		minusd: "∸",
		minusdu: "⨪",
		MinusPlus: "∓",
		mlcp: "⫛",
		mldr: "…",
		mnplus: "∓",
		models: "⊧",
		Mopf: "𝕄",
		mopf: "𝕞",
		mp: "∓",
		Mscr: "ℳ",
		mscr: "𝓂",
		mstpos: "∾",
		Mu: "Μ",
		mu: "μ",
		multimap: "⊸",
		mumap: "⊸",
		nabla: "∇",
		Nacute: "Ń",
		nacute: "ń",
		nang: "∠⃒",
		nap: "≉",
		napE: "⩰̸",
		napid: "≋̸",
		napos: "ŉ",
		napprox: "≉",
		natur: "♮",
		natural: "♮",
		naturals: "ℕ",
		nbsp: "\xA0",
		nbump: "≎̸",
		nbumpe: "≏̸",
		ncap: "⩃",
		Ncaron: "Ň",
		ncaron: "ň",
		Ncedil: "Ņ",
		ncedil: "ņ",
		ncong: "≇",
		ncongdot: "⩭̸",
		ncup: "⩂",
		Ncy: "Н",
		ncy: "н",
		ndash: "–",
		ne: "≠",
		nearhk: "⤤",
		neArr: "⇗",
		nearr: "↗",
		nearrow: "↗",
		nedot: "≐̸",
		NegativeMediumSpace: "​",
		NegativeThickSpace: "​",
		NegativeThinSpace: "​",
		NegativeVeryThinSpace: "​",
		nequiv: "≢",
		nesear: "⤨",
		nesim: "≂̸",
		NestedGreaterGreater: "≫",
		NestedLessLess: "≪",
		NewLine: "\n",
		nexist: "∄",
		nexists: "∄",
		Nfr: "𝔑",
		nfr: "𝔫",
		ngE: "≧̸",
		nge: "≱",
		ngeq: "≱",
		ngeqq: "≧̸",
		ngeqslant: "⩾̸",
		nges: "⩾̸",
		nGg: "⋙̸",
		ngsim: "≵",
		nGt: "≫⃒",
		ngt: "≯",
		ngtr: "≯",
		nGtv: "≫̸",
		nhArr: "⇎",
		nharr: "↮",
		nhpar: "⫲",
		ni: "∋",
		nis: "⋼",
		nisd: "⋺",
		niv: "∋",
		NJcy: "Њ",
		njcy: "њ",
		nlArr: "⇍",
		nlarr: "↚",
		nldr: "‥",
		nlE: "≦̸",
		nle: "≰",
		nLeftarrow: "⇍",
		nleftarrow: "↚",
		nLeftrightarrow: "⇎",
		nleftrightarrow: "↮",
		nleq: "≰",
		nleqq: "≦̸",
		nleqslant: "⩽̸",
		nles: "⩽̸",
		nless: "≮",
		nLl: "⋘̸",
		nlsim: "≴",
		nLt: "≪⃒",
		nlt: "≮",
		nltri: "⋪",
		nltrie: "⋬",
		nLtv: "≪̸",
		nmid: "∤",
		NoBreak: "⁠",
		NonBreakingSpace: "\xA0",
		Nopf: "ℕ",
		nopf: "𝕟",
		Not: "⫬",
		not: "¬",
		NotCongruent: "≢",
		NotCupCap: "≭",
		NotDoubleVerticalBar: "∦",
		NotElement: "∉",
		NotEqual: "≠",
		NotEqualTilde: "≂̸",
		NotExists: "∄",
		NotGreater: "≯",
		NotGreaterEqual: "≱",
		NotGreaterFullEqual: "≧̸",
		NotGreaterGreater: "≫̸",
		NotGreaterLess: "≹",
		NotGreaterSlantEqual: "⩾̸",
		NotGreaterTilde: "≵",
		NotHumpDownHump: "≎̸",
		NotHumpEqual: "≏̸",
		notin: "∉",
		notindot: "⋵̸",
		notinE: "⋹̸",
		notinva: "∉",
		notinvb: "⋷",
		notinvc: "⋶",
		NotLeftTriangle: "⋪",
		NotLeftTriangleBar: "⧏̸",
		NotLeftTriangleEqual: "⋬",
		NotLess: "≮",
		NotLessEqual: "≰",
		NotLessGreater: "≸",
		NotLessLess: "≪̸",
		NotLessSlantEqual: "⩽̸",
		NotLessTilde: "≴",
		NotNestedGreaterGreater: "⪢̸",
		NotNestedLessLess: "⪡̸",
		notni: "∌",
		notniva: "∌",
		notnivb: "⋾",
		notnivc: "⋽",
		NotPrecedes: "⊀",
		NotPrecedesEqual: "⪯̸",
		NotPrecedesSlantEqual: "⋠",
		NotReverseElement: "∌",
		NotRightTriangle: "⋫",
		NotRightTriangleBar: "⧐̸",
		NotRightTriangleEqual: "⋭",
		NotSquareSubset: "⊏̸",
		NotSquareSubsetEqual: "⋢",
		NotSquareSuperset: "⊐̸",
		NotSquareSupersetEqual: "⋣",
		NotSubset: "⊂⃒",
		NotSubsetEqual: "⊈",
		NotSucceeds: "⊁",
		NotSucceedsEqual: "⪰̸",
		NotSucceedsSlantEqual: "⋡",
		NotSucceedsTilde: "≿̸",
		NotSuperset: "⊃⃒",
		NotSupersetEqual: "⊉",
		NotTilde: "≁",
		NotTildeEqual: "≄",
		NotTildeFullEqual: "≇",
		NotTildeTilde: "≉",
		NotVerticalBar: "∤",
		npar: "∦",
		nparallel: "∦",
		nparsl: "⫽⃥",
		npart: "∂̸",
		npolint: "⨔",
		npr: "⊀",
		nprcue: "⋠",
		npre: "⪯̸",
		nprec: "⊀",
		npreceq: "⪯̸",
		nrArr: "⇏",
		nrarr: "↛",
		nrarrc: "⤳̸",
		nrarrw: "↝̸",
		nRightarrow: "⇏",
		nrightarrow: "↛",
		nrtri: "⋫",
		nrtrie: "⋭",
		nsc: "⊁",
		nsccue: "⋡",
		nsce: "⪰̸",
		Nscr: "𝒩",
		nscr: "𝓃",
		nshortmid: "∤",
		nshortparallel: "∦",
		nsim: "≁",
		nsime: "≄",
		nsimeq: "≄",
		nsmid: "∤",
		nspar: "∦",
		nsqsube: "⋢",
		nsqsupe: "⋣",
		nsub: "⊄",
		nsubE: "⫅̸",
		nsube: "⊈",
		nsubset: "⊂⃒",
		nsubseteq: "⊈",
		nsubseteqq: "⫅̸",
		nsucc: "⊁",
		nsucceq: "⪰̸",
		nsup: "⊅",
		nsupE: "⫆̸",
		nsupe: "⊉",
		nsupset: "⊃⃒",
		nsupseteq: "⊉",
		nsupseteqq: "⫆̸",
		ntgl: "≹",
		Ntilde: "Ñ",
		ntilde: "ñ",
		ntlg: "≸",
		ntriangleleft: "⋪",
		ntrianglelefteq: "⋬",
		ntriangleright: "⋫",
		ntrianglerighteq: "⋭",
		Nu: "Ν",
		nu: "ν",
		num: "#",
		numero: "№",
		numsp: " ",
		nvap: "≍⃒",
		nVDash: "⊯",
		nVdash: "⊮",
		nvDash: "⊭",
		nvdash: "⊬",
		nvge: "≥⃒",
		nvgt: ">⃒",
		nvHarr: "⤄",
		nvinfin: "⧞",
		nvlArr: "⤂",
		nvle: "≤⃒",
		nvlt: "<⃒",
		nvltrie: "⊴⃒",
		nvrArr: "⤃",
		nvrtrie: "⊵⃒",
		nvsim: "∼⃒",
		nwarhk: "⤣",
		nwArr: "⇖",
		nwarr: "↖",
		nwarrow: "↖",
		nwnear: "⤧",
		Oacute: "Ó",
		oacute: "ó",
		oast: "⊛",
		ocir: "⊚",
		Ocirc: "Ô",
		ocirc: "ô",
		Ocy: "О",
		ocy: "о",
		odash: "⊝",
		Odblac: "Ő",
		odblac: "ő",
		odiv: "⨸",
		odot: "⊙",
		odsold: "⦼",
		OElig: "Œ",
		oelig: "œ",
		ofcir: "⦿",
		Ofr: "𝔒",
		ofr: "𝔬",
		ogon: "˛",
		Ograve: "Ò",
		ograve: "ò",
		ogt: "⧁",
		ohbar: "⦵",
		ohm: "Ω",
		oint: "∮",
		olarr: "↺",
		olcir: "⦾",
		olcross: "⦻",
		oline: "‾",
		olt: "⧀",
		Omacr: "Ō",
		omacr: "ō",
		Omega: "Ω",
		omega: "ω",
		Omicron: "Ο",
		omicron: "ο",
		omid: "⦶",
		ominus: "⊖",
		Oopf: "𝕆",
		oopf: "𝕠",
		opar: "⦷",
		OpenCurlyDoubleQuote: "“",
		OpenCurlyQuote: "‘",
		operp: "⦹",
		oplus: "⊕",
		Or: "⩔",
		or: "∨",
		orarr: "↻",
		ord: "⩝",
		order: "ℴ",
		orderof: "ℴ",
		ordf: "ª",
		ordm: "º",
		origof: "⊶",
		oror: "⩖",
		orslope: "⩗",
		orv: "⩛",
		oS: "Ⓢ",
		Oscr: "𝒪",
		oscr: "ℴ",
		Oslash: "Ø",
		oslash: "ø",
		osol: "⊘",
		Otilde: "Õ",
		otilde: "õ",
		Otimes: "⨷",
		otimes: "⊗",
		otimesas: "⨶",
		Ouml: "Ö",
		ouml: "ö",
		ovbar: "⌽",
		OverBar: "‾",
		OverBrace: "⏞",
		OverBracket: "⎴",
		OverParenthesis: "⏜",
		par: "∥",
		para: "¶",
		parallel: "∥",
		parsim: "⫳",
		parsl: "⫽",
		part: "∂",
		PartialD: "∂",
		Pcy: "П",
		pcy: "п",
		percnt: "%",
		period: ".",
		permil: "‰",
		perp: "⊥",
		pertenk: "‱",
		Pfr: "𝔓",
		pfr: "𝔭",
		Phi: "Φ",
		phi: "φ",
		phiv: "ϕ",
		phmmat: "ℳ",
		phone: "☎",
		Pi: "Π",
		pi: "π",
		pitchfork: "⋔",
		piv: "ϖ",
		planck: "ℏ",
		planckh: "ℎ",
		plankv: "ℏ",
		plus: "+",
		plusacir: "⨣",
		plusb: "⊞",
		pluscir: "⨢",
		plusdo: "∔",
		plusdu: "⨥",
		pluse: "⩲",
		PlusMinus: "±",
		plusmn: "±",
		plussim: "⨦",
		plustwo: "⨧",
		pm: "±",
		Poincareplane: "ℌ",
		pointint: "⨕",
		Popf: "ℙ",
		popf: "𝕡",
		pound: "£",
		Pr: "⪻",
		pr: "≺",
		prap: "⪷",
		prcue: "≼",
		prE: "⪳",
		pre: "⪯",
		prec: "≺",
		precapprox: "⪷",
		preccurlyeq: "≼",
		Precedes: "≺",
		PrecedesEqual: "⪯",
		PrecedesSlantEqual: "≼",
		PrecedesTilde: "≾",
		preceq: "⪯",
		precnapprox: "⪹",
		precneqq: "⪵",
		precnsim: "⋨",
		precsim: "≾",
		Prime: "″",
		prime: "′",
		primes: "ℙ",
		prnap: "⪹",
		prnE: "⪵",
		prnsim: "⋨",
		prod: "∏",
		Product: "∏",
		profalar: "⌮",
		profline: "⌒",
		profsurf: "⌓",
		prop: "∝",
		Proportion: "∷",
		Proportional: "∝",
		propto: "∝",
		prsim: "≾",
		prurel: "⊰",
		Pscr: "𝒫",
		pscr: "𝓅",
		Psi: "Ψ",
		psi: "ψ",
		puncsp: " ",
		Qfr: "𝔔",
		qfr: "𝔮",
		qint: "⨌",
		Qopf: "ℚ",
		qopf: "𝕢",
		qprime: "⁗",
		Qscr: "𝒬",
		qscr: "𝓆",
		quaternions: "ℍ",
		quatint: "⨖",
		quest: "?",
		questeq: "≟",
		QUOT: "\"",
		quot: "\"",
		rAarr: "⇛",
		race: "∽̱",
		Racute: "Ŕ",
		racute: "ŕ",
		radic: "√",
		raemptyv: "⦳",
		Rang: "⟫",
		rang: "⟩",
		rangd: "⦒",
		range: "⦥",
		rangle: "⟩",
		raquo: "»",
		Rarr: "↠",
		rArr: "⇒",
		rarr: "→",
		rarrap: "⥵",
		rarrb: "⇥",
		rarrbfs: "⤠",
		rarrc: "⤳",
		rarrfs: "⤞",
		rarrhk: "↪",
		rarrlp: "↬",
		rarrpl: "⥅",
		rarrsim: "⥴",
		Rarrtl: "⤖",
		rarrtl: "↣",
		rarrw: "↝",
		rAtail: "⤜",
		ratail: "⤚",
		ratio: "∶",
		rationals: "ℚ",
		RBarr: "⤐",
		rBarr: "⤏",
		rbarr: "⤍",
		rbbrk: "❳",
		rbrace: "}",
		rbrack: "]",
		rbrke: "⦌",
		rbrksld: "⦎",
		rbrkslu: "⦐",
		Rcaron: "Ř",
		rcaron: "ř",
		Rcedil: "Ŗ",
		rcedil: "ŗ",
		rceil: "⌉",
		rcub: "}",
		Rcy: "Р",
		rcy: "р",
		rdca: "⤷",
		rdldhar: "⥩",
		rdquo: "”",
		rdquor: "”",
		rdsh: "↳",
		Re: "ℜ",
		real: "ℜ",
		realine: "ℛ",
		realpart: "ℜ",
		reals: "ℝ",
		rect: "▭",
		REG: "®",
		reg: "®",
		ReverseElement: "∋",
		ReverseEquilibrium: "⇋",
		ReverseUpEquilibrium: "⥯",
		rfisht: "⥽",
		rfloor: "⌋",
		Rfr: "ℜ",
		rfr: "𝔯",
		rHar: "⥤",
		rhard: "⇁",
		rharu: "⇀",
		rharul: "⥬",
		Rho: "Ρ",
		rho: "ρ",
		rhov: "ϱ",
		RightAngleBracket: "⟩",
		RightArrow: "→",
		Rightarrow: "⇒",
		rightarrow: "→",
		RightArrowBar: "⇥",
		RightArrowLeftArrow: "⇄",
		rightarrowtail: "↣",
		RightCeiling: "⌉",
		RightDoubleBracket: "⟧",
		RightDownTeeVector: "⥝",
		RightDownVector: "⇂",
		RightDownVectorBar: "⥕",
		RightFloor: "⌋",
		rightharpoondown: "⇁",
		rightharpoonup: "⇀",
		rightleftarrows: "⇄",
		rightleftharpoons: "⇌",
		rightrightarrows: "⇉",
		rightsquigarrow: "↝",
		RightTee: "⊢",
		RightTeeArrow: "↦",
		RightTeeVector: "⥛",
		rightthreetimes: "⋌",
		RightTriangle: "⊳",
		RightTriangleBar: "⧐",
		RightTriangleEqual: "⊵",
		RightUpDownVector: "⥏",
		RightUpTeeVector: "⥜",
		RightUpVector: "↾",
		RightUpVectorBar: "⥔",
		RightVector: "⇀",
		RightVectorBar: "⥓",
		ring: "˚",
		risingdotseq: "≓",
		rlarr: "⇄",
		rlhar: "⇌",
		rlm: "‏",
		rmoust: "⎱",
		rmoustache: "⎱",
		rnmid: "⫮",
		roang: "⟭",
		roarr: "⇾",
		robrk: "⟧",
		ropar: "⦆",
		Ropf: "ℝ",
		ropf: "𝕣",
		roplus: "⨮",
		rotimes: "⨵",
		RoundImplies: "⥰",
		rpar: ")",
		rpargt: "⦔",
		rppolint: "⨒",
		rrarr: "⇉",
		Rrightarrow: "⇛",
		rsaquo: "›",
		Rscr: "ℛ",
		rscr: "𝓇",
		Rsh: "↱",
		rsh: "↱",
		rsqb: "]",
		rsquo: "’",
		rsquor: "’",
		rthree: "⋌",
		rtimes: "⋊",
		rtri: "▹",
		rtrie: "⊵",
		rtrif: "▸",
		rtriltri: "⧎",
		RuleDelayed: "⧴",
		ruluhar: "⥨",
		rx: "℞",
		Sacute: "Ś",
		sacute: "ś",
		sbquo: "‚",
		Sc: "⪼",
		sc: "≻",
		scap: "⪸",
		Scaron: "Š",
		scaron: "š",
		sccue: "≽",
		scE: "⪴",
		sce: "⪰",
		Scedil: "Ş",
		scedil: "ş",
		Scirc: "Ŝ",
		scirc: "ŝ",
		scnap: "⪺",
		scnE: "⪶",
		scnsim: "⋩",
		scpolint: "⨓",
		scsim: "≿",
		Scy: "С",
		scy: "с",
		sdot: "⋅",
		sdotb: "⊡",
		sdote: "⩦",
		searhk: "⤥",
		seArr: "⇘",
		searr: "↘",
		searrow: "↘",
		sect: "§",
		semi: ";",
		seswar: "⤩",
		setminus: "∖",
		setmn: "∖",
		sext: "✶",
		Sfr: "𝔖",
		sfr: "𝔰",
		sfrown: "⌢",
		sharp: "♯",
		SHCHcy: "Щ",
		shchcy: "щ",
		SHcy: "Ш",
		shcy: "ш",
		ShortDownArrow: "↓",
		ShortLeftArrow: "←",
		shortmid: "∣",
		shortparallel: "∥",
		ShortRightArrow: "→",
		ShortUpArrow: "↑",
		shy: "­",
		Sigma: "Σ",
		sigma: "σ",
		sigmaf: "ς",
		sigmav: "ς",
		sim: "∼",
		simdot: "⩪",
		sime: "≃",
		simeq: "≃",
		simg: "⪞",
		simgE: "⪠",
		siml: "⪝",
		simlE: "⪟",
		simne: "≆",
		simplus: "⨤",
		simrarr: "⥲",
		slarr: "←",
		SmallCircle: "∘",
		smallsetminus: "∖",
		smashp: "⨳",
		smeparsl: "⧤",
		smid: "∣",
		smile: "⌣",
		smt: "⪪",
		smte: "⪬",
		smtes: "⪬︀",
		SOFTcy: "Ь",
		softcy: "ь",
		sol: "/",
		solb: "⧄",
		solbar: "⌿",
		Sopf: "𝕊",
		sopf: "𝕤",
		spades: "♠",
		spadesuit: "♠",
		spar: "∥",
		sqcap: "⊓",
		sqcaps: "⊓︀",
		sqcup: "⊔",
		sqcups: "⊔︀",
		Sqrt: "√",
		sqsub: "⊏",
		sqsube: "⊑",
		sqsubset: "⊏",
		sqsubseteq: "⊑",
		sqsup: "⊐",
		sqsupe: "⊒",
		sqsupset: "⊐",
		sqsupseteq: "⊒",
		squ: "□",
		Square: "□",
		square: "□",
		SquareIntersection: "⊓",
		SquareSubset: "⊏",
		SquareSubsetEqual: "⊑",
		SquareSuperset: "⊐",
		SquareSupersetEqual: "⊒",
		SquareUnion: "⊔",
		squarf: "▪",
		squf: "▪",
		srarr: "→",
		Sscr: "𝒮",
		sscr: "𝓈",
		ssetmn: "∖",
		ssmile: "⌣",
		sstarf: "⋆",
		Star: "⋆",
		star: "☆",
		starf: "★",
		straightepsilon: "ϵ",
		straightphi: "ϕ",
		strns: "¯",
		Sub: "⋐",
		sub: "⊂",
		subdot: "⪽",
		subE: "⫅",
		sube: "⊆",
		subedot: "⫃",
		submult: "⫁",
		subnE: "⫋",
		subne: "⊊",
		subplus: "⪿",
		subrarr: "⥹",
		Subset: "⋐",
		subset: "⊂",
		subseteq: "⊆",
		subseteqq: "⫅",
		SubsetEqual: "⊆",
		subsetneq: "⊊",
		subsetneqq: "⫋",
		subsim: "⫇",
		subsub: "⫕",
		subsup: "⫓",
		succ: "≻",
		succapprox: "⪸",
		succcurlyeq: "≽",
		Succeeds: "≻",
		SucceedsEqual: "⪰",
		SucceedsSlantEqual: "≽",
		SucceedsTilde: "≿",
		succeq: "⪰",
		succnapprox: "⪺",
		succneqq: "⪶",
		succnsim: "⋩",
		succsim: "≿",
		SuchThat: "∋",
		Sum: "∑",
		sum: "∑",
		sung: "♪",
		Sup: "⋑",
		sup: "⊃",
		sup1: "¹",
		sup2: "²",
		sup3: "³",
		supdot: "⪾",
		supdsub: "⫘",
		supE: "⫆",
		supe: "⊇",
		supedot: "⫄",
		Superset: "⊃",
		SupersetEqual: "⊇",
		suphsol: "⟉",
		suphsub: "⫗",
		suplarr: "⥻",
		supmult: "⫂",
		supnE: "⫌",
		supne: "⊋",
		supplus: "⫀",
		Supset: "⋑",
		supset: "⊃",
		supseteq: "⊇",
		supseteqq: "⫆",
		supsetneq: "⊋",
		supsetneqq: "⫌",
		supsim: "⫈",
		supsub: "⫔",
		supsup: "⫖",
		swarhk: "⤦",
		swArr: "⇙",
		swarr: "↙",
		swarrow: "↙",
		swnwar: "⤪",
		szlig: "ß",
		Tab: "	",
		target: "⌖",
		Tau: "Τ",
		tau: "τ",
		tbrk: "⎴",
		Tcaron: "Ť",
		tcaron: "ť",
		Tcedil: "Ţ",
		tcedil: "ţ",
		Tcy: "Т",
		tcy: "т",
		tdot: "⃛",
		telrec: "⌕",
		Tfr: "𝔗",
		tfr: "𝔱",
		there4: "∴",
		Therefore: "∴",
		therefore: "∴",
		Theta: "Θ",
		theta: "θ",
		thetasym: "ϑ",
		thetav: "ϑ",
		thickapprox: "≈",
		thicksim: "∼",
		ThickSpace: "  ",
		thinsp: " ",
		ThinSpace: " ",
		thkap: "≈",
		thksim: "∼",
		THORN: "Þ",
		thorn: "þ",
		Tilde: "∼",
		tilde: "˜",
		TildeEqual: "≃",
		TildeFullEqual: "≅",
		TildeTilde: "≈",
		times: "×",
		timesb: "⊠",
		timesbar: "⨱",
		timesd: "⨰",
		tint: "∭",
		toea: "⤨",
		top: "⊤",
		topbot: "⌶",
		topcir: "⫱",
		Topf: "𝕋",
		topf: "𝕥",
		topfork: "⫚",
		tosa: "⤩",
		tprime: "‴",
		TRADE: "™",
		trade: "™",
		triangle: "▵",
		triangledown: "▿",
		triangleleft: "◃",
		trianglelefteq: "⊴",
		triangleq: "≜",
		triangleright: "▹",
		trianglerighteq: "⊵",
		tridot: "◬",
		trie: "≜",
		triminus: "⨺",
		TripleDot: "⃛",
		triplus: "⨹",
		trisb: "⧍",
		tritime: "⨻",
		trpezium: "⏢",
		Tscr: "𝒯",
		tscr: "𝓉",
		TScy: "Ц",
		tscy: "ц",
		TSHcy: "Ћ",
		tshcy: "ћ",
		Tstrok: "Ŧ",
		tstrok: "ŧ",
		twixt: "≬",
		twoheadleftarrow: "↞",
		twoheadrightarrow: "↠",
		Uacute: "Ú",
		uacute: "ú",
		Uarr: "↟",
		uArr: "⇑",
		uarr: "↑",
		Uarrocir: "⥉",
		Ubrcy: "Ў",
		ubrcy: "ў",
		Ubreve: "Ŭ",
		ubreve: "ŭ",
		Ucirc: "Û",
		ucirc: "û",
		Ucy: "У",
		ucy: "у",
		udarr: "⇅",
		Udblac: "Ű",
		udblac: "ű",
		udhar: "⥮",
		ufisht: "⥾",
		Ufr: "𝔘",
		ufr: "𝔲",
		Ugrave: "Ù",
		ugrave: "ù",
		uHar: "⥣",
		uharl: "↿",
		uharr: "↾",
		uhblk: "▀",
		ulcorn: "⌜",
		ulcorner: "⌜",
		ulcrop: "⌏",
		ultri: "◸",
		Umacr: "Ū",
		umacr: "ū",
		uml: "¨",
		UnderBar: "_",
		UnderBrace: "⏟",
		UnderBracket: "⎵",
		UnderParenthesis: "⏝",
		Union: "⋃",
		UnionPlus: "⊎",
		Uogon: "Ų",
		uogon: "ų",
		Uopf: "𝕌",
		uopf: "𝕦",
		UpArrow: "↑",
		Uparrow: "⇑",
		uparrow: "↑",
		UpArrowBar: "⤒",
		UpArrowDownArrow: "⇅",
		UpDownArrow: "↕",
		Updownarrow: "⇕",
		updownarrow: "↕",
		UpEquilibrium: "⥮",
		upharpoonleft: "↿",
		upharpoonright: "↾",
		uplus: "⊎",
		UpperLeftArrow: "↖",
		UpperRightArrow: "↗",
		Upsi: "ϒ",
		upsi: "υ",
		upsih: "ϒ",
		Upsilon: "Υ",
		upsilon: "υ",
		UpTee: "⊥",
		UpTeeArrow: "↥",
		upuparrows: "⇈",
		urcorn: "⌝",
		urcorner: "⌝",
		urcrop: "⌎",
		Uring: "Ů",
		uring: "ů",
		urtri: "◹",
		Uscr: "𝒰",
		uscr: "𝓊",
		utdot: "⋰",
		Utilde: "Ũ",
		utilde: "ũ",
		utri: "▵",
		utrif: "▴",
		uuarr: "⇈",
		Uuml: "Ü",
		uuml: "ü",
		uwangle: "⦧",
		vangrt: "⦜",
		varepsilon: "ϵ",
		varkappa: "ϰ",
		varnothing: "∅",
		varphi: "ϕ",
		varpi: "ϖ",
		varpropto: "∝",
		vArr: "⇕",
		varr: "↕",
		varrho: "ϱ",
		varsigma: "ς",
		varsubsetneq: "⊊︀",
		varsubsetneqq: "⫋︀",
		varsupsetneq: "⊋︀",
		varsupsetneqq: "⫌︀",
		vartheta: "ϑ",
		vartriangleleft: "⊲",
		vartriangleright: "⊳",
		Vbar: "⫫",
		vBar: "⫨",
		vBarv: "⫩",
		Vcy: "В",
		vcy: "в",
		VDash: "⊫",
		Vdash: "⊩",
		vDash: "⊨",
		vdash: "⊢",
		Vdashl: "⫦",
		Vee: "⋁",
		vee: "∨",
		veebar: "⊻",
		veeeq: "≚",
		vellip: "⋮",
		Verbar: "‖",
		verbar: "|",
		Vert: "‖",
		vert: "|",
		VerticalBar: "∣",
		VerticalLine: "|",
		VerticalSeparator: "❘",
		VerticalTilde: "≀",
		VeryThinSpace: " ",
		Vfr: "𝔙",
		vfr: "𝔳",
		vltri: "⊲",
		vnsub: "⊂⃒",
		vnsup: "⊃⃒",
		Vopf: "𝕍",
		vopf: "𝕧",
		vprop: "∝",
		vrtri: "⊳",
		Vscr: "𝒱",
		vscr: "𝓋",
		vsubnE: "⫋︀",
		vsubne: "⊊︀",
		vsupnE: "⫌︀",
		vsupne: "⊋︀",
		Vvdash: "⊪",
		vzigzag: "⦚",
		Wcirc: "Ŵ",
		wcirc: "ŵ",
		wedbar: "⩟",
		Wedge: "⋀",
		wedge: "∧",
		wedgeq: "≙",
		weierp: "℘",
		Wfr: "𝔚",
		wfr: "𝔴",
		Wopf: "𝕎",
		wopf: "𝕨",
		wp: "℘",
		wr: "≀",
		wreath: "≀",
		Wscr: "𝒲",
		wscr: "𝓌",
		xcap: "⋂",
		xcirc: "◯",
		xcup: "⋃",
		xdtri: "▽",
		Xfr: "𝔛",
		xfr: "𝔵",
		xhArr: "⟺",
		xharr: "⟷",
		Xi: "Ξ",
		xi: "ξ",
		xlArr: "⟸",
		xlarr: "⟵",
		xmap: "⟼",
		xnis: "⋻",
		xodot: "⨀",
		Xopf: "𝕏",
		xopf: "𝕩",
		xoplus: "⨁",
		xotime: "⨂",
		xrArr: "⟹",
		xrarr: "⟶",
		Xscr: "𝒳",
		xscr: "𝓍",
		xsqcup: "⨆",
		xuplus: "⨄",
		xutri: "△",
		xvee: "⋁",
		xwedge: "⋀",
		Yacute: "Ý",
		yacute: "ý",
		YAcy: "Я",
		yacy: "я",
		Ycirc: "Ŷ",
		ycirc: "ŷ",
		Ycy: "Ы",
		ycy: "ы",
		yen: "¥",
		Yfr: "𝔜",
		yfr: "𝔶",
		YIcy: "Ї",
		yicy: "ї",
		Yopf: "𝕐",
		yopf: "𝕪",
		Yscr: "𝒴",
		yscr: "𝓎",
		YUcy: "Ю",
		yucy: "ю",
		Yuml: "Ÿ",
		yuml: "ÿ",
		Zacute: "Ź",
		zacute: "ź",
		Zcaron: "Ž",
		zcaron: "ž",
		Zcy: "З",
		zcy: "з",
		Zdot: "Ż",
		zdot: "ż",
		zeetrf: "ℨ",
		ZeroWidthSpace: "​",
		Zeta: "Ζ",
		zeta: "ζ",
		Zfr: "ℨ",
		zfr: "𝔷",
		ZHcy: "Ж",
		zhcy: "ж",
		zigrarr: "⇝",
		Zopf: "ℤ",
		zopf: "𝕫",
		Zscr: "𝒵",
		zscr: "𝓏",
		zwj: "‍",
		zwnj: "‌"
	}), e.entityMap = e.HTML_ENTITIES;
})), Me = /* @__PURE__ */ b(((e) => {
	var t = De(), n = ke(), r = Oe(), i = t.isHTMLEscapableRawTextElement, a = t.isHTMLMimeType, o = t.isHTMLRawTextElement, s = t.hasOwn, c = t.NAMESPACE, l = r.ParseError, u = r.DOMException, d = 0, f = 1, p = 2, m = 3, h = 4, g = 5, _ = 6, v = 7;
	function y() {}
	y.prototype = { parse: function(e, t, n) {
		var r = this.domBuilder;
		r.startDocument(), E(t, t = Object.create(null)), x(e, t, n, r, this.errorHandler), r.endDocument();
	} };
	var b = /&#?\w+;?/g;
	function x(e, r, i, o, c) {
		var d = a(o.mimeType);
		e.indexOf(n.UNICODE_REPLACEMENT_CHARACTER) >= 0 && c.warning("Unicode replacement character detected, source encoding issues?");
		function f(e) {
			if (e > 65535) {
				e -= 65536;
				var t = 55296 + (e >> 10), n = 56320 + (e & 1023);
				return String.fromCharCode(t, n);
			}
			return String.fromCharCode(e);
		}
		function p(e) {
			var t = e[e.length - 1] === ";" ? e : e + ";";
			if (!d && t !== e) return c.error("EntityRef: expecting ;"), e;
			var r = n.Reference.exec(t);
			if (!r || r[0].length !== t.length) return c.error("entity not matching Reference production: " + e), e;
			var a = t.slice(1, -1);
			return s(i, a) ? i[a] : a.charAt(0) === "#" ? f(parseInt(a.substring(1).replace("x", "0x"))) : (c.error("entity not found:" + e), e);
		}
		function m(t) {
			if (t > D) {
				var n = e.substring(D, t).replace(b, p);
				v && y(D), o.characters(n, 0, t - D), D = t;
			}
		}
		var h = 0, g = 0, _ = /\r\n?|\n|$/g, v = o.locator;
		function y(t, n) {
			for (; t >= g && (n = _.exec(e));) h = g, g = n.index + n[0].length, v.lineNumber++;
			v.columnNumber = t - h + 1;
		}
		for (var x = [{ currentNSMap: r }], E = [], D = 0;;) {
			try {
				var O = e.indexOf("<", D);
				if (O < 0) {
					if (!d && E.length > 0) return c.fatalError("unclosed xml tag(s): " + E.join(", "));
					if (!e.substring(D).match(/^\s*$/)) {
						var te = o.doc, ne = te.createTextNode(e.substring(D));
						if (te.documentElement) return c.error("Extra content at the end of the document");
						te.appendChild(ne), o.currentElement = ne;
					}
					return;
				}
				if (O > D) {
					var j = e.substring(D, O);
					!d && E.length === 0 && (j = j.replace(new RegExp(n.S_OPT.source, "g"), ""), j && c.error("Unexpected content outside root element: '" + j + "'")), m(O);
				}
				switch (e.charAt(O + 1)) {
					case "/":
						var M = e.indexOf(">", O + 2), N = e.substring(O + 2, M > 0 ? M : void 0);
						if (!N) return c.fatalError("end tag name missing");
						var re = n.reg("^", n.QName_group, n.S_OPT, "$"), P = M > 0 && re.exec(N);
						if (!P) {
							var F = M > 0 && n.reg("^", n.QName_group).exec(N);
							if (d && F) c.warning("end tag name contains invalid trailing characters: \"" + N + "\""), P = F;
							else if (F && new RegExp(re.source, re.flags + "m").test(N)) c.error("end tag name is followed by a line break and trailing content: \"" + N + "\""), P = F;
							else return c.fatalError("end tag name contains invalid characters: \"" + N + "\"");
						}
						if (!o.currentElement && !o.doc.documentElement) return;
						var I = E[E.length - 1] || o.currentElement.tagName || o.doc.documentElement.tagName || "";
						if (I !== P[1]) {
							var L = P[1].toLowerCase();
							if (!d || I.toLowerCase() !== L) return c.fatalError("Opening and ending tag mismatch: \"" + I + "\" != \"" + N + "\"");
						}
						var R = x.pop();
						E.pop();
						var z = R.localNSMap;
						if (o.endElement(R.uri, R.localName, I), z) for (var ie in z) s(z, ie) && o.endPrefixMapping(ie);
						M++;
						break;
					case "?":
						v && y(O), M = k(e, O, o, c);
						break;
					case "!":
						v && y(O), M = ee(e, O, o, c, d);
						break;
					default:
						v && y(O);
						var B = new A(), ae = x[x.length - 1].currentNSMap, M = C(e, O, B, ae, p, c, d), V = B.length;
						if (B.closed || (d && t.isHTMLVoidElement(B.tagName) ? B.closed = !0 : E.push(B.tagName)), v && V) {
							for (var oe = S(v, {}), se = 0; se < V; se++) {
								var ce = B[se];
								y(ce.offset), ce.locator = S(v, {});
							}
							o.locator = oe, w(B, o, ae) && x.push(B), o.locator = v;
						} else w(B, o, ae) && x.push(B);
						d && !B.closed ? M = T(e, M, B.tagName, p, o) : M++;
				}
			} catch (e) {
				if (e instanceof l) throw e;
				if (e instanceof u) return c.fatalError("Error constructing the DOM: " + e.name + ": " + e.message, e);
				c.error("element parse error: " + e), M = -1;
			}
			M > D ? D = M : m(Math.max(O, D) + 1);
		}
	}
	function S(e, t) {
		return t.lineNumber = e.lineNumber, t.columnNumber = e.columnNumber, t;
	}
	function C(e, t, n, r, i, a, o) {
		function c(e, t, r) {
			if (s(n.attributeNames, e)) return a.fatalError("Attribute " + e + " redefined");
			if (!o && t.indexOf("<") >= 0) return a.fatalError("Unescaped '<' not allowed in attributes values");
			n.addValue(e, t.replace(/[\t\n\r]/g, " ").replace(b, i), r);
		}
		for (var l, u, y = ++t, x = d;;) {
			var S = e.charAt(y);
			if (x === d && S === "<") throw Error("unexpected < in tag name: " + e.slice(t, y));
			switch (S) {
				case "=":
					if (x === f) l = e.slice(t, y), x = m;
					else if (x === p) x = m;
					else throw Error("attribute equal must after attrName");
					break;
				case "'":
				case "\"":
					if (x === m || x === f) {
						if (x === f && (a.warning("attribute value must after \"=\""), l = e.slice(t, y)), t = y + 1, y = e.indexOf(S, t), y > 0) u = e.slice(t, y), c(l, u, t - 1), x = g;
						else throw Error("attribute value no end '" + S + "' match");
					} else if (x == h) u = e.slice(t, y), c(l, u, t), a.warning("attribute \"" + l + "\" missed start quot(" + S + ")!!"), t = y + 1, x = g;
					else throw Error("attribute value must after \"=\"");
					break;
				case "/":
					switch (x) {
						case d: n.setTagName(e.slice(t, y));
						case g:
						case _:
						case v: x = v, n.closed = !0;
						case h:
						case f: break;
						case p:
							n.closed = !0;
							break;
						default: throw Error("attribute invalid close char('/')");
					}
					break;
				case "": return a.error("unexpected end of input"), x == d && n.setTagName(e.slice(t, y)), y;
				case ">":
					switch (x) {
						case d: n.setTagName(e.slice(t, y));
						case g:
						case _:
						case v: break;
						case h:
						case f: u = e.slice(t, y), u.slice(-1) === "/" && (n.closed = !0, u = u.slice(0, -1));
						case p:
							x === p && (u = l), x == h ? (a.warning("attribute \"" + u + "\" missed quot(\")!"), c(l, u, t)) : (o || a.warning("attribute \"" + u + "\" missed value!! \"" + u + "\" instead!!"), c(u, u, t));
							break;
						case m: if (!o) return a.fatalError("AttValue: ' or \" expected");
					}
					return y;
				case "": S = " ";
				default: if (S <= " ") switch (x) {
					case d:
						n.setTagName(e.slice(t, y)), x = _;
						break;
					case f:
						l = e.slice(t, y), x = p;
						break;
					case h:
						var u = e.slice(t, y);
						a.warning("attribute \"" + u + "\" missed quot(\")!!"), c(l, u, t);
					case g: x = _;
				}
				else switch (x) {
					case p:
						o || a.warning("attribute \"" + l + "\" missed value!! \"" + l + "\" instead2!!"), c(l, l, t), t = y, x = f;
						break;
					case g: a.warning("attribute space is required\"" + l + "\"!!");
					case _:
						x = f, t = y;
						break;
					case m:
						x = h, t = y;
						break;
					case v: throw Error("elements closed character '/' and '>' must be connected to");
				}
			}
			y++;
		}
	}
	function w(e, t, n) {
		for (var r = e.tagName, i = null, a = e.length; a--;) {
			var o = e[a], l = o.qName, u = o.value, d = l.indexOf(":");
			if (d > 0) var f = o.prefix = l.slice(0, d), p = l.slice(d + 1), m = f === "xmlns" && p;
			else p = l, f = null, m = l === "xmlns" && "";
			o.localName = p, m !== !1 && (i ?? (i = Object.create(null), n = Object.create(n)), n[m] = i[m] = u, o.uri = c.XMLNS, t.startPrefixMapping(m, u));
		}
		for (var a = e.length; a--;) o = e[a], o.prefix && (o.prefix === "xml" && (o.uri = c.XML), o.prefix !== "xmlns" && (o.uri = n[o.prefix]));
		var d = r.indexOf(":");
		d > 0 ? (f = e.prefix = r.slice(0, d), p = e.localName = r.slice(d + 1)) : (f = null, p = e.localName = r);
		var h = e.uri = n[f || ""];
		if (t.startElement(h, p, r, e), e.closed) {
			if (t.endElement(h, p, r), i) for (f in i) s(i, f) && t.endPrefixMapping(f);
		} else return e.currentNSMap = n, e.localNSMap = i, !0;
	}
	function T(e, t, n, r, a) {
		var s = i(n);
		if (s || o(n)) {
			var c = RegExp("</" + n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ">", "ig");
			c.lastIndex = t;
			var l = c.exec(e), u = l ? l.index : -1;
			if (u < 0) return t + 1;
			var d = e.substring(t + 1, u);
			return s && (d = d.replace(b, r)), a.characters(d, 0, d.length), u;
		}
		return t + 1;
	}
	function E(e, t) {
		for (var n in e) s(e, n) && (t[n] = e[n]);
	}
	function D(e, t) {
		var r = t;
		function i(t) {
			return t ||= 0, e.charAt(r + t);
		}
		function a(e) {
			e ||= 1, r += e;
		}
		function o() {
			for (var t = 0; r < e.length;) {
				var n = i();
				if (n !== " " && n !== "\n" && n !== "	" && n !== "\r") return t;
				t++, a();
			}
			return -1;
		}
		function s() {
			return e.substring(r);
		}
		function c(t) {
			return e.substring(r, r + t.length) === t;
		}
		function l(t) {
			return e.substring(r, r + t.length).toUpperCase() === t.toUpperCase();
		}
		function u(e) {
			var t = n.reg("^", e).exec(s());
			return t ? (a(t[0].length), t[0]) : null;
		}
		return {
			char: i,
			getIndex: function() {
				return r;
			},
			getMatch: u,
			getSource: function() {
				return e;
			},
			skip: a,
			skipBlanks: o,
			substringFromIndex: s,
			substringStartsWith: c,
			substringStartsWithCaseInsensitive: l
		};
	}
	function O(e, t) {
		function r(e, t) {
			var r = n.PI.exec(e.substringFromIndex());
			return r ? r[1].toLowerCase() === "xml" ? t.fatalError("xml declaration is only allowed at the start of the document, but found at position " + e.getIndex()) : (e.skip(r[0].length), r[0]) : t.fatalError("processing instruction is not well-formed at position " + e.getIndex());
		}
		var i = e.getSource();
		if (e.char() === "[") {
			e.skip(1);
			for (var a = e.getIndex(); e.getIndex() < i.length;) {
				if (e.skipBlanks(), e.char() === "]") {
					var o = i.substring(a, e.getIndex());
					return e.skip(1), o;
				}
				var s = null;
				if (e.char() === "<" && e.char(1) === "!") switch (e.char(2)) {
					case "E":
						e.char(3) === "L" ? s = e.getMatch(n.elementdecl) : e.char(3) === "N" && (s = e.getMatch(n.EntityDecl));
						break;
					case "A":
						s = e.getMatch(n.AttlistDecl);
						break;
					case "N":
						s = e.getMatch(n.NotationDecl);
						break;
					case "-": s = e.getMatch(n.Comment);
				}
				else if (e.char() === "<" && e.char(1) === "?") s = r(e, t);
				else if (e.char() === "%") s = e.getMatch(n.PEReference);
				else return t.fatalError("Error detected in Markup declaration");
				if (!s) return t.fatalError("Error in internal subset at position " + e.getIndex());
			}
			return t.fatalError("doctype internal subset is not well-formed, missing ]");
		}
	}
	function ee(e, t, r, i, a) {
		var o = D(e, t);
		switch (a ? o.char(2).toUpperCase() : o.char(2)) {
			case "-":
				var s = o.getMatch(n.Comment);
				return s ? (r.comment(s, n.COMMENT_START.length, s.length - n.COMMENT_START.length - n.COMMENT_END.length), o.getIndex()) : i.fatalError("comment is not well-formed at position " + o.getIndex());
			case "[":
				var c = o.getMatch(n.CDSect);
				return c ? !a && !r.currentElement ? i.fatalError("CDATA outside of element") : (r.startCDATA(), r.characters(c, n.CDATA_START.length, c.length - n.CDATA_START.length - n.CDATA_END.length), r.endCDATA(), o.getIndex()) : i.fatalError("Invalid CDATA starting at position " + t);
			case "D":
				if (r.doc && r.doc.documentElement) return i.fatalError("Doctype not allowed inside or after documentElement at position " + o.getIndex());
				if (a ? !o.substringStartsWithCaseInsensitive(n.DOCTYPE_DECL_START) : !o.substringStartsWith(n.DOCTYPE_DECL_START)) return i.fatalError("Expected " + n.DOCTYPE_DECL_START + " at position " + o.getIndex());
				if (o.skip(n.DOCTYPE_DECL_START.length), o.skipBlanks() < 1) return i.fatalError("Expected whitespace after " + n.DOCTYPE_DECL_START + " at position " + o.getIndex());
				var l = {
					name: void 0,
					publicId: void 0,
					systemId: void 0,
					internalSubset: void 0
				};
				if (l.name = o.getMatch(n.Name), !l.name) return i.fatalError("doctype name missing or contains unexpected characters at position " + o.getIndex());
				if (a && l.name.toLowerCase() !== "html" && i.warning("Unexpected DOCTYPE in HTML document at position " + o.getIndex()), o.skipBlanks(), o.substringStartsWith(n.PUBLIC) || o.substringStartsWith(n.SYSTEM)) {
					var u = n.ExternalID_match.exec(o.substringFromIndex());
					if (!u) return i.fatalError("doctype external id is not well-formed at position " + o.getIndex());
					u.groups.SystemLiteralOnly === void 0 ? (l.systemId = u.groups.SystemLiteral, l.publicId = u.groups.PubidLiteral) : l.systemId = u.groups.SystemLiteralOnly, o.skip(u[0].length);
				} else if (a && o.substringStartsWithCaseInsensitive(n.SYSTEM)) {
					if (o.skip(n.SYSTEM.length), o.skipBlanks() < 1) return i.fatalError("Expected whitespace after " + n.SYSTEM + " at position " + o.getIndex());
					if (l.systemId = o.getMatch(n.ABOUT_LEGACY_COMPAT_SystemLiteral), !l.systemId) return i.fatalError("Expected " + n.ABOUT_LEGACY_COMPAT + " in single or double quotes after " + n.SYSTEM + " at position " + o.getIndex());
				}
				return a && l.systemId && !n.ABOUT_LEGACY_COMPAT_SystemLiteral.test(l.systemId) && i.warning("Unexpected doctype.systemId in HTML document at position " + o.getIndex()), a || (o.skipBlanks(), l.internalSubset = O(o, i)), o.skipBlanks(), o.char() === ">" ? (o.skip(1), r.startDTD(l.name, l.publicId, l.systemId, l.internalSubset), r.endDTD(), o.getIndex()) : i.fatalError("doctype not terminated with > at position " + o.getIndex());
			default: return i.fatalError("Not well-formed XML starting with \"<!\" at position " + t);
		}
	}
	function k(e, t, r, i) {
		var a = e.substring(t).match(n.PI);
		if (!a) return i.fatalError("Invalid processing instruction starting at position " + t);
		if (a[1].toLowerCase() === "xml") {
			if (t > 0) return i.fatalError("processing instruction at position " + t + " is an xml declaration which is only at the start of the document");
			if (!n.XMLDecl.test(e.substring(t))) return i.fatalError("xml declaration is not well-formed");
		}
		return r.processingInstruction(a[1], a[2]), t + a[0].length;
	}
	function A() {
		this.attributeNames = Object.create(null);
	}
	A.prototype = {
		setTagName: function(e) {
			if (!n.QName_exact.test(e)) throw Error("invalid tagName:" + e);
			this.tagName = e;
		},
		addValue: function(e, t, r) {
			if (!n.QName_exact.test(e)) throw Error("invalid attribute:" + e);
			this.attributeNames[e] = this.length, this[this.length++] = {
				qName: e,
				value: t,
				offset: r
			};
		},
		length: 0,
		getLocalName: function(e) {
			return this[e].localName;
		},
		getLocator: function(e) {
			return this[e].locator;
		},
		getQName: function(e) {
			return this[e].qName;
		},
		getURI: function(e) {
			return this[e].uri;
		},
		getValue: function(e) {
			return this[e].value;
		}
	}, e.XMLReader = y, e.parseUtils = D, e.parseDoctypeCommentOrCData = ee;
})), Ne = /* @__PURE__ */ b(((e) => {
	var t = De(), n = Ae(), r = Oe(), i = je(), a = Me(), o = n.DOMImplementation, s = t.hasDefaultHTMLNamespace, c = t.isHTMLMimeType, l = t.isValidMimeType, u = t.MIME_TYPE, d = t.NAMESPACE, f = r.ParseError, p = a.XMLReader;
	function m(e) {
		return e.replace(/\r[\n\u0085]/g, "\n").replace(/[\r\u0085\u2028\u2029]/g, "\n");
	}
	function h(e) {
		if (e ||= {}, e.locator === void 0 && (e.locator = !0), this.assign = e.assign || t.assign, this.domHandler = e.domHandler || g, this.onError = e.onError || e.errorHandler, e.errorHandler && typeof e.errorHandler != "function") throw TypeError("errorHandler object is no longer supported, switch to onError!");
		e.errorHandler && e.errorHandler("warning", "The `errorHandler` option has been deprecated, use `onError` instead!", this), this.normalizeLineEndings = e.normalizeLineEndings || m, this.locator = !!e.locator, this.xmlns = this.assign(Object.create(null), e.xmlns);
	}
	h.prototype.parseFromString = function(e, n) {
		if (!l(n)) throw TypeError("DOMParser.parseFromString: the provided mimeType \"" + n + "\" is not valid.");
		var r = this.assign(Object.create(null), this.xmlns), a = i.XML_ENTITIES, o = r[""] || null;
		s(n) ? (a = i.HTML_ENTITIES, o = d.HTML) : n === u.XML_SVG_IMAGE && (o = d.SVG), r[""] = o, r.xml = r.xml || d.XML;
		var c = new this.domHandler({
			mimeType: n,
			defaultNamespace: o,
			onError: this.onError
		}), f = this.locator ? {} : void 0;
		this.locator && c.setDocumentLocator(f);
		var m = new p();
		return m.errorHandler = c, m.domBuilder = c, !t.isHTMLMimeType(n) && typeof e != "string" && m.errorHandler.fatalError("source is not a string"), m.parse(this.normalizeLineEndings(String(e)), r, a), c.doc.documentElement || m.errorHandler.fatalError("missing root element"), c.doc;
	};
	function g(e) {
		var t = e || {};
		this.mimeType = t.mimeType || u.XML_APPLICATION, this.defaultNamespace = t.defaultNamespace || null, this.cdata = !1, this.currentElement = void 0, this.doc = void 0, this.locator = void 0, this.onError = t.onError;
	}
	function _(e, t) {
		t.lineNumber = e.lineNumber, t.columnNumber = e.columnNumber;
	}
	g.prototype = {
		startDocument: function() {
			var e = new o();
			this.doc = c(this.mimeType) ? e.createHTMLDocument(!1) : e.createDocument(this.defaultNamespace, "");
		},
		startElement: function(e, t, n, r) {
			var i = this.doc, a = i.createElementNS(e, n || t), o = r.length;
			b(this, a), this.currentElement = a, this.locator && _(this.locator, a);
			for (var s = 0; s < o; s++) {
				var e = r.getURI(s), c = r.getValue(s), n = r.getQName(s), l = i.createAttributeNS(e, n);
				this.locator && _(r.getLocator(s), l), l.value = l.nodeValue = c, a.setAttributeNode(l);
			}
		},
		endElement: function(e, t, n) {
			this.currentElement = this.currentElement.parentNode;
		},
		startPrefixMapping: function(e, t) {},
		endPrefixMapping: function(e) {},
		processingInstruction: function(e, t) {
			var n = this.doc.createProcessingInstruction(e, t);
			this.locator && _(this.locator, n), b(this, n);
		},
		ignorableWhitespace: function(e, t, n) {},
		characters: function(e, t, n) {
			if (e = y.apply(this, arguments), e) {
				if (this.cdata) var r = this.doc.createCDATASection(e);
				else var r = this.doc.createTextNode(e);
				this.currentElement ? this.currentElement.appendChild(r) : /^\s*$/.test(e) && this.doc.appendChild(r), this.locator && _(this.locator, r);
			}
		},
		skippedEntity: function(e) {},
		endDocument: function() {
			this.doc.normalize();
		},
		setDocumentLocator: function(e) {
			e && (e.lineNumber = 0), this.locator = e;
		},
		comment: function(e, t, n) {
			e = y.apply(this, arguments);
			var r = this.doc.createComment(e);
			this.locator && _(this.locator, r), b(this, r);
		},
		startCDATA: function() {
			this.cdata = !0;
		},
		endCDATA: function() {
			this.cdata = !1;
		},
		startDTD: function(e, t, n, r) {
			var i = this.doc.implementation;
			if (i && i.createDocumentType) {
				var a = i.createDocumentType(e, t, n, r);
				this.locator && _(this.locator, a), b(this, a), this.doc.doctype = a;
			}
		},
		reportError: function(e, t) {
			if (typeof this.onError == "function") try {
				this.onError(e, t, this);
			} catch (n) {
				throw new f("Reporting " + e + " \"" + t + "\" caused " + n, this.locator);
			}
			else console.error("[xmldom " + e + "]	" + t, v(this.locator));
		},
		warning: function(e) {
			this.reportError("warning", e);
		},
		error: function(e) {
			this.reportError("error", e);
		},
		fatalError: function(e, t) {
			throw this.reportError("fatalError", e), new f(e, this.locator, t);
		}
	};
	function v(e) {
		if (e) return "\n@#[line:" + e.lineNumber + ",col:" + e.columnNumber + "]";
	}
	function y(e, t, n) {
		return typeof e == "string" ? e.substr(t, n) : e.length >= t + n || t ? new java.lang.String(e, t, n) + "" : e;
	}
	"endDTD,startEntity,endEntity,attributeDecl,elementDecl,externalEntityDecl,internalEntityDecl,resolveEntity,getExternalSubset,notationDecl,unparsedEntityDecl".replace(/\w+/g, function(e) {
		g.prototype[e] = function() {
			return null;
		};
	});
	function b(e, t) {
		e.currentElement ? e.currentElement.appendChild(t) : e.doc.appendChild(t);
	}
	function x(e) {
		if (e === "error") throw "onErrorStopParsing";
	}
	function S() {
		throw "onWarningStopParsing";
	}
	e.__DOMHandler = g, e.DOMParser = h, e.normalizeLineEndings = m, e.onErrorStopParsing = x, e.onWarningStopParsing = S;
})), Pe = /* @__PURE__ */ b(((e) => {
	var t = De();
	e.assign = t.assign, e.hasDefaultHTMLNamespace = t.hasDefaultHTMLNamespace, e.isHTMLMimeType = t.isHTMLMimeType, e.isValidMimeType = t.isValidMimeType, e.MIME_TYPE = t.MIME_TYPE, e.NAMESPACE = t.NAMESPACE;
	var n = Oe();
	e.DOMException = n.DOMException, e.DOMExceptionName = n.DOMExceptionName, e.ExceptionCode = n.ExceptionCode, e.ParseError = n.ParseError;
	var r = Ae();
	e.Attr = r.Attr, e.CDATASection = r.CDATASection, e.CharacterData = r.CharacterData, e.Comment = r.Comment, e.Document = r.Document, e.DocumentFragment = r.DocumentFragment, e.DocumentType = r.DocumentType, e.DOMImplementation = r.DOMImplementation, e.Element = r.Element, e.Entity = r.Entity, e.EntityReference = r.EntityReference, e.LiveNodeList = r.LiveNodeList, e.NamedNodeMap = r.NamedNodeMap, e.Node = r.Node, e.NodeList = r.NodeList, e.Notation = r.Notation, e.ProcessingInstruction = r.ProcessingInstruction, e.Text = r.Text, e.XMLSerializer = r.XMLSerializer;
	var i = Ne();
	e.DOMParser = i.DOMParser, e.normalizeLineEndings = i.normalizeLineEndings, e.onErrorStopParsing = i.onErrorStopParsing, e.onWarningStopParsing = i.onWarningStopParsing;
})), Fe = 65536, Ie = 268435456;
function K(e) {
	throw Error(`Invalid XPRESS data: ${e}`);
}
function Le(e, t) {
	(!Number.isSafeInteger(e) || e < 0 || e > t) && K("output size");
}
function Re(e, t) {
	if (!(e instanceof Uint8Array)) throw TypeError("XPRESS input must be bytes");
	Le(t, Fe);
	let n = new Uint8Array(t), r = 0, i = 0, a = 0, o = 0, s = -1, c = (t) => {
		r + t > e.length && K("truncated input");
		let n = 0;
		for (let i = 0; i < t; i++) n += e[r++] * 2 ** (i * 8);
		return n;
	};
	for (;;) {
		if (o ||= (a = c(4), 32), !(a & 1 << --o)) {
			i >= t && K("literal exceeds output"), n[i++] = c(1);
			continue;
		}
		if (r === e.length) return i !== t && K("output size mismatch"), n;
		let l = c(2), u = (l >>> 3) + 1, d = l & 7;
		d === 7 && (s < 0 ? (s = r, d = c(1) & 15) : (d = e[s] >>> 4, s = -1), d === 15 && (d = c(1), d === 255 && (d = c(2), d ||= c(4), d < 22 && K("extended match length"), d -= 22), d += 15), d += 7), d += 3, u > i && K("match precedes output"), d > t - i && K("match exceeds output");
		for (let e = 0; e < d; e++, i++) n[i] = n[i - u];
	}
}
function ze(e, t, n = Ie) {
	if (!(e instanceof Uint8Array)) throw TypeError("XPRESS input must be bytes");
	Le(n, Ie), Le(t, n);
	let r = 0;
	for (let n = 0; n < e.length;) {
		e.length - n < 4 && K("truncated chunk header");
		let i = e[n] | e[n + 1] << 8, a = e[n + 2] | e[n + 3] << 8;
		n += 4, (!i || !a || a > i || a > e.length - n) && K("chunk size"), r += i, r > t && K("chunk output exceeds size"), n += a;
	}
	r !== t && K("chunk output size mismatch");
	let i = new Uint8Array(r);
	for (let t = 0, n = 0; t < e.length;) {
		let r = e[t] | e[t + 1] << 8, a = e[t + 2] | e[t + 3] << 8;
		t += 4;
		let o = e.subarray(t, t + a);
		i.set(a === r ? o : Re(o, r), n), t += a, n += r;
	}
	return i;
}
//#endregion
//#region src/core/native-normal-style.js
var Be = "http://schemas.openxmlformats.org/spreadsheetml/2006/main", Ve = 1048576, He = () => {
	throw Error("Invalid native Normal style");
};
function Ue(e, t = "") {
	if (!e.xf || !e.fill || !e.border) return null;
	(t.length > Ve || [
		"xf",
		"fill",
		"border"
	].some((t) => typeof e[t] != "string" || e[t].length > Ve)) && He(), /\bxmlns\s*=/.test(t) || (t += ` xmlns="${Be}"`);
	let n = (n) => Z(Qt(`<styles ${t}>${e[n]}</styles>`), n, Be)[0], r = n("xf"), i = n("fill"), a = n("border");
	(!r || !i || !a) && He();
	let o = e.numberFormat, s = (e) => Array.from(e.childNodes).filter((e) => e.nodeType === 1), c = s(i), l = !c.length || c.length === 1 && c[0].namespaceURI === Be && c[0].localName === "patternFill" && ["none", ""].includes(c[0].getAttribute("patternType")) && !s(c[0]).length, u = !a.attributes.length && s(a).every((e) => e.namespaceURI === Be && [
		"left",
		"right",
		"top",
		"bottom",
		"diagonal"
	].includes(e.localName) && !e.attributes.length && !s(e).length), d = !s(r).length && Array.from(r.attributes).every((e) => [
		"fontId",
		"fillId",
		"borderId",
		"numFmtId"
	].includes(e.name) || e.namespaceURI === "http://www.w3.org/2000/xmlns/");
	return (o === 0 || o === "General") && l && u && d ? null : We({
		xf: Xt(r),
		fill: Xt(i),
		border: Xt(a),
		numberFormat: o
	});
}
function We(e) {
	if (e == null) return null;
	(typeof e != "object" || Array.isArray(e)) && He();
	let t = {};
	for (let n of [
		"xf",
		"fill",
		"border"
	]) {
		let r = e[n];
		(typeof r != "string" || r.length > Ve) && He();
		let i = Qt(r);
		(i.namespaceURI !== Be || i.localName !== n) && He(), t[n] = r;
	}
	return !(Number.isInteger(e.numberFormat) && e.numberFormat >= 0 && e.numberFormat < 164) && !(typeof e.numberFormat == "string" && e.numberFormat.length <= 255) && He(), t.numberFormat = e.numberFormat, t;
}
function Ge(e, { fillId: t, borderId: n, numFmtId: r }) {
	let i = Qt(e.xf);
	for (let [e, a] of Object.entries({
		fontId: 0,
		fillId: t,
		borderId: n,
		numFmtId: r
	})) i.setAttribute(e, String(a));
	return Xt(i);
}
//#endregion
//#region src/core/native-default-cell-format.js
var Ke = "http://schemas.openxmlformats.org/spreadsheetml/2006/main", qe = 1048576, Je = () => {
	throw Error("Invalid native default cell format");
};
function Ye(e, t = "", n = e.font, r = 0) {
	if ([
		"xf",
		"font",
		"fill",
		"border"
	].some((t) => !e[t])) return null;
	t.length > qe && Je(), /\bxmlns\s*=/.test(t) || (t += ` xmlns="${Ke}"`);
	let i = {};
	for (let n of [
		"xf",
		"font",
		"fill",
		"border"
	]) {
		(typeof e[n] != "string" || e[n].length > qe) && Je();
		let r = Z(Qt(`<styles ${t}>${e[n]}</styles>`), n, Ke)[0];
		r || Je(), i[n] = Xt(r);
	}
	let a = Qt(i.xf), o = Qt(i.border), s = (e) => Array.from(e.childNodes).filter((e) => e.nodeType === 1), c = (e) => Array.from(e.attributes).filter((e) => e.namespaceURI !== "http://www.w3.org/2000/xmlns/"), l = gn(i.fill), u = !c(o).length && s(o).every((e) => e.namespaceURI === Ke && [
		"left",
		"right",
		"top",
		"bottom",
		"diagonal"
	].includes(e.localName) && !c(e).length && !s(e).length), d = s(a).every((e) => e.namespaceURI === Ke && e.localName === "alignment" && !s(e).length && c(e).every((e) => e.name === "vertical")) && Array.from(a.attributes).every((e) => [
		"fontId",
		"fillId",
		"borderId",
		"numFmtId",
		"xfId",
		"applyAlignment",
		"applyNumberFormat"
	].includes(e.name) || e.namespaceURI === "http://www.w3.org/2000/xmlns/");
	return e.font === n && l && Number(a.getAttribute("fillId") || 0) === r && u && d && (e.numberFormat === 0 || e.numberFormat === "General") ? null : Xe({
		...i,
		numberFormat: e.numberFormat,
		style: {}
	});
}
function Xe(e) {
	if (e == null) return null;
	try {
		let t = We(e);
		(typeof e.font != "string" || e.font.length > qe) && Je();
		let n = Qt(e.font);
		return (n.namespaceURI !== Ke || n.localName !== "font") && Je(), (!e.style || typeof e.style != "object" || Array.isArray(e.style)) && Je(), {
			...t,
			font: e.font,
			style: In(e.style)
		};
	} catch {
		Je();
	}
}
function Ze(e, t, n) {
	let r = Qt(e.xf);
	for (let [e, n] of Object.entries({
		...t,
		xfId: 0
	})) r.setAttribute(e, String(n));
	let i = Z(r, "alignment", Ke)[0], a = {
		top: "top",
		middle: "center",
		bottom: "bottom"
	}[n];
	if (a) {
		let e = i || r.ownerDocument.createElementNS(Ke, "alignment");
		e.setAttribute("vertical", a), i || r.insertBefore(e, r.firstChild);
	}
	return Xt(r);
}
//#endregion
//#region src/core/xlsx-string.js
var Qe = (e) => e == null ? e : e.replace(/_x([\da-f]{4})_/gi, (e, t) => String.fromCharCode(parseInt(t, 16))), $e = (e) => String(e).replace(/_(?=x[\da-f]{4}_)/gi, "_x005F_").replace(/[\u0000-\u001f\ud800-\udfff\ufffe\uffff]/gu, (e) => `_x${e.charCodeAt(0).toString(16).padStart(4, "0").toUpperCase()}_`), et = [
	{
		key: "normal",
		label: "Normal",
		patch: {
			bold: null,
			italic: null,
			underline: null,
			strike: null,
			color: null,
			bg: null,
			size: null,
			bt: null,
			bb: null,
			bl: null,
			br: null,
			bc: null,
			bs: null
		},
		borders: [{ kind: "none" }]
	},
	{
		key: "title",
		label: "Title",
		patch: {
			bold: !0,
			size: 20,
			color: null,
			bg: null
		}
	},
	{
		key: "heading",
		label: "Heading",
		patch: {
			bold: !0,
			size: 15,
			color: "#1f3b73"
		},
		borders: [{
			kind: "bottom",
			style: "medium",
			color: "#4a8dff"
		}]
	},
	{
		key: "subheading",
		label: "Subheading",
		patch: {
			bold: !0,
			size: 13,
			color: "#1f3b73"
		},
		borders: [{
			kind: "bottom",
			style: "thin",
			color: "#8fb8ff"
		}]
	},
	{
		key: "total",
		label: "Total",
		patch: { bold: !0 },
		borders: [{
			kind: "top",
			style: "thin",
			color: "#4a8dff"
		}, {
			kind: "bottom",
			style: "double",
			color: "#4a8dff"
		}]
	},
	{
		key: "input",
		label: "Input",
		patch: {
			color: "#1a5fd0",
			bg: "#fff9db"
		},
		borders: [{
			kind: "outer",
			style: "thin",
			color: "#c3c2b7"
		}]
	},
	{
		key: "calc",
		label: "Calculation",
		patch: {
			bold: !0,
			color: "#9a4d00",
			bg: "#f2f1ee"
		},
		borders: [{
			kind: "outer",
			style: "thin",
			color: "#c3c2b7"
		}]
	},
	{
		key: "good",
		label: "Good",
		patch: {
			color: "#0b6b3a",
			bg: "#d8f3dc"
		}
	},
	{
		key: "bad",
		label: "Bad",
		patch: {
			color: "#9c1c1c",
			bg: "#ffd6d6"
		}
	},
	{
		key: "neutral",
		label: "Neutral",
		patch: {
			color: "#8a5a00",
			bg: "#fff1c2"
		}
	},
	{
		key: "note",
		label: "Note",
		patch: { bg: "#fff2cc" },
		borders: [{
			kind: "outer",
			style: "thin",
			color: "#bfbfbf"
		}]
	},
	{
		key: "warning",
		label: "Warning text",
		patch: { color: "#c22a2a" }
	}
], tt = [
	["number", "Number"],
	["alignment", "Alignment"],
	["font", "Font"],
	["border", "Border"],
	["fill", "Fill"],
	["protection", "Protection"]
].map(([e]) => e), nt = {
	number: h,
	alignment: [
		"align",
		"valign",
		"wrap",
		"clip",
		"shrink",
		"indent",
		"rot"
	],
	font: [
		"font",
		"scheme",
		"size",
		"color",
		"bold",
		"italic",
		"underline",
		"strike"
	],
	fill: ["bg", "nativeFill"],
	protection: ["locked", "formulaHidden"],
	border: []
}, rt = [
	["top", "bt"],
	["bottom", "bb"],
	["left", "bl"],
	["right", "br"]
], it = [
	"thin",
	"medium",
	"thick",
	"dashed",
	"dotted",
	"double"
], at = 500, ot = 255, st = (e) => typeof e == "string" && /^#[0-9a-f]{6}$/i.test(e) ? e.toLowerCase() : null, ct = (e) => et.find((t) => t.label.toLowerCase() === String(e || "").toLowerCase()) || null;
function lt(e) {
	if (!e || typeof e != "object") return null;
	let t = typeof e.name == "string" ? e.name.trim().slice(0, ot) : "";
	if (!t) return null;
	let n = Object.fromEntries(tt.map((t) => [t, e.parts?.[t] !== !1])), r = {}, i = e.style && typeof e.style == "object" && !Array.isArray(e.style) ? e.style : {};
	for (let e of tt) if (n[e]) for (let t of nt[e]) Object.hasOwn(i, t) && i[t] !== void 0 && !(t in Object.prototype) && (r[t] = i[t]);
	let a = [];
	if (n.border) for (let t of Array.isArray(e.borders) ? e.borders : []) !t || !rt.some(([e]) => e === t.side) || a.some((e) => e.side === t.side) || a.push({
		side: t.side,
		style: it.includes(t.style) ? t.style : "thin",
		color: st(t.color)
	});
	let o = typeof e.builtin == "string" && et.some((t) => t.key === e.builtin) ? e.builtin : null;
	return {
		name: o ? et.find((e) => e.key === o).label : t,
		parts: n,
		style: r,
		borders: a,
		...o ? { builtin: o } : {}
	};
}
function ut(e) {
	let t = [], n = /* @__PURE__ */ new Set();
	for (let r of Array.isArray(e) ? e : []) {
		let e = lt(r);
		if (!(!e || n.has(e.name.toLowerCase())) && (n.add(e.name.toLowerCase()), t.push(e), t.length >= at)) break;
	}
	return t;
}
function dt(e = {}) {
	let t = [];
	for (let [n, r] of rt) {
		if (!e[r]) continue;
		let i = e[`${r}Border`] || e;
		t.push({
			side: n,
			style: it.includes(i.bs) ? i.bs : "thin",
			color: st(i.bc)
		});
	}
	return t;
}
function ft(e) {
	let t = { ...e.style };
	for (let n of e.borders || []) {
		let e = rt.find(([e]) => e === n.side)[1];
		t[e] = !0, t[`${e}Border`] = {
			bs: n.style,
			bc: n.color
		};
	}
	return t;
}
//#endregion
//#region src/core/xlsx-styles.js
var pt = {
	amp: "&",
	lt: "<",
	gt: ">",
	quot: "\"",
	apos: "'"
}, mt = (e) => e?.replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos);/gi, (e, t) => {
	if (t[0] !== "#") return pt[t.toLowerCase()];
	let n = /^#x/i.test(t), r = parseInt(t.slice(n ? 2 : 1), n ? 16 : 10);
	return r > 0 && r <= 1114111 ? String.fromCodePoint(r) : e;
}), q = (e, t) => mt(e?.match(RegExp(`\\s${t}="([^"]*)"`))?.[1]), J = (e, t) => [...(e || "").matchAll(RegExp(`<(?:\\w+:)?${t}\\b[^>]*?(?:\\/>|>[\\s\\S]*?<\\/(?:\\w+:)?${t}>)`, "g"))].map((e) => e[0]), Y = (e, t) => J(e, t)[0];
function ht(e, t) {
	if (!e || ["1", "true"].includes(q(e, "auto"))) return null;
	let n = q(e, "rgb"), r = q(e, "theme");
	r != null && /^\d+$/.test(r) && (n = t?.themeElements?.clrScheme?.[Number(r)]?.rgb);
	let i = q(e, "indexed");
	if (!n && i != null && /^\d+$/.test(i) && (n = (t?.indexedColors || v)[Number(i)]), !/^(?:[0-9a-f]{2})?[0-9a-f]{6}$/i.test(n || "")) return null;
	n = n.slice(-6).toLowerCase();
	let a = Number(q(e, "tint") || 0);
	return `#${Number.isFinite(a) && a >= -1 && a <= 1 && a !== 0 ? c(n, a) : n}`;
}
function gt(e, t, n = !1) {
	if (!e) return n ? "windowtext" : null;
	if (["1", "true"].includes(q(e, "auto"))) return "windowtext";
	let r = ht(e, t);
	if (!r) return null;
	for (let n of ["theme", "indexed"]) {
		let i = q(e, n), a = Number(i);
		if (i == null || !/^\d+$/.test(i)) continue;
		let o = ht(`<color ${n}="${a}"/>`, t), s = f({
			[n]: a,
			base: o,
			rgb: r,
			tint: Number(q(e, "tint") || 0)
		});
		if (s) return s;
	}
	return r;
}
function _t(e, t) {
	let n = {}, r = {};
	for (let [i, a] of [
		["left", "bl"],
		["right", "br"],
		["top", "bt"],
		["bottom", "bb"],
		["horizontal", "bh"],
		["vertical", "bv"]
	]) {
		let o = Y(e, i), s = q(o, "style");
		if (!s || s === "none") continue;
		n[a] = !0, n.bs = [
			"thin",
			"medium",
			"thick",
			"dashed",
			"dotted",
			"double"
		].includes(s) ? s : "thin";
		let c = ht(Y(o, "color"), t);
		c && (n.bc = c), r[a] = {
			bs: n.bs,
			bc: c
		};
	}
	for (let [e, t] of Object.entries(r)) (t.bs !== n.bs || t.bc !== (n.bc || null)) && (n[`${e}Border`] = t);
	return n;
}
function vt(e) {
	if (e == null || !["string", "number"].includes(typeof e)) return null;
	let t = String(e).trim(), n = Number(t);
	return !/^\+?\d+$/.test(t) || !Number.isInteger(n) || n > 180 ? null : n <= 90 ? n : 90 - n;
}
function yt(e) {
	if (!e) return null;
	let t = {};
	[
		"left",
		"center",
		"right"
	].includes(e.horizontal) && (t.align = e.horizontal), t.valign = [
		"top",
		"center",
		"bottom"
	].includes(e.vertical) ? e.vertical === "center" ? "middle" : e.vertical : "bottom", e.wrapText && (t.wrap = !0), [
		!0,
		1,
		"1",
		"true"
	].includes(e.shrinkToFit) && (t.shrink = !0);
	let n = vt(e.textRotation);
	n != null && (t.rot = n);
	let r = Number(e.indent);
	return Number.isInteger(r) && r > 0 && r <= 250 && (t.indent = r), t;
}
function bt(e, t) {
	let n = _t(Y(e, "border"), t), r = Y(e, "patternFill");
	if (r && [void 0, "solid"].includes(q(r, "patternType"))) {
		let e = Y(r, "bgColor"), i = q(e, "indexed"), a = /^\d+$/.test(i || "") ? Number(i) : null, o = ["1", "true"].includes(q(e, "auto")) || a === 65 ? "#ffffff" : a === 64 ? "#000000" : S(gt(e, t));
		o && (n.bg = o);
	}
	q(r, "patternType") === "none" && (n.bg = "transparent");
	let i = Y(e, "font"), a = gt(Y(i, "color"), t);
	a && (n.color = a);
	for (let [e, t] of [
		["b", "bold"],
		["i", "italic"],
		["strike", "strike"]
	]) {
		let r = Y(i, e);
		if (!r) continue;
		let a = (q(r, "val") ?? "1").trim();
		if (![
			"0",
			"1",
			"false",
			"true"
		].includes(a)) throw Error("Invalid differential font flag");
		n[t] = a === "1" || a === "true";
	}
	let o = Y(i, "u"), s = q(o, "val")?.trim() || "single";
	o && ["single", "none"].includes(s) && (n.underline = s !== "none");
	let c = q(Y(i, "scheme"), "val"), l = g(I(q(Y(i, "name"), "val"), c, t?.fontTheme), { literal: !0 });
	l && (n.font = l), [
		"major",
		"minor",
		"none"
	].includes(c) && (n.scheme = c);
	for (let [r, i] of [
		["left", "bl"],
		["right", "br"],
		["top", "bt"],
		["bottom", "bb"]
	]) {
		let a = Y(Y(e, "border"), r);
		if (!a) continue;
		let o = _t(a, t);
		n[i] = !!o[i], n[`${i}Border`] = o[i] ? {
			bs: o.bs,
			bc: o.bc
		} : null;
	}
	return n;
}
function xt(e, t = null, n = null) {
	let r = e.Directory?.style?.replace(/^\//, "") || "xl/styles.xml", i = e.files?.[r]?.content;
	if (!i) return {
		borders: [],
		fills: [],
		dxfs: [],
		tables: /* @__PURE__ */ new Map()
	};
	let a = new TextDecoder().decode(i).replace(/<!--[\s\S]*?-->/g, ""), o = J(Y(a, "indexedColors"), "rgbColor").map((e) => q(e, "rgb")), s = e.files?.[(e.Directory?.themes?.[0] || "xl/theme/theme1.xml").replace(/^\//, "")]?.content, c = s ? j(new TextDecoder().decode(s)) : null, l = s ? be(new TextDecoder().decode(s)) : null, u = {
		...e.Themes,
		fontTheme: c,
		...o.length ? { indexedColors: o } : {}
	}, d = J(Y(a, "fonts"), "font"), f = d.map((e) => gt(Y(e, "color"), u, !0)), p = d.map((e) => {
		let t = q(Y(e, "scheme"), "val");
		return ["major", "minor"].includes(t) ? t : "none";
	}), m = d.map((e, t) => I(q(Y(e, "name"), "val"), p[t], c)), h = J(Y(a, "cellStyles"), "cellStyle").find((e) => q(e, "builtinId") === "0"), g = J(Y(a, "cellStyleXfs"), "xf")[Number(q(h, "xfId") || 0)], _ = Number(q(g, "fontId") || 0), y = Number.isInteger(_) && d[_] ? _ : 0, b = d[y], x = {
		name: m[y],
		scheme: p[y],
		sz: Number(q(Y(b, "sz"), "val"))
	};
	for (let [e, t] of [
		["bold", "b"],
		["italic", "i"],
		["strike", "strike"],
		["outline", "outline"],
		["shadow", "shadow"],
		["condense", "condense"],
		["extend", "extend"]
	]) {
		let n = Y(b, t);
		n && !["0", "false"].includes(q(n, "val")) && (x[e] = !0);
	}
	Y(b, "u") && (x.underline = q(Y(b, "u"), "val") || "single"), x.vertAlign = q(Y(b, "vertAlign"), "val");
	for (let e of ["family", "charset"]) {
		let t = q(Y(b, e), "val");
		t != null && (x[e] = Number(t));
	}
	x.color = f[y];
	let C = z(x), w = J(Y(a, "fills"), "fill"), T = J(Y(a, "borders"), "border"), E = Number(q(g, "numFmtId") || 0), D = J(Y(a, "numFmts"), "numFmt").find((e) => Number(q(e, "numFmtId")) === E), O = (a.match(/<(?:\w+:)?styleSheet\b[^>]*>/)?.[0].match(/xmlns(?::[\w.-]+)?\s*=\s*(?:"[^"]*"|'[^']*')/g) || []).join(" "), ee = h ? Ue({
		xf: g,
		fill: w[Number(q(g, "fillId") || 0)],
		border: T[Number(q(g, "borderId") || 0)],
		numberFormat: D ? Qe(q(D, "formatCode")) : E < 164 ? E : e.SSF?.[E]
	}, O) : null, k = J(Y(a, "cellXfs"), "xf")[0], A = Number(q(k, "numFmtId") || 0), te = J(Y(a, "numFmts"), "numFmt").find((e) => Number(q(e, "numFmtId")) === A), ne = Ye({
		xf: k,
		font: d[Number(q(k, "fontId") || 0)],
		fill: w[Number(q(k, "fillId") || 0)],
		border: T[Number(q(k, "borderId") || 0)],
		numberFormat: te ? Qe(q(te, "formatCode")) : A < 164 ? A : e.SSF?.[A]
	}, O, b, Number(q(g, "fillId") || 0)), M = w.map((e) => {
		let t = Y(e, "patternFill"), n = q(t, "patternType") === "solid" ? S(gt(Y(t, "fgColor"), u)) : null;
		return n ? { bg: n } : null;
	}), N = {
		theme: (u.themeElements?.clrScheme || []).map((e) => e?.rgb ? `#${e.rgb.slice(-6)}` : null),
		indexed: (u.indexedColors || v).map((e) => typeof e == "string" ? `#${e.slice(-6)}` : null)
	}, re = En(w, O, N, M.map((e) => e?.bg), Number(q(g, "fillId") || 0), t, n);
	re.fills.forEach((e, t) => {
		e && (M[t] = {
			...M[t],
			...e.paint ? { bg: e.paint } : {},
			nativeFill: e
		});
	});
	let P = T.map((e) => _t(e, u)), F = J(Y(a, "dxfs"), "dxf"), L = F.map((e) => bt(e, u)), R = /* @__PURE__ */ new Map();
	for (let e of J(Y(a, "tableStyles"), "tableStyle")) {
		let t = q(e, "name");
		if (!t) continue;
		let n = {};
		for (let t of J(e, "tableStyleElement")) {
			let e = q(t, "type"), r = Number(q(t, "dxfId")), i = L[r];
			if (!i || !Vn.includes(e)) continue;
			let a = Number(q(t, "size") || 1);
			n[e] = {
				...i,
				stripeSize: Number.isInteger(a) && a > 0 && a <= 1e3 ? a : 1
			};
			for (let [t, i] of [["horizontal", "bh"], ["vertical", "bv"]]) {
				let a = Y(Y(F[r], "border"), t);
				if (!a) continue;
				let o = _t(a, u);
				n[e][i] = !!o[i], n[e][`${i}Border`] = o[i] ? {
					bs: o.bs,
					bc: o.bc
				} : null;
			}
		}
		R.set(t, n);
	}
	let ie = J(Y(a, "cellXfs"), "xf").map((e) => ["1", "true"].includes(q(Y(e, "alignment"), "shrinkToFit"))), B = J(Y(a, "cellXfs"), "xf").map((e) => {
		let t = Y(e, "protection");
		return {
			unlocked: ["0", "false"].includes(q(t, "locked")),
			hidden: ["1", "true"].includes(q(t, "hidden"))
		};
	}), { namedStyles: ae, cellXfStyleNames: V } = St({
		xml: a,
		fontRecords: d,
		fontNames: m,
		fontSchemes: p,
		fontColors: f,
		fills: M,
		borderStyles: P,
		formatCodes: e.SSF
	});
	return {
		borders: P,
		fills: M,
		dxfs: L,
		tables: R,
		shrink: ie,
		protection: B,
		fontColors: f,
		fontNames: m,
		fontSchemes: p,
		fontTheme: c,
		normalFont: C,
		normalFontId: y,
		namedStyles: ae,
		cellXfStyleNames: V,
		nativeNormalStyle: ee,
		nativeNormalFill: re.normal,
		nativeDefaultCellFormat: ne,
		formatCodes: e.SSF,
		colorPalette: N,
		themeInfo: l,
		colors: u
	};
}
function St({ xml: e, fontRecords: t, fontNames: n, fontSchemes: r, fontColors: i, fills: a, borderStyles: o, formatCodes: s }) {
	let c = J(Y(e, "cellStyleXfs"), "xf"), l = new Map(J(Y(e, "numFmts"), "numFmt").map((e) => [Number(q(e, "numFmtId")), Qe(q(e, "formatCode"))])), u = (e, t) => !["0", "false"].includes(q(e, t)), d = /* @__PURE__ */ new Map(), f = [];
	for (let p of J(Y(e, "cellStyles"), "cellStyle")) {
		let e = q(p, "name")?.trim(), m = Number(q(p, "xfId"));
		if (!e || q(p, "builtinId") != null || !Number.isInteger(m) || !c[m]) continue;
		let h = c[m], v = {}, y = Number(q(h, "fontId") || 0), b = t[y];
		if (b) {
			let e = g(n[y], { literal: !0 });
			e && (v.font = e), r[y] && r[y] !== "none" && (v.scheme = r[y]);
			let t = Number(q(Y(b, "sz"), "val"));
			Number.isFinite(t) && t > 0 && (v.size = t * 4 / 3);
			for (let [e, t] of [
				["bold", "b"],
				["italic", "i"],
				["strike", "strike"]
			]) {
				let n = Y(b, t);
				n && !["0", "false"].includes(q(n, "val")) && (v[e] = !0);
			}
			let a = Y(b, "u");
			a && q(a, "val") !== "none" && (v.underline = !0);
			let o = i[y];
			o && o !== "windowtext" && (v.color = o);
		}
		Object.assign(v, a[Number(q(h, "fillId") || 0)] || {});
		let x = o[Number(q(h, "borderId") || 0)] || {}, S = Y(h, "alignment");
		if (S) {
			let e = Object.fromEntries([
				"horizontal",
				"vertical",
				"wrapText",
				"shrinkToFit",
				"textRotation",
				"indent"
			].map((e) => [e, q(S, e)]).filter(([, e]) => e != null));
			e.wrapText &&= ["1", "true"].includes(e.wrapText), Object.assign(v, yt(e)), q(S, "vertical") || delete v.valign;
		}
		let C = Y(h, "protection");
		["0", "false"].includes(q(C, "locked")) && (v.locked = !1), ["1", "true"].includes(q(C, "hidden")) && (v.formulaHidden = !0);
		let w = Number(q(h, "numFmtId") || 0), T = l.get(w) ?? s?.[w];
		w && T && Object.assign(v, _(T) || {});
		for (let e of Object.keys(v)) v[e] ?? delete v[e];
		let E = {
			number: u(h, "applyNumberFormat"),
			alignment: u(h, "applyAlignment"),
			font: u(h, "applyFont"),
			border: u(h, "applyBorder"),
			fill: u(h, "applyFill"),
			protection: u(h, "applyProtection")
		}, D = ct(e)?.key;
		f.push({
			name: e,
			parts: E,
			style: v,
			borders: dt(x),
			...D ? { builtin: D } : {}
		}), d.set(m, e);
	}
	return {
		namedStyles: ut(f),
		cellXfStyleNames: J(Y(e, "cellXfs"), "xf").map((e) => d.get(Number(q(e, "xfId") || 0)) ?? null)
	};
}
function Ct(e) {
	let t = e?.name?.toLowerCase();
	if (t === "open sans" || t === "open sans regular") {
		if (!Number.isFinite(e.sz) || e.sz <= 0) return null;
		let t = e.italic ? 1128 : e.bold ? 1169 : 1171;
		return Math.max(1, Math.round(e.sz * 4 / 3 * t / 2048));
	}
	let n = {
		aptos: 1094 / 2048,
		"aptos narrow": 1038 / 2048,
		arial: .556,
		helvetica: .556,
		calibri: .507,
		"calibri light": .507,
		"century gothic": .554,
		constantia: .546,
		tahoma: .546,
		"trebuchet ms": .524,
		"source sans pro": .497,
		"source sans 3": .497,
		garamond: .5,
		geneva: 1365 / 2048,
		georgia: 1257 / 2048,
		"times new roman": .5,
		"courier new": .6
	}[t], r = e?.sz === 11 ? {
		"lucida sans": 9,
		corbel: 8
	}[t] : null;
	return !n && !r || !Number.isFinite(e.sz) || e.sz <= 0 ? null : r || Math.max(1, Math.round(e.sz * 4 / 3 * n));
}
function wt(e, t) {
	let n = Ct(t);
	return !n || !Number.isFinite(e.width) ? null : Math.floor((e.width + Math.floor(128 / n) / 256) * n);
}
function Tt(e) {
	return Ct(e) ?? Ct({
		name: "Arial",
		sz: e?.sz || 12
	});
}
function Et(e, t) {
	let n = Tt(t);
	return Math.floor(Math.round(e) * 256 / n) / 256;
}
//#endregion
//#region src/core/data-model-archive.js
var Dt = 4096, Ot = "STREAM_STORAGE_SIGNATURE_)!@#$%^&*(", kt = 268435456, At = 536870912, jt = new TextDecoder("utf-16le", { fatal: !0 });
function X(e) {
	throw Error(`Invalid Data Model archive: ${e}`);
}
function Mt(e, t) {
	let n = J(e, t);
	n.length !== 1 && X(`missing or duplicate ${t}`);
	let r = n[0].replace(/^<[^>]+>|<\/[^>]+>$/g, "");
	return r.includes("<") && X(`nested ${t}`), mt(r);
}
function Nt(e, t) {
	let n = Mt(e, t).trim();
	return (!/^\d+$/.test(n) || !Number.isSafeInteger(Number(n))) && X(t), Number(n);
}
function Pt(e, t) {
	let n = Mt(e, t).trim();
	return [
		"true",
		"false",
		"0",
		"1"
	].includes(n) || X(t), n === "true" || n === "1";
}
function Ft(e, t) {
	e.length % 2 && X("odd UTF-16 size");
	let n;
	try {
		n = jt.decode(e);
	} catch {
		X("invalid UTF-16");
	}
	return n = n.replace(/\0+$/, "").replace(/<!--[\s\S]*?-->/g, "").trim().replace(/^<\?xml\s[^?]*\?>\s*/, ""), (/<!|\0/.test(n) || !RegExp(`^<${t}(?:\\s[^>]*)?>[\\s\\S]*<\\/${t}>$`).test(n)) && X(t), n;
}
var It = Uint32Array.from({ length: 256 }, (e, t) => {
	let n = t << 24;
	for (let e = 0; e < 8; e++) n = n << 1 ^ (n & 2147483648 ? 79764919 : 0);
	return n >>> 0;
});
function Lt(e) {
	let t = 4294967295;
	for (let n of e) t = t << 8 ^ It[t >>> 24 ^ n];
	return ~t >>> 0;
}
function Rt(e, { maxBytes: t = At } = {}) {
	if (!(e instanceof Uint8Array)) throw TypeError("Data Model input must be bytes");
	(!Number.isSafeInteger(t) || t < 0 || t > At) && X("size limit"), (e.length < Dt || e.length > At || e[0] !== 255 || e[1] !== 254) && X("header"), jt.decode(e.subarray(2, 72)) !== Ot && X("signature");
	let n = Ft(e.subarray(72, Dt), "BackupLog"), r = Nt(n, "BackupRestoreSyncVersion");
	Pt(n, "EncryptionFlag") && X("encrypted storage is unsupported"), Pt(n, "Fault") && X("faulted backup");
	let i = Pt(n, "ErrorCode"), a = Pt(n, "ApplyCompression"), o = Nt(n, "m_cbOffsetHeader"), s = Nt(n, "DataSize"), c = Nt(n, "m_cbOffsetData"), l = Nt(n, "Files");
	(c !== Dt || o < Dt || o % Dt || s > kt || o > e.length - s) && X("directory bounds");
	let u = Ft(e.subarray(o, o + s), "VirtualDirectory"), d = J(u, "BackupFile");
	d.length !== l && X("directory file count");
	let f = /* @__PURE__ */ new Map(), p = [];
	for (let t of d) {
		let n = Mt(t, "Path"), r = Nt(t, "m_cbOffsetHeader"), a = Nt(t, "Size");
		(!n || f.has(n)) && X("duplicate or empty storage path"), (r < c || a < (i ? 4 : 0) || r > o - a) && X("file bounds");
		let s = e.subarray(r, r + a - (i ? 4 : 0));
		f.set(n, {
			raw: s,
			bytes: e.subarray(r, r + a),
			offset: r,
			entry: t
		}), a && p.push([r, r + a]);
	}
	p.sort((e, t) => e[0] - t[0]);
	for (let e = 1; e < p.length; e++) p[e][0] < p[e - 1][1] && X("overlapping files");
	if (i) for (let [t, n] of p) new DataView(e.buffer, e.byteOffset + n - 4, 4).getUint32(0, !0) !== Lt(e.subarray(t, n - 4)) && X("file checksum");
	let m = f.get("LOG");
	(!m || m.raw.length > kt) && X("backup log");
	let h = Ft(m.raw, "BackupLog"), g = [], _ = /* @__PURE__ */ new Set(), v = 0;
	for (let e of J(h, "FileGroup")) {
		let n = {
			id: Mt(e, "ID"),
			name: Mt(e, "Name"),
			class: Nt(e, "Class"),
			persistPath: Mt(e, "PersistLocationPath")
		};
		for (let r of J(e, "BackupFile")) {
			let e = Mt(r, "Path"), i = Mt(r, "StoragePath"), o = Nt(r, "Size"), s = f.get(i);
			(!e || _.has(e) || !s || i === "LOG" || i === "PARTITIONS") && X("file mapping"), _.add(e), v += o, (o > kt || v > t) && X("unpacked size limit"), !a && s.raw.length !== o && X("stored size mismatch"), g.push({
				path: e,
				storagePath: i,
				size: o,
				group: n,
				read: () => a ? ze(s.raw, o) : s.raw.slice()
			});
		}
	}
	return {
		model: {
			version: r,
			compressed: a,
			files: g,
			size: v
		},
		stored: f,
		checksums: i,
		header: n,
		directory: u,
		logXml: h
	};
}
function zt(e, t) {
	return Rt(e, t).model;
}
function Bt(e) {
	let t = new Uint8Array(e.length * 2), n = new DataView(t.buffer);
	for (let t = 0; t < e.length; t++) n.setUint16(t * 2, e.charCodeAt(t), !0);
	return t;
}
function Vt(e, t, n) {
	return Nt(e, t), e.replace(RegExp(`(<${t}(?:\\s[^>]*)?>)[^<]*(</${t}>)`), (e, t, r) => t + n + r);
}
function Ht(e, t) {
	let n = [], r = 0;
	for (let i of J(e, "BackupFile")) {
		let a = e.indexOf(i, r);
		n.push(e.slice(r, a), t(i)), r = a + i.length;
	}
	return n.push(e.slice(r)), n.join("");
}
function Ut(e) {
	let t = 65535, n = new Uint8Array(e.length + Math.ceil(e.length / t) * 4), r = new DataView(n.buffer);
	for (let i = 0, a = 0; i < e.length;) {
		let o = Math.min(t, e.length - i);
		r.setUint16(a, o, !0), r.setUint16(a + 2, o, !0), n.set(e.subarray(i, i + o), a + 4), i += o, a += o + 4;
	}
	return n;
}
function Wt(e, t, n) {
	if (!(t instanceof Map)) throw TypeError("Data Model replacements must be a Map");
	let { model: r, stored: i, checksums: a, header: o, directory: s, logXml: c } = Rt(e, n);
	if (!t.size) return e.slice();
	let l = new Map(r.files.map((e) => [e.path, e])), u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map();
	for (let e of r.files) d.set(e.storagePath, (d.get(e.storagePath) ?? 0) + 1);
	let f = r.size;
	for (let [e, n] of t) {
		let t = l.get(e);
		t || X("unknown replacement path"), (!(n instanceof Uint8Array) || n.length > kt) && X("replacement size"), d.get(t.storagePath) !== 1 && X("shared replacement storage"), f += n.length - t.size;
	}
	f > (n?.maxBytes ?? At) && X("unpacked size limit");
	let p = (e) => {
		if (!a) return e;
		let t = new Uint8Array(e.length + 4);
		return t.set(e), new DataView(t.buffer).setUint32(e.length, Lt(e), !0), t;
	};
	for (let [e, n] of t) u.set(l.get(e).storagePath, p(r.compressed ? Ut(n) : n));
	let m = Ht(c, (e) => {
		let n = t.get(Mt(e, "Path"));
		return n ? Vt(e, "Size", n.length) : e;
	});
	u.set("LOG", p(Bt("﻿" + m)));
	let h = Dt, g = /* @__PURE__ */ new Map(), _ = [...i.entries()].sort((e, t) => e[1].offset - t[1].offset).map(([e, t]) => {
		let n = u.get(e) ?? t.bytes, r = h;
		h += n.length, h > At && X("stored size limit");
		let i = Vt(Vt(t.entry, "Size", n.length), "m_cbOffsetHeader", r);
		return g.set(t.entry, i), {
			bytes: n,
			start: r
		};
	}), v = Ht(s, (e) => g.get(e)), y = Math.ceil(h / Dt) * Dt, b = Bt(v), x = Math.ceil((y + b.length) / Dt) * Dt;
	(b.length > kt || x > At) && X("stored size limit");
	let S = Vt(Vt(o, "m_cbOffsetHeader", y), "DataSize", b.length), C = Bt("﻿" + Ot + S);
	C.length > Dt && X("header size");
	let w = new Uint8Array(x);
	w.set(C);
	for (let { bytes: e, start: t } of _) w.set(e, t);
	return w.set(b, y), w;
}
//#endregion
//#region src/core/data-model-metadata.js
var Gt = Pe(), Kt = "http://schemas.microsoft.com/analysisservices/2003/engine", qt = 16777216, Jt = new Gt.DOMParser({ onError: (e, t) => {
	throw Error(t);
} }), Yt = new Gt.XMLSerializer();
function Xt(e) {
	if (!e) return "";
	let t = e.cloneNode(!0), n = /* @__PURE__ */ new Set();
	for (let r = e; r?.nodeType === 1; r = r.parentNode) for (let e of Array.from(r.attributes)) e.namespaceURI === "http://www.w3.org/2000/xmlns/" && !n.has(e.name) && (n.add(e.name), t.setAttributeNS(e.namespaceURI, e.name, e.value));
	return Yt.serializeToString(t);
}
function Zt(e, t = qt) {
	if (!ArrayBuffer.isView(e) || e.BYTES_PER_ELEMENT !== 1 || e.byteLength > t) throw Error("Data Model XML exceeds size limit");
	e = new Uint8Array(e.buffer, e.byteOffset, e.byteLength);
	let n = e[0] === 255 && e[1] === 254 ? "utf-16le" : e[0] === 254 && e[1] === 255 ? "utf-16be" : "utf-8";
	return {
		xml: new TextDecoder(n, { fatal: !0 }).decode(e),
		encoding: n
	};
}
function Qt(e) {
	if (typeof e != "string" || e.length > qt) throw Error("Data Model XML exceeds size limit");
	let t = e.replace(/<!--[\s\S]*?-->|<!\[CDATA\[[\s\S]*?\]\]>/g, "");
	if (/<!DOCTYPE|<!ENTITY/i.test(t)) throw Error("Data Model XML declarations are unsupported");
	let n = 0, r = 0;
	for (let e of t.matchAll(/<\/?[^!?\s<>/](?:[^"'<>]|"[^"]*"|'[^']*')*>/g)) {
		if (e[0][1] === "/") n--;
		else {
			if (++r > 1e5) throw Error("Data Model XML exceeds node limit");
			e[0].endsWith("/>") || n++;
		}
		if (n > 128) throw Error("Data Model XML exceeds depth limit");
	}
	let i = Jt.parseFromString(e, "application/xml");
	if (!i.documentElement || i.doctype) throw Error("Invalid Data Model XML");
	return i.documentElement;
}
var Z = (e, t, n = Kt) => Array.from(e?.childNodes || []).filter((e) => e.nodeType === 1 && e.localName === t && e.namespaceURI === n), $t = (e, t) => Z(e, t)[0], Q = (e, t) => $t(e, t)?.textContent || "", en = (e) => Z($t(e, "Annotations"), "Annotation").map((e) => ({
	name: Q(e, "Name"),
	value: Q(e, "Value")
})), tn = (e) => ({
	id: Q(e, "ID"),
	name: Q(e, "Name")
}), nn = (e, t, n = !0) => $t(e, t) ? ["true", "1"].includes(Q(e, t).trim()) : n;
function rn(e, { namespace: t = Kt, localeName: n = "Language", database: r = !1 } = {}) {
	let i = {}, a = (n, r = t) => {
		let i = Z(e, n, r);
		if (i.length > 1) throw Error(`Duplicate Data Model comparison ${n}`);
		if (i[0] && Array.from(i[0].childNodes).some((e) => e.nodeType === 1)) throw Error(`Invalid Data Model comparison ${n}`);
		return i[0]?.textContent;
	};
	if (n) {
		let e = a(n)?.trim();
		if (e !== void 0) {
			if (e && (!/^\+?\d+$/.test(e) || !Number.isSafeInteger(Number(e)) || Number(e) > 4294967295)) throw Error("Invalid Data Model comparison locale");
			i.locale = e ? Number(e) : null;
		}
	}
	let o = a("Collation");
	if (o !== void 0 && (i.collation = o), r) {
		let e = a("DefaultCollationVersion", "http://schemas.microsoft.com/analysisservices/2012/engine/400");
		if (e !== void 0) {
			if (![
				"Earliest",
				"80",
				"90",
				"100"
			].includes(e.trim())) throw Error("Invalid Data Model comparison version");
			i.version = e.trim();
		}
	}
	return Object.keys(i).length ? { comparison: i } : {};
}
function an(e) {
	if (Z(e, "NullProcessing").length > 1) throw Error("Duplicate Data Model null processing");
	let t = Z(e, "Source");
	if (t.length > 1) throw Error("Duplicate Data Model source binding");
	let n = t[0], r;
	if (n) {
		let e = (n.getAttributeNS("http://www.w3.org/2001/XMLSchema-instance", "type") || "").trim(), t = e.split(":");
		if (!e || t.length > 2 || t.some((e) => !/^[A-Za-z_][\w.-]*$/.test(e))) throw Error("Invalid Data Model source binding type");
		if (["TableID", "ColumnID"].some((e) => Z(n, e).length > 1)) throw Error("Duplicate Data Model source binding identity");
		r = {
			type: t.at(-1),
			namespace: n.lookupNamespaceURI(t.length === 2 ? t[0] : null) || "",
			tableId: Q(n, "TableID"),
			columnId: Q(n, "ColumnID")
		};
	}
	return {
		dataType: Q(e, "DataType"),
		nullProcessing: Q(e, "NullProcessing"),
		trimming: Q(e, "Trimming"),
		format: Q(e, "Format"),
		...rn(e, { localeName: null }),
		...r ? { source: r } : {}
	};
}
function on(e) {
	if (typeof e != "string" || e.length > qt) throw Error("Model script exceeds size limit");
	let t = [], n = [], r = 0, i = 0, a = 0;
	for (; i < e.length;) {
		if (t.length > 1e5 || n.length > 1e4) throw Error("Model script exceeds token limit");
		let o = i, s = e[i];
		if (/\s/.test(s)) {
			i++;
			continue;
		}
		if (e.startsWith("--", i) || e.startsWith("//", i)) {
			let t = e.indexOf("\n", i);
			i = t < 0 ? e.length : t + 1;
			continue;
		}
		if (e.startsWith("/*", i)) {
			let t = e.indexOf("*/", i + 2);
			if (t < 0) throw Error("Unterminated model script comment");
			i = t + 2;
			continue;
		}
		if (s === "'" || s === "\"" || s === "[") {
			let n = s === "[" ? "]" : s, r = "", a = !1;
			for (i++; i < e.length;) {
				let t = e[i++];
				if (t !== n) {
					r += t;
					continue;
				}
				if (e[i] === n) {
					r += n, i++;
					continue;
				}
				a = !0;
				break;
			}
			if (!a) throw Error("Unterminated model script identifier or string");
			t.push({
				kind: s,
				text: r,
				begin: o,
				end: i
			});
			continue;
		}
		if ((s === "(" || s === "{") && a++, (s === ")" || s === "}") && a--, a < 0 || a > 128) throw Error("Invalid model script nesting");
		if (s === ";" && !a) {
			n.push({
				tokens: t.splice(0),
				source: e.slice(r, i),
				end: i
			}), r = ++i;
			continue;
		}
		if (/[\p{L}_]/u.test(s)) {
			let n = /^[\p{L}\p{N}_]+/u.exec(e.slice(i))[0];
			i += n.length, t.push({
				kind: "word",
				text: n,
				begin: o,
				end: i
			});
		} else i++, t.push({
			kind: s,
			text: s,
			begin: o,
			end: i
		});
	}
	if (a) throw Error("Invalid model script nesting");
	n.push({
		tokens: t,
		source: e.slice(r),
		end: e.length
	});
	let o = [], s = [];
	for (let t of n) {
		let n = t.tokens;
		if (!n.length) continue;
		if (n[0]?.kind !== "word" || n[0].text.toUpperCase() !== "CREATE" || n[1]?.kind !== "word" || n[1].text.toUpperCase() !== "MEASURE") {
			s.push(t.source.trim());
			continue;
		}
		let r = 2, i = null, a = (e) => e && [
			"word",
			"'",
			"["
		].includes(e.kind);
		a(n[r]) && n[r + 1]?.kind === "." && (i = n[r].text, r += 2);
		let c = n[r++], l = n[r++], u = n[r++];
		if (!a(c) || l?.kind !== "[" || u?.kind !== "=" || !n[r]) throw Error("Invalid CREATE MEASURE declaration");
		o.push({
			...i ? { cube: i } : {},
			table: c.text,
			name: l.text,
			expression: e.slice(u.end, t.end).trim()
		});
	}
	return {
		measures: o,
		other: s
	};
}
function sn(e) {
	let t = zt(e), n = [], r = [], i = [], a = 0;
	for (let e of t.files) {
		if (!/\.(?:db|cub|dim|det|prt|scr)\.xml$/i.test(e.path)) continue;
		if (a += e.size, e.size > qt || a > qt * 4) throw Error("Data Model metadata exceeds size limit");
		let t = Qt(Zt(e.read()).xml);
		if (t.localName !== "Load" || t.namespaceURI !== Kt) throw Error("Unsupported Data Model metadata encoding");
		let o = $t(t, "ParentObject"), s = $t(t, "ObjectDefinition"), c = Array.from(s?.childNodes || []).find((e) => e.nodeType === 1 && e.namespaceURI === Kt);
		if (!c) throw Error("Missing Data Model object definition");
		let l = {
			database: Q(o, "DatabaseID"),
			cube: Q(o, "CubeID"),
			measureGroup: Q(o, "MeasureGroupID")
		}, u = {
			type: c.localName,
			...tn(c),
			parent: l,
			path: e.path,
			xml: Xt(c)
		};
		if ([
			"Database",
			"Dimension",
			"Cube"
		].includes(c.localName) && Object.assign(u, rn(c, { database: c.localName === "Database" })), n.push(u), c.localName === "Dimension" && r.push({
			...tn(c),
			...u.comparison ? { comparison: u.comparison } : {},
			database: l.database,
			path: e.path,
			dataFiles: Q(c, "DataFileList").split(";").filter(Boolean),
			columns: Z($t(c, "Attributes"), "Attribute").map((e) => ({
				...tn(e),
				type: Q(e, "Type"),
				visible: nn(e, "AttributeHierarchyVisible"),
				usage: Q(e, "Usage"),
				keys: Z($t(e, "KeyColumns"), "KeyColumn").map(an),
				annotations: en(e)
			})),
			annotations: en(c)
		}), c.localName === "MdxScript") {
			let e = Z($t(c, "Commands"), "Command").map((e) => {
				let t = Q(e, "Text");
				return {
					text: t,
					annotations: en(e),
					...on(t)
				};
			});
			i.push({
				...tn(c),
				...l,
				commands: e
			});
		}
	}
	if (!n.length) throw Error("Unsupported Data Model schema storage");
	return {
		storageVersion: t.version,
		objects: n,
		tables: r,
		scripts: i
	};
}
//#endregion
//#region src/core/native-fill.js
var cn = "http://schemas.openxmlformats.org/spreadsheetml/2006/main", ln = "http://www.w3.org/2000/xmlns/", un = 1048576, dn = /* @__PURE__ */ new WeakSet(), fn = /* @__PURE__ */ new WeakMap(), $ = () => {
	throw Error("Invalid native fill resource");
}, pn = (e) => Array.from(e.childNodes).filter((e) => e.nodeType === 1), mn = (e) => {
	(typeof e != "string" || e.length > un) && $();
	let t = Qt(e);
	return (t.namespaceURI !== cn || t.localName !== "fill") && $(), t;
};
function hn(e) {
	(typeof e != "string" || e.length > un) && $();
	let t = Z(Qt(`<styles xmlns="${cn}">${e}</styles>`), "fill", cn)[0];
	return t || $(), Xt(t);
}
function gn(e) {
	let t = mn(e), n = pn(t);
	return !Array.from(t.attributes).some((e) => e.namespaceURI !== ln) && (!n.length || n.length === 1 && n[0].namespaceURI === cn && n[0].localName === "patternFill" && ["none", ""].includes(n[0].getAttribute("patternType") || "") && !pn(n[0]).length && !Array.from(n[0].attributes).some((e) => e.namespaceURI !== ln && e.name !== "patternType"));
}
function _n(e, t) {
	let n = a(t), r = {}, i = (e) => {
		if (e.namespaceURI === cn && [
			"fgColor",
			"bgColor",
			"color"
		].includes(e.localName)) for (let t of ["theme", "indexed"]) {
			let i = e.getAttribute(t), a = Number(i);
			if (i != null && /^\d+$/.test(i) && n[t][a]) {
				let e = r[t] ||= [];
				for (; e.length <= a;) e.push(null);
				e[a] = n[t][a];
			}
		}
		pn(e).forEach(i);
	};
	i(mn(e));
	for (let e of Object.values(r)) Object.freeze(e);
	return Object.freeze(r);
}
var vn = (e, t) => {
	let n = Z(e, "patternFill", cn)[0];
	if (n?.getAttribute("patternType") !== "solid") return null;
	let r = Z(n, "fgColor", cn)[0];
	if (!r || ["1", "true"].includes(r.getAttribute("auto"))) return null;
	for (let e of ["theme", "indexed"]) {
		let n = r.getAttribute(e), i = Number(n), a = t[e]?.[i];
		if (n != null && /^\d+$/.test(n) && a) return f({
			[e]: i,
			base: a,
			rgb: a,
			tint: Number(r.getAttribute("tint") || 0)
		}) || a;
	}
	let i = r.getAttribute("rgb");
	if (!/^(?:[a-f\d]{2})?[a-f\d]{6}$/i.test(i || "")) return null;
	let a = Number(r.getAttribute("tint") || 0), o = i.slice(-6).toLowerCase();
	return `#${Number.isFinite(a) && a >= -1 && a <= 1 && a !== 0 ? c(o, a) : o}`;
}, yn = (e) => e.nodeType === 1 ? [
	e.namespaceURI,
	e.localName,
	Array.from(e.attributes).filter((e) => e.namespaceURI !== ln).map((e) => [
		e.namespaceURI || "",
		e.localName,
		e.value
	]).sort((e, t) => JSON.stringify(e).localeCompare(JSON.stringify(t))),
	Array.from(e.childNodes).filter((e) => e.nodeType === 1 || (e.nodeType === 3 || e.nodeType === 4) && e.data.trim()).map(yn)
] : ["text", e.data], bn = (e) => JSON.stringify(yn(mn(e)));
function xn(e) {
	if (e == null) return null;
	if ((typeof e != "object" || Array.isArray(e)) && $(), dn.has(e)) return e;
	(typeof e.key != "string" || !/^[a-zA-Z0-9:_-]{1,128}$/.test(e.key)) && $();
	let t = mn(e.xml), n = Xt(t), r = _n(n, e.palette), i = vn(t, r);
	e.paint != null && !T(S(e.paint), i) && $();
	let a = Object.freeze({
		key: e.key,
		xml: n,
		palette: r,
		paint: i
	});
	return dn.add(a), fn.set(a, Object.freeze({
		key: a.key,
		xml: JSON.stringify(yn(t)),
		palette: a.palette
	})), a;
}
var Sn = (e) => e == null ? null : fn.get(xn(e)), Cn = (e, t) => T(e.paint ?? null, t === "transparent" ? null : t ?? null);
function wn(e, t = null) {
	return e?.nativeFill ? e.nativeFill.key !== t?.key || !Cn(e.nativeFill, e.bg) : e?.bg != null || !!t && !!e && (Object.hasOwn(e, "nativeFill") || Object.hasOwn(e, "bg"));
}
function Tn(e, t) {
	let n = xn(e), r = mn(n.xml), i = (e) => {
		if (e.namespaceURI === cn && [
			"fgColor",
			"bgColor",
			"color"
		].includes(e.localName) && !["1", "true"].includes(e.getAttribute("auto"))) for (let r of ["theme", "indexed"]) {
			let i = e.getAttribute(r), a = Number(i);
			if (i == null || !/^\d+$/.test(i)) continue;
			let o = n.palette[r]?.[a];
			if (!o) continue;
			let c = f({
				[r]: a,
				base: o,
				rgb: o,
				tint: Number(e.getAttribute("tint") || 0)
			}), l = s(c, t);
			if (typeof l == "string") {
				for (let t of [
					"theme",
					"indexed",
					"tint"
				]) e.removeAttribute(t);
				e.setAttribute("rgb", `FF${l.slice(1).toUpperCase()}`);
			}
			break;
		}
		for (let t of pn(e)) i(t);
	};
	return i(r), Xt(r);
}
function En(e, t, n, r, i, a = null, o = null) {
	if (!e.length) return {
		fills: [],
		normal: null
	};
	t.length > un && $(), /\bxmlns\s*=/.test(t) || (t += ` xmlns="${cn}"`);
	let s = crypto.randomUUID(), c = e.map((e, c) => {
		e.length > un && $();
		let l = Z(Qt(`<styles ${t}>${e}</styles>`), "fill", cn)[0];
		l || $();
		let u = Xt(l), d = a?.records?.[c], f = d && typeof d.xml == "string" && d.xml.length <= un && bn(d.xml) === JSON.stringify(yn(l)), p = c === i && Number.isInteger(a?.normalIndex) && a.normalIndex !== i;
		if (f && d.key == null && !p) return null;
		let m = pn(l);
		if (c === 0 && i === 0 && !Array.from(l.attributes).some((e) => e.namespaceURI !== ln) && (!m.length || m.length === 1 && m[0].namespaceURI === cn && m[0].localName === "patternFill" && ["none", ""].includes(m[0].getAttribute("patternType") || "") && !pn(m[0]).length && !Array.from(m[0].attributes).some((e) => e.namespaceURI !== ln && e.name !== "patternType"))) return null;
		let h = xn({
			key: f && JSON.stringify(d.palette) === JSON.stringify(_n(u, n)) && typeof d.key == "string" ? d.key : `${s}:${c}`,
			xml: u,
			palette: n,
			paint: r[c]
		}), g = o?.[h.key];
		return g && JSON.stringify(Sn(g)) === JSON.stringify(Sn(h)) ? xn(g) : h;
	});
	return {
		fills: c,
		normal: c[i] || null
	};
}
var Dn = (e, t) => {
	let n = e;
	for (let [r, i] of Object.entries(e)) {
		let a = t(i);
		a !== i && (n === e && (n = { ...e }), n[r] = a);
	}
	return n;
}, On = (e, t) => {
	let n = e, r = (t, r) => {
		r !== e[t] && (n === e && (n = { ...e }), n[t] = r);
	};
	e.cells && r("cells", Dn(e.cells, (e) => {
		if (!e?.s) return e;
		let n = t(e.s);
		return n === e.s ? e : {
			...e,
			s: n
		};
	}));
	for (let n of [
		"styles",
		"colStyles",
		"rowStyles"
	]) e[n] && r(n, Dn(e[n], t));
	if (e.nativeRowStyleBase && r("nativeRowStyleBase", t(e.nativeRowStyleBase)), e.styleResets) {
		let n = e.styleResets.map((e) => {
			if (!e.values) return e;
			let n = t(e.values);
			return n === e.values ? e : {
				...e,
				values: n
			};
		});
		n.some((t, n) => t !== e.styleResets[n]) && r("styleResets", n);
	}
	return n;
}, kn = (e, t) => ({
	...e,
	...e.sheets ? { sheets: Array.isArray(e.sheets) ? e.sheets.map((e) => On(e, t)) : Object.fromEntries(Object.entries(e.sheets).map(([e, n]) => [e, On(n, t)])) } : {}
});
function An() {
	let e = Object.create(null), t = (t) => {
		if (t == null) return null;
		let n = xn(t);
		return e[n.key] && e[n.key] !== n && JSON.stringify(e[n.key]) !== JSON.stringify(n) && $(), e[n.key] = n, n.key;
	};
	return {
		records: e,
		ref: t,
		style: (e) => e?.nativeFill ? {
			...e,
			nativeFill: t(e.nativeFill)
		} : e
	};
}
function jn(e) {
	let t = An(), n = kn(e, t.style);
	return e.nativeDefaultCellFormat && (n.nativeDefaultCellFormat = {
		...e.nativeDefaultCellFormat,
		style: t.style(e.nativeDefaultCellFormat.style)
	}), e.nativeNormalFill && (n.nativeNormalFill = t.ref(e.nativeNormalFill)), Object.keys(t.records).length && (n.nativeFillRecords = t.records), n;
}
function Mn(e = {}) {
	(!e || typeof e != "object" || Array.isArray(e) || Object.keys(e).length > 1e5) && $();
	let t = new Map(Object.entries(e).map(([e, t]) => {
		let n = xn(t);
		return n.key !== e && $(), [e, n];
	})), n = (e) => e == null ? null : typeof e == "string" ? (t.has(e) || $(), t.get(e)) : xn(e);
	return {
		ref: n,
		style: (e) => e?.nativeFill ? {
			...e,
			nativeFill: n(e.nativeFill)
		} : e,
		records: Object.fromEntries(t)
	};
}
function Nn(e) {
	if (!e.nativeFillRecords) return e;
	let t = Mn(e.nativeFillRecords), n = kn(e, t.style);
	return e.nativeDefaultCellFormat && (n.nativeDefaultCellFormat = {
		...e.nativeDefaultCellFormat,
		style: t.style(e.nativeDefaultCellFormat.style)
	}), n.nativeFillRecords = t.records, e.nativeNormalFill && (n.nativeNormalFill = t.ref(e.nativeNormalFill)), n;
}
function Pn(e) {
	return !e || !Object.hasOwn(e, "bg") || Object.hasOwn(e, "nativeFill") || e.bg != null && typeof e.bg == "object" && !S(e.bg) ? e : {
		...e,
		nativeFill: null
	};
}
//#endregion
//#region src/core/style-values.js
var Fn = [
	"bt",
	"bb",
	"bl",
	"br",
	"bc",
	"bs",
	"btBorder",
	"bbBorder",
	"blBorder",
	"brBorder"
];
function In(e) {
	let t = { ...e };
	if (t.shrink != null && typeof t.shrink != "boolean" && delete t.shrink, t.locked !== void 0 && t.locked !== !1 && delete t.locked, t.formulaHidden !== void 0 && t.formulaHidden !== !0 && delete t.formulaHidden, t.nativeFill != null && (t.nativeFill = xn(t.nativeFill)), t.scheme != null && ![
		"major",
		"minor",
		"none"
	].includes(t.scheme) && delete t.scheme, t.color && typeof t.color == "object") {
		let e = f(t.color);
		e ? t.color = e : delete t.color;
	}
	if (t.bg && typeof t.bg == "object") {
		let e = S(t.bg);
		e ? t.bg = e : delete t.bg;
	}
	for (let e of ["bs", "bc"]) t[e] != null && typeof t[e] != "string" && delete t[e];
	for (let e of [
		"btBorder",
		"bbBorder",
		"blBorder",
		"brBorder"
	]) {
		let n = t[e];
		if (n != null) {
			if (typeof n != "object" || Array.isArray(n)) {
				delete t[e];
				continue;
			}
			t[e] = Object.fromEntries(["bs", "bc"].filter((e) => Object.hasOwn(n, e) && (n[e] == null || typeof n[e] == "string")).map((e) => [e, n[e]]));
		}
	}
	return t;
}
function Ln(e, t) {
	let n = { ...e };
	for (let e of Object.keys(t || {})) Object.hasOwn(n, e) || (n[e] = e === "code" ? "" : null);
	return n;
}
function Rn(e, t, n, r, i, a = null) {
	if (!t) return e;
	t.bg !== void 0 && delete e.nativeFill;
	for (let n of [
		"bg",
		"color",
		"bold",
		"italic",
		"underline",
		"strike",
		"font",
		"scheme",
		"size",
		"align",
		"valign",
		"wrap",
		"shrink",
		"indent",
		"rot",
		"fmt",
		"code",
		"bc",
		"bs"
	]) t[n] !== void 0 && (e[n] = t[n]);
	let o = (n, r) => {
		t[r] !== void 0 && (e[n] = t[r], e[`${n}Border`] = t[r] ? { ...t[`${r}Border`] || {
			bs: t.bs || "thin",
			bc: t.bc || null
		} } : null, a?.(n));
	};
	if (t.borderOutline === !1) {
		for (let e of [
			"bt",
			"bb",
			"bl",
			"br"
		]) o(e, e);
		return e;
	}
	return o("bt", r === n.r1 ? "bt" : "bh"), o("bb", r === n.r2 ? "bb" : "bh"), o("bl", i === n.c1 ? "bl" : "bv"), o("br", i === n.c2 ? "br" : "bv"), e;
}
//#endregion
//#region src/core/tables.js
var zn = [
	[
		"blue",
		"Blue",
		{
			header: "#4472c4",
			headerText: "#ffffff",
			band: "#d9e1f2",
			total: "#d9e1f2"
		}
	],
	[
		"gray",
		"Gray",
		{
			header: "#a5a5a5",
			headerText: "#ffffff",
			band: "#ededed",
			total: "#ededed"
		}
	],
	[
		"green",
		"Green",
		{
			header: "#70ad47",
			headerText: "#ffffff",
			band: "#e2efda",
			total: "#e2efda"
		}
	],
	[
		"orange",
		"Orange",
		{
			header: "#ed7d31",
			headerText: "#ffffff",
			band: "#fce4d6",
			total: "#fce4d6"
		}
	],
	[
		"purple",
		"Purple",
		{
			header: "#4a3aa7",
			headerText: "#ffffff",
			band: "#ebe6fb",
			total: "#d9d1f5"
		}
	],
	[
		"red",
		"Red",
		{
			header: "#991b1b",
			headerText: "#ffffff",
			band: "#fde8e8",
			total: "#f8cfcf"
		}
	],
	[
		"light",
		"Light",
		{
			header: "#e7e6e1",
			headerText: "#0b0b0b",
			band: "#f7f7f5",
			total: "#e7e6e1"
		}
	],
	[
		"none",
		"None",
		{
			header: "transparent",
			headerText: "inherit",
			band: "transparent",
			total: "transparent"
		}
	]
];
function Bn(e) {
	return (zn.find(([t]) => t === e) || zn[0])[2];
}
var Vn = [
	"wholeTable",
	"firstRowStripe",
	"secondRowStripe",
	"lastColumn",
	"firstColumn",
	"headerRow",
	"totalRow",
	"firstHeaderCell",
	"lastHeaderCell",
	"firstTotalCell",
	"lastTotalCell"
];
function Hn(e, t = null) {
	if (e.style === "none") return null;
	let n = Ee(e.style, Bn(e.style), t);
	return e.customStyle || {
		headerRow: {
			bg: n.header,
			color: n.headerText,
			bold: !0
		},
		totalRow: {
			bg: n.total,
			bold: !0
		},
		firstRowStripe: { bg: n.band },
		firstColumn: { bold: !0 },
		lastColumn: { bold: !0 }
	};
}
function Un(e) {
	if (!e || typeof e != "object") return null;
	let t = {};
	for (let n of Vn) {
		let r = e[n];
		if (!r || typeof r != "object") continue;
		let i = {};
		for (let e of [
			"bg",
			"color",
			"bc"
		]) /^#[0-9a-f]{6}$/i.test(r[e]) && (i[e] = r[e]);
		let a = f(r.color);
		a && (i.color = a);
		let o = S(r.bg);
		o && (i.bg = o), r.bg === "transparent" && (i.bg = "transparent");
		for (let e of [
			"bold",
			"italic",
			"underline",
			"strike",
			"bt",
			"bb",
			"bl",
			"br",
			"bh",
			"bv"
		]) typeof r[e] == "boolean" && (i[e] = r[e]);
		[
			"thin",
			"medium",
			"thick",
			"dashed",
			"dotted",
			"double"
		].includes(r.bs) && (i.bs = r.bs);
		for (let e of [
			"bt",
			"bb",
			"bl",
			"br",
			"bh",
			"bv"
		]) {
			let t = r[`${e}Border`];
			t === null ? i[`${e}Border`] = null : t && typeof t == "object" && (i[`${e}Border`] = {
				bs: [
					"thin",
					"medium",
					"thick",
					"dashed",
					"dotted",
					"double"
				].includes(t.bs) ? t.bs : i.bs || "thin",
				bc: /^#[0-9a-f]{6}$/i.test(t.bc) ? t.bc : null
			});
		}
		[
			"major",
			"minor",
			"none"
		].includes(r.scheme) && (i.scheme = r.scheme), m(r.font) && (i.font = r.font), i.stripeSize = Number.isInteger(r.stripeSize) && r.stripeSize > 0 && r.stripeSize <= 1e3 ? r.stripeSize : 1, t[n] = i;
	}
	return Object.keys(t).length ? t : null;
}
function Wn(e, t, n, r) {
	let i = e.customStyle;
	if (!i) return null;
	let { r1: a, r2: o, c1: s, c2: c } = e.range, l = Jn(e), u = {}, d = (e, r, i, a = s, o = c) => Rn(u, e, {
		r1: r,
		r2: i,
		c1: a,
		c2: o
	}, t, n);
	if (d(i.wholeTable, a, o), t >= l.dataStart && t <= l.dataEnd && e.banded && r >= 0) {
		let e = i.firstRowStripe?.stripeSize || 1;
		d(r % (e + (i.secondRowStripe?.stripeSize || 1)) < e ? i.firstRowStripe : i.secondRowStripe, l.dataStart, l.dataEnd);
	}
	return e.lastColumn && n === c && d(i.lastColumn, a, o, n, n), e.firstColumn && n === s && d(i.firstColumn, a, o, n, n), t === l.header && (d(i.headerRow, t, t), e.firstColumn && n === s && d(i.firstHeaderCell, t, t, n, n), e.lastColumn && n === c && d(i.lastHeaderCell, t, t, n, n)), t === l.totals && (d(i.totalRow, t, t), e.firstColumn && n === s && d(i.firstTotalCell, t, t, n, n), e.lastColumn && n === c && d(i.lastTotalCell, t, t, n, n)), u;
}
var Gn = /^[A-Za-z_][A-Za-z0-9_.]*$/, Kn = /^[A-Za-z]{1,3}\d{1,7}$/;
function qn(e, t = []) {
	let n = String(e ?? "").trim();
	return n ? Gn.test(n) ? Kn.test(n) || /^R\d*C\d*$/i.test(n) ? "That looks like a cell reference" : n.length > 255 ? "That name is too long" : t.some((e) => e.toLowerCase() === n.toLowerCase()) ? "That name is already used" : null : "Names start with a letter or underscore and use only letters, digits, underscores, and periods" : "Enter a name";
}
function Jn(e) {
	let { r1: t, r2: n } = e.range, r = e.headerRow === !1 ? null : t, i = r == null ? t : t + 1, a = e.totalsRow ? n : null, o = e.totalsRow ? n - 1 : n;
	return {
		header: r,
		dataStart: i,
		dataEnd: o,
		totals: a,
		empty: o < i
	};
}
var Yn = (e) => e.replace(/'([[\]#'@])/g, "$1"), Xn = (e) => !/^[A-Za-z_][A-Za-z0-9_.]*$/.test(e), Zn = (e) => e.replace(/([[\]#'@])/g, "'$1");
function Qn(e) {
	let t = [], n = 0, r = "";
	for (let i = 0; i < e.length; i++) {
		let a = e[i];
		if (a === "'" && i + 1 < e.length) {
			r += a + e[i + 1], i++;
			continue;
		}
		if (a === "[" ? n++ : a === "]" && n--, a === "," && n === 0) {
			t.push(r), r = "";
			continue;
		}
		r += a;
	}
	return t.push(r), t.map((e) => e.trimStart().startsWith("[") ? e.trim() : e).filter((e, t, n) => e !== "" || n.length === 1);
}
var $n = (e) => e.startsWith("[") && e.endsWith("]") && !/\]\s*:\s*\[/.test(e) ? e.slice(1, -1) : e;
function er(e) {
	let t = String(e ?? ""), n = "data", r = null, i = (e) => {
		let t = /^\[([\s\S]+?)\]\s*:\s*\[([\s\S]+?)\]$/.exec(e);
		if (t) return [Yn(t[1]), Yn(t[2])];
		let n = $n(e);
		return n === "" ? null : [Yn(n), Yn(n)];
	};
	if (t === "") return {
		rows: n,
		cols: r
	};
	let a = Qn(t).map($n), o = 0;
	for (let e of a) {
		if (e.startsWith("#")) {
			let t = e.slice(1).toLowerCase().replace(/\s+/g, " "), r = {
				all: "all",
				data: "data",
				headers: "headers",
				totals: "totals",
				"this row": "this"
			};
			if (!r[t]) return null;
			if (o && n !== r[t]) {
				let e = /* @__PURE__ */ new Set([n, r[t]]);
				if (e.has("headers") && e.has("data")) n = "headersData";
				else if (e.has("data") && e.has("totals")) n = "dataTotals";
				else return null;
			} else n = r[t];
			o++;
			continue;
		}
		if (e.startsWith("@")) {
			n = "this";
			let t = e.slice(1);
			if (t) {
				let e = i(t);
				if (!e) return null;
				r = e;
			}
			continue;
		}
		let t = i(e);
		if (!t || r) return null;
		r = t;
	}
	return {
		rows: n,
		cols: r
	};
}
function tr({ rows: e, cols: t }) {
	let n = t ? t[0] === t[1] ? ((e) => Xn(e) ? `[${Zn(e)}]` : Zn(e))(t[0]) : `[${Zn(t[0])}]:[${Zn(t[1])}]` : "";
	if (e === "this") return t ? `@${n}` : "@";
	if (e === "data") return t ? n : "";
	let r = {
		all: "[#All]",
		headers: "[#Headers]",
		totals: "[#Totals]",
		headersData: "[#Headers],[#Data]",
		dataTotals: "[#Data],[#Totals]"
	}[e];
	return t ? `${r},[${Zn(t[0])}]${t[0] === t[1] ? "" : `:[${Zn(t[1])}]`}` : r.startsWith("[") && !r.includes(",") ? r.slice(1, -1) : r;
}
function nr(e, t) {
	let n = t.toLowerCase(), r = e.findIndex((e) => e.toLowerCase() === n);
	if (r >= 0) return r;
	let i = n.trim();
	if (!i) return -1;
	let a = -1;
	for (let t = 0; t < e.length; t++) if (e[t].trim().toLowerCase() === i) {
		if (a >= 0) return -1;
		a = t;
	}
	return a;
}
function rr(e, t) {
	let n = new Map(e.flatMap((e, n) => e === t[n] ? [] : [[e.toLowerCase(), t[n]]]));
	if (!n.size) return n;
	let r = /* @__PURE__ */ new Map();
	for (let t of e) {
		let e = t.trim().toLowerCase();
		r.set(e, (r.get(e) || 0) + 1);
	}
	n.aliases = /* @__PURE__ */ new Map();
	for (let [e, t] of n) {
		let i = e.trim();
		i && r.get(i) === 1 && n.aliases.set(i, t);
	}
	return n;
}
function ir(e, t, n, r) {
	let i = er(n);
	if (!i) return { error: "#REF!" };
	let a = Jn(e), o, s;
	switch (i.rows) {
		case "all":
			o = e.range.r1, s = e.range.r2;
			break;
		case "headers":
			if (a.header == null) return { error: "#REF!" };
			o = s = a.header;
			break;
		case "totals":
			if (a.totals == null) return { error: "#REF!" };
			o = s = a.totals;
			break;
		case "headersData":
			o = a.header ?? a.dataStart, s = a.dataEnd;
			break;
		case "dataTotals":
			o = a.dataStart, s = e.range.r2;
			break;
		case "this":
			if (!r || r.r < a.dataStart || r.r > a.dataEnd || a.empty) return { error: "#VALUE!" };
			o = s = r.r;
			break;
		default: o = a.dataStart, s = a.dataEnd;
	}
	let c = e.range.c1, l = e.range.c2;
	if (i.cols) {
		let n = (e) => nr(t, e), r = n(i.cols[0]), a = n(i.cols[1]);
		if (r < 0 || a < 0) return { error: "#REF!" };
		c = e.range.c1 + Math.min(r, a), l = e.range.c1 + Math.max(r, a);
	}
	return {
		r1: o,
		c1: c,
		r2: s,
		c2: l
	};
}
function ar(e, n, a = !1) {
	let o;
	try {
		o = t(e);
	} catch {
		return e;
	}
	let s = a ? new Map(i(e, o).map((e) => [e.start, e])) : null, c = new Set(r(e, o).map((e) => e.start)), l = "", u = 0;
	for (let t of o) {
		let r = s?.get(t.start);
		if (!c.has(t.start) && !r) continue;
		let i = n(r ? t.value : t.table, r ? "" : t.spec, r || t);
		i != null && (l += e.slice(u, t.start) + i, u = t.end);
	}
	return l + e.slice(u);
}
function or(e, n = []) {
	if (!e || !e.includes("[") && !n.length) return !1;
	try {
		let a = t(e);
		if (r(e, a).length) return !0;
		let o = new Set(n.map((e) => e.toUpperCase()));
		return a.some((e) => e.type === "name" && o.has(e.value)) ? i(e, a).some((e) => o.has(e.value)) : !1;
	} catch {
		return !1;
	}
}
function sr(e, t, n, r = !0) {
	return !e || !e.toLowerCase().includes(t.toLowerCase()) ? e : ar(e, (e, r, i) => !e || e.toLowerCase() !== t.toLowerCase() ? null : i.type === "name" ? /^(TRUE|FALSE)$/i.test(n) || i.locals?.has(n.toUpperCase()) ? `${n}[#Data]` : n : `${n}[${r}]`, r);
}
function cr(e, t, n, r = null) {
	return !e || !e.includes("[") ? e : ar(e, (e, i) => {
		let a = e || r;
		if (!a || a.toLowerCase() !== t.toLowerCase()) return null;
		let o = er(i);
		if (!o?.cols) return null;
		let s = o.cols.map((e) => n.get(e.toLowerCase()) ?? n.aliases?.get(e.trim().toLowerCase()) ?? e);
		return s[0] === o.cols[0] && s[1] === o.cols[1] ? null : `${e || ""}[${tr({
			rows: o.rows,
			cols: s
		})}]`;
	});
}
function lr(e, t, r = null, i = []) {
	let a = new Set(i.map((e) => e.toUpperCase()));
	return ar(e, (e, i, o) => {
		if (o.type === "name" && !a.has(e) || r && !r(e, i)) return null;
		let s = t(e, i);
		if (!s) return "#REF!";
		let c = (e) => `${s.relativeRows ? "" : "$"}${e + 1}`, l = `$${n(s.c1)}${c(s.r1)}`, u = `$${n(s.c2)}${c(s.r2)}`, d = l === u ? l : `${l}:${u}`;
		return s.sheet ? `${/^[A-Za-z_][\w.]*$/.test(s.sheet) ? s.sheet : `'${s.sheet.replace(/'/g, "''")}'`}!${d}` : d;
	}, a.size > 0);
}
//#endregion
export { ut as $, xn as A, Wt as B, wn as C, I as Ct, hn as D, T as Dt, Sn as E, S as Et, rn as F, xt as G, J as H, Qt as I, wt as J, yt as K, sn as L, Nn as M, Zt as N, Tn as O, x as Ot, Z as P, Et as Q, Xt as R, Cn as S, j as St, Pn as T, w as Tt, gt as U, q as V, bt as W, mt as X, Tt as Y, vt as Z, Fn as _, z as _t, Un as a, We as at, Ln as b, re as bt, sr as c, G as ct, rr as d, Ce as dt, ft as et, lr as f, Se as ft, qn as g, B as gt, Hn as h, ie as ht, ar as i, Ze as it, jn as j, bn as k, tr as l, be as lt, Bn as m, ae as mt, Wn as n, $e as nt, er as o, Ge as ot, Jn as p, ge as pt, ht as q, or as r, Xe as rt, cr as s, ye as st, Vn as t, Qe as tt, ir as u, Ee as ut, In as v, F as vt, _n as w, C as wt, gn as x, O as xt, Rn as y, R as yt, zt as z };
