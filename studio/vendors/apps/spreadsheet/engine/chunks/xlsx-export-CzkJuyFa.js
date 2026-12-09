import { G as e, Q as t, V as n, bt as r, dt as i, ft as a, h as o, nt as s, o as c, pt as l, vt as u, wt as d } from "./tables-DrY4hmEu.js";
import { C as f, I as p, M as m, P as h, R as g, _, d as v, h as y, t as b } from "./refs-C5vhAR3V.js";
import { A as x, B as S, D as C, O as w, V as T, c as E, d as D, f as O, g as k, j as A, m as j, o as M, t as N, x as P } from "./format-7BXKyAOf.js";
import { l as ee, n as F } from "./xlfn-DxN2MbLH.js";
import { At as I, Bt as L, Ct as te, D as R, Dt as z, Et as ne, F as re, Ft as B, Gt as ie, Ht as ae, I as oe, It as V, J as se, Lt as ce, M as le, Mt as ue, N as de, Nt as fe, Ot as pe, P as me, Pt as H, Q as he, Rt as ge, S as _e, St as ve, T as U, Tt as ye, Ut as W, Vt as be, Wt as xe, _ as G, _t as Se, an as Ce, at as we, b as Te, bt as Ee, c as De, dt as Oe, f as ke, g as Ae, gt as K, h as je, i as Me, in as Ne, it as Pe, j as Fe, jt as Ie, k as Le, kt as Re, m as ze, mt as Be, n as Ve, nn as He, o as Ue, on as We, p as Ge, s as Ke, st as qe, u as Je, v as Ye, w as Xe, wt as Ze, xt as Qe, yt as $e, z as et, zt as tt } from "./xlsx-scripts-fsf2WjA9.js";
import { _ as nt, g as rt } from "./native-pivots-CsNqmP54.js";
import { C as it, E as at, G as ot, T as st, a as ct, b as lt, f as ut, l as dt, m as ft, p as pt, s as mt, u as ht, v as gt, w as _t, y as vt } from "./native-pivot-commit-BV20z2Yo.js";
import { a as q, i as J, t as yt } from "./xlsx-export-styles-JTrzYxKs.js";
import { C as bt, T as xt, b as St, d as Ct, f as wt, m as Tt, s as Et, v as Dt } from "./validation-BYiGOo7H.js";
import { t as Ot, writeXlsxSheetCustomViews as kt, writeXlsxWorkbookCustomViews as At } from "./xlsx-custom-views-1iyHHztn.js";
import { richValueWriter as jt } from "./xlsx-rich-values-BGrGtpsF.js";
//#region src/core/textfit.js
var Mt;
function Nt(e) {
	return /[^\x00-\x7f]/.test(e) ? typeof Intl.Segmenter == "function" ? (Mt ||= new Intl.Segmenter(void 0, { granularity: "grapheme" }), Array.from(Mt.segment(e), ({ segment: e }) => e)) : Array.from(e) : e;
}
function Pt(e, t, n) {
	let r = e.slice(t, n);
	return typeof r == "string" ? r : r.join("");
}
function Ft(e, t, n, r, i) {
	let a = e.length - t, o = 1, s = 2;
	for (; s < a && r(Pt(e, t, t + s), i ? i[t] : t) <= n;) o = s, s *= 2;
	for (s = Math.min(s, a); o < s;) {
		let a = Math.ceil((o + s) / 2);
		r(Pt(e, t, t + a), i ? i[t] : t) <= n ? o = a : s = a - 1;
	}
	return o;
}
function It(e, t, n, r = null) {
	let i = [], a = (e, t) => {
		i.push(e), r?.(e, t);
	}, o = 0;
	for (let r of String(e ?? "").split("\n")) {
		let e = r.split(/((?:(?![  ])\s)+)/).filter((e) => e !== ""), i = "", s = o, c = o;
		for (let r of e) {
			let e = i + r;
			if (!r.trim()) {
				i = e, c += r.length;
				continue;
			}
			i && n(e, s) > t ? (a(i.replace(/\s+$/, ""), s), i = r, s = c) : i = e;
			let o = Nt(i), l = typeof o == "string" ? null : [0];
			if (l) for (let e of o) l.push(l.at(-1) + e.length);
			let u = 0;
			for (; u < o.length - 1;) {
				let e = Ft(o, u, t, (e, t) => n(e, s + t), l);
				if (u + e === o.length) break;
				a(Pt(o, u, u + e), s + (l ? l[u] : u)), u += e;
			}
			i = Pt(o, u), s += l ? l[u] : u, c += r.length;
		}
		a(i.replace(/\s+$/, ""), s), o += r.length + 1;
	}
	return i;
}
//#endregion
//#region src/core/chart-axis-scale.js
var Lt = (e) => Math.max(-Number.MAX_VALUE, Math.min(Number.MAX_VALUE, e));
function Rt(e, t, n, r) {
	let i = Number.isFinite(n), a = Number.isFinite(r) && (!i || r > n), o = Number.isFinite(e) && Number.isFinite(t), s = i ? n : o ? e : a ? Math.min(0, r) : 0, c = a ? r : o ? t : i ? Math.max(0, n) : 1, l = !o;
	return c <= s && (i && !a ? c = Lt(s + Math.max(Math.abs(s), 1)) : a && !i ? s = Lt(c - Math.max(Math.abs(c), 1)) : !i && !a && (s > 0 ? s = 0 : c < 0 ? c = 0 : (s = 0, c = 1, l = !0))), {
		lo: s,
		hi: c,
		fixedMin: i,
		fixedMax: a,
		fallback: l
	};
}
function zt(e, t, { min: n = null, max: r = null, percent: i = !1 } = {}) {
	let { lo: a, hi: o, fixedMin: s, fixedMax: c } = Rt(e, t, n, r);
	if (i) return [Math.min(0, s ? n : Number.isFinite(e) ? e : 0), Math.max(0, c ? r : Number.isFinite(t) ? t : 0)];
	!s && !c && Number.isFinite(e) && e === t && t <= 0 && (a = e || -1, o = 0), a >= 0 && a <= 5 / 6 * o && (a = 0);
	let l = o / 20 - a / 20;
	return [a === 0 ? 0 : Lt(a - l), o === 0 ? 0 : Lt(o + l)];
}
function Bt(e, t, { min: n = null, max: r = null, step: i = null, ticks: a = 5, numeric: o = !1, percent: s = !1 } = {}) {
	let { lo: c, hi: l, fixedMin: u, fixedMax: d, fallback: f } = Rt(e, t, n, r), p = !u && c >= 0 && c <= 5 / 6 * l, m = !d && l <= 0 && l >= 5 / 6 * c, h = f || s ? 0 : (m ? 0 : l / 20) - (p ? 0 : c / 20), g = c, _ = l, v = c, y = l;
	s ? (u || (g = v = Math.min(0, c)), d || (_ = y = Math.max(0, l))) : c >= 0 ? (u || (g = p ? v = 0 : o ? Lt(c - h) : v = Lt(c - (l / 2 - c / 2))), d || (_ = Lt(l + h))) : l <= 0 ? (d || (_ = m ? y = 0 : o ? Lt(l + h) : y = Lt(l + (l / 2 - c / 2))), u || (g = Lt(c - h))) : (u || (g = Lt(c - h)), d || (_ = Lt(l + h)));
	let b = Number.isFinite(i) && i > 0 ? i : te(v, y, a).step, x = (e, t, n) => {
		let r = (e - t) / b, i = Number.isFinite(r) ? r : e / b - t / b;
		if (!Number.isFinite(i)) return e;
		let a = n ? Math.ceil(i - 1e-9) : Math.floor(i + 1e-9), o = t + a * b;
		return Number.isFinite(o) ? o : Lt((t / b + a) * b);
	};
	return {
		min: u ? n : x(g, d ? r : 0, !1),
		max: d ? r : x(_, u ? n : 0, !0),
		step: b
	};
}
//#endregion
//#region src/core/chart-date-axis.js
var Vt = [
	"days",
	"months",
	"years"
], Ht = Math.min(0, x(C(0).y, 1, 1)), Ut = (e) => Number.isFinite(e) && e >= 0 && e < N;
function Wt(e, { min: t, max: n, baseUnit: r = "days", between: i = !0 } = {}) {
	Vt.includes(r) || (r = "days");
	let a = (e) => {
		if (!Number.isFinite(e) || e < Ht || e > N) return NaN;
		if (r === "days") return Math.floor(e);
		let { y: t, m: n } = C(e);
		return r === "months" ? t * 12 + n - 1 : t;
	}, o = (e) => r === "days" ? e : r === "months" ? x(Math.floor(e / 12), e % 12 + 1, 1) : x(e, 1, 1), s = e.filter(Ut).map(a), c = Ut(t), l = Ut(n) && (!c || a(n) >= a(t)), u = c ? a(t) : s.length ? s.reduce((e, t) => Math.min(e, t), Infinity) : a(l ? n : 1), d = l ? a(n) : s.length ? s.reduce((e, t) => Math.max(e, t), -Infinity) : u;
	d < u && (l && !c ? u = d - 1 : d = u + 1), u = Math.max(a(0), u), d = Math.min(a(N - 1), d), d === u && !i && (d < a(N - 1) ? d++ : u--);
	let f = i ? .5 : 0, p = Math.max(1, d - u + 2 * f), m = (e, t = 0) => (a(e) - u + f + t) / p;
	return {
		min: o(u),
		max: o(d),
		baseUnit: r,
		span: p,
		inset: f,
		unitOf: a,
		fraction: m,
		crossing: (e) => e === "max" ? 1 : !Number.isFinite(e) || e <= o(u) ? 0 : e >= o(d + +!!i) ? 1 : Math.min(1, Math.max(0, m(e, -f))),
		ticks: (e = 1, t = r, n = !1) => {
			t = Vt[Math.max(Vt.indexOf(r), Math.max(0, Vt.indexOf(t)))], e = Number.isFinite(e) ? Math.max(1, Math.floor(e)) : 1;
			let s = o(u), { y: c, m: l, d: f } = C(s), p = [], m = d + (n && i ? 1 : 0);
			for (let n = 0; n < 1e3; n++) {
				let r;
				if (t === "days") r = s + n * e;
				else {
					let i = l + n * e * (t === "years" ? 12 : 1), a = C(x(c, i + 1, 0)).d;
					r = x(c, i, Math.min(f, a));
				}
				let i = a(r);
				if (!Number.isFinite(i) || i > m) break;
				(!p.length || i > a(p.at(-1))) && p.push(r);
			}
			return p;
		}
	};
}
//#endregion
//#region src/ui/chartsvg-special.js
var Gt = /* @__PURE__ */ new Set([
	"treemap",
	"sunburst",
	"boxWhisker",
	"funnel",
	"stock",
	"surface"
]), Kt = {
	treemap: "Treemap",
	sunburst: "Sunburst",
	boxWhisker: "Box and whisker chart",
	funnel: "Funnel chart",
	stock: "Stock chart",
	surface: "Surface chart"
};
function qt(e) {
	return e ? {
		title: e.titleStyle,
		legend: e.legendStyle,
		axis: e.xStyle,
		value: e.yStyle,
		label: e.valueLabels?.find((e) => e?.style)?.style || {
			...e.xStyle,
			color: e.xStyle.color
		}
	} : {
		title: {
			size: 15,
			color: "var(--ink)",
			bold: !0
		},
		legend: {
			size: 12,
			color: "var(--ink-2)"
		},
		axis: {
			size: 11,
			color: "var(--ink-3)"
		},
		value: {
			size: 11,
			color: "var(--ink-3)"
		},
		label: {
			size: 11,
			color: "var(--ink-2)"
		}
	};
}
function Jt(e) {
	return `${e.font ? ` font-family="${Y(O(e.font))}"` : ""} font-size="${e.size}"${e.bold ? " font-weight=\"700\"" : ""}${e.italic ? " font-style=\"italic\"" : ""} fill="${Y(e.color)}"`;
}
var Yt = (e, t, n, r, i = "start", a = "") => `<text x="${X(t)}" y="${X(n)}" text-anchor="${i}"${Jt(r)}${a ? ` ${a}` : ""}>${Y(e)}</text>`;
function Xt(e, t, n) {
	let r = String(e ?? "");
	if (Hn(r, n) <= t) return r;
	let i = Array.from(r);
	for (let e = i.length - 1; e > 0; e--) {
		let r = `${i.slice(0, e).join("")}…`;
		if (Hn(r, n) <= t) return r;
	}
	return "";
}
function Zt(e, t, n, r, i) {
	let a = Math.max(120, t), o = Math.max(80, n), s = e.appearance || null, c = qt(s), l = [`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${a} ${o}" width="${a}" height="${o}" role="img" aria-label="${Y(e.description || e.title || Kt[e.type] || "Chart")}" style="${Dn}">`];
	i && l.push(`<desc>${Y(i)}</desc>`), l.push(s ? $n(s, a, o) + er(s) : `<rect width="${a}" height="${o}" fill="var(--surface)"/>`);
	let u = 0;
	if (e.title) {
		let t = s?.title ? s.title.x * a : a / 2, n = (s?.title?.y ?? .035) * o + c.title.size;
		s && l.push(nr(s.titleBox, s.effects?.title, e.title, t, n, c.title, s.title ? "start" : "middle", "title")), l.push(Yt(Xt(e.title, a - 16, c.title), t, n, c.title, s?.title ? "start" : "middle", "data-el=\"title\"")), u = n + c.title.size * .35;
	}
	let d = r.filter((e) => !s?.legendHidden?.includes(e.i)).slice(0, 12).map((e) => ({
		...e,
		keyWidth: e.key === "line" ? c.legend.size * 1.6 : c.legend.size * .7
	})), f = s?.legend && s.legendPos === e.legendPos ? s.legend : null, p = f ? {
		x: f.x * a,
		y: f.y * o,
		w: (f.w ?? .25) * a,
		h: (f.h ?? .1) * o
	} : e.legendPos === "right" ? {
		x: a * .78,
		y: Math.max(u + 12, o * .15),
		w: a * .21
	} : null, m = e.legend !== !1 && d.length ? Kn(d, c.legend, a, o, e.legendPos, u, p, e.legendPos === "right") : null, h = Math.max(u + 10, m && !f && e.legendPos === "top" ? m.y + m.h + c.legend.size / 2 : 0, 8), g = m && !f && e.legendPos !== "top" && e.legendPos !== "right" ? m.y - c.legend.size / 2 : o - 8, _ = m && !f && e.legendPos === "right" ? m.x - 10 : a - 10;
	return {
		W: a,
		H: o,
		a: s,
		st: c,
		parts: l,
		plot: s?.plot ? {
			x: s.plot.x * a,
			y: s.plot.y * o,
			w: (s.plot.w ?? .8) * a,
			h: (s.plot.h ?? .7) * o
		} : {
			x: 10,
			y: h,
			w: Math.max(10, _ - 10),
			h: Math.max(10, g - h)
		},
		drawLegend: () => {
			if (!m) return "";
			let e = [`<g data-el="legend"${s ? tr(s, "legend") : ""}>`, s ? rr(s.legendBox, m, c.legend.size) : ""];
			for (let t of m.entries) {
				let n = t.keyWidth;
				t.key === "line" ? e.push(`<line x1="${X(t.x)}" y1="${X(t.y)}" x2="${X(t.x + n)}" y2="${X(t.y)}" stroke="${Y(t.paint)}" stroke-width="2"/>`) : t.key === "marker" ? e.push(dr(t.symbol || "circle", t.x + n / 2, t.y, Math.min(n, 7), t.paint, t.stroke || t.paint, "", "chart-legend-marker")) : e.push(`<rect x="${X(t.x)}" y="${X(t.y - n / 2)}" width="${X(n)}" height="${X(n)}" fill="${Y(t.paint)}"${t.stroke ? ` stroke="${Y(t.stroke)}"` : ""}/>`), t.lines.forEach((n, r) => e.push(Yt(n, t.textX, t.baseline + r * m.lineH, c.legend, "start", "class=\"chart-legend-label\"")));
			}
			return e.push("</g>"), e.join("");
		}
	};
}
function Qt(e, t, n, r) {
	let i = Zt(e, t, n, [], r);
	return i.parts.push(Yt(r, i.W / 2, i.plot.y + i.plot.h / 2, {
		...i.st.axis,
		size: Math.max(11, i.st.axis.size)
	}, "middle"), "</svg>"), i.parts.join("");
}
var $t = (e, t) => e == null ? "" : t?.fmt === "custom" ? k(e, t) : An(e, t), en = (e) => !!e.labels, tn = (e, t) => /^#[0-9a-f]{6}/i.test(e) ? Sn(e) : t.color;
function nn(e, t, n, r) {
	switch (t.type) {
		case "treemap": return cn(e, t, n, r);
		case "sunburst": return un(e, t, n, r);
		case "boxWhisker": return pn(e, t, n, r);
		case "funnel": return mn(e, t, n, r);
		case "stock": return hn(e, t, n, r);
		case "surface": return gn(e, t, n, r);
		default: return Qt(t, n, r, "This chart type cannot be drawn");
	}
}
function rn(e) {
	let t = e.series[0]?.values || [], n = e.levels || e.categories.map((e) => [String(e ?? "")]);
	return Re(n, t);
}
var an = (e, t, n) => wn(e, Math.max(0, t.children.indexOf(ge(n)))), on = (e, t, n) => xn(e, Math.max(0, t.children.indexOf(ge(n)))), sn = (e, t) => `${e.path.join(" › ")}: ${$t(e.value, t)}`;
function cn(e, t, n, r) {
	let i = rn(e);
	if (!i.children.length) return Qt(t, n, r, "No positive numbers to chart");
	let a = Ie(i).filter((e) => !e.children.length), o = e.series[0]?.style ?? e.valueStyle ?? null, s = Zt(t, n, r, i.children.map((e, n) => ({
		name: e.name,
		i: n,
		paint: on(t, i, e)
	})), `Treemap of ${a.length} ${a.length === 1 ? "item" : "items"}${i.children.length > 1 && I(i) > 1 ? ` in ${i.children.length} groups` : ""}, ${sn(i.children[0], o)} the largest group.`), { parts: c, plot: l, st: u, a: d } = s, f = t.treemapLabels || "overlapping", p = u.label, m = tt(i, l, {
		labels: f,
		bannerHeight: p.size * 1.6,
		gap: 2
	}), h = d ? d.background === "none" ? "#ffffff" : d.background : "var(--surface)", g = [], _ = [], v = new Map((d?.pointColors?.[0] || []).map((e) => [e.index, e.color]));
	return m.forEach((n) => {
		let { node: r } = n, a = !r.children.length, s = r.rows[0] ?? 0, c = a ? v.get(s) : null, l = c && c !== "none" ? c : an(t, i, r), u = c || on(t, i, r);
		if (a) {
			if (g.push(`<rect class="chart-treemap-leaf" x="${X(n.x)}" y="${X(n.y)}" width="${X(n.w)}" height="${X(n.h)}" fill="${Y(u)}" stroke="${Y(h)}" stroke-width=".5" data-el="series" data-series="0" data-point="${s}"${d ? tr(d, "series:0") : ""}><title>${Y(sn(r, o))}</title></rect>`), !en(t) || n.w < 14 || n.h < p.size + 4) return;
			let i = {
				...p,
				color: tn(l, p)
			}, a = ge(r), c = a !== r && m.find((e) => e.node === a), v = f === "overlapping" && c && Math.abs(c.x - n.x) < 2 * r.depth && Math.abs(c.y - n.y) < 2 * r.depth, y = n.y + (v ? p.size * 1.4 : 0);
			[Xt(r.name, n.w - 8, i), $t(r.value, r.children.length || r.rows.length !== 1 ? o : Ee(e.series[0] || {}, s, o))].forEach((e, t) => {
				let r = y + 4 + p.size * (1 + t * 1.2);
				e && r < n.y + n.h - 3 && _.push(Yt(t ? Xt(e, n.w - 8, i) : e, n.x + 4, r, i, "start", "class=\"chart-data-label\" data-el=\"dataLabels\" data-series=\"0\""));
			});
		} else if (n.header) {
			let e = Tn(l, -.25);
			g.push(`<rect class="chart-treemap-banner" x="${X(n.x)}" y="${X(n.y)}" width="${X(n.w)}" height="${X(n.header)}" fill="${Y(e)}"><title>${Y(sn(r, o))}</title></rect>`), _.push(Yt(Xt(r.name, n.w - 8, p), n.x + 4, n.y + n.header / 2 + p.size * .35, {
				...p,
				color: Sn(e),
				bold: !0
			}, "start", "class=\"chart-treemap-parent\""));
		} else if (f === "overlapping" && r.depth === 1 && n.w > 24 && n.h > p.size * 2) {
			let e = {
				...p,
				size: p.size * 1.15,
				bold: !0,
				color: tn(l, p)
			};
			_.push(Yt(Xt(r.name, n.w - 8, e), n.x + 4, n.y + 4 + e.size, e, "start", "class=\"chart-treemap-parent\""));
		}
	}), c.push("<g class=\"chart-treemap\">", ...g, "</g>", ..._, s.drawLegend(), "</svg>"), c.join("");
}
function ln(e, t, n, r, i, a) {
	let o = (n, r) => [e + n * Math.sin(r), t - n * Math.cos(r)];
	if (a - i >= Math.PI * 2 - 1e-9) {
		let i = (n, r) => `M ${X(e)} ${X(t - n)} A ${X(n)} ${X(n)} 0 1 ${r} ${X(e)} ${X(t + n)} A ${X(n)} ${X(n)} 0 1 ${r} ${X(e)} ${X(t - n)} Z`;
		return i(r, 1) + (n > 0 ? ` ${i(n, 0)}` : "");
	}
	let s = +(a - i > Math.PI), [c, l] = o(r, i), [u, d] = o(r, a), [f, p] = o(n, a), [m, h] = o(n, i);
	return `M ${X(c)} ${X(l)} A ${X(r)} ${X(r)} 0 ${s} 1 ${X(u)} ${X(d)} L ${X(f)} ${X(p)}${n > 0 ? ` A ${X(n)} ${X(n)} 0 ${s} 0 ${X(m)} ${X(h)}` : ""} Z`;
}
function un(e, t, n, r) {
	let i = rn(e);
	if (!i.children.length) return Qt(t, n, r, "No positive numbers to chart");
	let a = e.series[0]?.style ?? e.valueStyle ?? null, o = I(i), s = H(i), c = Zt(t, n, r, i.children.map((e, n) => ({
		name: e.name,
		i: n,
		paint: on(t, i, e)
	})), `Sunburst of ${o} ${o === 1 ? "ring" : "rings"} around ${i.children.length} ${i.children.length === 1 ? "branch" : "branches"}; ${sn(i.children[0], a)} the largest.`), { parts: l, plot: u, st: d, a: f } = c, p = u.x + u.w / 2, m = u.y + u.h / 2, h = Math.max(10, Math.min(u.w, u.h) / 2), g = h / (o + 1) * .45, _ = (h - g) / Math.max(1, o), v = f ? f.background === "none" ? "#ffffff" : f.background : "var(--surface)", y = [], b = [], x = s.length > On;
	for (let e of s) {
		if (e.a1 - e.a0 < 1e-4) continue;
		let { node: n } = e, r = an(t, i, n), o = n.depth === 1 ? on(t, i, n) : Tn(r, Math.min(.55, (n.depth - 1) * .2)), s = g + (n.depth - 1) * _, c = s + _, l = n.rows[0] ?? 0;
		if (y.push(`<path class="chart-sunburst-arc" d="${ln(p, m, s, c, e.a0, e.a1)}" fill="${Y(o)}" stroke="${Y(v)}" stroke-width="1"${n.children.length ? "" : ` data-el="series" data-series="0" data-point="${l}"`}>${x ? "" : `<title>${Y(sn(n, a))}</title>`}</path>`), !en(t)) continue;
		let u = (e.a0 + e.a1) / 2, f = (s + c) / 2, h = Math.min(_ - 4, 2 * f * Math.sin(Math.min(Math.PI / 2, (e.a1 - e.a0) / 2)) - 4), S = /^#/.test(o) ? o : r, C = {
			...d.label,
			color: tn(S, d.label)
		}, w = Xt(n.name, Math.max(0, h), C);
		w && _ >= d.label.size + 4 && b.push(Yt(w, p + f * Math.sin(u), m - f * Math.cos(u) + d.label.size * .35, C, "middle", "class=\"chart-data-label\" data-el=\"dataLabels\" data-series=\"0\""));
	}
	return l.push("<g class=\"chart-sunburst\">", ...y, "</g>", ...b, c.drawLegend(), "</svg>"), l.join("");
}
function dn(e, t, n, r, { side: i = "left", grid: a = !0, format: o = null } = {}) {
	let { a: s, st: c } = e, l = Fn(n), u = (e) => o ? o(e) : s?.yFormat && i === "left" ? k(e, {
		fmt: "custom",
		code: s.yFormat
	}) : Se(e, r, n.step);
	return {
		ticks: l,
		label: u,
		width: Math.max(0, ...l.map((e) => Hn(u(e), c.value))) + 8,
		draw(e, t) {
			let n = [], r = s?.gridlineStyles?.y, o = r?.color && r.color !== "none" ? r.color : s ? "#d9d9d9" : "var(--grid)";
			for (let d of l) {
				let l = t(d);
				a && i === "left" && n.push(`<line class="chart-gridline" x1="${X(e.x)}" y1="${X(l)}" x2="${X(e.x + e.w)}" y2="${X(l)}" stroke="${Y(o)}" stroke-width="${r?.width ?? 1}"/>`), i === "left" && !s?.hideYAxis && n.push(Yt(u(d), e.x - 6, l + c.value.size * .35, c.value, "end", "class=\"chart-axis-label\"")), i === "right" && n.push(Yt(u(d), e.x + e.w + 6, l + c.value.size * .35, c.value, "start", "class=\"chart-axis-label chart-axis-y2\""));
			}
			return n.join("");
		}
	};
}
function fn(e, t, n, r) {
	let { a: i, st: a } = e;
	if (i?.hideXAxis || i?.xLabelPosition === "none") return "";
	let o = Ln(t, 18), s = Math.max(0, ...t.map((e) => Hn(o(e), a.axis))), c = Math.max(1, Math.ceil((s + 8) / Math.max(1, r))), l = i?.axisStyles?.x?.color && i.axisStyles.x.color !== "none" ? i.axisStyles.x.color : i ? "#d9d9d9" : "var(--grid)", u = [`<line class="chart-axis-line" x1="${X(n.x)}" y1="${X(n.y + n.h)}" x2="${X(n.x + n.w)}" y2="${X(n.y + n.h)}" stroke="${Y(l)}" stroke-width="1" data-el="xAxis"/>`];
	return t.forEach((e, t) => {
		t % c || !e || u.push(Yt(o(e), n.x + r * (t + .5), n.y + n.h + a.axis.size * 1.3, a.axis, "middle", "class=\"chart-axis-label\""));
	}), u.join("");
}
function pn(e, t, n, r) {
	let i = t.box || {
		quartiles: "exclusive",
		meanMarkers: !0,
		meanLine: !1,
		innerPoints: !1,
		outliers: !0,
		gapWidth: 100
	}, a = z(e), o = a.series.map((e) => e.groups.map((e) => pe(e, i.quartiles)));
	if (!o.some((e) => e.some(Boolean))) return Qt(t, n, r, "No numbers to chart");
	let s = a.series.map((e, n) => ({
		name: e.name,
		i: n,
		paint: xn(t, n)
	})), c = o.flat().find(Boolean), l = Zt(t, n, r, s, `Box and whisker chart of ${a.series.length} ${a.series.length, "series"} over ${a.categories.length} ${a.categories.length === 1 ? "group" : "groups"}; first median ${$t(c.median, e.valueStyle)}.`), { parts: u, plot: d, st: f, a: p } = l, m = o.flat().filter(Boolean), h = Bt(Math.min(...m.map((e) => e.min)), Math.max(...m.map((e) => e.max)), {
		min: t.yMin,
		max: t.yMax,
		step: p?.yStep,
		ticks: 5
	}), g = dn(l, t, h, e.valueStyle, { grid: t.gridlines !== !1 }), _ = a.categories.some(Boolean);
	d.x += g.width, d.w = Math.max(10, d.w - g.width - 4), _ && (d.h = Math.max(10, d.h - f.axis.size * 1.7));
	let v = (e) => d.y + d.h - (e - h.min) / (h.max - h.min || 1) * d.h;
	u.push(g.draw(d, v));
	let y = a.categories.length, b = d.w / Math.max(1, y), x = a.series.length, S = Math.max(0, i.gapWidth ?? 100) / 100, C = b / (x + S), w = `box-${Math.random().toString(36).slice(2, 8)}`;
	u.push(`<clipPath id="${w}"><rect x="${X(d.x)}" y="${X(d.y - 2)}" width="${X(d.w)}" height="${X(d.h + 4)}"/></clipPath><g clip-path="url(#${w})">`);
	let T = [];
	return a.series.forEach((n, r) => {
		let s = n.style ?? e.valueStyle, c = new Map((p?.pointColors?.[r] || []).map((e) => [e.index, e.color])), l = [];
		o[r].forEach((e, o) => {
			if (!e) return;
			let p = c.get(o), m = p && p !== "none" ? p : wn(t, r), h = p || xn(t, r), g = Tn(m, -.35), _ = d.x + b * o + C * S / 2 + C * r + C / 2, y = C * .8, x = _ - y / 2, w = `${n.name}${a.categories[o] ? ` · ${a.categories[o]}` : ""}: median ${$t(e.median, s)}, quartiles ${$t(e.q1, s)}–${$t(e.q3, s)}, mean ${$t(e.mean, s)}, ${e.n} ${e.n === 1 ? "value" : "values"}`;
			if (u.push(`<g class="chart-box" data-el="series" data-series="${r}" data-point="${o}"><title>${Y(w)}</title>`, `<path class="chart-whisker" d="M ${X(_)} ${X(v(e.high))} V ${X(v(e.q3))} M ${X(_)} ${X(v(e.q1))} V ${X(v(e.low))} M ${X(_ - y / 4)} ${X(v(e.high))} H ${X(_ + y / 4)} M ${X(_ - y / 4)} ${X(v(e.low))} H ${X(_ + y / 4)}" stroke="${Y(g)}" stroke-width="1" fill="none"/>`, `<rect class="chart-box-body" x="${X(x)}" y="${X(v(e.q3))}" width="${X(y)}" height="${X(Math.max(.75, v(e.q1) - v(e.q3)))}" fill="${Y(h)}" stroke="${Y(g)}" stroke-width="1"/>`, `<line class="chart-box-median" x1="${X(x)}" y1="${X(v(e.median))}" x2="${X(x + y)}" y2="${X(v(e.median))}" stroke="${Y(Sn(m))}" stroke-width="1.5"/>`), i.meanMarkers && u.push(dr("x", _, v(e.mean), Math.min(8, y / 2), "none", Sn(m), "", "chart-box-mean")), i.innerPoints) for (let t of e.inner.slice(0, 400)) u.push(`<circle class="chart-box-point" cx="${X(_)}" cy="${X(v(t))}" r="1.8" fill="${Y(g)}"/>`);
			if (i.outliers) for (let t of e.outliers.slice(0, 400)) u.push(`<circle class="chart-box-outlier" cx="${X(_)}" cy="${X(v(t))}" r="2.5" fill="none" stroke="${Y(g)}" stroke-width="1"><title>${Y(`${n.name}: outlier ${$t(t, s)}`)}</title></circle>`);
			if (u.push("</g>"), l.push([_, v(e.mean)]), en(t) && y >= 4) {
				let t = f.label;
				for (let n of [
					e.q3,
					e.median,
					e.q1,
					...i.meanMarkers ? [e.mean] : []
				]) T.push(Yt($t(n, s), x + y + 3, v(n) + t.size * .35, t, "start", `class="chart-data-label" data-el="dataLabels" data-series="${r}"`));
			}
		}), i.meanLine && l.length > 1 && u.push(`<polyline class="chart-box-mean-line" points="${l.map((e) => e.map(X).join(",")).join(" ")}" fill="none" stroke="${Y(Tn(wn(t, r), -.35))}" stroke-width="1.5"/>`);
	}), u.push("</g>", ...T), _ && u.push(fn(l, a.categories, d, b)), u.push(l.drawLegend(), "</svg>"), u.join("");
}
function mn(e, t, n, r) {
	let i = e.series[0], a = i ? e.categories.map((e, t) => ({
		c: e,
		i: t,
		v: i.values[t]
	})).filter((e) => Number.isFinite(e.v)) : [];
	if (!a.length) return Qt(t, n, r, "No numbers to chart");
	let o = i.style ?? e.valueStyle ?? null, s = Zt(t, n, r, [{
		name: i.name,
		i: 0,
		paint: xn(t, 0)
	}], `Funnel of ${a.length} stages from ${a[0].c} (${$t(a[0].v, o)}) to ${a.at(-1).c} (${$t(a.at(-1).v, o)}).`), { parts: c, plot: l, st: u, a: d } = s, f = Ln(a.map((e) => e.c), 22), p = !d?.hideXAxis && d?.xLabelPosition !== "none", m = p ? Math.min(l.w * .35, Math.max(0, ...a.map((e) => Hn(f(e.c), u.axis))) + 10) : 0;
	l.x += m, l.w = Math.max(10, l.w - m);
	let h = Math.max(...a.map((e) => Math.abs(e.v))) || 1, g = l.h / a.length, _ = g / (1 + (d ? d.gapWidth : 6) / 100), v = l.x + l.w / 2, y = new Map((d?.pointColors?.[0] || []).map((e) => [e.index, e.color]));
	return a.forEach((e, n) => {
		let r = Math.max(1, Math.abs(e.v) / h * l.w), a = v - r / 2, s = l.y + g * n + (g - _) / 2, m = y.get(e.i) || xn(t, 0), b = y.get(e.i) || wn(t, 0);
		if (c.push(`<rect class="chart-funnel-bar" x="${X(a)}" y="${X(s)}" width="${X(r)}" height="${X(_)}" fill="${Y(m)}" data-el="series" data-series="0" data-point="${e.i}"${d ? tr(d, "series:0") : ""}><title>${Y(`${e.c}: ${$t(e.v, Ee(i, e.i, o))}`)}</title></rect>`), p && c.push(Yt(f(e.c), l.x - 8, s + _ / 2 + u.axis.size * .35, u.axis, "end", "class=\"chart-axis-label\"")), en(t) && _ >= u.label.size) {
			let t = $t(e.v, Ee(i, e.i, o)), n = Hn(t, u.label) + 6 <= r;
			c.push(Yt(t, n ? v : a + r + 4, s + _ / 2 + u.label.size * .35, n ? {
				...u.label,
				color: tn(b, u.label)
			} : u.label, n ? "middle" : "start", "class=\"chart-data-label\" data-el=\"dataLabels\" data-series=\"0\""));
		}
	}), c.push(s.drawLegend(), "</svg>"), c.join("");
}
function hn(e, t, n, r) {
	let i = t.stock || "hlc", a = fe(e, i);
	if (a.missing) return Qt(t, n, r, `A stock chart needs ${a.missing.join(", ")} columns, in that order`);
	let o = a.categories.length, s = !!a.volume, c = !!a.open, l = a.styles.close, u = t.colors?.[+!!s] || (t.appearance ? "#ffffff" : "var(--surface)"), d = t.colors?.[s ? 2 : 1] || (t.appearance ? "#404040" : "var(--ink-2)"), f = t.appearance ? "#404040" : "var(--ink-2)", p = [
		...s ? [{
			name: a.names.volume,
			i: 0,
			paint: xn(t, 0)
		}] : [],
		...c ? [{
			name: a.names.open,
			i: +!!s,
			paint: u,
			stroke: f
		}] : [],
		{
			name: a.names.high,
			i: +!!s + +!!c,
			paint: f,
			key: "line"
		},
		{
			name: a.names.low,
			i: (s ? 2 : 1) + +!!c,
			paint: f,
			key: "line"
		},
		{
			name: a.names.close,
			i: (s ? 3 : 2) + +!!c,
			paint: f,
			key: "marker",
			symbol: "dash"
		}
	], m = [
		a.high,
		a.low,
		a.close,
		...c ? [a.open] : []
	].flat().filter(Number.isFinite);
	if (!m.length) return Qt(t, n, r, "No prices to chart");
	let h = a.close.findLastIndex(Number.isFinite), g = Zt(t, n, r, p, `Stock chart of ${o} periods; prices from ${$t(Math.min(...m), l)} to ${$t(Math.max(...m), l)}${h >= 0 ? `, last close ${$t(a.close[h], l)}` : ""}.`), { parts: _, plot: v, st: y, a: b } = g, x = Bt(Math.min(...m), Math.max(...m), {
		min: s ? b?.y2Min : t.yMin,
		max: s ? b?.y2Max : t.yMax,
		ticks: 5
	}), S = s ? a.volume.filter(Number.isFinite) : [], C = s ? Bt(0, Math.max(0, ...S), {
		min: t.yMin ?? 0,
		max: t.yMax,
		step: b?.yStep,
		ticks: 5
	}) : null, w = dn(g, t, s ? C : x, s ? a.styles.volume : l, { grid: t.gridlines !== !1 }), T = s ? dn(g, t, x, l, {
		side: "right",
		grid: !1
	}) : null;
	v.x += w.width, v.w = Math.max(10, v.w - w.width - (T ? T.width + 4 : 4)), v.h = Math.max(10, v.h - y.axis.size * 1.7);
	let E = (e) => (t) => v.y + v.h - (t - e.min) / (e.max - e.min || 1) * v.h, D = E(x), O = s ? E(C) : null;
	_.push(w.draw(v, s ? O : D)), T && _.push(T.draw(v, D));
	let k = v.w / Math.max(1, o), A = o <= On, j = [], M = Math.max(1, k / 2.5);
	for (let e = 0; e < o; e++) {
		let n = v.x + k * (e + .5), r = a.high[e], i = a.low[e], o = a.close[e], p = c ? a.open[e] : null, m = A ? `<title>${Y(`${a.categories[e]}: ${[
			c ? `open ${$t(p, l)}` : "",
			`high ${$t(r, l)}`,
			`low ${$t(i, l)}`,
			`close ${$t(o, l)}`,
			s ? `volume ${$t(a.volume[e], a.styles.volume)}` : ""
		].filter(Boolean).join(", ")}`)}</title>` : "";
		if (_.push(`<g class="chart-stock-period" data-el="series" data-series="${+!!s}" data-point="${e}">${m}`), s && Number.isFinite(a.volume[e]) && _.push(`<rect class="chart-stock-volume" x="${X(n - M / 2)}" y="${X(O(Math.max(0, a.volume[e])))}" width="${X(M)}" height="${X(Math.max(0, O(0) - O(Math.max(0, a.volume[e]))))}" fill="${Y(xn(t, 0))}" fill-opacity=".85"/>`), Number.isFinite(r) && Number.isFinite(i) && _.push(`<line class="chart-stock-hilo" x1="${X(n)}" y1="${X(D(r))}" x2="${X(n)}" y2="${X(D(i))}" stroke="${Y(f)}" stroke-width="1"/>`), c && Number.isFinite(p) && Number.isFinite(o)) {
			let e = o >= p, t = Math.max(2, M * .6);
			_.push(`<rect class="chart-stock-${e ? "up" : "down"}" x="${X(n - t / 2)}" y="${X(D(Math.max(p, o)))}" width="${X(t)}" height="${X(Math.max(.75, Math.abs(D(p) - D(o))))}" fill="${Y(e ? u : d)}" stroke="${Y(f)}" stroke-width="1"/>`);
		} else if (Number.isFinite(o)) {
			let e = Math.max(2, Math.min(6, M * .4));
			_.push(`<line class="chart-stock-close" x1="${X(n)}" y1="${X(D(o))}" x2="${X(n + e)}" y2="${X(D(o))}" stroke="${Y(f)}" stroke-width="1.5"/>`);
		}
		_.push("</g>"), en(t) && Number.isFinite(o) && k >= 18 && j.push(Yt($t(o, l), n + 3, D(o) - 3, y.label, "start", "class=\"chart-data-label\" data-el=\"dataLabels\" data-series=\"0\""));
	}
	return _.push(...j, fn(g, a.categories, v, k), g.drawLegend(), "</svg>"), _.join("");
}
function gn(e, t, n, r) {
	let i = V(e);
	if (i.rows < 2 || i.cols < 2) return Qt(t, n, r, "A surface needs at least two rows and two columns of numbers");
	let a = i.z.flat().filter(Number.isFinite);
	if (!a.length) return Qt(t, n, r, "No numbers to chart");
	let o = t.appearance, s = B(Math.min(...a), Math.max(...a), {
		min: t.yMin,
		max: t.yMax,
		step: o?.yStep,
		niceScale: te
	}), c = e.valueStyle, l = (e) => `${Se(e.lo, c, s.step)}–${Se(e.hi, c, s.step)}`, u = t.surfaceView || "surface3d", d = u === "wireframe3d" || u === "wireframeContour", f = Zt(t, n, r, s.bands.map((e, n) => ({
		name: l(e),
		i: n,
		paint: xn(t, n),
		key: d ? "line" : "box"
	})), `${u.endsWith("ontour") ? "Contour" : "Surface"} chart of ${i.rows} by ${i.cols} values from ${$t(Math.min(...a), c)} to ${$t(Math.max(...a), c)} in ${s.bands.length} bands.`), p = (e) => Math.max(0, Math.min(s.bands.length - 1, Math.floor((e - s.min) / s.step))), m = ce(i);
	return u === "contour" || u === "wireframeContour" ? _n(f, t, i, s, m, p, d) : vn(f, t, i, s, m, p, d, c), f.parts.push(f.drawLegend(), "</svg>"), f.parts.join("");
}
function _n(e, t, n, r, i, a, o) {
	let { parts: s, plot: c, st: l, a: u } = e, d = Ln(n.colNames, 16), f = Math.min(c.w * .3, Math.max(0, ...n.colNames.map((e) => Hn(d(e), l.axis))) + 8);
	c.x += f, c.w = Math.max(10, c.w - f - 4), c.h = Math.max(10, c.h - l.axis.size * 1.7);
	let p = (e) => c.x + e / (n.rows - 1) * c.w, m = (e) => c.y + c.h - e / (n.cols - 1) * c.h, h = (e) => e.map((e) => `${X(p(e[0]))},${X(m(e[1]))}`).join(" ");
	s.push(`<rect class="chart-plot" x="${X(c.x)}" y="${X(c.y)}" width="${X(c.w)}" height="${X(c.h)}" fill="${Y(u?.plotFill && u.plotFill !== "none" ? u.plotFill : "none")}" stroke="${u ? "#d9d9d9" : "var(--grid)"}" data-el="plotArea"/>`), r.bands.forEach((e, n) => {
		let a = xn(t, n);
		if (o) {
			let t = i.map((t) => ue(t, e.lo)).filter(Boolean).map(([e, t]) => `M${X(p(e[0]))} ${X(m(e[1]))}L${X(p(t[0]))} ${X(m(t[1]))}`).join("");
			t && s.push(`<path class="chart-contour-line" d="${t}" fill="none" stroke="${Y(a)}" stroke-width="1.5" data-el="series" data-series="${n}"/>`);
			return;
		}
		let c = i.map((t) => ne(t, e.lo, n === r.bands.length - 1 ? Infinity : e.hi)).filter(Boolean);
		n === 0 && c.push(...i.map((t) => ne(t, -Infinity, e.lo)).filter(Boolean)), c.length && s.push(`<g class="chart-contour-band" data-el="series" data-series="${n}" fill="${Y(a)}" stroke="${Y(a)}" stroke-width=".6" stroke-linejoin="round">${c.map((e) => `<polygon points="${h(e)}"/>`).join("")}</g>`);
	});
	let g = c.w / Math.max(1, n.rows - 1);
	n.rowNames.forEach((e, t) => {
		t % Math.max(1, Math.ceil((Math.max(0, ...n.rowNames.map((e) => Hn(e, l.axis))) + 8) / Math.max(1, g))) || u?.hideXAxis || s.push(Yt(e, p(t), c.y + c.h + l.axis.size * 1.3, l.axis, "middle", "class=\"chart-axis-label\""));
	}), n.colNames.forEach((e, t) => s.push(Yt(d(e), c.x - 6, m(t) + l.axis.size * .35, l.axis, "end", "class=\"chart-axis-label\"")));
}
function vn(e, t, n, r, i, a, o, s) {
	let { parts: c, plot: l, st: u, a: d } = e, f = .7, p = (e, t, i) => [
		e / (n.rows - 1) - .5,
		t / (n.cols - 1) - .5,
		(Math.min(r.max, Math.max(r.min, i)) - r.min) / (r.max - r.min || 1) * f
	], m = ([e, t, n]) => ({
		x: e + (t + .5) * .5,
		y: -(n + (t + .5) * .38),
		depth: t - n * .01
	}), h = [];
	for (let e of [-.5, .5]) for (let t of [-.5, .5]) for (let n of [0, f]) h.push(m([
		e,
		t,
		n
	]));
	let g = Math.min(...h.map((e) => e.x)), _ = Math.max(...h.map((e) => e.x)), v = Math.min(...h.map((e) => e.y)), y = Math.max(...h.map((e) => e.y)), b = Math.max(...[r.min, ...r.bands.map((e) => e.hi)].map((e) => Hn(Se(e, s, r.step), u.value))) + 10, x = Math.min(l.w * .25, Math.max(...n.colNames.map((e) => Hn(e, u.axis))) + 10), S = {
		x: l.x + b,
		y: l.y + 4,
		w: Math.max(10, l.w - b - x),
		h: Math.max(10, l.h - u.axis.size * 2)
	}, C = Math.min(S.w / (_ - g || 1), S.h / (y - v || 1)), w = S.x + (S.w - (_ - g) * C) / 2 - g * C, T = S.y + (S.h - (y - v) * C) / 2 - v * C, E = (e) => {
		let t = m(e);
		return {
			sx: w + t.x * C,
			sy: T + t.y * C,
			depth: t.depth
		};
	}, D = (e, t, n) => E(p(e, t, n)), O = d ? "#d9d9d9" : "var(--grid)", k = u.axis, A = (e) => e.map((e) => {
		let t = E(e);
		return `${X(t.sx)},${X(t.sy)}`;
	}).join(" "), j = (e) => (e - r.min) / (r.max - r.min || 1) * f, M = .5, N = -.5;
	c.push(`<g class="chart-surface-walls" fill="none" stroke="${O}" stroke-width="1" data-el="plotArea">`, `<polygon points="${A([
		[
			-.5,
			-.5,
			0
		],
		[
			.5,
			-.5,
			0
		],
		[
			.5,
			.5,
			0
		],
		[
			-.5,
			.5,
			0
		]
	])}"/>`, `<polygon points="${A([
		[
			-.5,
			M,
			0
		],
		[
			.5,
			M,
			0
		],
		[
			.5,
			M,
			f
		],
		[
			-.5,
			M,
			f
		]
	])}"/>`, `<polygon points="${A([
		[
			N,
			-.5,
			0
		],
		[
			N,
			.5,
			0
		],
		[
			N,
			.5,
			f
		],
		[
			N,
			-.5,
			f
		]
	])}"/>`);
	let P = [r.min, ...r.bands.map((e) => e.hi)];
	if (t.gridlines !== !1) for (let e of P) c.push(`<polyline points="${A([
		[
			N,
			-.5,
			j(e)
		],
		[
			N,
			M,
			j(e)
		],
		[
			.5,
			M,
			j(e)
		]
	])}"/>`);
	if (c.push(`<polyline points="${A([[
		-.5,
		-.5,
		0
	], [
		-.5,
		-.5,
		f
	]])}"/>`, "</g>"), !d?.hideYAxis) for (let e of P) {
		let t = E([
			-.5,
			-.5,
			j(e)
		]);
		c.push(Yt(Se(e, s, r.step), t.sx - 6, t.sy + k.size * .35, u.value, "end", "class=\"chart-axis-label\""));
	}
	if (o) {
		let e = [];
		for (let t = 0; t < n.rows; t++) for (let r = 0; r < n.cols; r++) {
			let i = n.z[t][r];
			i != null && (t + 1 < n.rows && n.z[t + 1][r] != null && e.push([[
				t,
				r,
				i
			], [
				t + 1,
				r,
				n.z[t + 1][r]
			]]), r + 1 < n.cols && n.z[t][r + 1] != null && e.push([[
				t,
				r,
				i
			], [
				t,
				r + 1,
				n.z[t][r + 1]
			]]));
		}
		let r = /* @__PURE__ */ new Map();
		for (let [t, n] of e) {
			let e = a((t[2] + n[2]) / 2), i = D(...t), o = D(...n);
			r.set(e, (r.get(e) || "") + `M${X(i.sx)} ${X(i.sy)}L${X(o.sx)} ${X(o.sy)}`);
		}
		for (let [e, n] of [...r].sort((e, t) => e[0] - t[0])) c.push(`<path class="chart-surface-wire" d="${n}" fill="none" stroke="${Y(xn(t, e))}" stroke-width="1.25" data-el="series" data-series="${e}"/>`);
	} else {
		let e = [];
		for (let t of i) {
			let n = t.reduce((e, t) => e + D(...t).depth, 0) / 3;
			r.bands.forEach((i, a) => {
				let o = ne(t, a === 0 ? -Infinity : i.lo, a === r.bands.length - 1 ? Infinity : i.hi);
				o && e.push({
					depth: n,
					b: a,
					poly: o
				});
			});
		}
		e.sort((e, t) => t.depth - e.depth || e.b - t.b);
		let a = e.slice(0, On * 4);
		c.push("<g class=\"chart-surface\" stroke-linejoin=\"round\">");
		for (let { b: e, poly: n } of a) {
			let r = xn(t, e);
			c.push(`<polygon points="${n.map((e) => {
				let t = D(...e);
				return `${X(t.sx)},${X(t.sy)}`;
			}).join(" ")}" fill="${Y(r)}" stroke="${Y(r)}" stroke-width=".6" data-el="series" data-series="${e}"/>`);
		}
		let o = "";
		for (let e = 0; e < n.rows; e++) for (let t = 0; t < n.cols; t++) {
			let r = n.z[e][t];
			if (r == null) continue;
			let i = D(e, t, r);
			if (e + 1 < n.rows && n.z[e + 1][t] != null) {
				let r = D(e + 1, t, n.z[e + 1][t]);
				o += `M${X(i.sx)} ${X(i.sy)}L${X(r.sx)} ${X(r.sy)}`;
			}
			if (t + 1 < n.cols && n.z[e][t + 1] != null) {
				let r = D(e, t + 1, n.z[e][t + 1]);
				o += `M${X(i.sx)} ${X(i.sy)}L${X(r.sx)} ${X(r.sy)}`;
			}
		}
		o && n.rows * n.cols <= 2e3 && c.push(`<path class="chart-surface-mesh" d="${o}" fill="none" stroke="#000000" stroke-opacity=".18" stroke-width=".75"/>`), c.push("</g>");
	}
	let ee = Math.max(1, Math.ceil(n.rows * (k.size * 3) / Math.max(1, S.w)));
	n.rowNames.forEach((e, t) => {
		if (t % ee || d?.hideXAxis) return;
		let r = E([
			t / (n.rows - 1) - .5,
			-.5,
			0
		]);
		c.push(Yt(Ln(n.rowNames, 12)(e), r.sx, r.sy + k.size * 1.3, k, "middle", "class=\"chart-axis-label\""));
	});
	let F = Math.max(1, Math.ceil(n.cols * k.size * 1.6 / Math.max(1, S.h)));
	n.colNames.forEach((e, t) => {
		if (t % F) return;
		let r = E([
			.5,
			t / (n.cols - 1) - .5,
			0
		]);
		c.push(Yt(Ln(n.colNames, 12)(e), r.sx + 6, r.sy + k.size * .8, k, "start", "class=\"chart-axis-label\""));
	});
}
//#endregion
//#region src/ui/chartsvg.js
var yn = [
	"#337bfc",
	"#eb6834",
	"#0f8f61",
	"#b57a00",
	"#c4417a",
	"#4a3aa7",
	"#0e7490",
	"#8a5a00",
	"#918f88"
], bn = [
	"--series-1",
	"--series-2",
	"--series-3",
	"--series-4",
	"--series-5",
	"--series-7"
];
function xn(e, t) {
	let n = wn(e, t);
	return !Cn && !e?.colors?.[t] && t < bn.length ? `var(${bn[t]}, ${n})` : n;
}
function Sn(e) {
	let t = /#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})\b/i.exec(String(e || ""));
	if (!t) return "#ffffff";
	let n = (e) => {
		let t = parseInt(e, 16) / 255;
		return t <= .03928 ? t / 12.92 : ((t + .055) / 1.055) ** 2.4;
	};
	return .2126 * n(t[1]) + .7152 * n(t[2]) + .0722 * n(t[3]) > .183 ? "#0b0b0b" : "#ffffff";
}
var Cn = null;
function wn(e, t) {
	if (e?.colors?.[t]) return e.colors[t];
	let n = Cn || yn, r = n[t % n.length], i = Math.floor(t / n.length);
	return i ? Tn(r, i % 2 ? .3 : -.28) : r;
}
function Tn(e, t) {
	let n = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(e);
	if (!n) return e;
	let r = t > 0 ? 255 : 0, i = Math.abs(t);
	return `#${[
		n[1],
		n[2],
		n[3]
	].map((e) => Math.round(parseInt(e, 16) * (1 - i) + r * i).toString(16).padStart(2, "0")).join("")}`;
}
function En(e, t = !1) {
	if (e.length < 2) return e.length ? `${t ? "L" : "M"} ${X(e[0][0])} ${X(e[0][1])}` : "";
	let n = e.length, r = [], i = [];
	for (let t = 0; t < n - 1; t++) r.push(e[t + 1][0] - e[t][0]), i.push(r[t] ? (e[t + 1][1] - e[t][1]) / r[t] : 0);
	let a = Array(n);
	a[0] = i[0], a[n - 1] = i[n - 2];
	for (let e = 1; e < n - 1; e++) {
		if (i[e - 1] * i[e] <= 0 || !r[e - 1] || !r[e]) {
			a[e] = 0;
			continue;
		}
		let t = 2 * r[e] + r[e - 1], n = r[e] + 2 * r[e - 1];
		a[e] = (t + n) / (t / i[e - 1] + n / i[e]);
	}
	let o = [`${t ? "L" : "M"} ${X(e[0][0])} ${X(e[0][1])}`];
	for (let t = 0; t < n - 1; t++) {
		let [n, i] = e[t], [s, c] = e[t + 1], l = r[t] / 3;
		o.push(`C ${X(n + l)} ${X(i + a[t] * l)} ${X(s - l)} ${X(c - a[t + 1] * l)} ${X(s)} ${X(c)}`);
	}
	return o.join(" ");
}
var Dn = "forced-color-adjust: none", Y = (e) => String(e ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"), On = 2e3, kn = 60, X = (e) => (Math.round(e * 100) / 100).toString();
function An(e, t) {
	return e == null ? "" : Qe(t) ? Se(e, t) : t?.fmt === "custom" ? k(e, t) : t?.fmt === "currency" ? k(e, {
		fmt: "currency",
		cur: t.cur || "USD",
		dec: t.dec
	}) : t?.fmt === "percent" ? k(e, {
		fmt: "percent",
		dec: t.dec
	}) : j(e);
}
var jn = (e, t) => t?.fmt === "custom" ? k(e, t) : Se(e, t), Mn = (e, t) => e.style === void 0 ? t : e.style, Nn = (e) => e.reduce((e, t) => Math.min(e, t), Infinity), Pn = (e) => e.reduce((e, t) => Math.max(e, t), -Infinity);
function Fn({ min: e, max: t, step: n }) {
	if (![
		e,
		t,
		n
	].every(Number.isFinite) || n <= 0 || t < e) return [];
	let r = [], i = t + n * 1e-6;
	for (let t = 0; t < 1e3; t++) {
		let a = e + t * n;
		if (!Number.isFinite(a) || a > i) break;
		let o = Math.round(a / n) * n;
		Math.abs(o - a) <= n * 1e-9 && (a = o), (!r.length || a > r[r.length - 1]) && r.push(a);
	}
	return r;
}
function In(e, t) {
	let n = String(e ?? ""), r = Array.from(n);
	return r.length > t ? `${r.slice(0, Math.max(1, t - 1)).join("")}…` : n;
}
function Ln(e, t) {
	let n = e.map((e) => Array.from(String(e ?? ""))).filter((e) => e.length > t);
	if (n.length < 2) return (e) => In(e, t);
	let r = n[0];
	for (let e of n) {
		let t = 0;
		for (; t < r.length && t < e.length && r[t] === e[t];) t++;
		r = r.slice(0, t);
	}
	if (r.length < t - 1) return (e) => In(e, t);
	let i = r.includes(" ") ? r.lastIndexOf(" ") + 1 : r.length;
	return (e) => {
		let n = String(e ?? ""), r = Array.from(n);
		return r.length > t ? `…${In(r.slice(i).join(""), t - 1)}` : n;
	};
}
var Rn = /\p{Script=Han}|\p{Script=Hangul}|\p{Script=Hiragana}|\p{Script=Katakana}|[！-｠￠-￦]/u, zn = /\p{Extended_Pictographic}/u, Bn = (e, t = 12) => {
	let n = 0;
	for (let t of String(e ?? "")) n += zn.test(t) ? 1.2 : Rn.test(t) ? 1 : .56;
	return n * t;
}, Vn;
function Hn(e, t) {
	return typeof OffscreenCanvas > "u" || (Vn ||= new OffscreenCanvas(1, 1).getContext("2d"), !Vn) ? Bn(e, t.size) : (Vn.font = `${t.italic ? "italic " : ""}${t.bold ? "700 " : ""}${t.size}px ${O(t.font)}`, Vn.measureText(String(e)).width);
}
function Un(e, t, n) {
	let r = n * Math.PI / 180, i = Math.abs(Math.cos(r)), a = Math.abs(Math.sin(r));
	return {
		width: e * i + t * a,
		height: e * a + t * i,
		cos: i,
		sin: a
	};
}
function Wn(e, t, n, r = !1, i = t, a = .8 * t) {
	let o = n * Math.PI / 180, s = Math.cos(o), c = Math.sin(o), l = n ? Math.abs(s) < 1e-10 ? c < 0 ? "end" : "start" : n < 0 == s > 0 ? "end" : "start" : "middle";
	r && l !== "middle" && (l = l === "end" ? "start" : "end");
	let u = l === "end" ? -e : l === "middle" ? -e / 2 : 0, d = u + e, f = -a, p = i - a;
	return {
		anchor: l,
		left: -(Math.min(u * s, d * s) + Math.min(-f * c, -p * c)),
		right: Math.max(u * s, d * s) + Math.max(-f * c, -p * c),
		top: Math.min(u * c, d * c) + Math.min(f * s, p * s),
		bottom: Math.max(u * c, d * c) + Math.max(f * s, p * s)
	};
}
function Gn(e, t, n, r) {
	e = String(e ?? "").replace(/\r\n?/g, "\n");
	let i = r !== "none" && Number.isFinite(n) ? cr(e, Math.max(1, n), t) : e.split("\n"), a = Math.max(0, ...i.map((e) => Hn(e, t))), o = typeof OffscreenCanvas < "u" ? Vn?.measureText("Mg") : null, s = Number.isFinite(o?.fontBoundingBoxAscent) ? o.fontBoundingBoxAscent : t.size * .8;
	return {
		lines: i,
		width: a,
		ascent: s,
		height: s + (Number.isFinite(o?.fontBoundingBoxDescent) ? o.fontBoundingBoxDescent : t.size * .2) + (i.length - 1) * t.size * 1.2
	};
}
function Kn(e, t, n, r, i, a, o = null, s = !1) {
	let c = t.size / 2, l = t.size / 4, u = t.size * 1.2, d = Math.max(1, (o?.w ?? n) - c * 2), f = e.map((e) => {
		let n = Math.max(...String(e.name).split(/\r?\n/).map((e) => Hn(e, t)));
		return {
			...e,
			textWidth: n,
			width: e.keyWidth + l + n
		};
	}), p = (e) => {
		let t = Array(e).fill(0);
		return f.forEach((n, r) => {
			t[r % e] = Math.max(t[r % e], n.width);
		}), t;
	}, m = (e) => e.reduce((e, t) => e + t, 0) + c * (e.length - 1), h = s ? Math.min(1, f.length) : f.length, g = [];
	for (; h > 0 && (g = p(h), !(h === 1 || m(g) <= d)); h--);
	if (!h) return null;
	let _ = Math.ceil(f.length / h);
	for (let e = h - 1; e > 0 && Math.ceil(f.length / e) === _; e--) {
		let t = p(e);
		m(t) < m(g) && (h = e, g = t);
	}
	g = g.map((e) => Math.min(d, e));
	let v = [];
	f.forEach((e, n) => {
		let r = Math.floor(n / h), i = n % h, a = g[i] >= e.width ? e.textWidth : Math.max(1, g[i] - e.keyWidth - l);
		e.lines = It(String(e.name).replace(/\r\n?/g, "\n"), a, (e) => Hn(e, t)), (v[r] ||= []).push({
			...e,
			col: i
		});
	});
	let y = v.map((e) => Math.max(...e.map((e) => e.lines.length)) * u), b = y.reduce((e, t) => e + t, 0), x = o?.w ?? m(g), S = Math.max(b + c * (v.length - 1), o?.h ?? 0), C = o?.x ?? (n - x) / 2, w = o?.y ?? (i === "top" ? a + c : r - c - S), T = o ? Math.max(c, (x - g.reduce((e, t) => e + t, 0)) / (h + 1)) : c, E = o ? (S - b) / v.length : 0, D = w;
	return {
		x: C,
		y: w,
		w: x,
		h: S,
		entries: v.flatMap((e, n) => {
			let r = C + (o ? T : 0), i = e.map((e) => {
				let n = {
					...e,
					x: r,
					y: D + E / 2 + t.size / 2,
					textX: r + e.keyWidth + l,
					baseline: D + E / 2 + t.size * .8
				};
				return r += g[e.col] + T, n;
			});
			return D += y[n] + (o ? E : c), i;
		}),
		lineH: u
	};
}
function qn(e, t, n = "system-ui, -apple-system, Segoe UI, Roboto, sans-serif") {
	let r = e;
	for (let e = 0; e < 6 && r.includes("var("); e++) r = r.replace(/var\((--[\w-]+)\s*(?:,\s*([^()]*?))?\)/g, (e, n, r) => {
		let i = t(n);
		return i && String(i).trim() ? String(i).trim() : (r ?? "").trim() || "#888888";
	});
	return r.replace(/^<svg /, `<svg font-family="${n}" `);
}
function Jn(e) {
	return e.appearance ? e.appearance.roundedCorners === !1 ? 0 : 8 : null;
}
function Yn(e, t, n, r) {
	let i = Xn(e, t, n, r), a = Jn(t);
	if (!a) return i;
	let o = `chart-area-${Math.random().toString(36).slice(2, 10)}`;
	return i.replace("<svg ", `<svg clip-path="url(#${o})" `).replace(/<\/svg>$/, `<defs><clipPath id="${o}" clipPathUnits="userSpaceOnUse"><rect width="100%" height="100%" rx="${a}"/></clipPath></defs></svg>`);
}
function Xn(e, t, n, r) {
	if (e.titles && (t = {
		...t,
		...Object.fromEntries(Object.entries(e.titles).filter(([e]) => t[`${e}Ref`]))
	}), Gt.has(t.type)) return nn(e, t, n, r);
	if (t.type === "radar" && t.appearance?.radar) return fr(e, t, n, r);
	if (["pie", "donut"].includes(t.type) && t.appearance?.pie) return gr(e, t, n, r);
	if ([
		"line",
		"area",
		"column",
		"bar",
		"combo",
		"scatter",
		"bubble"
	].includes(t.type) && t.appearance && (t.type !== "line" || !t.stacked && !t.stack100 || t.appearance.excelLayout)) return ar(e, t, n, r);
	let i = Math.max(120, n), a = Math.max(80, r), o = [`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${i} ${a}" width="${i}" height="${a}" role="img" aria-label="${Y(t.description || t.title || `${t.type} chart`)}" style="${Dn}">`];
	o.push(`<rect x="0" y="0" width="${i}" height="${a}" fill="var(--surface)"/>`);
	let s = 10;
	t.title && (o.push(`<text x="${i / 2}" y="${s + 14}" text-anchor="middle" font-size="15" font-weight="600" fill="var(--ink)">${Y(In(t.title, Math.floor(i / 9)))}</text>`), s += 30);
	let { categories: c } = e, l = e.series, u = t.type === "pie" || t.type === "donut";
	if (!l.length || !l.some((e) => e.values.some((e) => e != null)) && !t.appearance?.dataTable) return o.push(`<text x="${i / 2}" y="${a / 2}" text-anchor="middle" font-size="13" fill="var(--ink-3)">No numbers to chart</text></svg>`), o.join("");
	let d = t.type === "histogram", f = t.type === "waterfall";
	if (d) {
		let n = ve(l.flatMap((e) => e.values), t.bins, e.valueStyle || null);
		c = n.categories, l = [{
			name: "Count",
			values: n.counts,
			style: null
		}];
	}
	let p = null;
	f && (p = ye(l[0].values), c = [...c.slice(0, l[0].values.length), "Total"], l = [l[0]]);
	let m = (e) => e === "increase" ? xn(t, 0) : e === "decrease" ? t.colors?.[1] || "var(--critical, #c22a2a)" : t.colors?.[2] || "var(--ink-3)", h = a - 8, g = i, _ = u ? l[0].values : null, v = u ? c.map((e, n) => ({
		name: e,
		color: xn(t, n),
		drawn: Number.isFinite(_[n]) && _[n] !== 0
	})).filter((e) => e.drawn) : f ? [
		{
			name: "Increase",
			color: m("increase")
		},
		{
			name: "Decrease",
			color: m("decrease")
		},
		{
			name: "Total",
			color: m("total")
		}
	] : l.map((e, n) => ({
		name: e.name,
		color: xn(t, n)
	})), y = v.length > 12 ? [...v.slice(0, 11), {
		name: `…and ${v.length - 11} more`,
		color: null
	}] : v, b = t.legend !== !1 && y.length > 0, x = (e, t, n) => e.color ? `<rect x="${X(t)}" y="${X(n - 5)}" width="10" height="10" rx="2" fill="${e.color}"/>` : "";
	if (b && t.legendPos === "right") {
		let e = y.map((e) => ({
			...e,
			label: In(e.name, 20)
		})), t = Math.min(i * .35, Pn(e.map((e) => 14 + Bn(e.label, 12)))), n = i - 8 - t, r = Math.max(1, Math.floor((h - s) / 18));
		(e.length > r ? [...e.slice(0, r - 1), {
			color: null,
			label: `…and ${v.length - (r - 1)} more`
		}] : e).forEach((e, t) => {
			let r = s + 8 + t * 18;
			o.push(x(e, n, r)), o.push(`<text x="${X(n + 14)}" y="${X(r + 4)}" font-size="12" fill="var(--ink-2)">${Y(e.label)}</text>`);
		}), g = n - 10;
	} else if (b) {
		let e = y.map((e) => ({
			...e,
			label: In(e.name, 24)
		})), n = e.map((e) => 14 + Bn(e.label, 12) + 14), r = [], c = [], l = 0;
		e.forEach((e, t) => {
			l + n[t] > i - 20 && c.length && (r.push(c), c = [], l = 0), c.push({
				...e,
				w: n[t]
			}), l += n[t];
		}), c.length && r.push(c);
		let u = r.slice(0, 3), d = t.legendPos === "top", f;
		d ? (f = s + 6, s += u.length * 18 + 4) : (h = a - 8 - u.length * 18, f = h + 12), u.forEach((e, t) => {
			let n = e.reduce((e, t) => e + t.w, 0), r = (i - n) / 2, a = f + t * 18;
			for (let t of e) o.push(x(t, r, a)), o.push(`<text x="${X(r + 14)}" y="${X(a + 4)}" font-size="12" fill="var(--ink-2)">${Y(t.label)}</text>`), r += t.w;
		});
	}
	if (u) return o.push(vr(e, t, g, s, h)), o.push("</svg>"), o.join("");
	if (t.type === "radar") return o.push(pr(e, t, g, s, h)), o.push("</svg>"), o.join("");
	let S = t.type === "bar", C = t.type === "combo", w = t.type === "line" || t.type === "area", T = w || t.type === "scatter" || t.type === "bubble" ? [] : C && l.length > 1 ? l.map((e, t) => t).slice(0, -1) : l.map((e, t) => t), E = w ? l.map((e, t) => t) : C && l.length > 1 ? [l.length - 1] : [], D = t.stacked && (t.type === "column" || t.type === "bar" || t.type === "area" || C), O = D && !!t.stack100, A = C && !!t.secondaryAxis && E.length > 0;
	if (O) {
		let e = C ? T : l.map((e, t) => t), t = c.map((t, n) => e.reduce((e, t) => e + Math.abs(l[t].values[n] ?? 0), 0));
		l = l.map((n, r) => e.includes(r) ? {
			...n,
			raw: n.values,
			values: n.values.map((e, n) => e == null ? null : t[n] ? e / t[n] * 100 : 0)
		} : n);
	}
	let j = c.length, M = Infinity, N = -Infinity, P = (e) => {
		Number.isFinite(e) && (d || p || (t.yMin == null || e >= t.yMin) && (t.yMax == null || e <= t.yMax)) && (M = Math.min(M, e), N = Math.max(N, e));
	};
	if (p) for (let e of p) P(e.from), P(e.to);
	else if (D) {
		let e = C ? T : l.map((e, t) => t);
		for (let t = 0; t < j; t++) {
			let n = 0, r = 0;
			for (let i of e) {
				let e = l[i].values[t];
				e != null && (e >= 0 ? (n += e, P(n)) : (r += e, P(r)));
			}
		}
		if (C && !A) for (let e of E) l[e].values.forEach(P);
	} else for (let [e, t] of l.entries()) A && E.includes(e) || t.values.forEach(P);
	let ee = Infinity, F = -Infinity;
	if (A) for (let e of E) for (let t of l[e].values) t != null && (ee = Math.min(ee, t), F = Math.max(F, t));
	A && !Number.isFinite(M) && (M = 0, N = 0), t.appearance?.dataTable && !Number.isFinite(M) && (M = 0, N = 0);
	let I = t.type === "scatter" || t.type === "bubble", L = d ? null : (A ? l.find((e, t) => !E.includes(t) && e.style)?.style : e.valueStyle) || null, R = A ? Mn(l[E[0]], null) : null;
	(d || p) && !Qe(L) && (M = Math.min(M, 0), N = Math.max(N, 0));
	let z = t.yMin != null || t.yMax != null, ne = t.yMin ?? M, re = t.yMax ?? N;
	if (!(re > ne)) {
		let e = Math.max(N - M, Math.abs(t.yMin ?? t.yMax ?? 0) / 10, 1);
		t.yMax == null ? re = ne + e : t.yMin ?? (ne = re - e);
	}
	let B = d || p ? te(ne, re, 5) : Bt(M, N, {
		min: t.yMin,
		max: t.yMax,
		ticks: 5,
		numeric: I,
		percent: O
	});
	(d || p) && (t.yMin != null && (B.min = t.yMin), t.yMax != null && (B.max = t.yMax), z && (B.step = te(B.min, B.max, 5).step)), Qe(L) === "date" && B.step < 1 && (B.step = 1, t.yMin ?? (B.min = Math.floor(B.min)), t.yMax ?? (B.max = Math.max(Math.ceil(B.max), B.min + 1)));
	let ie = I ? e.x || c.map((e, t) => t + 1) : null, ae = I && e.xStyle || null, oe = null;
	if (I) {
		let e = ie.filter((e) => e != null);
		oe = Bt(Nn(e), Pn(e), {
			ticks: 6,
			numeric: !0
		}), Qe(ae) === "date" && oe.step < 1 && (oe.step = 1, oe.min = Math.floor(oe.min), oe.max = Math.max(Math.ceil(oe.max), oe.min + 1));
	}
	let V = Fn(B), se = Pn(V.map((e) => Bn(Se(e, L, B.step), 11))) + 10, ce = A ? Bt(ee, F, { ticks: 5 }) : null, le = A ? Fn(ce) : [], ue = A ? Pn(le.map((e) => Bn(Se(e, R, ce.step), 11))) + 10 : 0, de = S ? t.xTitle : t.yTitle, fe = S ? t.yTitle : t.xTitle, pe = de ? 18 : 0, me = fe ? 18 : 0, H = A && t.y2Title ? 18 : 0, he = Ln(c, S ? 18 : 14), ge = (S ? Math.min(i * .35, Pn(c.map((e) => Bn(he(e), 11))) + 12) : se) + pe, _e = 22 + me, U = {
		x: ge + 6,
		y: s + (t.labels && !S ? 14 : 6),
		w: g - ge - 18 - (t.labels && S ? 30 : 0) - ue - H,
		h: h - s - _e - 10 - (t.labels && !S ? 8 : 0)
	}, W = or(e, t, U, h - me, !0, S ? 22 : 0);
	if (U.w < 20 || U.h < 20) return W && o.push(sr(e, t, W)), o.push("</svg>"), o.join("");
	let be = `plot-${Math.random().toString(36).slice(2, 8)}`;
	z && o.push(`<clipPath id="${be}"><rect x="${X(U.x - 1)}" y="${X(U.y - 1)}" width="${X(U.w + 2)}" height="${X(U.h + 2)}"/></clipPath>`);
	let xe = () => o.push(z ? `<g clip-path="url(#${be})">` : "<g>");
	de && o.push(`<text transform="translate(12 ${X(U.y + U.h / 2)}) rotate(-90)" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--ink-2)">${Y(In(de, Math.floor(U.h / 7)))}</text>`), fe && o.push(`<text x="${X(U.x + U.w / 2)}" y="${X(h - 2)}" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--ink-2)">${Y(In(fe, Math.floor(U.w / 7)))}</text>`), H && o.push(`<text transform="translate(${X(U.x + U.w + ue + 14)} ${X(U.y + U.h / 2)}) rotate(-90)" text-anchor="middle" font-size="11.5" font-weight="600" fill="var(--ink-2)">${Y(In(t.y2Title, Math.floor(U.h / 7)))}</text>`);
	let G = (e, t = null, n = null) => {
		if (O && (!t || t.raw)) return `${Math.round(e)}%`;
		let r = t ? Ee(t, n, L) : L;
		if (t?.pointStyles?.[n]) return k(e, r);
		let i = jn(e, r);
		return r?.fmt === "custom" ? i : i.replace(/\.0(?=\D*$)/, "");
	}, Ce = (e) => O ? `${Math.round(e)}%` : Se(e, L, B.step), we = (e, t) => `${e.name} · ${c[t]}: ${An(e.raw ? e.raw[t] : e.values[t], Ee(e, t, L))}${e.raw ? ` (${Math.round(e.values[t])}%)` : ""}`, Te = `clip-${Math.random().toString(36).slice(2, 8)}`;
	t.trendline && o.push(`<clipPath id="${Te}"><rect x="${X(U.x)}" y="${X(U.y)}" width="${X(U.w)}" height="${X(U.h)}"/></clipPath>`);
	let De = (e, t, n) => {
		let r = mr(e);
		if (!r) return;
		let i = e.filter((e) => e && e[0] != null && e[1] != null).map((e) => e[0]), a = Nn(i), s = Pn(i);
		o.push(`<line x1="${X(t(a))}" y1="${X(je(r.intercept + r.slope * a))}" x2="${X(t(s))}" y2="${X(je(r.intercept + r.slope * s))}" stroke="${n}" stroke-width="1.5" stroke-dasharray="5 4" clip-path="url(#${Te})"><title>${Y(`Trend: ${Se(r.slope)} per step`)}</title></line>`);
	}, Oe = (e) => e > 11 ? 11 : e < -10 ? -10 : e, ke = B.max - B.min, Ae = Number.isFinite(ke) ? (e) => Oe((e - B.min) / ke) : (e) => Oe((e / 2 - B.min / 2) / (B.max / 2 - B.min / 2)), je = (e) => U.y + U.h - Ae(e) * U.h, Me = (e) => U.x + Ae(e) * U.w, Ne = A ? (e) => U.y + U.h - Oe((e - ce.min) / (ce.max - ce.min)) * U.h : je;
	if (A) {
		let e = xn(t, E[0]);
		for (let t of le) o.push(`<text class="y2" x="${X(U.x + U.w + 6)}" y="${X(Ne(t) + 4)}" text-anchor="start" font-size="11" fill="${e}">${Y(Se(t, R, ce.step))}</text>`);
		o.push(`<line x1="${X(U.x + U.w)}" y1="${X(U.y)}" x2="${X(U.x + U.w)}" y2="${X(U.y + U.h)}" stroke="${e}" stroke-opacity="0.5" stroke-width="1"/>`);
	}
	let Pe = t.gridlines !== !1;
	for (let e of V) if (S) {
		let t = Me(e);
		Pe && o.push(`<line x1="${X(t)}" y1="${X(U.y)}" x2="${X(t)}" y2="${X(U.y + U.h)}" stroke="var(--grid)" stroke-width="1"/>`), o.push(`<text x="${X(t)}" y="${X(U.y + U.h + 15)}" text-anchor="middle" font-size="11" fill="var(--ink-3)">${Y(Ce(e))}</text>`);
	} else {
		let t = je(e);
		Pe && o.push(`<line x1="${X(U.x)}" y1="${X(t)}" x2="${X(U.x + U.w)}" y2="${X(t)}" stroke="var(--grid)" stroke-width="1"/>`), o.push(`<text x="${X(U.x - 6)}" y="${X(t + 4)}" text-anchor="end" font-size="11" fill="var(--ink-3)">${Y(Ce(e))}</text>`);
	}
	Pe || o.push(S ? `<line x1="${X(U.x)}" y1="${X(U.y + U.h)}" x2="${X(U.x + U.w)}" y2="${X(U.y + U.h)}" stroke="var(--grid)" stroke-width="1"/>` : `<line x1="${X(U.x)}" y1="${X(U.y)}" x2="${X(U.x)}" y2="${X(U.y + U.h)}" stroke="var(--grid)" stroke-width="1"/>`), B.min < 0 && B.max > 0 && (S ? o.push(`<line x1="${X(Me(0))}" y1="${X(U.y)}" x2="${X(Me(0))}" y2="${X(U.y + U.h)}" stroke="var(--ink-3)" stroke-width="1"/>`) : o.push(`<line x1="${X(U.x)}" y1="${X(je(0))}" x2="${X(U.x + U.w)}" y2="${X(je(0))}" stroke="var(--ink-3)" stroke-width="1"/>`));
	let Fe = Math.min(B.max, Math.max(B.min, 0)), Ie = d || p ? U.x : Me(Fe), Le = d || p ? U.y + U.h : je(Fe), Re = [];
	if (I) {
		let n = (e) => U.x + (e - oe.min) / (oe.max - oe.min) * U.w;
		for (let e of Fn(oe)) Re.push(`<text x="${X(n(e))}" y="${X(Le + 15)}" text-anchor="middle" font-size="11" fill="var(--ink-3)">${Y(Se(e, ae, oe.step))}</text>`);
		xe();
		let r = t.type === "bubble" ? e.sizes : null, i = r ? Math.max(0, Pn(r.filter((e) => e != null && e > 0))) : 0, a = Math.max(6, Math.min(U.w, U.h) / 8), s = l.reduce((e, t) => e + t.values.filter((e, t) => e != null && ie[t] != null).length, 0), c = Math.max(1, Math.ceil(s / On));
		return l.forEach((s, l) => {
			let u = xn(t, l);
			s.values.forEach((l, d) => {
				let f = ie[d];
				if (l == null || f == null || d % c) return;
				let p = r ? r[d] : null, m = r ? p != null && p > 0 && i ? Math.max(2.5, Math.sqrt(p / i) * a) : 2.5 : 4, h = `${s.name}: (${An(f, ae)}, ${An(l, Ee(s, d, L))})`, g = r ? `${h}, size ${p == null ? "blank" : An(p, e.sizePointStyles?.[d] || e.sizeStyle)}` : h;
				o.push(`<circle cx="${X(n(f))}" cy="${X(je(l))}" r="${X(m)}" fill="${u}" fill-opacity="${r ? .55 : .85}"${r ? ` stroke="${u}" stroke-width="1"` : ""}><title>${Y(g)}</title></circle>`);
				let _ = r ? p == null ? null : e.sizePointStyles?.[d] ? k(p, e.sizePointStyles[d]) : jn(p, e.sizeStyle || null) : G(l, s, d);
				t.labels && _ != null && o.push(`<text x="${X(n(f))}" y="${X(je(l) - m - 3)}" text-anchor="middle" font-size="10" fill="var(--ink-2)">${Y(_)}</text>`);
			});
		}), t.trendline && l.forEach((e, r) => De(e.values.map((e, t) => [ie[t], e]), n, xn(t, r))), o.push("</g>", ...Re), W && o.push(sr(e, t, W)), o.push("</svg>"), o.join("");
	}
	let ze = Math.max(1, Math.floor(S ? U.h : U.w));
	if (p && j > ze) {
		let e = j - 1, t = Math.ceil(e / Math.max(1, ze - 1)), n = [], r = [];
		for (let i = 0; i < e; i += t) {
			let a = Math.min(e, i + t) - 1, o = p[a].to - p[i].from;
			n.push({
				from: p[i].from,
				to: p[a].to,
				delta: o,
				kind: o < 0 ? "decrease" : "increase"
			}), r.push(a > i ? `${c[i]}–${c[a]}` : c[i]);
		}
		n.push(p[e]), r.push(c[e]), p = n, c = r, j = r.length;
	} else !p && j > ze && ({categories: c, series: l} = lr(c, l, ze), j = c.length);
	let Be = (e) => {
		let t = (t) => c.map((n, r) => e.reduce((e, n) => {
			let i = t(l[n])[r];
			return i == null ? e : (e ?? 0) + i;
		}, null)), n = e.some((e) => l[e].raw) ? { raw: t((e) => e.raw || e.values) } : {};
		return l = [...l, {
			name: `…and ${e.length} more`,
			values: t((e) => e.values),
			...n,
			style: l[e[0]].style,
			fold: !0
		}], l.length - 1;
	};
	if (T.length > kn) {
		let e = T.slice(kn);
		T = T.slice(0, kn), D && T.push(Be(e));
	}
	if (E.length > kn) {
		let e = E.slice(kn);
		E = E.slice(0, kn), D && !C && E.push(Be(e));
	}
	let Ve = j * (T.length + E.length) <= On, He = S ? U.h / Math.max(1, j) : U.w / Math.max(1, j), Ue = (e) => S ? U.y + He * e : U.x + He * e, We = Math.max(1, Math.ceil((S ? 14 : Pn(c.map((e) => Bn(he(e), 11))) + 8) / He));
	if (c.forEach((e, t) => {
		if (W && !S || t % We) return;
		let n = Y(he(e));
		S ? Re.push(`<text x="${X(Ie - 6)}" y="${X(Ue(t) + He / 2 + 4)}" text-anchor="end" font-size="11" fill="var(--ink-2)">${n}</text>`) : Re.push(`<text x="${X(Ue(t) + He / 2)}" y="${X(Le + 15)}" text-anchor="middle" font-size="11" fill="var(--ink-2)">${n}</text>`);
	}), xe(), p) {
		let e = He * .25, n = Math.max(1, He - e);
		p.forEach((r, i) => {
			let a = Ue(i) + e / 2, s = je(Math.max(r.from, r.to)), u = je(Math.min(r.from, r.to)), d = m(r.kind), f = r.kind === "total" ? G(r.to, l[0]) : `${r.delta > 0 ? "+" : r.delta < 0 ? "−" : ""}${G(Math.abs(r.delta), l[0], i)}`, h = Ve ? `<title>${Y(`${c[i]}: ${f}`)}</title>` : "";
			o.push(`<rect x="${X(a)}" y="${X(s)}" width="${X(n)}" height="${X(Math.max(.75, u - s))}" fill="${d}" rx="1">${h}</rect>`), i < p.length - 1 && o.push(`<line x1="${X(a + n)}" y1="${X(je(r.to))}" x2="${X(Ue(i + 1) + e / 2)}" y2="${X(je(r.to))}" stroke="var(--ink-3)" stroke-width="1" stroke-dasharray="2 2"/>`), t.labels && n >= 6 && o.push(`<text x="${X(a + n / 2)}" y="${X(r.to >= r.from ? s - 4 : u + 11)}" text-anchor="middle" font-size="10" fill="var(--ink-2)">${Y(f)}</text>`);
		});
	} else if (T.length) {
		let e = D ? 1 : T.length, n = K(e) / 100, r = d ? He * .06 : He * n / (e + n), i = d ? Math.max(1, (He - r) / e) : (He - r) / e, a = Array(j).fill(0), s = Array(j).fill(0);
		T.forEach((e, n) => {
			let c = l[e], u = c.fold ? "var(--ink-3)" : xn(t, e);
			c.values.forEach((e, l) => {
				if (e == null) return;
				let d = 0, f = e;
				D && (e >= 0 ? (d = a[l], f = a[l] + e, a[l] = f) : (d = s[l], f = s[l] + e, s[l] = f));
				let p = Ve ? `<title>${Y(we(c, l))}</title>` : "";
				if (S) {
					let a = Ue(l) + r / 2 + (D ? 0 : n * i), s = Me(Math.min(d, f)), m = Me(Math.max(d, f));
					if (o.push(`<rect x="${X(s)}" y="${X(a)}" width="${X(Math.max(.5, m - s))}" height="${X(i)}" fill="${u}" rx="1">${p}</rect>`), t.labels && i >= 9) {
						let t = D && m - s > Bn(G(e, c, l), 10) + 6;
						o.push(`<text x="${X(t ? (s + m) / 2 : e >= 0 ? m + 4 : s - 4)}" y="${X(a + i / 2 + 3.5)}" text-anchor="${t ? "middle" : e >= 0 ? "start" : "end"}" font-size="10" fill="${t ? Sn(u) : "var(--ink-2)"}">${Y(G(e, c, l))}</text>`);
					}
				} else {
					let a = Ue(l) + r / 2 + (D ? 0 : n * i), s = je(Math.max(d, f)), m = je(Math.min(d, f));
					if (o.push(`<rect x="${X(a)}" y="${X(s)}" width="${X(i)}" height="${X(Math.max(.5, m - s))}" fill="${u}" rx="1">${p}</rect>`), t.labels && i >= 6) {
						let t = i >= Bn(G(e, c, l), 10) - 4 ? 10 : 8.5, n = D && m - s > 14;
						o.push(`<text x="${X(a + i / 2)}" y="${X(n ? (s + m) / 2 + 3.5 : e >= 0 ? s - 4 : m + 11)}" text-anchor="middle" font-size="${t}" fill="${n ? Sn(u) : "var(--ink-2)"}">${Y(G(e, c, l))}</text>`);
					}
				}
			});
		});
	}
	if (E.length) {
		let e = Ne, n = Array(j).fill(0), r = j <= 60, i = D && !C;
		E.forEach((a) => {
			let s = l[a], c = s.fold ? "var(--ink-3)" : xn(t, a), u = [], d = [];
			s.values.forEach((t, r) => {
				if (t == null) {
					u.push(null), d.push(null);
					return;
				}
				let a = Ue(r) + He / 2, o = i ? n[r] : 0, s = i ? n[r] + t : t;
				i && (n[r] = s), u.push([a, e(s)]), d.push([a, e(o)]);
			});
			let f = [], p = [];
			u.forEach((e, t) => {
				e ? p.push(t) : p.length && (f.push(p), p = []);
			}), p.length && f.push(p);
			for (let e of f) {
				let n = e.map((e) => `${X(u[e][0])},${X(u[e][1])}`).join(" ");
				if (t.smooth && e.length > 1) {
					let n = En(e.map((e) => u[e]));
					if (t.type === "area") {
						let t = En([...e].reverse().map((e) => d[e]), !0);
						o.push(`<path d="${n} ${t} Z" fill="${c}" fill-opacity="0.22"/>`);
					}
					o.push(`<path d="${n}" fill="none" stroke="${c}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`);
					continue;
				}
				if (t.type === "area" && e.length) {
					let t = [...e].reverse().map((e) => `${X(d[e][0])},${X(d[e][1])}`).join(" ");
					o.push(`<polygon points="${n} ${t}" fill="${c}" fill-opacity="0.22"/>`);
				}
				e.length === 1 ? o.push(`<circle cx="${X(u[e[0]][0])}" cy="${X(u[e[0]][1])}" r="3.5" fill="${c}"/>`) : o.push(`<polyline points="${n}" fill="none" stroke="${c}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`);
			}
			r && u.forEach((e, n) => {
				e && (o.push(`<circle cx="${X(e[0])}" cy="${X(e[1])}" r="3" fill="${c}"><title>${Y(we(s, n))}</title></circle>`), t.labels && (j <= 24 || n % Math.ceil(j / 24) === 0) && o.push(`<text x="${X(e[0])}" y="${X(e[1] - 7)}" text-anchor="middle" font-size="10" fill="var(--ink-2)">${Y(G(s.values[n], s, n))}</text>`));
			});
		});
	}
	if (t.trendline && !D && !S && (t.type === "column" || t.type === "line")) for (let e of t.type === "line" ? E : T) De(l[e].values.map((e, t) => [t, e]), (e) => Ue(e) + He / 2, xn(t, e));
	return o.push("</g>", ...Re), W && o.push(sr(e, t, W)), o.push("</svg>"), o.join("");
}
function Zn(e, t) {
	return e.values.flatMap((n, r) => {
		let i = e.x?.[r], a = e.sizes?.[r];
		return Number.isFinite(i) && Number.isFinite(n) && Number.isFinite(a) && (a > 0 || t.showNegative && a < 0) ? [{
			x: i,
			y: n,
			size: Math.abs(a),
			i: r
		}] : [];
	});
}
function Qn(e, t) {
	return t.flatMap((t) => {
		let n = e.map((e) => e[t.axis]), r = 0, i = 0, a = 0;
		for (let e of n) {
			let t = e - r;
			r += t / ++a, i += t * (e - r);
		}
		let o = a > 1 ? Math.sqrt(Math.max(0, i / (a - 1))) : 0, s = t.type === "stdErr" ? o / Math.sqrt(a || 1) : t.type === "stdDev" ? o * t.value : t.value;
		return e.flatMap((e) => {
			let n = e[t.axis], r = t.type === "percentage" ? Math.abs(n) * t.value / 100 : s;
			return Number.isFinite(r) ? [{
				...t,
				i: e.i,
				x: e.x,
				y: e.y,
				low: n - (t.direction === "plus" ? 0 : r),
				high: n + (t.direction === "minus" ? 0 : r)
			}] : [];
		});
	});
}
function $n(e, t, n) {
	let r = e.border !== !1 && e.borderColor && e.borderColor !== "none" ? e.borderColor : null, i = e.borderWidth ?? 1;
	return `<rect data-el="chartArea" width="${t}" height="${n}" fill="${Y(e.background)}"/>` + (r ? `<rect class="chart-area-border" x="${X(i / 2)}" y="${X(i / 2)}" width="${X(Math.max(0, t - i))}" height="${X(Math.max(0, n - i))}" fill="none" stroke="${Y(r)}" stroke-width="${i}" pointer-events="none"/>` : "");
}
function er(e) {
	let t = Object.values(e.effects || {});
	if (!t.length) return "";
	let n = [...new Set(t.map((e) => e.glow).filter(Boolean))];
	return `<defs>${t.some((e) => e.shadow) ? "<filter id=\"chart-fx-shadow\" x=\"-20%\" y=\"-20%\" width=\"140%\" height=\"140%\"><feDropShadow dx=\"2\" dy=\"2\" stdDeviation=\"2\" flood-color=\"#000000\" flood-opacity=\".4\"/></filter>" : ""}${n.map((e) => `<filter id="chart-fx-glow-${e.slice(1)}" x="-30%" y="-30%" width="160%" height="160%"><feMorphology in="SourceAlpha" operator="dilate" radius="2" result="grow"/><feGaussianBlur in="grow" stdDeviation="2.5" result="blur"/><feFlood flood-color="${e}" flood-opacity=".6"/><feComposite in2="blur" operator="in" result="glow"/><feMerge><feMergeNode in="glow"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`).join("")}</defs>`;
}
function tr(e, t) {
	let n = e.effects?.[t];
	return n?.glow ? ` filter="url(#chart-fx-glow-${n.glow.slice(1)})"` : n?.shadow ? " filter=\"url(#chart-fx-shadow)\"" : "";
}
function nr(e, t, n, r, i, a, o, s) {
	if (!e || !e.fill && !e.stroke || e.fill === "none" && e.stroke === "none") return "";
	let c = Bn(n, a.size) + a.size, l = a.size * 1.5, u = o === "middle" ? r - c / 2 : o === "end" ? r - c + a.size / 2 : r - a.size / 2, d = t?.glow ? ` filter="url(#chart-fx-glow-${t.glow.slice(1)})"` : t?.shadow ? " filter=\"url(#chart-fx-shadow)\"" : "";
	return `<rect data-el="${s}" x="${X(u)}" y="${X(i - a.size * 1.1)}" width="${X(c)}" height="${X(l)}" fill="${Y(e.fill && e.fill !== "none" ? e.fill : "transparent")}" stroke="${Y(e.stroke || "none")}"${d}/>`;
}
function rr(e, t, n) {
	if (!e || !e.fill && !e.stroke || e.fill === "none" && e.stroke === "none") return "";
	let r = n / 3;
	return `<rect x="${X(t.x - r)}" y="${X(t.y - r)}" width="${X(t.w + r * 2)}" height="${X(t.h + r * 2)}" fill="${Y(e.fill && e.fill !== "none" ? e.fill : "transparent")}" stroke="${Y(e.stroke || "none")}"/>`;
}
function ir(e, t, n, r, i, a) {
	let o = e.title ? (t.title?.y ?? .035) * r + t.titleStyle.size * 1.7 : 10, s = i && e.legendPos === "top" ? i.y + i.h + t.legendStyle.size / 2 : 0, c = Math.max(o, s), l = e.legend && e.legendPos === "right" ? n * .77 - 8 : n - 12, u = r - 8 - (a && e.type !== "bar" ? t.xStyle.size * 1.6 : 0);
	return {
		x: 10 / n,
		y: c / r,
		w: Math.max(10, l - 10) / n,
		h: Math.max(10, u - c) / r
	};
}
function ar(e, t, n, r) {
	let i = Math.max(120, n), a = Math.max(24, r), o = t.appearance, s = [
		`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${i} ${a}" width="${i}" height="${a}" role="img" aria-label="${Y(t.description || t.title || `${t.type} chart`)}" style="${Dn}">`,
		$n(o, i, a),
		er(o)
	], c = [], l = s, u = (e, t, n, r, i = "start", a = "") => {
		let o = Array.isArray(e) && e.length > 1, s = o ? e.map((e, i) => `<tspan x="${X(t)}" y="${X(n + i * r.size * 1.2)}">${Y(e)}</tspan>`).join("") : Y(Array.isArray(e) ? e[0] : e);
		l.push(`<text x="${X(t)}" y="${X(n)}" text-anchor="${i}" font-family="${Y(O(r.font))}" font-size="${r.size}"${r.bold ? " font-weight=\"700\"" : ""}${r.italic ? " font-style=\"italic\"" : ""} fill="${Y(r.color)}"${o ? ` aria-label="${Y(e.join(" "))}"` : ""} ${a}>${s}</text>`);
	};
	if (t.title) {
		let e = o.title ? o.title.x * i : i / 2, n = (o.title?.y ?? .035) * a + o.titleStyle.size;
		s.push(nr(o.titleBox, o.effects?.title, t.title, e, n, o.titleStyle, o.title ? "start" : "middle", "title")), u(t.title, e, n, o.titleStyle, o.title ? "start" : "middle", "data-el=\"title\"");
	}
	let d = e.series.slice(0, kn).map((n) => t.type === "bubble" && (!n.x || !n.sizes) ? {
		...n,
		x: n.x || e.x,
		sizes: n.sizes || e.sizes,
		...!n.sizePointStyles && e.sizePointStyles ? { sizePointStyles: e.sizePointStyles } : {},
		...n.sizeStyle === void 0 && e.sizeStyle ? { sizeStyle: e.sizeStyle } : {}
	} : n), f = e.categories.length, p = t.type === "combo" && o.seriesTypes?.length === d.length, m = t.type === "area", h = t.type === "line" && !!t.stacked, g = t.type === "bar", _ = g ? t.yTitle : t.xTitle, v = g ? o.yStyle : o.xStyle, y = o.axisCrossings || {}, b = (e, t, n, r = 0) => Math.min(n, Math.max(t, Number.isFinite(e) ? e : e === "max" ? n : e === "min" ? t : r)), x = y.x === "max" != !!o.reverseValues, S = y.y == null ? o.yPosition === (g ? "t" : "r") : y.y === "max" !== o.reverseCategories, C = (y.y2 == null || y.y2 === "max") !== o.reverseCategories, w = t.type === "bubble" ? o.bubble : null, T = (e) => e === "high" || e === "low", E = T(o.yLabelPosition) ? o.yLabelPosition === "high" !== o.reverseCategories : S, D = T(o.y2LabelPosition) ? o.y2LabelPosition === "high" !== o.reverseCategories : C, A = !o.hideXAxis && o.xLabelPosition !== "none", j = T(o.xLabelPosition) ? o.xLabelPosition === "high" !== o.reverseValues : x, M = !o.hideYAxis && o.yLabelPosition !== "none", N = t.type === "scatter" || !!w, P = w ? d.map((e) => Zn(e, w)) : [], ee = w ? P.map((e, t) => Qn(e, w.series[t]?.errors || [])) : [], F = p ? d.flatMap((e, t) => o.seriesTypes[t] === "column" ? [t] : []) : null, I = p ? F.length : t.type === "column" || g ? d.length : t.type === "combo" ? Math.max(0, d.length - 1) : 0, L = !p && t.type === "combo" && t.secondaryAxis && d.length > 1, R = L && !o.hideY2Axis && o.y2LabelPosition !== "none", z = !p && I > 0 && t.stacked, ne = z && t.stack100, re = Array(f).fill(0), B = Array(f).fill(0), ie = ne ? e.categories.map((e, t) => d.slice(0, I).reduce((e, n) => e + Math.abs(n.values[t] || 0), 0)) : null, ae = z ? d.slice(0, I).map((e) => e.values.map((e, t) => {
		if (!Number.isFinite(e)) return null;
		let n = ne ? ie[t] ? e / ie[t] : 0 : e, r = n < 0 ? B : re, i = r[t];
		return r[t] += n, {
			from: i,
			to: r[t],
			value: n
		};
	})) : null, oe = /* @__PURE__ */ new Map(), V = t.stack100 ? "percentStacked" : t.stacked ? "stacked" : "standard", se = p || m || h ? d.map((t, n) => {
		let r = m || h ? {
			id: 0,
			grouping: V
		} : o.seriesGroups?.[n];
		if (!m && !h && o.seriesTypes[n] !== "area" || !["stacked", "percentStacked"].includes(r?.grouping)) return null;
		let i = oe.get(r.id);
		if (!i) {
			let t = m || h ? d : d.filter((e, t) => o.seriesTypes[t] === "area" && o.seriesGroups[t].id === r.id);
			i = {
				running: Array(f).fill(0),
				totals: r.grouping === "percentStacked" ? e.categories.map((e, n) => t.reduce((e, t) => e + Math.abs(t.values[n] || 0), 0)) : null
			}, oe.set(r.id, i);
		}
		return t.values.map((e, t) => {
			if (!Number.isFinite(e)) return null;
			let n = i.running[t], r = i.totals ? i.totals[t] ? e / i.totals[t] : 0 : e;
			return i.running[t] += r, {
				from: n,
				to: i.running[t]
			};
		});
	}) : [], ce = [
		...z ? ae.flatMap((e) => e.filter(Boolean).map((e) => e.to)) : [],
		...d.flatMap((e, t) => z && t < I || L && t === d.length - 1 ? [] : se[t] ? se[t].filter(Boolean).map((e) => e.to) : w ? P[t].map((e) => e.y) : e.values.filter(Number.isFinite)),
		...ee.flat().filter((e) => e.axis === "y").flatMap((e) => [e.low, e.high])
	], le = ne || (m || h) && t.stack100 || p && d.every((e, t) => se[t] && o.seriesGroups[t]?.grouping === "percentStacked"), ue = (e, t) => {
		let n = e.filter((e) => (t.min == null || e >= t.min) && (t.max == null || e <= t.max));
		return Bt(Nn(n), Pn(n), t);
	}, de = {
		min: t.yMin,
		max: t.yMax,
		step: o.yStep,
		ticks: 9,
		numeric: N,
		percent: le
	}, fe = {
		min: o.y2Min,
		max: o.y2Max,
		step: o.y2Step,
		ticks: 10
	}, pe = L ? d.at(-1).values.filter(Number.isFinite) : [], me = ue(ce, de), H = me, he = ue(pe, fe);
	if (L && o.hideYAxis !== o.hideY2Axis) {
		let e = [...ce, ...pe];
		o.hideYAxis ? (e.push(...zt(Nn(ce), Pn(ce), de)), he = ue(e, fe), H = {
			...he,
			step: H.step
		}) : (me = H = ue(e, de), he = {
			...H,
			step: he.step
		});
	}
	let ge = b(y.x, H.min, H.max), _e = t.legendPos === o.legendPos, ve = d.map((e, t) => ({
		s: e,
		i: t,
		name: e.name,
		keyWidth: o.legendStyle.size * (w || m || (p ? ["area", "column"].includes(o.seriesTypes[t]) : t < I) ? .65 : 2)
	})).filter(({ i: e }) => !o.legendHidden?.includes(e)).slice(0, 12), U = t.legend && t.legendPos !== "right" && !(_e && o.legend) ? Kn(ve, o.legendStyle, i, a, t.legendPos, t.title ? (o.title?.y ?? .035) * a + o.titleStyle.size : 0) : null, ye = o.plot || (t.pareto && !t.title && !t.legend ? {
		x: .04,
		y: .02,
		w: .91,
		h: .922
	} : o.excelLayout ? ir(t, o, i, a, U, !o.hideXAxis && o.xLabelPosition !== "none") : {
		x: .09,
		y: t.legendPos === "top" ? .24 : .17,
		w: t.legendPos === "right" ? .66 : .85,
		h: .65
	}), W = {
		x: ye.x * i,
		y: ye.y * a,
		w: (ye.w ?? .85) * i,
		h: (ye.h ?? .65) * a
	}, be = (e, t) => {
		let { cos: n, sin: r } = Un(0, 0, e), a = (t ? W.w : W.h) / Math.max(1, o.categoryBetween === !1 ? f - 1 : f);
		return (t ? n > 1 - 1e-10 : r > 1 - 1e-10) ? a * (o.xLabelSkip || 1) - o.xStyle.size / 2 : !t && n > 1 - 1e-10 ? (o.plot ? j ? i - W.x - W.w : W.x : i * .4) - 12 : Infinity;
	};
	if (g && !o.plot) {
		let n = e.categories.map((e) => {
			let t = Gn(e, o.xStyle, be(o.xRotation, !1), o.xWrap);
			return Un(t.width, t.height, o.xRotation);
		}), r = A && o.xRotation ? Math.max(0, ...n.map((e) => e.height)) / 2 : 0, s = Math.min(i * .4, Math.max(30, ...n.map((e) => e.width + 12))), c = T(o.xLabelPosition) ? !j : !j && ge === (o.reverseValues ? H.max : H.min), l = A && c ? s : Math.max(18, o.yStyle.size * 1.5), u = A && j ? s + (t.legend && t.legendPos === "right" ? i * .24 : 0) : t.legend && t.legendPos === "right" ? i * .24 : Math.max(22, o.yStyle.size * 1.7), d = (t.title ? o.titleStyle.size + 18 : t.legend && t.legendPos === "top" ? o.legendStyle.size * 2.5 : 6) + (M && E ? o.yStyle.size * 1.8 : 0) + r, f = (!M || E ? 8 : o.yStyle.size * 1.8 + 6) + (t.legend && t.legendPos === "bottom" ? o.legendStyle.size * 2 : 0) + r;
		Object.assign(W, {
			x: l,
			y: d,
			w: Math.max(10, i - l - u),
			h: Math.max(8, a - d - f)
		});
	}
	if (t.pareto && !o.plot) {
		let t = Math.max(o.xStyle.size, ...e.categories.map((e) => Hn(e, o.xStyle))), n = t > W.w / Math.max(1, f) ? t / Math.SQRT2 + o.xStyle.size * 2 : o.xStyle.size * 2.5;
		W.h = Math.max(20, Math.min(W.h, a - W.y - n));
	}
	if (U && !o.plot) {
		if (t.legendPos === "top") {
			let e = Math.max(0, U.y + U.h + o.legendStyle.size / 2 - W.y);
			W.y += e, W.h = Math.max(10, W.h - e);
		} else {
			let e = (g ? M ? o.yStyle.size * 1.8 + 6 : 0 : A && !j ? o.xStyle.size * 1.5 + 6 : 0) + (_ ? v.size * 1.6 : 0);
			W.h = Math.max(10, Math.min(W.h, U.y - o.legendStyle.size / 2 - e - W.y));
		}
	}
	let xe = g && _ ? (U && t.legendPos === "bottom" ? U.y - o.legendStyle.size / 2 : a) - v.size * 1.6 : a;
	g && _ && (W.h = Math.max(10, Math.min(W.h, xe - W.y)));
	let G = W.y + W.h, Ce = (e, t, n) => {
		let r = (e - t.min) / (t.max - t.min || 1);
		return n ? 1 - r : r;
	}, we = (e) => G - Ce(e, H, o.reverseValues) * W.h, Te = (e) => W.x + Ce(e, H, o.reverseValues) * W.w, De = (e) => o.categoryBetween === !1 ? f > 1 ? e / (f - 1) : .5 : (e + .5) / Math.max(1, f), Oe = (t, n) => K ? Re((n?.x || e.x)?.[t]) : W.y + W.h * (o.reverseCategories ? De(t) : 1 - De(t)), ke = (e) => G - Ce(e, he, o.reverseSecondaryValues) * W.h, Ae = w ? [...P.flat().map((e) => e.x), ...ee.flat().filter((e) => e.axis === "x").flatMap((e) => [e.low, e.high])] : d.flatMap((t) => t.x || e.x || []), K = o.dateAxis && !N ? Wt(Ae, {
		min: o.xMin,
		max: o.xMax,
		baseUnit: o.xBaseTimeUnit,
		between: o.categoryBetween !== !1
	}) : null, je = Ae.filter((e) => Number.isFinite(e) && (o.xMin == null || e >= o.xMin) && (o.xMax == null || e <= o.xMax)), Me = N ? Bt(Nn(je), Pn(je), {
		min: o.xMin,
		max: o.xMax,
		step: o.xStep,
		ticks: 7,
		numeric: !0
	}) : null, Ne = N ? Me.min : K ? K.min : +!!p, Pe = N ? Me.max : K ? K.max : p ? Math.max(1, f, Pn(Ae.filter(Number.isFinite))) : Math.max(0, f - 1), Fe = N || o.categoryBetween === !1 ? 0 : .5, Ie = (e) => {
		let t = K ? K.fraction(e) : Pe === Ne && !Fe ? .5 : (e - Ne + Fe) / (Pe - Ne + 2 * Fe || 1);
		return W.x + (o.reverseCategories ? 1 - t : t) * W.w;
	}, Le = (e) => g ? W.y + W.h * (o.reverseCategories ? e : 1 - e) : W.x + W.w * (o.reverseCategories ? 1 - e : e), Re = (e, t = !1) => Le(K.fraction(e, t ? -K.inset : 0)), ze = (t, n) => K || N ? (n?.x || e.x)?.[t] : p ? n ? n.x?.[t] : t + 1 : t, Ve = (e, t) => Ie(ze(e, t)), He = o.categoryBetween !== !1, Ue = (e) => {
		let t = He ? e / Math.max(1, f) : f > 1 ? e / (f - 1) : .5;
		return g ? W.y + W.h * (o.reverseCategories ? t : 1 - t) : W.x + W.w * (o.reverseCategories ? 1 - t : t);
	}, We = (e, t) => {
		if (e == null) return g ? t ? W.y : G : t ? W.x + W.w : N ? Ie(b(null, Ne, Pe)) : W.x;
		if (K) return Le(K.crossing(e));
		if (N) return Ie(b(e, Ne, Pe));
		let n = Math.max(1, He ? f : f - 1);
		return Ue(b(e, 1, n + 1, 1) - 1);
	}, Ge = (e, t, n, r) => {
		let i = r?.divisor || 1;
		return t ? k(e / i, {
			fmt: "custom",
			code: t
		}) : Se(e / i, null, n / i);
	};
	if (g && M) {
		for (;;) {
			let e = Fn(H), t = e.map((e) => Hn(Ge(e, ne ? "0%" : o.yFormat || (le ? "0%" : ""), H.step, o.yUnits).trim(), o.yStyle)), n = 0, r = 0;
			e.forEach((e, a) => {
				if (!t[a]) return;
				let s = Ce(e, H, o.reverseValues), c = Te(e);
				n = Math.max(n, (6 - c + t[a] / 2) / Math.max(1e-9, 1 - s)), r = Math.max(r, (c + t[a] / 2 + 6 - i) / Math.max(1e-9, s));
			});
			let a = Math.max(0, W.w - 10), s = n + r;
			if (s > a && (n *= a / s, r *= a / s), W.x += n, W.w -= n + r, o.yStep > 0 || !e.some((n, r) => r > 0 && Math.abs(Te(n) - Te(e[r - 1])) < (t[r - 1] + t[r]) / 2 + o.yStyle.size / 2)) break;
			let c = te(0, H.step * 2, 1).step;
			if (!Number.isFinite(c) || c <= H.step || c > H.max - H.min) break;
			Object.assign(H, ue(ce, {
				...de,
				step: c
			}));
		}
		ge = b(y.x, H.min, H.max);
		let e = Fn(H).map((e) => Ge(e, ne ? "0%" : o.yFormat || (le ? "0%" : ""), H.step, o.yUnits).trim()).filter(Boolean);
		if (e.length) {
			let t = e.map((e) => Gn(e, o.yStyle, Infinity, "none")), n = Math.max(...t.map((e) => e.ascent)), r = Math.max(...t.map((e) => e.height - e.ascent)), i = T(o.yLabelPosition) ? E ? W.y : G : We(y.y, S), a = (i - W.y) / W.h, s = E ? n + o.yStyle.size * .5 + 6 - i : i + o.yStyle.size * 1.5 + r + 6 - xe, c = E ? 1 - a : a, l = Math.min(Math.max(0, W.h - 10), Math.max(0, s) / Math.max(1e-9, c));
			E && (W.y += l), W.h -= l, G = W.y + W.h;
		}
	}
	let Ke = !g && M ? Math.max(0, ...Fn(H).map((e) => Hn(Ge(e, ne ? "0%" : o.yFormat || (le ? "0%" : ""), H.step, o.yUnits).trim(), o.yStyle))) : 0, qe = R ? Math.max(0, ...Fn(he).map((e) => Hn(Ge(e, o.y2Format, he.step, o.y2Units).trim(), o.y2Style))) : 0, Je = !g && t.yTitle ? o.yStyle.size * 1.6 : 0, Ye = L && t.y2Title ? o.y2Style.size * 1.6 : 0, Xe = () => {
		let e = (e, t, n, r, i, a) => {
			let o = T(e) ? t ? W.x + W.w : W.x : We(n, r);
			return {
				x: o + (t ? a : -a),
				fraction: (o - W.x) / W.w,
				width: i,
				high: t
			};
		}, t = e(o.yLabelPosition, E, y.y, S, Ke, 18), n = e(o.y2LabelPosition, D, y.y2 ?? "max", C, qe, 10), r = (e) => e.high ? [e.x, e.x + e.width] : [e.x - e.width, e.x], i = r(t), a = r(n);
		return M && R && E === D && i[0] < a[1] && a[0] < i[1] && (n.x = t.x + (D ? 1 : -1) * (t.width + 10 + Je), n.fraction = t.fraction), {
			primary: t,
			secondary: n
		};
	};
	if (!g && (M || Je)) {
		let e = Ke + 28 + Je, t = Math.min(Math.max(0, W.w - 10), Math.max(0, e - (E ? i - W.x - W.w : W.x)));
		E || (W.x += t), W.w = Math.max(10, W.w - t);
	}
	if (R || Ye) {
		let e = Xe().secondary, t = D ? e.x + e.width + 10 + Ye - i : 10 + Ye - e.x + e.width, n = D ? e.fraction : 1 - e.fraction, r = Math.min(Math.max(0, W.w - 10), Math.max(0, t) / Math.max(1e-9, n));
		D || (W.x += r), W.w -= r;
	}
	let Ze = K || N ? Me?.step || o.xStep || (K && o.xTimeUnit !== "days" ? 1 : Math.max(1, te(K ? K.unitOf(Ne) : Ne, K ? K.unitOf(Pe) : Pe, Math.max(2, Math.floor((g ? W.h : W.w) / 130))).step)) : 1, Qe = K ? K.ticks(Ze, o.xTimeUnit) : N ? Fn({
		min: Ne,
		max: Pe,
		step: Ze
	}) : [], $e = K?.ticks(Ze, o.xTimeUnit, !0), et = K || N ? Qe.map((t) => Ge(t, o.xFormat || e.xStyle?.code, Ze, N ? o.xUnits : null)) : e.categories.map((t, n) => o.xFormat && !o.xSourceLinked && e.categoryValues?.[n] != null ? k(e.categoryValues[n], {
		fmt: "custom",
		code: o.xFormat
	}) : t), tt = et.map((e) => Gn(e, o.xStyle, K || N ? Infinity : be(o.xRotation, !g), o.xWrap)), nt = Math.max(o.xStyle.size, ...tt.map((e) => e.width)), rt = o.xRotation || (!g && !K && !N && o.xRotationAuto !== !1 && I > 0 && nt > W.w / Math.max(1, f) ? -45 : 0);
	rt !== o.xRotation && (tt = et.map((e) => Gn(e, o.xStyle, be(rt, !g), o.xWrap)));
	let it = Math.max(o.xStyle.size, ...tt.map((e) => e.height)), at = tt.some((e) => e.lines.length > 1), ot = Un(Math.max(o.xStyle.size, ...tt.map((e) => e.width)), it, rt);
	if (g && t.xTitle) {
		let e = T(o.xLabelPosition) ? Number(j) : Ce(b(y.x, me.min, me.max), me, o.reverseValues), t = W.x + e * W.w, n = (A ? ot.width + 10 : 0) + o.xStyle.size * 2 + 6 - (j ? i - t : t), r = j ? e : 1 - e, a = Math.min(Math.max(0, W.w - 10), Math.max(0, n) / Math.max(1e-9, r));
		j || (W.x += a), W.w -= a;
	}
	if (!g && !K && !N && A && !o.dataTable && !o.plot && f > 1) {
		let e = (e) => Wn(e.width, o.xStyle.size, rt, j, e.height, e.ascent), t = e(tt[o.reverseCategories ? f - 1 : 0]).left + 6, n = i - e(tt[o.reverseCategories ? 0 : f - 1]).right - 6, r = o.categoryBetween === !1 ? 0 : .5 / f, a = 1 - r, s = Math.max(W.x, (t - r * (W.x + W.w)) / a), c = Math.min(W.x + W.w, (n - r * s) / a);
		a * s + r * c < t && (s = Math.max(s, (a * t - r * n) / (a - r)), c = Math.min(c, (a * n - r * t) / (a - r))), W.x = Math.min(W.x + Math.max(0, W.w - 10), s), W.w = Math.max(10, c - W.x);
	}
	let st = g ? ot.cos : ot.sin, ct = g ? ot.height : ot.width, lt = st > 1e-6 ? Math.min(ct, (it + o.xStyle.size * .2) / st) : ct, ut = o.xLabelSkip || Math.max(1, Math.ceil(f / Math.max(1, Math.floor((g ? W.h : W.w) / (g ? Math.max(o.xStyle.size * 1.5, lt) : lt)))));
	if (!g && !K && !N && A && !o.dataTable && !j && (!o.plot && rt || at)) {
		let e = t.legend && t.legendPos === "bottom" ? (U?.y ?? (_e && o.legend ? o.legend.y : .91) * a) - o.legendStyle.size : a - (t.xTitle ? o.xStyle.size * 1.6 : 6), n = rt ? ot.height + 6 : it + o.xStyle.size * .7;
		W.h = Math.max(10, Math.min(W.h, e - W.y - n)), G = W.y + W.h;
	}
	if (!g && A && j) {
		let e = (o.plot ? 0 : Math.max(t.title ? (o.title?.y ?? .035) * a + o.titleStyle.size * 1.2 : 0, U && t.legendPos === "top" ? U.y + U.h : 0)) + (rt ? ot.height + 6 : Math.max(o.xStyle.size, ...tt.map((e) => e.height + e.ascent - o.xStyle.size * .5)) + 6), n = Math.min(Math.max(0, W.h - 10), Math.max(0, e - W.y));
		W.y += n, W.h -= n;
	}
	let dt = or(e, t, W, t.legend && t.legendPos === "bottom" ? Math.min(a, (U?.y ?? (_e && o.legend ? o.legend.y : .91) * a) - o.legendStyle.size) : a - (_ ? v.size * 1.6 : o.dataTable?.style.size / 2 || 0), !o.plot, g ? o.yStyle.size * 2 : N ? o.xStyle.size * 2 : 0);
	if (dt && (G = W.y + W.h), s.push(`<rect data-el="plotArea" x="${X(W.x)}" y="${X(W.y)}" width="${X(W.w)}" height="${X(W.h)}" fill="${o.plotFill && o.plotFill !== "none" ? Y(o.plotFill) : "transparent"}"${tr(o, "plotArea")}/>`), o.plotStroke !== "none" && (o.plotStroke || o.plotStrokeWidth != null || o.plotStrokeDash)) {
		let e = o.plotStrokeWidth ?? 1, t = Be[o.plotStrokeDash] || [];
		s.push(`<rect class="chart-plot-border" x="${X(W.x)}" y="${X(W.y)}" width="${X(W.w)}" height="${X(W.h)}" fill="none" stroke="${Y(o.plotStroke || "#000000")}" stroke-width="${e || 1}"${e === 0 ? " vector-effect=\"non-scaling-stroke\"" : ""}${t.length ? ` stroke-dasharray="${t.map((t) => t * (e || 1)).join(" ")}"` : ""}/>`);
	}
	let ft = (e, t, n, r, i) => {
		let a = o.gridlineStyles?.[e], c = e === "x" ? w?.xGridColor : e === "y" ? w?.yGridColor : null, l = a?.color && a.color !== "none" ? a.color : c;
		s.push(`<line class="chart-gridline chart-gridline-${e}" x1="${X(t)}" y1="${X(n)}" x2="${X(r)}" y2="${X(i)}" stroke="${Y(l || (e === "x" ? o.xStyle : e === "y2" ? o.y2Style : o.yStyle).color)}" stroke-opacity="${l ? 1 : .15}" stroke-width="${a?.width || 1}"${a?.width === 0 ? " vector-effect=\"non-scaling-stroke\"" : ""} data-el="gridlines-${e}"/>`);
	}, pt = (e, t, n, r = !1) => {
		let i = o.axisStyles?.[e];
		if (!i || i.color === "none" || i.minorTick === "none") return [];
		let a = i.minorTimeUnit || "days", s = i.minorUnit || (r ? 1 : t.step / 5), c = r ? K.ticks(s, a, !0) : Fn({
			...t,
			step: s
		}), l = 0;
		return c.filter((e) => {
			for (; l + 1 < n.length && n[l + 1] <= e;) l++;
			return ![n[l], n[l + 1]].some((n) => n != null && Math.abs(e - n) <= Math.max(Math.min(s, t.step) * 1e-8, 2 ** -52 * Math.max(Math.abs(e), Math.abs(n))));
		});
	}, mt = (e, t, n, r, i, a, c, l) => {
		let u = o.axisStyles?.[e];
		if (!u || l || u.color === "none") return;
		let d = u.width ?? 1, f = Be[u.dash] || [], p = `stroke="${Y(u.color || "#000000")}" stroke-width="${d || 1}"${d === 0 ? " vector-effect=\"non-scaling-stroke\"" : ""}`, m = (t, n, r, i, a, o = !1) => s.push(`<line class="${t} chart-axis-${e}" x1="${X(n)}" y1="${X(r)}" x2="${X(i)}" y2="${X(a)}" ${p}${o && f.length ? ` stroke-dasharray="${f.map((e) => e * (d || 1)).join(" ")}"` : ""} data-el="${e === "x" ? "xAxis" : e === "y" ? "yAxis" : "y2Axis"}"/>`);
		t ? m("chart-axis-line", n, r, n, i, !0) : m("chart-axis-line", r, n, i, n, !0);
		let h = (t ? 1 : -1) * ((e === "x" ? x : e === "y2" ? C : S) ? 1 : -1), g = (e, r, i, a) => {
			if (r === "none") return;
			let o = r === "out" ? 0 : -i, s = r === "in" ? 0 : i;
			for (let r of e) t ? m(`chart-axis-tick chart-axis-tick-${a}`, n + h * o, r, n + h * s, r) : m(`chart-axis-tick chart-axis-tick-${a}`, r, n + h * o, r, n + h * s);
		};
		g(a, u.majorTick, 5, "major"), g(c, u.minorTick, 3, "minor");
	}, ht = Fn(H), gt = L ? Fn(he) : [], _t = o.axisStyles?.x?.tickSkip || 1, vt = (e) => !o.axisStyles?.x || K || N || !f ? [] : Array.from({ length: Math.min(5001, Math.max(0, Math.floor(((He ? f : f - 1) - e) / _t) + 1)) }, (t, n) => Ue(e + n * _t)), q = vt(0), J = vt(_t / 2), yt = Ce(b(y.x, me.min, me.max), me, o.reverseValues), bt = g ? W.x + yt * W.w : G - yt * W.h;
	mt("x", g, bt, g ? W.y : W.x, g ? G : W.x + W.w, K ? $e.map((e) => Re(e, !0)) : N ? Qe.map(Ie) : q, K || N ? pt("x", {
		min: Ne,
		max: Pe,
		step: Ze
	}, $e || Qe, !!K).map((e) => K ? Re(e, !0) : Ie(e)) : J, o.hideXAxis), !g && !o.hideXAxis && !o.axisStyles?.x && s.push(`<line x1="${X(W.x)}" y1="${X(bt)}" x2="${X(W.x + W.w)}" y2="${X(bt)}" stroke="${Y(o.xStyle.color)}" stroke-opacity=".1" stroke-width=".5"/>`);
	let xt = We(y.y, S), St = We(y.y2 ?? "max", C), Ct = Xe(), wt = T(o.yLabelPosition) ? g ? E ? W.y : G : E ? W.x + W.w : W.x : xt;
	if (mt("y", !g, xt, g ? W.x : W.y, g ? W.x + W.w : G, ht.map(g ? Te : we), pt("y", H, ht).map(g ? Te : we), o.hideYAxis), L && mt("y2", !0, St, W.y, G, gt.map(ke), pt("y2", he, gt).map(ke), o.hideY2Axis), o.xGridlines ?? (w?.xGrid && t.gridlines)) {
		if (K) for (let e of $e) {
			let t = Re(e, !0);
			g ? ft("x", W.x, t, W.x + W.w, t) : ft("x", t, W.y, t, G);
		}
		else if (N) for (let e of Qe) ft("x", Ie(e), W.y, Ie(e), G);
		else if (o.categoryBetween !== !1) for (let e = 0; e <= f; e++) {
			let t = e / Math.max(1, f);
			g ? ft("x", W.x, W.y + t * W.h, W.x + W.w, W.y + t * W.h) : ft("x", W.x + t * W.w, W.y, W.x + t * W.w, G);
		}
		else e.categories.forEach((e, t) => {
			g ? ft("x", W.x, Oe(t), W.x + W.w, Oe(t)) : ft("x", Ve(t), W.y, Ve(t), G);
		});
	}
	l = c;
	for (let e of ht) {
		if (g) {
			let n = Te(e);
			if (t.gridlines && ft("y", n, W.y, n, G), !o.axisStyles?.y && !o.hideYAxis && o.valueTicks) {
				let e = S, t = xt;
				s.push(`<line x1="${X(n)}" y1="${X(t)}" x2="${X(n)}" y2="${X(t + (e ? -5 : 5))}" stroke="${Y(o.yStyle.color)}"/>`);
			}
			M && u(Ge(e, ne ? "0%" : o.yFormat || (le ? "0%" : ""), H.step, o.yUnits).trim(), n, wt + (E ? -o.yStyle.size * .5 : o.yStyle.size * 1.5), o.yStyle, "middle", "data-el=\"yAxis\"");
			continue;
		}
		let n = we(e);
		t.gridlines && ft("y", W.x, n, W.x + W.w, n), M && u(Ge(e, ne ? "0%" : o.yFormat || (le ? "0%" : ""), H.step, o.yUnits).trim(), Ct.primary.x, n + o.yStyle.size * .35, o.yStyle, E ? "start" : "end", "data-el=\"yAxis\"");
	}
	if (L) for (let e of gt) o.y2Gridlines && ft("y2", W.x, ke(e), W.x + W.w, ke(e)), R && u(Ge(e, o.y2Format, he.step, o.y2Units).trim(), Ct.secondary.x, ke(e) + o.y2Style.size * .35, o.y2Style, D ? "start" : "end", "data-el=\"y2Axis\"");
	if (g) {
		if (A) {
			let t = T(o.xLabelPosition) ? j ? W.x + W.w : W.x : bt, n = j ? 1 : -1;
			(K ? Qe : e.categories).forEach((e, r) => {
				if (!K && r % ut) return;
				let i = tt[r], a = K ? Re(e) : Oe(r), s = t + n * 10, c = a + i.ascent - i.height / 2 + o.xStyle.size * .05;
				if (rt) {
					let e = i.width, t = i.ascent - i.height / 2, r = rt * Math.PI / 180, o = Math.cos(r), l = Math.sin(r);
					s += n * (Un(e, i.height, rt).width - e * o) / 2 - t * l, c = a - n * e * l / 2 + t * o;
				}
				u(i.lines, s, c, o.xStyle, j ? "start" : "end", `data-el="xAxis"${rt ? ` transform="rotate(${rt} ${X(s)} ${X(c)})"` : ""}`);
			});
		}
	} else if (A && (!dt || N)) {
		let t = T(o.xLabelPosition) ? j ? W.y : G : bt, n = (e, n, r = o.xStyle.size) => j ? t - (n ? 6 + e.bottom : o.xStyle.size * .5 + r - o.xStyle.size) : t + (n ? 6 - e.top : o.xStyle.size * 1.5);
		if (K || N) for (let [e, t] of Qe.entries()) {
			let r = tt[e], i = Wn(r.width, o.xStyle.size, o.xRotation, j, r.height, r.ascent), a = Ie(t), s = n(i, o.xRotation, r.height);
			u(r.lines, a, s, o.xStyle, i.anchor, `data-el="xAxis"${o.xRotation ? ` transform="rotate(${o.xRotation} ${X(a)} ${X(s)})"` : ""}`);
		}
		else e.categories.forEach((e, t) => {
			if (t % ut) return;
			let r = tt[t], i = Wn(r.width, o.xStyle.size, rt, j, r.height, r.ascent), a = Ve(t), s = n(i, rt, r.height);
			u(r.lines, a, s, o.xStyle, i.anchor, `data-el="xAxis"${rt ? ` transform="rotate(${rt} ${X(a)} ${X(s)})"` : ""}`);
		});
	}
	l = s;
	let Tt = (e) => o.lines[e] || o.lineDefault || {
		width: 2,
		marker: !0,
		markerSize: 5
	}, Et = `chart-plot-${Math.random().toString(36).slice(2, 10)}`;
	s.push(`<defs><clipPath id="${Et}"><rect x="${X(W.x)}" y="${X(W.y - 1)}" width="${X(W.w)}" height="${X(W.h + 2)}"/></clipPath></defs>`);
	let Dt = w ? d.map((e, n) => {
		let r = w.series[n]?.gradient;
		if (t.colors?.[n] || !r?.stops.length) return wn(t, n);
		let i = r.angle * Math.PI / 180, a = Math.cos(i), o = Math.sin(i), c = `${Et}-gradient-${n}`;
		return s.push(`<defs><linearGradient id="${c}" x1="${X((1 - a) * 50)}%" y1="${X((1 - o) * 50)}%" x2="${X((1 + a) * 50)}%" y2="${X((1 + o) * 50)}%">${r.stops.map((e) => `<stop offset="${e.offset}" stop-color="${e.color}" stop-opacity="${e.opacity}"/>`).join("")}</linearGradient></defs>`), `url(#${c})`;
	}) : [], Ot = Math.max(1e-100, Pn(P.flat().map((e) => e.size))), kt = w ? Math.min(W.w, W.h) / 8 * w.scale / 100 : 0, At = [], jt = [], Mt = (...e) => {
		u(...e), jt.push(s.pop());
	};
	s.push(`<g clip-path="url(#${Et})">`), d.forEach((n, r) => {
		let i = wn(t, r), a = Tt(r), c = [], l = L && r === d.length - 1 ? ke : we;
		if (w) {
			let i = w.series[r], a = i?.labels, c = new Set(a?.points.filter((e) => e.hidden).map((e) => e.index)), l = Math.max(1, Math.ceil(f * d.length / On));
			P[r].forEach(({ x: u, y: d, size: f, i: p }) => {
				if (p % l || !kt) return;
				let m = kt * (w.sizeRepresents === "w" ? f / Ot : Math.sqrt(f / Ot));
				if (s.push(`<circle class="chart-bubble" cx="${X(Ie(u))}" cy="${X(we(d))}" r="${X(m)}" fill="${Dt[r]}" stroke="${i?.stroke || "none"}" stroke-width="${i?.strokeWidth ?? 1}" data-el="series" data-series="${r}" data-point="${p}"${tr(o, `series:${r}`)}><title>${Y(`${n.name}: (${An(u, e.xStyle)}, ${An(d, Ee(n, p))}), size ${An(n.sizes[p], Ee(n, p, null, "sizePointStyles"))}`)}</title></circle>`), t.labels && a && !c.has(p)) {
					let t = [
						a.series && n.name,
						a.category && An(u, e.xStyle),
						a.value && k(d, Ee(n, p)),
						a.size && k(n.sizes[p], Ee(n, p, null, "sizePointStyles"))
					].filter((e) => e !== !1);
					t.length && u >= Ne && u <= Pe && d >= H.min && d <= H.max && At.push({
						value: t.join(", "),
						x: Ie(u),
						y: we(d),
						r: m,
						labels: a
					});
				}
			});
			for (let e of ee[r]) {
				if (e.i % l) continue;
				let t = Ie(e.axis === "x" ? e.low : e.x), n = Ie(e.axis === "x" ? e.high : e.x), r = we(e.axis === "y" ? e.low : e.y), i = we(e.axis === "y" ? e.high : e.y), a = e.caps ? e.axis === "x" ? ` M ${X(t)} ${X(r - 3)} V ${X(r + 3)} M ${X(n)} ${X(i - 3)} V ${X(i + 3)}` : ` M ${X(t - 3)} ${X(r)} H ${X(t + 3)} M ${X(n - 3)} ${X(i)} H ${X(n + 3)}` : "";
				s.push(`<path class="chart-error-bar" data-axis="${e.axis}" d="M ${X(t)} ${X(r)} L ${X(n)} ${X(i)}${a}" fill="none" stroke="${e.color}" stroke-width="${e.width}"/>`);
			}
			return;
		}
		let h = p ? F.indexOf(r) : r < I ? r : -1;
		if (h >= 0) {
			let a = z ? 1 : I, c = 1 - (o.overlap || 0) / 100, l = 1 + (a - 1) * c, u = (g ? W.h : W.w) / (K ? K.span : Math.max(1, f)) / (l + o.gapWidth / 100), d = new Map((o.pointColors?.[r] || []).map((e) => [e.index, e.color])), p = o.bars?.[r], m = new Map((p?.points || []).map((e) => [e.index, e])), _ = o.valueLabels?.[r], v = new Map((_?.points || []).map((e) => [e.index, e])), y = Math.max(1, Math.ceil(f * I / On));
			n.values.forEach((a, f) => {
				if (!Number.isFinite(a) || f % y || K && !Number.isFinite(K.fraction(ze(f, n)))) return;
				let b = ae?.[r][f], x = g ? Te : we, S = x(b ? b.from : ge), C = (g ? Oe(f, n) : Ve(f, n)) - u * l / 2 + (z ? 0 : h * u * c), w = x(b ? b.to : a), T = m.get(f), E = d.get(f) || i, D = T?.shape || d.has(f) || T?.stroke != null || T?.strokeWidth != null || T?.strokeDash != null, O = p ? T || d.has(f) ? T?.invertIfNegative !== !1 : p.invertIfNegative !== !1 : !1, A = D ? null : p?.negativeColor, j = a < 0 && O && E !== "none", M = j ? A || "#ffffff" : E, N = d.has(f) ? null : T?.gradient || (t.colors?.[r] ? null : p?.gradient);
				if (!j && N?.stops.length) {
					let e = g ? Math.min(w, S) : C, t = g ? C : Math.min(w, S), n = g ? Math.abs(S - w) : u, i = g ? u : Math.abs(S - w), a = N.angle * Math.PI / 180, o = Math.cos(a), c = Math.sin(a);
					N.scaled && (o *= n, c *= i);
					let l = Math.hypot(o, c) || 1;
					o /= l, c /= l;
					let d = (Math.abs(o) * n + Math.abs(c) * i) / 2, p = `${Et}-bar-gradient-${r}-${f}`;
					s.push(`<defs><linearGradient id="${p}" gradientUnits="userSpaceOnUse" x1="${X(e + n / 2 - o * d)}" y1="${X(t + i / 2 - c * d)}" x2="${X(e + n / 2 + o * d)}" y2="${X(t + i / 2 + c * d)}">${N.stops.map((e) => `<stop offset="${e.offset}" stop-color="${e.color}" stop-opacity="${e.opacity}"/>`).join("")}</linearGradient></defs>`), M = `url(#${p})`;
				}
				let P = D ? T : p, ee = j && !A && (!P?.stroke || P.stroke === "none") ? "#000000" : P?.stroke || "none", F = P?.strokeWidth ?? 1, I = Be[P?.strokeDash] || [], L = `${n.name} · ${(n.categories || e.categories)[f]}: ${An(a, Ee(n, f))}`;
				s.push(`<rect class="chart-series ${g ? "chart-bar" : "chart-column"}" x="${X(g ? Math.min(w, S) : C)}" y="${X(g ? C : Math.min(w, S))}" width="${X(g ? Math.abs(S - w) : u)}" height="${X(g ? u : Math.abs(S - w))}" fill="${M}" stroke="${ee}" stroke-width="${F || 1}"${F === 0 ? " vector-effect=\"non-scaling-stroke\"" : ""}${I.length ? ` stroke-dasharray="${I.map((e) => e * (F || 1)).join(" ")}"` : ""} data-el="series" data-series="${r}" data-point="${f}"${tr(o, `series:${r}`)}><title>${Y(L)}</title></rect>`);
				let te = v.get(f), R = _ && {
					..._,
					...te,
					style: {
						..._.style,
						...te?.style
					}
				}, re = te?.hidden ?? _?.hidden.includes(f);
				if (t.labels && (!K || K.fraction(ze(f, n)) >= 0 && K.fraction(ze(f, n)) <= 1) && (b ? b.to : a) >= H.min && (b ? b.to : a) <= H.max && (!R || R.show && !re)) {
					let e = R?.numberFormat ? k(a, {
						fmt: "custom",
						code: R.numberFormat
					}) : ne && !R ? k(b.value, {
						fmt: "percent",
						dec: 0
					}) : An(a, Ee(n, f)), t = R ? R.position || (z ? "ctr" : "outEnd") : z && Math.abs(S - w) > (g ? Bn(e, o.yStyle.size) + 8 : o.yStyle.size * 1.5) ? "ctr" : "outEnd", i = [
						"ctr",
						"inEnd",
						"inBase"
					].includes(t), s = R?.style || (i ? {
						...o.yStyle,
						color: Sn(M)
					} : o.yStyle), c = Math.sign(w - S) || Math.sign(x(H.max) - x(H.min)) || 1, l = s.size * .3;
					if (g) {
						let n = t === "ctr" ? (w + S) / 2 : t === "inEnd" ? w - c * l : t === "inBase" ? S + c * l : w + c * 6, i = t === "ctr" ? "middle" : (t === "inEnd" ? -c : c) > 0 ? "start" : "end";
						Mt(e, n, C + u / 2 + s.size * .35, s, i, `data-el="dataLabels" data-series="${r}"`);
					} else {
						let n = t === "ctr" ? (w + S) / 2 + s.size * .35 : t === "inEnd" ? w - c * (l + s.size / 2) + s.size * .35 : t === "inBase" ? S + c * (l + s.size / 2) + s.size * .35 : w + (c < 0 ? -8 : s.size + 4);
						Mt(e, C + u / 2, n, s, "middle", `data-el="dataLabels" data-series="${r}"`);
					}
				}
			});
			return;
		}
		let _ = [];
		n.values.forEach((e, t) => {
			if (!Number.isFinite(e) && o.blanks === "span" && Number.isFinite(ze(t, n))) return;
			let i = !Number.isFinite(e) && o.blanks === "zero" ? 0 : e;
			!Number.isFinite(i) || !Number.isFinite(ze(t, n)) || K && !Number.isFinite(K.fraction(ze(t, n))) ? (_.length && c.push(_), _ = []) : _.push([
				Ve(t, n),
				l(se[r]?.[t]?.to ?? i),
				t
			]);
		}), _.length && c.push(_);
		for (let l of c) {
			let c = a.smooth ?? t.smooth ? En(l) : l.map(([e, t], n) => `${n ? "L" : "M"} ${X(e)} ${X(t)}`).join(" "), h = m || p && o.seriesTypes[r] === "area";
			if (h) {
				let e = se[r] ? [...l].reverse().map(([e, , t]) => `L ${X(e)} ${X(we(se[r][t].from))}`).join(" ") : `L ${X(l.at(-1)[0])} ${X(we(ge))} L ${X(l[0][0])} ${X(we(ge))}`;
				s.push(`<path class="chart-series chart-area" d="${c} ${e} Z" fill="${i}"${h && a.color ? ` stroke="${a.color}" stroke-width="${a.width}"` : ""} data-el="series" data-series="${r}"${tr(o, `series:${r}`)}><title>${Y(n.name)}</title></path>`);
			}
			let g = Be[a.dash] || [];
			a.visible !== !1 && !(h && o.excelLayout) && s.push(`<path class="chart-series" d="${c}" fill="none" stroke="${a.color || i}" stroke-width="${a.width}"${g.length ? ` stroke-dasharray="${g.map((e) => e * a.width).join(" ")}"` : ""} stroke-linejoin="round" stroke-linecap="round" data-el="series" data-series="${r}"${tr(o, `series:${r}`)}><title>${Y(n.name)}</title></path>`);
			let _ = Math.max(1, Math.ceil(f * d.length / On));
			for (let [c, d, f] of l) {
				if (f % _) continue;
				let l = `${n.name} · ${(n.categories || e.categories)[f]}: ${An(n.values[f], Ee(n, f))}`;
				!h && a.marker && s.push(dr(a.markerSymbol, c, d, ur(a), a.markerFill || i, a.markerStroke || i, l).replace(/^<(\w+) /, `<$1 data-el="series" data-series="${r}" data-point="${f}" `));
				let p = o.valueLabels?.[r];
				if (t.labels && n.values[f] != null && (!p?.position || p.show)) {
					let e = p?.numberFormat ? k(n.values[f], {
						fmt: "custom",
						code: p.numberFormat
					}) : An(n.values[f], Ee(n, f)), t = p?.position ? p.style : {
						...o.yStyle,
						size: 12
					}, i = p?.position, s = ur(a) / 2 + 4;
					i ? u(e, c + (i === "r" ? s : i === "l" ? -s : 0), d + (i === "t" ? -s : i === "b" ? s + t.size * .7 : t.size * .35), t, i === "r" ? "start" : i === "l" ? "end" : "middle", `data-el="dataLabels" data-series="${r}"`) : u(e, c, d - 8, t, "middle", "data-el=\"dataLabels\"");
				}
			}
		}
		if (t.trendline) {
			let e = n.values.map((e, t) => [ze(t, n), e]).filter((e) => e.every(Number.isFinite) && (!K || Number.isFinite(K.fraction(e[0])))), t = mr(e);
			if (t) {
				let n = Nn(e.map((e) => e[0])), r = Pn(e.map((e) => e[0]));
				s.push(`<line x1="${X(Ie(n))}" y1="${X(l(t.intercept + t.slope * n))}" x2="${X(Ie(r))}" y2="${X(l(t.intercept + t.slope * r))}" stroke="${i}" stroke-width="1.5" stroke-dasharray="5 4"/>`);
			}
		}
	}), s.push("</g>"), s.push(...c, ...jt);
	for (let e of At) {
		let t = e.labels.style, n = e.labels.position;
		u(e.value, e.x + (n === "l" ? -e.r - 4 : n === "r" ? e.r + 4 : 0), e.y + (n === "t" ? -e.r - 4 : n === "b" ? e.r + t.size : t.size * .35), t, n === "l" ? "end" : n === "r" ? "start" : "middle", "class=\"chart-data-label\"");
	}
	if (w && (!o.hideXAxis && !o.axisStyles?.x && w.xAxisColor && s.push(`<line x1="${X(W.x)}" y1="${X(bt)}" x2="${X(W.x + W.w)}" y2="${X(bt)}" stroke="${w.xAxisColor}"/>`), !o.hideYAxis && !o.axisStyles?.y && w.yAxisColor && s.push(`<line x1="${X(xt)}" y1="${X(W.y)}" x2="${X(xt)}" y2="${X(G)}" stroke="${w.yAxisColor}"/>`)), p && d.forEach((e, t) => {
		let n = o.dataLabels[t];
		if (!n || !e.labels) return;
		let r = new Map(n.points.map((e) => [e.index, e])), s = Math.max(1, Math.ceil(f * d.length / On));
		e.labels.forEach((t, o) => {
			let c = r.get(o);
			if (!t || c?.hidden || (c?.showRange ?? n.showRange) === !1 || o % s || !Number.isFinite(e.values[o]) || !Number.isFinite(e.x[o]) || e.values[o] < H.min || e.values[o] > H.max || (K ? !(K.fraction(e.x[o]) >= 0 && K.fraction(e.x[o]) <= 1) : e.x[o] < Ne || e.x[o] > Pe)) return;
			let l = c?.position || n.position, d = n.style.size, f = l === "r" ? 6 : l === "l" ? -6 : 0, p = l === "t" ? -d * .7 : l === "b" ? d * 1.2 : d * .35;
			u(t, Ie(e.x[o]) + f + (c?.dx || 0) * i, we(e.values[o]) + p + (c?.dy || 0) * a, n.style, l === "r" ? "start" : l === "l" ? "end" : "middle", "class=\"chart-data-label\"");
		});
	}), t.legend && d.length) {
		let e = o.legendStyle, n = t.legendPos === "right", r = _e && o.legend ? o.legend : {
			x: n ? .77 : .03,
			y: t.legendPos === "top" ? .12 : n ? .25 : .91,
			w: n ? .21 : .94,
			h: .06
		}, c = ve, l = U || (_e && o.legend ? Kn(c, e, i, a, t.legendPos, 0, {
			x: r.x * i,
			y: r.y * a,
			w: (r.w ?? .94) * i,
			h: r.h == null ? null : r.h * a
		}, n) : null), d = l ? {
			x: l.x,
			y: l.y,
			w: l.w,
			h: l.h
		} : {
			x: r.x * i,
			y: r.y * a,
			w: (r.w ?? .94) * i,
			h: n ? c.length * e.size * 1.7 : (r.h ?? .06) * a
		};
		s.push(`<g data-el="legend"${tr(o, "legend")}>`, rr(o.legendBox, d, e.size));
		let f = c.map(({ s: t }) => 30 + Bn(t.name, e.size)), h = Math.max(8, ((r.w ?? .94) * i - f.reduce((e, t) => e + t, 0)) / (f.length + 1)), g = r.x * i + (n ? 0 : h), _ = r.y * a + (n ? e.size * .75 : (r.h ?? .06) * a / 2);
		c.forEach(({ s: a, i: c, keyWidth: d }, v) => {
			let y = l?.entries[v];
			y && (g = y.x, _ = y.y);
			let b = y ? d : 26, x = y ? e.size * .65 : 10, S = wn(t, c), C = Tt(c);
			if (w ? s.push(`<circle cx="${X(g + (y ? b / 2 : 4))}" cy="${X(_)}" r="${y ? b / 2 : 4}" fill="${Dt[c]}"/>`) : m || (p ? ["area", "column"].includes(o.seriesTypes[c]) : c < I) ? s.push(`<rect x="${X(g)}" y="${X(_ - x / 2)}" width="${X(b)}" height="${X(x)}" fill="${S}"/>`) : (C.visible !== !1 && s.push(`<line x1="${X(g)}" y1="${X(_)}" x2="${X(g + b)}" y2="${X(_)}" stroke="${S}" stroke-width="${C.width}" stroke-linecap="round"/>`), C.marker && s.push(dr(C.markerSymbol, g + b / 2, _, Math.min(ur(C), e.size), C.markerFill || S, C.markerStroke || S, "", "chart-legend-marker"))), y) y.lines.forEach((t, n) => u(t, y.textX, y.baseline + n * l.lineH, e, "start", "class=\"chart-legend-label\""));
			else if (w && n) {
				let t = cr(a.name, Math.max(20, (r.w ?? .21) * i - 14), e);
				t.forEach((t, n) => u(t, g + 14, _ + e.size * (.3 + n * 1.2), e)), _ += Math.max(0, t.length - 1) * e.size * 1.2;
			} else u(a.name, g + (w ? 14 : 29), _ + e.size * .3, e);
			n ? _ += e.size * 1.7 : g += f[v] + h;
		}), s.push("</g>");
	}
	if (dt && s.push(sr(e, t, dt)), _ && u(_, W.x + W.w / 2, (U && t.legendPos === "bottom" ? U.y : a) - 6, v, "middle", `data-el="${g ? "yTitle" : "xTitle"}"`), g && t.xTitle) {
		let e = (T(o.xLabelPosition) ? j ? W.x + W.w : W.x : bt) + (j ? 1 : -1) * ((A ? ot.width + 10 : 0) + o.xStyle.size);
		u(t.xTitle, 0, 0, o.xStyle, "middle", `data-el="xTitle" transform="translate(${X(e)} ${X(W.y + W.h / 2)}) rotate(-90)"`);
	} else if (!g && t.yTitle) {
		let e = Xe().primary, n = e.x + (E ? 1 : -1) * (e.width + o.yStyle.size);
		u(t.yTitle, 0, 0, o.yStyle, "middle", `data-el="yTitle" transform="translate(${X(n)} ${X(W.y + W.h / 2)}) rotate(-90)"`);
	}
	if (Ye) {
		let e = Xe().secondary, n = e.x + (D ? 1 : -1) * (e.width + o.y2Style.size);
		u(t.y2Title, 0, 0, o.y2Style, "middle", `transform="translate(${X(n)} ${X(W.y + W.h / 2)}) rotate(-90)"`);
	}
	for (let [e, t, n, r] of [
		[
			o.yUnits,
			M,
			!g,
			E
		],
		[
			o.xUnits,
			N && A,
			!1,
			j
		],
		[
			o.y2Units,
			L && !o.hideY2Axis,
			!0,
			!0
		]
	]) {
		if (!e?.label || !t) continue;
		let o = Math.abs(e.rotation) > 45, s = e.layout ? e.layout.x * i : n && o ? r ? i - e.style.size : e.style.size * 1.5 : W.x, c = e.layout ? e.layout.y * a : n && o ? W.y + W.h / 2 : n || r ? W.y - e.style.size : Math.min(a - 4, G + e.style.size * 3);
		u(e.label, 0, 0, e.style, o ? "middle" : "start", `class="chart-display-units" transform="translate(${X(s)} ${X(c)}) rotate(${e.rotation})"`);
	}
	for (let e of o.annotations || []) {
		let { box: t, style: n } = e, r = t.x * i, o = t.y * a, c = (t.w ?? .2) * i, l = (t.h ?? .1) * a;
		s.push(`<rect class="chart-annotation-box" x="${X(r)}" y="${X(o)}" width="${X(c)}" height="${X(l)}" fill="${e.fill}" stroke="${e.stroke}"/>`), cr(e.text, Math.max(1, c - 8), n).slice(0, Math.max(1, Math.floor((l - 4) / (n.size * 1.2)))).forEach((t, i) => u(t, r + (e.align === "center" ? c / 2 : e.align === "right" ? c - 4 : 4), o + 2 + n.size * (1 + i * 1.2), n, e.align === "center" ? "middle" : e.align === "right" ? "end" : "start", "class=\"chart-annotation\""));
	}
	return s.push("</svg>"), s.join("");
}
function or(e, t, n, r, i, a = 0) {
	let o = t.appearance?.dataTable;
	if (!o || !e.categories.length || !e.series.length) return null;
	let { style: s } = o, c = s.size / 2, l = o.keys ? s.size * 2.5 : 0, u = c * 2 + l;
	for (let t of e.series) u = Math.max(u, Hn(t.name, s) + c * 2 + l);
	if (i) {
		let e = Math.max(0, Math.min(u + c, (n.x + n.w) / 3) - n.x);
		n.x += e, n.w = Math.max(1, n.w - e);
	}
	let d = Math.max(1, Math.min(u, n.x - c)), f = n.w / e.categories.length, p = e.categories.map((e) => cr(String(e), Math.max(1, f - 2 * c), s)), m = e.series.map((e) => cr(e.name, Math.max(1, d - l - c * 2), s)), h = [Math.max(1, ...p.map((e) => e.length)), ...m.map((e) => Math.max(1, e.length))].map((e) => (e * 1.2 + .6) * s.size), g = h.reduce((e, t) => e + t, 0), _ = Math.min(1, Math.max(1, r - n.y - s.size * 2 - a) / g), v = g * _;
	return n.h = Math.max(1, Math.min(n.h, r - n.y - v - a)), {
		x: n.x - d,
		y: n.y + n.h + a,
		heading: d,
		column: f,
		width: d + n.w,
		heights: h,
		height: v,
		scale: _,
		headLines: p,
		names: m,
		pad: c,
		keyWidth: l
	};
}
function sr(e, t, n) {
	let r = t.appearance.dataTable, i = r.style, { heading: a, column: o, width: s, heights: c, scale: l, headLines: u, names: d, pad: f, keyWidth: p } = n, m = c.reduce((e, t) => e + t, 0), h = [`<g class="chart-data-table" role="table" aria-label="Chart data" transform="translate(${X(n.x)} ${X(n.y)}) scale(1 ${X(l)})" font-family="${Y(O(i.font))}" font-size="${i.size}" fill="${Y(i.color)}"${i.bold ? " font-weight=\"700\"" : ""}${i.italic ? " font-style=\"italic\"" : ""}>`, `<rect width="${X(s)}" height="${X(m)}" fill="${Y(r.fill)}"/>`], g = (e, t, n, r, a, o, s = !1, c = 0) => {
		let l = s ? f + c : a / 2;
		h.push(`<svg x="${X(n)}" y="${X(r)}" width="${X(Math.max(0, a))}" height="${X(o)}" overflow="hidden" role="cell"><title>${Y(e)}</title>`), h.push(`<text x="${X(l)}" y="${X((o - t.length * i.size * 1.2) / 2 + i.size)}" text-anchor="${s ? "start" : "middle"}">`);
		for (let e = 0; e < t.length; e++) h.push(`<tspan x="${X(l)}" dy="${e ? X(i.size * 1.2) : 0}">${Y(t[e])}</tspan>`);
		h.push("</text></svg>");
	};
	h.push("<g role=\"row\">"), e.categories.forEach((e, t) => g(e, u[t], a + o * t, 0, o, c[0])), h.push("</g>");
	let _ = c[0];
	e.series.forEach((n, s) => {
		let l = c[s + 1], u = wn(t, s);
		if (h.push("<g role=\"row\">"), g(n.name, d[s], 0, _, a, l, !0, p), r.keys) {
			let n = f, r = _ + l / 2, o = Math.min(p - f, Math.max(0, a - f * 2)), c = t.type === "combo" ? t.appearance.seriesTypes?.[s] || (s === e.series.length - 1 ? "line" : "column") : t.type, d = t.appearance.lines?.[s];
			["line", "scatter"].includes(c) ? (d?.visible !== !1 && h.push(`<line class="chart-table-key" x1="${X(n)}" y1="${X(r)}" x2="${X(n + o)}" y2="${X(r)}" stroke="${Y(d?.color || u)}" stroke-width="${d?.width ?? 2}"/>`), d?.marker !== !1 && h.push(dr(d?.markerSymbol, n + o / 2, r, d?.markerSize == null ? i.size / 2 : Math.min(ur(d), i.size), d?.markerFill || u, d?.markerStroke || u, "", "chart-table-key chart-table-marker"))) : h.push(`<rect class="chart-table-key" x="${X(n)}" y="${X(r - i.size / 4)}" width="${X(o)}" height="${X(i.size / 2)}" fill="${Y(u)}"/>`);
		}
		e.categories.forEach((t, r) => {
			let i = n.values[r] == null ? "" : k(n.values[r], Ee(n, r, e.valueStyle));
			g(i, [i], a + o * r, _, o, l);
		}), h.push("</g>"), _ += l;
	});
	let v = "";
	if (r.outline && (v += `M ${X(a)} 0 H ${X(s)} V ${X(m)} H 0 V ${X(c[0])} H ${X(a)} Z `), r.horizontal) {
		let e = 0;
		for (let t = 0; t < c.length - 1; t++) e += c[t], v += `M ${t ? 0 : X(a)} ${X(e)} H ${X(s)} `;
	}
	if (r.vertical) for (let t = 0; t < e.categories.length; t++) v += `M ${X(a + t * o)} ${t ? 0 : X(c[0])} V ${X(m)} `;
	return v && h.push(`<path class="chart-table-borders" d="${v.trim()}" fill="none" stroke="${Y(r.stroke)}" stroke-width="${r.width}"/>`), h.push("</g>"), h.join("");
}
function cr(e, t, n) {
	let r = [];
	for (let i of e.split(/\r\n?|\n/)) {
		let e = "";
		for (let a of i.split(/[^\S\u00a0\u2007\u202f]+/)) e && Hn(e + " " + a, n) > t && (r.push(e), e = ""), e += (e ? " " : "") + a;
		r.push(e);
	}
	return r;
}
function lr(e, t, n) {
	let r = e.length, i = Math.ceil(r / n), a = [];
	for (let e = 0; e < r; e += i) {
		let n = e, o = -1;
		for (let a = e; a < Math.min(r, e + i); a++) {
			let e = 0;
			for (let n of t) n.values[a] != null && (e += Math.abs(n.values[a]));
			e > o && (o = e, n = a);
		}
		a.push(n);
	}
	let o = (e) => a.map((t) => e[t]);
	return {
		categories: o(e),
		series: t.map((e) => ({
			...e,
			values: o(e.values),
			...e.raw ? { raw: o(e.raw) } : {}
		}))
	};
}
var ur = (e) => (e?.markerSize ?? 5) * 4 / 3;
function dr(e, t, n, r, i, a, o = "", s = "chart-marker") {
	let c = r / 2, l = `fill="${Y(i)}" stroke="${Y(a)}" stroke-width="1"`, u = o ? `<title>${Y(o)}</title>` : "";
	return e === "none" ? "" : e === "square" ? `<rect class="${s}" x="${X(t - c)}" y="${X(n - c)}" width="${r}" height="${r}" ${l}>${u}</rect>` : e === "diamond" || e === "triangle" ? `<polygon class="${s}" points="${(e === "diamond" ? [
		[t, n - c],
		[t + c, n],
		[t, n + c],
		[t - c, n]
	] : [
		[t, n - c],
		[t + c, n + c],
		[t - c, n + c]
	]).map((e) => e.map(X).join(",")).join(" ")}" ${l}>${u}</polygon>` : [
		"plus",
		"x",
		"star",
		"dash",
		"dot"
	].includes(e) ? `<path class="${s}" d="${(e === "dot" ? [[
		t - c / 2,
		n,
		t + c / 2,
		n
	]] : e === "dash" ? [[
		t - c,
		n,
		t + c,
		n
	]] : e === "x" ? [[
		t - c,
		n - c,
		t + c,
		n + c
	], [
		t - c,
		n + c,
		t + c,
		n - c
	]] : [
		[
			t - c,
			n,
			t + c,
			n
		],
		[
			t,
			n - c,
			t,
			n + c
		],
		...e === "star" ? [[
			t - c,
			n - c,
			t + c,
			n + c
		], [
			t - c,
			n + c,
			t + c,
			n - c
		]] : []
	]).map(([e, t, n, r]) => `M${X(e)} ${X(t)}L${X(n)} ${X(r)}`).join("")}" ${l}>${u}</path>` : `<circle class="${s}" cx="${X(t)}" cy="${X(n)}" r="${X(c)}" ${l}>${u}</circle>`;
}
function fr(e, t, n, r) {
	let i = Math.max(120, n), a = Math.max(80, r), o = t.appearance, s = o.radar, c = e.series.slice(0, kn), l = e.categories, u = l.length, d = [`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${i} ${a}" width="${i}" height="${a}" role="img" aria-label="${Y(t.description || t.title || "Radar chart")}" style="${Dn}">`, `<rect width="${i}" height="${a}" fill="${Y(o.background)}"/>`], f = (e, t, n, r, i = "middle", a = "") => d.push(`<text x="${X(t)}" y="${X(n)}" text-anchor="${i}" font-family="${Y(O(r.font))}" font-size="${r.size}" fill="${Y(r.color)}"${r.bold ? " font-weight=\"700\"" : ""}${r.italic ? " font-style=\"italic\"" : ""} ${a}>${Y(e)}</text>`), p = t.title ? (o.title?.y ?? .035) * a + o.titleStyle.size : 0;
	t.title && f(t.title, o.title ? o.title.x * i : i / 2, p, o.titleStyle, o.title ? "start" : "middle");
	let m = c.map((e, t) => ({
		name: e.name,
		i: t,
		keyWidth: o.legendStyle.size * 1.5
	})).filter((e) => !o.legendHidden.includes(e.i)).slice(0, 12), h = o.legend && o.legendPos === t.legendPos ? o.legend : null, g = h ? {
		x: h.x * i,
		y: h.y * a,
		w: (h.w ?? .25) * i,
		h: (h.h ?? .1) * a
	} : t.legendPos === "right" ? {
		x: i * .76,
		y: Math.max(p + 12, a * .15),
		w: i * .23
	} : null, _ = t.legend && m.length ? Kn(m, o.legendStyle, i, a, t.legendPos, p, g, t.legendPos === "right") : null, v = p + 12 + (!h && _ && t.legendPos === "top" ? _.h + o.legendStyle.size : 0), y = !h && _ && t.legendPos === "right" ? _.x - 10 : i - 10, b = !h && _ && t.legendPos === "bottom" ? _.y - 10 : a - 10, x = o.plot ? {
		x: o.plot.x * i,
		y: o.plot.y * a,
		w: (o.plot.w ?? .8) * i,
		h: (o.plot.h ?? .7) * a
	} : {
		x: 10,
		y: v,
		w: Math.max(10, y - 10),
		h: Math.max(10, b - v)
	}, S = x.x + x.w / 2, C = x.y + x.h / 2, w = !o.hideXAxis && o.xLabelPosition !== "none", T = w ? Math.min(x.w * .3, Math.max(o.xStyle.size, ...l.map((e) => Hn(e, o.xStyle))) + 10) : 0, E = Math.max(1, Math.min(x.w / 2 - (o.plot ? 0 : T), x.h / 2 - (o.plot || !w ? 0 : o.xStyle.size * 1.5))), D = c.flatMap((e) => e.values).filter(Number.isFinite), A = Bt(Nn(D), Pn(D), {
		min: t.yMin,
		max: t.yMax,
		step: o.yStep,
		ticks: 5
	}), j = (e) => -Math.PI / 2 + (o.reverseCategories ? -1 : 1) * e / Math.max(1, u) * Math.PI * 2, M = (e, t) => [S + E * t * Math.cos(j(e)), C + E * t * Math.sin(j(e))], N = (e, t) => {
		let n = (t - A.min) / (A.max - A.min || 1);
		return M(e, Math.max(0, o.reverseValues ? 1 - n : n));
	}, P = (e) => l.map((t, n) => M(n, e).map(X).join(",")).join(" "), ee = (e, t = "#d9d9d9") => {
		let n = e?.color ?? t, r = e?.width ?? 1, i = Be[e?.dash];
		return `stroke="${Y(n)}" stroke-width="${r}"${i?.length ? ` stroke-dasharray="${i.map((e) => e * r).join(" ")}"` : ""}`;
	};
	if (u && o.plotFill && d.push(`<polygon points="${P(1)}" fill="${Y(o.plotFill)}"/>`), u && t.gridlines) for (let e of Fn(A)) {
		let t = (e - A.min) / (A.max - A.min || 1);
		d.push(`<polygon class="chart-radar-grid" points="${P(o.reverseValues ? 1 - t : t)}" fill="none" ${ee(o.gridlineStyles?.y)}/>`);
	}
	let F = o.xLabelSkip || Math.max(1, Math.ceil(u * o.xStyle.size * 1.4 / (2 * Math.PI * Math.max(1, E))));
	if (l.forEach((t, n) => {
		if (o.xGridlines) {
			let e = M(n, 1);
			d.push(`<line x1="${X(S)}" y1="${X(C)}" x2="${X(e[0])}" y2="${X(e[1])}" ${ee(o.gridlineStyles?.x)}/>`);
		}
		if (!w || n % F) return;
		let r = M(n, 1 + (o.xStyle.size * .8 + 4) / E), i = Math.cos(j(n)), a = o.xFormat && !o.xSourceLinked && e.categoryValues?.[n] != null ? k(e.categoryValues[n], {
			fmt: "custom",
			code: o.xFormat
		}) : t;
		f(a, r[0], r[1] + o.xStyle.size * .35, o.xStyle, Math.abs(i) < .1 ? "middle" : i > 0 ? "start" : "end", "class=\"chart-radar-category\"");
	}), u && !o.hideYAxis) {
		let t = M(0, 1);
		if (d.push(`<line class="chart-axis-line chart-axis-y" x1="${X(S)}" y1="${X(C)}" x2="${X(t[0])}" y2="${X(t[1])}" ${ee(o.axisStyles?.y, o.yStyle.color)}/>`), o.yLabelPosition !== "none") for (let t of Fn(A)) {
			let n = N(0, t), r = o.yUnits?.divisor || 1;
			f(o.yFormat ? k(t / r, {
				fmt: "custom",
				code: o.yFormat
			}) : Se(t / r, e.valueStyle, A.step / r), n[0] - o.yStyle.size * .5, n[1] + o.yStyle.size * .35, o.yStyle, "end", "class=\"chart-radar-value\"");
		}
	}
	let I = `radar-${Math.random().toString(36).slice(2, 10)}`;
	d.push(`<defs><clipPath id="${I}"><circle cx="${X(S)}" cy="${X(C)}" r="${X(E)}"/></clipPath></defs>`);
	let L = (...e) => d.push(dr(...e)), te = c.map((e, n) => {
		let r = s.series[n] || {}, i = o.lines[n] || {}, a = wn(t, n), c = t.colors?.[n] || r.fill || a;
		if (!t.colors?.[n] && r.gradient?.stops.length) {
			let e = r.gradient, t = e.angle * Math.PI / 180, i = Math.cos(t), a = Math.sin(t), o = `${I}-fill-${n}`;
			d.push(`<defs><linearGradient id="${o}" x1="${X((1 - i) * 50)}%" y1="${X((1 - a) * 50)}%" x2="${X((1 + i) * 50)}%" y2="${X((1 + a) * 50)}%">${e.stops.map((e) => `<stop offset="${e.offset}" stop-color="${e.color}" stop-opacity="${e.opacity}"/>`).join("")}</linearGradient></defs>`), c = `url(#${o})`;
		}
		let l = i.visible === !1 ? "none" : (s.style === "filled" ? r.stroke : t.colors?.[n] || r.stroke) || a, u = ee({
			color: l,
			width: i.width ?? 2,
			dash: r.dash
		});
		return {
			appearance: r,
			line: i,
			color: a,
			fill: c,
			attrs: u
		};
	});
	if (c.forEach((n, r) => {
		let { appearance: i, line: a, color: p, fill: m, attrs: h } = te[r], g = l.map((e, t) => Number.isFinite(n.values[t]) ? N(t, n.values[t]) : s.blanks === "zero" ? N(t, 0) : null), _ = [];
		if (g.length && (s.blanks === "span" || g.every(Boolean))) _.push(g.filter(Boolean));
		else if (g.length) {
			let e = g.findIndex((e) => !e), t = [];
			for (let n = 1; n <= g.length; n++) {
				let r = g[(e + n) % g.length];
				r ? t.push(r) : t.length && (_.push(t), t = []);
			}
			t.length && _.push(t);
		}
		d.push(`<g clip-path="url(#${I})">`);
		for (let e of _) if (e.length) {
			let t = s.blanks === "span" || g.every(Boolean), r = e.map((e, t) => `${t ? "L" : "M"}${X(e[0])} ${X(e[1])}`).join("") + (t ? "Z" : "");
			d.push(`<path class="chart-radar-series" d="${r}" fill="${s.style === "filled" ? m : "none"}" ${h}><title>${Y(n.name)}</title></path>`);
		}
		d.push("</g>"), u * c.length <= 2e3 && g.forEach((t, r) => {
			!t || !Number.isFinite(n.values[r]) || n.values[r] < A.min || n.values[r] > A.max || a.marker && L(i.markerSymbol || "circle", t[0], t[1], ur(a), a.markerFill || p, a.markerStroke || p, `${n.name} · ${l[r]}: ${An(n.values[r], Ee(n, r, e.valueStyle))}`, "chart-radar-marker");
		}), t.labels && u * c.length <= 2e3 && g.forEach((t, i) => {
			let a = o.valueLabels[r], s = a?.points?.find((e) => e.index === i);
			if (!t || !Number.isFinite(n.values[i]) || n.values[i] < A.min || n.values[i] > A.max || s?.hidden || a?.hidden.includes(i) || (s?.show ?? a?.show) === !1) return;
			let c = s?.style ? {
				...a.style,
				...s.style
			} : a?.style || o.yStyle, l = s?.numberFormat ?? a?.numberFormat;
			f(l ? k(n.values[i], {
				fmt: "custom",
				code: l
			}) : k(n.values[i], Ee(n, i, e.valueStyle)), t[0], t[1] - c.size * .6, c, "middle", "class=\"chart-data-label\"");
		});
	}), u && o.plotStroke && o.plotStroke !== "none" && d.push(`<polygon points="${P(1)}" fill="none" ${ee({
		color: o.plotStroke,
		width: o.plotStrokeWidth,
		dash: o.plotStrokeDash
	})}/>`), _) for (let e of _.entries) {
		let { appearance: t, line: n, color: r, fill: i, attrs: a } = te[e.i], c = e.y;
		d.push(`<g class="chart-radar-legend-key" data-series="${e.i}">`), s.style === "filled" ? d.push(`<rect x="${X(e.x)}" y="${X(c - o.legendStyle.size * .25)}" width="${X(e.keyWidth)}" height="${X(o.legendStyle.size * .5)}" fill="${Y(i)}" ${a}/>`) : d.push(`<line x1="${X(e.x)}" y1="${X(c)}" x2="${X(e.x + e.keyWidth)}" y2="${X(c)}" ${a}/>`), n.marker && L(t.markerSymbol || "circle", e.x + e.keyWidth / 2, c, Math.min(ur(n), o.legendStyle.size), n.markerFill || r, n.markerStroke || r, "", "chart-radar-legend-marker"), d.push("</g>"), e.lines.forEach((t, n) => f(t, e.textX, e.baseline + n * _.lineH, o.legendStyle, "start"));
	}
	t.xTitle && f(t.xTitle, S, a - 4, o.xStyle), t.yTitle && f(t.yTitle, 0, 0, o.yStyle, "middle", `transform="translate(${o.yStyle.size} ${X(C)}) rotate(-90)"`);
	for (let e of o.annotations || []) {
		let { box: t, style: n } = e, r = t.x * i, o = t.y * a, s = (t.w ?? .2) * i, c = (t.h ?? .1) * a;
		d.push(`<rect class="chart-annotation-box" x="${X(r)}" y="${X(o)}" width="${X(s)}" height="${X(c)}" fill="${e.fill}" stroke="${e.stroke}"/>`), cr(e.text, Math.max(1, s - 8), n).slice(0, Math.max(1, Math.floor((c - 4) / (n.size * 1.2)))).forEach((t, i) => f(t, r + (e.align === "center" ? s / 2 : e.align === "right" ? s - 4 : 4), o + 2 + n.size * (1 + i * 1.2), n, e.align === "center" ? "middle" : e.align === "right" ? "end" : "start", "class=\"chart-annotation\""));
	}
	return d.push("</svg>"), d.join("");
}
function pr(e, t, n, r, i) {
	let { categories: a, series: o } = e, s = a.length;
	if (s < 3) return `<text x="${n / 2}" y="${(r + i) / 2}" text-anchor="middle" font-size="13" fill="var(--ink-3)">A radar chart needs at least three categories</text>`;
	let c = n / 2, l = r + (i - r) / 2, u = Ln(a, 14), d = Math.min(70, Pn(a.map((e) => Bn(u(e), 11))) + 8), f = Math.max(20, Math.min(n / 2 - d - 6, (i - r) / 2 - 18)), p = Math.max(3, Math.floor(2 * Math.PI * f));
	s > p && ({categories: a, series: o} = lr(a, o, p), s = a.length, u = Ln(a, 14)), o.length > kn && (o = o.slice(0, kn));
	let m = s * o.length <= On, h = Math.max(1, Math.ceil(s * 14 / (2 * Math.PI * (f + 10)))), g = 0;
	for (let e of o) for (let t of e.values) t != null && t > g && (g = t);
	let _ = t.yMax > 0 ? t.yMax : null, v = te(0, _ ?? (g || 1), 4), y = _ ?? v.max, b = e.valueStyle || null, x = (e) => -Math.PI / 2 + e / s * Math.PI * 2, S = (e, t) => [c + f * Math.max(0, t) / y * Math.cos(x(e)), l + f * Math.max(0, t) / y * Math.sin(x(e))], C = [];
	for (let e of Fn({
		min: v.step,
		max: y,
		step: v.step
	})) {
		let t = a.map((t, n) => S(n, e).map(X).join(",")).join(" ");
		C.push(`<polygon points="${t}" fill="none" stroke="var(--grid)" stroke-width="1"/>`), e < y - v.step / 2 && C.push(`<text x="${X(c + 4)}" y="${X(l - f * e / y - 2)}" font-size="10" fill="var(--ink-3)">${Y(Se(e, b))}</text>`);
	}
	return a.forEach((e, t) => {
		if (t % h) return;
		let [n, r] = S(t, y);
		C.push(`<line x1="${X(c)}" y1="${X(l)}" x2="${X(n)}" y2="${X(r)}" stroke="var(--grid)" stroke-width="1"/>`);
		let i = c + (f + 10) * Math.cos(x(t)), a = l + (f + 10) * Math.sin(x(t)), o = Math.abs(Math.cos(x(t))) < .2 ? "middle" : Math.cos(x(t)) > 0 ? "start" : "end";
		C.push(`<text x="${X(i)}" y="${X(a + 4)}" text-anchor="${o}" font-size="11" fill="var(--ink-2)">${Y(u(e))}</text>`);
	}), o.forEach((e, n) => {
		let r = xn(t, n), i = e.values.map((e, t) => e == null ? null : S(t, e));
		if (i.every((e) => e)) C.push(`<polygon points="${i.map((e) => e.map(X).join(",")).join(" ")}" fill="${r}" fill-opacity="0.18" stroke="${r}" stroke-width="2" stroke-linejoin="round"/>`);
		else {
			let e = i.filter(Boolean).map((e) => e.map(X).join(",")).join(" ");
			e && C.push(`<polyline points="${e}" fill="none" stroke="${r}" stroke-width="2" stroke-linejoin="round"/>`);
		}
		m && i.forEach((n, i) => {
			n && (C.push(`<circle cx="${X(n[0])}" cy="${X(n[1])}" r="3" fill="${r}"><title>${Y(`${e.name} · ${a[i]}: ${An(e.values[i], Ee(e, i, b))}`)}</title></circle>`), t.labels && C.push(`<text x="${X(n[0])}" y="${X(n[1] - 6)}" text-anchor="middle" font-size="10" fill="var(--ink-2)">${Y(e.pointStyles?.[i] ? k(e.values[i], e.pointStyles[i]) : jn(e.values[i], Mn(e, b)))}</text>`));
		});
	}), C.join("");
}
function mr(e) {
	let t = e.filter((e) => e && e[0] != null && e[1] != null);
	if (t.length < 2) return null;
	let n = t.length, r = t.reduce((e, t) => e + t[0], 0) / n, i = t.reduce((e, t) => e + t[1], 0) / n, a = 0, o = 0;
	for (let [e, n] of t) a += (e - r) ** 2, o += (e - r) * (n - i);
	if (!a) return null;
	let s = o / a, c = i - s * r;
	return Number.isFinite(s) && Number.isFinite(c) ? {
		slope: s,
		intercept: c
	} : null;
}
function hr(e, t, n) {
	return e.colors?.[t] || n.get(t) || e.appearance?.pie?.varyColors === !1 && e.appearance.pie.color || xn(e, t);
}
function gr(e, t, n, r) {
	let i = Math.max(120, n), a = Math.max(80, r), o = t.appearance, s = [
		`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${i} ${a}" width="${i}" height="${a}" role="img" aria-label="${Y(t.description || t.title || `${t.type} chart`)}" style="${Dn}">`,
		$n(o, i, a),
		er(o)
	], c = (e, t, n, r, i = "start", a = "") => `<text ${a} x="${X(t)}" y="${X(n)}" text-anchor="${i}" font-family="${Y(O(r.font))}" font-size="${r.size}"${r.bold ? " font-weight=\"700\"" : ""}${r.italic ? " font-style=\"italic\"" : ""} fill="${Y(r.color)}">${Y(e)}</text>`;
	if (t.title) {
		let e = o.title ? o.title.x * i : i / 2, n = (o.title?.y ?? .025) * a + o.titleStyle.size;
		s.push(nr(o.titleBox, o.effects?.title, t.title, e, n, o.titleStyle, o.title ? "start" : "middle", "title"), c(t.title, e, n, o.titleStyle, o.title ? "start" : "middle", "data-el=\"title\""));
	}
	let l = t.legendPos === o.legendPos, u = t.legendPos === "right", d = new Map((o.pointColors[0] || []).map((e) => [e.index, e.color])), f = e.categories.map((e, t) => ({
		name: e,
		i: t
	})).filter(({ i: e }) => !o.legendHidden.includes(e)).slice(0, 12), p = t.title ? o.titleStyle.size + 24 : 10, m = a - 10, h = i - 10;
	if (t.legend && f.length) {
		s.push(`<g data-el="legend"${tr(o, "legend")}>`);
		let e = s.length, n = o.legendStyle, r = n.size * 1.7, g = l && o.legend, _ = g || !u ? Kn(f.map((e) => ({
			...e,
			keyWidth: n.size * .65
		})), n, i, a, t.legendPos, t.title ? (o.title?.y ?? .025) * a + o.titleStyle.size : 0, g ? {
			x: g.x * i,
			y: g.y * a,
			w: (g.w ?? .95) * i,
			h: g.h == null ? null : g.h * a
		} : null, u) : null;
		if (_) {
			for (let e of _.entries) s.push(`<rect x="${X(e.x)}" y="${X(e.y - e.keyWidth / 2)}" width="${X(e.keyWidth)}" height="${X(e.keyWidth)}" fill="${Y(hr(t, e.i, d))}"/>`), e.lines.forEach((t, r) => s.push(c(t, e.textX, e.baseline + r * _.lineH, n, "start", "class=\"chart-legend-label\"")));
			s.splice(e, 0, rr(o.legendBox, _, n.size)), u ? h = _.x - 10 : t.legendPos === "top" ? p = Math.max(p, _.y + _.h + n.size / 2) : m = _.y - n.size / 2;
		} else {
			let g = l && o.legend ? o.legend : {
				x: u ? .77 : .025,
				y: t.legendPos === "top" ? p / a : u ? .2 : .92,
				w: u ? .21 : .95,
				h: .06
			}, _ = (g.w ?? .95) * i, v = f.map((e) => n.size + 6 + Bn(e.name, n.size)), y = [[]], b = 0;
			f.forEach((e, t) => {
				y.at(-1).length && (u || b + v[t] + 12 > _) && (y.push([]), b = 0), y.at(-1).push({
					...e,
					width: v[t]
				}), b += v[t] + 12;
			});
			let x = !o.legend && t.legendPos === "bottom" ? a - y.length * r - 8 : g.y * a;
			y.forEach((e, a) => {
				let o = u ? 0 : Math.max(8, (_ - e.reduce((e, t) => e + t.width, 0)) / Math.max(1, e.length - 1)), l = g.x * i, f = x + a * r + n.size;
				for (let { name: r, i, width: a } of e) s.push(`<rect x="${X(l)}" y="${X(f - n.size * .7)}" width="${X(n.size * .65)}" height="${X(n.size * .65)}" fill="${Y(hr(t, i, d))}"/>`), s.push(c(r, l + n.size + 4, f, n)), l += a + o;
			}), s.splice(e, 0, rr(o.legendBox, {
				x: g.x * i,
				y: x,
				w: _,
				h: y.length * r
			}, n.size)), u ? h = g.x * i - 10 : t.legendPos === "top" ? p = x + y.length * r + 8 : m = x - 8;
		}
		s.push("</g>");
	}
	let g = o.plot, _ = g ? {
		x: g.x * i,
		y: g.y * a,
		w: (g.w ?? .85) * i,
		h: (g.h ?? .8) * a,
		W: i,
		H: a
	} : {
		x: 10,
		y: p,
		w: Math.max(20, h - 10),
		h: Math.max(20, m - p),
		W: i,
		H: a
	};
	return e.series.length ? s.push(vr(e, t, h, p, m, _)) : s.push(c("No numbers to chart", i / 2, a / 2, o.legendStyle, "middle")), s.push("</svg>"), s.join("");
}
function _r(e, t, n, r, i, a) {
	let o = e.series[0], s = t.ofPie, c = o.values.length, l = Math.min(Math.max(1, s.split), Math.max(1, c - 1)), u = a || {
		x: 10,
		y: r,
		w: Math.max(20, n - 10),
		h: Math.max(20, i - r)
	}, d = Array.from({ length: c - l }, (e, t) => t), f = Array.from({ length: l }, (e, t) => c - l + t), p = (e) => Number.isFinite(o.values[e]) ? Math.abs(o.values[e]) : 0, m = f.reduce((e, t) => e + p(t), 0), h = d.reduce((e, t) => e + p(t), 0) + m, g = s.secondSize / 100, _ = s.gap / 100, v = 2 * g * (s.kind === "bar" ? .45 : 1), y = Math.max(10, Math.min(u.h / 2, u.w / (2 + _ + v))), b = u.x + (u.w - y * (2 + _ + v)) / 2 + y, x = u.y + u.h / 2, S = h ? m / h : 0, C = {
		...e,
		categories: [...d.map((t) => e.categories[t]), "Other"],
		series: [{
			...o,
			values: [...d.map((e) => o.values[e]), m],
			pointStyles: o.pointStyles ? [...d.map((e) => o.pointStyles[e]), null] : void 0
		}]
	}, w = Math.PI * S, T = [vr(C, t, n, r, i, a, {
		center: {
			cx: b,
			cy: x,
			r: y
		},
		startAngle: w,
		indexMap: [...d, c],
		otherIndex: d.length
	})], E = y * g, D = b + y + y * _ + (s.kind === "bar" ? E * .45 : E), O = t.appearance ? "#7f7f7f" : "var(--ink-3)", k = (e) => [b + y * Math.cos(e), x + y * Math.sin(e)], [A, j] = k(-Math.PI * S), [M, N] = k(Math.PI * S);
	if (s.kind === "bar") {
		let n = E * .9, r = E * 2, i = D - n / 2, a = x - r / 2;
		T.push(`<line class="chart-ofpie-connector" x1="${X(A)}" y1="${X(j)}" x2="${X(i)}" y2="${X(x - r / 2)}" stroke="${O}"/><line class="chart-ofpie-connector" x1="${X(M)}" y1="${X(N)}" x2="${X(i)}" y2="${X(x + r / 2)}" stroke="${O}"/>`);
		let s = new Map((t.appearance?.pointColors?.[0] || []).map((e) => [e.index, e.color]));
		for (let c of f) {
			let l = m ? p(c) / m * r : 0;
			if (!l) continue;
			let u = t.appearance?.pie ? hr(t, c, s) : xn(t, c);
			T.push(`<rect class="chart-ofpie-bar" x="${X(i)}" y="${X(a)}" width="${X(n)}" height="${X(l)}" fill="${Y(u)}" stroke="${Y(t.appearance?.pie?.stroke ?? "var(--surface)")}" data-el="series" data-series="0" data-point="${c}"><title>${Y(`${e.categories[c]}: ${An(o.values[c], Ee(o, c, e.valueStyle))}`)}</title></rect>`), (t.labels || t.appearance?.pie?.labels?.value) && T.push(`<text class="chart-data-label" x="${X(i + n / 2)}" y="${X(a + l / 2 + 4)}" text-anchor="middle" font-size="10" fill="${Sn(wn(t, c))}">${Y(An(o.values[c], Ee(o, c, e.valueStyle)))}</text>`), a += l;
		}
	} else {
		T.push(`<line class="chart-ofpie-connector" x1="${X(A)}" y1="${X(j)}" x2="${X(D)}" y2="${X(x - E)}" stroke="${O}"/><line class="chart-ofpie-connector" x1="${X(M)}" y1="${X(N)}" x2="${X(D)}" y2="${X(x + E)}" stroke="${O}"/>`);
		let s = {
			...e,
			categories: f.map((t) => e.categories[t]),
			series: [{
				...o,
				values: f.map((e) => o.values[e]),
				pointStyles: o.pointStyles ? f.map((e) => o.pointStyles[e]) : void 0
			}]
		}, c = f.length ? p(f[0]) / (m || 1) : 0;
		T.push(vr(s, t, n, r, i, a, {
			center: {
				cx: D,
				cy: x,
				r: E
			},
			startAngle: Math.PI - Math.PI * c,
			indexMap: f,
			noExplode: !0
		}));
	}
	return T.join("");
}
function vr(e, t, n, r, i, a = null, o = {}) {
	if (t.ofPie && t.type === "pie" && !o.center && e.series[0]?.values.length > 1) return _r(e, t, n, r, i, a);
	let s = e.series[0], c = (e) => o.indexMap ? o.indexMap[e] : e, l = s.values.map((e) => Number.isFinite(e) ? Math.abs(e) : 0), u = l.reduce((e, t) => e + t, 0), d = 1;
	Number.isFinite(u) || (d = Pn(l), l = l.map((e) => e / d), u = l.reduce((e, t) => e + t, 0));
	let f = o.center ? o.center.cx : a ? a.x + a.w / 2 : n / 2, p = o.center ? o.center.cy : a ? a.y + a.h / 2 : r + (i - r) / 2, m = o.noExplode ? 0 : (t.explosion || 0) / 100, h = Math.max(10, o.center ? o.center.r : a ? Math.min(a.w, a.h) / 2 : Math.min(n, i - r) / 2 - 14) / (1 + m);
	if (!u) return `<text x="${f}" y="${p}" text-anchor="middle" font-size="13" fill="var(--ink-3)">No nonzero numbers to chart</text>`;
	let g = Math.min(On, Math.max(1, Math.floor(2 * Math.PI * h))), _ = l.filter(Boolean).length, v = null;
	if (_ > g) {
		let e = l.map((e, t) => t).filter((e) => l[e] > 0).sort((e, t) => l[t] - l[e]);
		v = {
			count: 0,
			value: 0
		};
		for (let t of e.slice(g - 1)) v.count++, v.value += l[t], l[t] = 0;
	}
	let y = [], b = [], x = a ? t.appearance.pie : null, S = new Map((t.appearance?.pointColors?.[0] || []).map((e) => [e.index, e.color])), C = new Map((x?.labels.points || []).map((e) => [e.index, e])), w = new Map((x?.points || []).map((e) => [e.index, e])), T = o.startAngle == null ? -Math.PI / 2 + (x?.firstSliceAngle || 0) * Math.PI / 180 : o.startAngle, E = t.type === "donut" ? h * (x ? x.holeSize / 100 : .58) : 0, D = (n, r, i, l) => {
		let d = n / u, g = T + d * Math.PI * 2, _ = +(d > .5), v = f + h * Math.cos(T), S = p + h * Math.sin(T), D = f + h * Math.cos(g), A = p + h * Math.sin(g), j;
		if (d >= .9999) j = E ? `M ${X(f + h)} ${X(p)} A ${X(h)} ${X(h)} 0 1 1 ${X(f - h)} ${X(p)} A ${X(h)} ${X(h)} 0 1 1 ${X(f + h)} ${X(p)} M ${X(f + E)} ${X(p)} A ${X(E)} ${X(E)} 0 1 0 ${X(f - E)} ${X(p)} A ${X(E)} ${X(E)} 0 1 0 ${X(f + E)} ${X(p)} Z` : `M ${X(f + h)} ${X(p)} A ${X(h)} ${X(h)} 0 1 1 ${X(f - h)} ${X(p)} A ${X(h)} ${X(h)} 0 1 1 ${X(f + h)} ${X(p)} Z`;
		else if (E) {
			let e = f + E * Math.cos(g), t = p + E * Math.sin(g), n = f + E * Math.cos(T), r = p + E * Math.sin(T);
			j = `M ${X(v)} ${X(S)} A ${X(h)} ${X(h)} 0 ${_} 1 ${X(D)} ${X(A)} L ${X(e)} ${X(t)} A ${X(E)} ${X(E)} 0 ${_} 0 ${X(n)} ${X(r)} Z`;
		} else j = `M ${X(f)} ${X(p)} L ${X(v)} ${X(S)} A ${X(h)} ${X(h)} 0 ${_} 1 ${X(D)} ${X(A)} Z`;
		let M = l != null && s.values[l] < 0 ? -d : d, N = `${Math.round(M * 100)}%`, ee = w.get(c(l)), F = m ? ` transform="translate(${X(h * m * Math.cos((T + g) / 2))} ${X(h * m * Math.sin((T + g) / 2))})"` : "";
		y.push(`<path d="${j}" fill="${Y(r)}" stroke="${Y(ee?.stroke ?? x?.stroke ?? "var(--surface)")}" stroke-width="${ee?.strokeWidth ?? x?.strokeWidth ?? 1.5}"${E ? " fill-rule=\"evenodd\"" : ""}${F}${l == null || c(l) == null || l === o.otherIndex ? "" : ` data-el="series" data-series="0" data-point="${c(l)}"`}${x ? tr(t.appearance, "series:0") : ""}><title>${Y(`${i(n)} (${N})`)}</title></path>`);
		let I = m ? h * m * Math.cos((T + g) / 2) : 0, L = m ? h * m * Math.sin((T + g) / 2) : 0;
		if (x && l != null) {
			let t = C.get(c(l)) || x.labels, n = t.style, r = t.numberFormat ? P(t.numberFormat) : Ee(s, l, e.valueStyle || null), i = {
				category: e.categories[l] || "",
				value: k(s.values[l], r),
				percent: t.numberFormat ? k(M, r) : N,
				series: s.name || ""
			}, o = t.content ? t.content.map((e) => e.kind === "text" ? e.text : i[e.kind]).join("") : [
				"series",
				"category",
				"value",
				"percent"
			].filter((e) => t[e]).map((e) => i[e]).join(t.separator);
			if (!t.hidden && o) {
				let e = (T + g) / 2, r = t.position === "outEnd", i = r ? h + n.size : t.position === "inEnd" ? h - n.size : E ? (h + E) / 2 : h * .68, s = f + I + i * Math.cos(e) + (t.dx || 0) * a.W, c = p + L + i * Math.sin(e) + (t.dy || 0) * a.H, l = o.split(/\r?\n/), u = r ? Math.cos(e) >= 0 ? "start" : "end" : "middle";
				r && t.leaderLines && b.push(`<path d="M ${X(f + h * Math.cos(e))} ${X(p + h * Math.sin(e))} L ${X(s)} ${X(c)}" fill="none" stroke="${Y(n.color)}"/>`), b.push(`<text class="chart-data-label" x="${X(s)}" y="${X(c)}" text-anchor="${u}" font-family="${Y(O(n.font))}" font-size="${n.size}"${n.bold ? " font-weight=\"700\"" : ""}${n.italic ? " font-style=\"italic\"" : ""} fill="${Y(n.color)}" data-el="dataLabels" data-series="0">${l.map((e, t) => `<tspan x="${X(s)}" dy="${X(t ? n.size * 1.2 : n.size * .35 - (l.length - 1) * n.size * .6)}">${Y(e)}</tspan>`).join("")}</text>`);
			}
		} else if (!x && d >= .06) {
			let e = (T + g) / 2, t = E ? (h + E) / 2 : h * .68;
			b.push(`<text x="${X(f + I + t * Math.cos(e))}" y="${X(p + L + t * Math.sin(e) + 4)}" text-anchor="middle" font-size="11" font-weight="600" fill="${Sn(r)}">${N}</text>`);
		}
		T = g;
	}, A = Mn(s, e.valueStyle || null);
	return l.forEach((n, r) => {
		n && D(n, x ? hr(t, c(r), S) : xn(t, c(r)), () => `${e.categories[r]}: ${An(s.values[r], Ee(s, r, A))}`, r);
	}), v && D(v.value, "var(--ink-3)", (e) => `Other (${v.count.toLocaleString("en-US")} slices)${Number.isFinite(e * d) ? `: ${(e * d).toLocaleString("en-US")}` : ""}`), y.join("") + b.join("");
}
//#endregion
//#region src/core/cell-picture.js
var yr = (e) => !!e && typeof e == "object" && typeof e.image == "string" && !!e.image;
function br(e, t = "contain") {
	return t === "stretch" ? "none" : `${{
		left: "xMin",
		right: "xMax"
	}[e?.align] || "xMid"}${{
		top: "YMin",
		middle: "YMid",
		center: "YMid"
	}[e?.valign] || (e?.valign === "bottom" ? "YMax" : "YMid")} meet`;
}
var xr = "Calibri, Carlito, Arial, sans-serif", Sr = 13, Cr = (e) => String(e).replace(/[&<>"']/g, (e) => ({
	"&": "&amp;",
	"<": "&lt;",
	">": "&gt;",
	"\"": "&quot;",
	"'": "&#39;"
})[e]).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f￾￿]/g, ""), wr = (e) => Math.round(e * 100) / 100;
function Tr(e, t, n) {
	if (typeof n != "string" || !n.trim()) return null;
	let r = e.rangeFromText(t, n.trim().replace(/^=/, ""));
	return !r || !e.sheet(r.sheetId) || e.sheet(r.sheetId).kind === "chart" ? null : {
		sheetId: r.sheetId,
		range: p(r.range)
	};
}
function Er(e, t, n, { fontFamily: r = xr, background: i = "#ffffff", idPrefix: a = "rp" } = {}) {
	let o = e.sheet(t);
	if (!o || o.kind === "chart") return null;
	let s = p(n), c = Math.min(s.r2, o.rows - 1), l = Math.min(s.c2, o.cols - 1);
	if (c < s.r1 || l < s.c1 || (c - s.r1 + 1) * (l - s.c1 + 1) > 2e4) return null;
	let u = [0], f = [0];
	for (let n = s.c1; n <= l; n++) u.push(u.at(-1) + e.colWidth(t, n));
	for (let n = s.r1; n <= c; n++) f.push(f.at(-1) + e.rowHeight(t, n));
	let m = u.at(-1), h = f.at(-1);
	if (m <= 0 || h <= 0) return null;
	let g = (e) => u[e - s.c1], _ = (e) => f[e - s.r1], v = (e) => u[e - s.c1 + 1] - u[e - s.c1], y = (e) => f[e - s.r1 + 1] - f[e - s.r1], b = e.normalStyle?.font ? { font: e.normalStyle.font } : null, x = (n, r) => {
		let i = e.displayStyleAt ? e.displayStyleAt(t, n, r) : e.styleAt(t, n, r), a = o.tables?.some((e) => e.customStyle) ? e._tableStyleAt?.(o, n, r) : null;
		return a ? {
			...a,
			...i
		} : i;
	}, S = (n, r) => {
		let i = o.cells.get(`${n},${r}`);
		return i && (i.v != null || i.f != null) ? e.getValue(t, n, r) : e.spillAt?.(t, n, r)?.value ?? null;
	}, C = (n, r, i) => o.rules?.length || o.tables?.length ? e.conditionalStyle(t, n, r, i) : null, w = Oe({
		read: (n, r) => ({
			style: e.styleAt(t, n, r),
			table: null,
			conditional: o.rules?.length ? e.conditionalStyle(t, n, r, e.getValue(t, n, r), { banding: !1 }) : null
		}),
		mergeAt: o.merges?.length ? (n, r) => e.mergeAt(t, n, r) : void 0,
		neighbor: (e, t, n) => {
			let r = n === "bt" ? e - 1 : n === "bb" ? e + 1 : e, i = n === "bl" ? t - 1 : n === "br" ? t + 1 : t;
			return r >= 0 && i >= 0 ? [r, i] : null;
		}
	}), D = [], j = [], N = [], P = [], F = [], I = 0, L = (e, t, n, r) => {
		let i = `${a}${I++}`;
		return F.push(`<clipPath id="${i}"><rect x="${wr(e)}" y="${wr(t)}" width="${wr(n)}" height="${wr(r)}"/></clipPath>`), i;
	};
	for (let n = s.r1; n <= c; n++) if (!(y(n) <= 0)) for (let i = s.c1; i <= l; i++) {
		if (v(i) <= 0) continue;
		let a = o.merges?.length ? e.mergeAt(t, n, i) : null;
		if (a && (n !== Math.max(a.r1, s.r1) || i !== Math.max(a.c1, s.c1))) continue;
		let u = a ? Math.min(a.r2, c) : n, f = a ? Math.min(a.c2, l) : i, p = g(i), m = _(n), h = g(f) + v(f) - p, F = _(u) + y(u) - m, I = a ? a.r1 : n, te = a ? a.c1 : i, R = S(I, te), z = {
			...b,
			...x(I, te)
		}, ne = C(I, te, R), re = d(ne?.bg || z.bg);
		re && re !== "transparent" && D.push(`<rect x="${wr(p)}" y="${wr(m)}" width="${wr(h)}" height="${wr(F)}" fill="${Cr(re)}"/>`);
		let B = a ? {} : w(n, i, e.styleAt(t, n, i), o.rules?.length ? e.conditionalStyle(t, n, i, R, { banding: !1 }) : null, null);
		for (let [e, t, n, r, i] of [
			[
				"bt",
				p,
				m,
				p + h,
				m
			],
			[
				"bb",
				p,
				m + F,
				p + h,
				m + F
			],
			[
				"bl",
				p,
				m,
				p,
				m + F
			],
			[
				"br",
				p + h,
				m,
				p + h,
				m + F
			]
		]) {
			let o = a ? z[e] ? z[`${e}Border`] || z : null : B[e] ? B[`${e}Border`] : null;
			if (!o) continue;
			let s = M(o), c = parseFloat(s.width) || 1, l = T(o.bc) || (typeof o.bc == "string" ? o.bc : "#000000"), u = s.style === "dashed" ? ` stroke-dasharray="${c * 3} ${c * 2}"` : s.style === "dotted" ? ` stroke-dasharray="${c} ${c}"` : "";
			N.push(`<line x1="${wr(t)}" y1="${wr(n)}" x2="${wr(r)}" y2="${wr(i)}" stroke="${Cr(l === "windowtext" ? "#000000" : l)}" stroke-width="${c}"${u}/>`);
		}
		if (R == null || R === "") continue;
		if (yr(R)) {
			P.push(`<image href="${Cr(R.image)}" x="${wr(p + 1)}" y="${wr(m + 1)}" width="${wr(Math.max(0, h - 2))}" height="${wr(Math.max(0, F - 2))}" preserveAspectRatio="${br(z, R.fit)}"${R.alt ? ` aria-label="${Cr(R.alt)}"` : ""}/>`);
			continue;
		}
		if (typeof R == "object" && !ee(R)) continue;
		let ie = k(R, z);
		if (R === 0 && o.zeros === !1 && (ie = ""), !ie) continue;
		let ae = z.size || Sr, oe = z.align || E(R), V = String(ie).split("\n"), se = 3 + (z.indent || 0) * 9, ce = oe === "center" || oe === "centerContinuous" ? "middle" : oe === "right" ? "end" : "start", le = ce === "middle" ? p + h / 2 : ce === "end" ? p + h - se : p + se, ue = ae * 1.2, de = ue * V.length, fe = z.valign === "top" ? m + 2 : z.valign === "bottom" ? m + F - de - 2 : m + (F - de) / 2, pe = !ne?.color && z.fmt === "custom" && z.code ? A(R, z.code, e.colorPalette) : null, me = ee(R) ? "#c00000" : T(ne?.color) || pe || T(z.color) || "#000000", H = [z.underline && "underline", z.strike && "line-through"].filter(Boolean).join(" "), he = [
			`font-family="${Cr(O(z.font) || r)}"`,
			`font-size="${wr(ae)}"`,
			`fill="${Cr(me === "windowtext" ? "#000000" : me)}"`,
			`text-anchor="${ce}"`,
			(z.bold || ne?.bold) && "font-weight=\"bold\"",
			(z.italic || ne?.italic) && "font-style=\"italic\"",
			H && `text-decoration="${H}"`
		].filter(Boolean).join(" "), ge = L(p, m, h, F), _e = V.map((e, t) => `<tspan x="${wr(le)}" y="${wr(fe + ue * (t + .8))}">${Cr(e)}</tspan>`).join("");
		j.push(`<text ${he} clip-path="url(#${ge})" xml:space="preserve">${_e}</text>`);
	}
	let te = i ? `<rect width="${wr(m)}" height="${wr(h)}" fill="${Cr(i)}"/>` : "";
	return {
		svg: `<svg xmlns="http://www.w3.org/2000/svg" width="${wr(m)}" height="${wr(h)}" viewBox="0 0 ${wr(m)} ${wr(h)}" preserveAspectRatio="none">` + (F.length ? `<defs>${F.join("")}</defs>` : "") + te + D.join("") + P.join("") + j.join("") + N.join("") + "</svg>",
		w: m,
		h
	};
}
function Dr(e) {
	let t = new TextEncoder().encode(e), n = "";
	for (let e = 0; e < t.length; e += 8192) n += String.fromCharCode(...t.subarray(e, e + 8192));
	return `data:image/svg+xml;base64,${btoa(n)}`;
}
//#endregion
//#region src/core/xlsx-chartex.js
var Or = /* @__PURE__ */ new Set([
	"treemap",
	"sunburst",
	"boxWhisker",
	"funnel"
]), kr = "http://schemas.microsoft.com/office/drawing/2014/chartex", Ar = "http://schemas.microsoft.com/office/2014/relationships/chartEx", jr = "application/vnd.ms-office.chartex+xml", Mr = "http://schemas.microsoft.com/office/2011/relationships/chartStyle", Nr = "http://schemas.microsoft.com/office/2011/relationships/chartColorStyle", Pr = "http://schemas.openxmlformats.org/drawingml/2006/main", Fr = "http://schemas.microsoft.com/office/drawing/2012/chartStyle", Ir = "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>", Lr = {
	treemap: ["cx1", "http://schemas.microsoft.com/office/drawing/2015/9/8/chartex"],
	sunburst: ["cx1", "http://schemas.microsoft.com/office/drawing/2015/9/8/chartex"],
	boxWhisker: ["cx1", "http://schemas.microsoft.com/office/drawing/2015/9/8/chartex"],
	funnel: ["cx2", "http://schemas.microsoft.com/office/drawing/2015/10/21/chartex"]
}, Rr = (e) => /^#[\da-f]{6}/i.test(e || "") ? J("a:solidFill", {}, J("a:srgbClr", { val: e.slice(1, 7).toUpperCase() })) : J("a:noFill"), zr = (e, t, n, r, i) => `${v(e)}!$${h(n)}$${t + 1}${t === r && n === i ? "" : `:$${h(i)}$${r + 1}`}`, Br = (e = {}) => J("a:defRPr", {
	sz: Math.round((e.size || 12) * 75),
	b: Number(!!e.bold),
	i: Number(!!e.italic)
}, (/^#[\da-f]{6}$/i.test(e.color || "") ? Rr(e.color) : "") + J("a:latin", { typeface: D(e.font) || "Calibri" })), Vr = (e) => J("cx:txPr", {}, J("a:bodyPr", {
	spcFirstLastPara: 1,
	vertOverflow: "ellipsis",
	wrap: "square",
	lIns: 0,
	tIns: 0,
	rIns: 0,
	bIns: 0,
	anchor: "ctr",
	anchorCtr: 1
}) + J("a:lstStyle") + J("a:p", {}, J("a:pPr", {
	algn: "ctr",
	rtl: 0
}, Br(e)) + J("a:endParaRPr", { lang: "en-US" })));
function Hr(e, t, n) {
	let r = n && e.rangeFromText(t, n);
	if (!r) return null;
	let { range: i } = r, a = [];
	for (let t = i.r1; t <= Math.min(i.r2, i.r1 + 4999); t++) {
		let n = [];
		for (let a = i.c1; a <= Math.min(i.c2, i.c1 + 63); a++) {
			let i = e.getValue(r.sheetId, t, a);
			n.push({
				v: i,
				text: i == null ? "" : e.getDisplay(r.sheetId, t, a, i),
				style: e.styleAt(r.sheetId, t, a)
			});
		}
		a.push(n);
	}
	return {
		rows: a,
		vertical: i.r2 - i.r1 >= i.c2 - i.c1
	};
}
function Ur(e, t, n, r = $e(e, t.id, n)) {
	if (n.sourceRefs?.length) return n.sourceRefs.map((e) => ({ ...e }));
	let i = r.sourceLayout;
	if (!i?.points.length) return [];
	let a = i.orientation === "rows", o = i.points[0], s = i.points.at(-1), c = (e, n = e) => a ? zr(t.name, e, o, n, s) : zr(t.name, o, e, s, n), l = i.levelLines, u = l?.length ? c(l[0], l.at(-1)) : i.categoryLine == null ? "" : c(i.categoryLine);
	return r.series.map((e, n) => ({
		name: e.name,
		categories: u,
		nameRef: i.nameLine != null && i.lines[n] != null ? a ? zr(t.name, i.lines[n], i.nameLine, i.lines[n], i.nameLine) : zr(t.name, i.nameLine, i.lines[n], i.nameLine, i.lines[n]) : "",
		values: i.lines[n] == null ? "" : c(i.lines[n])
	}));
}
function Wr(e, t, n, r) {
	let i = Hr(e, t, n), a;
	if (i) {
		let e = i.vertical ? i.rows[0]?.length || 0 : i.rows.length, t = i.vertical ? i.rows.length : i.rows[0]?.length || 0;
		a = Array.from({ length: e }, (e, n) => Array.from({ length: t }, (e, t) => (i.vertical ? i.rows[t][n] : i.rows[n][t]).text)).reverse();
	} else a = [r];
	return J("cx:strDim", { type: "cat" }, (n ? J("cx:f", { dir: i && !i.vertical ? "row" : null }, q(n)) : "") + a.map((e) => J("cx:lvl", { ptCount: e.length }, e.map((e, t) => e === "" || e == null ? "" : J("cx:pt", { idx: t }, q(e))).join(""))).join(""));
}
function Gr(e, t, n, r, i, a) {
	let o = Hr(e, t, n), s = o ? o.vertical ? o.rows.map((e) => e[0]?.v) : (o.rows[0] || []).map((e) => e.v) : i;
	return J("cx:numDim", { type: r }, (n ? J("cx:f", { dir: o && !o.vertical ? "row" : null }, q(n)) : "") + J("cx:lvl", {
		ptCount: s.length,
		formatCode: a || "General"
	}, s.map((e, t) => typeof e == "number" && Number.isFinite(e) ? J("cx:pt", { idx: t }, q(e)) : "").join("")));
}
function Kr(e, t, n, r) {
	let i = $e(t, n.id, r), a = Ur(t, n, r, i), o = r.appearance || {}, s = r.type === "treemap" || r.type === "sunburst", c = s || r.type === "funnel" ? a.slice(0, 1) : a, l = "", u = "";
	c.forEach((e, a) => {
		let c = i.series[a] || {
			name: e.name,
			values: []
		}, d = e.valueFormat || (c.style ? w(c.style) : "General");
		l += J("cx:data", { id: a }, Wr(t, n.id, e.categories, i.categories) + Gr(t, n.id, e.values, s ? "size" : "val", c.values, d));
		let f = J("cx:tx", {}, J("cx:txData", {}, (e.nameRef ? J("cx:f", {}, q(e.nameRef)) : "") + J("cx:v", {}, q(c.name || e.name || `Series${a + 1}`)))), p = s ? "" : J("cx:spPr", {}, Rr(wn(r, a))), m = {
			treemap: {
				seriesName: 0,
				categoryName: 1,
				value: 1
			},
			sunburst: {
				seriesName: 0,
				categoryName: 1,
				value: 0
			},
			funnel: {
				seriesName: 0,
				categoryName: 0,
				value: 1
			},
			boxWhisker: {
				seriesName: 0,
				categoryName: 0,
				value: 1
			}
		}[r.type], h = o.valueLabels?.find((e) => e?.style)?.style || o.xStyle, g = r.labels ? J("cx:dataLabels", { pos: r.type === "boxWhisker" ? "r" : r.type === "treemap" ? "inEnd" : "ctr" }, (h ? Vr(h) : "") + J("cx:visibility", m)) : "", _ = r.box || {}, v = r.type === "treemap" ? J("cx:layoutPr", {}, J("cx:parentLabelLayout", { val: r.treemapLabels || "overlapping" })) : r.type === "boxWhisker" ? J("cx:layoutPr", {}, J("cx:visibility", {
			meanLine: Number(!!_.meanLine),
			meanMarker: Number(_.meanMarkers !== !1),
			nonoutliers: Number(!!_.innerPoints),
			outliers: Number(_.outliers !== !1)
		}) + J("cx:statistics", { quartileMethod: _.quartiles === "inclusive" ? "inclusive" : "exclusive" })) : "";
		u += J("cx:series", {
			layoutId: r.type,
			formatIdx: a
		}, f + p + g + J("cx:dataId", { val: a }) + v);
	});
	let d = (e) => e ? Vr(e) : "", f = (e) => e ? 1 : null, p = "";
	if (r.type === "boxWhisker") {
		let e = {
			...r.yMin == null ? {} : { min: r.yMin },
			...r.yMax == null ? {} : { max: r.yMax },
			...o.yStep ? { majorUnit: o.yStep } : {}
		};
		p = J("cx:axis", {
			id: 0,
			hidden: f(o.hideXAxis)
		}, J("cx:catScaling", { gapWidth: (r.box?.gapWidth ?? 100) / 100 }) + J("cx:tickLabels") + d(o.xStyle)) + J("cx:axis", {
			id: 1,
			hidden: f(o.hideYAxis)
		}, J("cx:valScaling", e) + (r.gridlines === !1 ? "" : J("cx:majorGridlines")) + J("cx:tickLabels") + (o.yFormat ? J("cx:numFmt", {
			formatCode: o.yFormat,
			sourceLinked: 0
		}) : "") + d(o.yStyle));
	} else r.type === "funnel" && (p = J("cx:axis", {
		id: 0,
		hidden: f(o.hideXAxis)
	}, J("cx:catScaling", { gapWidth: (o.gapWidth ?? 6) / 100 }) + J("cx:tickLabels") + d(o.xStyle)));
	let m = r.title || r.titleRef ? J("cx:title", {
		pos: "t",
		align: "ctr",
		overlay: 0
	}, J("cx:tx", {}, J("cx:txData", {}, (r.titleRef ? J("cx:f", {}, q(r.titleRef)) : "") + J("cx:v", {}, q(i.titles?.title ?? r.title ?? "")))) + (o.titleStyle ? Vr(o.titleStyle) : "")) : "", h = r.legend === !1 ? "" : J("cx:legend", {
		pos: {
			top: "t",
			right: "r",
			bottom: "b"
		}[r.legendPos] || "b",
		align: "ctr",
		overlay: 0
	}, o.legendStyle ? Vr(o.legendStyle) : null), g = J("cx:spPr", {}, Rr(o.background === "none" ? null : o.background || "#ffffff") + J("a:ln", {}, Rr(o.border === !1 || o.borderColor === "none" ? null : o.borderColor || "#d9d9d9")));
	return Ir + J("cx:chartSpace", {
		"xmlns:a": Pr,
		"xmlns:r": "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
		"xmlns:cx": kr
	}, J("cx:chartData", {}, l) + J("cx:chart", {}, m + J("cx:plotArea", {}, J("cx:plotAreaRegion", {}, u) + p) + h) + g + (o.textStyle ? Vr(o.textStyle) : ""));
}
function qr(e, t, n, r) {
	let [i, a] = Lr[e.type] || Lr.treemap, o = J("xdr:graphicFrame", { macro: "" }, J("xdr:nvGraphicFramePr", {}, r + J("xdr:cNvGraphicFramePr")) + J("xdr:xfrm", {}, J("a:off", {
		x: 0,
		y: 0
	}) + J("a:ext", {
		cx: 0,
		cy: 0
	})) + J("a:graphic", {}, J("a:graphicData", { uri: kr }, J("cx:chart", {
		"xmlns:cx": kr,
		"r:id": n
	})))), s = J("xdr:sp", {
		macro: "",
		textlink: ""
	}, J("xdr:nvSpPr", {}, J("xdr:cNvPr", {
		id: t,
		name: e.title || `Chart ${t}`
	}) + J("xdr:cNvSpPr", {}, J("a:spLocks", { noTextEdit: 1 }))) + J("xdr:spPr", {}, J("a:xfrm", {}, J("a:off", {
		x: 0,
		y: 0
	}) + J("a:ext", {
		cx: 4572e3,
		cy: 2743200
	})) + J("a:prstGeom", { prst: "rect" }, J("a:avLst")) + Rr("#ffffff") + J("a:ln", { w: 9525 }, Rr("#d9d9d9"))) + J("xdr:txBody", {}, J("a:bodyPr", {
		vertOverflow: "clip",
		horzOverflow: "clip"
	}) + J("a:lstStyle") + J("a:p", {}, J("a:r", {}, J("a:rPr", {
		lang: "en-US",
		sz: 1100
	}) + J("a:t", {}, `This ${{
		treemap: "treemap",
		sunburst: "sunburst",
		boxWhisker: "box and whisker",
		funnel: "funnel"
	}[e.type] || ""} chart needs a newer spreadsheet app to be shown.`)))));
	return J("mc:AlternateContent", { "xmlns:mc": "http://schemas.openxmlformats.org/markup-compatibility/2006" }, J("mc:Choice", {
		[`xmlns:${i}`]: a,
		Requires: i
	}, o) + J("mc:Fallback", {}, s));
}
var Jr = /* @__PURE__ */ "axisTitle.categoryAxis.chartArea.dataLabel.dataLabelCallout.dataPoint.dataPoint3D.dataPointLine.dataPointMarker.dataPointMarkerLayout.dataPointWireframe.dataTable.downBar.dropLine.errorBar.floor.gridlineMajor.gridlineMinor.hiLoLine.leaderLine.legend.plotArea.plotArea3D.seriesAxis.seriesLine.title.trendline.trendlineLabel.upBar.valueAxis.wall".split(".");
function Yr() {
	return Ir + J("cs:chartStyle", {
		"xmlns:cs": Fr,
		"xmlns:a": Pr,
		id: 410
	}, Jr.map((e) => e === "dataPointMarkerLayout" ? J("cs:dataPointMarkerLayout", {
		symbol: "circle",
		size: 5
	}) : J(`cs:${e}`, {}, J("cs:lnRef", { idx: 0 }) + J("cs:fillRef", { idx: +(e === "dataPoint") }, e === "dataPoint" ? J("cs:styleClr", { val: "auto" }) : null) + J("cs:effectRef", { idx: 0 }) + J("cs:fontRef", { idx: "minor" }, J("a:schemeClr", { val: "tx1" })))).join(""));
}
function Xr() {
	let e = [
		1,
		2,
		3,
		4,
		5,
		6
	].map((e) => J("a:schemeClr", { val: `accent${e}` })).join(""), t = (e, t) => J("cs:variation", {}, J("a:lumMod", { val: e }) + (t ? J("a:lumOff", { val: t }) : ""));
	return Ir + J("cs:colorStyle", {
		"xmlns:cs": Fr,
		"xmlns:a": Pr,
		meth: "cycle",
		id: 10
	}, e + J("cs:variation") + t(6e4) + t(8e4, 2e4) + t(8e4) + t(6e4, 4e4) + t(5e4));
}
//#endregion
//#region src/core/xlsx-export-drawings.js
var Zr = "http://schemas.openxmlformats.org/drawingml/2006/main", Qr = "http://schemas.openxmlformats.org/drawingml/2006/chart", $r = "http://schemas.microsoft.com/office/drawing/2012/chart", ei = "http://schemas.openxmlformats.org/officeDocument/2006/relationships/", ti = "http://schemas.openxmlformats.org/drawingml/2006/spreadsheetDrawing", ni = "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>", Z = (e) => Math.round(e * 9525), ri = (e) => Object.fromEntries(Object.entries(e || {}).map(([e, t]) => [e, Math.round(t * 1e5)])), Q = (e, t) => J(`c:${e}`, { val: t }), ii = (e) => J("c:extLst", {}, J("c:ext", {
	uri: "{CE6537A1-D6FC-4f65-9D91-7224C49458BB}",
	"xmlns:c15": $r
}, J("c15:showDataLabelsRange", { val: Number(e) }))), $ = (e) => /^#[\da-f]{6}(?:[\da-f]{2})?$/i.test(e || "") ? J("a:solidFill", {}, J("a:srgbClr", { val: e.slice(1, 7).toUpperCase() }, e.length === 9 ? J("a:alpha", { val: Math.round(parseInt(e.slice(7), 16) / 255 * 1e5) }) : "")) : J("a:noFill"), ai = (e) => e?.stops?.length ? J("a:gradFill", { rotWithShape: 1 }, J("a:gsLst", {}, e.stops.map((e) => J("a:gs", { pos: Math.round(e.offset * 1e5) }, J("a:srgbClr", { val: e.color.slice(1, 7).toUpperCase() }, J("a:alpha", { val: Math.round(e.opacity * 1e5) })))).join("")) + J("a:lin", {
	ang: Math.round(e.angle % 360 * 6e4),
	scaled: Number(e.scaled === !0)
})) : "", oi = (e, t) => {
	if (!e && t?.color !== "none") return "";
	let n = e ? t?.color === "none" ? null : t?.color : "none", r = n === "none" ? J("a:noFill") : n ? J("a:solidFill", {}, J("a:srgbClr", { val: n.slice(1, 7).toUpperCase() }, n.length === 9 ? J("a:alpha", { val: Math.round(parseInt(n.slice(7), 16) / 255 * 1e5) }) : "")) : "", i = r || t?.width != null ? J("a:ln", t?.width == null ? {} : { w: Z(t.width) }, r) : "";
	return J("c:majorGridlines", {}, i ? J("c:spPr", {}, i) : "");
}, si = (e, t = "") => {
	if (!e || e.color == null && e.width == null && e.dash == null) return t ? J("c:spPr", {}, t) : "";
	let n = e.color;
	return J("c:spPr", {}, t + J("a:ln", e.width == null ? {} : { w: Z(e.width) }, (n == null ? "" : $(n)) + (e.dash ? J("a:prstDash", { val: e.dash }) : "")));
}, ci = (e, t = !1) => J("c:layout", {}, e ? J("c:manualLayout", {}, (t ? Q("layoutTarget", "inner") : "") + Q("xMode", "edge") + Q("yMode", "edge") + Q("wMode", "factor") + Q("hMode", "factor") + [
	"x",
	"y",
	"w",
	"h"
].filter((t) => Number.isFinite(e[t])).map((t) => Q(t, e[t])).join("")) : ""), li = (e) => e?.shadow || e?.glow ? J("a:effectLst", {}, (e.glow ? J("a:glow", { rad: 63500 }, J("a:srgbClr", { val: e.glow.slice(1).toUpperCase() }, J("a:alpha", { val: 6e4 }))) : "") + (e.shadow ? J("a:outerShdw", {
	blurRad: 50800,
	dist: 38100,
	dir: 27e5,
	algn: "tl",
	rotWithShape: 0
}, J("a:srgbClr", { val: "000000" }, J("a:alpha", { val: 4e4 }))) : "")) : "", ui = (e, t) => {
	let n = li(t);
	return n ? e ? e.replace(/<\/c:spPr>$/, `${n}</c:spPr>`).replace(/^<c:spPr\/>$/, J("c:spPr", {}, n)) : J("c:spPr", {}, n) : e;
}, di = (e, t) => ui(e && (e.fill || e.stroke) ? J("c:spPr", {}, (e.fill ? $(e.fill) : "") + (e.stroke ? J("a:ln", {}, $(e.stroke)) : "")) : "", t);
function fi(e = {}, t = "a:defRPr") {
	let n = e.effects || null, r = n?.outline ? J("a:ln", { w: Math.round(n.outlineWidth * 9525) }, $(n.outline)) : "", i = (e, t) => J("a:srgbClr", { val: e.slice(1).toUpperCase() }, J("a:alpha", { val: t })), a = n?.glow || n?.shadow ? J("a:effectLst", {}, (n.glow ? J("a:glow", { rad: 63500 }, i(n.glow, 6e4)) : "") + (n.shadow ? J("a:outerShdw", {
		blurRad: 38100,
		dist: 38100,
		dir: 27e5,
		algn: "tl",
		rotWithShape: 0
	}, i(n.shadow, 43e3)) : "")) : "";
	return J(t, {
		sz: Math.round((e.size || 13) * 75),
		b: Number(!!e.bold),
		i: Number(!!e.italic)
	}, r + $(e.color || "#000000") + a + J("a:latin", { typeface: D(e.font) || "Calibri" }));
}
var pi = (e, t = 0, n) => J("c:txPr", {}, J("a:bodyPr", {
	...t == null ? {} : { rot: Math.round(t * 6e4) },
	...n ? { wrap: n } : {}
}) + J("a:lstStyle") + J("a:p", {}, J("a:pPr", {}, fi(e)) + J("a:endParaRPr", { lang: "en-US" }))), mi = (e) => J("c:txPr", {}, J("a:bodyPr") + J("a:lstStyle") + J("a:p", {}, J("a:pPr", {}, J("a:defRPr", {
	...e.size == null ? {} : { sz: Math.round(e.size * 75) },
	...Object.fromEntries([["bold", "b"], ["italic", "i"]].filter(([t]) => typeof e[t] == "boolean").map(([t, n]) => [n, Number(e[t])]))
}, (e.color ? $(e.color) : "") + (e.font ? J("a:latin", { typeface: D(e.font) }) : ""))))), hi = (e, t, n, r, i = 0, a = "") => J("c:title", {}, (r ? gi("tx", r, [e], !1) : J("c:tx", {}, J("c:rich", {}, J("a:bodyPr", { rot: i * 6e4 }) + J("a:lstStyle") + J("a:p", {}, J("a:pPr", {}, fi(t)) + J("a:r", {}, J("a:t", {}, q(e))))))) + ci(n) + Q("overlay", 0) + a + (r ? pi(t, i) : ""));
function gi(e, t, n, r, i = "General", a = null) {
	let o = n.map((e, t) => e == null || r && !Number.isFinite(e) ? "" : J("c:pt", {
		idx: t,
		...r && a?.[t] ? { formatCode: a[t] } : {}
	}, J("c:v", {}, q(e)))).join(""), s = (r ? J("c:formatCode", {}, q(i)) : "") + Q("ptCount", n.length) + o, c = r ? "num" : "str";
	return J(`c:${e}`, {}, t ? J(`c:${c}Ref`, {}, J("c:f", {}, q(t)) + J(`c:${c}Cache`, {}, s)) : J(`c:${c}Lit`, {}, s));
}
function _i(e, t, n, r) {
	if (!e) return "";
	let i = (e, t = !1) => {
		let n = (t ? ["w", "h"] : [
			"x",
			"y",
			"w",
			"h"
		]).filter((t) => Number.isFinite(e.extensionLayout?.[t])).map((t) => Q(t, e.extensionLayout[t])).join("");
		return n ? J("c:extLst", {}, J("c:ext", { uri: "{CE6537A1-D6FC-4f65-9D91-7224C49458BB}" }, J("c15:layout", { "xmlns:c15": "http://schemas.microsoft.com/office/drawing/2012/chart" }, J("c:manualLayout", {}, n)))) : "";
	}, a = (e, n = null) => {
		let i = !e.percent && !e.content?.some((e) => e.kind === "percent") && (e.value || e.content?.some((e) => e.kind === "value")), a = n == null && t.pointStyles ? null : Ee(t, n), o = e.numberFormat || (i && a ? w(a) : "");
		return (o ? J("c:numFmt", {
			formatCode: o,
			sourceLinked: 0
		}) : "") + pi(e.style) + (r ? "" : Q("dLblPos", e.position)) + Q("showLegendKey", 0) + [
			"value",
			"category",
			"series",
			"percent"
		].map((t, n) => Q([
			"showVal",
			"showCatName",
			"showSerName",
			"showPercent"
		][n], Number(!!e[t]))).join("") + J("c:separator", {}, q(e.separator));
	}, o = t.values.reduce((e, t) => e + (Number.isFinite(t) ? Math.abs(t) : 0), 0), s = (e, r) => {
		if (!e.content) return "";
		let i = t.values[r], a = e.numberFormat ? P(e.numberFormat) : Ee(t, r), s = {
			category: n[r] || "",
			series: t.name,
			value: k(i, a),
			percent: e.numberFormat ? k(o ? Math.abs(i) / o : 0, a) : `${Math.round(o ? Math.abs(i) / o * 100 : 0)}%`
		}, c = e.content.map((t) => t.kind === "text" ? t.text.split("\n").map((e, t) => (t ? J("a:br") : "") + (e ? J("a:r", {}, J("a:t", {}, q(e))) : "")).join("") : J("a:fld", {
			id: `{${crypto.randomUUID().toUpperCase()}}`,
			type: {
				category: "CATEGORYNAME",
				value: "VALUE",
				percent: "PERCENTAGE",
				series: "SERIESNAME"
			}[t.kind]
		}, fi(e.style, "a:rPr") + J("a:t", {}, q(s[t.kind])))).join("");
		return J("c:tx", {}, J("c:rich", {}, J("a:bodyPr") + J("a:lstStyle") + J("a:p", {}, J("a:pPr", {}, fi(e.style)) + c)));
	}, c = new Map((e.points || []).map((e) => [e.index, e]));
	return (e.content || t.pointStyles && !e.numberFormat && e.value) && t.values.forEach((t, n) => {
		c.has(n) || c.set(n, {
			...e,
			extensionLayout: void 0,
			index: n
		});
	}), J("c:dLbls", {}, [...c.values()].map((e) => J("c:dLbl", {}, Q("idx", e.index) + (e.hidden ? Q("delete", 1) : (e.dx || e.dy ? J("c:layout", {}, J("c:manualLayout", {}, Q("xMode", "factor") + Q("yMode", "factor") + Q("x", e.dx || 0) + Q("y", e.dy || 0))) : "") + s(e, e.index) + a(e, e.index)) + i(e, !0))).join("") + (e.hidden ? Q("delete", 1) : a(e) + Q("showLeaderLines", Number(e.leaderLines))) + i(e));
}
function vi(e) {
	let t = (e, t, n) => J(`cdr:${e}`, {}, J("cdr:x", {}, q(t)) + J("cdr:y", {}, q(n)));
	return ni + J("c:userShapes", {
		"xmlns:c": Qr,
		"xmlns:a": Zr,
		"xmlns:cdr": "http://schemas.openxmlformats.org/drawingml/2006/chartDrawing"
	}, e.map((e, n) => {
		let { x: r, y: i } = e.box, a = e.box.w ?? .2, o = e.box.h ?? .1;
		return J("cdr:relSizeAnchor", {}, t("from", r, i) + t("to", r + a, i + o) + J("cdr:sp", {}, J("cdr:nvSpPr", {}, J("cdr:cNvPr", {
			id: n + 1,
			name: `Annotation ${n + 1}`
		}) + J("cdr:cNvSpPr", { txBox: 1 })) + J("cdr:spPr", {}, J("a:prstGeom", { prst: "rect" }, J("a:avLst")) + $(e.fill) + J("a:ln", { w: Z(1) }, $(e.stroke))) + J("cdr:txBody", {}, J("a:bodyPr", {
			wrap: "square",
			anchor: "t",
			lIns: Z(4),
			rIns: Z(4),
			tIns: Z(2),
			bIns: Z(2)
		}) + J("a:lstStyle") + e.text.split(/\r?\n/).map((t) => J("a:p", {}, J("a:pPr", { algn: {
			left: "l",
			center: "ctr",
			right: "r"
		}[e.align] || "l" }, fi(e.style)) + J("a:r", {}, fi(e.style, "a:rPr") + J("a:t", {}, q(t))))).join(""))));
	}).join(""));
}
function yi(e, t) {
	return J("c:dLbls", {}, (e?.points || []).map((e) => J("c:dLbl", {}, Q("idx", e.index) + Q("delete", Number(e.hidden)))).join("") + (e ? pi(e.style) + Q("dLblPos", e.position) : "") + Q("showLegendKey", 0) + [
		"value",
		"category",
		"series",
		"size"
	].map((n, r) => Q([
		"showVal",
		"showCatName",
		"showSerName",
		"showBubbleSize"
	][r], Number(t && (e ? e[n] : n === "value")))).join(""));
}
function bi(e, t, n, r, i) {
	if (r.sourceRefs?.length) return r.sourceRefs;
	let a = r.range, o = i.orientation === "rows", s = (e, t, n) => Array.from({ length: t - e + 1 }, (t, n) => e + n).filter((e) => r.includeHidden || !n(e)), c = s(a.r1, Math.min(a.r2, n.rows - 1), (e) => t.isRowHidden(n.id, e)), l = s(a.c1, Math.min(a.c2, n.cols - 1), (e) => n.hiddenCols.has(e)), u = o ? c : l, d = (o ? l : c).slice(Number(i.hasHeaders));
	if (!d.length) return [];
	let f = (t, r, i = r) => `'${n.name.replace(/'/g, "''")}'!` + e.utils.encode_range({
		s: {
			r: o ? t : r,
			c: o ? r : t
		},
		e: {
			r: o ? t : i,
			c: o ? i : t
		}
	}), p = r.type === "scatter" || r.type === "bubble" ? 1 : Math.max(0, u.length - i.series.length);
	return i.series.map((e, t) => ({
		name: e.name,
		nameRef: i.hasHeaders ? f(u[p + t], o ? l[0] : c[0]) : "",
		categories: p ? f(u[0], d[0], d.at(-1)) : "",
		values: f(u[p + t], d[0], d.at(-1)),
		sizes: r.type === "bubble" && u[2] != null ? f(u[2], d[0], d.at(-1)) : ""
	}));
}
function xi(e, t, n, r) {
	let i = $e(t, n.id, r), a = bi(e, t, n, r, i), o = r.appearance || (r.type === "bar" ? {
		reverseCategories: !0,
		axisCrossings: { y: "max" }
	} : {}), s = /* @__PURE__ */ new Map(), c = ["pie", "donut"].includes(r.type), l = r.type === "stock" && ["vhlc", "vohlc"].includes(r.stock), u = r.type === "stock" ? {
		hlc: 3,
		ohlc: 4,
		vhlc: 4,
		vohlc: 5
	}[r.stock] || 3 : Infinity;
	i.series.forEach((e, t) => {
		if (c && t || t >= u) return;
		let n = r.type === "combo" ? o.seriesTypes?.[t] || (t === i.series.length - 1 ? "line" : "column") : l && t === 0 ? "column" : r.type, d = r.secondaryAxis && r.type === "combo" && n === "line" || l && n === "stock", f = o.seriesGroups?.[t], p = `${n}:${d}:${f?.id ?? ""}`, m = s.get(p) || {
			type: n,
			secondary: d,
			grouping: f?.grouping,
			series: "",
			count: 0
		}, h = wn(r, t), g = o.lines?.[t] || o.lineDefault, _ = c ? o.pie : null, v = ["column", "bar"].includes(n), y = v ? o.bars?.[t] : null, b = n === "bubble" ? o.bubble?.series?.[t] : null, x = n === "radar" ? o.radar?.series?.[t] : null, S = n === "surface" ? "" : n === "stock" ? J("c:spPr", {}, J("a:ln", { w: 19050 }, J("a:noFill"))) : c ? J("c:spPr", {}, (_?.color ? $(_.color) : "") + J("a:ln", { w: Z(_?.strokeWidth ?? 1.5) }, _ ? _.stroke == null ? "" : $(_.stroke) : $("#ffffff"))) : x ? si({
			color: g?.visible === !1 ? "none" : (o.radar.style === "filled" ? x.stroke : r.colors?.[t] || x.stroke) || g?.color || h,
			width: g?.width,
			dash: x.dash
		}, !r.colors?.[t] && ai(x.gradient) || $(r.colors?.[t] || x.fill || h)) : b ? si({
			color: b.stroke,
			width: b.strokeWidth
		}, !r.colors?.[t] && ai(b.gradient) || $(h)) : y ? si({
			color: y.stroke,
			width: y.strokeWidth,
			dash: y.strokeDash
		}, !r.colors?.[t] && ai(y.gradient) || $(h)) : v ? J("c:spPr", {}, $(h) + J("a:ln", {}, $(null))) : J("c:spPr", {}, (n === "line" || n === "scatter" ? "" : $(h)) + J("a:ln", {
			w: Z(g?.width || 2),
			...n === "line" && o.excelLayout ? { cap: "rnd" } : {}
		}, (n === "area" && o.excelLayout && !g?.color ? $(null) : $(g?.visible === !1 ? null : g?.color || h)) + (g?.dash ? J("a:prstDash", { val: g.dash }) : "") + (n === "line" && o.excelLayout ? J("a:round") : ""))), C = Q("idx", t) + Q("order", t) + (a[t]?.nameRef ? gi("tx", a[t].nameRef, [e.name], !1) : !r.sourceRefs || a[t]?.name || r.pivotSource && typeof a[t]?.pivotName == "string" ? J("c:tx", {}, J("c:v", {}, q(e.name))) : "") + ui(S, o.effects?.[`series:${t}`]);
		if (v && (!y || typeof y.invertIfNegative == "boolean") && (C += Q("invertIfNegative", Number(y?.invertIfNegative ?? !1))), c && r.explosion && (C += Q("explosion", Math.round(r.explosion))), n === "stock") {
			let e = !["ohlc", "vohlc"].includes(r.stock) && t === u - 1;
			C += J("c:marker", {}, Q("symbol", e ? "dash" : "none") + (e ? Q("size", 5) + J("c:spPr", {}, $("#404040") + J("a:ln", {}, $("#404040"))) : ""));
		}
		if ([
			"line",
			"scatter",
			"radar"
		].includes(n) && (C += J("c:marker", {}, Q("symbol", g?.marker === !1 ? "none" : x?.markerSymbol || g?.markerSymbol || "circle") + Q("size", Math.min(72, Math.max(2, Math.round(g?.markerSize ?? 5)))) + J("c:spPr", {}, $(g?.markerFill || h) + J("a:ln", {}, $(g?.markerStroke || h))))), c) {
			let n = new Map((o.pointColors?.[0] || []).map((e) => [e.index, e.color])), i = new Map((_?.points || []).map((e) => [e.index, e])), s = Math.max(e.values.length, a[t]?.literal?.values?.length || 0), c = /* @__PURE__ */ new Set([
				...Array.from({ length: s }, (e, t) => t),
				...n.keys(),
				...i.keys()
			]);
			for (let e of c) {
				let t = r.colors?.[e] || n.get(e) || _?.varyColors === !1 && _.color || wn(r, e), a = i.get(e);
				C += J("c:dPt", {}, Q("idx", e) + J("c:spPr", {}, $(t) + (a ? J("a:ln", a.strokeWidth == null ? {} : { w: Z(a.strokeWidth) }, a.stroke == null ? "" : $(a.stroke)) : "")));
			}
		} else if (n !== "surface") {
			let e = new Map((o.pointColors?.[t] || []).map((e) => [e.index, e.color])), n = new Map((y?.points || []).map((e) => [e.index, e]));
			for (let t of /* @__PURE__ */ new Set([...e.keys(), ...n.keys()])) {
				let r = n.get(t), i = e.get(t), a = typeof r?.invertIfNegative == "boolean" ? Q("invertIfNegative", Number(r.invertIfNegative)) : v && !y ? Q("invertIfNegative", 0) : "", o = si({
					color: r?.stroke,
					width: r?.strokeWidth,
					dash: r?.strokeDash
				}, i ? $(i) : ai(r?.gradient)) || (r?.shape ? J("c:spPr") : "");
				(a || o || n.has(t)) && (C += J("c:dPt", {}, Q("idx", t) + a + o));
			}
		}
		let T = o.valueLabels?.[t], E = a[t]?.labels ? o.dataLabels?.[t] : null, D = a[t]?.labels ? ii(E?.showRange !== !1) : "";
		if (n === "bubble") C += yi(b?.labels, r.labels);
		else if ((r.labels || D) && !_ && n !== "surface") {
			let e = new Map((T?.points || []).map((e) => [e.index, e])), t = new Map((E?.points || []).map((e) => [e.index, e])), n = [.../* @__PURE__ */ new Set([
				...T?.hidden || [],
				...e.keys(),
				...t.keys()
			])].sort((e, t) => e - t).map((n) => {
				let r = e.get(n), i = t.get(n), a = i?.hidden ?? r?.hidden ?? (T?.hidden?.includes(n) ? !0 : null);
				return J("c:dLbl", {}, Q("idx", n) + (a == null ? "" : Q("delete", Number(a))) + (i && (i.dx || i.dy) ? J("c:layout", {}, J("c:manualLayout", {}, Q("xMode", "factor") + Q("yMode", "factor") + Q("x", i.dx) + Q("y", i.dy))) : "") + (r?.numberFormat == null ? "" : J("c:numFmt", {
					formatCode: r.numberFormat,
					sourceLinked: 0
				})) + (r?.style ? mi(r.style) : "") + (i?.position || r?.position ? Q("dLblPos", i?.position || r.position) : "") + (typeof r?.show == "boolean" ? Q("showVal", Number(r.show)) : "") + (typeof i?.showRange == "boolean" ? ii(i.showRange) : ""));
			}).join("");
			C += J("c:dLbls", {}, n + (T?.numberFormat ? J("c:numFmt", {
				formatCode: T.numberFormat,
				sourceLinked: 0
			}) : "") + (E || T ? pi((E || T).style) : "") + (E?.position || T?.position ? Q("dLblPos", E?.position || T.position) : "") + Q("showVal", Number(r.labels && (!T || T.show))) + D);
		}
		if (r.trendline && !c && [
			"column",
			"bar",
			"line",
			"area",
			"scatter"
		].includes(n) && (C += J("c:trendline", {}, Q("trendlineType", "linear"))), b) for (let e of b.errors || []) C += J("c:errBars", {}, Q("errDir", e.axis) + Q("errBarType", e.direction) + Q("errValType", e.type) + Q("noEndCap", Number(!e.caps)) + (e.type === "stdErr" ? "" : Q("val", e.value)) + si({
			color: e.color,
			width: e.width
		}));
		let O = n === "scatter" || n === "bubble", k = O ? e.x || i.x || i.categories.map((e, t) => t + 1) : o.dateAxis ? e.x || i.x || [] : e.categories || i.categories, A = a[t], j = A?.literal, M = !O && !o.dateAxis && !!(A?.categoryFormat || A?.categoryPointFormats) && e.categoryValues?.some((e) => typeof e == "number") && e.categoryValues.every((e) => e == null || typeof e == "number"), N = !A?.categories && j?.categories || (M ? e.categoryValues : k), P = O || !!o.dateAxis || M || !!j?.categories?.some((e) => typeof e == "number") && j.categories.every((e) => e == null || typeof e == "number");
		(O || !r.sourceRefs || A?.categories || j?.categories) && (C += gi(O ? "xVal" : "cat", A?.categories, N, P, A?.categoryFormat || o.xFormat || "General", !A?.categories && j?.categories ? A?.categoryPointFormats : e.categoryPointFormats)), C += gi(O ? "yVal" : "val", A?.values, !A?.values && j?.values || e.values, !0, A?.valueFormat || w(e.style) || "General", !A?.values && j?.values ? A?.valuePointFormats : e.pointStyles?.map((e) => e ? w(e) : null)), n === "bubble" && (C += gi("bubbleSize", a[t]?.sizes, !A?.sizes && j?.sizes || e.sizes || i.sizes || [], !0, A?.sizeFormat || w(e.sizeStyle || i.sizeStyle) || "General", !A?.sizes && j?.sizes ? A?.sizePointFormats : (e.sizePointStyles || i.sizePointStyles)?.map((e) => e ? w(e) : null))), (n === "line" || n === "scatter") && (C += Q("smooth", Number(g?.smooth ?? r.smooth)));
		let ee = y?.negativeColor ? J("c:ext", {
			uri: "{6F2FDCE9-48DA-4B69-8628-5D25D57E5C99}",
			"xmlns:c14": "http://schemas.microsoft.com/office/drawing/2007/8/2/chart"
		}, J("c14:invertSolidFillFmt", {}, J("c14:spPr", {}, $(y.negativeColor)))) : "";
		A?.labels && (ee += J("c:ext", {
			uri: "{02D57815-91ED-43cb-92C2-25804820EDAC}",
			"xmlns:c15": $r
		}, J("c15:datalabelsRange", {}, J("c15:f", {}, q(A.labels)) + J("c15:dlblRangeCache", {}, Q("ptCount", e.labels?.length || 0) + (e.labels || []).map((e, t) => J("c:pt", { idx: t }, J("c:v", {}, q(e)))).join(""))))), ee && (C += J("c:extLst", {}, ee)), m.series += J("c:ser", {}, C), m.count++, s.set(p, m);
	});
	let d = "", f = r.type === "surface" ? r.surfaceView || "surface3d" : null;
	for (let { type: e, series: t, secondary: n, grouping: a, count: l } of s.values()) {
		let s = {
			column: "bar",
			bar: "bar",
			donut: "doughnut"
		}[e] || (e === "pie" && r.ofPie ? "ofPie" : e);
		if (s === "stock") {
			let e = $("#404040");
			d += J("c:stockChart", {}, t + J("c:hiLowLines", {}, J("c:spPr", {}, J("a:ln", { w: 9525 }, e))) + (["ohlc", "vohlc"].includes(r.stock) ? J("c:upDownBars", {}, Q("gapWidth", 150) + J("c:upBars", {}, J("c:spPr", {}, $("#ffffff") + J("a:ln", { w: 9525 }, e))) + J("c:downBars", {}, J("c:spPr", {}, e + J("a:ln", { w: 9525 }, e)))) : "") + Q("axId", 1) + Q("axId", n ? 3 : 2));
			continue;
		}
		if (s === "surface") {
			d += J(f.endsWith("ontour") ? "c:surfaceChart" : "c:surface3DChart", {}, Q("wireframe", Number(f.startsWith("wireframe"))) + t + Q("axId", 1) + Q("axId", 2) + Q("axId", 4));
			continue;
		}
		let u = "";
		s === "ofPie" && (u += Q("ofPieType", r.ofPie.kind === "bar" ? "bar" : "pie")), s === "bar" && (u += Q("barDir", e === "bar" ? "bar" : "col"));
		let p = r.type !== "combo" || s !== "line";
		[
			"bar",
			"line",
			"area"
		].includes(s) && (u += Q("grouping", a || (p && r.stack100 ? "percentStacked" : p && r.stacked ? "stacked" : s === "bar" ? "clustered" : "standard"))), s === "scatter" && (u += Q("scatterStyle", "lineMarker")), s === "radar" && (u += Q("radarStyle", o.radar?.style || "marker")), u += Q("varyColors", Number(c && o.pie?.varyColors !== !1)) + t, c && o.pie && (u += _i(o.pie.labels, i.series[0], i.categories, s === "doughnut")), s === "bubble" && (u += Q("bubbleScale", Math.round(o.bubble?.scale ?? 100)) + Q("showNegBubbles", Number(!!o.bubble?.showNegative)) + Q("sizeRepresents", o.bubble?.sizeRepresents || "area")), s === "bar" && (u += Q("gapWidth", o.gapWidth ?? K(r.stacked || r.stack100 ? 1 : l)) + Q("overlap", r.stacked || r.stack100 ? 100 : o.overlap || 0)), s === "ofPie" ? u += Q("gapWidth", Math.round(r.ofPie.gap)) + Q("splitType", "pos") + Q("splitPos", r.ofPie.split) + Q("secondPieSize", Math.round(r.ofPie.secondSize)) + J("c:serLines", {}, J("c:spPr", {}, J("a:ln", { w: 9525 }, $("#7f7f7f")))) : c && (u += Q("firstSliceAng", Math.round(o.pie?.firstSliceAngle || 0))), s === "doughnut" && (u += Q("holeSize", Math.round(o.pie?.holeSize ?? 58))), c || (u += Q("axId", 1) + Q("axId", n ? 3 : 2)), d += J(`c:${s}Chart`, {}, u);
	}
	let p = (e, t, n = !1) => {
		let a = !t || r.type === "scatter" || r.type === "bubble", s = t && o.dateAxis, c = a ? "valAx" : s ? "dateAx" : "catAx", l = t ? o.xMin : n ? o.y2Min : r.yMin, u = t ? o.xMax : n ? o.y2Max : r.yMax, d = t ? o.reverseCategories : n ? o.reverseSecondaryValues : o.reverseValues, f = Q("axId", e) + J("c:scaling", {}, Q("orientation", d ? "maxMin" : "minMax") + (u == null ? "" : Q("max", u)) + (l == null ? "" : Q("min", l))), p = t ? r.type === "bar" ? "l" : "b" : n ? "r" : o.yPosition || (r.type === "bar" ? "b" : "l");
		f += Q("delete", Number(!!(t ? o.hideXAxis : n ? o.hideY2Axis : o.hideYAxis))) + Q("axPos", p);
		let m = t ? "x" : n ? "y2" : "y";
		f += oi(t ? o.xGridlines ?? o.bubble?.xGrid : n ? o.y2Gridlines : r.gridlines, o.gridlineStyles?.[m] || (o.bubble && !n ? { color: t ? o.bubble.xGridColor : o.bubble.yGridColor } : !t && !n ? { color: "#d9d9d9" } : null));
		let h = t ? "xTitle" : n ? "y2Title" : "yTitle", g = i.titles?.[h] ?? r[h], _ = t === (r.type === "bar") ? -90 : 0;
		(g || r[`${h}Ref`]) && (f += hi(g, t ? o.xStyle : n ? o.y2Style : o.yStyle, null, r[`${h}Ref`], _));
		let v = t && (o.xSourceLinked || !o.xFormat && !a && !s);
		f += J("c:numFmt", {
			formatCode: (t ? o.xFormat : n ? o.y2Format : o.yFormat) || (r.stack100 && !t && !n ? "0%" : "General"),
			sourceLinked: Number(!!v)
		});
		let y = o.axisStyles?.[m] || (o.bubble ? { color: t ? o.bubble.xAxisColor : o.bubble.yAxisColor } : null), b = y?.majorTick ?? (!t && !n && o.valueTicks ? "out" : null);
		b && (f += Q("majorTickMark", b)), y?.minorTick && (f += Q("minorTickMark", y.minorTick)), f += Q("tickLblPos", (t ? o.xLabelPosition : n ? o.y2LabelPosition : o.yLabelPosition) || "nextTo") + si(y) + pi(t ? o.xStyle : n ? o.y2Style : o.yStyle, t ? o.xRotation || (o.xRotationAuto === !1 ? 0 : null) : 0, t ? o.xWrap : void 0);
		let x = !t && o.yPosition && (r.type === "bar" ? p === "t" : p === "r") != !!o.reverseCategories, S = o.axisCrossings?.[m] ?? (n || x ? "max" : "autoZero");
		f += Q("crossAx", t ? 2 : 1) + Q(Number.isFinite(S) ? "crossesAt" : "crosses", S), c === "catAx" && o.xLabelSkip && (f += Q("tickLblSkip", o.xLabelSkip)), c === "catAx" && y?.tickSkip && (f += Q("tickMarkSkip", y.tickSkip)), a && (f += Q("crossBetween", o.categoryBetween === !1 || r.type === "surface" ? "midCat" : "between")), s && (f += Q("baseTimeUnit", o.xBaseTimeUnit || "days"));
		let C = t ? o.xStep : n ? o.y2Step : o.yStep;
		(a || s) && C > 0 && (f += Q("majorUnit", C)), s && (f += Q("majorTimeUnit", o.xTimeUnit || "days")), (a || s) && y?.minorUnit && (f += Q("minorUnit", y.minorUnit)), s && y?.minorTimeUnit && (f += Q("minorTimeUnit", y.minorTimeUnit));
		let w = t ? o.xUnits : n ? o.y2Units : o.yUnits;
		return a && w && (f += J("c:dispUnits", {}, (w.builtIn ? Q("builtInUnit", w.builtIn) : Q("custUnit", w.divisor)) + (w.label ? J("c:dispUnitsLbl", {}, ci(w.layout) + J("c:tx", {}, J("c:rich", {}, J("a:bodyPr", { rot: Math.round(w.rotation * 6e4) }) + J("a:lstStyle") + J("a:p", {}, J("a:pPr", {}, fi(w.style)) + J("a:r", {}, J("a:t", {}, q(w.label)))))) + pi(w.style, w.rotation)) : ""))), J(`c:${c}`, {}, f);
	}, m = f ? J("c:serAx", {}, Q("axId", 4) + J("c:scaling", {}, Q("orientation", "minMax")) + Q("delete", Number(f.endsWith("ontour"))) + Q("axPos", "b") + Q("majorTickMark", "out") + Q("minorTickMark", "none") + Q("tickLblPos", "nextTo") + pi(o.xStyle || {}) + Q("crossAx", 2) + Q("crosses", "autoZero")) : "", h = c ? "" : p(1, !0) + p(2, !1) + ([...s.values()].some((e) => e.secondary) ? p(3, !1, !0) : "") + m, g = f ? J("c:view3D", {}, f.endsWith("ontour") ? Q("rotX", 90) + Q("rotY", 0) + Q("rAngAx", 0) + Q("perspective", 0) : Q("rotX", 15) + Q("rotY", 20) + Q("rAngAx", 0) + Q("perspective", 30)) : "", _ = o.dataTable, v = _ ? J("c:dTable", {}, Q("showHorzBorder", Number(_.horizontal)) + Q("showVertBorder", Number(_.vertical)) + Q("showOutline", Number(_.outline)) + Q("showKeys", Number(_.keys)) + J("c:spPr", {}, $(_.fill) + J("a:ln", { w: Z(_.width) }, $(_.stroke))) + pi(_.style)) : "", y = J("c:plotArea", {}, ci(o.plot, !0) + d + h + v + ui(si({
		color: o.plotStroke,
		width: o.plotStrokeWidth,
		dash: o.plotStrokeDash
	}, $(o.plotFill)), o.effects?.plotArea)), b = r.legend ? J("c:legend", {}, Q("legendPos", {
		top: "t",
		bottom: "b",
		left: "l",
		right: "r"
	}[r.legendPos] || "b") + (o.legendHidden || []).map((e) => J("c:legendEntry", {}, Q("idx", e) + Q("delete", 1))).join("") + ci(o.legend) + Q("overlay", 0) + di(o.legendBox, o.effects?.legend) + pi(o.legendStyle)) : "", x = r.pivotSource, S = (e) => J(`${e}:pivotSource`, {}, J(`${e}:name`, {}, q(x.name)) + J(`${e}:fmtId`, { val: x.formatId })), C = x?.standalone ? J("c:extLst", {}, J("c:ext", { uri: "{723BEF56-08C2-4564-9609-F4CBC75E7E54}" }, J("c15:pivotSource", { "xmlns:c15": "http://schemas.microsoft.com/office/drawing/2012/chart" }, J("c15:name", {}, q(x.name)) + J("c15:fmtId", { val: x.formatId })))) : "";
	return ni + J("c:chartSpace", {
		"xmlns:c": Qr,
		"xmlns:a": Zr,
		"xmlns:r": ei.slice(0, -1)
	}, (typeof o.roundedCorners == "boolean" ? Q("roundedCorners", Number(o.roundedCorners)) : "") + (x && !x.standalone ? S("c") : "") + J("c:chart", {}, (r.title || r.titleRef ? hi(i.titles?.title ?? r.title, o.titleStyle, o.title, r.titleRef, 0, di(o.titleBox, o.effects?.title)) : Q("autoTitleDeleted", 1)) + g + y + b + Q("plotVisOnly", Number(!r.includeHidden)) + Q("dispBlanksAs", o.radar?.blanks || o.blanks || "gap")) + ui(J("c:spPr", {}, $(o.background || "#ffffff") + J("a:ln", o.borderWidth == null ? {} : { w: Z(o.borderWidth) }, $(o.border === !1 || o.borderColor === "none" ? null : o.borderColor || "#cccccc"))), o.effects?.chartArea) + (o.textStyle ? pi(o.textStyle) : "") + (o.annotations?.length ? J("c:userShapes", { "r:id": "chartAnnotations" }) : "") + C);
}
var Si = "{84589F7E-364E-4C9E-8A38-B11213B215E9}", Ci = "http://schemas.microsoft.com/office/drawing/2010/main";
function wi(e) {
	let t = (e) => Math.round(e * 1e5), n = (e.transparency ? J("a:alphaModFix", { amt: t(1 - e.transparency) }) : "") + (e.recolor === "grayscale" ? J("a:grayscl") : "") + (e.adjust ? J("a:lum", {
		bright: e.adjust.brightness ? t(e.adjust.brightness) : null,
		contrast: e.adjust.contrast ? t(e.adjust.contrast) : null
	}) : ""), r = e.shape === "roundRect" ? Math.min(5e4, Math.round(L(e.w, e.h) / Math.max(1, Math.min(e.w, e.h)) * 1e5)) : null, i = J("a:prstGeom", { prst: e.shape || "rect" }, r == null ? J("a:avLst") : J("a:avLst", {}, J("a:gd", {
		name: "adj",
		fmla: `val ${r}`
	}))), a = e.outline ? J("a:ln", { w: Math.round(e.outline.width * 9525) }, J("a:solidFill", {}, J("a:srgbClr", { val: e.outline.color.slice(1).toUpperCase() }))) : "", o = e.shadow ? J("a:effectLst", {}, J("a:outerShdw", {
		blurRad: 95250,
		dist: 38100,
		dir: 27e5,
		algn: "tl",
		rotWithShape: 0
	}, J("a:srgbClr", { val: "000000" }, J("a:alpha", { val: 38e3 })))) : "";
	return {
		blip: n,
		shape: i + a + o
	};
}
async function Ti(e, t, n) {
	let r = /^data:image\/([a-z0-9.+-]+);base64,(.*)$/is.exec(e);
	if (!r) throw Error("The workbook contains an unreadable picture");
	let [, i, a] = r;
	if (![
		"png",
		"jpeg",
		"gif",
		"x-emf"
	].includes(i) && typeof Image < "u" && typeof document < "u") {
		let r = new Image();
		await new Promise((t, n) => {
			r.onload = t, r.onerror = () => n(/* @__PURE__ */ Error("A workbook picture could not be exported")), r.src = e;
		});
		let o = document.createElement("canvas"), s = Math.min(2, 4096 / Math.max(t, n));
		o.width = Math.max(1, Math.round(t * s)), o.height = Math.max(1, Math.round(n * s)), o.getContext("2d").drawImage(r, 0, 0, o.width, o.height), a = o.toDataURL("image/png").split(",")[1], i = "png";
	}
	return {
		type: i,
		extension: i === "svg+xml" ? "svg" : i === "jpeg" ? "jpg" : i === "x-emf" ? "emf" : i,
		bytes: Uint8Array.from(atob(a), (e) => e.charCodeAt(0))
	};
}
async function Ei(e, t, n, r, { set: a, binary: o, contentType: s, recordDrawing: c, recordGroup: u, slicers: d }) {
	let f = (e) => e.type === "scroll" || e.type === "timeline" || e.type === "slicer" && e.pivotCache != null && !le.enabled;
	if (!n.charts.some((e) => !f(e)) && n.kind !== "chart") return null;
	let p = [], m = [], h = n.charts.some((e) => e.cellAnchor) ? {
		col: Ce(n, "col"),
		row: Ce(n, "row")
	} : null, g = n.charts.length + 1, _ = /* @__PURE__ */ new Map(), v = /* @__PURE__ */ new Map(), y = (e, t = 0) => t <= 24 && (W(e?.key) || e?.name === "grpSp" && Array.isArray(e.children) && e.children.some((e) => y(e, t + 1)));
	for (let [e, t] of n.charts.entries()) {
		let n = y(t.nativeDrawing?.node) ? ae(t.nativeDrawing)?.node : null, r = /* @__PURE__ */ new Map(), i = (t, n = !1) => {
			if ([
				"sp",
				"cxnSp",
				"grpSp"
			].includes(t.name) && t.key) {
				let i = n && t.name === "grpSp" ? e + 1 : g++;
				r.set(t.key, i), _.has(t.key) || _.set(t.key, i);
			}
			t.children.forEach((e) => i(e));
		};
		n && i(n, !0), v.set(t.id, r), t.drawingKey && !_.has(t.drawingKey) && _.set(t.drawingKey, e + 1);
	}
	let b = /* @__PURE__ */ new Map();
	for (let e of n.charts) e.group && b.set(e.group, [...b.get(e.group) || [], e]);
	let x = new Set([...b].filter(([, e]) => e.length > 1 && n.kind !== "chart" && e.every((e) => !f(e) && e.type !== "slicer" && e.type !== "smartart" && !e.cellAnchor && e.anchorMode !== "absolute" && !e.equation && !(e.type === "image" && e.nativeDrawing))).map(([e]) => e)), S = /* @__PURE__ */ new Map();
	for (let [y, C] of n.charts.entries()) {
		if (f(C)) continue;
		let w = y + 1, T = `${r}_${w}`, E = `rId${w}`, D = We(n, C, h), O, k = C, A = null, j = C.hyperlink ? { url: C.hyperlink } : C.drawingShape && t.linkAt(n.id, C.anchor.r, C.anchor.c);
		j && p.push(J("Relationship", {
			Id: `${E}Link`,
			Type: `${ei}hyperlink`,
			Target: j.url,
			TargetMode: "External"
		}));
		let M = C.type === "image" && be(C, w, () => g++, null, v.get(C.id), _);
		if (C.type === "slicer") {
			let e = d?.records.get(C);
			if (!e) throw Error("Missing native slicer export plan");
			O = me(C, w, e.name);
		} else if (M) O = M;
		else if (C.type === "smartart") {
			let e = i(t);
			O = C.fallback?.nativeDrawing && be({
				...C,
				nativeDrawing: C.fallback.nativeDrawing,
				title: C.name || "Diagram",
				rotation: 0,
				flipH: !1,
				flipV: !1
			}, w, () => g++, null, v.get(C.id), _) || ze(C, w, () => g++, {
				colors: e.colors,
				font: e.minor
			});
		} else if (C.type === "text") {
			let e = C.style || {}, r = Ze(t, n.id, C), i = (t) => J("a:r", {}, (e.effects ? fi(e, "a:rPr") : "") + J("a:t", {}, q(t)));
			A = C.equation ? Ae(C) : null;
			let a = A ? A.math : C.textRef ? J("a:p", {}, J("a:pPr", { algn: {
				left: "l",
				center: "ctr",
				right: "r"
			}[e.align] || "l" }, fi(e)) + i(C.textPrefix || "") + J("a:fld", {
				id: "{00000000-0000-0000-0000-000000000001}",
				type: "TxLink"
			}, fi(e, "a:rPr") + J("a:t", {}, q(r.slice((C.textPrefix || "").length, C.textSuffix ? -C.textSuffix.length : void 0)))) + i(C.textSuffix || "")) : r.split("\n").map((t) => J("a:p", {}, J("a:pPr", { algn: {
				left: "l",
				center: "ctr",
				right: "r"
			}[e.align] || "l" }, fi(e)) + i(t))).join("");
			O = J("xdr:sp", { textlink: C.textRef || null }, J("xdr:nvSpPr", {}, J("xdr:cNvPr", {
				id: w,
				name: `Text ${w}`,
				descr: C.decorative ? null : C.description || null
			}, xe(C.decorative) || void 0) + J("xdr:cNvSpPr", { txBox: 1 })) + J("xdr:spPr", {}, J("a:xfrm", {
				rot: C.rotation ? Math.round(C.rotation * 6e4) : null,
				flipH: C.flipH ? 1 : null,
				flipV: C.flipV ? 1 : null
			}, J("a:off", {
				x: 0,
				y: 0
			}) + J("a:ext", {
				cx: Z(C.w),
				cy: Z(C.h)
			})) + J("a:prstGeom", { prst: "rect" }, J("a:avLst")) + $(e.bg) + J("a:ln", {}, $(e.border ? "#cccccc" : null))) + l(e.effectRef) + J("xdr:txBody", {}, J("a:bodyPr", {
				anchor: {
					top: "t",
					middle: "ctr",
					bottom: "b"
				}[e.valign] || "ctr",
				...A ? { wrap: "none" } : {},
				...e.padding ? Object.fromEntries([
					"tIns",
					"rIns",
					"bIns",
					"lIns"
				].map((t, n) => [t, Z(e.padding[n])])) : {}
			}) + J("a:lstStyle") + a));
		} else if (Or.has(C.type)) {
			let r = `/xl/charts/chartEx${T}.xml`;
			a(r, Kr(e, t, n, C)), a(`/xl/charts/style${T}.xml`, Yr()), a(`/xl/charts/colors${T}.xml`, Xr()), a(`/xl/charts/_rels/chartEx${T}.xml.rels`, ni + J("Relationships", { xmlns: "http://schemas.openxmlformats.org/package/2006/relationships" }, J("Relationship", {
				Id: "rId1",
				Type: Mr,
				Target: `style${T}.xml`
			}) + J("Relationship", {
				Id: "rId2",
				Type: Nr,
				Target: `colors${T}.xml`
			}))), s(r, jr), s(`/xl/charts/style${T}.xml`, "application/vnd.ms-office.chartstyle+xml"), s(`/xl/charts/colors${T}.xml`, "application/vnd.ms-office.chartcolorstyle+xml"), p.push(J("Relationship", {
				Id: E,
				Type: Ar,
				Target: `../charts/chartEx${T}.xml`
			})), O = qr(C, w, E, J("xdr:cNvPr", {
				id: w,
				name: C.title || `Chart ${w}`,
				descr: C.decorative ? null : C.description
			}, xe(C.decorative) || void 0));
		} else if (![
			"image",
			"histogram",
			"waterfall"
		].includes(C.type) && !C.pareto) {
			let r = `/xl/charts/chart${T}.xml`;
			if (a(r, xi(e, t, n, C)), C.appearance?.annotations?.length) {
				let e = `/xl/drawings/chartAnnotations${T}.xml`;
				a(e, vi(C.appearance.annotations)), s(e, "application/vnd.openxmlformats-officedocument.drawingml.chartshapes+xml"), a(`/xl/charts/_rels/chart${T}.xml.rels`, ni + J("Relationships", { xmlns: "http://schemas.openxmlformats.org/package/2006/relationships" }, J("Relationship", {
					Id: "chartAnnotations",
					Type: `${ei}chartUserShapes`,
					Target: `../drawings/chartAnnotations${T}.xml`
				})));
			}
			s(r, "application/vnd.openxmlformats-officedocument.drawingml.chart+xml"), p.push(J("Relationship", {
				Id: E,
				Type: `${ei}chart`,
				Target: `../charts/chart${T}.xml`
			})), O = J("xdr:graphicFrame", { macro: "" }, J("xdr:nvGraphicFramePr", {}, J("xdr:cNvPr", {
				id: w,
				name: C.title || `Chart ${w}`,
				descr: C.decorative ? null : C.description
			}, xe(C.decorative) || void 0) + J("xdr:cNvGraphicFramePr")) + J("xdr:xfrm", {}, J("a:off", {
				x: 0,
				y: 0
			}) + J("a:ext", {
				cx: 0,
				cy: 0
			})) + J("a:graphic", {}, J("a:graphicData", { uri: Qr }, J("c:chart", {
				"xmlns:c": Qr,
				"r:id": E
			}))));
		} else {
			let e = C.nativeSrc || C.src, r = C.type === "image" && C.pictureRef ? Tr(t, n.id, C.pictureRef) : null, i = r && Er(t, r.sheetId, r.range);
			if (i && (e = Dr(i.svg)), C.type !== "image") {
				let r = {
					"--surface": "#ffffff",
					"--ink": "#0b0b0b",
					"--ink-2": "#4f4e4b",
					"--ink-3": "#6b6964",
					"--grid": "#e4e3dd"
				}, i = qn(Yn($e(t, n.id, C), C, C.w, C.h), (e) => r[e], "Calibri, Arial, sans-serif");
				e = `data:image/svg+xml;base64,${btoa(unescape(encodeURIComponent(i)))}`;
			}
			let a = C.drawingShape && await (await import("./drawingml-raster-BWLPrJAo.js")).drawingRasterSource(e, C);
			a && (e = a.src, k = {
				...C,
				w: a.w,
				h: a.h,
				dx: C.dx - (a.w - C.w) / 2,
				dy: C.dy - (a.h - C.h) / 2
			});
			let c = await Ti(e, k.w, k.h), l = `/xl/media/image${T}.${c.extension}`;
			o(l, c.bytes), s(l, `image/${c.type}`), p.push(J("Relationship", {
				Id: E,
				Type: `${ei}image`,
				Target: `../media/image${T}.${c.extension}`
			}));
			let u = "";
			if (c.type === "png" && /^data:image\/svg\+xml;base64,/i.test(e)) {
				let t = Uint8Array.from(atob(e.split(",")[1]), (e) => e.charCodeAt(0));
				/<(?:[\w.-]+:)?foreignObject\b/i.test(new TextDecoder().decode(t)) || (o(`/xl/media/image${T}.svg`, t), s(`/xl/media/image${T}.svg`, "image/svg+xml"), p.push(J("Relationship", {
					Id: `${E}Svg`,
					Type: `${ei}image`,
					Target: `../media/image${T}.svg`
				})), u = J("a:extLst", {}, J("a:ext", { uri: "{96DAC541-7B7A-43D3-8B79-37D633B846F1}" }, J("asvg:svgBlip", {
					"xmlns:asvg": "http://schemas.microsoft.com/office/drawing/2016/SVG/main",
					"r:embed": `${E}Svg`
				}))));
			}
			let d = wi(C), f = C.type === "image" && C.pictureRef ? J("a:extLst", {}, J("a:ext", { uri: Si }, J("a14:cameraTool", {
				"xmlns:a14": Ci,
				cellRange: C.pictureRef
			}))) : "";
			O = J("xdr:pic", {}, J("xdr:nvPicPr", {}, J("xdr:cNvPr", {
				id: w,
				name: C.title || `Picture ${w}`,
				descr: ie(C)
			}, xe(C.decorative)) + J("xdr:cNvPicPr", {}, (C.type === "image" && C.lockAspect !== !1 ? J("a:picLocks", { noChangeAspect: 1 }) : "") + f || void 0)) + J("xdr:blipFill", {}, J("a:blip", { "r:embed": E }, d.blip + (u || "") || void 0) + (C.srcRect && !i ? J("a:srcRect", ri(C.srcRect)) : "") + J("a:stretch", {}, J("a:fillRect", ri(i ? null : C.fillRect)))) + J("xdr:spPr", {}, J("a:xfrm", {
				rot: Math.round((C.rotation || 0) * 6e4),
				flipH: Number(!!C.flipH),
				flipV: Number(!!C.flipV)
			}, J("a:off", {
				x: 0,
				y: 0
			}) + J("a:ext", {
				cx: Z(k.w),
				cy: Z(k.h)
			})) + d.shape));
		}
		(C.name || C.hidden) && (O = O.replace(/<xdr:cNvPr\b([^>]*?)(\/?)>/, (e, t, n) => `<xdr:cNvPr${C.name ? t.replace(/\sname="[^"]*"/, ` name="${q(C.name)}"`) : t}${C.hidden && !/\shidden=/.test(t) ? " hidden=\"1\"" : ""}${n}>`)), j && (O = O.replace(/<xdr:cNvPr\b([^>]*?)(\/?)>/, (e, t, n) => `<xdr:cNvPr${t}>${J("a:hlinkClick", {
			"r:id": `${E}Link`,
			tooltip: C.hyperlinkTooltip || null
		})}${n ? "</xdr:cNvPr>" : ""}`));
		let N;
		if (D?.box) {
			let e = Ne(n, D, h), [t, r, i, a] = D.box, o = 1e9, s = J("a:off", {
				x: Math.round(t * o),
				y: Math.round(r * o)
			}) + J("a:ext", {
				cx: Math.round(i * o),
				cy: Math.round(a * o)
			});
			O = O.replace(/<(a|xdr):xfrm([^>]*)>[\s\S]*?<\/\1:xfrm>/, (e, t, n) => {
				let r = e.match(/<a:chOff\b[^>]*\/>/)?.[0] || "", i = e.match(/<a:chExt\b[^>]*\/>/)?.[0] || "";
				return `<${t}:xfrm${n}>${s}${r}${i}</${t}:xfrm>`;
			}), /<cx?:chart\b|<a:fld\b[^>]*type="TxLink"/.test(O) && (N = Ye(O), O = N.xml), O = J("xdr:grpSp", {}, J("xdr:nvGrpSpPr", {}, J("xdr:cNvPr", {
				id: g++,
				name: C.title || `Drawing frame ${w}`,
				descr: ie(C)
			}, xe(C.decorative) + (j ? J("a:hlinkClick", {
				"r:id": `${E}Link`,
				tooltip: C.hyperlinkTooltip || null
			}) : "")) + J("xdr:cNvGrpSpPr")) + J("xdr:grpSpPr", {}, J("a:xfrm", {}, J("a:off", {
				x: 0,
				y: 0
			}) + J("a:ext", {
				cx: Z(e.w),
				cy: Z(e.h)
			}) + J("a:chOff", {
				x: 0,
				y: 0
			}) + J("a:chExt", {
				cx: o,
				cy: o
			}))) + O);
		}
		if (N || (N = Ye(O), O = N.xml), C.type !== "slicer" && c?.(n.name, C.id, N.key), C.group && x.has(C.group)) {
			S.set(C.group, [...S.get(C.group) || [], {
				obj: C,
				shape: O,
				placement: k
			}]), S.get(C.group).length === b.get(C.group).length && m.push(Oi(n, C.group, S.get(C.group), g++, u));
			continue;
		}
		let P = J("xdr:from", {}, J("xdr:col", {}, C.anchor.c) + J("xdr:colOff", {}, Z(k.dx)) + J("xdr:row", {}, C.anchor.r) + J("xdr:rowOff", {}, Z(k.dy))), ee = n.kind === "chart" || C.anchorMode === "absolute";
		if (D && n.kind !== "chart") {
			let e = (e, t) => J(`xdr:${e}`, {}, J("xdr:col", {}, t.c) + J("xdr:colOff", {}, Z(t.dx)) + J("xdr:row", {}, t.r) + J("xdr:rowOff", {}, Z(t.dy)));
			m.push(je(J("xdr:twoCellAnchor", { editAs: D.editAs }, e("from", D.from) + e("to", D.to) + O + J("xdr:clientData")), A));
			continue;
		}
		m.push(je(J(ee ? "xdr:absoluteAnchor" : "xdr:oneCellAnchor", {}, (ee ? J("xdr:pos", {
			x: Z(k.dx),
			y: Z(k.dy)
		}) : P) + J("xdr:ext", {
			cx: Z(k.w),
			cy: Z(k.h)
		}) + O + J("xdr:clientData", C.type === "slicer" ? { fPrintsWithSheet: Number(C.print) } : {})), A));
	}
	let C = `/xl/drawings/drawing${r}.xml`;
	return a(C, ni + J("xdr:wsDr", {
		"xmlns:xdr": ti,
		"xmlns:a": Zr,
		"xmlns:r": ei.slice(0, -1)
	}, m.join(""))), a(`/xl/drawings/_rels/drawing${r}.xml.rels`, ni + J("Relationships", { xmlns: "http://schemas.openxmlformats.org/package/2006/relationships" }, p.join(""))), s(C, "application/vnd.openxmlformats-officedocument.drawing+xml"), `../drawings/drawing${r}.xml`;
}
function Di(e, t, n) {
	let r = t === "row", i = r ? e.rowHeights : e.colWidths, a = r ? e.defaultRowHeight : e.defaultColWidth, o = n * a;
	for (let [e, t] of i) e < n && (o += t - a);
	for (let t of r ? /* @__PURE__ */ new Set([...e.hiddenRows, ...e.filterHidden]) : e.hiddenCols) t < n && (o -= i.get(t) ?? a);
	return o;
}
function Oi(e, t, n, r, i) {
	let a = n.map(({ obj: t, placement: n }) => ({
		x: Di(e, "col", t.anchor.c) + n.dx,
		y: Di(e, "row", t.anchor.r) + n.dy,
		w: n.w,
		h: n.h
	})), o = Math.min(...a.map((e) => e.x)), s = Math.min(...a.map((e) => e.y)), c = Math.max(...a.map((e) => e.x + e.w)) - o, l = Math.max(...a.map((e) => e.y + e.h)) - s, u = n[a.findIndex((e) => e.x === o)], d = n[a.findIndex((e) => e.y === s)], f = n.map(({ shape: e }, t) => e.replace(/<(a|xdr):xfrm([^>]*)>[\s\S]*?<\/\1:xfrm>/, (e, n, r) => `<${n}:xfrm${r}>${J("a:off", {
		x: Z(a[t].x - o),
		y: Z(a[t].y - s)
	})}${J("a:ext", {
		cx: Z(a[t].w),
		cy: Z(a[t].h)
	})}</${n}:xfrm>`)).join(""), p = n.every(({ obj: e }) => e.hidden), m = Ye(J("xdr:grpSp", {}, J("xdr:nvGrpSpPr", {}, J("xdr:cNvPr", {
		id: r,
		name: `Group ${r}`,
		hidden: p ? 1 : null
	}) + J("xdr:cNvGrpSpPr")) + J("xdr:grpSpPr", {}, J("a:xfrm", {}, J("a:off", {
		x: 0,
		y: 0
	}) + J("a:ext", {
		cx: Z(c),
		cy: Z(l)
	}) + J("a:chOff", {
		x: 0,
		y: 0
	}) + J("a:chExt", {
		cx: Z(c),
		cy: Z(l)
	}))) + f));
	i?.(e.name, m.key);
	let h = J("xdr:from", {}, J("xdr:col", {}, u.obj.anchor.c) + J("xdr:colOff", {}, Z(u.placement.dx)) + J("xdr:row", {}, d.obj.anchor.r) + J("xdr:rowOff", {}, Z(d.placement.dy)));
	return J("xdr:oneCellAnchor", {}, h + J("xdr:ext", {
		cx: Z(c),
		cy: Z(l)
	}) + m.xml + J("xdr:clientData"));
}
async function ki(e, t, r, i, a, { get: o, set: s, groups: c = /* @__PURE__ */ new Map() }) {
	let l = r.PuterExportMeta;
	if (!l) return;
	let u = Object.create(null), d = t.FullPaths[0];
	t.FullPaths.forEach((e, n) => {
		u[e.slice(d.length)] = t.FileIndex[n];
	});
	let f = [...o("/xl/workbook.xml").matchAll(/<sheet\b[^>]*\/>/g)].map((e) => ({
		name: n(e[0], "name"),
		id: n(e[0], "r:id")
	})), p = await Ge({
		files: u,
		Workbook: { Sheets: f },
		Styles: { Fonts: [i.normalFont || { sz: 12 }] }
	}, [], /* @__PURE__ */ new Map(), { splitGroups: (e) => c.has(e) ? new Set(c.get(e)) : null });
	for (let [e, t] of c) l.data.sheets[e] && (l.data.sheets[e].nativeGroups = t);
	for (let [e, t] of a) {
		let n = new Map((p.get(e) || []).map((e) => [e.xlsxDrawingIdentity?.key, e])), r = [];
		for (let e of t) {
			let t = n.get(e.key);
			t && r.push({
				...e,
				baseline: await G(t)
			});
		}
		r.length === t.length && (l.data.sheets[e].nativeDrawings = r);
	}
}
//#endregion
//#region src/core/xlsx-condformat-icons.js
var Ai = {
	arrows: "3Arrows",
	traffic: "3TrafficLights1",
	flags: "3Flags",
	stars: "3Stars",
	checks: "3Symbols2"
};
function ji(e) {
	if (e.type !== "icons" || bt[e.iconSet]) return null;
	let t = e.statisticsRange && it(e.statisticsRange), n = t || [e.range], r = e.statisticsRange && !t?.length ? "0" : `COUNT(${n.map((e) => _t([e])).join(",")})`, i = vt("min", null, n), a = vt("max", null, n), o = m(e.range.r1, e.range.c1), s = `(${a})-(${i})`, c = `MAX(ABS(${i}),ABS(${a}))`, l = `((${o}/(${c})-(${i})/(${c}))/((${a})/(${c})-(${i})/(${c})))*100`, u = `(${o}-(${i}))/(${s})`, d = `IF(IFERROR((${s})=0,FALSE),100,IF(ISERROR(${s}),${l},${`IF((${u})=0,(${o}-(${i}))*100/(${s}),(${u})*100)`}))`, f = (e) => {
		let t = Number(e);
		if (Number.isNaN(t)) return "FALSE";
		if (t === -Infinity) return "TRUE";
		let n = `${o}>(${a})`;
		return t === Infinity ? `AND(ISERROR(${d}),${n})` : `IFERROR((${d})-(${lt(t)})>=0,${n})`;
	}, p = f(e.hi ?? 67), h = f(e.lo ?? 33), g = [
		`AND(NOT(${p}),NOT(${h}))`,
		`AND(NOT(${p}),${h})`,
		p
	], _ = Object.hasOwn(Ai, e.set) ? Ai[e.set] : Ai.arrows;
	return g.map((t, n) => {
		let i = `IF(${r}>0,${t},FALSE)`;
		return e.iconActiveFormula && (i = `IF(${e.iconActiveFormula},${i},FALSE)`), {
			...e,
			iconSet: _,
			iconCustom: !0,
			iconReverse: !1,
			iconPercent: !1,
			stopIfTrue: !1,
			iconActiveFormula: i,
			...Object.fromEntries(Array.from({ length: 3 }, (e, t) => [
				[`iconThreshold${t}`, String(-Number.MAX_VALUE)],
				[`iconThreshold${t}Type`, "num"],
				[`iconThreshold${t}Gte`, !0],
				[`icon${t}Set`, _],
				[`icon${t}Id`, n]
			]).flat())
		};
	});
}
//#endregion
//#region src/core/xlsx-condformat-project.js
function Mi(e) {
	let t = [], n = [], r = (e, r) => {
		t.push(e), n.push(r);
	};
	return e.rules.forEach((e, t) => {
		let n = ji(e);
		if (n) {
			n.forEach((e) => r(e, t));
			return;
		}
		if (e.type !== "databar" || ["legacy", "extended"].includes(e.barMode)) {
			r(e, t);
			return;
		}
		let i = e.statisticsRange && it(e.statisticsRange), a = i || [e.range], o = e.statisticsRange ? i?.length ? `COUNT(${i.map((e) => _t([e])).join(",")})>0` : "FALSE" : null, s = Number.isFinite(e.barMin) ? lt(e.barMin) : `MIN(0,${vt("min", null, a)})`, c = Number.isFinite(e.barMax) ? lt(e.barMax) : vt("max", null, a), l = `IFERROR((${c})-(${s})<=0,IFERROR((${c})<=(${s}),FALSE))`, u = (t) => (o && (t = `IF(${o},${t},FALSE)`), e.barActiveFormula ? `IF(${e.barActiveFormula},${t},FALSE)` : t), d = {
			...e,
			barMode: "extended",
			barGradient: !1,
			barAxisPosition: "none",
			barDirection: "leftToRight",
			barNegativeColorSame: !0,
			barBorder: !1,
			barFullHeight: !0,
			stopIfTrue: !1
		};
		delete d.barMinFormulaType, delete d.barMaxFormulaType, r({
			...d,
			barMinLength: 100,
			barMaxLength: 100,
			barMinFormula: "0",
			barMaxFormula: "0",
			barMinFormulaType: "num",
			barMaxFormulaType: "num",
			barActiveFormula: u(l)
		}, t);
		let f = `ISERROR((${c})-(${s}))`;
		r({
			...d,
			barMinLength: 0,
			barMaxLength: 100,
			barMinFormula: s,
			barMaxFormula: c,
			barActiveFormula: u(`AND(NOT(${l}),NOT(${f}))`)
		}, t);
		let p = `(${s})/2+(${c})/2`, h = m(e.range.r1, e.range.c1);
		r({
			...d,
			barMinLength: 0,
			barMaxLength: 50,
			barMinFormula: s,
			barMaxFormula: p,
			barActiveFormula: u(`AND(NOT(${l}),${f},${h}<=(${p}))`)
		}, t), r({
			...d,
			barMinLength: 50,
			barMaxLength: 100,
			barMinFormula: p,
			barMaxFormula: c,
			barActiveFormula: u(`AND(NOT(${l}),${f},${h}>(${p}))`)
		}, t);
	}), {
		sheet: {
			...e,
			rules: t
		},
		sources: n
	};
}
//#endregion
//#region src/core/condformat-formula.js
var Ni = (e) => `"${String(e ?? "").replace(/"/g, "\"\"")}"`, Pi = (e) => typeof e == "number" && Number.isFinite(e) ? e : Dt(e), Fi = (e) => `IFERROR(${e}&"",VALUETOTEXT(${e}))`, Ii = (e) => `IF(ISNUMBER(${e}),${e},IF(AND(ISTEXT(${e}),REGEXTEST(${e},${Ni(Ct)})),NUMBERVALUE(REGEXREPLACE(${e},${Ni(`^${wt}+|${wt}+$`)},""),".",","),NA()))`, Li = (e) => `IFERROR(${e},FALSE)`, Ri = (e) => {
	let t = e.statisticsRange && it(e.statisticsRange);
	if (!t?.length) return null;
	let n = t.map((e) => `${e.sheet ? `${v(e.sheet)}!` : ""}${zi(e.r1, e.c1)}:${zi(e.r2, e.c2)}`);
	return n.length === 1 ? n[0] : `VSTACK(${n.map((e) => `TOCOL(TRIMRANGE(${e}),3)`).join(",")})`;
}, zi = (e, t) => m(e, t).replace(/([A-Z]+)(\d+)/, "$$$1$$$2");
function Bi(e) {
	if (!e.range) return null;
	let t = m(e.range.r1, e.range.c1), n = e.type;
	if (n === "formula") return Et(e.value);
	if (n === "empty") return `IFERROR(${t}="",FALSE)`;
	if (n === "notEmpty") return `IFERROR(${t}<>"",TRUE)`;
	if ([
		"contains",
		"notContains",
		"beginsWith",
		"endsWith"
	].includes(n)) {
		let r = String(e.value ?? "").toLowerCase();
		if (!r) return "FALSE";
		let i = `LOWER(${Fi(t)})`, a = Ni(r);
		if (n === "contains" || n === "notContains") {
			let e = `ISNUMBER(FIND(${a},${i}))`;
			return n === "contains" ? e : `NOT(${e})`;
		}
		return `EXACT(${n === "beginsWith" ? "LEFT" : "RIGHT"}(${i},LEN(${a})),${a})`;
	}
	if (n === "eq" || n === "neq") {
		let r = `AND(NOT(ISBLANK(${t})),EXACT(LOWER(${Fi(t)}),${Ni(String(e.value ?? "").toLowerCase())}))`, i = Pi(e.value), a = i === null ? r : `IFERROR(${Ii(t)}=${i},${r})`;
		return n === "eq" ? a : `NOT(${a})`;
	}
	let r = {
		gt: ">",
		gte: ">=",
		lt: "<",
		lte: "<="
	};
	if (Object.hasOwn(r, n)) {
		let i = Pi(e.value);
		return i === null ? "FALSE" : Li(`${Ii(t)}${r[n]}${i}`);
	}
	if (n === "between") {
		let n = Pi(e.value), r = Pi(e.value2);
		return n === null || r === null ? "FALSE" : Li(`AND(${Ii(t)}>=${Math.min(n, r)},${Ii(t)}<=${Math.max(n, r)})`);
	}
	if (n === "dup" || n === "unique") {
		if (e.duplicateRange != null) return at(e);
		let r = e.range, i = "_cfValues", a = Ri(e) || (r.r1 === 0 && r.r2 === 1048575 ? `$${h(r.c1)}:$${h(r.c2)}` : r.c1 === 0 && r.c2 === 16383 ? `$${r.r1 + 1}:$${r.r2 + 1}` : `${zi(r.r1, r.c1)}:${zi(r.r2, r.c2)}`), o = (e) => `LOWER(REGEXREPLACE(${e}&"",${Ni(`^${wt}+|${wt}+$`)},""))`, s = (e, t) => `SUMPRODUCT(IFERROR(${e}(${i})*(${t}),0))`;
		return Li(`LET(${i},TRIMRANGE(${a}),AND(NOT(ISBLANK(${t})),${t}<>"",IF(ISNUMBER(${t}),${`IF(SUMPRODUCT(--ISNUMBER(${i}))=0,0,LET(_cfNumbers,FILTER(TOCOL(${i}),TOCOL(ISNUMBER(${i}))),_cfFirst,IFERROR(XMATCH(${t},_cfNumbers,0,1),0),_cfLast,IFERROR(XMATCH(${t},_cfNumbers,0,-1),0),IF(_cfFirst=0,0,1+--(_cfFirst<>_cfLast))))`},IF(ISLOGICAL(${t}),${s("ISLOGICAL", `${i}=${t}`)},${s("ISTEXT", `(${i}<>"")*EXACT(${o(i)},${o(t)})`)}))${n === "dup" ? ">1" : "=1"}))`);
	}
	if (n === "top" || n === "bottom") {
		let r = Math.trunc(Pi(e.value) ?? 0);
		if (r < 1) return "FALSE";
		let i = e.range, a = Ri(e) || `${zi(i.r1, i.c1)}:${zi(i.r2, i.c2)}`;
		return Li(`${Ii(t)}${n === "top" ? ">=" : "<="}AGGREGATE(${n === "top" ? 14 : 15},6,${a},MIN(${r},COUNT(${a})))`);
	}
	if (n === "date") {
		let n = `INT(${Ii(t)})`, r = "TODAY()", i = `${r}-MOD(${r}+5,7)`, a = {
			today: `${n}=${r}`,
			yesterday: `${n}=${r}-1`,
			tomorrow: `${n}=${r}+1`,
			last7: `AND(${n}<=${r},${n}>${r}-7)`,
			next7: `AND(${n}>=${r},${n}<${r}+7)`,
			thisWeek: `AND(${n}>=${i},${n}<${i}+7)`,
			lastWeek: `AND(${n}>=${i}-7,${n}<${i})`,
			thisMonth: `AND(YEAR(${n})=YEAR(${r}),MONTH(${n})=MONTH(${r}))`,
			lastMonth: `AND(YEAR(${n})=YEAR(EDATE(${r},-1)),MONTH(${n})=MONTH(EDATE(${r},-1)))`,
			thisYear: `YEAR(${n})=YEAR(${r})`,
			past: `${n}<${r}`,
			future: `${n}>${r}`
		};
		return Object.hasOwn(a, e.value) ? Li(a[e.value]) : "FALSE";
	}
	return null;
}
//#endregion
//#region src/core/xlsx-export-condformat.js
var Vi = (e) => `${m(e.r1, e.c1)}:${m(e.r2, e.c2)}`, Hi = (e, t) => e.every((e) => t.some((t) => t.r1 <= e.r1 && t.c1 <= e.c1 && t.r2 >= e.r2 && t.c2 >= e.c2) || t.reduce((e, t) => ot(e, t), [{ range: e }]).length === 0);
function Ui(e, t) {
	let n = e.rules[t];
	if (!["dup", "unique"].includes(n.type) || n.duplicateRange == null) return null;
	let r = it(n.duplicateRange);
	if (!r?.length || r.some((t) => t.sheet && !y(t.sheet, e.name))) return null;
	let i = [], a = JSON.stringify(n.style);
	for (let o = t; o < e.rules.length; o++) {
		let t = e.rules[o];
		if (JSON.stringify(t.pivotRuleIds) !== JSON.stringify(n.pivotRuleIds) || !!t.pivot != !!n.pivot || t.type !== n.type || t.duplicateRange !== n.duplicateRange || JSON.stringify(t.style) !== a || t.stopIfTrue !== !1 != (n.stopIfTrue !== !1) || !Hi([t.range], r)) break;
		if (i.push(t.range), Hi(r, i)) return {
			end: o,
			sqref: r.map(Vi).join(" ")
		};
	}
	return null;
}
function Wi(e, t) {
	let n = e.rules[t];
	if (![
		"scale",
		"databar",
		"icons"
	].includes(n.type) || !n.statisticsRange) return null;
	let r = it(n.statisticsRange);
	if (!r?.length || r.some((t) => t.sheet && !y(t.sheet, e.name))) return null;
	let i = ut(n), a = ({ id: e, range: t, ...r }) => JSON.stringify({
		...r,
		...i && r[i] ? { [i]: _(r[i], n.range.r1 - t.r1, n.range.c1 - t.c1) } : {}
	}), o = a(n), s = [];
	for (let c = t; c < e.rules.length; c++) {
		let t = e.rules[c];
		if (a(t) !== o || !Hi([t.range], r)) break;
		if (s.push(t.range), Hi(r, s)) {
			let e = r.reduce((e, t) => ({
				r1: Math.min(e.r1, t.r1),
				c1: Math.min(e.c1, t.c1)
			})), t = i && _(n[i], e.r1 - n.range.r1, e.c1 - n.range.c1);
			return t && _(t, n.range.r1 - e.r1, n.range.c1 - e.c1) !== n[i] ? null : {
				end: c,
				sqref: r.map(Vi).join(" "),
				base: e,
				active: t
			};
		}
	}
	return null;
}
var Gi = (e, t, n, r) => {
	let i = e[`${t}Type`];
	return (n || i === "num") && [
		"min",
		"max",
		"num",
		"percent",
		"percentile",
		"autoMin",
		"autoMax"
	].includes(i) ? {
		type: i,
		...[
			"num",
			"percent",
			"percentile"
		].includes(i) ? { val: ft(e, t) ? r(e[t]) : e[t] } : {}
	} : null;
};
function Ki(e, t, n, r, i, a = () => {}) {
	let { sheet: o, sources: s } = Mi(n), c = (e, t) => a(s[e], s[t], e + 1), l = [], u = [], d = /* @__PURE__ */ new Map(), f = 0;
	for (let e of ct(o.rules)) d.set(f, {
		end: f + e.rules.length - 1,
		ranges: e.rules.map((e) => e.range)
	}), f += e.rules.length;
	for (let e = 0; e < o.rules.length; e++) {
		let n = o.rules[e], a = Ui(o, e), s = Wi(o, e), f = s?.sqref || Vi(n.range), p = (e) => F(ht(t.structuredToA1(o.id, 0, 0, e, null, !1, { relativeRows: !0 }))), m = !n.statisticsRange || !!s, h = n.statisticsRange && it(n.statisticsRange) || [n.range];
		if (a) {
			c(e, a.end), l.push(J("conditionalFormatting", {
				sqref: a.sqref,
				...n.pivot || n.pivotRuleIds?.length ? { pivot: 1 } : {}
			}, J("cfRule", {
				type: n.type === "dup" ? "duplicateValues" : "uniqueValues",
				dxfId: r.differential(n.style),
				priority: e + 1,
				stopIfTrue: Number(n.stopIfTrue !== !1)
			}))), e = a.end;
			continue;
		}
		if (n.type === "databar" && ["legacy", "extended"].includes(n.barMode)) {
			c(e, s?.end ?? e);
			let r = mt.map((e, r) => {
				let i = pt(n, e) || vt(r ? "max" : "min", null, h);
				return F(ht(t.structuredToA1(o.id, 0, 0, i, null, !1, { relativeRows: !0 })));
			}), i = mt.map((e, t) => Gi(n, e, m, p) || {
				type: "formula",
				val: r[t]
			}), a = i.map((e, t) => J("cfvo", ["autoMin", "autoMax"].includes(e.type) ? {
				type: "formula",
				val: r[t]
			} : e)).join(""), d = (e) => `FF${e.slice(1).toUpperCase()}`, g = Tt(n), _ = J("color", { rgb: d(g) }), v = n.barMode === "extended", y = v ? `{${crypto.randomUUID().toUpperCase()}}` : null, b = n.barMinLength ?? 10, x = n.barMaxLength ?? 90, S = v ? J("extLst", {}, J("ext", {
				uri: "{B025F937-C7B1-47D3-B67F-A62EFF666E3E}",
				"xmlns:x14": "http://schemas.microsoft.com/office/spreadsheetml/2009/9/main"
			}, J("x14:id", {}, y))) : "", C = v && b === 0 && x === 100, w = n.barActiveFormula ? J("formula", {}, q(F(t.structuredToA1(o.id, s?.base.r1 ?? n.range.r1, s?.base.c1 ?? n.range.c1, s?.active || n.barActiveFormula, null, !1, { relativeRows: !0 })))) : "";
			if (l.push(J("conditionalFormatting", {
				sqref: f,
				...n.pivot || n.pivotRuleIds?.length ? { pivot: 1 } : {}
			}, J("cfRule", {
				type: "dataBar",
				priority: e + 1,
				...n.stopIfTrue ? { stopIfTrue: 1 } : {}
			}, w + J("dataBar", {
				minLength: C ? 10 : b,
				maxLength: C ? 90 : x,
				showValue: Number(!n.barOnly)
			}, a + _) + S))), v) {
				let e = (e, t) => /^#[0-9a-f]{6}$/i.test(e || "") ? e : t, t = [
					...n.barBorder ? [["borderColor", e(n.barBorderColor, g)]] : [],
					...n.barNegativeColorSame ? [] : [["negativeFillColor", e(n.barNegativeColor, "#ff0000")]],
					...n.barBorder && n.barNegativeBorderColorSame === !1 ? [["negativeBorderColor", e(n.barNegativeBorderColor, "#ff0000")]] : [],
					...n.barAxisPosition === "none" ? [] : [["axisColor", e(n.barAxisColor, "#000000")]]
				].map(([e, t]) => J(`x14:${e}`, { rgb: d(t) })).join("");
				u.push(J("x14:conditionalFormatting", {
					"xmlns:xm": "http://schemas.microsoft.com/office/excel/2006/main",
					...n.pivot || n.pivotRuleIds?.length ? { pivot: 1 } : {}
				}, J("x14:cfRule", {
					type: "dataBar",
					id: y
				}, J("x14:dataBar", {
					minLength: b,
					maxLength: x,
					showValue: Number(!n.barOnly),
					border: Number(!!n.barBorder),
					gradient: Number(n.barGradient !== !1),
					direction: n.barDirection || "context",
					axisPosition: n.barAxisPosition || "automatic",
					negativeBarColorSameAsPositive: Number(!!n.barNegativeColorSame),
					negativeBarBorderColorSameAsPositive: Number(n.barNegativeBorderColorSame !== !1)
				}, i.map((e) => J("x14:cfvo", { type: e.type }, e.val == null ? "" : J("xm:f", {}, q(e.val)))).join("") + t)) + J("xm:sqref", {}, f)));
			}
			s && (e = s.end);
			continue;
		}
		if (n.type === "icons" && bt[n.iconSet]) {
			let r = !!(bt[n.iconSet].extended || n.iconCustom || n.iconActiveFormula);
			c(e, s?.end ?? e);
			let i = Array.from({ length: xt(n) }, (e, i) => {
				let a = `iconThreshold${i}`, s = Gi(n, a, m, p), c = s ? null : pt(n, a), l = s || {
					type: "formula",
					val: F(ht(t.structuredToA1(o.id, 0, 0, c || "0", null, !1, { relativeRows: !0 })))
				};
				return r ? J("x14:cfvo", {
					type: l.type,
					...n[`${a}Gte`] === !1 ? { gte: 0 } : {}
				}, J("xm:f", {}, q(l.val))) : J("cfvo", {
					...l,
					...n[`${a}Gte`] === !1 ? { gte: 0 } : {}
				});
			}).join(""), a = {
				iconSet: n.iconSet,
				showValue: Number(!n.iconOnly),
				reverse: Number(!!n.iconReverse),
				...n.iconPercent == null ? {} : { percent: Number(n.iconPercent) }
			};
			if (r) {
				let r = n.iconCustom ? Array.from({ length: xt(n) }, (e, t) => J("x14:cfIcon", {
					iconSet: n[`icon${t}Set`],
					iconId: n[`icon${t}Id`]
				})).join("") : "", c = n.iconActiveFormula ? J("xm:f", {}, q(F(t.structuredToA1(o.id, s?.base.r1 ?? n.range.r1, s?.base.c1 ?? n.range.c1, s?.active || n.iconActiveFormula, null, !1, { relativeRows: !0 })))) : "";
				u.push(J("x14:conditionalFormatting", {
					"xmlns:xm": "http://schemas.microsoft.com/office/excel/2006/main",
					...n.pivot || n.pivotRuleIds?.length ? { pivot: 1 } : {}
				}, J("x14:cfRule", {
					type: "iconSet",
					priority: e + 1,
					id: `{${crypto.randomUUID().toUpperCase()}}`,
					...c ? { activePresent: 1 } : {},
					...n.stopIfTrue ? { stopIfTrue: 1 } : {}
				}, c + J("x14:iconSet", {
					...a,
					...n.iconCustom ? { custom: 1 } : {}
				}, i + r)) + J("xm:sqref", {}, f)));
			} else l.push(J("conditionalFormatting", {
				sqref: f,
				...n.pivot || n.pivotRuleIds?.length ? { pivot: 1 } : {}
			}, J("cfRule", {
				type: "iconSet",
				priority: e + 1,
				...n.stopIfTrue ? { stopIfTrue: 1 } : {}
			}, J("iconSet", a, i))));
			s && (e = s.end);
			continue;
		}
		if (n.type === "scale") {
			c(e, s?.end ?? e);
			let r = Object.fromEntries(dt.map((e) => [e, pt(n, e)])), i = n.mid && !dt.some((e) => r[e]) && !n.statisticsRange ? t._conditionalStatistics(o, n) : null, a = r.scaleMin || r.scaleMax || n.statisticsRange || i && !Number.isFinite(i.max - i.min), u = [
				["scaleMin", "min"],
				...n.mid ? [["scaleMid", "percent"]] : [],
				["scaleMax", "max"]
			].map(([e, i]) => {
				let s = Gi(n, e, m, p);
				if (s) return J("cfvo", s);
				let c = r[e] || (e === "scaleMid" && a ? gt(r.scaleMin || vt("min", null, h), r.scaleMax || vt("max", null, h)) : n.statisticsRange ? vt(i, i === "percent" ? 50 : null, h) : null), l = typeof c == "string" && c.trim() ? t.structuredToA1(o.id, 0, 0, c, null, !1, { relativeRows: !0 }) : null;
				return J("cfvo", l ? {
					type: "formula",
					val: F(ht(l))
				} : {
					type: i,
					...i === "percent" ? { val: 50 } : {}
				});
			}).join(""), d = St(n).map((e) => J("color", { rgb: `FF${e.slice(1).toUpperCase()}` })).join("");
			l.push(J("conditionalFormatting", {
				sqref: f,
				...n.pivot || n.pivotRuleIds?.length ? { pivot: 1 } : {}
			}, J("cfRule", {
				type: "colorScale",
				priority: e + 1
			}, J("colorScale", {}, u + d)))), s && (e = s.end);
			continue;
		}
		let g = i && ["dup", "unique"].includes(n.type) && n.duplicateRange != null ? st(n, o.name, i) : Bi(n);
		if (!g) continue;
		let v = n.range, y = t.structuredToA1(o.id, v.r1, v.c1, g, null, !1, { relativeRows: !0 });
		if (!y) continue;
		let b = d.get(e), x = y;
		if (b) {
			let e = b.ranges.reduce((e, t) => ({
				r1: Math.min(e.r1, t.r1),
				c1: Math.min(e.c1, t.c1)
			})), t = _(y, e.r1 - v.r1, e.c1 - v.c1);
			_(t, v.r1 - e.r1, v.c1 - e.c1) === y ? x = t : b = null;
		}
		c(e, b?.end ?? e), l.push(J("conditionalFormatting", {
			sqref: (b?.ranges || [v]).map(Vi).join(" "),
			...n.pivot || n.pivotRuleIds?.length ? { pivot: 1 } : {}
		}, J("cfRule", {
			type: "expression",
			dxfId: r.differential(n.style),
			priority: e + 1,
			stopIfTrue: Number(n.stopIfTrue !== !1)
		}, J("formula", {}, q(F(x)))))), b && (e = b.end);
	}
	if (u.length) {
		let t = J("ext", {
			uri: "{78C0D931-6437-407d-A8EE-F0AAD7539E65}",
			"xmlns:x14": "http://schemas.microsoft.com/office/spreadsheetml/2009/9/main"
		}, J("x14:conditionalFormattings", {}, u.join("")));
		e = /<extLst>[^]*<\/extLst>\s*<\/worksheet>/.test(e) ? e.replace(/<\/extLst>(\s*<\/worksheet>)/, `${t}</extLst>$1`) : e.replace("</worksheet>", `${J("extLst", {}, t)}</worksheet>`);
	}
	return l.length ? e.replace(/<(?:dataValidations|hyperlinks|printOptions|pageMargins|pageSetup|headerFooter|rowBreaks|colBreaks|customProperties|cellWatches|ignoredErrors|smartTags|drawing|legacyDrawing|legacyDrawingHF|picture|oleObjects|controls|webPublishItems|tableParts|extLst)\b|<\/worksheet>/, (e) => l.join("") + e) : e;
}
//#endregion
//#region src/core/xlsx-export-meta.js
function qi(e, t, { get: r, set: i }) {
	let a = t.PuterExportMeta;
	if (!a) return;
	let o = R(a.data), s = [];
	for (let e = 0; e < o.length;) {
		let t = Math.min(e + 3e4, o.length);
		t < o.length && /[\uD800-\uDBFF]/.test(o[t - 1]) && t++, s.push(o.slice(e, t)), e = t;
	}
	let c = `/xl/worksheets/sheet${t.SheetNames.indexOf(a.name) + 1}.xml`, l = r(c), u = /* @__PURE__ */ new Map();
	for (let e of l.matchAll(/<row\b[^>]*>[\s\S]*?<\/row>/g)) {
		let t = Number(n(e[0], "r"));
		u.set(t, e[0].replace(/<c\b[^>]*(?:\/>|>[\s\S]*?<\/c>)/g, (e) => /^A\d+$/.test(n(e, "r") || "") ? "" : e));
	}
	s.forEach((e, t) => {
		let n = e.replace(/_x[\da-f]{4}_/gi, (e) => "_x005F_" + e.slice(1)).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\ufffe\uffff]/g, (e) => `_x${e.charCodeAt(0).toString(16).padStart(4, "0").toUpperCase()}_`), r = t + 1, i = J("c", {
			r: `A${r}`,
			t: "inlineStr"
		}, J("is", {}, J("t", { "xml:space": "preserve" }, q(n))));
		u.set(r, u.has(r) ? u.get(r).replace(/<row\b[^>]*>/, (e) => e + i) : J("row", { r }, i));
	}), l = l.replace(/<sheetData>[\s\S]*?<\/sheetData>/, () => J("sheetData", {}, [...u].sort(([e], [t]) => e - t).map(([, e]) => e).join("")));
	let d = l.match(/<dimension\b[^>]*\/>/)?.[0], f = d && n(d, "ref");
	if (f) {
		let t = e.utils.decode_range(f);
		t.e.r = Math.max(t.e.r, s.length - 1), l = l.replace(d, J("dimension", { ref: e.utils.encode_range(t) }));
	}
	i(c, l);
}
//#endregion
//#region src/core/xlsx-export.js
var Ji = "http://schemas.openxmlformats.org/spreadsheetml/2006/main", Yi = "http://schemas.openxmlformats.org/officeDocument/2006/relationships/", Xi = "<?xml version=\"1.0\" encoding=\"UTF-8\" standalone=\"yes\"?>";
function Zi(e, t, n) {
	if (!t.totalsRow || !e) return {
		attrs: {},
		formula: ""
	};
	if (!e.f) return {
		attrs: typeof e.v == "string" ? { totalsRowLabel: e.v } : e.v == null ? {} : { totalsRowFunction: "custom" },
		formula: ""
	};
	let r;
	try {
		let i = f(e.f), a = i.args?.[1], o = a?.type === "tref" ? c(a.spec) : null;
		!e.F && i.type === "call" && i.name.toUpperCase() === "SUBTOTAL" && !i.sheet && i.args.length === 2 && i.args[0].type === "num" && (!a.table || a.table.toLowerCase() === t.name.toLowerCase()) && o?.rows === "data" && o.cols?.every((e) => e.toLowerCase() === n.toLowerCase()) && (r = {
			101: "average",
			102: "countNums",
			103: "count",
			104: "max",
			105: "min",
			107: "stdDev",
			109: "sum",
			110: "var"
		}[i.args[0].value]);
	} catch {}
	return {
		attrs: { totalsRowFunction: r || "custom" },
		formula: r ? "" : J("totalsRowFormula", { array: e.F ? 1 : null }, q(e.f).replace(/\r/g, "&#13;"))
	};
}
function Qi(e, t, n) {
	let r = n.frozenRows, i = n.frozenCols, a = {
		r: r && n.frozenOrigin?.r || 0,
		c: i && n.frozenOrigin?.c || 0
	}, o = n.viewOrigin || {
		r: a.r + r,
		c: a.c + i
	}, s = {
		r: r ? a.r : o.r,
		c: i ? a.c : o.c
	}, c = n.viewSelection, l = c?.active || {
		r: a.r + r,
		c: a.c + i
	}, u = l.r >= a.r + r && r ? l.c >= a.c + i && i ? "bottomRight" : "bottomLeft" : l.c >= a.c + i && i ? "topRight" : "topLeft", d = e.utils.encode_cell({
		r: r ? Math.max(a.r + r, o.r) : o.r,
		c: i ? Math.max(a.c + i, o.c) : o.c
	}), f = c ? J("selection", {
		pane: r || i ? u : null,
		activeCell: e.utils.encode_cell(l),
		activeCellId: c.ranges.length > 1 ? c.activeRange : null,
		sqref: c.ranges.map((t) => e.utils.encode_range({
			s: {
				r: t.r1,
				c: t.c1
			},
			e: {
				r: t.r2,
				c: t.c2
			}
		})).join(" ")
	}) : r || i ? J("selection", {
		pane: u,
		activeCell: d,
		sqref: d
	}) : "", p = !r && !i ? Pe(n.split) : null;
	if (p) return $i(e, t, n, p);
	let m = (r || i ? J("pane", {
		xSplit: i || null,
		ySplit: r || null,
		topLeftCell: d,
		activePane: u,
		state: "frozen"
	}) : "") + f;
	return J("sheetViews", {}, J("sheetView", {
		workbookViewId: 0,
		rightToLeft: n.rightToLeft ? 1 : void 0,
		showGridLines: Number(n.gridlines),
		showRowColHeaders: Number(n.headers !== !1),
		showZeros: Number(n.zeros),
		tabSelected: Number(t.activeSheetId === n.id),
		view: {
			pageLayout: "pageLayout",
			pageBreak: "pageBreakPreview"
		}[n.viewMode] || null,
		zoomScale: n.viewZoom == null ? null : Math.round(n.viewZoom * 100),
		zoomScalePageLayoutView: n.viewMode === "pageLayout" && n.viewZoom != null ? Math.round(n.viewZoom * 100) : null,
		zoomScaleSheetLayoutView: n.viewMode === "pageBreak" && n.viewZoom != null ? Math.round(n.viewZoom * 100) : null,
		topLeftCell: s.r || s.c ? e.utils.encode_cell(s) : null
	}, m));
}
function $i(e, t, n, r) {
	let i = n.viewOrigin || {
		r: r.r,
		c: r.c
	}, a = e.utils.encode_cell({
		r: r.y ? i.r : r.r,
		c: r.x ? i.c : r.c
	}), o = we(r, {
		left: !1,
		top: !1
	}), s = n.viewSelection, c = s ? J("selection", {
		pane: o,
		activeCell: e.utils.encode_cell(s.active),
		activeCellId: s.ranges.length > 1 ? s.activeRange : null,
		sqref: s.ranges.map((t) => e.utils.encode_range({
			s: {
				r: t.r1,
				c: t.c1
			},
			e: {
				r: t.r2,
				c: t.c2
			}
		})).join(" ")
	}) : J("selection", {
		pane: o,
		activeCell: a,
		sqref: a
	});
	return J("sheetViews", {}, J("sheetView", {
		workbookViewId: 0,
		rightToLeft: n.rightToLeft ? 1 : void 0,
		showGridLines: Number(n.gridlines),
		showRowColHeaders: Number(n.headers !== !1),
		showZeros: Number(n.zeros),
		tabSelected: Number(t.activeSheetId === n.id),
		zoomScale: n.viewZoom == null ? null : Math.round(n.viewZoom * 100),
		topLeftCell: r.r || r.c ? e.utils.encode_cell({
			r: r.r,
			c: r.c
		}) : null
	}, qe(r, {
		topLeftCell: a,
		activePane: o
	}) + c));
}
function ea(e, t, n) {
	let r = (e) => {
		let t = e.trim().replace(/\$/g, "");
		return /^[A-Z]{1,3}[1-9]\d*$/i.test(t) ? t.toUpperCase() : !t && null;
	}, i = r(t), a = r(n);
	return i === !1 || a === !1 || !i && !a ? null : `<f t="dataTable"${Object.entries(i && a ? {
		ref: e,
		dt2D: 1,
		dtr: 1,
		r1: i,
		r2: a
	} : i ? {
		ref: e,
		dt2D: 0,
		dtr: 1,
		r1: i
	} : {
		ref: e,
		dt2D: 0,
		dtr: 0,
		r1: a
	}).map(([e, t]) => ` ${e}="${t}"`).join("")}/>`;
}
async function ta(i, c, l, d, { sourceWorkbook: f = null } = {}) {
	let p = i.CFB.read(new Uint8Array(d), { type: "array" }), m = new TextDecoder(), h = new TextEncoder(), _ = (e) => {
		let t = i.CFB.find(p, e);
		return t ? m.decode(t.content) : "";
	}, v = (e, t) => i.CFB.utils.cfb_add(p, e, h.encode(t));
	if (c.colorPalette?.theme) {
		let e = [
			"lt1",
			"dk1",
			"lt2",
			"dk2",
			"accent1",
			"accent2",
			"accent3",
			"accent4",
			"accent5",
			"accent6",
			"hlink",
			"folHlink"
		], t = _("/xl/theme/theme1.xml");
		e.forEach((e, n) => {
			let r = c.colorPalette.theme[n];
			r && (t = t.replace(RegExp(`<a:${e}>[\\s\\S]*?</a:${e}>`), `<a:${e}><a:srgbClr val="${r.slice(1).toUpperCase()}"/></a:${e}>`));
		}), v("/xl/theme/theme1.xml", t);
	}
	let y = c.normalFont || {
		name: "Calibri",
		sz: 12
	}, x = r(u(c.fontTheme));
	x && v("/xl/theme/theme1.xml", _("/xl/theme/theme1.xml").replace(/<a:fontScheme\b[^>]*>[\s\S]*?<\/a:fontScheme>/, x)), c.themeInfo && v("/xl/theme/theme1.xml", a(_("/xl/theme/theme1.xml"), c.themeInfo));
	let C = _("/xl/styles.xml");
	if (c.colorPalette?.indexed?.length) {
		let e = J("indexedColors", {}, S(c.colorPalette).indexed.map((e) => J("rgbColor", { rgb: `FF${(e || "#000000").slice(1).toUpperCase()}` })).join(""));
		C = C.replace(/<colors\b[^>]*>[\s\S]*?<\/colors>/g, "").replace("</styleSheet>", J("colors", {}, e) + "</styleSheet>");
	}
	let w = c.sheets.find((e) => e.kind !== "chart")?.defaultVAlign || "middle", T = de(c), E = yt(C, c.normalFont, c.colorPalette, w, c.fontTheme, c.nativeNormalStyle, c.nativeNormalFill, c.nativeDefaultCellFormat, c.cellStyles), D = new Set([...c.names.map((e) => e.name), ...c.tableNames()].map((e) => e.toUpperCase())), O = new Set(c.names.filter((e) => e.sheet).map((e) => e.name.toUpperCase())), k = new Map(c.names.filter((e) => e.hidden && !e.sheet && !O.has(e.name.toUpperCase())).map((e) => [e.ref, e.name])), A = [], j = 0, M = (e) => {
		if (k.has(e)) return k.get(e);
		let t;
		do
			t = `_PuterCF${++j}`;
		while (D.has(t.toUpperCase()));
		return D.add(t.toUpperCase()), k.set(e, t), A.push(J("definedName", {
			name: t,
			hidden: 1
		}, q(F(e)))), t;
	}, N = /* @__PURE__ */ new Map(), P = /* @__PURE__ */ new Map(), ee = nt(c.nativePivots), I = /* @__PURE__ */ new Map(), L = (e, t, n) => {
		N.has(e) || N.set(e, []), N.get(e).push({
			id: t,
			key: n
		});
	}, te = /* @__PURE__ */ new Map(), R = (e, t) => {
		te.has(e) || te.set(e, []), te.get(e).push(t);
	}, z = _("/[Content_Types].xml"), ne = 0, B = (e, t) => {
		z = z.replace("</Types>", J("Override", {
			PartName: e,
			ContentType: t
		}) + "</Types>");
	}, ie = jt({
		get: _,
		set: v,
		binary: (e, t) => i.CFB.utils.cfb_add(p, e, t),
		contentType: B
	}), ae = _e();
	for (let [e, r] of c.sheets.entries()) {
		let a = l.Sheets[r.name], u = `/xl/worksheets/sheet${e + 1}.xml`;
		if (r.kind === "chart") {
			let t = `/xl/chartsheets/sheet${e + 1}.xml`, a = await Ei(i, c, r, e + 1, {
				set: v,
				binary: (e, t) => i.CFB.utils.cfb_add(p, e, t),
				contentType: B,
				recordDrawing: L,
				recordGroup: R,
				slicers: T
			}), o = J("sheetViews", {}, J("sheetView", {
				workbookViewId: 0,
				tabSelected: Number(c.activeSheetId === r.id),
				zoomToFit: Number(!!r.zoomToFit),
				zoomScale: r.viewZoom == null ? null : Math.round(r.viewZoom * 100)
			})), s = r.color ? J("sheetPr", {}, J("tabColor", { rgb: `FF${r.color.slice(1).toUpperCase()}` })) : "", l = r.protected ? J("sheetProtection", {
				content: 1,
				objects: 1
			}) : "";
			v(t, Ot(Xi + J("chartsheet", {
				xmlns: Ji,
				"xmlns:r": Yi.slice(0, -1)
			}, s + o + l + J("drawing", { "r:id": "puterDrawing" })), r.printSettings)), v(`/xl/chartsheets/_rels/sheet${e + 1}.xml.rels`, Xi + J("Relationships", { xmlns: "http://schemas.openxmlformats.org/package/2006/relationships" }, J("Relationship", {
				Id: "puterDrawing",
				Type: `${Yi}drawing`,
				Target: a
			}))), v("/xl/_rels/workbook.xml.rels", _("/xl/_rels/workbook.xml.rels").replace(/<Relationship\b[^>]*\/>/g, (t) => n(t, "Target")?.replace(/^\/?xl\//, "") === `worksheets/sheet${e + 1}.xml` ? t.replace(/Target="[^"]*"/, `Target="chartsheets/sheet${e + 1}.xml"`).replace(`${Yi}worksheet`, `${Yi}chartsheet`) : t)), z = z.replace(/<Override\b[^>]*\/>/g, (e) => n(e, "PartName") === u ? "" : e), B(t, "application/vnd.openxmlformats-officedocument.spreadsheetml.chartsheet+xml"), i.CFB.utils.cfb_del(p, u), i.CFB.utils.cfb_del(p, `/xl/worksheets/_rels/sheet${e + 1}.xml.rels`);
			continue;
		}
		let d = _(u);
		if (d = d.replace(/<c\b[^>]*>/g, (e) => {
			let t = a[n(e, "r")];
			if (!t) return e;
			let r = E.cell(t.s, Number(n(e, "s") || 0));
			return e.replace(/\ss="[^"]*"/, "").replace(/(\sr="[^"]*")/, `$1 s="${r}"`);
		}), d = d.replace(/<sheetViews\b[^>]*>[\s\S]*?<\/sheetViews>/, Qi(i, c, r)), d = d.replace(/<f\b[^>]*\bt="array"[^>]*\bref="([^"]+)"[^>]*>(?:_xlfn\.)?TABLE\(([^(),]*),([^(),]*)\)<\/f>/g, (e, t, n, r) => ea(t, n, r) || e), d = d.replace(/<sheetProtection\b[^>]*\/>/g, ""), r.protected) {
			let e = J("sheetProtection", {
				sheet: 1,
				objects: 1,
				scenarios: 1
			});
			d = /<sheetCalcPr\b[^>]*\/>/.test(d) ? d.replace(/(<sheetCalcPr\b[^>]*\/>)/, `$1${e}`) : d.replace(/(<\/sheetData>|<sheetData\/>)/, `$1${e}`);
		}
		d = d.replace(/<scenarios\b[\s\S]*?<\/scenarios>|<scenarios\b[^>]*\/>/g, "");
		let f = se(r.scenarios);
		f && (d = d.replace(/<(?:autoFilter|sortState|dataConsolidate|customSheetViews|mergeCells|phoneticPr|conditionalFormatting|dataValidations|hyperlinks|printOptions|pageMargins|pageSetup|headerFooter|rowBreaks|colBreaks|customProperties|cellWatches|ignoredErrors|smartTags|drawing|legacyDrawing|legacyDrawingHF|picture|oleObjects|controls|webPublishItems|tableParts|extLst)\b|<\/worksheet>/, (e) => f + e));
		let m = JSON.stringify(r.nativeWidths?.font) === JSON.stringify(y) ? r.nativeWidths : null, h = m?.default, x = h && h.pixels === r.defaultColWidth ? {
			defaultColWidth: h.width,
			baseColWidth: h.base
		} : { defaultColWidth: t(r.defaultColWidth, y) }, S = he(r.nativeDefaultHeight), C = S?.pixels === r.defaultRowHeight ? S.mode : null, D = C === "implicit" && h?.pixels === r.defaultColWidth && h.base === 10 && h.width == null ? "" : J("sheetFormatPr", {
			defaultRowHeight: r.defaultRowHeight * 3 / 4,
			...x,
			customHeight: C === "auto" ? null : 1
		});
		d = /<sheetFormatPr\b/.test(d) ? d.replace(/<sheetFormatPr\b[^>]*\/>/, D) : d.replace("</sheetViews>", `</sheetViews>${D}`);
		let O = [], k = r.defaultVAlign || "middle", A = k === w ? null : E.cell({ valign: k }), j = {
			width: x.defaultColWidth ?? t(r.defaultColWidth, y),
			customWidth: 1,
			style: A
		}, N = 0, F = [.../* @__PURE__ */ new Set([...Object.keys(a["!cols"] || {}), ...Object.keys(m?.cols || {})])].map(Number).sort((e, t) => e - t);
		for (let e of F) {
			A != null && e > N && O.push({
				min: N + 1,
				max: e,
				attrs: j
			}), N = e + 1;
			let n = a["!cols"]?.[e] || {}, i = n.wpx ?? r.defaultColWidth, o = m?.cols[e], s = {
				width: o?.pixels === i ? o.width : t(i, y),
				customWidth: 1,
				hidden: n.hidden ? 1 : null,
				style: r.colStyles.has(e) ? E.cell({
					valign: k,
					...r.colStyles.get(e)
				}) : A
			}, c = O.at(-1), l = JSON.stringify(s);
			c?.max === e && c.signature === l ? c.max = e + 1 : O.push({
				min: e + 1,
				max: e + 1,
				attrs: s,
				signature: l
			});
		}
		A != null && N <= 16383 && O.push({
			min: N + 1,
			max: b + 1,
			attrs: j
		});
		let te = O.map(({ min: e, max: t, attrs: n }) => J("col", {
			min: e,
			max: t,
			...n
		})).join("");
		if (d = d.replace(/<cols\b[^>]*>[\s\S]*?<\/cols>/, ""), te && (d = d.replace(/(<sheetData\b)/, `${J("cols", {}, te)}$1`)), d = d.replace(/<row\b[^>]*>/g, (e) => {
			let t = Number(n(e, "r")) - 1, i = r.rowStyles.get(t);
			return n(e, "ht") ?? (e = e.replace(/(\/?>)$/, ` ht="${r.defaultRowHeight * 3 / 4}" customHeight="1"$1`)), r.rowHeightModes.get(t) === "auto" && (e = e.replace(/\scustomHeight="[^"]*"/g, "")), i ? e.replace(/\ss="[^"]*"|\scustomFormat="[^"]*"/g, "").replace(/(\/?>)$/, ` s="${E.cell({
				valign: k,
				...a["!nativeRowStyleBase"],
				...i
			})}" customFormat="1"$1`) : e;
		}), r.color) {
			let e = J("tabColor", { rgb: `FF${r.color.slice(1).toUpperCase()}` });
			d = /<sheetPr\b/.test(d) ? d.replace(/(<sheetPr\b[^>]*>)/, `$1${e}`) : d.replace(/(<worksheet\b[^>]*>)/, `$1<sheetPr>${e}</sheetPr>`);
		}
		if (r.tables.length || r.charts.length) {
			let t = `/xl/worksheets/_rels/sheet${e + 1}.xml.rels`, n = _(t) || Xi + "<Relationships xmlns=\"http://schemas.openxmlformats.org/package/2006/relationships\"></Relationships>", u = [], f = await Ei(i, c, r, e + 1, {
				set: v,
				binary: (e, t) => i.CFB.utils.cfb_add(p, e, t),
				contentType: B,
				recordDrawing: L,
				recordGroup: R,
				slicers: T
			});
			if (f) {
				n = n.replace("</Relationships>", J("Relationship", {
					Id: "puterDrawing",
					Type: `${Yi}drawing`,
					Target: f
				}) + "</Relationships>");
				let e = J("drawing", { "r:id": "puterDrawing" });
				d = d.replace(/(<legacyDrawing\b|<\/worksheet>)/, `${e}$1`);
			}
			for (let e of r.tables) {
				let t = ++ne, d = `/xl/tables/table${t}.xml`, f = `puterTable${t}`, p = i.utils.encode_range({
					s: {
						r: e.range.r1,
						c: e.range.c1
					},
					e: {
						r: e.range.r2,
						c: e.range.c2
					}
				}), m = "", h = c.tableColumns(r.id, e);
				for (let t = e.range.c1; t <= e.range.c2; t++) {
					let n = t - e.range.c1, r = a["!tableFormulas"]?.[e.id]?.[n], o = r ? J("calculatedColumnFormula", { array: r.array ? 1 : null }, q(r.formula).replace(/\r/g, "&#13;")) : null, c = Zi(a[i.utils.encode_cell({
						r: e.range.r2,
						c: t
					})], e, h[n]);
					m += J("tableColumn", {
						id: n + 1,
						name: s(h[n]),
						...c.attrs
					}, (o || "") + c.formula || null);
				}
				let g = `PuterTableStyle${t}`, _ = o(e, c);
				_ && E.tableStyle(g, _);
				let y = i.utils.encode_range({
					s: {
						r: e.range.r1,
						c: e.range.c1
					},
					e: {
						r: e.range.r2 - Number(e.totalsRow),
						c: e.range.c2
					}
				}), b = e.headerRow === !1 ? null : l.Sheets[r.name]?.["!tableFilters"]?.[e.id];
				v(d, Xi + J("table", {
					xmlns: Ji,
					id: t,
					name: s(e.name),
					displayName: s(e.name),
					ref: p,
					...e.headerRow === !1 ? { headerRowCount: 0 } : {},
					totalsRowCount: Number(e.totalsRow),
					totalsRowShown: Number(e.totalsRow)
				}, (b ? J("autoFilter", { ref: y }, b.filterColumns || null) : "") + J("tableColumns", { count: e.range.c2 - e.range.c1 + 1 }, m) + J("tableStyleInfo", {
					name: e.style === "none" ? null : g,
					showFirstColumn: Number(!!e.firstColumn),
					showLastColumn: Number(!!e.lastColumn),
					showRowStripes: Number(e.banded),
					showColumnStripes: Number(!!e.bandedColumns)
				}))), n = n.replace("</Relationships>", J("Relationship", {
					Id: f,
					Type: `${Yi}table`,
					Target: `../tables/table${t}.xml`
				}) + "</Relationships>"), B(d, "application/vnd.openxmlformats-officedocument.spreadsheetml.table+xml"), u.push(J("tablePart", { "r:id": f }));
			}
			({xml: d, rels: n} = Te(c, r, e + 1, d, n, {
				get: _,
				set: v,
				contentType: B
			})), v(t, n), u.length && (d = d.replace("</worksheet>", J("tableParts", { count: u.length }, u.join("")) + "</worksheet>"));
		}
		if (r.background) {
			let t = `/xl/worksheets/_rels/sheet${e + 1}.xml.rels`, n = _(t) || Xi + "<Relationships xmlns=\"http://schemas.openxmlformats.org/package/2006/relationships\"></Relationships>";
			({xml: d, rels: n} = Me(d, n, r.background, e + 1, {
				binary: (e, t) => i.CFB.utils.cfb_add(p, e, t),
				contentType: B
			})), v(t, n);
		}
		let re = /* @__PURE__ */ new Map();
		for (let [e, t] of r.cells) {
			if (!t.f && !t.v?.image) continue;
			let { r: n, c: a } = g(e), o = c.getValue(r.id, n, a);
			o?.image && re.set(i.utils.encode_cell({
				r: n,
				c: a
			}), {
				...o,
				computed: !!t.f,
				...t.f ? { origin: /^\s*(?:_xlfn\.)?IMAGE\s*\(/i.test(t.f) ? 1 : 4 } : {}
			});
		}
		let V = [], ce = /* @__PURE__ */ new Map();
		for (let e of r.rules) for (let t of e.pivotRuleIds || []) ce.set(t, /* @__PURE__ */ new Set());
		P.set(r.id, ce), d = Ki(d, c, rt(r, ee), E, M, (e, t, n) => {
			for (let i = e; i <= t; i++) for (let e of r.rules[i].pivotRuleIds || []) ce.has(e) || ce.set(e, /* @__PURE__ */ new Set()), ce.get(e).add(n);
			let i = V.at(-1);
			i?.start === e && i.end === t ? i.priorities.push(n) : V.push({
				start: e,
				end: t,
				priorities: [n]
			});
		}), r.rules.length && I.set(r.name, {
			xml: d,
			entries: V
		});
		let le = oe(r.sparklineGroups);
		le && (d = d.includes("</extLst>") ? d.replace("</extLst>", `${le}</extLst>`) : d.replace("</worksheet>", `<extLst>${le}</extLst></worksheet>`)), d = Fe(d, r.ignoredErrors), d = Le(d, a, c.colorPalette, y, c.fontTheme), U(r, e + 1, ae, {
			get: _,
			set: v,
			contentType: B
		}), v(u, ie.sheet(kt(Ue(Ot(d, r.printSettings), r.outlineSettings), c.customViews || [], r), re));
	}
	Xe(ae, {
		get: _,
		set: v,
		contentType: B
	});
	let V = _("/xl/workbook.xml");
	A.length && (V = V.includes("</definedNames>") ? V.replace("</definedNames>", `${A.join("")}</definedNames>`) : V.replace(/<(?:calcPr|oleSize|customWorkbookViews|pivotCaches|smartTagPr|smartTagTypes|webPublishing|fileRecoveryPr|webPublishObjects|extLst)\b|<\/workbook>/, (e) => J("definedNames", {}, A.join("")) + e));
	let { firstSheetId: ce, ...le } = c.workbookView || {}, ue = ce == null ? null : c.sheets.findIndex((e) => e.id === ce), fe = J("bookViews", {}, J("workbookView", {
		...le,
		firstSheet: ue >= 0 ? ue : null,
		activeTab: Math.max(0, c.sheets.findIndex((e) => e.id === c.activeSheetId))
	}));
	V = /<bookViews\b/.test(V) ? V.replace(/<bookViews\b[^>]*>[\s\S]*?<\/bookViews>/, fe) : V.replace("<sheets>", `${fe}<sheets>`), V = V.replace(/<workbookProtection\b[^>]*\/>/g, ""), c.structureProtected && (V = V.replace(/<bookViews\b/, `${J("workbookProtection", { lockStructure: 1 })}<bookViews`)), V = V.replace(/(<workbookPr\b[^>]*?)\s+updateLinks="[^"]*"/, "$1");
	let pe = c.linkStartup === "update" ? "always" : c.linkStartup === "none" ? "never" : null;
	if (pe && (V = /<workbookPr\b/.test(V) ? V.replace(/<workbookPr\b/, `<workbookPr updateLinks="${pe}"`) : V.replace(/<(workbookProtection|bookViews)\b/, (e) => `${J("workbookPr", { updateLinks: pe })}${e}`)), c.iteration || c.calcMode === "manual") {
		let e = J("calcPr", {
			calcMode: c.calcMode === "manual" ? "manual" : null,
			...c.iteration ? {
				iterate: 1,
				iterateCount: c.iteration.iterateCount,
				iterateDelta: c.iteration.iterateDelta
			} : {}
		});
		V = /<calcPr\b/.test(V) ? V.replace(/<calcPr\b[^>]*\/>/, e) : V.replace("</workbook>", `${e}</workbook>`);
	}
	let me = c.calculationCompatibility, H = J("ext", {
		uri: Ke,
		"xmlns:xlwcv": De
	}, J("xlwcv:version", {
		setVersion: me.version,
		warnBelowVersion: me.warnBelowVersion
	}));
	if (V = V.includes("</extLst>") ? V.replace("</extLst>", `${H}</extLst>`) : V.replace("</workbook>", `${J("extLst", {}, H)}</workbook>`), c.dataModel && (V = (await import("./xlsx-data-model-ByurzHh4.js").then((e) => e.n)).writeXlsxDataModel(c.dataModel, V, {
		get: _,
		set: v,
		binary: (e, t) => i.CFB.utils.cfb_add(p, e, t),
		contentType: B
	})), c.nativePivots && (V = (await import("../engine.js").then((e) => e.t)).writeXlsxPivots(c, V, {
		get: _,
		set: v,
		contentType: B,
		styles: E,
		pivotRulePriorities: P
	})), c.externalWorkbooks && (V = et(He(c.externalWorkbooks, f), V, {
		get: _,
		set: v,
		contentType: B
	})), V = At(V, c.customViews || [], c), v("/xl/workbook.xml", V), v("/xl/styles.xml", E.xml()), l.PuterExportMeta && I.size) {
		let t = S(c.colorPalette).theme, n = e({
			files: { "xl/styles.xml": { content: h.encode(E.xml()) } },
			Themes: { themeElements: { clrScheme: t.map((e) => ({ rgb: e.slice(1) })) } }
		});
		for (let [e, { xml: t, entries: r }] of I) {
			let i = new Set(c.names.filter((t) => !t.sheet || t.sheet === e).map((e) => e.name.toUpperCase())), a = ke(t, n, n.colors, i, { priorities: !0 }), o = /* @__PURE__ */ new Map();
			for (let { priority: e, ...t } of a) o.has(e) || o.set(e, []), o.get(e).push(await Je(t));
			let s = r.map(({ priorities: e, ...t }) => ({
				...t,
				signatures: e.flatMap((e) => o.get(e) || [])
			}));
			l.PuterExportMeta.data.sheets[e].nativeConditionalFormats = {
				version: 3,
				entries: s.filter((e) => e.signatures.length)
			};
		}
	}
	return re(c, T, {
		get: _,
		set: v,
		contentType: B
	}), Ve(c, {
		get: _,
		set: v,
		contentType: B
	}), ie.finish(), v("/[Content_Types].xml", z), N.size && await ki(i, p, l, c, N, {
		get: _,
		set: v,
		groups: te
	}), l.PuterExportMeta && (l.PuterExportMeta.data.nativeFillBaseline = E.fillBaseline(), qi(i, l, {
		get: _,
		set: v
	})), i.CFB.write(p, {
		type: "array",
		fileType: "zip",
		compression: !0
	});
}
//#endregion
export { ta as completeXlsx };
