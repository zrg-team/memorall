import { h as e, p as t } from "./format-7BXKyAOf.js";
import { g as n } from "./xlfn-DxN2MbLH.js";
//#region src/core/native-icons.js
var r = "#61b779", i = "#ffcf69", a = "#f87983", o = "#a3a3a3", s = (e) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16">${e}</svg>`)}`, c = (e) => `<defs><linearGradient id="g" x2="0.8" y2="1"><stop stop-color="white"/><stop offset="0.45" stop-color="${e}"/><stop offset="1" stop-color="${e}"/></linearGradient></defs>`, l = (e, t = "", n = "#666") => `${c(e)}<circle cx="8" cy="8" r="6.2" fill="url(#g)" stroke="${n}" stroke-width="0.8"/>${t}`, u = (e, t) => `${c(t)}<path transform="rotate(${e} 8 8)" d="M8 1 1 8h4v7h6V8h4Z" fill="url(#g)" stroke="#666" stroke-width="0.65" stroke-linejoin="round"/>`, d = (e) => `${c(e)}<path d="M4 2v12" stroke="#777" stroke-width="1.4"/><path d="M4 2q3-1 5 1t4 0v7q-2 1-4-1T4 9Z" fill="url(#g)" stroke="#777" stroke-width="0.6"/>`, f = (e, t, n) => {
	let r = [
		"M4 4l8 8M12 4l-8 8",
		"M8 3v6M8 12v1",
		"M3 8l3 4 7-9"
	][e];
	return (n ? l(t) : "") + `<path d="${r}" fill="none" stroke="${n ? "#fff" : t}" stroke-width="${n ? 1.6 : 2.4}" stroke-linecap="round" stroke-linejoin="round"/>`;
}, p = (e, t) => Array.from({ length: t }, (n, r) => {
	let i = t === 4 ? 2.7 : 2.2, a = 1 + 14 / t * r, o = (r + 1) * 12 / t;
	return `<rect x="${a}" y="${14 - o}" width="${i}" height="${o}" fill="${r < e ? "#326789" : "#e8e8e8"}" stroke="#989898" stroke-width="0.5"/>`;
}).join(""), m = (e) => "<circle cx=\"8\" cy=\"8\" r=\"6\" fill=\"white\" stroke=\"#555\"/>" + (e === 4 ? "<circle cx=\"8\" cy=\"8\" r=\"5.5\"/>" : e ? `<path d="M8 8V2.5A5.5 5.5 0 ${+(e === 3)} 1 ${[
	0,
	13.5,
	8,
	2.5
][e]} ${[
	0,
	8,
	13.5,
	8
][e]}Z"/>` : ""), h = Object.create(null), g = (e, t, n, r) => {
	h[e] = {
		label: t,
		count: n.length,
		images: n.map(s),
		symbols: r
	};
};
for (let [e, t] of [
	[3, [
		180,
		90,
		0
	]],
	[4, [
		180,
		135,
		45,
		0
	]],
	[5, [
		180,
		135,
		90,
		45,
		0
	]]
]) for (let n of [!1, !0]) g(`${e}Arrows${n ? "Gray" : ""}`, `${e} arrows${n ? " (gray)" : ""}`, t.map((t, s) => u(t, n ? o : s === 0 ? a : s === e - 1 ? r : i)), t.map((e) => ({
	180: "↓",
	135: "↘",
	90: "→",
	45: "↗",
	0: "↑"
})[e]));
g("3Flags", "3 flags", [
	a,
	i,
	r
].map(d), [
	"⚑",
	"⚑",
	"⚑"
]), g("3TrafficLights1", "3 traffic lights", [
	a,
	i,
	r
].map((e) => l(e)), [
	"●",
	"●",
	"●"
]), g("3TrafficLights2", "3 traffic lights (rimmed)", [
	a,
	i,
	r
].map((e) => `<rect x="2" y="1" width="12" height="14" rx="2" fill="#222"/>${c(e)}<circle cx="8" cy="8" r="4.3" fill="url(#g)"/>`), [
	"●",
	"●",
	"●"
]), g("3Signs", "3 signs", [
	`${c(a)}<path d="M8 1 15 8 8 15 1 8Z" fill="url(#g)" stroke="#b05a60"/>`,
	`${c(i)}<path d="M8 1 15 14H1Z" fill="url(#g)" stroke="#b79548"/>`,
	l(r)
], [
	"◆",
	"▲",
	"●"
]);
for (let e of [!0, !1]) g(`3Symbols${e ? "" : "2"}`, `3 symbols${e ? " (circled)" : ""}`, [
	a,
	i,
	r
].map((t, n) => f(n, t, e)), [
	"✕",
	"!",
	"✓"
]);
g("4RedToBlack", "4 red to black", [
	"#222222",
	"#a9a9a9",
	"#ed8392",
	"#ed1643"
].map((e) => l(e)), [
	"●",
	"●",
	"●",
	"●"
]), g("4TrafficLights", "4 traffic lights", [
	"#222222",
	a,
	i,
	r
].map((e) => l(e)), [
	"●",
	"●",
	"●",
	"●"
]);
for (let e of [4, 5]) g(`${e}Rating`, `${e} ratings`, Array.from({ length: e }, (t, n) => p(n, e - 1)), Array.from({ length: e }, (t, n) => `${n}/${e - 1}`));
g("5Quarters", "5 quarters", [
	0,
	1,
	2,
	3,
	4
].map(m), [
	"○",
	"◔",
	"◑",
	"◕",
	"●"
]), g("3Stars", "3 stars", [
	0,
	1,
	2
].map((e) => `<defs><clipPath id="half"><rect width="8" height="16"/></clipPath></defs><path id="star" d="m8 1 2 4.5 5 .5-3.8 3.5 1 5-4.2-2.6L3.8 14l1-4.5L1 6l5-.5Z" fill="${e === 2 ? "#ffcc53" : "#e0e0e0"}" stroke="#9e936f" stroke-width="0.7"/>${e === 1 ? "<path d=\"m8 1 2 4.5 5 .5-3.8 3.5 1 5-4.2-2.6L3.8 14l1-4.5L1 6l5-.5Z\" fill=\"#ffcc53\" stroke=\"#9e936f\" stroke-width=\"0.7\" clip-path=\"url(#half)\"/>" : ""}`), [
	"☆",
	"◐",
	"★"
]), g("3Triangles", "3 triangles", [
	`<path d="M2 5h12l-6 7Z" fill="${a}" stroke="#b05a60"/>`,
	`<path d="M2 8h12" stroke="${i}" stroke-width="3"/>`,
	`<path d="m2 11 6-7 6 7Z" fill="${r}" stroke="#4d9060"/>`
], [
	"▼",
	"−",
	"▲"
]), g("5Boxes", "5 boxes", [
	0,
	1,
	2,
	3,
	4
].map((e) => [
	[1, 9],
	[9, 9],
	[1, 1],
	[9, 1]
].map(([t, n], r) => `<rect x="${t}" y="${n}" width="6" height="6" fill="${r < e ? "#638ba4" : "#e5e5e5"}" stroke="#c0c0c0" stroke-width="0.5"/>`).join("")), [
	"0/4",
	"1/4",
	"2/4",
	"3/4",
	"4/4"
]);
for (let e of [
	"3Stars",
	"3Triangles",
	"5Boxes"
]) h[e].extended = !0;
var _ = Object.freeze(h), v = (e) => _[e.iconSet]?.count;
function y(e, t) {
	let n = e.iconCustom ? e[`icon${t}Set`] : e.iconSet, r = e.iconCustom ? e[`icon${t}Id`] : e.iconReverse ? v(e) - 1 - t : t;
	if (n === "NoIcons" && r === 0) return {
		icon: "",
		iconImage: null
	};
	let i = _[n];
	return i && Number.isInteger(r) && r >= 0 && r < i.count ? {
		icon: i.symbols[r],
		iconImage: i.images[r]
	} : null;
}
function ee(e, t, n) {
	let r = _[e.iconSet];
	if (!r || typeof t != "number" || !Number.isFinite(t) || !n || n.some((e) => typeof e != "number")) return null;
	let i = -1;
	for (let r = v(e) - 1; r >= 0; r--) {
		let a = n[r];
		if (Number.isNaN(a) || (e[`iconThreshold${r}Gte`] === !1 ? t > a : t >= a)) {
			i = r;
			break;
		}
	}
	if (i < 0) return {
		icon: "",
		iconImage: null,
		iconOnly: !!e.iconOnly
	};
	let a = y(e, i);
	return a ? {
		...a,
		iconIndex: e.iconReverse && !e.iconCustom ? r.count - 1 - i : i,
		iconOnly: !!e.iconOnly
	} : null;
}
//#endregion
//#region src/core/data-bar.js
var b = (e) => Math.max(0, Math.min(1, e)), x = (e, t) => /^#[0-9a-f]{6}$/i.test(e || "") ? e : t;
function S(e, t, n) {
	if (t === n) return e === t ? .5 : e < t ? 0 : 1;
	if (e < Math.min(t, n)) return t < n ? 0 : 1;
	if (e > Math.max(t, n)) return +(t < n);
	let r = n - t;
	return Number.isFinite(r) ? b((e - t) / r) : .5;
}
function te(e, t, n, r, i, a = !1) {
	if (![
		t,
		n,
		r
	].every((e) => typeof e == "number" && Number.isFinite(e))) return null;
	let o = Math.min(n, r), s = Math.max(n, r), c = (e.barMinLength ?? 10) / 100, l = (e.barMaxLength ?? 90) / 100, u = e.barAxisPosition || "automatic", d = Math.max(o, Math.min(s, t)), f = 0, p, m = !1;
	if (u === "none") p = c + S(t, n, r) * (l - c);
	else if (u === "automatic" && o > 0) p = c + S(t, o, s) * (l - c);
	else if (u === "automatic" && s < 0) f = 1, m = !0, p = c + S(-t, -s, -o) * (l - c);
	else {
		let e = Math.max(Math.abs(o), Math.abs(s)), n = s - o, r = e ? u === "middle" ? Math.abs(d) / (2 * e) : Number.isFinite(n) ? Math.abs(d) / n : S(t, s, s) : t === 0 ? 0 : .5;
		f = u === "middle" || !e ? .5 : o >= 0 ? 0 : (1 - l + c) / 2 + -o / n * (l - c), p = c / 2 + r * (l - c), m = (e ? d : t) < 0;
	}
	p = b(p);
	let h = m ? f - p : f;
	(e.barDirection === "rightToLeft" || (e.barDirection == null || e.barDirection === "context") && a) && (h = 1 - h - p, f = 1 - f, m = !m);
	let g = t < 0, _ = g && !e.barNegativeColorSame ? x(e.barNegativeColor, "#ff0000") : i, v = x(e.barBorderColor, i);
	return {
		bar: p,
		barStart: b(h),
		barReverse: m,
		barColor: _,
		barNative: !0,
		barFullHeight: !0,
		barGradient: e.barGradient !== !1,
		...e.barBorder ? { barBorderColor: g && e.barNegativeBorderColorSame === !1 ? x(e.barNegativeBorderColor, "#ff0000") : v } : {},
		...u !== "none" && f > 0 && f < 1 ? {
			barAxis: f,
			barAxisColor: x(e.barAxisColor, "#000000")
		} : {},
		...e.barOnly ? { barOnly: !0 } : {}
	};
}
//#endregion
//#region src/core/condformat.js
var C = 864e5, w = 25569, T = (e) => {
	let t = new Date(Math.round((e - w) * C));
	return {
		y: t.getUTCFullYear(),
		m: t.getUTCMonth() + 1
	};
}, E = (e) => e - (e % 7 + 5) % 7, ne = [
	{
		value: "today",
		label: "Today",
		test: (e, t) => e === t
	},
	{
		value: "yesterday",
		label: "Yesterday",
		test: (e, t) => e === t - 1
	},
	{
		value: "tomorrow",
		label: "Tomorrow",
		test: (e, t) => e === t + 1
	},
	{
		value: "last7",
		label: "In the last 7 days",
		test: (e, t) => e <= t && e > t - 7
	},
	{
		value: "next7",
		label: "In the next 7 days",
		test: (e, t) => e >= t && e < t + 7
	},
	{
		value: "thisWeek",
		label: "This week",
		test: (e, t) => e >= E(t) && e < E(t) + 7
	},
	{
		value: "lastWeek",
		label: "Last week",
		test: (e, t) => e >= E(t) - 7 && e < E(t)
	},
	{
		value: "thisMonth",
		label: "This month",
		test: (e, t) => {
			let n = T(e), r = T(t);
			return n.y === r.y && n.m === r.m;
		}
	},
	{
		value: "lastMonth",
		label: "Last month",
		test: (e, t) => {
			let n = T(e), r = T(t);
			return r.m === 1 ? n.y === r.y - 1 && n.m === 12 : n.y === r.y && n.m === r.m - 1;
		}
	},
	{
		value: "thisYear",
		label: "This year",
		test: (e, t) => T(e).y === T(t).y
	},
	{
		value: "past",
		label: "In the past",
		test: (e, t) => e < t
	},
	{
		value: "future",
		label: "In the future",
		test: (e, t) => e > t
	}
];
function D(e = /* @__PURE__ */ new Date()) {
	return Math.floor(Date.UTC(e.getFullYear(), e.getMonth(), e.getDate()) / C) + w;
}
var O = Object.assign(Object.create(null), {
	arrows: {
		label: "Arrows",
		glyphs: [
			"▲",
			"▶",
			"▼"
		],
		colors: [
			"#1baf7a",
			"#eda100",
			"#c22a2a"
		]
	},
	traffic: {
		label: "Traffic lights",
		glyphs: [
			"●",
			"●",
			"●"
		],
		colors: [
			"#1baf7a",
			"#eda100",
			"#c22a2a"
		]
	},
	flags: {
		label: "Flags",
		glyphs: [
			"⚑",
			"⚑",
			"⚑"
		],
		colors: [
			"#1baf7a",
			"#eda100",
			"#c22a2a"
		]
	},
	stars: {
		label: "Stars",
		glyphs: [
			"★★★",
			"★★☆",
			"★☆☆"
		],
		colors: [
			"#eda100",
			"#eda100",
			"#eda100"
		]
	},
	checks: {
		label: "Checks",
		glyphs: [
			"✔",
			"!",
			"✖"
		],
		colors: [
			"#1baf7a",
			"#eda100",
			"#c22a2a"
		]
	}
});
function re(e, t, r, i) {
	if (typeof t != "number" || !Number.isFinite(t)) return null;
	let a = O[e.set] || O.arrows, o = e.lo ?? 33, s = e.hi ?? 67, c = i - r, l = Math.max(Math.abs(r), Math.abs(i)), u = Number.isFinite(c) ? (t - r) / c : (t / l - r / l) / (i / l - r / l), d = i === r ? 100 : Number.isFinite(c) && Math.abs(u) < n ? (t - r) * 100 / c : u * 100, f = d >= s ? 0 : d >= o ? 1 : 2;
	return {
		icon: a.glyphs[f],
		iconColor: a.colors[f],
		iconOnly: !!e.iconOnly
	};
}
var k = "#8fb8ff";
function A(e) {
	return /^#[0-9a-f]{6}$/i.test(e?.barColor || "") ? e.barColor : k;
}
function ie(e, t, n, r, i = !1) {
	if (typeof t != "number" || !Number.isFinite(t)) return null;
	if (e.barMode === "extended") return te(e, t, n, r, A(e), i);
	if (e.barMode === "legacy") {
		if (![n, r].every((e) => typeof e == "number" && Number.isFinite(e))) return null;
		let i = S(t, n, r), a = (e.barMinLength ?? 10) / 100;
		return {
			bar: a + i * ((e.barMaxLength ?? 90) / 100 - a),
			barColor: A(e),
			barGradient: !0,
			barFullHeight: !0,
			...e.barOnly ? { barOnly: !0 } : {}
		};
	}
	let a = Number.isFinite(e.barMin) ? e.barMin : n >= 0 ? 0 : n, o = Math.max(Number.isFinite(e.barMax) ? e.barMax : r, a), s = o - a, c = Math.max(Math.abs(a), Math.abs(o)), l = s > 0 ? Number.isFinite(s) ? (t - a) / s : (t / c - a / c) / (o / c - a / c) : 1;
	return {
		bar: Math.max(0, Math.min(1, l)),
		barColor: A(e),
		...e.barFullHeight ? { barFullHeight: !0 } : {},
		...e.barOnly ? { barOnly: !0 } : {}
	};
}
function ae(e, t, n = null) {
	let r = n ?? t - e.range.r1;
	if (r < 0) return null;
	let i = e.header !== !1;
	if (i && r === 0) return {
		bg: e.headerColor || e.color1 || "#e0ecff",
		bold: !0
	};
	let a = (r - +!!i) % 2 == 0 ? e.color1 : e.color2;
	return a ? { bg: a } : null;
}
function j(e) {
	return e == null || e === "" || typeof e == "object" ? null : typeof e == "string" ? `s:${e.trim().toLowerCase()}` : `${typeof e}:${e}`;
}
var M = "[\\x09-\\x0d \xA0  - \u2028\u2029  　﻿]", N = `^${M}*[-+]?(?:[0-9]+\\.?[0-9]*|\\.[0-9]+)(?:[eE][-+]?[0-9]+)?${M}*$`, oe = new RegExp(N);
function P(e) {
	if (typeof e != "string" || !oe.test(e)) return null;
	let t = Number(e);
	return Number.isFinite(t) ? t : null;
}
function F(e) {
	return typeof e == "number" ? e : P(e);
}
var I = (e) => typeof e == "object" && !!e;
function L(t) {
	return I(t) ? String(t.error ?? "") : t == null ? "" : typeof t == "boolean" ? t ? "TRUE" : "FALSE" : typeof t == "number" ? e(t) : String(t);
}
var se = /* @__PURE__ */ new Set([
	"empty",
	"notEmpty",
	"contains",
	"notContains",
	"beginsWith",
	"endsWith",
	"eq",
	"neq",
	"formula"
]);
function ce(e, t, n = {}) {
	let r = e.type;
	if ((r === "dup" || r === "unique") && e.duplicateRange != null) return t != null && (r === "dup" ? n.nativeCount > 1 : n.nativeCount === 1);
	if (I(t) && !se.has(r)) return !1;
	if (r === "empty") return t == null || t === "";
	if (r === "notEmpty") return t != null && t !== "";
	if (r === "formula") {
		let e = n.formulaResult;
		return e === !0 || typeof e == "number" && e !== 0 || typeof e == "string" && e.trim().toUpperCase() === "TRUE";
	}
	if (r === "date") {
		let r = F(t);
		if (r === null) return !1;
		let i = ne.find((t) => t.value === e.value);
		return !!i && i.test(Math.floor(r), n.today ?? D());
	}
	if (r === "dup" || r === "unique") {
		let e = j(t);
		if (e == null) return !1;
		let i = n.counts?.get(e) || 0;
		return r === "dup" ? i > 1 : i === 1;
	}
	if (r === "top" || r === "bottom") {
		let i = Math.trunc(F(e.value) ?? 0), a = F(t), o = n.numbers || [];
		return a === null || i < 1 || !o.length ? !1 : r === "top" ? a >= o[Math.min(i, o.length) - 1] : a <= o[Math.max(0, o.length - Math.min(i, o.length))];
	}
	if (r === "contains" || r === "notContains" || r === "beginsWith" || r === "endsWith") {
		let n = L(t).toLowerCase(), i = String(e.value ?? "").toLowerCase();
		if (!i) return !1;
		if (r === "beginsWith") return n.startsWith(i);
		if (r === "endsWith") return n.endsWith(i);
		let a = n.includes(i);
		return r === "contains" ? a : !a;
	}
	if (r === "eq" || r === "neq") {
		let n = F(t), i = F(e.value), a;
		return a = n !== null && i !== null ? n === i : L(t).toLowerCase() === String(e.value ?? "").toLowerCase() && t != null, r === "eq" ? a : !a;
	}
	let i = F(t);
	if (i === null) return !1;
	let a = F(e.value);
	if (r === "between") {
		let t = F(e.value2);
		return a === null || t === null ? !1 : i >= Math.min(a, t) && i <= Math.max(a, t);
	}
	if (a === null) return !1;
	switch (r) {
		case "gt": return i > a;
		case "gte": return i >= a;
		case "lt": return i < a;
		case "lte": return i <= a;
		default: return !1;
	}
}
function R(e) {
	let t = String(e || "").replace("#", ""), n = t.length === 3 ? t.split("").map((e) => e + e).join("") : t.padEnd(6, "0").slice(0, 6), r = parseInt(n, 16);
	return [
		r >> 16 & 255,
		r >> 8 & 255,
		r & 255
	];
}
function z(e) {
	let t = (e, t) => /^#(?:[0-9a-f]{3}|[0-9a-f]{6})$/i.test(e || "") ? `#${R(e).map((e) => e.toString(16).padStart(2, "0")).join("")}` : t;
	return [
		t(e.from, "#ffffff"),
		...e.mid ? [t(e.mid, "#fef3c7")] : [],
		t(e.to, "#4a8dff")
	];
}
function B(e, t) {
	let n = t - e;
	return Number.isFinite(n) ? e + n / 2 : e / 2 + t / 2;
}
function le(e, t, n, r, i = null) {
	if (typeof t != "number" || !Number.isFinite(t)) return null;
	let a = z(e), o = a[0], s = a.at(-1), c = a.length === 3 ? a[1] : null, [l, u, d] = i || [
		n,
		B(n, r),
		r
	];
	if (![
		l,
		d,
		...e.mid ? [u] : []
	].every(Number.isFinite)) return null;
	if (e.mid ? [l, u, d] = [
		l,
		u,
		d
	].sort((e, t) => e - t) : d < l && ([l, d] = [d, l]), t >= d) return s;
	if (t <= l) return o;
	let f = (e, t, n) => {
		let r = R(e), i = R(t);
		return `#${r.map((e, t) => (e + Math.trunc((i[t] - e) * Math.max(0, Math.min(1, n)))).toString(16).padStart(2, "0")).join("")}`;
	};
	return e.mid ? t < u ? f(o, c, (t - l) / (u - l)) : f(c, s, (t - u) / (d - u)) : f(o, s, (t - l) / (d - l));
}
//#endregion
//#region src/core/validation.js
var V = Object.freeze({
	equal: "=",
	notEqual: "<>",
	greaterThan: ">",
	lessThan: "<",
	greaterThanOrEqual: ">=",
	lessThanOrEqual: "<="
});
function H(e, t) {
	let { min: n, max: r } = t, i = t.operator || "between", a = (e) => (typeof e == "number" || typeof e == "string" && e.trim()) && Number.isFinite(Number(e));
	if (i !== "between" && (!a(n) || i === "notBetween" && !a(r))) return !1;
	switch (i) {
		case "between": return (n == null || e >= n) && (r == null || e <= r);
		case "notBetween": return n != null && r != null && (e < n || e > r);
		case "equal": return n != null && e === Number(n);
		case "notEqual": return n != null && e !== Number(n);
		case "greaterThan": return n != null && e > n;
		case "lessThan": return n != null && e < n;
		case "greaterThanOrEqual": return n != null && e >= n;
		case "lessThanOrEqual": return n != null && e <= n;
		default: return !1;
	}
}
function U(e, t) {
	let n = (e) => (typeof e == "number" || typeof e == "string" && e.trim()) && Number.isFinite(Number(e)) ? Number(e) : null, r = n(e.min), i = n(e.max), a = e.operator || "between";
	if (a === "between" || a === "notBetween") {
		if (a === "notBetween" && (r == null || i == null)) return "FALSE()";
		let e = [r == null ? "" : `${t}>=${r}`, i == null ? "" : `${t}<=${i}`].filter(Boolean), n = e.length ? `AND(${e.join(",")})` : "TRUE()";
		return a === "notBetween" ? `NOT(${n})` : n;
	}
	return r != null && Object.hasOwn(V, a) ? `${t}${V[a]}${r}` : "FALSE()";
}
function ue(e) {
	return String(e ?? "").trim().replace(/^=\s*/, "");
}
var W = [
	["#e3edfd", "Blue"],
	["#e2f6ea", "Green"],
	["#fff3c4", "Yellow"],
	["#fde3e0", "Red"],
	["#efe4fb", "Purple"],
	["#ffe8d1", "Orange"],
	["#dcf4f6", "Teal"],
	["#ececea", "Gray"]
], G = "#1a1a1a";
function de(e, t, n, r = null) {
	if (!e || e.type !== "list" || !e.chips) return null;
	let i = String(t ?? "").trim().toLowerCase();
	if (!i) return null;
	let a = r == null ? [i] : [i, String(r).trim().toLowerCase()], o = Object.entries(e.colors || {}).find(([e]) => a.includes(e.trim().toLowerCase()));
	if (o && /^#[0-9a-f]{6}$/i.test(o[1])) return {
		bg: o[1].toLowerCase(),
		color: G
	};
	let s = typeof n == "number" ? n : (n || []).findIndex((e) => String(e).trim().toLowerCase() === i);
	return {
		bg: W[(s < 0 ? 0 : s) % W.length][0],
		color: G
	};
}
function K(e) {
	if (Array.isArray(e)) return e.filter((e) => e != null && e !== "" && [
		"string",
		"number",
		"boolean"
	].includes(typeof e)).map((e) => typeof e == "boolean" ? e ? "TRUE" : "FALSE" : String(e));
	let t = String(e ?? ""), n = [], r = "", i = "", a = !1, o = !1, s = !1, c = () => {
		let e = o ? r + i.trim() : r.trim();
		e !== "" && n.push(e), r = i = "", a = o = s = !1;
	};
	for (let e = 0; e < t.length; e++) {
		let n = t[e];
		if (a) n === "\"" ? t[e + 1] === "\"" ? (r += "\"", e++) : a = !1 : r += n;
		else if (n === "\"" && !s) a = o = s = !0;
		else if (n === "," || n === "\n") c();
		else if (n === "\r" || !s && (n === " " || n === "	")) continue;
		else s = !0, o ? i += n : r += n;
	}
	return c(), n;
}
var q = "\\$?[A-Za-z]{1,3}\\$?\\d+", J = `${q}:${q}|\\$?[A-Za-z]{1,3}:\\$?[A-Za-z]{1,3}|\\$?\\d+:\\$?\\d+|${q}#`, fe = RegExp(`^(?:(?:'(?:[^']|'')+'|[A-Za-z_][\\w.]*)!(?:${q}|${J})|${J})$`);
function Y(e) {
	if (Array.isArray(e)) return !1;
	let t = String(e ?? "").trim();
	return t.startsWith("=") || fe.test(t) || /^[A-Za-z_][\w.]*\[.*\]$/.test(t);
}
function pe(e, t, { typed: n = !1 } = {}) {
	if (e.type !== "list") return [];
	let r = Q(e, t);
	return (n ? r.typed : r.options).slice();
}
function me(e, t, n) {
	return e.type === "list" ? Q(e, t).index.get(String(n ?? "").trim().toLowerCase()) ?? -1 : -1;
}
var X = /* @__PURE__ */ new WeakMap(), Z = /* @__PURE__ */ new Map();
function Q(e, t) {
	if (Array.isArray(e.source) || Y(e.source)) {
		let n = Array.isArray(e.source) ? e.source : t?.(e.source);
		if (!n) return $([]);
		let r = X.get(n);
		return r || (r = $(n), X.set(n, r)), r;
	}
	let n = String(e.source ?? ""), r = Z.get(n);
	return r || (Z.size >= 200 && Z.clear(), r = $(K(n)), Z.set(n, r)), r;
}
function $(e) {
	let t = [], n = [], r = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set(), o = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Map();
	for (let c of e) {
		if (c == null || c === "" || typeof c == "object") continue;
		let e = typeof c == "boolean" ? c ? "TRUE" : "FALSE" : String(c);
		if (!r.has(e)) {
			r.add(e);
			let n = t.push(e) - 1;
			a.add(e.toLowerCase());
			let i = e.trim().toLowerCase();
			s.has(i) || s.set(i, n);
			let c = P(e);
			c != null && o.add(c);
		}
		let l = `${typeof c}:${e}`;
		i.has(l) || (i.add(l), n.push(c));
	}
	return {
		options: t,
		typed: n,
		lower: a,
		numbers: o,
		index: s
	};
}
function he(e) {
	let t = Array.isArray(e.source) ? "" : String(e.source ?? "").trim();
	return Y(t) ? `This dropdown has no values to pick: its source ${t} is empty or no longer exists` : "This dropdown has no values to pick. Add some under Data validation in the cell menu";
}
function ge(e, n, r, i) {
	if (e.type === "any") return { ok: !0 };
	if (n == null || n === "") return e.allowBlank === !1 ? {
		ok: !1,
		message: e.message || "This cell cannot be empty"
	} : { ok: !0 };
	if (typeof n == "object" && n) return { ok: !0 };
	switch (e.type) {
		case "list": {
			let { options: t, lower: i, numbers: a } = Q(e, r);
			if (!t.length) return {
				ok: !1,
				message: e.message || he(e)
			};
			let o = typeof n == "boolean" ? n ? "TRUE" : "FALSE" : String(n), s = P(o);
			return i.has(o.toLowerCase()) || s != null && a.has(s) ? { ok: !0 } : {
				ok: !1,
				message: e.message || `Pick one of: ${t.slice(0, 6).join(", ")}${t.length > 6 ? ", …" : ""}`
			};
		}
		case "number": {
			let t = typeof n == "number" ? n : P(n);
			return t == null || !Number.isFinite(t) ? {
				ok: !1,
				message: e.message || "Enter a number"
			} : e.operator && e.operator !== "between" ? H(t, e) ? { ok: !0 } : {
				ok: !1,
				message: e.message || "This number does not meet the comparison"
			} : e.min != null && t < e.min ? {
				ok: !1,
				message: e.message || `Enter a number of at least ${e.min}`
			} : e.max != null && t > e.max ? {
				ok: !1,
				message: e.message || `Enter a number of at most ${e.max}`
			} : { ok: !0 };
		}
		case "text": {
			let t = [...typeof n == "boolean" ? n ? "TRUE" : "FALSE" : String(n)].length;
			return e.operator && e.operator !== "between" ? H(t, e) ? { ok: !0 } : {
				ok: !1,
				message: e.message || "This text length does not meet the comparison"
			} : e.min != null && t < e.min ? {
				ok: !1,
				message: e.message || `Enter at least ${e.min} character${e.min === 1 ? "" : "s"}`
			} : e.max != null && t > e.max ? {
				ok: !1,
				message: e.message || `Enter at most ${e.max} character${e.max === 1 ? "" : "s"}`
			} : { ok: !0 };
		}
		case "date": return typeof n != "number" || !Number.isFinite(n) || n < 0 ? {
			ok: !1,
			message: e.message || "Enter a date"
		} : e.operator && e.operator !== "between" ? H(n, e) ? { ok: !0 } : {
			ok: !1,
			message: e.message || "This date does not meet the comparison"
		} : e.min != null && n < e.min ? {
			ok: !1,
			message: e.message || `Enter a date on or after ${t(e.min, "iso")}`
		} : e.max != null && n > e.max ? {
			ok: !1,
			message: e.message || `Enter a date on or before ${t(e.max, "iso")}`
		} : { ok: !0 };
		case "whole":
		case "time": return typeof n == "number" && Number.isFinite(n) && (e.type !== "whole" || Number.isInteger(n)) && H(n, e) ? { ok: !0 } : {
			ok: !1,
			message: e.message || (e.type === "whole" ? "Enter a whole number that meets the comparison" : "Enter a time that meets the comparison")
		};
		case "formula": {
			if (!i) return { ok: !0 };
			let t = i(e.source);
			return t === !0 || typeof t == "number" && t !== 0 || typeof t == "string" && t.trim().toUpperCase() === "TRUE" ? { ok: !0 } : {
				ok: !1,
				message: e.message || "This value does not meet the rule"
			};
		}
		case "checkbox": return typeof n == "boolean" ? { ok: !0 } : {
			ok: !1,
			message: "Use the checkbox"
		};
		default: return { ok: !0 };
	}
}
//#endregion
export { _ as C, ee as E, j as S, v as T, ce as _, me as a, z as b, K as c, N as d, M as f, re as g, ie as h, Y as i, U as l, A as m, ge as n, pe as o, ae as p, de as r, ue as s, V as t, k as u, P as v, y as w, B as x, le as y };
